import { ArrowUpRight } from "lucide-react"

import { TechTag } from "@/components/portfolio/tech-tag"
import type { Experience } from "@/data/experiences"

export function ExperienceCard({
	period,
	role,
	company,
	url,
	previousRoles,
	description,
	tags,
}: Experience) {
	// Keeps the arrow on the same line as the last word of the company name
	const words = company.split(" ")
	const lastWord = words.pop()

	const title = (
		<>
			{role} ·{" "}
			<span className="font-mono font-medium">
				{words.map((word) => `${word} `)}
				<span className="whitespace-nowrap">
					{lastWord}
					{url && (
						<ArrowUpRight
							aria-hidden="true"
							className="ml-2 inline-block h-4 w-4 text-muted-foreground transition-all group-hover:text-primary motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-1"
						/>
					)}
				</span>
			</span>
		</>
	)

	return (
		<article
			data-card
			className="group card-shade grid gap-3 rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/50 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6"
		>
			<p className="font-mono text-xs uppercase text-muted-foreground sm:pt-1.5">{period}</p>

			<div className="min-w-0">
				<h3 className="text-lg leading-snug text-foreground transition-colors group-hover:text-primary">
					{url ? (
						// The ::after overlay makes the whole card clickable
						<a
							href={url}
							target="_blank"
							rel="noopener noreferrer"
							className="rounded-sm outline-offset-4 after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-ring"
						>
							{title}
							<span className="sr-only"> (opens in a new tab)</span>
						</a>
					) : (
						title
					)}
				</h3>

				{previousRoles && (
					<ul aria-label="Previous roles" className="text-base leading-snug text-muted-foreground">
						{previousRoles.map((previous) => (
							<li key={previous}>{previous}</li>
						))}
					</ul>
				)}

				<p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
					{description}
				</p>

				<ul aria-label="Technologies used" className="mt-4 flex flex-wrap gap-2">
					{tags.map((tag) => (
						<li
							key={tag}
							// Darkened green in light mode so small text stays readable
							className="rounded-full bg-primary/10 px-3 py-1.5 font-mono text-xs text-[color-mix(in_srgb,var(--primary)_55%,var(--foreground))] dark:text-primary"
						>
							{tag}
						</li>
					))}
				</ul>
			</div>
		</article>
	)
}
