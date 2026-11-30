import { CodeDivider } from "@/components/portfolio/code-divider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Send, Download } from "lucide-react"
import { LuGithub, LuLinkedin, LuMail } from "react-icons/lu"
import { SectionHeader } from "@/components/portfolio/section-header"
import { useSectionNavigation } from "@/components/layout/section-navigation"
import { useHoverLift } from "@/hooks/use-hover-lift"
import { useReveal } from "@/hooks/use-reveal"
import { useRef } from "react"

const socialLinks = [
	{
		href: "https://github.com/tivakamtafw",
		icon: LuGithub,
		label: "GitHub",
		handle: "@tivakamtafw",
	},
	{
		href: "https://linkedin.com/in/tivakamtafw",
		icon: LuLinkedin,
		label: "LinkedIn",
		handle: "/in/tivakamtafw",
	},
	{
		href: "mailto:hello@tivakamtafw.dev",
		icon: LuMail,
		label: "Email",
		handle: "hello@tivakamtafw.dev",
	},
]

export default function Contact() {
	const { registerSection } = useSectionNavigation()
	const container = useReveal<HTMLDivElement>()
	const links = useRef<HTMLDivElement>(null)
	const { itemProps } = useHoverLift(links)

	return (
		<section
			id="contact"
			ref={(node) => registerSection("contact", node)}
			className="border-t border-border py-16"
		>
			<div ref={container} className="container">
				<SectionHeader title="Let's build something together." sub="04 / start a conversation" />

				<div className="max-w-2xl mb-4">
					<p className="text-muted-foreground leading-relaxed">
						Have a project, role, or idea in mind? I'm always open to interesting conversations
						about fullstack engineering, systems design, and product work.
					</p>
				</div>

				<div className="grid gap-10 lg:grid-cols-2">
					{/* Contact Form */}
					<div>
						<CodeDivider label="Send a Message" />

						<form data-stagger onSubmit={() => {}} className="space-y-6">
							<div data-stagger-item className="space-y-2">
								<Label htmlFor="name" className="font-mono text-sm">
									<span className="text-primary">//</span> Name
								</Label>
								<Input
									id="name"
									name="name"
									placeholder="Your name"
									className="bg-card border-border font-mono text-sm"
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
									placeholder="your@email.com"
									className="bg-card border-border font-mono text-sm"
								/>
							</div>

							<div data-stagger-item className="space-y-2">
								<Label htmlFor="message" className="font-mono text-sm">
									<span className="text-primary">//</span> Message
								</Label>
								<Textarea
									id="message"
									name="message"
									placeholder="Tell me about your project, opportunity, or idea..."
									rows={6}
									className="bg-card border-border font-mono text-sm resize-none"
								/>
							</div>

							<div data-stagger-item>
								<Button type="submit" className="font-mono">
									Send Message
									<Send className="ml-2 h-4 w-4" />
								</Button>
							</div>
						</form>
					</div>

					{/* Social Links */}
					<div>
						<CodeDivider label="Connect" />

						<div ref={links} data-stagger className="space-y-6">
							{socialLinks.map((link) => (
								<div key={link.label} data-stagger-item>
									<div {...itemProps}>
										<a
											data-card
											href={link.href}
											target="_blank"
											rel="noopener noreferrer"
											className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors group"
										>
											<div className="flex items-center justify-center w-12 h-12 bg-secondary rounded-lg group-hover:bg-primary/10 transition-colors">
												<link.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
											</div>
											<div>
												<p className="font-mono text-sm text-foreground group-hover:text-primary transition-colors">
													{link.label}
												</p>
												<p className="font-mono text-xs text-muted-foreground">{link.handle}</p>
											</div>
										</a>
									</div>
								</div>
							))}
						</div>

						{/* Resume Download */}
						<div data-reveal className="mt-6 p-4 bg-card border border-border rounded-lg">
							<p className="font-mono text-xs text-muted-foreground mb-3">
								<span className="text-primary">/*</span> Resume{" "}
								<span className="text-primary">*/</span>
							</p>
							<Button asChild variant="outline" className="w-full font-mono">
								<a href="/resume.pdf" download>
									Download Resume
									<Download className="ml-2 h-4 w-4" />
								</a>
							</Button>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
