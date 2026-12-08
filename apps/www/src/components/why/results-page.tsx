import {
	Bot,
	CalendarClock,
	Eye,
	FileSpreadsheet,
	FileText,
	Link2,
	Mail,
	MessageSquare,
	MousePointerClick,
	Palette,
	PieChart,
	Smile,
	Target,
	Timer,
	Trophy,
	UserPlus,
	Users,
	Wallet,
} from "lucide-react";
import { AppShot } from "@/components/app-shot";
import { SUBHEAD } from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { BOX, BOX_META, BOX_PAD, BOX_TITLE, CAPS, Sample } from "@/components/features/figures";
import { CheckList, ClosingBand, PlatformUsersStrip, TextLink } from "@/components/site-page-kit";
import { CUSTOM_PLAN, FIRST_MONTH_OFFER, TOP_PLAN, TRIAL } from "@/data/product";
import type { FaqItem } from "@/lib/faqs";
import {
	CARD_TEXT,
	CLOSING_FROM,
	Head,
	Hero,
	type IconCard,
	IconCards,
	MorePages,
	OfferPanel,
	Questions,
	Section,
	Split,
} from "./parts";

const GROWTH = TOP_PLAN.name;
const BRAND = "Brewline Coffee";

const TRAFFIC: IconCard[] = [
	{
		icon: MousePointerClick,
		title: "AI visits",
		text: "Visits that come to your site from ChatGPT, Gemini, Perplexity and other AI tools.",
	},
	{
		icon: PieChart,
		title: "AI share of traffic",
		text: "How much of all your traffic comes from AI tools, and how that share moves.",
	},
	{ icon: Timer, title: "Engaged visits", text: "AI visitors who stay on your pages and do something there." },
	{
		icon: Target,
		title: "Key events",
		text: "Sign-ups, demo requests or any other key event in Google Analytics after an AI visit.",
	},
	{
		icon: Trophy,
		title: "Top converting pages",
		text: "Your pages ranked by the key events or the revenue their AI visits bring.",
	},
	{
		icon: Bot,
		title: "AI bots",
		text: `Which AI bots read your pages, from your Cloudflare, Vercel, Fastly or server logs. On ${GROWTH} and up.`,
	},
];

const KPIS: IconCard[] = [
	{ icon: Eye, title: "AI visibility", text: "Your visibility score out of 100 across the prompts you track." },
	{ icon: Link2, title: "Citations", text: "How often AI answers link to your pages as a source." },
	{ icon: MessageSquare, title: "Mentions", text: "How often AI answers name your brand." },
	{ icon: Users, title: "Share of voice", text: "Your part of all brand mentions, beside your rivals." },
	{ icon: MousePointerClick, title: "AI referral traffic", text: "Visits that reach your site from AI tools." },
	{
		icon: Target,
		title: "AI conversions",
		text: "Key events in visits that came from AI tools, from Google Analytics.",
	},
	{ icon: Wallet, title: "AI revenue", text: "Purchase revenue from those visits, from Google Analytics." },
	{ icon: Smile, title: "Positive sentiment", text: "How often the words around your name are positive." },
];

const MEASURE = [
	{ title: "Starting point", text: "The 14 days before a change went live are the line it is measured from." },
	{ title: "Control prompts", text: "Similar prompts your work did not touch show what would have happened anyway." },
	{ title: "Checkpoints", text: "Results are read at 7, 14, 30 and 90 days, and day 90 says if the result held." },
	{
		title: "Real changes only",
		text: "A change counts when it moves at least 3 points more than the control. Download it all as a CSV file.",
	},
];

const REPORTS: IconCard[] = [
	{
		icon: FileText,
		title: "Reports and PDFs",
		text: "A dated snapshot of your AI visibility that never changes, ready to send as a PDF.",
	},
	{
		icon: Palette,
		title: "White label",
		text: `Your logo, colour, name and footer on every report. On ${GROWTH} and ${CUSTOM_PLAN.name}.`,
	},
	{
		icon: Mail,
		title: "Daily Pulse",
		text: "A short summary after each day's tracking, by email, in Slack or to a webhook.",
	},
	{
		icon: CalendarClock,
		title: "Scheduled reports",
		text: "Let the Weekly Report agent or a scheduled chat write the report and email it.",
	},
	{
		icon: UserPlus,
		title: "Pulse for clients",
		text: "Add up to 50 email addresses outside your team, such as a client's.",
	},
	{
		icon: FileSpreadsheet,
		title: "Before and after as CSV",
		text: "The numbers behind “What CiteRank.com did for you”, ready for your own sheets.",
	},
];

const DEALS = [
	{ name: "Larkspur Offices", amount: "$16,800", tool: "ChatGPT" },
	{ name: "Fernhill Hotels", amount: "$12,400", tool: "Gemini" },
	{ name: "Copperleaf Cafés", amount: "$9,200", tool: "Perplexity" },
];

const ROW = "grid grid-cols-[minmax(0,1fr)_4.5rem_5.5rem] gap-3";

