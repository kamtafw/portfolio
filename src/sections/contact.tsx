import { CodeDivider } from "@/components/portfolio/code-divider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Send, Download } from "lucide-react"
import { LuGithub, LuLinkedin, LuMail } from "react-icons/lu"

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
	return (
		<section id="contact" className="py-20">
			<div className="container">
				{/* Page Header */}
				<div className="max-w-2xl mb-12">
					<h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Contact</h1>
					<p className="text-muted-foreground leading-relaxed">
						Have a project, role, or idea in mind? I'm always open to interesting conversations
						about fullstack engineering, systems design, and product work.
					</p>
				</div>

				<div className="grid gap-16 lg:grid-cols-2">
					{/* Contact Form */}
					<div>
						<CodeDivider label="Send a Message" />

						<form onSubmit={() => {}} className="space-y-6">
							<div className="space-y-2">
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

							<div className="space-y-2">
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

							<div className="space-y-2">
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

							<Button type="submit" className="font-mono">
								<>
									Send Message
									<Send className="ml-2 h-4 w-4" />
								</>
							</Button>
						</form>
					</div>

					{/* Social Links */}
					<div>
						<CodeDivider label="Connect" />

						<div className="space-y-6">
							{socialLinks.map((link) => (
								<a
									key={link.label}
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
							))}
						</div>

						{/* Resume Download */}
						<div className="mt-6 p-4 bg-card border border-border rounded-lg">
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

						{/* Availability */}
						<div className="mt-6 p-4 bg-card border border-border rounded-lg">
							<p className="font-mono text-xs text-muted-foreground mb-2">
								<span className="text-primary">/*</span> Availability{" "}
								<span className="text-primary">*/</span>
							</p>
							<p className="text-sm text-foreground">
								Currently open to full-time, contract, and advisory opportunities.
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
