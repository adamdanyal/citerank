import { Plus, Search, Sparkles } from "lucide-react";
import { BOX, BOX_META, BOX_TITLE, Sample } from "./figures";
import { nth } from "./parts";
import { RIVALS } from "./sample";

const PILL = "rounded-full bg-paper-2 px-2 py-0.5 text-[0.75rem] leading-5 text-zinc-700 ring-1 ring-zinc-200";

const IDEAS = [
	{
		prompt: "Which help desk is easiest to set up for a team of five?",
		topic: "Small teams",
		evidence: "420 impressions in 28 days",
		from: "search",
		why: `People already reach your site with this question, and ${RIVALS[0]} is the brand most answers recommend.`,
	},
	{
		prompt: "How much does a help desk cost per agent?",
		topic: "Pricing",
		evidence: "380 impressions in 28 days",
		from: "search",
		why: "Pricing questions bring steady impressions, and your pricing page is rarely the one AI answers cite.",
	},
	{
		prompt: "Best help desk for healthcare clinics",
		topic: "Healthcare",
		evidence: "Est. 300–900 a month",
		from: "research",
		why: "Healthcare is your weakest topic, and this narrower question has less competition than the broad one.",
	},
];

/** Suggested prompts, each with its topic, its evidence, where it came from and why it is worth a place on the list. */
function PromptIdeas() {
	return (
		<Sample says="A sample of three suggested prompts, each with a topic, its impressions or estimated volume, and the reason it is worth tracking.">
			<div className={BOX}>
				<div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-4 py-4 sm:px-5">
					<div className="min-w-0">
						<p className={BOX_TITLE}>Suggestions</p>
						<p className={`${BOX_META} mt-0.5`}>From your search data and AI research</p>
					</div>
					<span className="shrink-0 rounded-md bg-ink px-2.5 py-1 text-[0.75rem] leading-5 font-medium text-white">
						Add all
					</span>
				</div>
				<ul className="px-4 sm:px-5">
					{IDEAS.map((idea, index) => (
						<li
							key={idea.prompt}
							style={nth(index)}
							className="fx-up flex items-start gap-3 border-b border-zinc-200 py-3.5 last:border-b-0"
						>
							<div className="min-w-0 flex-1">
								<p className="text-[0.8125rem] leading-5 font-semibold text-ink">{idea.prompt}</p>
								<p className="mt-1.5 flex flex-wrap items-center gap-1.5">
									<span className={PILL}>{idea.topic}</span>
									<span className={`${PILL} inline-flex items-center gap-1`}>
										{idea.from === "search" ? (
											<Search className="size-3" strokeWidth={2} />
										) : (
											<Sparkles className="size-3" strokeWidth={2} />
										)}
										{idea.evidence}
									</span>
								</p>
								<p className="mt-1.5 text-[0.8125rem] leading-5 text-zinc-600">{idea.why}</p>
							</div>
							<span className="grid size-7 shrink-0 place-items-center rounded-md bg-white text-ink ring-1 ring-zinc-200">
								<Plus className="size-3.5" strokeWidth={2} />
							</span>
						</li>
					))}
				</ul>
			</div>
		</Sample>
	);
}

export const IDEA_FIGURES = { "prompt-ideas": PromptIdeas };
