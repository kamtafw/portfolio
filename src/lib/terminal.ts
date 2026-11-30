import { featuredProjects } from "@/data/projects"

export const terminalCommands = [
	"help",
	"whoami",
	"projects",
	"skills",
	"contact",
	"resume",
	"theme",
	"clear",
	"exit",
]

const commandDescriptions: Record<string, string> = {
	help: "Show every available command and what it does",
	whoami: "Introduce Tiva and his engineering focus",
	projects: "List the five featured projects and jump to them",
	skills: "Jump to the Technologies & Tools section",
	contact: "Jump to the contact form and social links",
	resume: "Open the downloadable resume in a new tab",
	theme: "Switch between light and dark themes",
	clear: "Clear all previous terminal output",
	exit: "Close the floating terminal window",
}

export function runCommand(raw: string): { output: string; action?: string } {
	const command = raw.trim().toLowerCase()
	switch (command) {
		case "help":
			return {
				output: terminalCommands
					.map((name) => `${name.padEnd(8)} — ${commandDescriptions[name]}`)
					.join("\n"),
			}
		case "whoami":
			return {
				output:
					"Tiva Salvation Kamtafw\nFullstack software developer & systems design engineer.\nBuilding reliable products, from interface to infrastructure.",
			}
		case "projects":
			return {
				output: featuredProjects
					.map(
						(project, index) =>
							`${index + 1}. ${project.name}${project.status ? " [in progress]" : ""}`,
					)
					.join("\n"),
				action: "projects",
			}
		case "skills":
			return { output: "Opening Technologies & Tools.", action: "skills" }
		case "contact":
			return { output: "Let's build something worth shipping.", action: "contact" }
		case "resume":
			return { output: "Opening resume.pdf in a new tab.", action: "resume" }
		case "theme":
			return { output: "Theme switched.", action: "theme" }
		case "clear":
			return { output: "", action: "clear" }
		case "exit":
			return { output: "Terminal closed.", action: "close" }
		default:
			return {
				output: `Command not found: ${raw.trim()}. Type help to see the available commands.`,
			}
	}
}