/** A sample of the HubSpot deals that began with an AI visit. */
function Pipeline() {
	return (
		<Sample
			says={`A sample for ${BRAND}: $48,600 of open pipeline from AI visits in 90 days, led by a $16,800 deal first sent by ChatGPT.`}
		>
			<div className={`${BOX} ${BOX_PAD}`}>
				<p className={BOX_TITLE}>AI-sourced pipeline · HubSpot</p>
				<p className="mt-4 text-[2rem] leading-none font-semibold text-ink tabular-nums">$48,600</p>
				<p className={`${BOX_META} mt-1.5`}>Open pipeline from AI visits, last 90 days</p>
				<p className={`${CAPS} ${ROW} mt-5`}>
					<span>AI-influenced deal</span>
					<span className="text-right">Amount</span>
					<span className="text-right">First AI visit</span>
				</p>
				<ul className="mt-1">
					{DEALS.map((deal) => (
						<li
							key={deal.name}
							className={`${ROW} border-t border-zinc-200 py-2.5 text-[0.8125rem] leading-5 first:border-t-0`}
						>
							<span className="truncate font-semibold text-ink">{deal.name}</span>
							<span className="text-right text-zinc-700 tabular-nums">{deal.amount}</span>
							<span className="text-right text-zinc-700">{deal.tool}</span>
						</li>
					))}
				</ul>
			</div>
		</Sample>
	);
}

/* Visibility by day, from 14 days before the change went live to 30 days after. */
const DAYS = [-14, -7, 0, 7, 14, 21, 30];
const WORKED = [31.0, 31.4, 30.9, 33.6, 36.1, 37.5, 38.6];
const CONTROL = [30.8, 31.0, 31.1, 31.3, 31.5, 31.4, 31.9];
const LOW = 28;
const HIGH = 40;
const TOP = 20;
const BOTTOM = 190;
const LEFT = 36;
const LIVE_X = 161;
const RIGHT = 430;

const TICKS = [
	{ day: -14, label: "Day −14", anchor: "start" },
	{ day: 7, label: "Day 7", anchor: "middle" },
	{ day: 14, label: "Day 14", anchor: "middle" },
	{ day: 30, label: "Day 30", anchor: "end" },
] as const;

const x = (day: number) => (day <= 0 ? LIVE_X + (day * (LIVE_X - LEFT)) / 14 : LIVE_X + (day * (RIGHT - LIVE_X)) / 30);
const y = (value: number) => BOTTOM - ((value - LOW) / (HIGH - LOW)) * (BOTTOM - TOP);
const line = (values: number[]) => values.map((value, index) => `${x(DAYS[index] ?? 0)},${y(value)}`).join(" ");

/** A sample of worked prompts pulling away from control prompts after a change went live. */
function LiftChart() {
	const last = WORKED.length - 1;
	return (
		<Sample
			says={`A sample for ${BRAND}: the prompts worked on rise from 30.9 to 38.6 in 30 days after the change went live, while control prompts stay near 31, a lift of 6.9 points.`}
		>
			<div className={`${BOX} ${BOX_PAD}`}>
				<p className={BOX_TITLE}>Visibility score, worked and control prompts</p>
				<svg aria-hidden="true" viewBox="0 0 440 225" className="mt-3 block h-auto w-full">
					<rect x={LEFT} y={TOP} width={LIVE_X - LEFT} height={BOTTOM - TOP} className="fill-paper-2" />
					{[30, 34, 38].map((value) => (
						<g key={value}>
							<line x1={LEFT} x2={RIGHT} y1={y(value)} y2={y(value)} className="stroke-zinc-200" />
							<text x={LEFT - 6} y={y(value) + 4} textAnchor="end" className="fill-zinc-500 text-[11px]">
								{value}
							</text>
						</g>
					))}
					<line
						x1={LIVE_X}
						x2={LIVE_X}
						y1={TOP}
						y2={BOTTOM}
						strokeDasharray="3 4"
						className="stroke-zinc-500"
						strokeWidth={1.2}
					/>
					<text x={(LEFT + LIVE_X) / 2} y={TOP + 16} textAnchor="middle" className="fill-zinc-600 text-[11px]">
						Starting point
					</text>
					<text x={LIVE_X + 6} y={TOP + 16} className="fill-ink text-[11px] font-semibold">
						Change goes live
					</text>
					<polyline
						points={line(CONTROL)}
						fill="none"
						strokeWidth={2.5}
						strokeDasharray="6 5"
						strokeLinecap="round"
						className="stroke-zinc-400"
					/>
					<polyline
						points={line(WORKED)}
						fill="none"
						strokeWidth={3}
						strokeLinecap="round"
						strokeLinejoin="round"
						className="stroke-rust"
					/>
					{[3, 4, last].map((index) => (
						<circle
							key={index}
							cx={x(DAYS[index] ?? 0)}
							cy={y(WORKED[index] ?? 0)}
							r={5}
							strokeWidth={2}
							className="fill-rust stroke-white"
						/>
					))}
					<text
						x={RIGHT - 8}
						y={y(WORKED[last] ?? 0) - 10}
						textAnchor="end"
						className="fill-ink text-[11px] font-semibold"
					>
						{WORKED[last]}
					</text>
					<text x={RIGHT - 8} y={y(CONTROL[last] ?? 0) + 18} textAnchor="end" className="fill-zinc-600 text-[11px]">
						{CONTROL[last]}
					</text>
					{TICKS.map((tick) => (
						<text key={tick.day} x={x(tick.day)} y={212} textAnchor={tick.anchor} className="fill-zinc-500 text-[11px]">
							{tick.label}
						</text>
					))}
				</svg>
				<p className={`${BOX_META} mt-2 flex flex-wrap gap-x-5 gap-y-1`}>
					<span className="inline-flex items-center gap-2">
						<span className="h-[3px] w-5 rounded-full bg-rust" />
						Prompts you worked on
					</span>
					<span className="inline-flex items-center gap-2">
						<span className="h-0 w-5 border-t-2 border-dashed border-zinc-400" />
						Control prompts
					</span>
				</p>
				<p className="mt-3 text-[0.875rem] leading-5 text-zinc-700">
					<strong className="font-semibold text-ink">+6.9 points</strong> more than control at day 30 · Improved
				</p>
			</div>
		</Sample>
	);
}

