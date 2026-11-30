import { useLayoutEffect } from "react"
import gsap from "gsap"

export function useGsapReveal() {
	useLayoutEffect(() => {
		const media = gsap.matchMedia()

		media.add("(prefers-reduced-motion: no-preference)", () => {
			gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
				gsap.fromTo(
					element,
					{ autoAlpha: 0, y: 24 },
					{
						autoAlpha: 1,
						y: 0,
						duration: 0.65,
						ease: "power3.out",
						scrollTrigger: { trigger: element, start: "top 88%", once: true },
					},
				)
			})
		})

		return () => media.revert()
	}, [])
}
