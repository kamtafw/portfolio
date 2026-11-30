import { useSectionNavigation } from "@/components/layout/section-navigation"
import { ProjectCard } from "@/components/portfolio/project-card"
import { SectionHeader } from "@/components/portfolio/section-header"
import { projects } from "@/data/projects"
import { useRef } from "react"
import { useHoverLift } from "@/hooks/use-hover-lift"
import { useReveal } from "@/hooks/use-reveal"
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap"

const PIN_QUERY = `(min-width: 1024px) and (min-height: 600px) and ${MOTION_OK}`
const PIN_OFFSET = 96 // px from the viewport top, clearing the fixed header

export default function Work() {
	const { registerSection } = useSectionNavigation()
	const container = useReveal<HTMLDivElement>()
	const aside = useRef<HTMLDivElement>(null)
	const list = useRef<HTMLUListElement>(null)
	const progress = useRef<HTMLDivElement>(null)
	const { itemProps, listProps } = useHoverLift(list, { dimOthers: true })

	// Desktop: pin the heading and scrub the progress line while the cards scroll by
	useGSAP(
		() => {
			const media = gsap.matchMedia()
			media.add(PIN_QUERY, () => {
				ScrollTrigger.create({
					trigger: container.current,
					pin: aside.current,
					pinSpacing: false,
					start: `top ${PIN_OFFSET}px`,
					end: () => `+=${Math.max(0, list.current!.offsetHeight - aside.current!.offsetHeight)}`,
					invalidateOnRefresh: true,
				})

				gsap.fromTo(
					progress.current,
					{ scaleY: 0 },
					{
						scaleY: 1,
						ease: "none",
						scrollTrigger: {
							trigger: list.current,
							start: "clamp(top 80%)",
							end: "clamp(bottom 60%)",
							scrub: 0.5,
						},
					},
				)
			})
		},
		{ scope: container },
	)

	return (
		<section
			id="work"
			ref={(node) => registerSection("work", node)}
			className="border-t border-border py-16"
		>
			<div
				ref={container}
				className="container grid gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12"
			>
				<SectionHeader title="Professional work experience" sub="02 / work" />

				<ul ref={list} className="grid gap-8" {...listProps}>
					{projects.map((project) => (
						<li key={project.slug} data-reveal>
							<div {...itemProps}>
								<div data-card>
									<ProjectCard {...project} className="hover-lift" />
								</div>
							</div>
						</li>
					))}
				</ul>
			</div>
		</section>
	)
}
