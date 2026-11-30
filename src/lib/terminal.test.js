import { describe, expect, test } from "bun:test"
import { runCommand, terminalCommands } from "./terminal"
import { featuredProjects } from "../data/projects"

describe("portfolio rules", () => {
	test("shows five featured projects", () => expect(featuredProjects).toHaveLength(5))
	test("includes current logistics work in featured projects", () => {
		expect(
			featuredProjects
				.filter((project) => project.status === "In progress")
				.map((project) => project.slug),
		).toEqual(["event-driven-logistics-mesh"])
	})
	test("terminal navigates to the same-page contact section", () =>
		expect(runCommand(" contact ").action).toBe("contact"))
	test("terminal lists all five featured projects", () =>
		expect(runCommand("projects").output.split("\n")).toHaveLength(5))
	test("help describes every available command", () => {
		const lines = runCommand("help").output.split("\n")
		expect(lines).toHaveLength(terminalCommands.length)
		terminalCommands.forEach((command, index) => {
			expect(lines[index].startsWith(command)).toBe(true)
			expect(lines[index]).toContain(" — ")
			expect(lines[index].split(" — ")[1].length).toBeGreaterThan(20)
		})
	})
	test("support is not a terminal command", () => {
		expect(terminalCommands).not.toContain("support")
		expect(runCommand("support").output).toContain("Command not found")
	})
	test("exit closes the floating terminal", () => expect(runCommand("exit").action).toBe("close"))
})
