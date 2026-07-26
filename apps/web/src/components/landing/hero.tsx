import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Captions, Scissors, ShieldCheck } from "lucide-react";
import { Button } from "../ui/button";

const features = [
	{ icon: Scissors, label: "Cut and arrange" },
	{ icon: Captions, label: "Captions and text" },
	{ icon: ShieldCheck, label: "Files stay local" },
];

export function Hero() {
	return (
		<main className="relative min-h-[92svh] overflow-hidden bg-[#15130f] pt-16 text-[#f5eddd]">
			<Image
				src="/landing-page-dark.png"
				alt="Puxli Studio video editing workspace"
				fill
				priority
				className="object-cover object-center opacity-55 outline outline-1 -outline-offset-1 outline-white/10"
			/>
			<div className="absolute inset-0 bg-[#15130f]/45" />
			<div className="relative mx-auto flex min-h-[calc(92svh-4rem)] max-w-7xl flex-col justify-end px-5 pb-12 md:px-8 md:pb-16">
				<div className="max-w-3xl">
					<p className="mb-5 inline-flex bg-[#ff654d] px-3 py-2 font-mono text-[11px] font-bold tracking-[0.08em] text-[#15130f] uppercase">
						Browser video editor
					</p>
					<h1 className="text-5xl leading-[0.92] font-extrabold md:text-7xl lg:text-8xl">
						Puxli Studio
					</h1>
					<p className="mt-6 max-w-xl text-base leading-relaxed text-[#c9c1b3] md:text-lg">
						Turn downloaded clips into finished videos without moving your media
						to someone else&apos;s server.
					</p>
					<div className="mt-8 flex flex-wrap items-center gap-3">
						<Button asChild size="lg" className="h-12 pl-5 pr-[18px] text-base">
							<Link href="/projects">
								Start a project
								<ArrowRight />
							</Link>
						</Button>
						<span className="text-sm text-[#8f887d]">No account required</span>
					</div>
				</div>
				<div className="mt-12 grid max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-md bg-white/10 sm:grid-cols-3">
					{features.map(({ icon: Icon, label }) => (
						<div
							key={label}
							className="flex min-h-14 items-center gap-3 bg-[#15130f]/90 px-4 text-sm text-[#c9c1b3]"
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
