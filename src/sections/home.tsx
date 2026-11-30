import { ArrowDown } from "lucide-react"
import { useRef } from "react"

import { useSectionNavigation } from "@/components/layout/section-navigation"
import { Button } from "@/components/ui/button"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"

export default function Home() {
	const { registerSection, scrollToSection } = useSectionNavigation()

	const container = useRef<HTMLDivElement>(null)

	useGSAP(
		() => {
			const media = gsap.matchMedia()
			media.add(MOTION_OK, () => {
				gsap
					.timeline({ defaults: { ease: "power3.out" } })
					.fromTo(
						"[data-type]",
						{ clipPath: "inset(0 100% 0 0)" },
						{
							clipPath: "inset(0 0% 0 0)",
							duration: 0.8,
							ease: "steps(20)",
							clearProps: "clipPath",
						},
					)
					.from("[data-intro]", { opacity: 0, y: 24, duration: 0.7, stagger: 0.12 }, 0.45)
			})
		},
		{ scope: container },
	)

	return (
		<section
			id="home"
			ref={(node) => registerSection("home", node)}
			className="pb-14 pt-10 sm:pt-12"
		>
			<div ref={container} className="container">
				<p data-type className="mb-3 w-fit font-mono text-xs text-primary">
					~/portfolio $ whoami
				</p>
				<h1 data-intro className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
					Tiva Salvation
					<br />
					Kamtafw<span className="text-primary">.</span>
				</h1>
				<p data-intro className="mt-5 font-mono text-sm text-primary sm:text-base">
					Fullstack Developer / Systems Design Engineer
				</p>
				<p data-intro className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
					I build thoughtful digital products and the resilient systems behind them. From the first
					interaction to the last database query, I care about the whole picture.
				</p>
				<div data-intro className="mt-7 flex flex-wrap gap-3">
					<Button onClick={() => scrollToSection("contact")}>
						Get in touch
						<ArrowDown />
					</Button>
				</div>
			</div>
		</section>
	)
}
