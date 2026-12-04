import {
	BarChart3,
	FilePenLine,
	Link2,
	ListChecks,
	type LucideIcon,
	MessageSquareQuote,
	MousePointerClick,
	Telescope,
} from "lucide-react";
import { CARD, SectionHeading } from "./ui";

const MODULES: { question: string; name: string; body: string; icon: LucideIcon }[] = [
	{
		question: "Are we being named?",
		name: "Visibility",
		body: "Your score, your share of voice and your place among competitors, for each AI tool.",
		icon: BarChart3,
	},
	{
		question: "What does AI say about us?",
		name: "Mentions",
		body: "The exact sentence about you, its tone, and how early in the answer you appear.",
		icon: MessageSquareQuote,
	},
	{
		question: "Whose pages does AI quote?",
		name: "Citations",
		body: "The sites and pages behind each answer, and the ones that name a competitor but not you.",
		icon: Link2,
	},
	{
		question: "Which questions are we missing?",
		name: "Opportunities",
		body: "Questions you do not follow yet, with how often they are asked and who leads them today.",
		icon: Telescope,
	},
	{
		question: "What should the page say?",
		name: "Content editor",
		body: "An AI agent drafts the page from your questions and the pages AI already quotes. You accept each change.",
		icon: FilePenLine,
	},
	{
		question: "Do AI answers bring visitors?",
		name: "AI traffic",
		body: "Visits that came from an AI tool, the pages they landed on, and what those visitors did next.",
		icon: MousePointerClick,
	},
	{
		question: "What do we do today?",
		name: "Action list",
		body: "Overnight changes become a short ranked list. Each action names the page, the change and how it is checked.",
		icon: ListChecks,
	},
];

export function Modules() {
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
							<p className="mt-2 max-w-[62ch] text-pretty text-[15px]/6 text-zinc-600">{module.body}</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
