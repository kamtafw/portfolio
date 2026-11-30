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
		id: "3",
		period: "Mar — Oct 2026",
		role: "Mobile & Frontend Engineer",
		company: "AppsCombo",
		url: "https://appscombo.com/",
		description:
			"Built and maintained critical components used to construct the AppsCombo's frontend and mobile, across the whole product. Worked closely with cross-functional teams, including developers, designers, testers, and product managers, to implement and ensure launch readiness.",
		tags: ["TypeScript", "React", "Next.js", "React Native", "LiveKit.js"],
	},
	{
		id: "2",
		period: "Feb — Nov 2025",
		role: "Developer",
		company: "nHub Foundation",
		url: "https://nhubfoundation.org/",
		description:
			"Collaborated with other student designers and engineers on pro-bono projects to create new brands, design systems, and websites for organizations in the community. ",
		tags: ["Python", "Django", "TypeScript", "React Native", "PostgreSQL"],
	},
	{
		id: "1",
		period: "2024 — 2025",
		role: "Engineering Intern",
		company: "PIPC",
		url: "https://pipcltd.com.ng/",
		description:
			"Worked with the accounts department to maintain stock valuation data. Designed and developed ETL pipeline for company-wide stock analysis and monitoring.",
		tags: ["Python", "Flask", "PostgreSQL"],
	},
]
