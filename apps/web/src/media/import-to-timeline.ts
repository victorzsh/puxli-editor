import type { EditorCore } from "@/core";
import { BatchCommand } from "@/commands";
import { AddMediaAssetCommand } from "@/commands/media";
import { InsertElementCommand } from "@/commands/timeline";
import { processMediaAssets } from "@/media/processing";
import { DEFAULT_NEW_ELEMENT_DURATION } from "@/timeline/creation";
import { buildElementFromMedia } from "@/timeline/element-utils";
import { mediaTimeFromSeconds } from "@/wasm";

export async function importMediaFilesToTimeline({
	editor,
	files,
}: {
	editor: EditorCore;
	files: File[] | FileList;
}): Promise<{ uploadedCount: number; assetNames: string[] }> {
	const activeProject = editor.project.getActive();
	if (!activeProject) {
		throw new Error("No active project");
	}

	const processedAssets = await processMediaAssets({ files });
	const startTime = editor.playback.getCurrentTime();

	for (const asset of processedAssets) {
		const addMediaCommand = new AddMediaAssetCommand({
			projectId: activeProject.metadata.id,
			asset,
		});
		const assetId = addMediaCommand.getAssetId();
		const duration =
			asset.duration != null
				? mediaTimeFromSeconds({ seconds: asset.duration })
				: DEFAULT_NEW_ELEMENT_DURATION;
		const trackType = asset.type === "audio" ? "audio" : "video";
		const element = buildElementFromMedia({
			mediaId: assetId,
			mediaType: asset.type,
			name: asset.name,
			duration,
			startTime,
			buffer:
				asset.type === "audio"
					? new AudioBuffer({ length: 1, sampleRate: 44100 })
					: undefined,
		});
		const insertCommand = new InsertElementCommand({
			element,
			placement: { mode: "auto", trackType },
		});

		editor.command.execute({
			command: new BatchCommand([addMediaCommand, insertCommand]),
		});
	}

	return {
		uploadedCount: processedAssets.length,
		assetNames: processedAssets.map((asset) => asset.name),
	};
}
