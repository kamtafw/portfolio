import { useEffect } from "react"

import { Layout } from "@/components/layout"
import { ThemeProvider } from "@/components/theme/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"
import { SectionNavigationProvider } from "@/components/layout/section-navigation"
import { ScrollTrigger } from "@/lib/gsap"
import Home from "@/sections/home"
import Projects from "@/sections/projects"
import Work from "@/sections/work"
import About from "@/sections/about"
import Contact from "@/sections/contact"
import { TechnologiesTools } from "@/components/portfolio/technologies-tools"

function Portfolio() {
	useEffect(() => {
		void document.fonts.ready.then(() => ScrollTrigger.refresh(true))
	}, [])

	return (
		<Layout>
			<Home />
			<TechnologiesTools />
			<Projects />
			<Work />
			<About />
			<Contact />
		</Layout>
	)
}

const App = () => {
	return (
		<ThemeProvider>
			<Toaster />
			<TooltipProvider>
				<SectionNavigationProvider>
					<Portfolio />
				</SectionNavigationProvider>
			</TooltipProvider>
		</ThemeProvider>
	)
}

export default App
