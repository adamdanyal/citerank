import { Link } from "@tanstack/react-router";
import type { ReferralSource } from "@workspace/config/referrals";
import { cloudSignupUrl } from "@workspace/config/referrals";
import type { ReactNode } from "react";
import { appIconId } from "@/components/citerank/v2/app-logo";
import { Faq } from "@/components/citerank/v2/faq";
import {
	ACTION,
	ACTION_QUIET,
	BAND_PAD,
	BODY,
	CARD,
	CARD_LIFT,
	DISPLAY_S,
	HEADING,
	LEAD,
	LINK,
	LIST_CARD,
	LinkCards,
	PANEL,
	PANEL_PAD,
	PANEL_PAD_TIGHT,
	PANEL_TINT,
	Page,
	PanelHead,
	RuledRow,
	SMALL,
	SoonTag,
	StepCards,
	StepRows,
	SUBHEAD,
	Tick,
} from "@/components/citerank/v2/kit";
import { PageHead, PageShell } from "@/components/citerank/v2/shell";
import { FeatureGraphic, FeatureScreen } from "@/components/features";
import { EngineIcon } from "@/components/home/engines";
import type { FeatureGraphicKey, FeatureItem, FeatureSection } from "@/data/features";
import {
	type AiTool,
	addOnsOnSale,
	allTools,
	ENTRY_PLAN,
	PRODUCT_PLANS,
	planTools,
	SLOTS_PER_PACK,
	TOP_PLAN,
	usd,
} from "@/data/product";
import type { FaqItem } from "@/lib/faqs";
import { trackEvent } from "@/lib/posthog";
import { NOTIFY_BUTTON, TRIAL_BUTTON, TRIAL_NOTE } from "@/lib/sign-up";

/** A page as the loader hands it over: its links to other features already carry their names. */
export type ShownSection =
	| Exclude<FeatureSection, { kind: "links" | "tools" }>
	| { kind: "links"; title: string; intro?: string; items: { href: string; title: string; body: string }[] }
	| { kind: "tools"; title: string; intro?: string; hrefs: Record<string, string> };

export interface ShownPage {
	title: string;
	lede: string;
	graphic: FeatureGraphicKey;
	/** The AI tool a tracker page is about. */
	tool?: { id: string; label: string };
	/** What that tool cannot run yet, by name. */
	soon?: string;
	sections: ShownSection[];
	faqs: FaqItem[];
}

const HERO: ReferralSource = "marketing-features-hero";
const CLOSING: ReferralSource = "marketing-features-closing";

const CARD_COLUMNS: Record<number, string> = {
	2: "sm:grid-cols-2",
	3: "sm:grid-cols-2 lg:grid-cols-3",
	4: "sm:grid-cols-2 lg:grid-cols-4",
};
const TABLE_COLUMNS: Record<number, string> = {
	2: "lg:grid-cols-2",
	3: "lg:grid-cols-3",
	4: "lg:grid-cols-4",
	5: "lg:grid-cols-5",
};

function TrialButtons({ from }: { from: ReferralSource }) {
	return (
		<div className="flex flex-col gap-3 sm:flex-row">
			<a href={cloudSignupUrl(from)} onClick={() => trackEvent("signup_click", { from })} className={ACTION}>
				{TRIAL_BUTTON}
			</a>
			<Link to="/pricing" className={ACTION_QUIET}>
				See pricing
			</Link>
		</div>
	);
}

const NOTIFY_NOTE = "Not available today. The button opens an email to our team.";

/* For a tool that is not running yet. The email's subject names it, so the team knows what to write back about. */
function NotifyButtons({ awaited }: { awaited: string }) {
	const subject = encodeURIComponent(`Tell me when ${awaited} tracking is ready`);
	return (
		<div className="flex flex-col gap-3 sm:flex-row">
			<a href={`mailto:team@citerank.com?subject=${subject}`} className={ACTION}>
				{NOTIFY_BUTTON}
			</a>
			<Link to="/pricing" className={ACTION_QUIET}>
				See pricing
			</Link>
		</div>
	);
}

