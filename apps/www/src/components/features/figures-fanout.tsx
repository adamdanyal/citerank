import { Check, Plus } from "lucide-react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { BOX, BOX_META, BOX_PAD, BOX_TITLE, CAPS, Sample } from "./figures";
import { Live, nth } from "./parts";
import { BRAND, RIVALS } from "./sample";

/*
 * The searches rise in one after another, hold, and slip away to start again,
 * an eight-second round; the add buttons breathe in and out. Both run only
 * while the card is on screen.
 */
const FANOUT_CSS = `
@keyframes fo-row{0%,6%{opacity:0;transform:translateY(6px)}14%,82%{opacity:1;transform:none}94%,100%{opacity:0;transform:translateY(-3px)}}
@keyframes fo-add{0%,100%{transform:none}50%{transform:scale(.94)}}
@media (prefers-reduced-motion: no-preference){
[data-fx="loop"] .fo-row{animation:fo-row 8s infinite backwards;animation-delay:calc(var(--i,0)*350ms)}
[data-fx="loop"] .fo-add{animation:fo-add 3s ease-in-out infinite}
}
`;

const ADD = "grid size-7 place-items-center rounded-md ring-1";

function AddButton({ tracked = false }: { tracked?: boolean }) {
	return tracked ? (
		<span className={`${ADD} bg-green-50 text-good ring-green-200`}>
			<Check className="size-3.5" strokeWidth={2.5} />
		</span>
	) : (
		<span className={`fo-add ${ADD} bg-white text-ink ring-zinc-200`}>
			<Plus className="size-3.5" strokeWidth={2} />
		</span>
	);
}

const SEARCHES = [
	{ query: "best help desk software for small teams", prompts: 4, times: 12, intent: "Best / Top" },
	{ query: "how to set up a shared inbox", prompts: 3, times: 9, intent: "How-to" },
	{
		query: `${BRAND.toLowerCase()} vs ${RIVALS[0].toLowerCase()}`,
		prompts: 5,
		times: 8,
		intent: "Comparison",
		tracked: true,
	},
	{ query: "help desk pricing per agent", prompts: 2, times: 7, intent: "Pricing" },
	{ query: "help desk with live chat and email", prompts: 3, times: 6, intent: "Features" },
];

const TABLE =
	"grid grid-cols-[minmax(0,1fr)_2.5rem_1.75rem] items-center gap-3 sm:grid-cols-[minmax(0,1fr)_4.5rem_3rem_5.5rem_1.75rem]";

/** The searches AI ran behind your tracked prompts, the most searched first, each one a click from being tracked. */
function FanoutTable() {
	return (
		<Sample
			says="A sample of five searches ChatGPT ran behind tracked prompts, led by “best help desk software for small teams”, searched 12 times."
			className="rounded-[1.25rem] bg-paper-2 p-2.5 ring-1 ring-zinc-200 sm:p-3"
		>
			<style>{FANOUT_CSS}</style>
			<Live className={`${BOX} ${BOX_PAD}`}>
				<div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200 pb-4">
					<div className="min-w-0">
						<p className="text-[0.9375rem] leading-5 font-semibold text-ink">Query fan-out</p>
						<p className={`${BOX_META} mt-0.5`}>Searches seen behind your tracked answers</p>
					</div>
					<p className="flex gap-1 rounded-lg bg-paper-2 p-1 text-[0.75rem] leading-5">
						<span className="rounded-md bg-white px-2.5 py-0.5 font-medium text-ink ring-1 ring-zinc-200">
							High frequency
						</span>
						<span className="px-2.5 py-0.5 text-zinc-600">By prompt</span>
					</p>
				</div>
				<p className="mt-3 rounded-lg bg-paper-2 px-3 py-2 text-[0.75rem] leading-5 text-zinc-700">
					Searches AI really ran while writing its answers, seen and not guessed. Track any of them with +.
				</p>
				<p className={`${TABLE} ${CAPS} mt-3 pb-2`}>
					<span>Search</span>
					<span className="hidden sm:block">Engine</span>
					<span>Times</span>
					<span className="hidden sm:block">Intent</span>
					<span className="text-right">Track</span>
				</p>
				<ul>
					{SEARCHES.map((row, index) => (
						<li key={row.query} style={nth(index)} className={`${TABLE} fo-row border-t border-zinc-200 py-2.5`}>
							<span className="min-w-0">
								<span className="block truncate text-[0.8125rem] leading-5 font-medium text-ink">{row.query}</span>
								<span className={`${BOX_META} block text-[0.75rem]`}>From {row.prompts} tracked prompts</span>
							</span>
							<span className="hidden items-center gap-1.5 text-[0.75rem] text-zinc-700 sm:flex">
								<AppLogo id={appIconId("chatgpt")} className="size-3.5" />
								ChatGPT
							</span>
							<span className="text-[0.8125rem] font-semibold text-ink tabular-nums">{row.times}×</span>
							<span className="hidden w-fit rounded-full bg-paper-2 px-2 py-0.5 text-[0.75rem] leading-5 text-zinc-700 ring-1 ring-zinc-200 sm:block">
								{row.intent}
							</span>
							<span className="justify-self-end">
								<AddButton tracked={row.tracked} />
							</span>
						</li>
					))}
				</ul>
			</Live>
		</Sample>
	);
}

