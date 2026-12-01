import { useCallback, useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"
import { Terminal, Trash2, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { runCommand, terminalCommands } from "@/lib/terminal"
import {
	sectionIds,
	useSectionNavigation,
	type SectionId,
} from "@/components/layout/section-navigation"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import { RESUME_URL } from "@/data/links"

const OPEN_TERMINAL_EVENT = "portfolio:open-terminal"

export function InteractiveTerminal() {
	const [isOpen, setIsOpen] = useState(false)
	const [expanded, setExpanded] = useState(false)
	const [entries, setEntries] = useState<{ command: string; output: string }[]>([])
	const [value, setValue] = useState("")
	const [history, setHistory] = useState<string[]>([])
	const [cursor, setCursor] = useState(0)
	const log = useRef<HTMLDivElement>(null)
	const input = useRef<HTMLInputElement>(null)
	const panel = useRef<HTMLDivElement>(null)
	const { resolvedTheme, setTheme } = useTheme()
	const { scrollToSection } = useSectionNavigation()

	const wasExpanded = useRef(expanded)
	const { contextSafe } = useGSAP()

	const closeTerminal = useCallback(() => {
		contextSafe(() => {
			if (!panel.current || !window.matchMedia(MOTION_OK).matches) {
				setIsOpen(false)
				return
			}
			gsap.to(panel.current, {
				autoAlpha: 0,
				y: 16,
				scale: 0.98,
				duration: 0.18,
				ease: "power2.in",
				overwrite: true,
				onComplete: () => setIsOpen(false),
			})
		})()
	}, [contextSafe])

	useEffect(() => {
		const handleOpen = () => setIsOpen(true)
		window.addEventListener(OPEN_TERMINAL_EVENT, handleOpen)
		return () => window.removeEventListener(OPEN_TERMINAL_EVENT, handleOpen)
	}, [])

	// Entrance when the panel opens
	useGSAP(
		() => {
			if (!isOpen || !window.matchMedia(MOTION_OK).matches) return
			gsap.fromTo(
				panel.current,
				{ autoAlpha: 0, y: 24, scale: 0.96 },
				{ autoAlpha: 1, y: 0, scale: 1, duration: 0.28, ease: "power3.out" },
			)
		},
		{ dependencies: [isOpen] },
	)

	// Small pulse on resize only, so it never competes with the entrance
	useGSAP(
		() => {
			if (wasExpanded.current === expanded) return
			wasExpanded.current = expanded
			if (!panel.current || !window.matchMedia(MOTION_OK).matches) return
			gsap.fromTo(
				panel.current,
				{ scale: 0.99 },
				{ scale: 1, duration: 0.22, ease: "power2.out", overwrite: "auto" },
			)
		},
		{ dependencies: [expanded] },
	)

	useEffect(() => {
		if (log.current) log.current.scrollTop = log.current.scrollHeight
	}, [entries, isOpen])

	useEffect(() => {
		if (!isOpen) return
		input.current?.focus()
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") closeTerminal()
		}
		window.addEventListener("keydown", handleKeyDown)
		return () => window.removeEventListener("keydown", handleKeyDown)
	}, [isOpen, closeTerminal])

	function execute(command: string) {
		if (!command.trim()) return
		const result = runCommand(command)
		setHistory((previous) => [...previous, command])
		setCursor(history.length + 1)
		setValue("")

		if (result.action === "clear") setEntries([])
		else setEntries((previous) => [...previous.slice(-39), { command, output: result.output }])

		if (result.action === "theme") setTheme(resolvedTheme === "dark" ? "light" : "dark")
		else if (result.action === "resume") window.open(RESUME_URL, "_blank", "noopener,noreferrer")
		else if (result.action === "close") closeTerminal()
		else if (result.action && sectionIds.includes(result.action as SectionId)) {
			scrollToSection(result.action as SectionId)
			closeTerminal()
		}
	}

	if (!isOpen) {
		return (
			<Button
				onClick={() => setIsOpen(true)}
				className="fixed bottom-5 right-5 z-[60] h-11 rounded-full px-4 shadow-lg sm:bottom-6 sm:right-6"
				aria-expanded={false}
				aria-controls="portfolio-terminal"
			>
				<Terminal />
				Terminal
			</Button>
		)
	}

	return (
		<div
			ref={panel}
			id="portfolio-terminal"
			role="dialog"
			aria-label="Interactive portfolio terminal"
			aria-modal="false"
			className={`terminal-window fixed bottom-5 left-4 right-4 z-[70] flex h-[min(480px,72vh)] flex-col overflow-hidden rounded-xl border border-border bg-card/95 shadow-2xl backdrop-blur-xl sm:bottom-6 sm:left-auto sm:right-6 sm:w-[640px] ${expanded ? "sm:h-[min(680px,82vh)] sm:w-[min(880px,calc(100vw-3rem))]" : ""}`}
		>
			<div className="relative flex items-center justify-between border-b border-border bg-secondary/80 px-4 py-3">
				<div className="flex items-center gap-2" aria-label="Window controls">
					<button
						type="button"
						className="h-3 w-3 rounded-full ring-1 ring-inset ring-foreground/10"
						style={{ backgroundColor: "var(--terminal-close)" }}
						onClick={closeTerminal}
						aria-label="Close terminal"
						title="Close"
					/>
					<button
						type="button"
						className="h-3 w-3 rounded-full ring-1 ring-inset ring-foreground/10"
						style={{ backgroundColor: "var(--terminal-minimize)" }}
						onClick={closeTerminal}
						aria-label="Minimize terminal"
						title="Minimize"
					/>
					<button
						type="button"
						className="h-3 w-3 rounded-full ring-1 ring-inset ring-foreground/10"
						style={{ backgroundColor: "var(--terminal-expand)" }}
						onClick={() => setExpanded((previous) => !previous)}
						aria-label={expanded ? "Restore terminal size" : "Expand terminal"}
						title={expanded ? "Restore" : "Expand"}
					/>
				</div>
				<span className="pointer-events-none absolute left-1/2 hidden -translate-x-1/2 font-mono text-xs text-muted-foreground min-[420px]:block">
					tiva@portfolio — zsh
				</span>
				<Button
					variant="ghost"
					size="icon"
					title="Clear terminal"
					aria-label="Clear terminal"
					className="h-7 w-7"
					onClick={() => setEntries([])}
				>
					<Trash2 className="h-3.5 w-3.5" />
				</Button>
			</div>

			<div
				ref={log}
				role="log"
				aria-live="polite"
				className="min-h-0 flex-1 overflow-y-auto p-4 font-mono text-xs leading-6 sm:p-5 sm:text-sm"
				onClick={() => input.current?.focus()}
			>
				<p className="text-primary">Last login: today on ttys001</p>
				<p className="text-muted-foreground">Welcome to Tiva&apos;s interactive portfolio.</p>
				<p className="mb-4 text-muted-foreground">
					Type <span className="text-foreground">help</span> to see what each command does.
				</p>
				{entries.map((entry, index) => (
					<div key={`${entry.command}-${index}`} className="mb-3">
						<p className="break-words">
							<span className="text-primary">tiva@portfolio ~ % </span>
							{entry.command}
						</p>
						<p className="whitespace-pre-wrap break-words text-muted-foreground">{entry.output}</p>
					</div>
				))}
			</div>

			<form
				className="flex items-center gap-3 border-t border-border bg-background/60 px-4 py-3 sm:px-5"
				onSubmit={(event) => {
					event.preventDefault()
					execute(value)
				}}
			>
				<span className="shrink-0 font-mono text-xs text-primary sm:text-sm" aria-hidden="true">
					~ %
				</span>
				<input
					ref={input}
					aria-label="Terminal command"
					autoComplete="off"
					spellCheck={false}
					value={value}
					onChange={(event) => setValue(event.target.value)}
					placeholder="Try ‘help’"
					className="min-w-0 flex-1 bg-transparent font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground"
					onKeyDown={(event) => {
						if (event.key === "ArrowUp" || event.key === "ArrowDown") {
							event.preventDefault()
							const next = Math.max(
								0,
								Math.min(history.length, cursor + (event.key === "ArrowUp" ? -1 : 1)),
							)
							setCursor(next)
							setValue(history[next] ?? "")
						}
						if (event.key === "Tab") {
							event.preventDefault()
							const matches = terminalCommands.filter((command) =>
								command.startsWith(value.toLowerCase()),
							)
							if (matches.length === 1) setValue(matches[0])
						}
					}}
				/>
				<Button
					type="submit"
					variant="ghost"
					size="icon"
					className="h-8 w-8 shrink-0"
					title="Run command"
					aria-label="Run command"
				>
					<ArrowUpRight />
				</Button>
			</form>
		</div>
	)
}
