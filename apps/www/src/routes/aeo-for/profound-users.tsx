import { createFileRoute } from "@tanstack/react-router";
import { cloudSignupUrl } from "@workspace/config/referrals";
import { Check, Minus } from "lucide-react";
import { Closing } from "@/components/citerank/v2/closing";
import { Faq } from "@/components/citerank/v2/faq";
import {
	ACTION,
	BODY,
	LEAD,
	LIST_CARD,
	PANEL,
	PANEL_PAD,
	Page,
	PanelHead,
	RuledRow,
	SMALL,
	StepRows,
	SUBHEAD,
} from "@/components/citerank/v2/kit";
import { Pricing } from "@/components/citerank/v2/pricing";
import { PageShell } from "@/components/citerank/v2/shell";
import { Hero } from "@/components/home/hero";
import { Tools } from "@/components/home/tools";
import { ENTRY_PLAN, planTools, STARTER_PLAN, TOP_PLAN, usd } from "@/data/product";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta } from "@/lib/seo";
import { SIGN_UP_BUTTON } from "@/lib/sign-up";

const PATH = "/aeo-for/profound-users";
const TITLE = "The simpler Profound alternative";
const META_TITLE = "Profound Alternative: Simpler, Self-Serve AI Visibility · CiteRank.com";
const META_DESCRIPTION = `Switching from Profound? CiteRank.com tracks your brand in ChatGPT, Gemini and Google’s AI every day, with no sales call and API access on ${STARTER_PLAN.name} and ${TOP_PLAN.name}. From ${usd(ENTRY_PLAN.monthlyUsd)}/mo, with a free first check and no card.`;
const FROM = "marketing-profound-users-hero";

const RECOMMENDED = TOP_PLAN;
const RECOMMENDED_TOOLS = planTools(RECOMMENDED).length;

const REASONS = [
	{
		name: "No bloat, nothing complicated",
		text: "Profound grew into a suite: content generation, shopping tracking, crawler analytics. CiteRank.com’s tracker does one job, AI visibility, and every view answers one question in seconds: are we showing up, who is beating us, what changed, or what to fix.",
	},
	{
		name: "Prices you can see",
		text: `${ENTRY_PLAN.name} is ${usd(ENTRY_PLAN.monthlyUsd)}/mo, ${STARTER_PLAN.name} is ${usd(STARTER_PLAN.monthlyUsd)}/mo and ${TOP_PLAN.name} is ${usd(TOP_PLAN.monthlyUsd)}/mo, all on the pricing page. Every prompt is asked once a day on each AI tool in the plan, or every 7 days on ${ENTRY_PLAN.name}, and every answer is kept in full.`,
	},
	{
		name: "Fully self-serve",
		text: `Run your free first check with no card, pick a plan, and keep tracking. There is no demo to book, no procurement cycle, and no sales rep between you and your data.`,
	},
	{
		name: "No paywall maze",
		text: `The API and the MCP server are on ${STARTER_PLAN.name} and ${TOP_PLAN.name}, not held back for Enterprise. Each plan is a number of brands, prompts and AI tools, and add-ons are optional.`,
	},
];

// What tryprofound.com/pricing listed as of October 2026: a 7-day trial, then Enterprise through sales.
const COMPARISON: { label: string; ours: string; profound: string; profoundHas?: boolean }[] = [
	{
		label: "Getting started",
		ours: `Free first check, no card, then from ${usd(ENTRY_PLAN.monthlyUsd)}/mo`,
		profound: "7-day trial, then a call with sales",
	},
	{ label: "Published pricing", ours: "Every plan, on the pricing page", profound: "Enterprise is custom-quoted" },
	{
		label: "How often answers are checked",
		ours: `Daily on ${STARTER_PLAN.name} and ${TOP_PLAN.name}, plus runs you start yourself`,
		profound: "Daily",
		profoundHas: true,
	},
	{
		label: "API and MCP access",
		ours: `${STARTER_PLAN.name} and ${TOP_PLAN.name}`,
		profound: "API on Enterprise only",
	},
	{
		label: "Usage credits",
		ours: `An AI usage allowance on ${STARTER_PLAN.name} and ${TOP_PLAN.name}, with optional top-ups`,
		profound: "Credit allotments, more via sales",
	},
	{ label: "Unlimited seats", ours: `${STARTER_PLAN.name} and ${TOP_PLAN.name}`, profound: "Yes", profoundHas: true },
];

