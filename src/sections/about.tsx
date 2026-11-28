import { CodeDivider } from "@/components/portfolio/code-divider"
import { TechTag } from "@/components/portfolio/tech-tag"
import { Button } from "@/components/ui/button"
import { Download, BookOpen, Gamepad2, Map, Music, Dumbbell } from "lucide-react"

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

const hobbies = [
	{
		label: "Hiking & maps",
		icon: Map,
		description: "I collect trail maps and plan multi-day hikes.",
	},
	{
		label: "Strategy games",
		icon: Gamepad2,
		description: "Chess, RTS, and anything with a steep learning curve.",
	},
	{
		label: "Strength training",
		icon: Dumbbell,
		description: "A non-negotiable part of my weekly routine.",
	},
	{
		label: "Music production",
		icon: Music,
		description: "Experimenting with synthesizers and lo-fi beats.",
	},
]

export default function About() {
	return (
		<section id="about" className="py-20">
			<div className="container">
				{/* Page Header */}
				<div className="max-w-3xl mb-12 opacity-0 animate-fade-in-up">
					<h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">About</h1>
				</div>

				<div className="grid gap-16 lg:grid-cols-3">
					{/* Main Content */}
					<div className="lg:col-span-2 space-y-6">
						{/* Developer Photo */}
						<div className="mb-8 opacity-0 animate-fade-in-up stagger-1">
							<div className="relative w-32 h-32 md:w-40 md:h-40 rounded-lg overflow-hidden border-2 border-primary/30 transition-all duration-300 hover:border-primary bg-card flex items-center justify-center">
								<span className="font-mono text-4xl text-primary">TS</span>
							</div>
						</div>

						<div className="opacity-0 animate-fade-in-up stagger-1">
							<p className="text-lg text-foreground leading-relaxed">
								I'm <span className="text-primary font-medium">Tiva Salvation Kamtafw</span>, a
								fullstack software developer and systems design engineer. I build digital products
								that need to be fast, reliable, and easy to reason about — from the database schema
								and API contracts up to the user interface.
							</p>
						</div>

						<div className="opacity-0 animate-fade-in-up stagger-2">
							<p className="text-muted-foreground leading-relaxed">
								My work sits at the intersection of product engineering and systems thinking. I
								enjoy the frontend craft of component architecture and interaction design just as
								much as the backend work of modeling domains, designing resilient services, and
								optimizing for throughput and correctness under load.
							</p>
						</div>

						<div className="opacity-0 animate-fade-in-up stagger-3">
							<p className="text-muted-foreground leading-relaxed">
								Over the years I've shipped products in e-commerce, fintech, logistics, and
								developer tools. I care about observability, maintainability, and writing code that
								the next engineer can understand and extend without heroic effort.
							</p>
						</div>

						<div className="opacity-0 animate-fade-in-up stagger-4">
							<CodeDivider label="Philosophy" />
						</div>

						<div className="space-y-4 font-mono text-sm opacity-0 animate-fade-in-up stagger-4">
							<p className="text-muted-foreground transition-colors hover:text-foreground">
								<span className="text-primary">{"//"}</span> Design systems before optimizing them
							</p>
							<p className="text-muted-foreground transition-colors hover:text-foreground">
								<span className="text-primary">{"//"}</span> Measure impact, not just output
							</p>
							<p className="text-muted-foreground transition-colors hover:text-foreground">
								<span className="text-primary">{"//"}</span> Simple code survives complexity
							</p>
							<p className="text-muted-foreground transition-colors hover:text-foreground">
								<span className="text-primary">{"//"}</span> Document the why, not just the how
							</p>
						</div>

						<div className="opacity-0 animate-fade-in-up stagger-4">
							<CodeDivider label="Beyond the Code" />
						</div>

						<div className="grid gap-4 sm:grid-cols-2 opacity-0 animate-fade-in-up stagger-4">
							{hobbies.map((hobby) => (
								<div
									key={hobby.label}
									className="p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
								>
									<div className="flex items-center gap-3 mb-2">
										<hobby.icon className="h-5 w-5 text-primary" />
										<h3 className="font-mono text-sm text-foreground">{hobby.label}</h3>
									</div>
									<p className="text-sm text-muted-foreground">{hobby.description}</p>
								</div>
							))}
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
