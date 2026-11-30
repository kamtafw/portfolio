import { describe, expect, test } from "bun:test"
import { createContactMailto } from "./contact"

describe("backend-free contact", () => {
	test("prepares a message for Tiva's email address", () => {
		expect(
			createContactMailto({
				name: "Ada Lovelace",
				email: "ada@example.com",
				message: "Hello Tiva",
			}),
		).toBe(
			"mailto:hello@tivakamtafw.dev?subject=Portfolio%20inquiry%20from%20Ada%20Lovelace&body=Name%3A%20Ada%20Lovelace%0AEmail%3A%20ada%40example.com%0A%0AHello%20Tiva",
		)
	})

	test("uses only a mailto handoff", () => {
		const link = createContactMailto({
			name: "Tiva",
			email: "visitor@example.com",
			message: "A project inquiry",
		})
		expect(link.startsWith("mailto:")).toBe(true)
		expect(link).not.toContain("http")
	})
})
