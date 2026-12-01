import { CodeDivider } from "@/components/portfolio/code-divider"
import { ContactForm } from "@/components/portfolio/contact-form"
import { LuGithub, LuLinkedin, LuMail } from "react-icons/lu"
import { SectionHeader } from "@/components/portfolio/section-header"
import { useSectionNavigation } from "@/components/layout/section-navigation"
import { useHoverLift } from "@/hooks/use-hover-lift"
import { useReveal } from "@/hooks/use-reveal"
import { CONTACT_EMAIL } from "@/lib/contact"
import { useRef } from "react"

const socialLinks = [
	{
		href: `mailto:${CONTACT_EMAIL}`,
		icon: LuMail,
		label: "Email",
		handle: CONTACT_EMAIL,
	},
	{
		href: "https://github.com/kamtafw",
		icon: LuGithub,
		label: "GitHub",
		handle: "@kamtafw",
	},
	{
		href: "https://linkedin.com/in/salvation-tiva",
		icon: LuLinkedin,
		label: "LinkedIn",
		handle: "/in/salvation-tiva",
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
				<SectionHeader title="Get in touch" sub="04 / connect with me" centered />

				<div className="mx-auto mb-4 max-w-2xl text-center">
					<p className="text-muted-foreground leading-relaxed">
						Feel free to email me with your questions, project ideas or just to say hello!
					</p>
				</div>

				<div className="grid gap-10">
					{/* Contact Form */}
					<div className="mx-auto w-full max-w-[29.25rem]">
						<CodeDivider label="Send a Message" />

						<ContactForm />
					</div>

					{/* Social Links */}
					<div>
						<div className="mx-auto max-w-[29.25rem]">
							<CodeDivider label="Connect" />
						</div>

						<div
							ref={links}
							data-stagger
							className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center"
						>
							{socialLinks.map((link) => {
								const external = link.href.startsWith("http")

								return (
									<div key={link.label} data-stagger-item className="flex flex-col">
										<div {...itemProps} className="flex flex-1 flex-col">
											<a
												data-card
												href={link.href}
												target={external ? "_blank" : undefined}
												rel={external ? "noopener noreferrer" : undefined}
												className="group card-shade flex flex-1 items-center gap-4 rounded-xl border border-border bg-card px-5 py-4 transition-[border-color,box-shadow] duration-300"
											>
												<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
													<link.icon aria-hidden="true" className="h-5 w-5" />
												</span>
												<span className="min-w-0">
													<span className="block font-mono text-xs text-muted-foreground">
														{link.label}
													</span>
													<span className="block break-all text-sm font-medium text-foreground transition-colors group-hover:text-primary">
														{link.handle}
													</span>
												</span>
											</a>
										</div>
									</div>
								)
							})}
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
