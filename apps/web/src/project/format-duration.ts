import type { MediaTime } from "@/wasm";

// Mirrors rust/crates/time/src/media_time.rs without loading the WASM runtime.
const TICKS_PER_SECOND = 120_000;

export function formatProjectDuration({
	duration,
}: {
	duration: MediaTime | undefined;
}): string | null {
	if (duration === undefined) return null;

	const totalSeconds = Math.max(0, Math.floor(duration / TICKS_PER_SECOND));
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;
	const time = [minutes, seconds]
		.map((value) => String(value).padStart(2, "0"))
		.join(":");

	return hours > 0 ? `${String(hours).padStart(2, "0")}:${time}` : time;
}
