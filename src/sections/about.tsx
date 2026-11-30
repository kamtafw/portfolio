import { useSectionNavigation } from "@/components/layout/section-navigation"
import { SectionHeader } from "@/components/portfolio/section-header"
import { TechTag } from "@/components/portfolio/tech-tag"
import { Button } from "@/components/ui/button"
import { useReveal } from "@/hooks/use-reveal"
import { Download } from "lucide-react"

const skills = [
	"Systems Architecture",
	"Fullstack Engineering",
	"API & Database Design",
	"Performance Optimization",
	"Technical Leadership",
	"Product Development",
]

const stack = [
	"TypeScript",
	"React",
	"Next.js",
	"Node.js",
	"Go",
	"PostgreSQL",
	"Redis",
	"Docker",
	"Kubernetes",
	"AWS",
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
								Hello! I'm <span className="text-primary font-medium">Tiva</span>, the bridge to take
								it from 0 to 1. I'm a software engineer with a knack for building digital products
								from carefully crafted architectures that separate a good product from an exceptional
								one. I thrive at the intersection of product engineering and systems thinking.
							</p>

							<p data-stagger-item className="text-muted-foreground leading-relaxed">
								Previously, I was a mobile and frontend engineer at AppsCombo Ltd. I worked to bring
								alive core features like the AppsCombo Messenger and AppsCombo Events—real-time video
								broadcasting and live audience interaction. I partnered closely with the designers and
								backend team to ensure reliability is built into everything we ship. My experience in
								this role shaped me into a more well-rounded professional able to meet challenging
								demands and make pragmatic product decisions.
							</p>

							<p data-stagger-item className="text-muted-foreground leading-relaxed">
								My deep understanding of both development and design principles enables me to lead and
								contribute to projects with a balanced and comprehensive approach.
							</p>

							<p data-stagger-item className="text-muted-foreground leading-relaxed">
								Outside of work you can find me taking long walks in nature, spending quality time
								with friends and family, watching a game, or taking up a new challenge.
							</p>
						</div>

						<div data-reveal>
							<Button onClick={() => {}} className="w-full font-mono sm:w-1/2">
								View Resume
								<Download />
							</Button>
						</div>
					</div>

					{/* Sidebar */}
					<div className="space-y-8">
						{/* Skills */}
						<div>
							<h2 className="font-mono text-sm text-primary mb-4">
								<span className="text-muted-foreground">/*</span> Skills{" "}
								<span className="text-muted-foreground">*/</span>
							</h2>
							<ul className="space-y-2">
								{skills.map((skill) => (
									<li
										key={skill}
										className="text-sm text-muted-foreground transition-colors hover:text-foreground"
									>
										<span className="text-primary mr-2">→</span>
										{skill}
									</li>
								))}
							</ul>
						</div>

						{/* Tech Stack */}
						<div>
							<h2 className="font-mono text-sm text-primary mb-4">
								<span className="text-muted-foreground">/*</span> Stack{" "}
								<span className="text-muted-foreground">*/</span>
							</h2>
							<div className="flex flex-wrap gap-2">
								{stack.map((tech) => (
									<TechTag key={tech}>{tech}</TechTag>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
