import { PageShell } from "@/components/citerank/v2/shell";
import { StartAndPrice } from "@/components/home/start-and-price";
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
	MatchupScreen,
	OtherMatchups,
	PlansPanel,
	ShortAnswer,
	SideBySide,
	SoonBanner,
	SourceLine,
	Strengths,
} from "./matchup";

const FROM = "marketing-page-cta";

/*
 * One rival's page, in order: the matchup, the answer in short, the app's own
 * screen, the AI tools we track, what CiteRank.com gives, what every
 * plan includes, how the two differ, the table, what is not tracked yet, what
 * the rival does well, what to check in any tool, how to start and the price,
 * the questions, the other comparisons, the source and the sign-up.
 */
export function ComparePage({ page }: { page: ComparePageData }) {
	const { rival } = page;
	return (
		<PageShell>
			<MatchupHero rival={rival} lede={page.lede} checked={page.checked} from={FROM} />
			<ShortAnswer text={page.shortAnswer} figures={OUR_FIGURES} />
			<MatchupScreen />
			<PlatformUsersStrip />
			<GivesCards points={WHY_US} />
			<EveryPlanPanel lede={EVERY_PLAN_LEDE} items={EVERY_PLAN} />
			<DifferenceCards rival={rival} points={page.differences} />
			<SideBySide rival={rival} groups={page.groups} checked={page.checked} plansChecked={page.plansChecked} />
			<SoonBanner tools={SOON_TOOLS} />
			<Strengths rival={rival} />
			<Criteria points={CRITERIA} />
			<StartAndPrice />
			<MatchupFaq rival={rival} items={page.faqs} />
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
