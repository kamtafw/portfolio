import { cn } from "@/lib/utils"

interface SectionHeaderProps {
	title: string
	sub: string
	centered?: boolean
}

export function SectionHeader({ title, sub, centered }: SectionHeaderProps) {
	return (
		<div className={cn("max-w-2xl mb-8", centered && "mx-auto text-center")} data-reveal>
			<p className="mb-3 font-mono text-xs text-primary">{sub}</p>
			<h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">{title}</h2>
		</div>
	)
}
