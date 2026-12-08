import { createFileRoute, Link } from "@tanstack/react-router";
import { CircleDollarSign, ListChecks, MessageSquareText } from "lucide-react";
import type { ReactNode } from "react";
import { AppShot } from "@/components/app-shot";
import { LinkedInMark, SocialIcons } from "@/components/citerank/socials";
import {
	ACTION,
	ACTION_QUIET,
	BODY,
	CARD_LIFT,
	LEAD,
	LINK,
	PANEL,
	PANEL_PAD,
	PANEL_PAD_WIDE,
	PANEL_TINT,
	Page,
	SMALL,
	SUBHEAD,
} from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { cents } from "@/components/cost-calculator-rates";
import {
	ACTION_WHITE,
	ClosingBand,
	DotLabel,
	FaqRows,
	HeroActions,
	IconTile,
	PillLabel,
	PlatformUsersStrip,
	QUESTION,
	TITLE_L,
} from "@/components/site-page-kit";
import {
	CUSTOM_PLAN,
	ENTRY_PLAN,
	TOOL_COUNT,
	TOP_PLAN,
	TRIAL,
	toolNames,
	toolsOnSale,
	usd,
	usdPerThousandAnswers,
	YEARLY_PERCENT_OFF,
} from "@/data/product";
import { externalRel } from "@/lib/external-link";
import { ABOUT_FAQS } from "@/lib/faqs";
import { FOUNDERS } from "@/lib/founders";
import { aboutPageJsonLd, breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta } from "@/lib/seo";

const CONTACT_EMAIL = "team@citerank.com";

const title = "About CiteRank.com · AI Visibility Tracker";
const description =
	"CiteRank.com tracks brand visibility in AI search. Founded by Adam and Julia Danyal. Company facts, team, pricing and contact.";

export const Route = createFileRoute("/about")({
	head: () => ({
		meta: [{ title }, { name: "description", content: description }, ...ogMeta({ title, description, path: "/about" })],
		links: [{ rel: "canonical", href: canonicalUrl("/about") }],
		scripts: [
			breadcrumbJsonLd([
				{ name: "Home", path: "/" },
				{ name: "About", path: "/about" },
			]),
			faqJsonLd(ABOUT_FAQS),
			aboutPageJsonLd({
				path: "/about",
				founders: FOUNDERS.map((founder) => ({
					name: founder.name,
					jobTitle: founder.role,
					image: founder.photo,
					sameAs: founder.href ? [founder.href] : undefined,
				})),
			}),
		],
	}),
	component: AboutPage,
});

const ENGINE_NAMES = toolsOnSale().map((tool) => tool.label);

const MISSION = [
	{
		icon: MessageSquareText,
		title: "Real answers, kept whole",
		text: "We ask the AI tools themselves every day and keep each answer word for word, with the pages it cites.",
	},
	{
		icon: ListChecks,
		title: "Work, not just charts",
		text: "Each change becomes a ranked action with tasks. An agent can draft the fix, and a person approves it.",
	},
	{
		icon: CircleDollarSign,
		title: "Prices you can work out",
		text: `Every plan shows what it tracks, so you can work out the cost of 1,000 AI answers: ${cents(usdPerThousandAnswers(TOP_PLAN))} on ${TOP_PLAN.name}.`,
	},
];

const PLATFORM = [
	{ mark: String(TOOL_COUNT), title: `${TOOL_COUNT} AI tools`, text: `${toolNames(toolsOnSale())}.` },
	{ mark: "AI", title: "Chat and agents", text: "Ask your data in plain words. Agents find gaps and draft the work." },
	{ mark: "API", title: "MCP and API", text: "Use CiteRank.com inside Claude, ChatGPT and your own tools." },
	{ mark: "✎", title: "Content plan and editor", text: "Plan, assign and draft pages written to be cited." },
	{ mark: "↗", title: "AI traffic and site audit", text: "See visits from AI tools and what keeps AI crawlers out." },
	{ mark: "vs", title: "Competitor tracking", text: "Share of voice, citations and tone, next to your competitors." },
];

const SUMMARY = [
	{ term: "Company", detail: "Danx Digital Limited" },
	{ term: "Based in", detail: "London, United Kingdom" },
	{ term: "Billing", detail: "Month to month" },
	{ term: "Founders", detail: "Adam and Julia Danyal" },
];

const LEGAL = [
	{ href: "/legal/terms", label: "Terms" },
	{ href: "/legal/privacy", label: "Privacy" },
	{ href: "/legal/cookies", label: "Cookies" },
	{ href: "/legal/acceptable-use", label: "Acceptable use" },
	{ href: "/ai-visibility-methodology", label: "How we collect AI answers" },
];

