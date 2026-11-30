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
	const title = `${role} · ${company}`

	return (
		<article
			data-card
			className="group relative isolate grid gap-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6"
		>
			{/* Hover background, faded in by useHoverLift */}
			<div
				data-panel
				aria-hidden="true"
				className="pointer-events-none absolute -inset-3 -z-10 rounded-lg border border-border bg-card opacity-0 shadow-lg sm:-inset-4"
			/>

			<p className="pt-1 font-mono text-xs font-medium uppercase text-muted-foreground">{period}</p>

			<div className="min-w-0 max-w-2xl">
				<h3 className="text-lg leading-snug text-foreground">
					{url ? (
						// The ::after overlay makes the whole card clickable
						<a
							href={url}
							target="_blank"
							rel="noopener noreferrer"
							className="rounded-sm outline-offset-4 transition-colors after:absolute after:-inset-3 focus-visible:outline-2 focus-visible:outline-ring group-hover:text-primary sm:after:-inset-4"
						>
							{title}
							<span
								aria-hidden="true"
								className="ml-2 inline-block transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
							>
								↗
							</span>
							<span className="sr-only"> (opens in a new tab)</span>
						</a>
					) : (
						title
					)}
				</h3>

				{previousRoles && (
					<ul aria-label="Previous roles" className="text-lg leading-snug text-muted-foreground">
						{previousRoles.map((previous) => (
							<li key={previous}>{previous}</li>
						))}
					</ul>
				)}

				<p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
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
