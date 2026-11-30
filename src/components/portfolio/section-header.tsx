interface SectionHeaderProps {
	title: string
	sub: string
}

export function SectionHeader({ title, sub }: SectionHeaderProps) {
	return (
		<div className="max-w-2xl mb-8" data-reveal>
			<p className="mb-3 font-mono text-xs text-primary">{sub}</p>
			<h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">{title}</h2>
		</div>
	)
}
