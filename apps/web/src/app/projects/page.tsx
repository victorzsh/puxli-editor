"use client";

import dynamic from "next/dynamic";

const ProjectsClient = dynamic(() => import("./projects-client"), {
	ssr: false,
	loading: () => (
		<div className="flex min-h-screen items-center justify-center bg-[#0d0c0a]">
			<p className="text-sm text-muted-foreground">Loading projects...</p>
		</div>
	),
});

export default function ProjectsPage() {
	return <ProjectsClient />;
}
