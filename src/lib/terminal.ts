import { featuredProjects } from "@/data/projects";

export const terminalCommands = ["help", "whoami", "projects", "skills", "contact", "resume", "support", "theme", "clear"];

export function runCommand(raw: string): { output: string; action?: string } {
  const command = raw.trim().toLowerCase();
  switch (command) {
    case "help": return { output: terminalCommands.join("  ·  ") };
    case "whoami": return { output: "Tiva Salvation Kamtafw\nFullstack software developer & systems design engineer.\nBuilding reliable products, from interface to infrastructure." };
    case "projects": return { output: featuredProjects.map((p, i) => `${i + 1}. ${p.name}${p.status ? " [in progress]" : ""}`).join("\n"), action: "projects" };
    case "skills": return { output: "TypeScript / React / Node.js / Go\nPostgreSQL / Redis / Kafka / Docker / Kubernetes / AWS", action: "skills" };
    case "contact": return { output: "Let's build something worth shipping.", action: "contact" };
    case "resume": return { output: "Opening resume.pdf", action: "resume" };
    case "support": return { output: "Thank you for supporting independent work.", action: "support" };
    case "theme": return { output: "Theme switched.", action: "theme" };
    case "clear": return { output: "", action: "clear" };
    default: return { output: `Command not found: ${raw.trim()}. Try help.` };
  }
}