/* A section's head: on a wide screen the heading stands on the left and its one line on the right, level with the heading's foot. */
function Head({ title, intro }: { title: string; intro?: string }) {
	return (
		<div className="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-5 lg:grid-cols-2 lg:items-end">
			<h2 className={`${HEADING} max-w-[22ch] text-ink`}>{title}</h2>
			{intro ? <p className="max-w-[52ch] text-lead text-zinc-600 lg:pb-1">{intro}</p> : null}
		</div>
	);
}

function Cards({ items, columns }: { items: FeatureItem[]; columns: number }) {
	return (
		<ul className={`mt-10 grid grid-cols-[minmax(0,1fr)] gap-5 lg:mt-16 lg:gap-8 ${CARD_COLUMNS[columns] ?? ""}`}>
			{items.map((item) => (
				<li key={item.name} className={`${CARD} min-w-0`}>
					<h3 className={`${SUBHEAD} text-ink`}>{item.name}</h3>
					<p className={`${BODY} mt-3 text-zinc-600`}>{item.text}</p>
				</li>
			))}
		</ul>
	);
}

/*
 * A table that never scrolls sideways: wide, its columns stand in a grid under
 * one header row; narrow, each row is a block and every value carries its
 * column's name.
 */
function Table({ columns, rows }: { columns: string[]; rows: string[][] }) {
	const grid = `lg:grid ${TABLE_COLUMNS[columns.length] ?? "lg:grid-cols-3"} lg:gap-x-8`;
	return (
		<div className={`${CARD_LIFT} mt-10 px-6 sm:px-8 lg:mt-16`}>
			<div aria-hidden="true" className={`hidden py-4 ${SMALL} font-medium text-zinc-600 ${grid}`}>
				{columns.map((column) => (
					<span key={column}>{column}</span>
				))}
			</div>
			<ul>
				{rows.map((row) => (
					<li key={row[0]} className={`border-t border-zinc-200 py-6 first:border-t-0 lg:first:border-t ${grid}`}>
						<h3 className={`${SUBHEAD} text-ink`}>{row[0]}</h3>
						{row.slice(1).map((cell, index) => (
							<p key={columns[index + 1]} className={`${BODY} mt-3 text-zinc-600 lg:mt-0`}>
								<span className={`${SMALL} block font-medium text-zinc-700 lg:sr-only`}>{columns[index + 1]}</span>
								{cell}
							</p>
						))}
					</li>
				))}
			</ul>
		</div>
	);
}

function ToolMark({ tool }: { tool: AiTool }) {
	return (
		<span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-paper-2 text-[13px] font-semibold text-zinc-600 ring-1 ring-zinc-200">
			{tool.icon ? <EngineIcon iconId={appIconId(tool.icon)} className="size-[18px]" /> : tool.label.charAt(0)}
		</span>
	);
}

const TIER_NOTE: Record<AiTool["tier"], string> = {
	starter: `In ${ENTRY_PLAN.name} and ${TOP_PLAN.name}`,
	growth: `In ${TOP_PLAN.name}`,
	extra: `Add-on for ${TOP_PLAN.name}`,
};

/* Every AI tool the site lists, each a link to its own tracker page. One that is not running yet says so in place of its plan. */
function ToolGrid({ hrefs }: { hrefs: Record<string, string> }) {
	return (
		<ul className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
			{allTools()
				.filter((tool) => hrefs[tool.id])
				.map((tool) => (
					<li key={tool.id} className="flex min-w-0">
						<a
							href={hrefs[tool.id]}
							className={`${CARD_LIFT} group flex w-full items-center gap-3 p-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust`}
						>
							<ToolMark tool={tool} />
							<span className="min-w-0">
								<span className="block font-medium text-ink transition-colors duration-200 group-hover:text-rust">
									{tool.label}
								</span>
								<span className={`${SMALL} block text-zinc-600`}>{tool.soon ? <SoonTag /> : TIER_NOTE[tool.tier]}</span>
							</span>
						</a>
					</li>
				))}
		</ul>
	);
}

