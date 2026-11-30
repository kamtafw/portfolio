import { useRef } from "react"

import { useSectionNavigation } from "@/components/layout/section-navigation"
import { ExperienceCard } from "@/components/portfolio/experience-card"
import { SectionHeader } from "@/components/portfolio/section-header"
import { experiences } from "@/data/experiences"
import { useHoverLift } from "@/hooks/use-hover-lift"
import { useReveal } from "@/hooks/use-reveal"

export default function Work() {
	const { registerSection } = useSectionNavigation()
	const container = useReveal<HTMLDivElement>()
	const list = useRef<HTMLOListElement>(null)
	const { itemProps, listProps } = useHoverLift(list, { dimOthers: true })

	return (
		<section
			id="work"
			ref={(node) => registerSection("work", node)}
			className="border-t border-border py-16"
		>
			<div ref={container} className="container">
				<SectionHeader title="Professional work experience" sub="02 / work" />

				<ol ref={list} className="grid gap-12" {...listProps}>
					{experiences.map((experience) => (
						<li key={experience.id} data-reveal>
							<div {...itemProps}>
								<ExperienceCard {...experience} />
							</div>
						</li>
					))}
				</ol>
			</div>
		</section>
	)
}
