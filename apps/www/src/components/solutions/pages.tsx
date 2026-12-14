import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import type { AppScreen } from "@/components/app-shot";
import { GrowthPanel } from "@/components/citerank/pricing/growth-panel";
import {
	ACTION_QUIET,
	BAND_PAD,
	BODY,
	DISPLAY_S,
	FOCUS,
	HEADING,
	LEAD,
	LINK,
	PANEL,
	PANEL_PAD,
	PANEL_TINT,
	Page,
	SMALL,
	SUBHEAD,
} from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { Rich } from "@/components/features/parts";
import { ClosingBand, FaqRows, HeroActions, PlatformUsersStrip, TrialLink } from "@/components/site-page-kit";
import { ENTRY_PLAN, TOOL_COUNT, usd } from "@/data/product";
import {
	type ExtraSection,
	type PageRef,
	type Point,
	type Solution,
	type TeamSolution,
	USE_CASE_EXPLAINER,
	type UseCaseSolution,
} from "@/data/solutions";
import { useListedPaths } from "@/lib/site-menu";
import { FactStrip, FaqSplit, Marked, PictureCards, ShotFrame, SplitHead, ToolCards, ToolChips } from "./blocks";
import { PromptCard, Section } from "./parts";
import { FlowStepper } from "./stepper";

const FROM = "marketing-page-cta";

const NOTE =
	"absolute z-10 rounded-xl bg-white px-3.5 py-2.5 text-[0.75rem] leading-[1.35] text-zinc-600 shadow-[0_12px_30px_-14px_rgb(26_25_23/0.4)] ring-1 ring-zinc-200 max-[479px]:hidden";
const NOTE_SPOTS = ["-bottom-4 left-3 lg:bottom-10 lg:-left-7", "-top-4 right-3 lg:top-14 lg:-right-4"];

/* A team page opens on the offer beside the screen that team opens first. On a phone the words take the first screen, so they paint first and the picture loads under them. */
function TeamHero({ solution }: { solution: TeamSolution }) {
	return (
		<section className={`${PANEL} pt-12 pb-9 sm:pt-14 sm:pb-12 lg:pt-18 lg:pb-16`}>
			<Page className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-14">
				<div className="min-w-0 max-sm:flex max-sm:min-h-[calc(100svh-6.5625rem)] max-sm:flex-col max-sm:justify-center">
					<h1 className={`${DISPLAY_S} max-w-[19ch] text-ink`}>
						<Marked title={solution.title} mark={solution.mark} />
					</h1>
					<p data-speakable className={`${LEAD} mt-5 max-w-[50ch] text-zinc-600`}>
						{solution.lede}
					</p>
					<div className="mt-7 flex flex-wrap items-center gap-3">
						<TrialLink from={FROM} arrow />
						<Link to="/pricing" className={ACTION_QUIET}>
							See pricing
						</Link>
					</div>
					<div className="mt-6">
						<ToolChips />
					</div>
					<p className={`${SMALL} mt-4 text-zinc-600`}>
						<strong className="font-semibold text-ink">{TOOL_COUNT} AI tools</strong> · Search Console and Google
						Analytics built in · card required, then from {usd(ENTRY_PLAN.monthlyUsd)} a month
					</p>
				</div>
				<div className="relative min-w-0">
					<figure className="min-w-0">
						<ShotFrame screen={solution.hero.screen} shape="beside" priority />
					</figure>
					{solution.hero.notes.map((note, index) => (
						<p key={note.title} aria-hidden="true" className={`${NOTE} ${NOTE_SPOTS[index] ?? ""}`}>
							<span className="mb-0.5 flex items-center text-[0.875rem] font-semibold text-ink">
								<span className="mr-1.5 size-2 shrink-0 rounded-full bg-rust" />
								{note.title}
							</span>
							{note.text}
						</p>
					))}
				</div>
			</Page>
		</section>
	);
}

/*
 * A team's page, in order: the offer beside its screen, three screens it gets,
 * the four steps from a number to finished work, the parts of the product it
 * needs, four facts, its questions, what grows, and the sign-up.
 */
function TeamPage({ solution }: { solution: TeamSolution }) {
	return (
		<PageShell>
			<TeamHero solution={solution} />
			<section className={`${PANEL} ${PANEL_PAD}`}>
				<Page>
					<SplitHead title={solution.outcomes.title} lede={solution.outcomes.lede} />
					<PictureCards cards={solution.outcomes.cards} />
				</Page>
			</section>
			<section className={`${PANEL_TINT} ${BAND_PAD}`}>
				<Page>
					<SplitHead title={solution.flow.title} lede={solution.flow.lede} />
					<FlowStepper steps={solution.flow.steps} />
				</Page>
			</section>
			<section className={`${PANEL} ${PANEL_PAD}`}>
				<Page>
					<SplitHead title={solution.needs.title} lede={solution.needs.lede} />
					<ToolCards tools={solution.needs.tools} />
				</Page>
			</section>
			<FactStrip />
			<FaqSplit title={solution.faq.title} items={solution.faq.items} />
			<section className={`${PANEL} ${PANEL_PAD}`}>
				<Page>
					<GrowthPanel from={FROM} />
				</Page>
			</section>
			<ClosingBand from={FROM} title={solution.closing.title} text={solution.closing.text} />
		</PageShell>
	);
}

