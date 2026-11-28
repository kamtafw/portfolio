import { Code2, Database, Layers } from "lucide-react"

const specialties = [
	{
		icon: Code2,
		title: "Product engineering",
		detail: "Interfaces, APIs, and the details in between.",
	},
	{
		icon: Database,
		title: "Distributed systems",
		detail: "Reliable services designed for real-world load.",
	},
	{ icon: Layers, title: "Systems thinking", detail: "Simple foundations. Room to grow." },
]

export default function Skills() {
	return (
		<section id="skills" className="border-y border-border bg-secondary/40 py-10">
			<div className="container grid gap-7 sm:grid-cols-3">
				{specialties.map((item) => (
					<div key={item.title}>
						<item.icon className="mb-4 h-5 w-5 text-primary" />
						<h2 className="mb-2 text-base">{item.title}</h2>
						<p className="text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
					</div>
				))}
			</div>
		</section>
	)
}