/* What one AI tool costs: the plans that include it, or the price of its add-on. */
function ToolPlans({ toolId, label }: { toolId: string; label: string }) {
	const addOn = addOnsOnSale("slots").find((entry) => entry.toolId === toolId);
	const rows = PRODUCT_PLANS.map((plan) => {
		const included = planTools(plan).some((tool) => tool.id === toolId);
		const access = included
			? "Included"
			: addOn?.monthlyUsd && plan.addOns
				? `Add-on: ${usd(addOn.monthlyUsd)} a month for ${SLOTS_PER_PACK} tracked questions`
				: "Not available";
		return [
			plan.name,
			`${usd(plan.monthlyUsd)} a month`,
			access,
			`${plan.prompts} questions, asked once a day`,
			plan.brands === 1 ? "1 brand" : `${plan.brands} brands`,
		];
	});
	return <Table columns={["Plan", "Price", label, "Tracking", "Brands"]} rows={rows} />;
}

type Tool = { id: string; label: string };
type Of<K extends ShownSection["kind"]> = Extract<ShownSection, { kind: K }>;

function Panel({ tint = false, children }: { tint?: boolean; children: ReactNode }) {
	return (
		<section className={tint ? `${PANEL_TINT} ${BAND_PAD}` : `${PANEL} ${PANEL_PAD}`}>
			<Page>{children}</Page>
		</section>
	);
}

function Note({ text, className }: { text?: string; className: string }) {
	return text ? <p className={`${SMALL} ${className} text-zinc-600`}>{text}</p> : null;
}

function Points({ points }: { points?: string[] }) {
	if (!points?.length) return null;
	return (
		<ul className="mt-6 space-y-3">
			{points.map((point) => (
				<li key={point} className={`${BODY} flex items-start gap-3 text-zinc-700`}>
					<Tick tone="quiet" className="mt-0.5 size-6 shrink-0" />
					<span className="min-w-0">{point}</span>
				</li>
			))}
		</ul>
	);
}

function StepsSection({ section }: { section: Of<"steps"> }) {
	const steps = section.items.map((item) => ({ title: item.name, body: item.text }));
	return (
		<Panel>
			<Head title={section.title} intro={section.intro} />
			{steps.length > 4 ? (
				<StepRows steps={steps} className="mt-10 lg:mt-16" />
			) : (
				<StepCards steps={steps} className={`mt-10 lg:mt-16 ${CARD_COLUMNS[steps.length] ?? ""}`} />
			)}
		</Panel>
	);
}

function SplitSection({ section, tool }: { section: Of<"split">; tool?: Tool }) {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-x-16">
				<div className="min-w-0">
					<PanelHead title={section.title} />
					<p className={`${BODY} mt-5 max-w-[56ch] text-zinc-600`}>{section.text}</p>
					<Points points={section.points} />
				</div>
				<FeatureGraphic graphic={section.graphic} tool={tool?.label} />
			</Page>
		</section>
	);
}

function CodeSection({ section }: { section: Of<"code"> }) {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2 lg:items-center lg:gap-x-16">
				<div className="min-w-0">
					<PanelHead title={section.title} />
					<p className={`${BODY} mt-5 max-w-[56ch] text-zinc-600`}>{section.text}</p>
					<Note text={section.note} className="mt-4 max-w-[56ch]" />
				</div>
				<pre className="min-w-0 overflow-x-auto rounded-card bg-paper-2 p-5 font-mono text-[0.875rem] leading-[1.6] text-ink ring-1 ring-zinc-200 sm:p-6">
					<code>{section.code}</code>
				</pre>
			</Page>
		</section>
	);
}

