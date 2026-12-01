import { afterEach, describe, expect, test } from "bun:test"
import { createContactMailto, sendContactMessage } from "./contact"

const contact = { name: "Ada Lovelace", email: "ada@example.com", message: "Hello Tiva" }
const realFetch = globalThis.fetch

afterEach(() => {
	globalThis.fetch = realFetch
})

const respondWith = (status, body) => {
	const calls = []
	globalThis.fetch = async (url, options) => {
		calls.push({ url, body: JSON.parse(options.body) })
		return new Response(JSON.stringify(body), { status })
	}
	return calls
}

describe("email fallback", () => {
	test("prepares a message for Tiva's email address", () => {
		expect(createContactMailto(contact)).toBe(
			"mailto:tivasalvation@gmail.com?subject=Portfolio%20inquiry%20from%20Ada%20Lovelace&body=Name%3A%20Ada%20Lovelace%0AEmail%3A%20ada%40example.com%0A%0AHello%20Tiva",
		)
	})
})

describe("sending", () => {
	test("posts the message and access key to Web3Forms", async () => {
		const calls = respondWith(200, { success: true })
		await sendContactMessage(contact, "test-key")
		expect(calls).toHaveLength(1)
		expect(calls[0].url).toBe("https://api.web3forms.com/submit")
		expect(calls[0].body).toMatchObject({ ...contact, access_key: "test-key" })
		expect(calls[0].body).not.toHaveProperty("botcheck")
	})

	test("passes a ticked honeypot on to the service", async () => {
		const calls = respondWith(200, { success: true })
		await sendContactMessage(contact, "test-key", true)
		expect(calls[0].body.botcheck).toBe(true)
	})

	test("rejects when the service reports failure", async () => {
		respondWith(400, { success: false, message: "Invalid access key" })
		await expect(sendContactMessage(contact, "bad-key")).rejects.toThrow(
			"status 400): Invalid access key",
		)
	})

	test("rejects a 200 response that is not a success", async () => {
		respondWith(200, { success: false })
		await expect(sendContactMessage(contact, "test-key")).rejects.toThrow("no reason given")
	})
})
