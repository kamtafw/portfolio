import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme/theme-toggle"
import { Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const navItems = [
	{ href: "#hero", label: "Home" },
	{ href: "#work", label: "Work" },
	{ href: "#about", label: "About" },
	{ href: "#contact", label: "Contact" },
]

export function Header() {
	const [isOpen, setIsOpen] = useState(false)

	return (
		<header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
			<div className="container flex h-16 items-center justify-between">
				{/* Logo */}
				<a
					href="#hero"
					className="font-mono text-sm font-medium text-primary hover:opacity-80 transition-opacity"
				>
					{"<tiva />"}
					{/* NOTE: name should change from tiva -> salvation -> kamtafw  */}
				</a>

				{/* Desktop Navigation */}
				<nav className="hidden md:flex items-center gap-8">
					{navItems.map((item) => (
						<a
							key={item.href}
							href={item.href}
							className={cn(
								"font-mono text-sm transition-colors hover:text-primary link-underline",
								location.pathname === item.href ? "text-primary" : "text-muted-foreground",
								// NOTE: section name should be highlighted anytime users scrolls to that position
							)}
						>
							{item.label}
						</a>
					))}
					<ThemeToggle />
				</nav>

				{/* Mobile Menu */}
				<Sheet open={isOpen} onOpenChange={setIsOpen}>
					<SheetTrigger asChild className="md:hidden">
						<Button variant="ghost" size="icon" className="text-foreground">
							<Menu className="h-5 w-5" />
							<span className="sr-only">Toggle menu</span>
						</Button>
					</SheetTrigger>
					<SheetContent side="right" className="w-72 bg-background border-border">
						<div className="flex flex-col gap-6 mt-8">
							<div className="font-mono text-sm text-primary mb-4">{"// Navigation"}</div>
							{navItems.map((item) => (
								<SheetClose asChild key={item.href}>
									<a
										href={item.href}
										className={cn(
											"font-mono text-lg transition-colors hover:text-primary py-2",
											location.pathname === item.href ? "text-primary" : "text-muted-foreground",
										)}
										onClick={() => setIsOpen(false)}
									>
										<span className="text-primary mr-2">→</span>
										{item.label}
									</a>
								</SheetClose>
							))}
							<div className="pt-6 border-t border-border">
								<div className="flex items-center justify-between">
									<span className="font-mono text-sm text-muted-foreground">Theme</span>
									<ThemeToggle />
								</div>
							</div>
						</div>
					</SheetContent>
				</Sheet>
			</div>
		</header>
	)
}
