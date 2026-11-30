import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react"

export const sectionIds = ["home", "projects", "work", "about", "contact"] as const
export type SectionId = (typeof sectionIds)[number]

interface SectionNavigationValue {
	registerSection: (id: SectionId, node: HTMLElement | null) => void
	scrollToSection: (id: SectionId) => void
}

const SectionNavigationContext = createContext<SectionNavigationValue | null>(null)

function isSectionId(value: string): value is SectionId {
	return sectionIds.includes(value as SectionId)
}

export function SectionNavigationProvider({ children }: { children: ReactNode }) {
	const sections = useRef<Partial<Record<SectionId, HTMLElement | null>>>({})

	const registerSection = useCallback((id: SectionId, node: HTMLElement | null) => {
		sections.current[id] = node
	}, [])

	const scrollToSection = useCallback((id: SectionId) => {
		const section = sections.current[id]
		if (!section) return

		const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
		section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" })
	}, [])

	useEffect(() => {
		const scrollToHash = () => {
			const id = window.location.hash.slice(1)
			if (!isSectionId(id)) return

			// Old links such as /#about still work, then the tag is removed from the URL
			scrollToSection(id)
			const { pathname, search } = window.location
			window.history.replaceState(window.history.state, "", pathname + search)
		}
		const frame = window.requestAnimationFrame(scrollToHash)
		window.addEventListener("hashchange", scrollToHash)
		return () => {
			window.cancelAnimationFrame(frame)
			window.removeEventListener("hashchange", scrollToHash)
		}
	}, [scrollToSection])

	return (
		<SectionNavigationContext.Provider value={{ registerSection, scrollToSection }}>
			{children}
		</SectionNavigationContext.Provider>
	)
}

export function useSectionNavigation() {
	const value = useContext(SectionNavigationContext)
	if (!value) throw new Error("useSectionNavigation must be used inside SectionNavigationProvider")
	return value
}
