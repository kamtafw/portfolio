import { useSectionNavigation } from "@/components/layout/section-navigation"
import { FeaturedProjects } from "@/components/portfolio/featured-projects"

export default function Projects() {
	const { registerSection } = useSectionNavigation()

	return (
		<section id="projects" ref={(node) => registerSection("projects", node)} className="py-16">
			<div className="container" data-reveal>
				<div className="mb-4 flex flex-wrap items-end gap-3">
					<div>
						<p className="mb-3 font-mono text-xs text-primary">01 / selected projects</p>
						<h2 className="text-2xl sm:text-3xl">Featured projects</h2>
					</div>
				</div>
				<FeaturedProjects />
			</div>
		</section>
	)
}
