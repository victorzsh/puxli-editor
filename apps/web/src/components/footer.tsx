import Link from "next/link";
import { PuxliLogo } from "./puxli-logo";

export function Footer() {
	return (
		<footer className="border-t border-white/10 bg-[#15130f] text-[#f5eddd]">
			<div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between md:px-8">
				<div className="flex items-center gap-4">
					<PuxliLogo />
					<span className="text-xs text-[#8f887d]">
						Edit locally. Export freely.
					</span>
				</div>
				<div className="flex items-center gap-5 text-xs text-[#8f887d]">
					<Link
						href="https://puxli.xyz"
						className="transition-colors hover:text-[#f5eddd]"
					>
						Back to puxli.xyz
					</Link>
				</div>
			</div>
		</footer>
	);
}
