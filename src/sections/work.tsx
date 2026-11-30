import { useSectionNavigation } from "@/components/layout/section-navigation"
import { ProjectCard } from "@/components/portfolio/project-card"
import { projects } from "@/data/projects"

export default function Work() {
	const { registerSection } = useSectionNavigation()

	return (
		<section id="work" ref={(node) => registerSection("work", node)} className="py-16">
			<div className="container" data-reveal>
				<div className="mb-8 flex flex-wrap items-end gap-3">
					<div>
						<p className="mb-3 font-mono text-xs text-primary">02 / work</p>
						<h2 className="text-2xl sm:text-3xl">Professional work experience</h2>
					</div>
				</div>

				<div className="grid gap-8">
					{projects.map((project) => (
						<div key={project.name}>
							<ProjectCard {...project} className="hover-lift" />
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
