import { useRef, useState, type FormEvent } from "react"
import { Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
	CONTACT_EMAIL,
	createContactMailto,
	sendContactMessage,
	type ContactMessage,
} from "@/lib/contact"

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

type Status =
	| { state: "idle" | "sending" | "sent" }
	| { state: "invalid" }
	| { state: "failed"; mailto: string }

const fieldClass = "bg-card border-border font-mono text-sm"

export function ContactForm() {
	const [status, setStatus] = useState<Status>({ state: "idle" })
	// A ref blocks a second submit immediately, before React re-renders
	const inFlight = useRef(false)
	const sending = status.state === "sending"

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()

		console.log("HELLO WORLD.")

		if (inFlight.current) return

		const form = event.currentTarget
		const data = new FormData(form)
		const read = (field: keyof ContactMessage) => String(data.get(field) ?? "").trim()
		const contact = { name: read("name"), email: read("email"), message: read("message") }

		// The browser's "required" check accepts fields that contain only spaces
		if (!contact.name || !contact.email || !contact.message) {
			setStatus({ state: "invalid" })
			return
		}

		const failed: Status = { state: "failed", mailto: createContactMailto(contact) }

		console.log("SENDING message. ACCESS_KEY:", ACCESS_KEY)

		if (!ACCESS_KEY) {
			console.warn("VITE_WEB3FORMS_ACCESS_KEY is not set, so the contact form cannot send.")
			setStatus(failed)
			return
		}

		inFlight.current = true
		setStatus({ state: "sending" })

		try {
			await sendContactMessage(contact, ACCESS_KEY, data.has("botcheck"))
			form.reset()
			setStatus({ state: "sent" })
		} catch (error) {
			console.error(error)
			// The typed message stays in the form so nothing is lost
			setStatus(failed)
		} finally {
			inFlight.current = false
		}
	}

	return (
		<form data-stagger onSubmit={handleSubmit} className="space-y-6">
			<div data-stagger-item className="space-y-2">
				<Label htmlFor="name" className="font-mono text-sm">
					<span className="text-primary">//</span> Name
				</Label>
				<Input
					id="name"
					name="name"
					autoComplete="name"
					required
					maxLength={100}
					readOnly={sending}
					placeholder="Your name"
					className={fieldClass}
				/>
			</div>

			<div data-stagger-item className="space-y-2">
				<Label htmlFor="email" className="font-mono text-sm">
					<span className="text-primary">//</span> Email
				</Label>
				<Input
					id="email"
					name="email"
					type="email"
					autoComplete="email"
					required
					maxLength={254}
					readOnly={sending}
					placeholder="your@email.com"
					className={fieldClass}
				/>
			</div>

			<div data-stagger-item className="space-y-2">
				<Label htmlFor="message" className="font-mono text-sm">
					<span className="text-primary">//</span> Message
				</Label>
				<Textarea
					id="message"
					name="message"
					required
					maxLength={5000}
					readOnly={sending}
					rows={6}
					placeholder="Tell me about your project, opportunity, or idea..."
					className={`${fieldClass} resize-none`}
				/>
			</div>

			{/* Honeypot: hidden from people, but automated spam tends to tick it */}
			<input
				type="checkbox"
				name="botcheck"
				tabIndex={-1}
				autoComplete="off"
				aria-hidden="true"
				className="hidden"
			/>

			<div data-stagger-item>
				<Button type="submit" disabled={sending} className="font-mono">
					{sending ? "Sending..." : "Send Message"}
					<Send aria-hidden="true" className="ml-2 h-4 w-4" />
				</Button>
			</div>

			{/* Always rendered so screen readers announce changes */}
			<p role="status" className="font-mono text-sm leading-relaxed empty:!mt-0">
				{status.state === "sent" && (
					<span className="text-primary">Message sent. Thank you, I'll be in touch.</span>
				)}
				{status.state === "invalid" && (
					<span className="text-foreground">Please fill in your name, email and message.</span>
				)}
				{status.state === "failed" && (
					<span className="text-foreground">
						Your message wasn't sent.{" "}
						<a href={status.mailto} className="text-primary underline underline-offset-4">
							Email it to me instead
						</a>{" "}
						<span className="inline-block max-w-full break-all text-muted-foreground">
							({CONTACT_EMAIL})
						</span>
					</span>
				)}
			</p>
		</form>
	)
}
