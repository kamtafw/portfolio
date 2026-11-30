import { useRef } from "react"
import { ArrowUpRight } from "lucide-react"

import { featuredProjects } from "@/data/projects"
import { useHoverLift } from "@/hooks/use-hover-lift"

const currentProject = featuredProjects[0]

export function FeaturedProjects() {
	const grid = useRef<HTMLDivElement>(null)
	const { itemProps } = useHoverLift(grid)

	return (
		<div ref={grid} data-stagger className="flex xl:flex-row flex-col gap-5 justify-between">
			<div data-stagger-item className="h-full flex flex-col xl:w-[60%]">
				<div {...itemProps}>
					<article
						data-card
						className="group card-shade p-6 bg-card border border-border rounded-lg transition-colors hover:border-primary/50 hover:bg-card/80 cursor-pointer"
						data-featured-project
					>
						<div className="flex items-center mb-2 gap-4">
							<h3 className="font-mono text-lg font-medium text-foreground group-hover:text-primary transition-colors">
								{currentProject.name}
							</h3>
							<ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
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
									className="group card-shade p-6 bg-card border border-border rounded-lg transition-colors hover:border-primary/50 hover:bg-card/80 cursor-pointer"
									data-featured-project
								>
									<div className="flex items-center mb-2 gap-4">
										<h3 className="font-mono text-lg font-medium text-foreground group-hover:text-primary transition-colors">
											{project.name}
										</h3>
										<ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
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
	)
}
