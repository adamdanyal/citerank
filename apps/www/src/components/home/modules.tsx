import { ArrowRight } from "lucide-react";
import { SAMPLE_BRAND_NOTE } from "@/components/app-shot";
import { useListedPaths } from "@/lib/site-menu";
import { CARD, ExampleTag, SectionHeading } from "./ui";

interface Module {
	question: string;
	name: string;
	body: string;
	/** A detail cut from the app's own screen, in public/product. */
	detail: string;
	/** The feature page that goes into the screen, and the words of the link to it. */
	href: string;
	more: string;
}

const MODULES: Module[] = [
	{
		question: "Are we being named?",
		name: "Visibility",
		body: "Your score, your share of voice and your place among competitors, for each AI tool.",
		detail: "visibility",
		href: "/features/answer-engine-insights",
		more: "How visibility is measured",
	},
	{
		question: "What does AI say about us?",
		name: "Mentions",
		body: "The exact sentence about you, its tone, and how early in the answer you appear.",
		detail: "mentions",
		href: "/features/ai-brand-mentions-sentiment",
		more: "How mentions are read",
	},
	{
		question: "Whose pages does AI quote?",
		name: "Citations",
		body: "The sites and pages behind each answer, and the ones that name a competitor but not you.",
		detail: "citations",
		href: "/features/citations-monitoring",
		more: "How citations are tracked",
	},
	{
		question: "Who is named instead of us?",
		name: "Competitors",
		body: "Each rival's score beside yours, the questions they win and how far ahead they are.",
		detail: "competitors",
		href: "/features/competitor-tracking-benchmarking",
		more: "How competitors are compared",
	},
	{
		question: "Which questions are we missing?",
		name: "Opportunities",
		body: "Questions you do not follow yet, with how often they are asked and who leads them today.",
		detail: "opportunities",
		href: "/features/content-intelligence-optimization",
		more: "How opportunities are found",
	},
	{
		question: "What should the page say?",
		name: "Content editor",
		body: "An AI agent drafts the page from your questions and the pages AI already quotes. You accept each change.",
		detail: "editor",
		href: "/features/agentic-content-editor",
		more: "How the editor works",
	},
	{
		question: "Do AI answers bring visitors?",
		name: "AI traffic",
		body: "Visits that came from an AI tool, the pages they landed on, and what those visitors did next.",
		detail: "traffic",
		href: "/features/ai-traffic-analytics",
		more: "How AI traffic is counted",
	},
	{
		question: "What do we do today?",
		name: "Action list",
		body: "Overnight changes become a short ranked list. Each action names the page, the change and how it is checked.",
		detail: "actions",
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
					label="The product"
					title="Each screen answers one question"
					lede="Eight screens share the same data, so a number on one always matches the number on the next."
				/>
				<ul className="mt-12 grid gap-5 sm:grid-cols-2">
					{MODULES.map((module) => (
						<li key={module.name} className={`flex flex-col overflow-hidden ${CARD}`}>
							<img
								src={`/product/detail-${module.detail}.webp`}
								width={1120}
								height={560}
								alt={`A detail of the ${module.name} screen`}
								loading="lazy"
								decoding="async"
								className="block aspect-[2/1] w-full border-b border-zinc-200/80 object-cover object-left-top"
							/>
							<div className="flex flex-1 flex-col p-6">
								<h3 className="text-lg font-semibold tracking-[-0.015em] text-zinc-950">{module.question}</h3>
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
							</div>
						</li>
					))}
				</ul>
				<div className="mt-6">
					<ExampleTag>{SAMPLE_BRAND_NOTE}</ExampleTag>
				</div>
			</div>
		</section>
	);
}
