import { useState } from "react"
import { Menu, Terminal } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme/theme-toggle"

const navItems = [
	{ href: "/#projects", label: "Projects" },
	{ href: "/#about", label: "About" },
	{ href: "/#contact", label: "Contact" },
	{ href: "/#support", label: "Support" },
]

export function Header() {
	const [isOpen, setIsOpen] = useState(false)
	return (
		<header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
			<div className="container flex h-16 items-center justify-between">
				<a
					href="/#home"
					className="flex items-center gap-2 font-mono text-sm font-medium text-primary"
				>
					<Terminal className="h-4 w-4" />
					tiva<span className="text-muted-foreground">/ portfolio</span>
				</a>
				<div className="flex items-center gap-2">
					<nav aria-label="Main navigation" className="mr-4 hidden items-center gap-6 md:flex">
						{navItems.map((item) => (
							<Button
								key={item.href}
								asChild
								variant="link"
								className="h-auto p-0 font-mono text-xs text-muted-foreground"
							>
								<a href={item.href}>{item.label}</a>
							</Button>
						))}
						<Button asChild variant="outline" size="sm" className="font-mono text-xs">
							<a href="/#terminal">
								<Terminal />
								Terminal
							</a>
						</Button>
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
								{[...navItems, { href: "/#terminal", label: "Terminal" }].map((item) => (
									<SheetClose asChild key={item.href}>
										<Button asChild variant="link" className="justify-start font-mono">
											<a href={item.href} onClick={() => setIsOpen(false)}>
												{item.label}
											</a>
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
