import { CodeDivider } from "@/components/ui/code-divider"
import { ProjectCard } from "@/components/ui/project-card"
import { projects } from "@/data/projects"

export default function Work() {
	return (
		<section id="work" className="py-20">
			<div className="container">
				{/* Page Header */}
				<div className="max-w-2xl mb-12 opacity-0 animate-fade-in-up">
					<h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Work</h1>
					<p className="text-muted-foreground leading-relaxed">
						A selection of projects spanning fullstack product engineering, distributed systems, and
						systems design. Each one solved real operational challenges with measurable impact.
					</p>
				</div>

				<div className="opacity-0 animate-fade-in-up stagger-1">
					<CodeDivider label="Projects" />
				</div>

				{/* Projects Grid */}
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