const STEPS = [
	{
		name: "Create an account",
		text: "Sign up, run your free first check, then choose a plan. No call, no contract, cancel any time.",
	},
	{
		name: "Paste your prompt list",
		text: "Copy the prompts you track in Profound and paste them in, one per line. Duplicates are skipped for you.",
	},
	{
		name: "Add your competitors",
		text: "Name the rivals you benchmark against, and CiteRank.com tracks their share of voice and citations next to yours.",
	},
];

const FAQS = [
	{
		question: "Do I need to talk to sales to use CiteRank.com?",
		answer: `No. ${ENTRY_PLAN.name}, ${STARTER_PLAN.name} and ${TOP_PLAN.name} are self-serve: sign up, run your free first check with no card, and pick a plan. Plans start at ${usd(ENTRY_PLAN.monthlyUsd)}/mo, and you can change or cancel from the billing page. Only a custom plan needs a conversation with us.`,
	},
	{
		question: "Can I bring my prompts over from Profound?",
		answer:
			"Yes. You can paste your Profound prompt list into CiteRank.com, one prompt per line, and it is tracked from then on. Your Profound history stays in Profound. You may want to run both for a short overlap before cancelling.",
	},
	{
		question: "Is CiteRank.com’s data comparable to Profound’s?",
		answer: `CiteRank.com and Profound both track how AI tools answer your buyers’ prompts. CiteRank.com checks each prompt once a day on every AI tool in your plan, or every 7 days on ${ENTRY_PLAN.name}. It keeps every answer in full, so you can check each number.`,
	},
	{
		question: "Which CiteRank.com plan matches a Profound setup?",
		answer: `We recommend ${RECOMMENDED.name} for teams coming from Profound, at ${usd(RECOMMENDED.monthlyUsd)}/mo. It covers ${RECOMMENDED.prompts} prompts on ${RECOMMENDED_TOOLS} AI tools, checked once a day, for ${RECOMMENDED.brands} brands. Larger programs can move to a custom plan, which adds more prompts and brands.`,
	},
];

export const Route = createFileRoute("/aeo-for/profound-users")({
	head: () => ({
		meta: [
			{ title: META_TITLE },
			{ name: "description", content: META_DESCRIPTION },
			...ogMeta({ title: META_TITLE, description: META_DESCRIPTION, path: PATH }),
		],
		links: [{ rel: "canonical", href: canonicalUrl(PATH) }],
		scripts: [
			breadcrumbJsonLd([
				{ name: "Home", path: "/" },
				{ name: "AEO by industry", path: "/aeo-for" },
				{ name: TITLE, path: PATH },
			]),
			faqJsonLd(FAQS),
		],
	}),
	component: ProfoundUsersPage,
});

function Reasons() {
	const signupUrl = cloudSignupUrl(FROM);
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<PanelHead title="Everything you check in Profound, without the rest" className="max-w-[46rem]">
					<p className={`${LEAD} text-zinc-600`}>
						Switch to CiteRank.com when the tool you bought for a weekly visibility number turns into a suite, a sales
						process, and a credit balance.
					</p>
				</PanelHead>
				<ul className={`${LIST_CARD} mt-12`}>
					{REASONS.map((r) => (
						<RuledRow key={r.name} title={r.name}>
							{r.text}
						</RuledRow>
					))}
				</ul>
				<div className="mt-10 flex flex-col gap-6 rounded-card bg-paper-2 p-6 ring-1 ring-zinc-200 sm:p-8 md:flex-row md:items-center md:justify-between">
					<div>
						<h3 className={`${SUBHEAD} text-ink`}>Try it on your own brand</h3>
						<p className={`${BODY} mt-2 text-zinc-600`}>
							Plans start at {usd(ENTRY_PLAN.monthlyUsd)}/mo. You can be tracking your Profound prompt set in minutes.
						</p>
					</div>
					<a href={signupUrl} className={`${ACTION} shrink-0 self-start md:self-center`}>
						{SIGN_UP_BUTTON}
					</a>
				</div>
			</Page>
		</section>
	);
}

