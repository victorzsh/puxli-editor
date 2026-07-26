"use client";

import { ArrowRightIcon } from "lucide-react";
import { useState } from "react";
import { useLocalStorage } from "@/services/storage/use-local-storage";
import { Button } from "../ui/button";
import { Dialog, DialogBody, DialogContent, DialogTitle } from "../ui/dialog";
import { PuxliLogo } from "../puxli-logo";

export function Onboarding() {
	const [step, setStep] = useState(0);
	const [hasSeenOnboarding, setHasSeenOnboarding] = useLocalStorage({
		key: "puxli-studio-onboarding-v1",
		defaultValue: false,
	});

	const isOpen = !hasSeenOnboarding;

	const handleNext = () => {
		setStep(step + 1);
	};

	const handleClose = () => {
		setHasSeenOnboarding({ value: true });
	};

	const getStepTitle = () => {
		switch (step) {
			case 0:
				return "Welcome to Puxli Studio";
			case 1:
				return "Build on the timeline";
			case 2:
				return "Export when it feels right";
			default:
				return "Puxli Studio onboarding";
		}
	};

	const renderStepContent = () => {
		switch (step) {
			case 0:
				return (
					<div className="space-y-5">
						<PuxliLogo />
						<div className="space-y-2">
							<Title title={getStepTitle()} />
							<Description>
								A focused workspace for turning downloaded clips into finished
								videos. Your media and projects stay in this browser.
							</Description>
						</div>
						<NextButton onClick={handleNext}>Continue</NextButton>
					</div>
				);
			case 1:
				return (
					<div className="space-y-5">
						<div className="space-y-2">
							<Title title={getStepTitle()} />
							<Description>
								Import your clips, drag them into sequence, trim the edges and
								add text without leaving the workspace.
							</Description>
						</div>
						<NextButton onClick={handleNext}>Continue</NextButton>
					</div>
				);
			case 2:
				return (
					<div className="space-y-5">
						<div className="space-y-2">
							<Title title={getStepTitle()} />
							<Description>
								Preview the result, choose your format and export a clean file
								without a watermark.
							</Description>
						</div>
						<NextButton onClick={handleClose}>Open editor</NextButton>
					</div>
				);
			default:
				return null;
		}
	};

	return (
		<Dialog open={isOpen} onOpenChange={handleClose}>
			<DialogContent className="sm:max-w-[425px]">
				<DialogTitle>
					<span className="sr-only">{getStepTitle()}</span>
				</DialogTitle>
				<DialogBody>{renderStepContent()}</DialogBody>
			</DialogContent>
		</Dialog>
	);
}

function Title({ title }: { title: string }) {
	return <h2 className="text-lg font-bold md:text-xl">{title}</h2>;
}

function Description({ children }: { children: React.ReactNode }) {
	return <p className="text-muted-foreground leading-relaxed">{children}</p>;
}

function NextButton({
	children,
	onClick,
}: {
	children: React.ReactNode;
	onClick: () => void;
}) {
	return (
		<Button onClick={onClick} variant="default" className="w-full">
			{children}
			<ArrowRightIcon className="size-4" />
		</Button>
	);
}