/* The screen each use-case page opens on. A page without an entry shows the overview. */
const FIRST_SCREEN: Record<string, AppScreen> = {
	"ai-brand-monitoring": "mentions",
	"ai-competitor-analysis": "competitors",
	"ai-for-agencies": "reports",
	"ai-seo": "prompts",
	"answer-engine-optimization": "actions",
	"chatgpt-seo": "prompts",
	"content-marketing": "plan",
	"digital-marketing": "traffic",
	"generative-engine-optimization": "citations",
	"google-ai-mode-seo": "fanout",
	"local-ai-seo": "prompts",
};

/* The feature page about the screen a use-case page opens on. */
const SCREEN_PAGE: Partial<Record<AppScreen, PageRef>> = {
	prompts: { href: "/features/prompt-monitoring-volumes", label: "Prompt tracking" },
	mentions: { href: "/features/ai-brand-mentions-sentiment", label: "Brand mentions" },
	competitors: { href: "/features/competitor-tracking-benchmarking", label: "Competitor tracking" },
	reports: { href: "/features/competitor-tracking-benchmarking", label: "Competitor tracking" },
	actions: { href: "/features/ai-search-actions-kpis-action-center", label: "Action Center" },
	plan: { href: "/features/content-plan-workflows", label: "Content plan" },
	traffic: { href: "/features/ai-traffic-analytics", label: "AI traffic analytics" },
	citations: { href: "/features/citations-monitoring", label: "Citation monitoring" },
	fanout: { href: "/features/query-fan-out", label: "Query fan-out" },
	overview: { href: "/features/answer-engine-insights", label: "Answer engine insights" },
};
const AGENTS_PAGE: PageRef = { href: "/features/agent-center", label: "See how agents work" };
const GUIDES: PageRef[] = [
	{ href: "/answer-engine-optimization", label: "Answer engine optimization guide" },
	{ href: "/generative-engine-optimization", label: "Generative engine optimization guide" },
];

/* The offer over a wide screen of the app. On a phone the words take the first screen, so they paint first and the picture loads under them. */
function UseCaseHero({ solution, screen }: { solution: UseCaseSolution; screen: AppScreen }) {
	return (
		<section className={`${PANEL} pt-12 sm:pt-16 lg:pt-20`}>
			<Page>
				<div className="min-w-0 max-sm:flex max-sm:min-h-[calc(100svh-6.5625rem)] max-sm:flex-col max-sm:justify-center">
					<h1 className={`${DISPLAY_S} max-w-[20ch] text-ink`}>{solution.title}</h1>
					<p data-speakable className={`${LEAD} mt-6 max-w-[52ch] text-zinc-600`}>
						{solution.lede}
					</p>
					{solution.note ? (
						<p className={`${BODY} mt-4 max-w-[52ch] text-zinc-600`}>
							<Rich text={solution.note} />
						</p>
					) : null}
					<div className="mt-8">
						<HeroActions from={FROM} quiet={{ href: "/pricing", label: "See pricing" }} arrow />
					</div>
				</div>
				<div className="mt-12 rounded-[20px] bg-[radial-gradient(120%_90%_at_15%_0%,var(--color-blue-100),transparent_60%),radial-gradient(90%_80%_at_100%_100%,var(--color-paper-3),transparent_70%)] bg-paper-2 p-3 ring-1 ring-zinc-200 sm:p-8 lg:mt-16 lg:p-14">
					<figure className="mx-auto min-w-0 max-w-[66rem]">
						<ShotFrame screen={screen} priority sizes="(min-width: 1280px) 1056px, 90vw" />
					</figure>
				</div>
			</Page>
		</section>
	);
}

/* Why the job changed: three numbered cards. */
function NumberedCards({ points }: { points: Point[] }) {
	return (
		<ol className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-3">
			{points.map((point, index) => (
				<li key={point.title} className="rounded-[18px] bg-white p-6 ring-1 ring-zinc-200 sm:p-7">
					<p aria-hidden="true" className="text-[0.75rem] leading-4 text-zinc-600 tabular-nums">
						{String(index + 1).padStart(2, "0")}
					</p>
					<h3 className="mt-6 text-[1.1875rem] leading-6 font-semibold text-ink">{point.title}</h3>
					<p className="mt-2.5 text-[0.9375rem] leading-[1.6] text-pretty text-zinc-600">{point.text}</p>
				</li>
			))}
		</ol>
	);
}

