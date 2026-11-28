export interface Project {
	name: string
	slug: string
	description: string
	stack: string[]
	impact: string
	fullDescription: string
	challenges: string[]
	features: string[]
	status?: "In progress"
}

export const projects: Project[] = [
	{
		name: "Event-Driven Logistics Service Mesh",
		slug: "event-driven-logistics-mesh",
		status: "In progress",
		description:
			"Building a resilient service mesh for high-frequency logistics operations, with reliable event delivery and visibility across the order lifecycle.",
		stack: ["Go", "Kafka", "Kubernetes", "PostgreSQL", "OpenTelemetry"],
		impact: "Current focus: outbox patterns, sagas, and observability at scale",
		fullDescription:
			"My current engineering exploration focuses on event-driven logistics: coordinating independent services without losing events or leaving workflows in an inconsistent state. The work brings together transactional outbox delivery, saga-based coordination, and end-to-end observability.",
		challenges: [
			"Reliable event delivery across service boundaries",
			"Recovering partially completed logistics workflows",
			"Tracing an order across asynchronous services",
		],
		features: [
			"Transactional outbox pattern",
			"Saga-based workflow coordination",
			"Distributed tracing and service health monitoring",
		],
	},
	{
		name: "Distributed Inventory & Order Platform",
		slug: "distributed-inventory-platform",
		description:
			"Fullstack platform handling real-time inventory, order orchestration, and multi-warehouse fulfillment for a high-traffic e-commerce operation.",
		stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Redis", "AWS"],
		impact: "99.99% uptime, 45% faster order fulfillment",
		fullDescription:
			"Designed and built a distributed inventory and order management platform that synchronizes stock levels across multiple warehouses in real time. The system handles high-concurrency order placement, reservation logic, and fulfillment routing while maintaining strong consistency guarantees for critical business operations. I led architecture decisions across the frontend SPA, REST/GraphQL API layer, event-driven background workers, and PostgreSQL schema design.",
		challenges: [
			"Preventing oversold inventory during flash-sale traffic spikes",
			"Maintaining data consistency across warehouse services with eventual dependencies",
			"Optimizing query performance on millions of inventory movement records",
			"Designing resilient retry and dead-letter handling for fulfillment events",
		],
		features: [
			"Real-time inventory reservation with optimistic locking",
			"Multi-warehouse fulfillment orchestration engine",
			"Event-driven order lifecycle with idempotent workers",
			"Admin dashboard with live stock alerts and audit trails",
		],
	},
	{
		name: "Real-Time Collaborative Code Review",
		slug: "realtime-code-review-platform",
		description:
			"A WebSocket-powered code review tool enabling teams to discuss, annotate, and resolve code changes together in real time.",
		stack: ["Next.js", "TypeScript", "WebSockets", "PostgreSQL", "Redis", "Prisma"],
		impact: "60% faster review cycles, improved team collaboration",
		fullDescription:
			"Built a collaborative code review platform where engineering teams can leave inline comments, start threaded discussions, and see cursor presence and updates live. The application integrates with Git providers, parses diff data for rich visual review, and uses WebSockets for sub-second state synchronization across clients.",
		challenges: [
			"Synchronizing comment threads across multiple connected clients without conflicts",
			"Rendering large diffs performantly in the browser",
			"Handling reconnections and missed events gracefully",
			"Keeping review state consistent with upstream repository changes",
		],
		features: [
			"Live cursor and comment presence",
			"Inline diff annotations and threaded discussions",
			"Git provider webhooks for automatic PR sync",
			"Review assignment, approvals, and merge readiness checks",
		],
	},
	{
		name: "Fintech API Gateway & Service Mesh",
		slug: "fintech-api-gateway",
		description:
			"API gateway and service mesh for a fintech platform, handling authentication, rate limiting, observability, and resilient inter-service communication.",
		stack: ["Go", "Kubernetes", "gRPC", "Kafka", "PostgreSQL", "Prometheus"],
		impact: "40% latency reduction, 10x throughput improvement",
		fullDescription:
			"Architected and implemented the API gateway and service mesh layer for a regulated fintech platform. The gateway centralizes authentication, request routing, rate limiting, and audit logging, while the service mesh provides mutual TLS, circuit breakers, and distributed tracing between internal microservices.",
		challenges: [
			"Enforcing strict authentication and audit requirements without hurting latency",
			"Implementing circuit breakers and retries across 20+ interdependent services",
			"Collecting and correlating distributed traces across the mesh",
			"Rolling out changes without downtime in a regulated environment",
		],
		features: [
			"Centralized OAuth2/JWT authentication and request routing",
			"Rate limiting and per-tenant quota enforcement",
			"mTLS, circuit breakers, and automated retries between services",
			"Distributed tracing and real-time latency dashboards",
		],
	},
	{
		name: "Internal Design System & Component Library",
		slug: "internal-design-system",
		description:
			"Company-wide design system with accessible components, design tokens, and living documentation used across multiple product teams.",
		stack: ["React", "TypeScript", "Storybook", "Tailwind CSS", "Figma API"],
		impact: "50% reduction in UI development time",
		fullDescription:
			"Developed and maintained an internal design system adopted by 50+ developers across eight product teams. The library includes accessible components, design tokens, theming utilities, and a Storybook documentation site. I also built a Figma-to-code bridge that keeps design tokens in sync between design files and the codebase.",
		challenges: [
			"Balancing flexibility with consistency across diverse product needs",
			"Meeting WCAG 2.1 AA accessibility standards for every component",
			"Maintaining backward compatibility during major releases",
			"Keeping design tokens synchronized between Figma and code",
		],
		features: [
			"60+ accessible, theme-ready React components",
			"Design tokens synced from Figma via API",
			"Automated visual regression testing with Chromatic",
			"Comprehensive Storybook documentation and usage examples",
		],
	},
	{
		name: "AI Documentation Assistant",
		slug: "ai-documentation-assistant",
		description:
			"LLM-based tool that indexes codebases, generates contextual documentation, answers developer questions, and suggests code improvements.",
		stack: ["Python", "FastAPI", "React", "OpenAI API", "PostgreSQL", "pgvector"],
		impact: "70% reduction in documentation overhead",
		fullDescription:
			"Created an AI documentation assistant that parses code repositories, builds a searchable vector index of functions and modules, and answers natural-language questions for engineering teams. The product includes a React chat interface, a FastAPI backend, and an embedding pipeline that keeps the knowledge base current as code changes.",
		challenges: [
			"Chunking and embedding large codebases while preserving context",
			"Reducing hallucinations by grounding LLM answers in retrieved code",
			"Keeping the vector index synchronized with fast-moving repositories",
			"Building a chat UX that feels fast and trustworthy for developers",
		],
		features: [
			"Vector search over codebases using pgvector",
			"Retrieval-augmented generation for accurate Q&A",
			"Auto-generated doc drafts and improvement suggestions",
			"Slack integration for team-wide documentation queries",
		],
	},
]

export const projectsBySlug: Record<string, Project> = Object.fromEntries(
	projects.map((p) => [p.slug, p]),
)

export const featuredProjects = projects.slice(0, 3)
