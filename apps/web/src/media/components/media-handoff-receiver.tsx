"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Check, Download, Loader2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogBody,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { useEditor } from "@/editor/use-editor";
import {
	PUXLI_EDITOR_READY_MESSAGE,
	PUXLI_MEDIA_HANDOFF_MESSAGE,
	readPuxliHandoffRequest,
} from "@/media/handoff";
import { importMediaFilesToTimeline } from "@/media/import-to-timeline";

type ImportState = "waiting" | "importing" | "manual" | "done" | "error";

type PuxliMediaMessage = {
	type?: string;
	nonce?: string;
	blob?: Blob | null;
	filename?: string;
	mimeType?: string;
};

export function MediaHandoffReceiver() {
	const editor = useEditor();
	const router = useRouter();
	const pathname = usePathname();
	const inputRef = useRef<HTMLInputElement>(null);
	const [request] = useState(() =>
		typeof window === "undefined"
			? null
			: readPuxliHandoffRequest(window.location.search),
	);
	const [state, setState] = useState<ImportState>(
		request ? "waiting" : "done",
	);

	const finish = useCallback(() => {
		setState("done");
		router.replace(pathname);
	}, [pathname, router]);

	const importFiles = useCallback(async (files: File[]) => {
		setState("importing");
		try {
			const result = await importMediaFilesToTimeline({ editor, files });
			if (result.uploadedCount === 0) {
				throw new Error("No compatible media was imported");
			}
			toast.success("Video added to your timeline");
			setState("done");
			window.setTimeout(finish, 900);
		} catch (error) {
			console.error("Puxli handoff import failed:", error);
			setState("error");
		}
	}, [editor, finish]);

	useEffect(() => {
		if (!request) return;

		let received = false;
		const fallbackTimer = window.setTimeout(() => {
			if (!received) setState("manual");
		}, 12_000);

		const handleMessage = (event: MessageEvent<PuxliMediaMessage>) => {
			if (
				event.origin !== request.sourceOrigin ||
				event.source !== window.opener ||
				event.data?.type !== PUXLI_MEDIA_HANDOFF_MESSAGE ||
				event.data.nonce !== request.nonce
			) {
				return;
			}

			received = true;
			window.clearTimeout(fallbackTimer);
			const { blob, filename = "puxli-video.mp4", mimeType } = event.data;
			if (!(blob instanceof Blob)) {
				setState("manual");
				return;
			}

			const file = new File([blob], filename, {
				type: mimeType || blob.type || "video/mp4",
			});
			void importFiles([file]);
		};

		window.addEventListener("message", handleMessage);
		window.opener?.postMessage(
			{ type: PUXLI_EDITOR_READY_MESSAGE, nonce: request.nonce },
			request.sourceOrigin,
		);

		return () => {
			window.clearTimeout(fallbackTimer);
			window.removeEventListener("message", handleMessage);
		};
	}, [importFiles, request]);

	if (!request) return null;

	const description =
		state === "waiting"
			? "The download is staying on your device while Puxli prepares the project."
			: state === "importing"
				? "Reading the video and placing it on the timeline. Nothing is being uploaded."
				: state === "done"
					? "The video is ready on your timeline."
					: "The browser could not transfer the download automatically. Select the file from your Downloads folder.";

	return (
		<Dialog open={state !== "done"} onOpenChange={(open) => !open && finish()}>
			<DialogContent className="max-w-md overflow-hidden border-white/10 bg-[#15130f]">
				<DialogHeader>
					<div className="mb-2 flex size-10 items-center justify-center rounded-md bg-[#ff654d] text-[#15130f]">
						{state === "importing" ? (
							<Loader2 className="size-5 animate-spin" />
						) : state === "done" ? (
							<Check className="size-5" />
						) : (
							<Download className="size-5" />
						)}
					</div>
					<DialogTitle>
						{state === "importing"
							? "Importing your video"
							: state === "done"
								? "Video imported"
								: "Opening your Puxli download"}
					</DialogTitle>
					<DialogDescription>{description}</DialogDescription>
				</DialogHeader>
				{(state === "manual" || state === "error") && (
					<>
						<DialogBody>
							<input
								ref={inputRef}
								type="file"
								accept="video/*,audio/*"
								className="sr-only"
								onChange={(event) => {
									const file = event.target.files?.[0];
									if (file) void importFiles([file]);
								}}
							/>
							<p className="text-xs text-muted-foreground">
								The file remains local and is stored only in this browser.
							</p>
						</DialogBody>
						<DialogFooter>
							<Button variant="secondary" onClick={finish}>
								Cancel
							</Button>
							<Button onClick={() => inputRef.current?.click()}>
								<Upload className="size-4" />
								Choose downloaded file
							</Button>
						</DialogFooter>
					</>
				)}
			</DialogContent>
		</Dialog>
	);
}
