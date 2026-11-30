import { useRef, useState } from "react"
import { ArrowRight } from "lucide-react"

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog"
import { featuredProjects, type Project } from "@/data/projects"
import { useHoverLift } from "@/hooks/use-hover-lift"

const currentProject = featuredProjects[0]

export function FeaturedProjects() {
	const [selected, setSelected] = useState<Project | null>(null)
	const grid = useRef<HTMLDivElement>(null)
	const { itemProps } = useHoverLift(grid)

	return (
		<>
			<div ref={grid} className="flex xl:flex-row flex-col gap-5 justify-between">
				<div className="h-full flex flex-col xl:w-[60%]">
					<div {...itemProps}>
						<article
							data-card
							className="group p-6 bg-card border border-border rounded-lg transition-colors hover:border-primary/50 hover:bg-card/80 cursor-pointer"
							data-featured-project
						>
							<div className="flex items-center justify-between mb-2">
								<h3 className="font-mono text-lg font-medium text-foreground group-hover:text-primary transition-colors">
									{currentProject.name}
								</h3>
								<ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
							</div>

							{currentProject.status && (
								<span className="inline-flex items-center mb-4 gap-1.5 font-mono text-xs text-primary">
									<span className="h-1.5 w-1.5 rounded-full bg-primary" />
									{currentProject.status}
								</span>
							)}

							{currentProject.description.map((text) => (
								<p key={text} className="text-sm leading-relaxed text-muted-foreground mb-4">
									{text}
								</p>
							))}

							<div className="pt-4 border-t border-border">
								<span className="font-mono text-xs text-primary">
									<span className="text-muted-foreground">{"//"}</span> {currentProject.impact}
								</span>
							</div>
						</article>
					</div>
				</div>

				<div className="flex md:flex-row flex-col xl:flex-col gap-5 xl:w-[40%]">
					{featuredProjects.slice(1).map((project) => {
						return (
							<div key={project.slug} data-stagger-item>
								<div {...itemProps}>
									<article
										data-card
										className="group p-6 bg-card border border-border rounded-lg transition-colors hover:border-primary/50 hover:bg-card/80 cursor-pointer"
										data-featured-project
									>
										<div className="flex items-center justify-between mb-2">
											<h3 className="font-mono text-lg font-medium text-foreground group-hover:text-primary transition-colors">
												{project.name}
											</h3>
											<ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
										</div>

										<p className="text-sm leading-relaxed text-muted-foreground">
											{project.description}
										</p>
									</article>
								</div>
							</div>
						)
					})}
				</div>
			</div>
			<Dialog
				open={Boolean(selected)}
				onOpenChange={(open) => {
					if (!open) setSelected(null)
				}}
			>
				<DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
					{selected && (
						<>
							<DialogHeader>
								<DialogTitle className="pr-5 leading-snug">{selected.name}</DialogTitle>
								<DialogDescription className="pt-3 leading-relaxed">
									{selected.description}
								</DialogDescription>
							</DialogHeader>
							<h3 className="mt-3 font-mono text-sm text-primary">Engineering challenges</h3>
							<ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
								{selected.challenges.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
							<h3 className="mt-3 font-mono text-sm text-primary">Key features</h3>
							<ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
								{selected.features.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</>
					)}
				</DialogContent>
			</Dialog>
		</>
	)
}
