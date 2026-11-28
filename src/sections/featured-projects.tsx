import { CodeDivider } from "@/components/ui/code-divider"
import { ProjectCard } from "@/components/ui/project-card"
import { projects } from "@/data/projects"
import { ArrowRight, Terminal, Zap } from "lucide-react"

const featuredProjects = projects.slice(0, 4)

export default function FeaturedProjects() {
	return (
		<>
			<section id="showcase" className="py-12 border-y border-border">
				<div className="container">
					<div className="grid gap-6 lg:grid-cols-3 opacity-0 animate-fade-in-up stagger-3">
						<div className="lg:col-span-2 p-6 bg-card border border-border rounded-lg">
							<div className="flex items-center gap-3 mb-3">
								<Terminal className="h-5 w-5 text-primary" />
								<h2 className="font-mono text-sm text-primary">// Currently Working On</h2>
							</div>
							<p className="text-foreground font-medium mb-2">
								Event-driven service mesh for high-frequency logistics operations
							</p>
							<p className="text-sm text-muted-foreground">
								Exploring outbox patterns, sagas, and observability at scale with Go, Kafka, and
								Kubernetes.
							</p>
						</div>
						<div className="p-6 bg-card border border-border rounded-lg">
							<div className="flex items-center gap-3 mb-3">
								<Zap className="h-5 w-5 text-primary" />
								<h2 className="font-mono text-sm text-primary">// Open to</h2>
							</div>
							<p className="text-foreground font-medium mb-2">New opportunities & collaborations</p>
							<p className="text-sm text-muted-foreground">
								Interested in fullstack, platform, and systems engineering roles.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Featured Projects */}
			<section id="featured-projects" className="py-20">
				<div className="container">
					<div className="opacity-0 animate-fade-in-up">
						<CodeDivider label="Featured Work" />
					</div>

					<div className="grid gap-6 md:grid-cols-2">
						{featuredProjects.map((project, index) => (
							<div
								key={project.name}
								className={`opacity-0 animate-fade-in-up stagger-${index + 1}`}
							>
								<ProjectCard {...project} className="hover-lift" />
							</div>
						))}
					</div>

					{/* View All Link */}
					<div className="mt-12 text-center opacity-0 animate-fade-in-up stagger-4">
						<a
							href="#work"
							className="inline-flex items-center font-mono text-sm text-muted-foreground hover:text-primary transition-colors link-underline"
						>
							<span className="text-primary mr-2">{"//"}</span>
							View all projects
							<ArrowRight className="ml-2 h-4 w-4" />
						</a>
					</div>
				</div>
			</section>
		</>
	)
}
