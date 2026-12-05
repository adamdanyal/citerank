import {
	ArrowRight,
	BarChart3,
	FilePenLine,
	Link2,
	ListChecks,
	type LucideIcon,
	MessageSquareQuote,
	MousePointerClick,
	Telescope,
} from "lucide-react";
import { useListedPaths } from "@/lib/site-menu";
import { CARD, SectionHeading } from "./ui";

interface Module {
	question: string;
	name: string;
	body: string;
	icon: LucideIcon;
	/** The feature page that goes into the screen, and the words of the link to it. */
	href: string;
	more: string;
}

const MODULES: Module[] = [
	{
		question: "Are we being named?",
		name: "Visibility",
		body: "Your score, your share of voice and your place among competitors, for each AI tool.",
		icon: BarChart3,
		href: "/features/answer-engine-insights",
		more: "How visibility is measured",
	},
	{
		question: "What does AI say about us?",
		name: "Mentions",
		body: "The exact sentence about you, its tone, and how early in the answer you appear.",
		icon: MessageSquareQuote,
		href: "/features/ai-brand-mentions-sentiment",
		more: "How mentions are read",
	},
	{
		question: "Whose pages does AI quote?",
		name: "Citations",
		body: "The sites and pages behind each answer, and the ones that name a competitor but not you.",
		icon: Link2,
		href: "/features/citations-monitoring",
		more: "How citations are tracked",
	},
	{
		question: "Which questions are we missing?",
		name: "Opportunities",
		body: "Questions you do not follow yet, with how often they are asked and who leads them today.",
		icon: Telescope,
		href: "/features/content-intelligence-optimization",
		more: "How opportunities are found",
	},
	{
		question: "What should the page say?",
		name: "Content editor",
		body: "An AI agent drafts the page from your questions and the pages AI already quotes. You accept each change.",
		icon: FilePenLine,
		href: "/features/agentic-content-editor",
		more: "How the editor works",
	},
	{
		question: "Do AI answers bring visitors?",
		name: "AI traffic",
		body: "Visits that came from an AI tool, the pages they landed on, and what those visitors did next.",
		icon: MousePointerClick,
		href: "/features/ai-traffic-analytics",
		more: "How AI traffic is counted",
	},
	{
		question: "What do we do today?",
		name: "Action list",
		body: "Overnight changes become a short ranked list. Each action names the page, the change and how it is checked.",
		icon: ListChecks,
		href: "/features/ai-search-actions-kpis-action-center",
		more: "How the list is ranked",
	},
];

export function Modules() {
	const listed = useListedPaths();
	return (
		<section id="product" className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-20 md:px-6 lg:py-28">
				<SectionHeading
					title="Each screen answers one question"
					lede="Seven screens share the same data, so a number on one always matches the number on the next."
				/>
				<ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{MODULES.map((module, index) => (
						<li
							key={module.name}
							/* The last card closes the row it starts, so the grid ends on a full line. */
							className={`flex flex-col p-6 ${CARD} ${index === MODULES.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}
						>
							<span className="inline-flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
								<module.icon className="size-5" aria-hidden="true" />
							</span>
							<h3 className="mt-4 text-lg font-semibold tracking-[-0.015em] text-zinc-950">{module.question}</h3>
							<p className="mt-1 text-[13px] font-medium text-zinc-500">{module.name}</p>
							<p className="mt-2 max-w-[62ch] flex-1 text-pretty text-[15px]/6 text-zinc-600">{module.body}</p>
							{listed(module.href) ? (
								<a
									href={module.href}
									className="mt-4 inline-flex items-center gap-1 self-start rounded-sm text-sm font-medium text-blue-700 underline decoration-dotted underline-offset-4 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
								>
									{module.more}
									<ArrowRight className="size-3.5" aria-hidden="true" />
								</a>
							) : null}
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