/* What the job takes, as ruled rows under the head, beside the questions such a team would track. */
function TrackSplit({ solution }: { solution: UseCaseSolution }) {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
				<div className="min-w-0">
					<h2 className={`${HEADING} max-w-[18ch] text-ink`}>{solution.workflow.title}</h2>
					{solution.workflow.intro ? (
						<p className={`${BODY} mt-4 max-w-[52ch] text-zinc-600`}>
							<Rich text={solution.workflow.intro} />
						</p>
					) : null}
					<ul className="mt-8 border-b border-zinc-200">
						{solution.workflow.cards.map((card) => (
							<li key={card.title} className="border-t border-zinc-200 py-5">
								<h3 className="text-[1.125rem] leading-6 font-semibold text-ink">{card.title}</h3>
								<p className={`${BODY} mt-2 text-zinc-600`}>{card.text}</p>
							</li>
						))}
					</ul>
				</div>
				<PromptCard label="Example questions to track" prompts={solution.prompts} className="min-w-0" />
			</Page>
		</section>
	);
}

/* A link to a feature page is drawn only while the menu still lists that page. */
function useShownLinks(links: PageRef[]): PageRef[] {
	const listed = useListedPaths();
	return links.filter((link) => !link.href.startsWith("/features/") || listed(link.href));
}

const TINTED_TICK =
	"grid size-5 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-800 ring-1 ring-blue-200 [&>svg]:size-3";

