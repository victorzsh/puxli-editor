"use client";

import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import { Button } from "./ui/button";
import { ThemeToggle } from "./theme-toggle";
import { PuxliLogo } from "./puxli-logo";
import { SOCIAL_LINKS } from "@/site/social";

export function Header() {
	return (
		<header className="fixed inset-x-0 top-0 z-20 border-b border-white/10 bg-[#15130f]/88 text-[#f5eddd] backdrop-blur-xl">
			<div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
				<Link href="/" aria-label="Puxli Studio home">
					<PuxliLogo />
				</Link>
				<nav className="flex items-center gap-2">
					<Button
						asChild
						variant="ghost"
						size="sm"
						className="hidden text-[#c9c1b3] hover:bg-white/8 hover:text-[#f5eddd] sm:inline-flex"
					>
						<Link href={SOCIAL_LINKS.github} target="_blank">
							<Github />
							Source
						</Link>
					</Button>
					<ThemeToggle className="text-[#c9c1b3] hover:bg-white/8 hover:text-[#f5eddd]" />
					<Button asChild size="sm" className="pl-3.5 pr-3">
						<Link href="/projects">
							Open editor
							<ArrowRight />
						</Link>
					</Button>
				</nav>
			</div>
		</header>
	);
}