function ReadingSection({ section }: { section: Of<"reading"> }) {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page className="grid gap-10 lg:grid-cols-12 lg:gap-8">
				<div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
					<PanelHead title={section.title} />
				</div>
				<ul className={`${LIST_CARD} lg:col-span-8`}>
					{section.links.map((link) => (
						<li key={link.href} className="border-t border-zinc-200">
							<a
								href={link.href}
								className="group flex items-baseline justify-between gap-6 rounded-sm py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust"
							>
								<span className="text-[1.125rem] leading-[1.4] font-medium text-ink transition-colors duration-200 group-hover:text-rust">
									{link.title}
								</span>
								<span className={`${SMALL} shrink-0 text-zinc-600`}>{link.kind}</span>
							</a>
						</li>
					))}
				</ul>
			</Page>
		</section>
	);
}

function CtaSection({ section }: { section: Of<"cta"> }) {
	return (
		<Panel>
			<div className="rounded-[1.5rem] bg-paper-2 px-6 py-10 ring-1 ring-zinc-200 sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
				<div className="min-w-0">
					<h2 className={`${HEADING} max-w-[24ch] text-ink`}>{section.title}</h2>
					<p className={`${LEAD} mt-4 max-w-[48ch] text-zinc-600`}>{section.text}</p>
				</div>
				<div className="mt-8 shrink-0 lg:mt-0">
					<TrialButtons from={CLOSING} />
					<p className={`${SMALL} mt-4 text-zinc-600`}>{TRIAL_NOTE}</p>
				</div>
			</div>
		</Panel>
	);
}

function Section({ section, tool }: { section: ShownSection; tool?: Tool }) {
	switch (section.kind) {
		case "summary":
			return (
				<section className={`${PANEL} ${PANEL_PAD_TIGHT}`}>
					<Page>
						<p className={`${HEADING} max-w-[30ch] text-ink`}>{section.text}</p>
					</Page>
				</section>
			);
		case "metrics":
			return (
				<Panel>
					<Head title={section.title} intro={section.intro} />
					<ul className={`${LIST_CARD} mt-10 lg:mt-16`}>
						{section.items.map((item) => (
							<RuledRow key={item.name} title={item.name}>
								{item.text}
							</RuledRow>
						))}
					</ul>
				</Panel>
			);
		case "cards":
			return (
				<Panel tint={section.tint}>
					<Head title={section.title} intro={section.intro} />
					<Cards items={section.items} columns={section.columns ?? 3} />
				</Panel>
			);
		case "steps":
			return <StepsSection section={section} />;
		case "table":
			return (
				<Panel>
					<Head title={section.title} intro={section.intro} />
					<Table columns={section.columns} rows={section.rows} />
					<Note text={section.note} className="mt-5 max-w-[70ch]" />
				</Panel>
			);
		case "split":
			return <SplitSection section={section} tool={tool} />;
		case "code":
			return <CodeSection section={section} />;
		case "links":
			return (
				<Panel>
					<Head title={section.title} intro={section.intro} />
					<LinkCards
						className={`mt-10 lg:mt-16 ${CARD_COLUMNS[Math.min(section.items.length, 4)] ?? ""}`}
						items={section.items}
					/>
				</Panel>
			);
		case "plans":
			return (
				<Panel>
					<Head title={section.title} intro={section.intro} />
					<ToolPlans toolId={tool?.id ?? ""} label={tool?.label ?? ""} />
				</Panel>
			);
		case "tools":
			return (
				<Panel tint>
					<Head title={section.title} intro={section.intro} />
					<ToolGrid hrefs={section.hrefs} />
				</Panel>
			);
		case "reading":
			return <ReadingSection section={section} />;
		case "cta":
			return <CtaSection section={section} />;
	}
}

