import { Layout } from "@/components/layout"
import { ThemeProvider } from "@/components/theme/theme-provider"
import Home from "./sections/home"
import Projects from "./sections/projects"
import Work from "./sections/work"
import About from "./sections/about"
import Contact from "./sections/contact"
import Skills from "./sections/skills"

const App = () => {
	return (
		<ThemeProvider>
			<Layout>
				<Home />
				<Projects />
				<Skills />
				<Work />
				<About />
				<Contact />
			</Layout>
		</ThemeProvider>
	)
}

export default App
