import { ProjectCard } from "@/components/portfolio/project-card"
import { projects } from "@/data/projects"

export default function Work() {
	return (
		<section id="work" className="py-16">
			<div className="container">
				<div className="mb-8 flex flex-wrap items-end gap-3">
					<div>
						<p className="mb-3 font-mono text-xs text-primary">02 / work</p>
						<h2 className="text-2xl sm:text-3xl">Professional work experience</h2>
					</div>
				</div>

				<div className="grid gap-8">
					{projects.map((project, index) => (
						<div
							key={project.name}
							className={`opacity-0 animate-fade-in-up stagger-${Math.min(index + 2, 4)}`}
						>
							<ProjectCard {...project} className="hover-lift" />
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
