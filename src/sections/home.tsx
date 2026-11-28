import { InteractiveTerminal } from "@/components/portfolio/interactive-terminal"
import { Button } from "@/components/ui/button"
import { ArrowDown, Download } from "lucide-react"
import { LuGithub } from "react-icons/lu"

export default function Home() {
	return (
		<section id="home" className="border-b border-border pb-10 pt-10 sm:pt-12">
			<div className="container">
				<p className="mb-5 flex items-center gap-2 font-mono text-xs text-muted-foreground">
					<span className="h-2 w-2 rounded-full bg-primary" />
					Open to opportunities & collaborations
				</p>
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
				<div className="mb-7 mt-6 flex flex-wrap gap-3">
					<Button asChild>
						<a href="#projects">
							Explore my work
							<ArrowDown />
						</a>
					</Button>
					<Button asChild variant="outline">
						<a href="/resume.pdf" download>
							<Download />
							Resume
						</a>
					</Button>
					<Button asChild variant="ghost" size="icon" title="GitHub">
						<a
							href="https://github.com/tivakamtafw"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="GitHub"
						>
							<LuGithub />
						</a>
					</Button>
				</div>
				<InteractiveTerminal />
			</div>
		</section>
	)
}
