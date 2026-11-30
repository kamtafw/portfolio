export interface Experience {
	id: string
	period: string
	role: string
	company: string
	url?: string
	previousRoles?: readonly string[]
	description: string
	tags: readonly string[]
}

export const experiences: readonly Experience[] = [
	{
		id: "current",
		period: "2024 — Present",
		role: "Senior Frontend Engineer",
		company: "Example Co",
		url: "https://example.com",
		description:
			"Placeholder: describe the components or systems you build, who you work with, and the practices you champion.",
		tags: ["TypeScript", "React", "Storybook"],
	},
	{
		id: "previous",
		period: "2021 — 2024",
		role: "Lead Engineer",
		company: "Sample Studio",
		url: "https://example.com",
		previousRoles: ["Senior Engineer", "Engineer"],
		description:
			"Placeholder: summarise the products you shipped, the kind of clients you served, and how you supported your team.",
		tags: ["TypeScript", "Next.js", "React Native", "Node.js"],
	},
	{
		id: "earlier",
		period: "2019 — 2021",
		role: "Software Developer",
		company: "Demo Labs",
		url: "https://example.com",
		description:
			"Placeholder: outline the features you developed, the problems you solved, and what you learned along the way.",
		tags: ["Python", "Django", "PostgreSQL"],
	},
	{
		id: "first",
		period: "Jul — Dec 2018",
		role: "Engineering Intern",
		company: "Placeholder Inc",
		url: "https://example.com",
		description:
			"Placeholder: note the project you joined, your specific contribution, and the tools you picked up.",
		tags: ["JavaScript", "HTML", "CSS"],
	},
]
