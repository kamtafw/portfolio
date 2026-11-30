import { Braces } from "lucide-react"
import { useRef } from "react"
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap"

import { TbBrandTypescript, TbBrandNextjs } from "react-icons/tb"
import { DiRedis } from "react-icons/di"
import { BiLogoPostgresql, BiLogoDjango } from "react-icons/bi"
import { FaReact, FaPython, FaNodeJs } from "react-icons/fa"

const technologies = [
	{ name: "TypeScript", icon: TbBrandTypescript },
	{ name: "React", icon: FaReact },
	{ name: "Next.js", icon: TbBrandNextjs },
	{ name: "Node.js", icon: FaNodeJs },
	{ name: "PostgreSQL", icon: BiLogoPostgresql },
	{ name: "Django", icon: BiLogoDjango },
	{ name: "Redis", icon: DiRedis },
	{ name: "Python", icon: FaPython },

	{ name: "TypeScript", icon: TbBrandTypescript },
	{ name: "React", icon: FaReact },
	{ name: "Next.js", icon: TbBrandNextjs },
	{ name: "Node.js", icon: FaNodeJs },
	{ name: "PostgreSQL", icon: BiLogoPostgresql },
	{ name: "Django", icon: BiLogoDjango },
	{ name: "Redis", icon: DiRedis },
	{ name: "Python", icon: FaPython },
]

function TechnologyGroup({ duplicate = false }: { duplicate?: boolean }) {
	return (
		<div
			className={`technologies-group flex shrink-0 gap-2 pr-3 ${duplicate ? "technologies-duplicate" : ""}`}
			aria-hidden={duplicate || undefined}
		>
			{technologies.map((technology, index) => (
				<div
					key={`${technology.name}-${index}`}
					className="flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-3"
				>
					<span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-secondary">
						{technology.icon ? (
							<technology.icon className="h-4 w-4 text-primary" aria-hidden="true" />
						) : (
							<Braces className="h-4 w-4 text-primary" aria-hidden="true" />
						)}
					</span>
					<span className="min-w-0 block truncate font-mono text-xs text-foreground">
						{technology.name}
					</span>
				</div>
			))}
		</div>
	)
}

export function TechnologiesTools() {
	const container = useRef<HTMLDivElement>(null)
	const loop = useRef<gsap.core.Tween | null>(null)

	const { contextSafe } = useGSAP(
		() => {
			const media = gsap.matchMedia()
			media.add(MOTION_OK, () => {
				// Two identical groups: moving by exactly one group loops seamlessly
				const tween = gsap.to(".technologies-track", {
					xPercent: -50,
					duration: 35,
					ease: "none",
					repeat: -1,
				})
				loop.current = tween

				// Only run while on screen
				ScrollTrigger.create({
					trigger: container.current,
					onToggle: (self) => tween.paused(!self.isActive),
					onRefresh: (self) => tween.paused(!self.isActive),
				})

				return () => {
					loop.current = null
				}
			})
		},
		{ scope: container },
	)

	// Eases to a stop and back. timeScale is separate from the on-screen pause above.
	const setSpeed = (timeScale: number) => {
		contextSafe(() => {
			if (loop.current) gsap.to(loop.current, { timeScale, duration: 0.4, overwrite: true })
		})()
	}

	return (
		<div ref={container} className="border-t border-border py-8">
			<div className="container">
				<p className="mb-3 max-w-xl font-mono text-xs leading-relaxed text-primary">
					{"/* From idea to product */"}
				</p>
				<div
					className="technologies-viewport relative"
					aria-label="Technologies and tools"
					onPointerEnter={() => setSpeed(0)}
					onPointerLeave={() => setSpeed(1)}
				>
					<div className="technologies-track flex w-max">
						<TechnologyGroup />
						<TechnologyGroup duplicate />
					</div>
				</div>
			</div>
		</div>
	)
}
