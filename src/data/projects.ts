export interface Project {
	name: string
	slug: string
	description: string[]
	stack: string[]
	impact?: string
	status?: "In progress"
}

export const projects: readonly Project[] = [
	{
		name: "Book Flight",
		slug: "book-flight",
		status: "In progress",
		description: [
			"A Nigeria-first, internationally capable flight-booking application supporting domestic and international travel, built with a focus on delivering a reliable booking experience beyond appealing visuals.",
			"My engineering approach emphasize clearly defined system boundaries and contracts between the application and its external dependencies, including Duffel, its flight inventory provider, and the payment service. This will help manage complex booking data and handle integration failures and unexpected quirks gracefully.",
			"Anticipate the final product. I'm working to create a reliable and fault-tolerant flight-booking experience.",
		],
		stack: ["JavaScript", "TypeScript", "React Native", "Duffel", "Appwrite"],
		impact: "Current focus: booking readiness, payment lifecycle, and reliability at scale",
	},
	{
		name: "Vantage",
		slug: "vantage",
		description: [
			"An offline-first Field Inspector platform I designed and built for users operating in low-connectivity environments. The full-stack architecture supports uninterrupted inspection workflows through local data persistence, background synchronization, and conflict resolution. This ensures data integrity even under unreliable network conditions.",
		],
		stack: ["React Native", "TypeScript", "Python", "PostgreSQL"],
	},
	{
		name: "ILERA",
		slug: "ilera",
		description: [
			"Livestock health coordination app for monitoring animal activity and vital health records. With the local persistence, field workers can record observations when offline.",
		],
		stack: ["Next.js", "TypeScript", "WebSockets", "PostgreSQL", "Redis", "Prisma"],
	},
]

export const featuredProjects = projects.slice(0, 3)
