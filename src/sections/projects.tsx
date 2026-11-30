import { FeaturedProjects } from "@/components/portfolio/featured-projects"

export default function Projects() {
	return (
		<>
			<section id="projects" className="py-16">
				<div className="container">
					<div className="mb-4 flex flex-wrap items-end gap-3">
						<div>
							<p className="mb-3 font-mono text-xs text-primary">01 / selected projects</p>
							<h2 className="text-2xl sm:text-3xl">Featured projects</h2>
						</div>
					</div>
					<FeaturedProjects />
				</div>
			</section>
		</>
	)
}
