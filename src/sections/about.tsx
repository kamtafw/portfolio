import { useSectionNavigation } from "@/components/layout/section-navigation"
import { SectionHeader } from "@/components/portfolio/section-header"
import { Button } from "@/components/ui/button"
import { RESUME_URL } from "@/data/links"
import { useReveal } from "@/hooks/use-reveal"
import { Download } from "lucide-react"

const stack = [
	"Javascript / TypeScript",
	"NodeJS",
	"Python",
	"React / React Native",
	"NextJS",
	"Django",
	"PostgreSQL",
	"Redis",
	"...and keen to learn something new!",
]

export default function About() {
	const { registerSection } = useSectionNavigation()

	const container = useReveal<HTMLDivElement>()

	return (
		<section
			id="about"
			ref={(node) => registerSection("about", node)}
			className="border-t border-border py-16"
		>
			<div ref={container} className="container">
				<SectionHeader title="About me" sub="03 / the person behind the product" />

				<div className="grid gap-12 md:grid-cols-3 md:gap-10 lg:gap-16">
					{/* Main Content */}
					<div className="space-y-8 md:col-span-2">
						<div data-stagger className="space-y-6">
							<p data-stagger-item className="text-lg text-foreground leading-relaxed">
								Hello! I'm <span className="text-primary font-medium">Tiva</span>, the bridge to
								take it from 0 to 1. I'm a software engineer with a knack for building digital
								products from carefully crafted architectures that separate a good product from an
								exceptional one. I thrive at the intersection of product engineering and systems
								thinking.
							</p>

							<p data-stagger-item className="text-muted-foreground leading-relaxed">
								Previously, I was a mobile and frontend engineer at AppsCombo Ltd. I worked to bring
								alive core features like the AppsCombo Messenger and AppsCombo Events—real-time
								video broadcasting and live audience interaction. I partnered closely with the
								designers and backend team to ensure reliability is built into everything we ship.
								My experience in this role shaped me into a more well-rounded professional able to
								meet challenging demands and make pragmatic product decisions.
							</p>

							<p data-stagger-item className="text-muted-foreground leading-relaxed">
								My deep understanding of both development and design principles enables me to lead
								and contribute to projects with a balanced and comprehensive approach.
							</p>

							<p data-stagger-item className="text-muted-foreground leading-relaxed">
								Outside of work you can find me taking long walks in nature, spending quality time
								with friends and family, watching a game, or taking up a new challenge.
							</p>
						</div>

						<div data-reveal>
							<Button asChild className="w-full font-mono sm:w-1/2">
								<a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
									View Resume
									<Download aria-hidden="true" />
									<span className="sr-only"> (opens in a new tab)</span>
								</a>
							</Button>
						</div>
					</div>

					{/* Sidebar */}
					<div className="space-y-8">
						{/* Tech Stack */}
						<div>
							<h2 className="font-mono text-sm text-primary mb-4">
								<span className="text-muted-foreground">/*</span> Stack{" "}
								<span className="text-muted-foreground">*/</span>
							</h2>
							<ul className="space-y-2">
								{stack.map((tech) => (
									<li
										key={tech}
										className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
									>
										<span className="text-primary mr-2">$</span>
										{tech}
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
