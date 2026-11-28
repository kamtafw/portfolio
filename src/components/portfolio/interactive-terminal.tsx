import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"
import { Terminal, Trash2, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { runCommand, terminalCommands } from "@/lib/terminal"

export function InteractiveTerminal() {
	const [entries, setEntries] = useState<{ command: string; output: string }[]>([])
	const [value, setValue] = useState("")
	const [history, setHistory] = useState<string[]>([])
	const [cursor, setCursor] = useState(0)
	const log = useRef<HTMLDivElement>(null)
	const input = useRef<HTMLInputElement>(null)
	const { resolvedTheme, setTheme } = useTheme()
	useEffect(() => {
		if (log.current) log.current.scrollTop = log.current.scrollHeight
	}, [entries])

	function execute(command: string) {
		if (!command.trim()) return
		const result = runCommand(command)
		setHistory((prev) => [...prev, command])
		setCursor(history.length + 1)
		setValue("")
		if (result.action === "clear") setEntries([])
		else setEntries((prev) => [...prev.slice(-39), { command, output: result.output }])
		if (result.action === "theme") setTheme(resolvedTheme === "dark" ? "light" : "dark")
		else if (result.action === "resume") window.open("/resume.pdf", "_blank", "noopener,noreferrer")
		else if (result.action && result.action !== "clear") window.location.hash = result.action
	}

	return (
		<div className="overflow-hidden rounded-lg border border-border bg-card" id="terminal">
			<div className="flex items-center justify-between border-b border-border px-4 py-2">
				<span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
					<Terminal className="h-4 w-4 text-primary" /> tiva@portfolio: ~
				</span>
				<Button
					variant="ghost"
					size="icon"
					title="Clear terminal"
					aria-label="Clear terminal"
					className="h-8 w-8"
					onClick={() => setEntries([])}
				>
					<Trash2 />
				</Button>
			</div>
			<div
				ref={log}
				role="log"
				aria-live="polite"
				className="h-36 overflow-y-auto p-4 font-mono text-xs leading-6 sm:text-sm"
			>
				<p className="text-primary">portfolio runtime · online</p>
				<p className="text-muted-foreground">
					Fullstack engineering. Systems thinking. A little curiosity.
				</p>
				<p className="mb-4 text-muted-foreground">
					Available commands:{" "}
					<span className="text-foreground">help, whoami, projects, skills, contact</span>
				</p>
				{entries.map((entry, index) => (
					<div key={index} className="mb-3">
						<p className="break-words">
							<span className="text-primary">~ $ </span>
							{entry.command}
						</p>
						<p className="whitespace-pre-wrap break-words text-muted-foreground">{entry.output}</p>
					</div>
				))}
			</div>
			<form
				className="flex items-center gap-3 border-t border-border px-5 py-3"
				onSubmit={(e) => {
					e.preventDefault()
					execute(value)
				}}
			>
				<span className="font-mono text-sm text-primary" aria-hidden="true">
					~ $
				</span>
				<input
					ref={input}
					aria-label="Terminal command"
					autoComplete="off"
					spellCheck={false}
					value={value}
					onChange={(e) => setValue(e.target.value)}
					placeholder="whoami"
					className="min-w-0 flex-1 bg-transparent font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground"
					onKeyDown={(e) => {
						if (e.key === "ArrowUp" || e.key === "ArrowDown") {
							e.preventDefault()
							const next = Math.max(
								0,
								Math.min(history.length, cursor + (e.key === "ArrowUp" ? -1 : 1)),
							)
							setCursor(next)
							setValue(history[next] ?? "")
						}
						if (e.key === "Tab") {
							e.preventDefault()
							const matches = terminalCommands.filter((c) => c.startsWith(value.toLowerCase()))
							if (matches.length === 1) setValue(matches[0])
						}
					}}
				/>
				<Button
					type="submit"
					variant="ghost"
					size="icon"
					className="h-8 w-8"
					title="Run command"
					aria-label="Run command"
				>
					<ArrowUpRight />
				</Button>
			</form>
		</div>
	)
}
