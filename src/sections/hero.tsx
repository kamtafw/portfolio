import { Button } from "@/components/ui/button"
import { CodeLabel } from "@/components/ui/code-label"
import { TypingCursor } from "@/components/ui/typing-cursor"
import { ArrowRight } from "lucide-react"

export default function Hero() {
	return (
		<section id="hero" className="relative min-h-[80vh] flex items-center bg-grid">
			<div className="container">
				<div className="max-w-3xl opacity-0 animate-fade-in-up">
					{/* Code-style label */}
					<CodeLabel className="mb-6">Fullstack Developer & Systems Engineer</CodeLabel>

					{/* Headline with typing cursor */}
					<h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
						Hi, I'm Tiva Salvation Kamtafw.
						<br />
						<span className="text-muted-foreground">I build systems that scale.</span>
						<TypingCursor />
					</h1>

					{/* Subheadline */}
					<p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed opacity-0 animate-fade-in-up stagger-1">
						A fullstack software developer and systems design engineer focused on resilient
						architectures, clean APIs, and products that perform under real-world load.
					</p>

					{/* CTA */}
					<div className="opacity-0 animate-fade-in-up stagger-2">
						<Button asChild size="lg" className="font-mono transition-transform hover:scale-105">
							<a href="#work">
								View Work
								<ArrowRight className="ml-2 h-4 w-4" />
							</a>
						</Button>
					</div>
				</div>
			</div>
		</section>
	)
}