/* What agents take over: the first on its own with the way to the agents page, the second with what it does. */
function AgentCards({ solution }: { solution: UseCaseSolution }) {
	const { first, second } = solution.agents;
	const [more] = useShownLinks([AGENTS_PAGE]);
	return (
		<div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
			<div className="flex flex-col rounded-[18px] bg-white p-6 ring-1 ring-zinc-200 sm:p-8">
				<h3 className={`${SUBHEAD} text-ink`}>{first.title}</h3>
				<p className={`${BODY} mt-3 text-zinc-600`}>{first.text}</p>
				{more ? (
					<a href={more.href} className={`${LINK} mt-auto w-fit pt-8 text-[0.9375rem] font-semibold text-ink`}>
						{more.label}
						<ArrowRight aria-hidden="true" className="ml-1 inline size-3.5" />
					</a>
				) : null}
			</div>
			<div className="rounded-[18px] bg-white p-6 ring-1 ring-zinc-200 sm:p-8">
				<h3 className={`${SUBHEAD} text-ink`}>{second.title}</h3>
				<p className={`${BODY} mt-3 text-zinc-600`}>{second.text}</p>
				<ul className="mt-5 space-y-3">
					{second.points.map((point) => (
						<li key={point} className="flex items-center gap-3 text-[0.9375rem] leading-6 text-ink">
							<span aria-hidden="true" className={TINTED_TICK}>
								<Check className="size-3" />
							</span>
							{point}
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}

/* The questions the job answers, a card each under a heavy top rule. */
function QuestionCards({ items }: { items: Point[] }) {
	return (
		<ul className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 lg:grid-cols-3">
			{items.map((item) => (
				<li
					key={item.title}
					className="rounded-[18px] border-t-[3px] border-ink bg-white p-6 ring-1 ring-zinc-200 sm:px-7"
				>
					<h3 className="text-[1.0625rem] leading-6 font-semibold text-ink">{item.title}</h3>
					<p className="mt-2 text-[0.9375rem] leading-[1.6] text-pretty text-zinc-600">{item.text}</p>
				</li>
			))}
		</ul>
	);
}

/* What an added section carries under its answer: points as cards, or a table. */
function ExtraBody({ section }: { section: ExtraSection }) {
	if (section.points?.length) return <QuestionCards items={section.points} />;
	if (!section.table) return null;
	const { head, rows } = section.table;
	return (
		<div className="overflow-x-auto rounded-[18px] bg-white ring-1 ring-zinc-200">
			<table className="w-full min-w-[40rem] border-collapse text-left text-[0.9375rem] leading-[1.55]">
				<thead>
					<tr className="border-b border-zinc-200">
						{head.map((cell) => (
							<th key={cell} scope="col" className="px-6 py-4 font-semibold text-ink">
								{cell}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row) => (
						<tr key={row[0]} className="border-b border-zinc-100 last:border-0">
							{row.map((cell, i) =>
								i === 0 ? (
									<th key={cell} scope="row" className="px-6 py-4 align-top font-semibold text-ink">
										{cell}
									</th>
								) : (
									<td key={cell} className="px-6 py-4 align-top text-pretty text-zinc-600">
										{cell}
									</td>
								),
							)}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

/* The folded questions, then the pages to read next on a row of pills. */
function UseCaseFaq({ solution, screen }: { solution: UseCaseSolution; screen: AppScreen }) {
	const featured = SCREEN_PAGE[screen];
	const links = useShownLinks([...(featured ? [featured] : []), { ...AGENTS_PAGE, label: "Agents" }, ...GUIDES]);
	return (
		<section id="questions" className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<div className="max-w-[58.75rem]">
					<h2 className={`${HEADING} text-ink`}>{solution.name} FAQ</h2>
					<FaqRows items={solution.faqs} className="mt-8" />
					<ul className="mt-8 flex flex-wrap gap-2.5">
						{links.map((link) => (
							<li key={link.href}>
								<a
									href={link.href}
									className={`inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-[0.875rem] leading-5 font-medium text-ink ring-1 ring-zinc-200 transition-shadow duration-200 hover:ring-zinc-400 motion-reduce:transition-none ${FOCUS}`}
								>
									{link.label}
									<ArrowRight aria-hidden="true" className="size-3.5" />
								</a>
							</li>
						))}
					</ul>
				</div>
			</Page>
		</section>
	);
}

/* Background on AI search: a centred head, one plain fact on a wide card, and the two halves of the change beneath it. */
function AiSearchShift() {
	const [now, measure] = USE_CASE_EXPLAINER.paragraphs;
	return (
		<section className={`${PANEL_TINT} ${BAND_PAD}`}>
			<Page>
				<h2 className={`${SUBHEAD} text-center text-ink`}>{USE_CASE_EXPLAINER.title}</h2>
				<div className="relative mt-10 overflow-hidden rounded-[20px] bg-white px-6 py-14 text-center ring-1 ring-zinc-200 sm:py-20 lg:py-24">
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--color-zinc-100)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-zinc-100)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,transparent_30%,black_85%)]"
					/>
					<p className={`${SMALL} relative text-zinc-600`}>CiteRank.com reads the answers of</p>
					<p className="relative mt-3 font-heading text-[clamp(2.75rem,7vw,5.5rem)] leading-none font-semibold tracking-[-0.03em] text-ink">
						{TOOL_COUNT} AI tools
					</p>
					<p className={`${SMALL} relative mt-5 text-zinc-600`}>
						Each question is asked once a day, and{" "}
						<strong className="font-semibold text-ink">every answer is kept</strong>, so you can go back to any date.
					</p>
				</div>
				<div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
					<div className="rounded-[18px] bg-white p-6 ring-1 ring-zinc-200 sm:p-8">
						<h3 className="text-[1.125rem] leading-6 font-semibold text-ink">One answer in place of a list</h3>
						<p className={`${BODY} mt-3 text-zinc-600`}>{now}</p>
					</div>
					<div className="rounded-[18px] bg-white p-6 ring-1 ring-zinc-200 sm:p-8">
						<h3 className="text-[1.125rem] leading-6 font-semibold text-ink">Presence, not position</h3>
						<p className={`${BODY} mt-3 text-zinc-600`}>{measure}</p>
					</div>
				</div>
			</Page>
		</section>
	);
}

/*
 * A page for one job people search for, in order: the offer over a screen, the
 * AI tools tracked, why the job changed, what it takes, what agents take over,
 * the questions it answers, the FAQ, what grows, the background on AI search,
 * and the sign-up.
 */
function UseCasePage({ solution }: { solution: UseCaseSolution }) {
	const screen = FIRST_SCREEN[solution.slug] ?? "overview";
	return (
		<PageShell>
			<UseCaseHero solution={solution} screen={screen} />
			<PlatformUsersStrip />
			<Section title={solution.shift.title} lede={solution.shift.intro}>
				<NumberedCards points={solution.shift.cards} />
			</Section>
			<TrackSplit solution={solution} />
			<Section title={solution.agents.title} lede={solution.agents.intro}>
				<AgentCards solution={solution} />
			</Section>
			<Section title={solution.questions.title} lede={solution.questions.intro}>
				<QuestionCards items={solution.questions.items} />
			</Section>
			{(solution.more ?? []).map((extra) => (
				<Section key={extra.title} title={extra.title} lede={extra.text}>
					<ExtraBody section={extra} />
				</Section>
			))}
			<UseCaseFaq solution={solution} screen={screen} />
			<section className={`${PANEL} ${PANEL_PAD}`}>
				<Page>
					<GrowthPanel from={FROM} />
				</Page>
			</section>
			<AiSearchShift />
			<ClosingBand
				from={FROM}
				title={solution.closing.title}
				text={solution.closing.text}
				steps={solution.closing.steps}
			/>
		</PageShell>
	);
}

export function SolutionPage({ solution }: { solution: Solution }) {
	return solution.kind === "team" ? <TeamPage solution={solution} /> : <UseCasePage solution={solution} />;
}
