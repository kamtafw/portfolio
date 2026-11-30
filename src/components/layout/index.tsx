import type { ReactNode } from "react"
import { Header } from "./header"
import { Footer } from "./footer"
import { InteractiveTerminal } from "@/components/portfolio/interactive-terminal"

interface LayoutProps {
	children: ReactNode
}

export function Layout({ children }: LayoutProps) {
	return (
		<div className="flex min-h-screen flex-col">
			<Header />
			<main className="flex-1 pt-16">{children}</main>
			<Footer />
			<InteractiveTerminal />
		</div>
	)
}