function Comparison() {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<PanelHead title="CiteRank.com and Profound, side by side" className="max-w-[46rem]">
					<p className={`${LEAD} text-zinc-600`}>
						How the two compare on the things that decide what you pay and how quickly you get going.
					</p>
				</PanelHead>
				<div className="mt-12 overflow-x-auto">
					<table className={`${BODY} w-full min-w-[40rem] text-left`}>
						<thead>
							<tr className="border-b-2 border-ink">
								<th scope="col" className="py-4 pr-6 font-medium">
									<span className="sr-only">Feature</span>
								</th>
								<th scope="col" className="px-6 py-4 font-heading font-semibold tracking-normal text-ink">
									CiteRank.com
								</th>
								<th scope="col" className="py-4 pl-6 font-medium text-zinc-600">
									Profound
								</th>
							</tr>
						</thead>
						<tbody>
							{COMPARISON.map((row) => (
								<tr key={row.label} className="border-b border-zinc-200">
									<th scope="row" className="py-4 pr-6 font-medium text-ink">
										{row.label}
									</th>
									<td className="px-6 py-4 text-ink">
										<span className="flex items-start gap-2">
											<Check className="mt-1 size-4 shrink-0 text-rust" strokeWidth={2.5} aria-hidden="true" />
											{row.ours}
										</span>
									</td>
									<td className="py-4 pl-6 text-zinc-600">
										<span className="flex items-start gap-2">
											{row.profoundHas ? (
												<Check className="mt-1 size-4 shrink-0 text-zinc-500" strokeWidth={2.5} aria-hidden="true" />
											) : (
												<Minus className="mt-1 size-4 shrink-0 text-zinc-400" strokeWidth={2.5} aria-hidden="true" />
											)}
											{row.profound}
										</span>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className={`${SMALL} mt-5 text-zinc-500`}>
					Profound details are from its public pricing page as of October 2026 and may have changed since
				</p>
			</Page>
		</section>
	);
}

function Switching() {
	const signupUrl = cloudSignupUrl(FROM);
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<PanelHead title="Switch in an afternoon" className="max-w-[46rem]">
					<p className={`${LEAD} text-zinc-600`}>
						Bring the prompts you already track, and CiteRank.com starts checking them every day on the AI tools in your
						plan.
					</p>
				</PanelHead>
				<StepRows className="mt-12" steps={STEPS.map((step) => ({ title: step.name, body: step.text }))} />
				<p className="mt-10">
					<a href={signupUrl} className={ACTION}>
						{SIGN_UP_BUTTON}
					</a>
				</p>
			</Page>
		</section>
	);
}

function ProfoundUsersPage() {
	return (
		<PageShell>
			<Hero
				title={TITLE}
				lede="Everything you check in Profound, at a price you can see, with a free first check and no card."
				from={FROM}
				start="button"
			/>
			<Reasons />
			<Comparison />
			<Switching />
			<Tools />
			<Pricing
				lede={`We recommend ${RECOMMENDED.name} for teams coming from Profound: ${RECOMMENDED.prompts} prompts on ${RECOMMENDED_TOOLS} AI tools, checked once a day, for ${usd(RECOMMENDED.monthlyUsd)}/mo.`}
				recommended={{ plan: RECOMMENDED.key, label: "Best for Profound users" }}
			/>
			<Faq items={FAQS} />
			<Closing from="marketing-profound-users-closing" />
		</PageShell>
	);
}
