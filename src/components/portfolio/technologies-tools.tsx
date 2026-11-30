import { Braces } from "lucide-react"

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
]

function TechnologyGroup({ duplicate = false }: { duplicate?: boolean }) {
	return (
		<div
			className={`technologies-group flex shrink-0 gap-2 pr-3 ${duplicate ? "technologies-duplicate" : ""}`}
			aria-hidden={duplicate || undefined}
		>
			{technologies.map((technology) => (
				<div
					key={technology.name}
					className="flex w-32 items-center rounded-xl border border-border bg-card px-4 py-3"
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
	return (
		<div className="overflow-hidden border-y bg-secondary/40">
			<div className="container">
				<p className="max-w-xl font-mono text-xs leading-relaxed text-primary mb-3">
					/* From idea to product */
				</p>
			</div>
			<div className="technologies-viewport relative" aria-label="Technologies and tools">
				<div className="technologies-track flex w-max">
					<TechnologyGroup />
					<TechnologyGroup duplicate />
				</div>
			</div>
		</div>
	)
}