/* Written in the founders' voice, and short: why, who, and what it does. The detail is in the FAQ and the key facts below. */
const STORY = [
	"When a buyer asks ChatGPT, Gemini or Perplexity who to choose, the answer names a few brands and cites a few pages. If you cannot say whether yours is one of them, that is the gap we started CiteRank.com to close.",
	"We are Adam and Julia Danyal. We have more than 2.3 million LinkedIn followers between us, run Chief AI Leader, an exam-based AI certification for leaders, and write AI For Leaders, a daily newsletter read by more than 50,000 leaders.",
	`CiteRank.com asks your buyers’ questions on up to ${TOOL_COUNT} AI tools every day, and keeps every answer word for word. Then it lists what to do next.`,
];

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
	return (
		<a href={href} target="_blank" rel={externalRel(href)} className={`${LINK} text-ink`}>
			{children}
		</a>
	);
}

function Founder({ founder }: { founder: (typeof FOUNDERS)[number] }) {
	return (
		<li>
			<figure>
				<img
					src={founder.photo}
					alt={founder.name}
					width={512}
					height={512}
					loading="lazy"
					decoding="async"
					className="aspect-square w-full rounded-card bg-paper-2 object-cover"
				/>
				<figcaption className="mt-4">
					<p className={`${SUBHEAD} text-ink`}>{founder.name}</p>
					<p className={`${SMALL} mt-1 text-zinc-600`}>{founder.role}</p>
					<p className={`${SMALL} mt-2 text-zinc-700`}>
						<a
							href={founder.href}
							target="_blank"
							rel="noopener noreferrer"
							className={`${LINK} inline-flex items-center gap-2 whitespace-nowrap`}
						>
							<LinkedInMark />
							{founder.proof}
							<span className="sr-only"> on LinkedIn</span>
						</a>
					</p>
				</figcaption>
			</figure>
		</li>
	);
}

