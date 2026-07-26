import Image from "next/image";
import { cn } from "@/utils/ui";

export function PuxliLogo({
	className,
	compact = false,
}: {
	className?: string;
	compact?: boolean;
}) {
	return (
		<span className={cn("inline-flex items-center gap-2.5", className)}>
			<Image
				src="/puxli-mark.svg"
				alt=""
				width={32}
				height={32}
				className="size-8 rounded-md outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
			/>
			{compact ? null : (
				<span className="text-[15px] leading-none font-extrabold">
					Puxli <span className="text-[#ff654d]">Studio</span>
				</span>
			)}
		</span>
	);
}
