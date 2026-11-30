import { Braces } from "lucide-react"
import { useRef } from "react"
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap"

const technologies = [
	{ name: "TypeScript", category: "Language" },
	{ name: "React", category: "Frontend" },
	{ name: "Next.js", category: "Frontend" },
	{ name: "Node.js", category: "Backend" },
	{ name: "Go", category: "Backend" },
	{ name: "PostgreSQL", category: "Database" },
	{ name: "Redis", category: "Data" },
	{ name: "Kafka", category: "Events" },
	{ name: "GraphQL", category: "APIs" },
	{ name: "gRPC", category: "APIs" },
	{ name: "Docker", category: "Containers" },
	{ name: "Docker", category: "Infrastructure" },

	{ name: "TypeScript", category: "Language" },
	{ name: "React", category: "Frontend" },
	{ name: "Next.js", category: "Frontend" },
	{ name: "Node.js", category: "Backend" },
	{ name: "Go", category: "Backend" },
	{ name: "PostgreSQL", category: "Database" },
	{ name: "Redis", category: "Data" },
	{ name: "Kafka", category: "Events" },
	{ name: "GraphQL", category: "APIs" },
	{ name: "gRPC", category: "APIs" },
	{ name: "Docker", category: "Containers" },
	{ name: "Docker", category: "Infrastructure" },
]

function TechnologyGroup({ duplicate = false }: { duplicate?: boolean }) {
	return (
		<div
			className={`technologies-group flex shrink-0 gap-2 pr-3 ${duplicate ? "technologies-duplicate" : ""}`}
			aria-hidden={duplicate || undefined}
		>
			{technologies.map((technology) => (
				<div
					key={`${technology.name}-${technology.category}`}
					className="flex w-32 items-center gap-2 rounded-xl border border-border bg-card px-4 py-3"
				>
					<span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-secondary">
						<Braces className="h-4 w-4 text-primary" aria-hidden="true" />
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
				// Three identical groups: moving by exactly one group loops seamlessly
				const tween = gsap.to(".technologies-track", {
					xPercent: -100 / 3,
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
		<div ref={container} className="overflow-hidden border-y bg-secondary/40 py-6">
			<div className="container">
				<p className="max-w-xl font-mono text-xs leading-relaxed text-primary mb-3">
					{"/* From idea to product */"}
				</p>
			</div>
			<div
				className="technologies-viewport relative"
				aria-label="Technologies and tools"
				onPointerEnter={() => setSpeed(0)}
				onPointerLeave={() => setSpeed(1)}
			>
				<div className="technologies-track flex w-max">
					<TechnologyGroup />
					<TechnologyGroup duplicate />
					<TechnologyGroup duplicate />
				</div>
			</div>
		</div>
	)
}