export function ResultsView({ title, lede, faqs }: { title: string; lede: string; faqs: FaqItem[] }) {
	return (
		<PageShell>
			<Hero
				label="Proven results"
				title={title}
				lede={lede}
				facts={[
					{ figure: "Google Analytics and HubSpot", text: "connected" },
					{ figure: String(KPIS.length), text: "KPIs with goals" },
					{ figure: "Control prompts", text: "in every before and after check" },
					{ figure: "White label", text: `reports on ${GROWTH}` },
				]}
			>
				<AppShot screen="traffic" />
			</Hero>

			<Section>
				<Head label="AI traffic" title="How do you measure traffic from AI search?">
					Add the tracking snippet or connect Google Analytics. AI Traffic then shows the visits that come from AI tools
					and what those visitors do on your site.
				</Head>
				<IconCards items={TRAFFIC} />
				<TextLink href="/features/ai-traffic-analytics" className="mt-7">
					Explore AI traffic analytics
				</TextLink>
			</Section>

			<Section>
				<Split
					className=""
					words={
						<>
							<Head label="Revenue and pipeline" title="Can you connect AI visibility to revenue?">
								Yes. Revenue comes from Google Analytics or your shop's orders, deals come from HubSpot, and online
								shops see AI revenue beside their place on the AI shopping shelf.
							</Head>
							<CheckList
								className="mt-7"
								items={[
									{
										lead: "Google Analytics:",
										text: "purchase revenue from visits that began in an AI answer.",
									},
									{
										lead: "HubSpot:",
										text: `the contacts, deals and won revenue that came from AI answers. On ${GROWTH} and up.`,
									},
									{
										lead: "Shopping:",
										text: "your share of the product shelf in AI answers, and the AI revenue beside it.",
									},
								]}
							/>
						</>
					}
					picture={<Pipeline />}
				/>
			</Section>

			<Section>
				<Head label="KPIs" title="Which KPIs can you set goals for?">
					{`${KPIS.length}, in the Action Center. Give each one a goal, and its status shows what is on track and what needs work.`}
				</Head>
				<IconCards items={KPIS} columns={4} />
				<TextLink href="/features/ai-search-actions-kpis-action-center" className="mt-7">
					Explore the Action Center
				</TextLink>
			</Section>

			<Section>
				<Head label="What CiteRank.com did for you" title="How do you know your work moved the numbers?">
					The “What CiteRank.com did for you” report tells you. It sets the prompts you worked on beside control prompts
					you left alone, and counts only changes big enough to matter.
				</Head>
				<Split
					words={
						<ol className="grid gap-6">
							{MEASURE.map((step, index) => (
								<li key={step.title} className="flex gap-4">
									<span
										aria-hidden="true"
										className="grid size-7 shrink-0 place-items-center rounded-full bg-ink font-mono text-[0.8125rem] leading-none text-paper"
									>
										{index + 1}
									</span>
									<div className="min-w-0">
										<h3 className={`${SUBHEAD} text-ink`}>{step.title}</h3>
										<p className={`${CARD_TEXT} mt-1.5`}>{step.text}</p>
									</div>
								</li>
							))}
						</ol>
					}
					picture={<LiftChart />}
				/>
			</Section>

			<Section>
				<Head label="Reports" title="How do you share results with clients and leaders?">
					With reports made for people who never open a dashboard. Pick the kind that suits the reader.
				</Head>
				<IconCards items={REPORTS} />
				<OfferPanel
					title="Start measuring what AI search brings in"
					text={`Connect Google Analytics on day one. ${TRIAL.days}-day free trial, or ${FIRST_MONTH_OFFER.percentOff}% off your first month with Buy now.`}
					quiet={{ href: "/features/ai-traffic-analytics", label: "See AI traffic analytics" }}
				/>
			</Section>

			<MorePages current="/ai-visibility-results" />
			<Questions title="Questions about measuring results" items={faqs} />
			<PlatformUsersStrip />
			<ClosingBand from={CLOSING_FROM} />
		</PageShell>
	);
}
