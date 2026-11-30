import { useRef } from "react"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"

// clamp() keeps triggers reachable for elements at the very bottom of the page
const START = "clamp(top 88%)"

/**
 * Scroll-triggered entrances for the descendants of the returned ref:
 *   data-reveal   fades one element up
 *   data-stagger  staggers its [data-stagger-item] descendants
 *   data-draw     draws a divider line from left to right
 *
 * These elements belong to this hook. Don't animate them anywhere else, or
 * give them a CSS transition on opacity or transform.
 */
export function useReveal<T extends HTMLElement>() {
	const scope = useRef<T>(null)

	useGSAP(
		() => {
			const media = gsap.matchMedia()

			media.add(MOTION_OK, () => {
				const select = gsap.utils.selector(scope)
				// opacity (not autoAlpha) keeps unrevealed links and inputs reachable by keyboard
				const from = { opacity: 0, y: 24 }
				const to = { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }

				select("[data-reveal]").forEach((element) => {
					gsap.fromTo(element, from, {
						...to,
						scrollTrigger: { trigger: element, start: START, once: true },
					})
				})

				select("[data-stagger]").forEach((group) => {
					gsap.fromTo(group.querySelectorAll("[data-stagger-item]"), from, {
						...to,
						stagger: 0.07,
						scrollTrigger: { trigger: group, start: START, once: true },
					})
				})

				select("[data-draw]").forEach((line) => {
					gsap.fromTo(
						line,
						{ scaleX: 0, transformOrigin: "left center" },
						{
							scaleX: 1,
							duration: 0.9,
							ease: "power2.inOut",
							scrollTrigger: { trigger: line, start: START, once: true },
						},
					)
				})
			})
		},
		{ scope },
	)

	return scope
}
