import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight } from "lucide-react";
import { AppPicture, type AppScreen } from "@/components/app-shot";
import { planTools, STARTER_PLAN, TOP_PLAN, toolNames } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { PLAN_BUTTON } from "@/lib/sign-up";
import { BrowserFrame } from "./ui";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

interface Deep {
	id: string;
	title: string;
	screen: AppScreen;
	/** Three things it does: a few bold words, then the rest. */
	points: [string, string][];
	more: { href: string; label: string };
}

/* The five jobs in the order a customer does them, each with the app's own screen. */
const DEEP: Deep[] = [
	{
		id: "ask",
		title: "CiteRank.com asks AI your buyers’ questions, every day",
		screen: "prompts",
		points: [
			["Add your brand once.", "The app suggests the questions your buyers ask. You pick the ones to track."],
			[
				"Asked every day.",
				`In ${toolNames(planTools(STARTER_PLAN))} on ${STARTER_PLAN.name}, and in ${planTools(TOP_PLAN).length} AI tools on ${TOP_PLAN.name}.`,
			],
			["Every answer kept.", "Open any answer and read it in full, with its date."],
		],
		more: { href: "/features/prompt-monitoring-volumes", label: "More about Prompts" },
	},
	{
		id: "see",
		title: "It shows who AI names, and who it names instead of you",
		screen: "overview",
		points: [
			["One score.", "Your visibility from 0 to 100, beside each competitor."],
			["Mentions and citations.", "Which answers name you, and which pages AI quotes."],
			["Question by question.", "See who is named in your place, and in which AI tool."],
		],
		more: { href: "/features/answer-engine-insights", label: "More about Visibility" },
	},
	{
		id: "fix",
		title: "It tells you what to fix first",
		screen: "actions",
		points: [
			["Ranked for you.", "Each action has a priority score from 0 to 100."],
			["With the proof.", "Every action shows the answers and the changes behind it."],
			["Any page scored.", "Audit checks a page against 49 signals and writes the fix."],
		],
		more: { href: "/features/ai-search-actions-kpis-action-center", label: "More about Action Center" },
	},
	{
		id: "write",
		title: "AI agents write and update your pages",
		screen: "editor",
		points: [
			[
				"Written from your data.",
				"The Content Agent drafts each page from your questions and the pages AI already quotes.",
			],
			["Approved by you.", "You accept each change. Nothing goes out without you."],
			["Sent to your site.", "To WordPress, Webflow, Framer or Wix."],
		],
		more: { href: "/features/agentic-content-editor", label: "More about the content editor" },
	},
	{
		id: "chat",
		title: "Ask it anything, in Chat or in your own AI tools",
		screen: "chatting",
		points: [
			["Ask in plain words.", "“Which questions did we lose this week?”"],
			["Hand over the work.", "Agents run on a schedule and wait for your OK."],
			["Use the apps you have.", "Connect Claude, ChatGPT, Cursor or VS Code and ask there."],
		],
		more: { href: "/docs/api/mcp", label: "See how to connect your AI tools" },
	},
];

/*
 * Each part of the product at length, numbered in the order a customer meets
 * them: what it does in three short points, a way to read more, and the app's
 * screen, the text and the picture changing sides from one to the next. The
 * free first check closes the run.
 */
export function DeepSections({ from = "marketing-page-cta" }: { from?: ReferralSource }) {
	return (
		<section className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-6 md:px-6 lg:py-10">
				{DEEP.map((part, index) => (
					<article
						key={part.id}
						id={part.id}
						className="grid scroll-mt-24 grid-cols-[minmax(0,1fr)] items-center gap-x-14 gap-y-8 border-zinc-200/80 py-12 not-first:border-t lg:grid-cols-2 lg:py-20"
					>
						<div className={`min-w-0 ${index % 2 ? "lg:order-2" : ""}`}>
							<p
								aria-hidden="true"
								className="grid size-9 place-items-center rounded-lg bg-blue-600 text-sm font-semibold text-white tabular-nums"
							>
								{String(index + 1).padStart(2, "0")}
							</p>
							<h2 className="mt-5 text-[1.875rem] leading-[1.12] font-semibold tracking-[-0.03em] text-balance text-zinc-950 md:text-[2.5rem]">
								{part.title}
							</h2>
							<ul className="mt-7 space-y-5">
								{part.points.map(([lead, rest]) => (
									<li key={lead} className="border-l-2 border-zinc-200 pl-4">
										<span className="block text-base font-semibold text-zinc-950">{lead}</span>
										<span className="mt-0.5 block text-pretty text-[15px]/6 text-zinc-600">{rest}</span>
									</li>
								))}
							</ul>
							<a
								href={part.more.href}
								className={`mt-7 inline-flex items-center gap-1 rounded-sm text-sm font-medium text-zinc-950 underline decoration-zinc-300 decoration-dotted underline-offset-4 hover:text-blue-700 ${FOCUS}`}
							>
								{part.more.label}
								<ArrowRight aria-hidden="true" className="size-3.5" />
							</a>
						</div>
						<div className={`min-w-0 ${index % 2 ? "lg:order-1" : ""}`}>
							<BrowserFrame url="app.citerank.com">
								<AppPicture screen={part.screen} sizes="(min-width: 1024px) 560px, 92vw" />
							</BrowserFrame>
						</div>
					</article>
				))}
				<div className="mb-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-zinc-50 px-6 py-6 ring-1 ring-zinc-200/80 sm:flex-row sm:items-center sm:px-8 lg:mb-14">
					<p className="min-w-0">
						<span className="block text-lg font-semibold tracking-[-0.01em] text-zinc-950">
							See all five on {TOP_PLAN.name}. Your first check is free.
						</span>
						<span className="mt-1 block text-[15px]/6 text-zinc-600">
							No card for the first check. Pay by the month or the year, and cancel any time.
						</span>
					</p>
					<a
						href={cloudSignupUrl(from)}
						onClick={() => trackEvent("signup_click", { from })}
						className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 text-[15px] font-medium text-white transition-colors hover:bg-blue-700 ${FOCUS}`}
					>
						{PLAN_BUTTON}
						<ArrowRight aria-hidden="true" className="size-4" />
					</a>
				</div>
			</div>
		</section>
	);
}