const FREQUENT = [
	{ query: "best help desk software", times: 18 },
	{ query: "help desk vs shared inbox", times: 14 },
	{ query: "how to cut first reply time", times: 11 },
	{ query: "help desk comparison for small business", times: 9 },
	{ query: "customer support tools for startups", times: 8 },
];

/** The searches AI runs again and again across all your prompts. */
function FanoutFrequent() {
	return (
		<Sample says="A sample of the five searches AI ran most often across all tracked prompts, led by one searched 18 times.">
			<div className={`${BOX} ${BOX_PAD}`}>
				<p className="flex items-center justify-between gap-3">
					<span className={BOX_TITLE}>Most searched</span>
					<span className={BOX_META}>Last 30 days</span>
				</p>
				<ul className="mt-3">
					{FREQUENT.map((row) => (
						<li
							key={row.query}
							className="flex items-center gap-3 border-t border-zinc-200 py-2.5 text-[0.8125rem] leading-5"
						>
							<span className="min-w-0 flex-1 truncate text-ink">{row.query}</span>
							<span className="font-semibold text-ink tabular-nums">{row.times}×</span>
							<AddButton />
						</li>
					))}
				</ul>
			</div>
		</Sample>
	);
}

const BY_PROMPT = [
	{
		prompt: "What is the best help desk for a small team?",
		count: 12,
		searches: ["help desk software for startups", "shared inbox tools compared", "help desk with a free plan"],
	},
	{ prompt: "How can a support team answer faster?", count: 9, searches: [] },
	{ prompt: "Is a help desk worth it for five people?", count: 7, searches: [] },
];

/** Each tracked prompt with the searches its answers ran, the first one opened. */
function FanoutByPrompt() {
	return (
		<Sample says="A sample of three tracked prompts with how many searches their answers ran, the first opened to show three of its twelve.">
			<div className={`${BOX} ${BOX_PAD}`}>
				<p className={`${CAPS} flex justify-between gap-3`}>
					<span>Tracked prompts</span>
					<span>Searches</span>
				</p>
				<ul className="mt-2">
					{BY_PROMPT.map((row) => (
						<li key={row.prompt} className="border-t border-zinc-200 py-2.5">
							<p className="flex items-center justify-between gap-3 text-[0.8125rem] leading-5">
								<span className="min-w-0 truncate font-semibold text-ink">{row.prompt}</span>
								<span className="rounded-full bg-paper-2 px-2 text-[0.75rem] leading-5 font-semibold text-ink ring-1 ring-zinc-200">
									{row.count}
								</span>
							</p>
							{row.searches.length ? (
								<ul className="mt-2 space-y-1.5 border-l border-zinc-200 pl-3">
									{row.searches.map((search) => (
										<li
											key={search}
											className="flex items-center justify-between gap-3 text-[0.8125rem] leading-5 text-zinc-700"
										>
											<span className="min-w-0 truncate">{search}</span>
											<AddButton />
										</li>
									))}
								</ul>
							) : null}
						</li>
					))}
				</ul>
			</div>
		</Sample>
	);
}

export const FANOUT_FIGURES = {
	"fanout-table": FanoutTable,
	"fanout-frequent": FanoutFrequent,
	"fanout-by-prompt": FanoutByPrompt,
};
