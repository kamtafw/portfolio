import { describe, expect, test } from "bun:test"
import { runCommand } from "./terminal"
import { featuredProjects } from "../data/projects"

describe("portfolio rules", () => {
	test("shows five featured projects", () => expect(featuredProjects).toHaveLength(5))
	test("includes current logistics work in featured projects", () => {
		expect(featuredProjects.filter((p) => p.status === "In progress").map((p) => p.slug)).toEqual([
			"event-driven-logistics-mesh",
		])
	})
	test("terminal navigates to the same-page contact section", () =>
		expect(runCommand(" contact ").action).toBe("contact"))
	test("terminal lists all five featured projects", () =>
		expect(runCommand("projects").output.split("\n")).toHaveLength(5))
})
