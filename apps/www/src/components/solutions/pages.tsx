import { Link } from "@tanstack/react-router";
import { type AppScreen, AppShot } from "@/components/app-shot";
import { Faq } from "@/components/citerank/v2/faq";
import { BODY, CARD, LINK, LiftedRows, PANEL, PANEL_PAD, Page, SUBHEAD, Tick } from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import {
	type Solution,
	TEAM_EXPLAINER,
	type TeamSolution,
	USE_CASE_EXPLAINER,
	type UseCaseSolution,
} from "@/data/solutions";
import { CtaBand, Explainer, PageIndex, PointCards, PricingLink, PromptCard, Section, SolutionHero } from "./parts";

const FROM = "marketing-page-cta";

interface PageLink {
	href: string;
	title: string;
}

/* The screen each audience opens first. A page without an entry shows the overview. */
const FIRST_SCREEN: Record<string, AppScreen> = {
	"content-teams": "content",
	"pr-brand-teams": "mentions",
	"growth-teams": "traffic",
	"product-development": "mentions",
	"business-development": "competitors",
	"ecommerce-teams": "shopping",
	developers: "mcp",
	agencies: "reports",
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

function FirstScreen({ slug }: { slug: string }) {
	return <AppShot screen={FIRST_SCREEN[slug] ?? "overview"} shape="beside" priority />;
}

function ExampleQuestions({ prompts }: { prompts: string[] }) {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<PromptCard label="Example questions to track" prompts={prompts} className="max-w-[46rem]" />
			</Page>
		</section>
	);
}

function Guides() {
	return (
		<p>
			Read the guides to{" "}
			<Link to="/answer-engine-optimization" className={`${LINK} text-ink`}>
				answer engine optimization
			</Link>{" "}
			and{" "}
			<Link to="/generative-engine-optimization" className={`${LINK} text-ink`}>
				generative engine optimization
			</Link>
			.
		</p>
	);
}

/*
 * A team's page, in order: the offer, the three outcomes, how the numbers turn
 * into work, the content side, what holds for every team, the sign-up, and the
 * background on AEO and GEO.
 */
function TeamPage({ solution, others }: { solution: TeamSolution; others: PageLink[] }) {
	return (
		<PageShell>
			<SolutionHero title={solution.title} lede={solution.lede} from={FROM}>
				<FirstScreen slug={solution.slug} />
			</SolutionHero>
			<ExampleQuestions prompts={solution.prompts} />
			<Section title={solution.outcomes.title}>
				<PointCards points={solution.outcomes.cards} />
				<PricingLink />
			</Section>
			<Section title={solution.action.title} lede={solution.action.lede}>
				<LiftedRows items={solution.action.rows.map((row) => ({ title: row.title, body: row.text }))} />
			</Section>
			<Section title={solution.content.title}>
				<PointCards points={solution.content.blocks} className="lg:grid-cols-2" />
			</Section>
			<Section title={solution.builtFor.title}>
				<PointCards points={solution.builtFor.items} />
				<PricingLink label="Compare the plans" />
			</Section>
			<CtaBand title={solution.closing.title} text={solution.closing.text} from={FROM} />
			<Explainer title={TEAM_EXPLAINER.title} paragraphs={TEAM_EXPLAINER.paragraphs}>
				<Guides />
			</Explainer>
			<PageIndex label="More solutions" items={others} />
		</PageShell>
	);
}

/*
 * A page for one job people search for, in order: the offer, what changed, what
 * the job takes, what agents take over, the questions it answers, the FAQ, the
 * sign-up, and the background on AI search.
 */
function UseCasePage({ solution, others }: { solution: UseCaseSolution; others: PageLink[] }) {
	const { first, second } = solution.agents;
	return (
		<PageShell>
			<SolutionHero title={solution.title} lede={solution.lede} from={FROM}>
				<FirstScreen slug={solution.slug} />
			</SolutionHero>
			<ExampleQuestions prompts={solution.prompts} />
			<Section title={solution.shift.title}>
				<PointCards points={solution.shift.cards} />
			</Section>
			<Section title={solution.workflow.title}>
				<PointCards points={solution.workflow.cards} />
			</Section>
			<Section title={solution.agents.title}>
				<div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2 lg:gap-8">
					<div className={CARD}>
						<h3 className={`${SUBHEAD} text-ink`}>{first.title}</h3>
						<p className={`${BODY} mt-3 text-zinc-600`}>{first.text}</p>
					</div>
					<div className={CARD}>
						<h3 className={`${SUBHEAD} text-ink`}>{second.title}</h3>
						<p className={`${BODY} mt-3 text-zinc-600`}>{second.text}</p>
						<ul className="mt-5 space-y-2.5 border-t border-zinc-200 pt-5">
							{second.points.map((point) => (
								<li key={point} className={`${BODY} flex items-start gap-3 text-ink`}>
									<Tick tone="quiet" className="mt-0.5 size-5" />
									{point}
								</li>
							))}
						</ul>
					</div>
				</div>
			</Section>
			<Section title={solution.questions.title}>
				<PointCards points={solution.questions.items} />
			</Section>
			<Faq items={solution.faqs} />
			<CtaBand title={solution.closing.title} text={solution.closing.text} from={FROM} />
			<Explainer title={USE_CASE_EXPLAINER.title} paragraphs={USE_CASE_EXPLAINER.paragraphs}>
				<Guides />
			</Explainer>
			<PageIndex label="More solutions" items={others} />
		</PageShell>
	);
}

export function SolutionPage({ solution, others }: { solution: Solution; others: PageLink[] }) {
	return solution.kind === "team" ? (
		<TeamPage solution={solution} others={others} />
	) : (
		<UseCasePage solution={solution} others={others} />
	);
}
