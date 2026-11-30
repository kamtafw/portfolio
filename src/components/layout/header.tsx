import { useRef, useState } from "react"
import { Menu, Terminal } from "lucide-react"

import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme/theme-toggle"
import { useSectionNavigation, type SectionId } from "./section-navigation"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"

const navItems: Array<{ id: SectionId; label: string }> = [
	{ id: "projects", label: "Projects" },
	{ id: "work", label: "Work" },
	{ id: "about", label: "About" },
	{ id: "contact", label: "Contact" },
]

export function Header() {
	const [isOpen, setIsOpen] = useState(false)
	const { scrollToSection } = useSectionNavigation()

	const header = useRef<HTMLElement>(null)
	const progress = useRef<HTMLDivElement>(null)

	useGSAP(
		() => {
			const media = gsap.matchMedia()
			media.add(MOTION_OK, () => {
				gsap.from(header.current, {
					yPercent: -100,
					duration: 0.6,
					ease: "power3.out",
					clearProps: "transform",
				})
				gsap.fromTo(
					progress.current,
					{ scaleX: 0 },
					{
						scaleX: 1,
						ease: "none",
						scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
					},
				)
			})
		},
		{ scope: header },
	)

	const navigate = (id: SectionId) => {
		setIsOpen(false)
		scrollToSection(id)
	}

	return (
		<header
			ref={header}
			className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md"
		>
			<div
				ref={progress}
				aria-hidden="true"
				className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-primary"
				style={{ transform: "scaleX(0)" }}
			/>
			<div className="container flex h-16 items-center justify-between">
				<button
					type="button"
					onClick={() => navigate("home")}
					className="flex items-center gap-2 font-mono text-sm font-medium text-primary"
				>
					<Terminal className="h-4 w-4" />
					tiva<span className="text-muted-foreground">/ portfolio</span>
				</button>

				<div className="flex items-center gap-2">
					<nav aria-label="Main navigation" className="mr-4 hidden items-center gap-6 md:flex">
						{navItems.map((item) => (
							<Button
								key={item.id}
								variant="link"
								onClick={() => navigate(item.id)}
								className="h-auto p-0 font-mono text-xs text-muted-foreground"
							>
								{item.label}
							</Button>
						))}
					</nav>
					<ThemeToggle />
					<Sheet open={isOpen} onOpenChange={setIsOpen}>
						<SheetTrigger asChild>
							<Button
								variant="ghost"
								size="icon"
								className="md:hidden"
								aria-label="Open navigation"
							>
								<Menu />
							</Button>
						</SheetTrigger>
						<SheetContent className="w-72">
							<SheetTitle className="font-mono text-primary">tiva / portfolio</SheetTitle>
							<nav aria-label="Mobile navigation" className="mt-8 flex flex-col gap-5">
								{navItems.map((item) => (
									<SheetClose asChild key={item.id}>
										<Button
											variant="link"
											className="justify-start font-mono"
											onClick={() => navigate(item.id)}
										>
											{item.label}
										</Button>
									</SheetClose>
								))}
							</nav>
						</SheetContent>
					</Sheet>
				</div>
			</div>
		</header>
	)
}
