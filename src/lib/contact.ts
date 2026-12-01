export const CONTACT_EMAIL = "tivasalvation@gmail.com"

const ENDPOINT = "https://api.web3forms.com/submit"
const TIMEOUT_MS = 15_000

export interface ContactMessage {
	name: string
	email: string
	message: string
}

/** Fallback for when online sending fails: a pre-filled email draft. */
export function createContactMailto({ name, email, message }: ContactMessage) {
	const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
	const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
	return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
}

/**
 * Delivers a message through Web3Forms, which emails it to the address that owns
 * the access key. Resolves only when the service confirms success.
 */
export async function sendContactMessage(
	contact: ContactMessage,
	accessKey: string,
	botcheck = false,
) {
	const response = await fetch(ENDPOINT, {
		method: "POST",
		headers: { "Content-Type": "application/json", Accept: "application/json" },
		body: JSON.stringify({
			access_key: accessKey,
			subject: `Portfolio inquiry from ${contact.name}`,
			...contact,
			// Like an HTML checkbox, the honeypot is only sent when ticked
			...(botcheck && { botcheck }),
		}),
		signal: AbortSignal.timeout(TIMEOUT_MS),
	})

	const result: { success?: boolean; message?: string } = await response.json()

	if (!response.ok || !result.success) {
		const reason = result.message ?? "no reason given"
		throw new Error(`Message was not accepted (status ${response.status}): ${reason}`)
	}
}
