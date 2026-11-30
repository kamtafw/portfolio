import { LuGithub, LuLinkedin, LuMail } from "react-icons/lu"
import { useSectionNavigation } from "./section-navigation"
import { Button } from "../ui/button"

const socialLinks = [
	{ href: "https://github.com/kamtafw", icon: LuGithub, label: "GitHub" },
	{ href: "https://linkedin.com/in/salvation-tiva", icon: LuLinkedin, label: "LinkedIn" },
	{ href: "mailto:tivasalvation@gmail.com", icon: LuMail, label: "Email" },
]

export function Footer() {
	const currentYear = new Date().getFullYear()
	const { scrollToSection } = useSectionNavigation()

	return (
		<footer className="border-t border-border bg-background">
			<div className="container py-8">
				<div className="flex flex-col items-center justify-between gap-6 md:flex-row">
					{/* Copyright */}
					<p className="font-mono text-sm text-muted-foreground">
						<span className="text-primary">//</span> © {currentYear} Tiva Salvation Kamtafw
					</p>

					{/* Footer Links */}
					<Button
						variant="link"
						onClick={() => scrollToSection("home")}
						className="h-auto p-0 font-mono text-sm text-muted-foreground"
					>
						Back to top ↑
					</Button>

					{/* Social Links */}
					<div className="flex items-center gap-4">
						{socialLinks.map((link) => (
							<a
								key={link.label}
								href={link.href}
								target={link.href.startsWith("http") ? "_blank" : undefined}
								rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
								className="text-muted-foreground transition-colors hover:text-primary "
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
