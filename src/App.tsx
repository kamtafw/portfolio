import { Layout } from "@/components/layout"
import { ThemeProvider } from "@/components/theme/theme-provider"
import Hero from "./sections/hero"
import FeaturedProjects from "./sections/featured-projects"
import Work from "./sections/work"
import About from "./sections/about"
import Contact from "./sections/contact"

const App = () => {
	return (
		<ThemeProvider>
			<Layout>
				<Hero />
				<FeaturedProjects />
				<Work />
				<About />
				<Contact />
			</Layout>
		</ThemeProvider>
	)
}

export default App
