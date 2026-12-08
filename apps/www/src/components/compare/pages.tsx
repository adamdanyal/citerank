import { PageShell } from "@/components/citerank/v2/shell";
import { ClosingBand, PlatformUsersStrip } from "@/components/site-page-kit";
import {
	COST_MATRIX,
	COST_READ_IN,
	COST_ROWS,
	type ComparePageData,
	CRITERIA,
	EVERY_PLAN,
	EVERY_PLAN_LEDE,
	OUR_FIGURES,
	type RivalCard,
	SOON_TOOLS,
	TOOL_LISTS,
	WHY_SWITCH,
	WHY_US,
} from "@/data/compare";
import { ENTRY_PLAN, TOOL_COUNT, TOP_PLAN, TRIAL, usd } from "@/data/product";
import type { FaqItem } from "@/lib/faqs";
import { HubFaq, HubHero, RivalFinder, SwitchBand, ToolLists } from "./hub";
import {
	CostSection,
	Criteria,
	DifferenceCards,
	EveryPlanPanel,
	GivesCards,
	MatchupFaq,
	MatchupHero,
	OtherMatchups,
	PlansPanel,
	ShortAnswer,
	SideBySide,
	SoonBanner,
	SourceLine,
	Strengths,
} from "./matchup";

const FROM = "marketing-page-cta";
const OUR_COST = OUR_FIGURES.at(-1)?.value ?? "";

/*
 * One rival's page, in order: the matchup over the app's own screen, the AI
 * tools we track, the answer in short, what CiteRank.com gives, what every
 * plan includes, how the two differ, the table, what is not tracked yet, the
 * cost of 1,000 answers, what the rival does well, what to check in any tool,
 * the questions, the prices, the other comparisons, the source and the sign-up.
 */
export function ComparePage({ page }: { page: ComparePageData }) {
	const { rival } = page;
	return (
		<PageShell>
			<MatchupHero rival={rival} lede={page.lede} checked={page.checked} from={FROM} />
			<PlatformUsersStrip />
			<ShortAnswer text={page.shortAnswer} figures={OUR_FIGURES} />
			<GivesCards points={WHY_US} />
			<EveryPlanPanel lede={EVERY_PLAN_LEDE} items={EVERY_PLAN} />
			<DifferenceCards rival={rival} points={page.differences} />
			<SideBySide rival={rival} groups={page.groups} checked={page.checked} plansChecked={page.plansChecked} />
			<SoonBanner tools={SOON_TOOLS} />
			<CostSection
				rows={COST_ROWS}
				matrix={COST_MATRIX}
				readIn={COST_READ_IN}
				ourCost={OUR_COST}
				plan={TOP_PLAN.name}
			/>
			<Strengths rival={rival} />
			<Criteria points={CRITERIA} />
			<MatchupFaq rival={rival} items={page.faqs} />
			<PlansPanel
				title={`Plans from ${usd(ENTRY_PLAN.monthlyUsd)} a month`}
				text={`Track up to ${TOOL_COUNT} AI tools, work through a ranked list of actions and keep every answer. Start with a ${TRIAL.days}-day free trial, card required.`}
			/>
			<OtherMatchups items={page.others} />
			<SourceLine rival={rival} checked={page.checked} />
			<ClosingBand from={FROM} />
		</PageShell>
	);
}

/*
 * The index, in order: the offer, a card for each rival with a way to find
 * one, what you get with CiteRank.com, our own lists of tools, the questions
 * and the sign-up.
 */
export function CompareIndexPage({ cards, faqs }: { cards: RivalCard[]; faqs: FaqItem[] }) {
	return (
		<PageShell>
			<HubHero count={cards.length} from={FROM} />
			<RivalFinder cards={cards} />
			<SwitchBand points={WHY_SWITCH} />
			<ToolLists links={TOOL_LISTS} />
			<HubFaq items={faqs} />
			<ClosingBand from={FROM} />
		</PageShell>
	);
}
