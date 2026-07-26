import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { PuxliLogo } from "./puxli-logo";

export function Header() {
	return (
		<header className="fixed inset-x-0 top-0 z-20 border-b border-white/10 bg-[#100f0c]/94 text-[#f5eddd] backdrop-blur-xl">
			<div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-8">
				<Link href="/" aria-label="Puxli Studio home">
					<PuxliLogo />
				</Link>
				<nav className="flex items-center gap-3">
					<span className="hidden items-center gap-2 text-xs font-medium text-[#999185] sm:flex">
						<span className="size-1.5 bg-[#56a36b]" />
						Runs locally
					</span>
					<Button
						asChild
						size="sm"
						className="h-9 bg-[#ff654d] px-3.5 text-[#15130f] hover:bg-[#ff735f]"
					>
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