/** The last thing on the page: one head, one line and the two things a visitor can do. */
function ClosingBand({
	title,
	text,
	note,
	children,
}: {
	title: string;
	text: string;
	note: ReactNode;
	children: ReactNode;
}) {
	return (
		<section className={`relative bg-white ${BAND_PAD}`}>
			<Page>
				<div className="rounded-[1.5rem] bg-paper-2 px-6 py-12 text-center text-ink ring-1 ring-zinc-200 sm:px-10 sm:py-16 lg:py-20">
					<h2
						className={`${DISPLAY_S} mx-auto max-w-[20ch] text-ink max-sm:text-[length:min(2.25rem,calc((100vw_-_5rem)_/_8.6))]`}
					>
						{title}
					</h2>
					<p className={`${LEAD} mx-auto mt-5 max-w-[44ch] text-zinc-600`}>{text}</p>
					<div className="mt-8 flex justify-center">{children}</div>
					<p className={`${SMALL} mt-4 text-balance text-zinc-600`}>{note}</p>
				</div>
			</Page>
		</section>
	);
}

export function FeatureClosing() {
	return (
		<ClosingBand
			title="See what AI says about your brand"
			text="Set up your brand in a few minutes and read your first answers the same day."
			note={
				<>
					{TRIAL_NOTE} <span className="inline-block">Cancel any time.</span>
				</>
			}
		>
			<TrialButtons from={CLOSING} />
		</ClosingBand>
	);
}

function SoonClosing({ awaited }: { awaited: string }) {
	return (
		<ClosingBand
			title="We will tell you when it is ready"
			text={`Send us one email, and we write back when ${awaited} tracking works.`}
			note={NOTIFY_NOTE}
		>
			<NotifyButtons awaited={awaited} />
		</ClosingBand>
	);
}

/** A whole feature page: the offer, the screen, the page's own sections in their order, the questions, the close. */
export function FeaturePageView({
	page,
	back,
	hero,
}: {
	page: ShownPage;
	back?: { href: string; label: string };
	/** What stands under the head in place of the page's screen. */
	hero?: ReactNode;
}) {
	/* A tool that is not running yet has no screen to show and no trial to start: its page offers to say when it is ready. */
	const awaited = page.soon;
	const actions = (
		<>
			{awaited ? <NotifyButtons awaited={awaited} /> : <TrialButtons from={HERO} />}
			<p className={`${SMALL} mt-4 flex flex-wrap gap-x-6 gap-y-2 text-zinc-600`}>
				<span>{awaited ? NOTIFY_NOTE : TRIAL_NOTE}</span>
				{back ? (
					<a href={back.href} className={`${LINK} text-zinc-700`}>
						{back.label}
					</a>
				) : null}
			</p>
		</>
	);
	/* A page with its own picture keeps the head above it; the others set the screen beside the head. */
	const beside = !hero && !awaited;
	return (
		<PageShell>
			{beside ? (
				<section className={`${PANEL} pt-12 pb-9 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-18`}>
					<Page className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
						{/* On a phone the words take the whole first screen, so they paint first and the picture loads under them. */}
						<div className="min-w-0 max-sm:flex max-sm:min-h-[calc(100svh-6.5625rem)] max-sm:flex-col max-sm:justify-center lg:col-span-5">
							<h1 className={`${DISPLAY_S} max-w-[18ch] text-ink`}>{page.title}</h1>
							<p data-speakable className={`${LEAD} mt-6 max-w-[56ch] text-zinc-600`}>
								{page.lede}
							</p>
							<div className="mt-9">{actions}</div>
						</div>
						<div className="min-w-0 lg:col-span-7">
							<FeatureScreen graphic={page.graphic} tool={page.tool?.label} />
						</div>
					</Page>
				</section>
			) : (
				<>
					<PageHead title={page.title} lede={page.lede} fillPhone={!awaited}>
						{actions}
					</PageHead>
					{awaited ? null : (
						<section className={`${PANEL} ${PANEL_PAD}`}>
							<Page>{hero}</Page>
						</section>
					)}
				</>
			)}
			{page.sections.map((section) => (
				<Section
					key={`${section.kind}:${"title" in section ? section.title : section.text}`}
					section={section}
					tool={page.tool}
				/>
			))}
			<Faq items={page.faqs} />
			{awaited ? <SoonClosing awaited={awaited} /> : <FeatureClosing />}
		</PageShell>
	);
}
