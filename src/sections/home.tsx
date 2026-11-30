import { useSectionNavigation } from "@/components/layout/section-navigation"
import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"

export default function Home() {
	const { registerSection, scrollToSection } = useSectionNavigation()

	return (
		<section
			id="home"
			ref={(node) => registerSection("home", node)}
			className="border-b border-border pb-14 pt-10 sm:pt-12"
		>
			<div className="container" data-reveal>
				<p className="mb-3 font-mono text-xs text-primary">~/portfolio $ whoami</p>
				<h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
					Tiva Salvation
					<br />
					Kamtafw<span className="text-primary">.</span>
				</h1>
				<p className="mt-5 font-mono text-sm text-primary sm:text-base">
					Fullstack Developer / Systems Design Engineer
				</p>
				<p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
					I build thoughtful digital products and the resilient systems behind them. From the first
					interaction to the last database query, I care about the whole picture.
				</p>
				<div className="mt-7 flex flex-wrap gap-3">
					<Button onClick={() => scrollToSection("contact")}>
						Get in touch
						<ArrowDown />
					</Button>
				</div>
			</div>
		</section>
	)
}
