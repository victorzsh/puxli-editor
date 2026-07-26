export const PUXLI_EDITOR_READY_MESSAGE = "puxli-editor-ready";
export const PUXLI_MEDIA_HANDOFF_MESSAGE = "puxli-media-handoff";

export type PuxliHandoffRequest = {
	nonce: string;
	sourceOrigin: string;
	projectName: string;
};

const NONCE_PATTERN = /^[a-zA-Z0-9-]{16,128}$/;

export function isAllowedPuxliOrigin(origin: string): boolean {
	const configuredOrigin = process.env.NEXT_PUBLIC_PUXLI_ORIGIN;
	const allowedOrigins = new Set([
		"https://puxli.xyz",
		"https://www.puxli.xyz",
		...(configuredOrigin ? [configuredOrigin] : []),
	]);

	if (process.env.NODE_ENV !== "production") {
		try {
			const url = new URL(origin);
			if (
				url.protocol === "http:" &&
				(url.hostname === "localhost" || url.hostname === "127.0.0.1")
			) {
				return true;
			}
		} catch {
			return false;
		}
	}

	return allowedOrigins.has(origin);
}

export function isAllowedPuxliMediaUrl(value: string): boolean {
	try {
		const url = new URL(value);
		const configuredOrigin = process.env.NEXT_PUBLIC_PUXLI_MEDIA_ORIGIN;
		if (configuredOrigin && url.origin === new URL(configuredOrigin).origin) {
			return url.protocol === "https:";
		}
		if (
			process.env.NODE_ENV !== "production" &&
			url.protocol === "http:" &&
			(url.hostname === "localhost" || url.hostname === "127.0.0.1")
		) {
			return true;
		}
		return false;
	} catch {
		return false;
	}
}

export function readPuxliHandoffRequest(
	search: string,
): PuxliHandoffRequest | null {
	const parameters = new URLSearchParams(search);
	const nonce = parameters.get("handoff") ?? "";
	const sourceOrigin = parameters.get("sourceOrigin") ?? "";
	const rawProjectName = parameters.get("name") ?? "Puxli import";

	if (!NONCE_PATTERN.test(nonce) || !isAllowedPuxliOrigin(sourceOrigin)) {
		return null;
	}

	return {
		nonce,
		sourceOrigin,
		projectName: rawProjectName.trim().slice(0, 120) || "Puxli import",
	};
}
