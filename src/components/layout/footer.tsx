import { LuGithub, LuLinkedin, LuMail } from "react-icons/lu"

const socialLinks = [
	{ href: "https://github.com/kamtafw", icon: LuGithub, label: "GitHub" },
	{ href: "https://linkedin.com/in/salvation-tiva", icon: LuLinkedin, label: "LinkedIn" },
	{ href: "mailto:tivasalvation@gmail.com", icon: LuMail, label: "Email" },
]

export function Footer() {
	const currentYear = new Date().getFullYear()

	return (
		<footer className="border-t border-border bg-background">
			<div className="container py-8">
				<div className="flex flex-col items-center justify-between gap-6 md:flex-row">
					{/* Copyright */}
					<p className="font-mono text-sm text-muted-foreground">
						<span className="text-primary">//</span> © {currentYear} Tiva Salvation Kamtafw
					</p>

					{/* Footer Links */}
					<div className="flex items-center gap-6">
						<a
							href="/#home"
							className="font-mono text-sm text-muted-foreground hover:text-primary transition-colors"
						>
							Back to top ↑
						</a>
					</div>

					{/* Social Links */}
					<div className="flex items-center gap-4">
						{socialLinks.map((link) => (
							<a
								key={link.label}
								href={link.href}
								target="_blank"
								rel="noopener noreferrer"
								className="text-muted-foreground hover:text-primary transition-colors"
								aria-label={link.label}
							>
								<link.icon className="h-5 w-5" />
							</a>
						))}
					</div>
				</div>
			</div>
		</footer>
	)
}
