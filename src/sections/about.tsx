import { useSectionNavigation } from "@/components/layout/section-navigation"
import { TechTag } from "@/components/portfolio/tech-tag"
import { Button } from "@/components/ui/button"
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

	return (
		<section id="about" ref={(node) => registerSection("about", node)} className="py-16">
			<div className="container">
				<div className="mb-12 max-w-3xl" data-reveal>
					<p className="mb-3 font-mono text-xs text-primary">03 / the person behind the product</p>
					<h2 className="mb-4 text-2xl font-bold text-foreground sm:text-3xl">About me</h2>
				</div>

				<div className="grid gap-16 lg:grid-cols-3">
					{/* Main Content */}
					<div className="space-y-6 lg:col-span-2" data-reveal>
						<p className="text-lg text-foreground leading-relaxed">
							Hello! I'm <span className="text-primary font-medium">Tiva</span>, the bridge to take
							it from 0 to 1. I'm a software engineer with a knack for building digital products
							from carefully crafted architectures that separate a good product from an exceptional
							one. I thrive at the intersection of product engineering and systems thinking.
						</p>

						<p className="text-muted-foreground leading-relaxed">
							Previously, I was a mobile and frontend engineer at AppsCombo Ltd. I worked to bring
							alive core features like the AppsCombo Messenger and AppsCombo Events—real-time video
							broadcasting and live audience interaction. I partnered closely with the designers and
							backend team to ensure reliability is built into everything we ship. My experience in
							this role shaped me into a more well-rounded professional able to meet challenging
							demands and make pragmatic product decisions.
						</p>

						<p className="text-muted-foreground leading-relaxed">
							My deep understanding of both development and design principles enables me to lead and
							contribute to projects with a balanced and comprehensive approach.
						</p>

						<p className="text-muted-foreground leading-relaxed">
							Outside of work you can find me taking long walks in nature, spending quality time
							with friends and family, watching a game, or taking up a new challenge.
						</p>
					</div>

					<Button onClick={() => {}} className="w-[50%] font-mono">
						View Resume
						<Download />
					</Button>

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
