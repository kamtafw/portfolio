import { TechTag } from "@/components/portfolio/tech-tag"
import { Button } from "@/components/ui/button"
import { Download, BookOpen } from "lucide-react"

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

const readingList = [
	{ title: "Designing Data-Intensive Applications", author: "Martin Kleppmann" },
	{ title: "A Philosophy of Software Design", author: "John Ousterhout" },
	{ title: "Building Micro-Frontends", author: "Michael Geers" },
]

export default function About() {
	return (
		<section id="about" className="py-16">
			<div className="container">
				<div className="mb-8 flex flex-wrap items-end gap-3">
					<div>
						<p className="mb-3 font-mono text-xs text-primary">
							03 / the person behind the product
						</p>
						<h2 className="text-2xl sm:text-3xl">About me</h2>
					</div>
				</div>

				<div className="grid gap-16 lg:grid-cols-3">
					{/* Main Content */}
					<div className="lg:col-span-2 space-y-6">
						<div className="opacity-0 animate-fade-in-up stagger-1">
							<p className="text-lg text-foreground leading-relaxed">
								Hello! I'm <span className="text-primary font-medium">Tiva</span>, the bridge to
								take it from 0 to 1. I'm a software engineer with a knack for building digital
								products from carefully crafted architectures that separate a good product from an
								exceptional one. I thrive at the intersection of product engineering and systems
								thinking.
							</p>
						</div>

						<div className="opacity-0 animate-fade-in-up stagger-2">
							<p className="text-muted-foreground leading-relaxed">
								Previously, I was a mobile and frontend engineer at AppsCombo Ltd. I worked to bring
								alive core features like the AppsCombo Messenger and AppsCombo Events—real-time
								video broadcasting and live audience interaction. I partnered closely with the
								designers and backend team to ensure reliability is built into everything we ship.
								My experience in this role shaped me into a more well-rounded professional able to
								meet challenging demands and make pragmatic product decisions.
							</p>
						</div>

						<div className="opacity-0 animate-fade-in-up stagger-4">
							<p className="text-muted-foreground leading-relaxed">
								My deep understanding of both development and design principles enables me to lead
								and contribute to projects with a balanced and comprehensive approach.
							</p>
						</div>

						<div className="opacity-0 animate-fade-in-up stagger-4">
							<p className="text-muted-foreground leading-relaxed">
								Outside of work you can find me taking long walks in nature, spending quality time
								with friends and family, watching a game, or taking up a new challenge.
							</p>
						</div>
					</div>

					{/* Sidebar */}
					<div className="space-y-8">
						<div className="opacity-0 animate-fade-in-up stagger-1">
							<Button asChild className="w-full font-mono">
								<a href="/resume.pdf" download>
									Download Resume
									<Download className="ml-2 h-4 w-4" />
								</a>
							</Button>
						</div>

						{/* Skills */}
						<div className="opacity-0 animate-fade-in-up stagger-2">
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
						<div className="opacity-0 animate-fade-in-up stagger-3">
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

						{/* Experience */}
						<div className="opacity-0 animate-fade-in-up stagger-4">
							<h2 className="font-mono text-sm text-primary mb-4">
								<span className="text-muted-foreground">/*</span> Experience{" "}
								<span className="text-muted-foreground">*/</span>
							</h2>
							<div className="space-y-3 text-sm text-muted-foreground">
								<p>6+ years in software engineering</p>
								<p>Fullstack & systems design focus</p>
								<p>Remote-first since 2019</p>
							</div>
						</div>

						{/* Reading List */}
						<div className="opacity-0 animate-fade-in-up stagger-4">
							<h2 className="font-mono text-sm text-primary mb-4">
								<span className="text-muted-foreground">/*</span> Reading{" "}
								<span className="text-muted-foreground">*/</span>
							</h2>
							<div className="space-y-3">
								{readingList.map((book) => (
									<div key={book.title} className="flex items-start gap-3">
										<BookOpen className="h-4 w-4 text-primary mt-0.5 shrink-0" />
										<div>
											<p className="text-sm text-foreground">{book.title}</p>
											<p className="text-xs text-muted-foreground">{book.author}</p>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
