import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LockKeyhole, Scissors, Upload } from "lucide-react";
import { Button } from "../ui/button";

const features = [
	{ icon: Upload, label: "Import" },
	{ icon: Scissors, label: "Shape" },
	{ icon: LockKeyhole, label: "Export locally" },
];

export function Hero() {
	return (
		<main className="relative min-h-[94svh] overflow-hidden bg-[#100f0c] pt-[72px] text-[#f5eddd]">
			<Image
				src="/puxli-studio-workspace.webp"
				alt="Puxli Studio video editing workspace"
				fill
				priority
				className="object-cover object-center opacity-78 outline outline-1 -outline-offset-1 outline-white/10"
			/>
			<div className="absolute inset-0 bg-[#100f0c]/18" />
			<div className="absolute inset-y-0 left-0 w-[54%] bg-[#100f0c]/88 shadow-[120px_0_120px_rgba(16,15,12,0.88)]" />
			<div className="relative mx-auto flex min-h-[calc(94svh-72px)] max-w-[1440px] flex-col justify-end px-5 pb-10 md:px-8 md:pb-12">
				<div className="max-w-xl border-l-2 border-[#ff654d] pl-5 sm:pl-7">
					<p className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#ff806d] uppercase">
						From download to final cut
					</p>
					<h1 className="mt-4 text-5xl leading-[0.96] font-extrabold md:text-6xl lg:text-7xl">
						Puxli Studio
					</h1>
					<p className="mt-5 max-w-lg text-base leading-relaxed text-[#c9c1b3] md:text-lg">
						A focused editing desk for the clips you already have. Trim, arrange
						and export without sending the source to another server.
					</p>
					<div className="mt-7 flex flex-wrap items-center gap-4">
						<Button
							asChild
							size="lg"
							className="h-12 bg-[#ff654d] px-5 text-base text-[#15130f] hover:bg-[#ff735f]"
						>
							<Link href="/projects">
								Create a project
								<ArrowRight />
							</Link>
						</Button>
						<span className="text-sm text-[#999185]">
							No account. No upload.
						</span>
					</div>
				</div>
				<div className="mt-10 flex max-w-xl items-center gap-6 border-t border-white/12 pt-5 sm:gap-10">
					{features.map(({ icon: Icon, label }) => (
						<div
							key={label}
							className="flex items-center gap-2 text-xs font-medium text-[#a9a196]"
						>
							<Icon className="size-4 text-[#ff654d]" />
							{label}
						</div>
					))}
				</div>
			</div>
		</main>
	);
}