/* The statement and the app, the mission, the platform, the founders, how to check us and reach us, the facts on record, the objections. */
function AboutPage() {
	const keyFacts: { term: string; detail: ReactNode }[] = [
		{ term: "Company name", detail: "CiteRank.com, a trading name of Danx Digital Limited" },
		{
			term: "Type",
			detail:
				"AI visibility tracker for answer engine optimization (AEO), generative engine optimization (GEO) and AI SEO",
		},
		{ term: "Founders", detail: "Adam Danyal and Julia Danyal" },
		{
			term: "Registered company",
			detail: "Danx Digital Limited, registered in the United Kingdom, company number 13275434",
		},
		{ term: "Registered address", detail: "86-90 Paul Street, London EC2A 4NE, United Kingdom" },
		{
			term: "Trade marks",
			detail: (
				<>
					CiteRank (
					<ExternalLink href="https://trademarks.ipo.gov.uk/ipo-tmcase/page/Results/1/UK00004430998">
						UK00004430998
					</ExternalLink>
					) and CiteRank.com (
					<ExternalLink href="https://trademarks.ipo.gov.uk/ipo-tmcase/page/Results/1/UK00004399266">
						UK00004399266
					</ExternalLink>
					), registered UK trade marks of Danx Digital Limited
				</>
			),
		},
		{ term: "Website", detail: <ExternalLink href="https://citerank.com">citerank.com</ExternalLink> },
		{
			term: "Core offering",
			detail:
				"Tracking how AI answer engines mention, cite and describe brands, with citation analysis and competitor share of voice",
		},
		{
			term: "Pricing",
			detail: `${ENTRY_PLAN.name} ${usd(ENTRY_PLAN.monthlyUsd)}/mo and ${TOP_PLAN.name} ${usd(TOP_PLAN.monthlyUsd)}/mo, with unlimited seats and a ${TRIAL.days}-day free trial that needs a card. Custom plans from ${usd(CUSTOM_PLAN.fromMonthlyUsd)}/mo.`,
		},
		{
			term: "Contract terms",
			detail: `Month to month, cancel any time; optional yearly billing that costs ${YEARLY_PERCENT_OFF}% less`,
		},
		{
			term: "Services",
			detail:
				"AI visibility tracking, citation analysis, competitor benchmarking, ranked next steps, REST API and MCP server",
		},
		{ term: "Contact email", detail: <ExternalLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</ExternalLink> },
		{
			term: "Platforms tracked",
			detail: ENGINE_NAMES.join(", "),
		},
		{ term: "Competitors", detail: "Profound, Peec AI, Otterly.AI, Scrunch, Semrush AI Toolkit" },
		{
			term: "Social",
			detail: (
				<SocialIcons className="gap-x-5 gap-y-3" linkClassName="text-zinc-600 hover:text-ink" iconClassName="size-5" />
			),
		},
	];

	return (
		<PageShell>
			<section className={`${PANEL} pt-12 pb-12 sm:pt-16 lg:pt-24 lg:pb-16`}>
				<Page>
					<div className="text-center max-sm:flex max-sm:min-h-[calc(100svh-7rem)] max-sm:flex-col max-sm:justify-center">
						<PillLabel className="mx-auto">About CiteRank.com</PillLabel>
						<h1 className={`${TITLE_L} mx-auto mt-5 max-w-[18ch] text-ink`}>We track what AI says about your brand</h1>
						<p data-speakable className={`${LEAD} mx-auto mt-6 max-w-[46rem] text-zinc-600`}>
							CiteRank.com is an AI visibility tracker. We track how ChatGPT, Gemini and Google’s AI describe brands,
							which competitors they name and which sources they cite.
						</p>
						<div className="mt-9">
							<HeroActions
								centered
								from="marketing-about"
								quiet={{ href: `mailto:${CONTACT_EMAIL}`, label: "Talk to us" }}
							/>
						</div>
						<p className={`${SMALL} mx-auto mt-3 max-w-[56ch] text-balance text-zinc-600`}>
							Cite is what an AI does when it names a source. Rank is where you stand against competitors in those
							answers. Hence the name.
						</p>
					</div>
					<AppShot screen="overview" className="mx-auto mt-12 max-w-[60rem] lg:mt-16" />
				</Page>
			</section>

			<PlatformUsersStrip />

			<section className={`${PANEL_TINT} ${PANEL_PAD_WIDE}`}>
				<Page>
					<PillLabel>Our mission</PillLabel>
					<h2 className={`${QUESTION} mt-5 max-w-[26ch] text-ink`}>
						People ask AI which brand to choose. You should see the answer, and be able to change it.
					</h2>
					<ul className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3">
						{MISSION.map((item) => (
							<li key={item.title} className={`${CARD_LIFT} min-w-0 p-6`}>
								<IconTile>
									<item.icon strokeWidth={1.8} />
								</IconTile>
								<h3 className={`${SUBHEAD} mt-4 text-ink`}>{item.title}</h3>
								<p className="mt-2 text-[0.9375rem] leading-[1.55] text-zinc-600">{item.text}</p>
							</li>
						))}
					</ul>
				</Page>
			</section>

			<section className={`${PANEL} ${PANEL_PAD_WIDE}`}>
				<Page>
					<div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
						<div>
							<PillLabel>The platform</PillLabel>
							<h2 className={`${QUESTION} mt-5 max-w-[24ch] text-ink`}>
								One workspace from AI answer to finished work
							</h2>
						</div>
						<Link to="/platform" className={`${ACTION_WHITE} w-fit shrink-0`}>
							Explore all features
						</Link>
					</div>
					<ul className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{PLATFORM.map((item) => (
							<li key={item.title} className={`${CARD_LIFT} min-w-0 p-6`}>
								<span
									aria-hidden="true"
									className="grid h-7 min-w-7 w-fit place-items-center rounded-md bg-ink px-1.5 font-mono text-[0.75rem] leading-none text-paper"
								>
									{item.mark}
								</span>
								<h3 className={`${SUBHEAD} mt-4 text-ink`}>{item.title}</h3>
								<p className="mt-2 text-[0.9375rem] leading-[1.55] text-zinc-600">{item.text}</p>
							</li>
						))}
					</ul>
				</Page>
			</section>

			<section className={`${PANEL} border-t border-zinc-200 ${PANEL_PAD_WIDE}`}>
				<Page className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-16">
					<div className="lg:sticky lg:top-28 lg:self-start">
						<PillLabel>The founders</PillLabel>
						<h2 className={`${QUESTION} mt-5 max-w-[16ch] text-ink`}>Why we built CiteRank.com</h2>
						<ul className="mt-8 grid max-w-[34rem] grid-cols-2 gap-4 sm:gap-8 lg:mt-10">
							{FOUNDERS.map((founder) => (
								<Founder key={founder.name} founder={founder} />
							))}
						</ul>
					</div>
					<div>
						{STORY.map((paragraph, index) => (
							<p
								key={paragraph.slice(0, 24)}
								className={index === 0 ? `${LEAD} max-w-[56ch] text-ink` : `${BODY} mt-6 max-w-[65ch] text-zinc-700`}
							>
								{paragraph}
							</p>
						))}
						<div className="mt-10 flex flex-col gap-x-6 gap-y-4 sm:flex-row sm:items-center">
							<a href={`mailto:${CONTACT_EMAIL}`} className={ACTION_QUIET}>
								Email {CONTACT_EMAIL}
							</a>
							<Link to="/platform" className={`${LINK} ${BODY} w-fit font-medium text-ink`}>
								See every feature
							</Link>
						</div>
					</div>
				</Page>
			</section>

			<section className={`${PANEL} ${PANEL_PAD}`}>
				<Page className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
					<div className="flex min-w-0 flex-col rounded-[1.25rem] bg-paper-2 p-7 ring-1 ring-zinc-200 sm:p-10">
						<PillLabel>Data you can check</PillLabel>
						<h2 className={`${SUBHEAD} mt-5 text-[1.75rem] leading-[1.2] text-ink`}>Every number shows its working</h2>
						<p className={`${BODY} mt-3 max-w-[48ch] text-zinc-700`}>
							Each score opens the answers it was counted from and the formula behind it. How we collect answers is
							written down in full.
						</p>
						<div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
							<Link to="/ai-visibility-methodology" className={ACTION_WHITE}>
								How we collect AI answers
							</Link>
							<Link to="/docs" className={ACTION_WHITE}>
								Read the docs
							</Link>
						</div>
					</div>
					<div className={`${CARD_LIFT} flex min-w-0 flex-col p-7 sm:p-10`}>
						<PillLabel>Contact</PillLabel>
						<h2 className={`${SUBHEAD} mt-5 text-[1.75rem] leading-[1.2] text-ink`}>Talk to the people who built it</h2>
						<p className={`${BODY} mt-3 max-w-[48ch] text-zinc-700`}>
							Questions about a plan, a custom set-up or your data go straight to the founders’ team.
						</p>
						<div className="mt-auto pt-8">
							<a href={`mailto:${CONTACT_EMAIL}`} className={`${ACTION} w-fit`}>
								Email {CONTACT_EMAIL}
							</a>
						</div>
					</div>
				</Page>
			</section>

			<section className={`${PANEL} ${PANEL_PAD}`}>
				<Page>
					<h2 className={`${SUBHEAD} text-ink`}>Company facts</h2>
					<dl
						className={`${CARD_LIFT} mt-5 grid grid-cols-[minmax(0,1fr)] gap-px overflow-hidden bg-zinc-200 sm:grid-cols-2 lg:grid-cols-4`}
					>
						{SUMMARY.map((item) => (
							<div key={item.term} className="bg-white px-5 py-4">
								<dt className="text-[0.8125rem] leading-5 text-zinc-600">{item.term}</dt>
								<dd className="mt-1 text-[1rem] leading-[1.4] font-medium text-ink">{item.detail}</dd>
							</div>
						))}
					</dl>
					<dl className={`${CARD_LIFT} mt-4 px-6 sm:px-8`}>
						{keyFacts.map((fact) => (
							<div
								key={fact.term}
								className="grid gap-1 border-t border-zinc-200 py-4 first:border-t-0 lg:grid-cols-12 lg:gap-8 lg:py-5"
							>
								<dt className={`${BODY} font-medium text-ink lg:col-span-4`}>{fact.term}</dt>
								<dd className={`${BODY} max-w-[72ch] text-zinc-600 lg:col-span-8`}>{fact.detail}</dd>
							</div>
						))}
					</dl>
					<p className={`${SMALL} mt-4 flex flex-wrap gap-x-2 gap-y-1 text-zinc-600`}>
						{LEGAL.map((item, index) => (
							<span key={item.href} className="inline-flex items-center gap-2">
								{index > 0 ? <span aria-hidden="true">·</span> : null}
								<a href={item.href} className={LINK}>
									{item.label}
								</a>
							</span>
						))}
					</p>
				</Page>
			</section>

			<section id="questions" className={`${PANEL} border-t border-zinc-200 ${PANEL_PAD_WIDE}`}>
				<Page>
					<DotLabel>FAQ</DotLabel>
					<h2 className={`${QUESTION} mt-4 text-ink`}>Questions about the company</h2>
					<FaqRows items={ABOUT_FAQS} className="mt-6 max-w-[53.75rem] lg:mt-8" />
				</Page>
			</section>

			<ClosingBand from="marketing-about" />
		</PageShell>
	);
}
