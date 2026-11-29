import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Sun, Moon, Monitor } from "lucide-react"

export function ThemeToggle() {
	const { setTheme, resolvedTheme } = useTheme()
	if (!resolvedTheme) {
		return (
			<Button variant="ghost" size="icon" aria-label="Toggle theme" disabled>
				<Monitor className="h-5 w-5 text-muted-foreground" />
			</Button>
		)
	}

	const nextTheme = resolvedTheme === "dark" ? "light" : "dark"

	return (
		<Button
			variant="ghost"
			size="icon"
			onClick={() => setTheme(nextTheme)}
			aria-label={`Switch to ${nextTheme} theme`}
			className="text-muted-foreground hover:text-primary-foreground transition-colors"
		>
			{resolvedTheme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
		</Button>
	)
}
