import { Layout } from "@/components/layout"
import { ThemeProvider } from "@/components/theme/theme-provider"
import Home from "./sections/home"
import Projects from "./sections/projects"
import Work from "./sections/work"
import About from "./sections/about"
import Contact from "./sections/contact"
import { useGsapReveal } from "./hooks/use-gsap-reveal"
import { TooltipProvider } from "./components/ui/tooltip"
import { Toaster } from "sonner"
import { SectionNavigationProvider } from "./components/layout/section-navigation"

function Portfolio() {
	useGsapReveal()

	return (
		<Layout>
			<Home />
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
