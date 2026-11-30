import { useSectionNavigation } from "@/components/layout/section-navigation"
import { FeaturedProjects } from "@/components/portfolio/featured-projects"
import { useReveal } from "@/hooks/use-reveal"
import { SectionHeader } from "@/components/portfolio/section-header"

export default function Projects() {
	const { registerSection } = useSectionNavigation()

	const container = useReveal<HTMLDivElement>()

	return (
		<section
			id="projects"
			ref={(node) => registerSection("projects", node)}
			className="border-t border-border py-16"
		>
			<div ref={container} className="container">
				<SectionHeader title="Featured projects" sub="01 / selected projects" />
				<FeaturedProjects />
			</div>
		</section>
	)
}
