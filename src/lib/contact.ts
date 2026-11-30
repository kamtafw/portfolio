export interface ContactMessage {
	name: string
	email: string
	message: string
}

export function createContactMailto({ name, email, message }: ContactMessage) {
	const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
	const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
	return `mailto:hello@tivakamtafw.dev?subject=${subject}&body=${body}`
}
