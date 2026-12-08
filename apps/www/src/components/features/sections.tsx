import type { ReferralSource } from "@workspace/config/referrals";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import type { AppScreen } from "@/components/app-shot";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import {
	BAND_PAD,
	BODY,
	CARD_LIFT,
	DISPLAY_S,
	FOCUS,
	HEADING,
	LEAD,
	LINK,
	LIST_CARD,
	PANEL,
	PANEL_PAD_WIDE,
	PANEL_TINT,
	Page,
	RuledRow,
	SMALL,
	SoonTag,
	StepRows,
	SUBHEAD,
	Tick,
} from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { FeatureGraphic, FeatureScreen } from "@/components/features";
import { PlatformUsersStrip } from "@/components/site-page-kit";
import type {
	FeatureAction,
	FeatureAside,
	FeatureCount,
	FeatureGraphicKey,
	FeatureHero,
	FeatureIcon,
	FeatureItem,
	FeatureLink,
	FeatureLook,
	FeatureSection,
	FeatureSource,
} from "@/data/features";
import {
	type AiTool,
	addOnsOnSale,
	allTools,
	PRODUCT_PLANS,
	planTools,
	SLOTS_PER_PACK,
	TOP_PLAN,
	toolsOnSale,
	usd,
} from "@/data/product";
import { externalRel } from "@/lib/external-link";
import type { FaqItem } from "@/lib/faqs";
import { NOTIFY_BUTTON, TRIAL_NOTE } from "@/lib/sign-up";
import { FeatureFaq } from "./faq";
import { Figure } from "./figure";
import {
	HeroLabel,
	Marked,
	notifyHref,
	Promises,
	ScanCard,
	ShotHero,
	SplitHero,
	ToolHero,
	TrialButtons,
	TrialNote,
	WideShot,
} from "./hero";
import { Count, Entrances, FeatureStyles, Flow, Head, IconTile, Label, type Look, Looping, nth, Rich } from "./parts";
import { SCORE, TOOL_ROWS, type ToolRow } from "./sample";
import { barClass, TakingTurns, type Turns } from "./step-bars";
import { CheckCard, ShotCards, ShotSteps, ToolCost } from "./tracker";

interface Linked {
	href: string;
	title: string;
	body: string;
}

type Frame = Pick<FeatureSection, "label" | "rule" | "id">;

/** A page as the loader hands it over: its links to other features already carry their names. */
export type ShownSection =
	| Exclude<FeatureSection, { kind: "links" | "tools" | "steps" }>
	| (Frame & { kind: "links"; title: string; intro?: string; items: Linked[]; current?: FeatureItem })
	| (Frame & {
			kind: "tools";
			title: string;
			intro?: string;
			note?: string;
			legend?: boolean;
			hrefs: Record<string, string>;
	  })
	| (Frame & {
			kind: "steps";
			title: string;
			intro?: string;
			items: FeatureItem[];
			note?: string;
			links?: Linked[];
			loop?: boolean | "relay";
	  });

export interface ShownPage {
	/** The page's short name, which stands over its headline. */
	name?: string;
	title: string;
	mark?: string;
	lede: string;
	graphic: FeatureGraphicKey;
	look?: FeatureLook;
	hero?: FeatureHero;
	icon?: FeatureIcon;
	flag?: string;
	second?: FeatureAction;
	counts?: FeatureCount[];
	wordsOnly?: boolean;
	source?: FeatureSource;
	/** The AI tool a tracker page is about. */
	tool?: { id: string; label: string };
	/** What that tool cannot run yet, by name. */
	soon?: string;
	sections: ShownSection[];
	faqs: FaqItem[];
}

const HERO: ReferralSource = "marketing-features-hero";
const MIDDLE: ReferralSource = "marketing-page-cta";
const CLOSING: ReferralSource = "marketing-features-closing";

const CARD_COLUMNS: Record<number, string> = {
	2: "sm:grid-cols-2",
	3: "sm:grid-cols-2 lg:grid-cols-3",
	4: "sm:grid-cols-2 lg:grid-cols-4",
	5: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
};
const TABLE_COLUMNS: Record<number, string> = {
	2: "lg:grid-cols-2",
	3: "lg:grid-cols-3",
	4: "lg:grid-cols-4",
	5: "lg:grid-cols-5",
};
const BODY_GAP = "mt-10 lg:mt-14";
const CARD_HEAD = "font-heading text-[1.1875rem] leading-[1.3] text-ink";
const CARD_TEXT = "text-[0.9375rem] leading-[1.6] text-pretty text-zinc-600";

/** A section's band: its paper, its share of the gap to its neighbours, and the hairline where a new part starts. */
function Band({
	frame,
	tint = false,
	close = false,
	children,
}: {
	frame: Frame;
	tint?: boolean;
	/** For cards that belong to the head above them: the band then brings no gap of its own at the top. */
	close?: boolean;
	children: ReactNode;
}) {
	return (
		<section
			id={frame.id}
			className={`${tint ? PANEL_TINT : PANEL} ${PANEL_PAD_WIDE} ${close ? "pt-0 sm:pt-0 lg:pt-0" : ""} ${frame.rule ? "border-t border-zinc-200" : ""} ${frame.id ? "scroll-mt-20" : ""}`}
		>
			<Page>{children}</Page>
		</section>
	);
}

function Note({ text, className }: { text?: string; className: string }) {
	return text ? (
		<p className={`${SMALL} ${className} text-zinc-600`}>
			<Rich text={text} />
		</p>
	) : null;
}

/** The small pill a card's link ends on. The card is the link; the pill only says so. */
function Onward({ children }: { children: ReactNode }) {
	return (
		<span className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-paper-2 px-3.5 py-1.5 text-[0.875rem] leading-5 font-medium text-ink ring-1 ring-zinc-200 transition-colors duration-200 group-hover:bg-white group-hover:text-rust">
			{children}
			<ArrowRight aria-hidden="true" className="size-3.5" />
		</span>
	);
}

function ItemLink({ item }: { item: FeatureItem }) {
	const down = item.href?.startsWith("#");
	return (
		<span className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] leading-5 font-medium text-ink transition-colors duration-200 group-hover:text-rust">
			{item.link ?? "Explore"}
			<ArrowRight aria-hidden="true" className={`size-4 ${down ? "rotate-90" : ""}`} />
		</span>
	);
}

function ItemBody({ item }: { item: FeatureItem }) {
	return (
		<div className="flex min-w-0 flex-1 flex-col">
			<h3 className={`${CARD_HEAD} flex flex-wrap items-center gap-x-2.5 gap-y-1`}>
				{item.name}
				{item.tag ? (
					<span className="rounded-full bg-paper-2 px-2.5 py-0.5 font-sans text-[0.75rem] leading-5 font-medium tracking-normal text-zinc-700 ring-1 ring-zinc-200">
						{item.tag}
					</span>
				) : null}
			</h3>
			<p className={`${CARD_TEXT} mt-2.5 flex-1`}>{item.text}</p>
			{item.href ? <ItemLink item={item} /> : null}
		</div>
	);
}

/* A card of the page's own words. With a mark it sets the mark beside the words; with an address the whole card is the link. */
function ItemCard({
	item,
	index,
	compact = false,
	numbered = false,
}: {
	item: FeatureItem;
	index: number;
	compact?: boolean;
	numbered?: boolean;
}) {
	const inner = (
		<>
			{numbered ? (
				<div className="mb-4">
					<Count index={index} />
				</div>
			) : null}
			{item.icon ? (
				<div className="mb-5">
					<IconTile name={item.icon} />
				</div>
			) : null}
			{item.logo ? (
				<div className="flex flex-1 items-start gap-4">
					<span
						aria-hidden="true"
						className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-white ring-1 ring-zinc-200"
					>
						<AppLogo id={appIconId(item.logo)} className="size-5" />
					</span>
					<ItemBody item={item} />
				</div>
			) : (
				<ItemBody item={item} />
			)}
			{item.figure ? (
				<div className="mt-6">
					<Figure name={item.figure} />
				</div>
			) : null}
		</>
	);
	const box = `${CARD_LIFT} fx-up flex h-full w-full min-w-0 flex-col text-left ${compact ? "p-5 sm:p-6" : "p-6 sm:p-7"}`;
	return (
		<li style={nth(index)} className="flex min-w-0">
			{item.href ? (
				<a
					href={item.href}
					className={`${box} group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust`}
				>
					{inner}
				</a>
			) : (
				<div className={box}>{inner}</div>
			)}
		</li>
	);
}

function CardGrid({ items, columns, numbered }: { items: FeatureItem[]; columns: number; numbered?: boolean }) {
	return (
		<ul className={`grid grid-cols-[minmax(0,1fr)] gap-4 ${CARD_COLUMNS[columns] ?? ""}`}>
			{items.map((item, index) => (
				<ItemCard key={item.name} item={item} index={index} compact={columns >= 4} numbered={numbered} />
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
		<div className={`${CARD_LIFT} px-6 sm:px-8`}>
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
		<span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-white text-[13px] font-semibold text-zinc-600 ring-1 ring-zinc-200">
			{tool.icon ? <AppLogo id={appIconId(tool.icon)} className="size-5" /> : tool.label.charAt(0)}
		</span>
	);
}

/* What a tool's tile says under its name: the plans that include it, or what a pack of its tracking costs. */
function toolTag(tool: AiTool): string {
	if (tool.tier === "starter") return "All plans";
	if (tool.tier === "growth") return TOP_PLAN.name;
	const addOn = addOnsOnSale("slots").find((entry) => entry.toolId === tool.id);
	return addOn?.monthlyUsd ? `+${usd(addOn.monthlyUsd)}` : "Add-on";
}

const TIERS: AiTool["tier"][] = ["starter", "growth", "extra"];

function packUsd(tool: AiTool): number {
	return addOnsOnSale("slots").find((entry) => entry.toolId === tool.id)?.monthlyUsd ?? Number.POSITIVE_INFINITY;
}

/* The tools in the order a buyer meets them: each plan's own, then the add-ons from the cheapest, then the ones not running yet. */
function byPrice(tools: AiTool[]): AiTool[] {
	return [...tools].sort(
		(a, b) =>
			Number(a.soon) - Number(b.soon) ||
			TIERS.indexOf(a.tier) - TIERS.indexOf(b.tier) ||
			(a.tier === "extra" ? packUsd(a) - packUsd(b) : 0),
	);
}

/* Every AI tool the site lists, each a link to its own tracker page. One that is not running yet says so in place of its plan. */
function ToolGrid({ hrefs, own, priced = false }: { hrefs: Record<string, string>; own?: string; priced?: boolean }) {
	const tile = `${CARD_LIFT} fx-up flex h-full w-full flex-col items-center gap-2 px-3 py-5 text-center`;
	const tools = priced ? byPrice(allTools()) : allTools();
	return (
		<ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7">
			{tools
				.filter((tool) => hrefs[tool.id] || tool.id === own)
				.map((tool, index) => {
					const inner = (
						<>
							<ToolMark tool={tool} />
							<span className="text-[0.9375rem] leading-5 font-medium text-ink transition-colors duration-200 group-hover:text-rust">
								{tool.label}
							</span>
							<span className="mt-auto">
								{tool.soon ? (
									<SoonTag />
								) : (
									<span className="rounded-full bg-paper-2 px-2.5 py-0.5 text-[0.75rem] leading-5 font-medium text-zinc-700 ring-1 ring-zinc-200">
										{toolTag(tool)}
									</span>
								)}
							</span>
						</>
					);
					return (
						<li key={tool.id} style={nth(index)} className="flex min-w-0">
							{tool.id === own ? (
								<div aria-current="page" className={`${tile} ring-2 ring-rust`}>
									{inner}
								</div>
							) : (
								<a
									href={hrefs[tool.id]}
									className={`${tile} group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust`}
								>
									{inner}
								</a>
							)}
						</li>
					);
				})}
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

/* The sample figures a tracker shows for its own tool: the tool's row where the samples have one, the brand's overall score where not. */
function sampleRow(tool?: Tool): ToolRow {
	const row = TOOL_ROWS.find((entry) => entry.label === tool?.label);
	if (row) return row;
	const first = TOOL_ROWS[0] as ToolRow;
	return { ...first, label: tool?.label ?? first.label, visibility: SCORE.value, change: SCORE.change };
}

/* What the tags under the tools mean. */
function Legend() {
	return (
		<p className={`${SMALL} mt-6 flex flex-wrap gap-x-6 gap-y-2 text-zinc-600`}>
			<span>All plans or {TOP_PLAN.name}: included</span>
			<span>
				+$: a {TOP_PLAN.name} add-on for {SLOTS_PER_PACK} tracked questions a month, each asked once a day
			</span>
			<a href="/pricing#add-ons" className={`${LINK} font-medium text-ink`}>
				See add-ons
			</a>
		</p>
	);
}
type Of<K extends ShownSection["kind"]> = Extract<ShownSection, { kind: K }>;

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

function StatsSection({ section, look }: { section: Of<"stats">; look: Look }) {
	return (
		<Band frame={section}>
			<Head look={look} label={section.label} title={section.title} intro={section.intro} />
			<ul className={`${BODY_GAP} grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
				{section.items.map((item, index) => (
					<li key={item.name} style={nth(index)} className={`${CARD_LIFT} fx-up min-w-0 p-5 sm:p-6`}>
						<h3 className="font-sans text-[0.8125rem] leading-5 font-medium tracking-normal text-zinc-600">
							{item.name}
						</h3>
						<p aria-hidden="true" className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
							<span className="text-[1.625rem] leading-8 font-semibold tracking-[-0.02em] text-ink tabular-nums">
								{item.value}
							</span>
							{item.change ? (
								<span className="text-[0.8125rem] font-medium text-good tabular-nums">{item.change}</span>
							) : null}
						</p>
						<p className="mt-2 text-[0.875rem] leading-[1.55] text-pretty text-zinc-600">{item.text}</p>
					</li>
				))}
			</ul>
		</Band>
	);
}

function RolesSection({ section, look }: { section: Of<"roles">; look: Look }) {
	return (
		<Band frame={section}>
			<Head look={look} label={section.label} title={section.title} intro={section.intro} />
			<ul className={`${BODY_GAP} grid grid-cols-[minmax(0,1fr)] border-t border-l border-zinc-200 sm:grid-cols-2`}>
				{section.items.map((item, index) => (
					<li
						key={item.name}
						className="min-w-0 border-r border-b border-zinc-200 bg-white p-6 sm:p-8 lg:min-h-[17rem]"
					>
						<div style={nth(index)} className="fx-up">
							<Count index={index} round />
							<h3 className="mt-8 font-heading text-[1.375rem] leading-[1.25] text-ink lg:mt-10">{item.name}</h3>
							<p className={`${CARD_TEXT} mt-2 max-w-[52ch]`}>{item.text}</p>
						</div>
					</li>
				))}
			</ul>
		</Band>
	);
}

/* Steps on one line, each under its numbered disc, with a hairline running from disc to disc. Narrow, they stand in a column. */
function StepLine({ items }: { items: FeatureItem[] }) {
	return (
		<ol
			className={`${BODY_GAP} grid grid-cols-[minmax(0,1fr)] gap-y-7 sm:grid-cols-2 sm:gap-x-8 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none lg:gap-x-0`}
		>
			{items.map((item, index) => (
				<li key={item.name} style={nth(index)} className="fx-up relative flex gap-4 lg:block lg:px-3 lg:text-center">
					{index < items.length - 1 ? (
						<span aria-hidden="true" className="absolute top-6 left-1/2 hidden h-px w-full bg-zinc-300 lg:block" />
					) : null}
					<span
						aria-hidden="true"
						className="relative grid size-12 shrink-0 place-items-center rounded-full bg-white font-mono text-[0.875rem] font-medium text-ink ring-1 ring-zinc-200 lg:mx-auto"
					>
						{index + 1}
					</span>
					<div className="min-w-0 lg:mt-5">
						<h3 className={`${CARD_HEAD}`}>{item.name}</h3>
						<p className="mt-1.5 text-[0.875rem] leading-[1.55] text-pretty text-zinc-600 lg:mx-auto lg:max-w-[24ch]">
							{item.text}
						</p>
					</div>
				</li>
			))}
		</ol>
	);
}

/* Steps as a card each: the count, the name, the sentence, and a line across the foot. */
function StepCardRow({ items, loop = false }: { items: FeatureItem[]; loop?: Turns }) {
	const list = (
		<ol className={`${BODY_GAP} grid grid-cols-[minmax(0,1fr)] gap-4 ${CARD_COLUMNS[Math.min(items.length, 4)] ?? ""}`}>
			{items.map((item, index) => (
				<li key={item.name} style={nth(index)} className={`${CARD_LIFT} fx-up flex min-w-0 flex-col p-6 sm:p-7`}>
					<div className="flex items-center justify-between gap-4">
						{item.icon ? <IconTile name={item.icon} /> : null}
						<Count index={index} />
					</div>
					<h3 className={`${CARD_HEAD} mt-5`}>{item.name}</h3>
					<p className={`${CARD_TEXT} mt-2.5 flex-1`}>{item.text}</p>
					<span aria-hidden="true" className="mt-6 block h-[3px] overflow-hidden rounded-full bg-zinc-200">
						<span className={`${barClass(loop)} block h-full rounded-full bg-ink`} />
					</span>
				</li>
			))}
		</ol>
	);
	return loop ? <TakingTurns>{list}</TakingTurns> : list;
}

function LinkedCards({ items, columns }: { items: Linked[]; columns: number }) {
	return (
		<ul className={`grid grid-cols-[minmax(0,1fr)] gap-4 ${CARD_COLUMNS[columns] ?? ""}`}>
			{items.map((item, index) => (
				<li key={item.href} style={nth(index)} className="flex min-w-0">
					<a
						href={item.href}
						className={`${CARD_LIFT} fx-up group flex w-full flex-col p-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust sm:p-6`}
					>
						<h3 className="font-heading text-[1.0625rem] leading-[1.3] text-ink transition-colors duration-200 group-hover:text-rust">
							{item.title}
						</h3>
						<p className="mt-2 flex-1 text-[0.875rem] leading-[1.55] text-pretty text-zinc-600">{item.body}</p>
						<Onward>Explore</Onward>
					</a>
				</li>
			))}
		</ul>
	);
}

function StepsSection({ section, look }: { section: Of<"steps">; look: Look }) {
	const line = look === "editorial";
	return (
		<Band frame={section}>
			<Head look={look} label={section.label} title={section.title} intro={section.intro} wide />
			{line ? (
				<StepLine items={section.items} />
			) : section.items.length > 4 ? (
				<StepRows steps={section.items.map((item) => ({ title: item.name, body: item.text }))} className={BODY_GAP} />
			) : (
				<StepCardRow items={section.items} loop={section.loop} />
			)}
			{section.note ? (
				<p className={`${LEAD} mt-8 border-l border-zinc-300 pl-6 text-zinc-700 lg:mt-10`}>
					<Rich text={section.note} />
				</p>
			) : null}
			{section.links?.length ? (
				<div className="mt-4">
					<LinkedCards items={section.links} columns={Math.min(section.links.length, 4)} />
				</div>
			) : null}
		</Band>
	);
}

function FigureSection({ section, look }: { section: Of<"figure">; look: Look }) {
	return (
		<Band frame={section}>
			<Head look={look} label={section.label} title={section.title} intro={section.intro} />
			<div className={BODY_GAP}>
				<Figure name={section.figure} />
			</div>
			<Note text={section.note} className="mt-5 max-w-[80ch]" />
		</Band>
	);
}

function AsideView({ aside }: { aside: FeatureAside }) {
	const tagged = aside.kind === "tags";
	return (
		<div className={`${CARD_LIFT} fx-up min-w-0 p-6 sm:p-7`}>
			{aside.icon ? <IconTile name={aside.icon} /> : null}
			<h3 className={`${CARD_HEAD} ${aside.icon ? "mt-5" : ""}`}>{aside.title}</h3>
			<ul className="mt-4">
				{aside.items.map((item) =>
					tagged ? (
						<li
							key={item.name}
							className="grid grid-cols-[minmax(0,1fr)] gap-x-4 gap-y-1.5 border-t border-zinc-200 py-4 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[6.5rem_minmax(0,1fr)]"
						>
							<span className="h-fit w-fit rounded-md bg-paper-2 px-2 py-0.5 text-[0.75rem] leading-5 font-medium text-zinc-700 ring-1 ring-zinc-200">
								{item.name}
							</span>
							<span className="min-w-0 text-[0.875rem] leading-[1.55] text-pretty text-zinc-600">{item.text}</span>
						</li>
					) : (
						<li key={item.name} className="flex items-start gap-3 py-2 first:pt-0 last:pb-0">
							<Tick tone="quiet" className="mt-0.5 size-5 shrink-0 rounded-full bg-paper-2 ring-1 ring-zinc-200" />
							<span className="min-w-0 text-[0.9375rem] leading-[1.6] text-pretty text-zinc-600">
								<strong className="font-semibold text-ink">{item.name}</strong> {item.text}
							</span>
						</li>
					),
				)}
			</ul>
			{aside.note ? (
				<p className="mt-4 border-t border-zinc-200 pt-4 text-[0.875rem] leading-[1.55] text-pretty text-zinc-600">
					<Rich text={aside.note} />
				</p>
			) : null}
		</div>
	);
}

/* A drawn sample with a card of points beside it. */
function PairSection({ section, look }: { section: Of<"pair">; look: Look }) {
	return (
		<Band frame={section}>
			<Head look={look} label={section.label} title={section.title} intro={section.intro} wide />
			<div
				className={`${BODY_GAP} grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] lg:items-start`}
			>
				<Figure name={section.figure} />
				<AsideView aside={section.aside} />
			</div>
		</Band>
	);
}

/* Cells of two in a ruled grid, each with its words over its drawn sample. */
function ShowcaseSection({ section, look }: { section: Of<"showcase">; look: Look }) {
	return (
		<Band frame={section}>
			<Head look={look} label={section.label} title={section.title} intro={section.intro} wide />
			<ul className={`${BODY_GAP} grid grid-cols-[minmax(0,1fr)] border-t border-l border-zinc-200 lg:grid-cols-2`}>
				{section.items.map((item, index) => (
					<li key={item.name} className="min-w-0 border-r border-b border-zinc-200 p-5 sm:p-8">
						<div style={nth(index)} className="fx-up">
							<h3 className="font-heading text-[1.375rem] leading-[1.25] font-semibold text-ink">{item.name}</h3>
							<p className={`${CARD_TEXT} mt-2 max-w-[56ch]`}>{item.text}</p>
							<div className="mt-7">
								<Figure name={item.figure} />
							</div>
						</div>
					</li>
				))}
			</ul>
		</Band>
	);
}

/* The page's subject as one plain question, answered in a boxed paragraph, with what follows from it on numbered cards. */
function AnswerSection({ section }: { section: Of<"answer"> }) {
	return (
		<section id={section.id} className={`relative border-y border-zinc-200 bg-white ${PANEL_PAD_WIDE}`}>
			<Page>
				<div className="mx-auto max-w-[70rem]">
					{section.label ? (
						<p className="mb-3 text-[0.8125rem] leading-5 font-semibold text-zinc-600">{section.label}</p>
					) : null}
					<h2 className={`${HEADING} max-w-[24ch] text-ink`}>{section.title}</h2>
					<p className={`${LEAD} mt-4 max-w-[62ch] text-zinc-700`}>{section.lead}</p>
					<p className={`${BODY} mt-8 rounded-r-card border-l-[3px] border-ink bg-paper-2 px-6 py-5 text-ink`}>
						<strong className="font-semibold">Short answer:</strong> {section.answer}
					</p>
					<ol className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{section.items.map((item, index) => (
							<li key={item.name} style={nth(index)} className="fx-up min-w-0 rounded-card p-6 ring-1 ring-zinc-200">
								<span
									aria-hidden="true"
									className="grid size-8 place-items-center rounded-full bg-ink font-mono text-[0.75rem] font-medium text-paper"
								>
									{String(index + 1).padStart(2, "0")}
								</span>
								<h3 className={`${CARD_HEAD} mt-6`}>{item.name}</h3>
								<p className={`${CARD_TEXT} mt-2`}>{item.text}</p>
							</li>
						))}
					</ol>
					<div className="mt-8 flex flex-col gap-6 rounded-card bg-paper-2 p-6 ring-1 ring-zinc-200 sm:p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
						<div className="min-w-0 lg:max-w-[40rem]">
							<h3 className="font-heading text-[1.375rem] leading-[1.25] font-semibold text-ink">
								{section.closing.title}
							</h3>
							<p className={`${CARD_TEXT} mt-2`}>{section.closing.text}</p>
						</div>
						<Flow steps={section.closing.flow} className="lg:shrink-0 lg:justify-end" />
					</div>
				</div>
			</Page>
		</section>
	);
}

function SplitSection({ section, look, tool }: { section: Of<"split">; look: Look; tool?: Tool }) {
	return (
		<Band frame={section}>
			<div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-x-16">
				<div className="min-w-0">
					<Head look={look === "editorial" ? "product" : look} label={section.label} title={section.title} />
					<p className={`${BODY} mt-5 max-w-[56ch] text-zinc-600`}>{section.text}</p>
					<Points points={section.points} />
				</div>
				<FeatureGraphic graphic={section.graphic} tool={tool?.label} />
			</div>
		</Band>
	);
}

function ProseSection({ section, look }: { section: Of<"prose">; look: Look }) {
	return (
		<Band frame={section}>
			<Head look={look === "editorial" ? "product" : look} label={section.label} title={section.title} wide />
			<div className="mt-5 max-w-[62ch] space-y-4">
				{section.text.map((paragraph) => (
					<p key={paragraph} className={`${LEAD} text-zinc-600`}>
						<Rich text={paragraph} />
					</p>
				))}
			</div>
			{section.steps ? (
				<ol className="mt-8 max-w-[70ch] space-y-4">
					{section.steps.map((step, index) => (
						<li key={step} className={`${BODY} flex items-center gap-4 text-zinc-700`}>
							<Count index={index} round />
							<span className="min-w-0">
								<Rich text={step} />
							</span>
						</li>
					))}
				</ol>
			) : null}
		</Band>
	);
}

function CodeSection({ section, look }: { section: Of<"code">; look: Look }) {
	return (
		<Band frame={section}>
			<div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2 lg:items-center lg:gap-x-16">
				<div className="min-w-0">
					<Head look={look === "editorial" ? "product" : look} label={section.label} title={section.title} />
					<p className={`${BODY} mt-5 max-w-[56ch] text-zinc-600`}>{section.text}</p>
					<Note text={section.note} className="mt-4 max-w-[56ch]" />
				</div>
				<pre className="min-w-0 overflow-x-auto rounded-card bg-paper-2 p-5 font-mono text-[0.875rem] leading-[1.6] text-ink ring-1 ring-zinc-200 sm:p-6">
					<code>{section.code}</code>
				</pre>
			</div>
		</Band>
	);
}

function LinksSection({ section, look }: { section: Of<"links">; look: Look }) {
	const count = section.items.length + (section.current ? 1 : 0);
	return (
		<Band frame={section}>
			<Head look={look} label={section.label} title={section.title} intro={section.intro} wide={look === "product"} />
			<ul className={`${BODY_GAP} grid grid-cols-[minmax(0,1fr)] gap-4 ${CARD_COLUMNS[Math.min(count, 4)] ?? ""}`}>
				{section.current ? (
					<li
						className={`${CARD_LIFT} fx-up flex min-w-0 flex-col p-6 shadow-[0_18px_40px_-24px_rgb(26_25_23/0.3)] sm:p-7`}
					>
						{section.current.icon ? (
							<span className="mb-5 block">
								<IconTile name={section.current.icon} />
							</span>
						) : null}
						<h3 className={CARD_HEAD}>{section.current.name}</h3>
						<p className={`${CARD_TEXT} mt-2.5 flex-1`}>{section.current.text}</p>
						<p className="mt-5 w-fit rounded-full bg-ink px-3 py-1 text-[0.75rem] leading-5 font-medium text-paper">
							You are here
						</p>
					</li>
				) : null}
				{section.items.map((item, index) => (
					<li key={item.href} style={nth(index + 1)} className="flex min-w-0">
						<a
							href={item.href}
							className={`${CARD_LIFT} fx-up group flex w-full flex-col p-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust sm:p-7`}
						>
							<h3 className={`${CARD_HEAD} transition-colors duration-200 group-hover:text-rust`}>{item.title}</h3>
							<p className={`${CARD_TEXT} mt-2.5 flex-1`}>{item.body}</p>
							<Onward>Explore</Onward>
						</a>
					</li>
				))}
			</ul>
		</Band>
	);
}

function CardsSection({ section, look }: { section: Of<"cards">; look: Look }) {
	const columns = section.columns ?? 3;
	return (
		<Band frame={section} tint={section.tint} close={section.quiet}>
			{section.quiet ? (
				<h2 className="sr-only">{section.title}</h2>
			) : (
				<Head
					look={look}
					label={section.label}
					title={section.title}
					intro={section.intro}
					more={section.more}
					center={section.center}
					wide={look === "product"}
				/>
			)}
			<div className={section.quiet ? "" : BODY_GAP}>
				{section.items.length > 0 ? (
					<CardGrid items={section.items} columns={columns} numbered={section.numbered} />
				) : null}
				{section.groups?.map((group, index) => (
					<div key={group.label} className={index > 0 || section.items.length > 0 ? "mt-8" : ""}>
						<p className="mb-4 text-[0.8125rem] leading-5 font-medium text-zinc-600">{group.label}</p>
						<CardGrid items={group.items} columns={Math.min(group.items.length, 4)} />
					</div>
				))}
			</div>
			{section.flow ? <Flow steps={section.flow} className="mt-6" /> : null}
			<Note text={section.note} className={`mt-6 max-w-[80ch] ${section.center ? "mx-auto text-center" : ""}`} />
		</Band>
	);
}

/* The offer again, where a reader has seen enough: a tinted band with the headline on the left and the two buttons on the right. */
function CtaBand({ section }: { section: Of<"cta"> }) {
	return (
		<section className={`${PANEL_TINT} border-y border-zinc-200 ${BAND_PAD}`}>
			<Page className="lg:flex lg:items-end lg:justify-between lg:gap-12">
				<div className="min-w-0">
					<h2 className={`${DISPLAY_S} max-w-[18ch] text-ink`}>{section.title}</h2>
					<p className={`${LEAD} mt-5 max-w-[52ch] text-zinc-700`}>{section.text}</p>
				</div>
				<div className="mt-8 shrink-0 lg:mt-0">
					<TrialButtons from={MIDDLE} second={{ href: "/support", label: "Contact us" }} />
					<p className={`${SMALL} mt-4 text-zinc-600`}>{TRIAL_NOTE}</p>
				</div>
			</Page>
		</section>
	);
}

/* For an AI tool that is not running yet: the trial on the tools that run today, the email that asks to hear when it opens, and three figures. */
function EarlyBand({ section, awaited }: { section: Of<"early">; awaited: string }) {
	return (
		<section className={`${PANEL_TINT} border-y border-zinc-200 ${BAND_PAD}`}>
			<Page className="lg:flex lg:items-end lg:justify-between lg:gap-12">
				<div className="min-w-0">
					{section.label ? <Label look="tracker">{section.label}</Label> : null}
					<h2 className={`${DISPLAY_S} max-w-[18ch] text-ink`}>{section.title}</h2>
					<p className={`${LEAD} mt-5 max-w-[52ch] text-zinc-700`}>{section.text}</p>
					<ul className="mt-8 grid max-w-[36rem] grid-cols-3 gap-2 sm:gap-3">
						{section.counts.map((count) => (
							<li key={count.label} className="min-w-0 rounded-card bg-white p-3 ring-1 ring-zinc-200 sm:p-4">
								<p className="text-[1.375rem] leading-7 font-semibold tracking-[-0.01em] text-ink tabular-nums">
									{count.value}
								</p>
								<p className="mt-1 text-[0.75rem] leading-4 text-zinc-600">{count.label}</p>
							</li>
						))}
					</ul>
				</div>
				<div className="mt-8 shrink-0 lg:mt-0">
					<TrialButtons from={MIDDLE} second={{ href: notifyHref(awaited), label: NOTIFY_BUTTON }} arrow />
					<p className={`${SMALL} mt-4 text-zinc-600`}>{TRIAL_NOTE}</p>
				</div>
			</Page>
		</section>
	);
}

/* Small marks scattered over a card, as a sky of answers. Their places are fixed, so the card is drawn the same each time. */
const SPECKS = Array.from({ length: 46 }, (_, index) => ({
	x: (index * 37 + 11) % 100,
	y: (index * 53 + 7) % 100,
	warm: index % 3 === 0,
}));

function Specks() {
	return (
		<span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
			{SPECKS.map((speck, index) => (
				<span
					key={`${speck.x}:${speck.y}`}
					style={{ ...nth(index % 9), left: `${speck.x}%`, top: `${speck.y}%` }}
					className={`fx-twinkle absolute size-1 rounded-full ${speck.warm ? "bg-blue-300" : "bg-zinc-300"}`}
				/>
			))}
		</span>
	);
}

/* The same offer as a white card in the middle of the page, with the AI tools it tracks around the button. */
function CtaCard({ section }: { section: Of<"cta"> }) {
	const marks = planTools(TOP_PLAN).filter((tool) => tool.icon);
	return (
		<section className={`${PANEL} ${PANEL_PAD_WIDE}`}>
			<Page>
				<Looping
					className={`${CARD_LIFT} relative rounded-[1.75rem] px-6 pt-14 pb-12 text-center sm:px-10 sm:pt-20 sm:pb-16`}
				>
					<Specks />
					<div className="relative">
						<h2 className={`${DISPLAY_S} mx-auto max-w-[18ch] text-ink`}>{section.title}</h2>
						<p className={`${LEAD} mx-auto mt-5 max-w-[46ch] text-zinc-600`}>{section.text}</p>
						<div className="mt-8 flex justify-center">
							<TrialButtons from={MIDDLE} second={{ href: "/pricing", label: "See pricing" }} arrow center />
						</div>
						<TrialNote center>{TRIAL_NOTE} Cancel any time.</TrialNote>
						<ul aria-hidden="true" className="mt-8 flex flex-wrap justify-center gap-3">
							{marks.map((tool) => (
								<li
									key={tool.id}
									className="grid size-11 place-items-center rounded-full bg-white shadow-lift ring-1 ring-zinc-200"
								>
									<AppLogo id={appIconId(tool.icon ?? "")} className="size-5" />
								</li>
							))}
						</ul>
						<p className="mt-10 flex flex-wrap justify-between gap-x-6 gap-y-2 text-[0.8125rem] leading-5 text-zinc-600">
							<span className="flex items-center gap-2">
								<span aria-hidden="true" className="size-1.5 rounded-full bg-rust" />
								Be named in AI answers
							</span>
							<span className="flex items-center gap-2">
								<span aria-hidden="true" className="size-1.5 rounded-full bg-zinc-400" />
								Win new customers
							</span>
						</p>
					</div>
				</Looping>
			</Page>
		</section>
	);
}

function Section({ section, look, tool }: { section: ShownSection; look: Look; tool?: Tool }) {
	switch (section.kind) {
		case "metrics":
			return (
				<Band frame={section}>
					<Head look={look} label={section.label} title={section.title} intro={section.intro} />
					<ul className={`${LIST_CARD} ${BODY_GAP}`}>
						{section.items.map((item) => (
							<RuledRow key={item.name} title={item.name}>
								{item.text}
							</RuledRow>
						))}
					</ul>
				</Band>
			);
		case "stats":
			return <StatsSection section={section} look={look} />;
		case "cards":
			return <CardsSection section={section} look={look} />;
		case "roles":
			return <RolesSection section={section} look={look} />;
		case "steps":
			return <StepsSection section={section} look={look} />;
		case "table":
			return (
				<Band frame={section}>
					<Head look={look} label={section.label} title={section.title} intro={section.intro} />
					<div className={BODY_GAP}>
						<Table columns={section.columns} rows={section.rows} />
					</div>
					<Note text={section.note} className="mt-5 max-w-[70ch]" />
				</Band>
			);
		case "split":
			return <SplitSection section={section} look={look} tool={tool} />;
		case "prose":
			return <ProseSection section={section} look={look} />;
		case "figure":
			return <FigureSection section={section} look={look} />;
		case "code":
			return <CodeSection section={section} look={look} />;
		case "links":
			return <LinksSection section={section} look={look} />;
		case "plans":
			return (
				<Band frame={section}>
					<Head look={look} label={section.label} title={section.title} intro={section.intro} />
					<div className={BODY_GAP}>
						<ToolPlans toolId={tool?.id ?? ""} label={tool?.label ?? ""} />
					</div>
				</Band>
			);
		case "tools":
			return (
				<Band frame={section} tint>
					<Head look={look} label={section.label} title={section.title} intro={section.intro} wide />
					<div className={BODY_GAP}>
						<ToolGrid hrefs={section.hrefs} own={tool?.id} priced={section.legend} />
					</div>
					{section.legend ? <Legend /> : null}
					<Note text={section.note} className="mt-6 max-w-[80ch]" />
				</Band>
			);
		case "shots":
			return (
				<Band frame={section}>
					<Head look={look} label={section.label} title={section.title} intro={section.intro} wide />
					<div className={BODY_GAP}>
						{section.steps ? (
							<ShotSteps items={section.items} links={section.links} note={section.note} />
						) : (
							<ShotCards items={section.items} />
						)}
					</div>
				</Band>
			);
		case "cost":
			return (
				<Band frame={section}>
					<Head look={look} label={section.label} title={section.title} wide />
					<div className={BODY_GAP}>
						<ToolCost tool={tool ?? { id: "", label: "" }} />
						{section.check ? <CheckCard {...section.check} row={sampleRow(tool)} from={MIDDLE} /> : null}
					</div>
				</Band>
			);
		case "early":
			return <EarlyBand section={section} awaited={tool?.label ?? ""} />;
		case "strip":
			return <PlatformUsersStrip />;
		case "pair":
			return <PairSection section={section} look={look} />;
		case "showcase":
			return <ShowcaseSection section={section} look={look} />;
		case "answer":
			return <AnswerSection section={section} />;
		case "reading":
			return null;
		case "cta":
			return section.as === "card" ? <CtaCard section={section} /> : <CtaBand section={section} />;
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
			<TrialButtons from={CLOSING} second={{ href: "/pricing", label: "See all plans" }} center />
		</ClosingBand>
	);
}

/* Which of the app's screens a page's wide photo shows. */
const WIDE_SCREEN: Partial<Record<FeatureGraphicKey, AppScreen>> = {
	workspace: "overview",
	prompts: "prompts",
	suggestions: "suggestions",
	"fan-out": "fanout",
	mentions: "mentions",
	citations: "citations",
	traffic: "traffic",
	shopping: "shopping",
	actions: "actions",
	audit: "audit",
	competitors: "competitors",
	opportunities: "content",
	editor: "editor",
	plan: "plan",
	chat: "chat",
	agents: "agents",
	skills: "skills",
};

interface OpeningParts {
	page: ShownPage;
	hero?: ReactNode;
	back?: { href: string; label: string };
}

function pageLabel(page: ShownPage, how: { dot?: boolean; center?: boolean; plain?: boolean }) {
	if (!page.name) return null;
	return (
		<HeroLabel {...how} icon={how.plain || how.dot ? undefined : page.icon} flag={page.flag}>
			{page.name}
		</HeroLabel>
	);
}

function PageActions({ page, back }: OpeningParts) {
	return (
		<>
			<TrialButtons from={HERO} arrow={page.look === "product"} second={page.second} />
			<TrialNote />
			{page.counts ? (
				<ul className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-[0.9375rem] leading-6 text-zinc-600">
					{page.counts.map((count) => (
						<li key={count.label}>
							{count.value ? <b className="font-semibold text-ink">{count.value} </b> : null}
							{count.label}
						</li>
					))}
				</ul>
			) : null}
			{back ? (
				<p className={`${SMALL} mt-3`}>
					<a href={back.href} className={`${LINK} text-zinc-700`}>
						{back.label}
					</a>
				</p>
			) : null}
		</>
	);
}

/* The platform page: the words in the middle, then the app's window with its tabs. */
function WindowOpening({ page, hero }: OpeningParts) {
	return (
		<ShotHero
			center
			label={pageLabel(page, { dot: true, center: true })}
			title={<Marked title={page.title} mark={page.mark} />}
			lede={page.lede}
			actions={
				<>
					<TrialButtons from={HERO} second={{ href: "/pricing", label: "See plans and pricing" }} center />
					<TrialNote center />
					<p className={`${SMALL} mt-3 text-center text-zinc-600`}>
						Chat · Analytics · Actions · Agent skills, in one place
					</p>
				</>
			}
			under={hero}
		/>
	);
}

/* The words beside a drawn card, or beside the app's screen where a page has no card of its own. */
function SplitOpening({ page, back }: OpeningParts) {
	const screen = WIDE_SCREEN[page.graphic];
	const drawn =
		page.hero?.kind === "scan" ? (
			<ScanCard scan={page.hero.scan} />
		) : page.hero?.kind === "figure" ? (
			<Figure name={page.hero.figure} />
		) : null;
	const shown = drawn && page.hero && "shot" in page.hero && page.hero.shot ? screen : undefined;
	return (
		<SplitHero
			label={pageLabel(page, {})}
			title={<Marked title={page.title} mark={page.mark} />}
			lede={page.lede}
			actions={<PageActions page={page} back={back} />}
			card={drawn ?? <FeatureScreen graphic={page.graphic} tool={page.tool?.label} />}
			under={shown ? <WideShot screen={shown} priority /> : null}
		/>
	);
}

/* A tracker: the words beside the app's screen with the tool's figures pinned over it, then three promises. */
function ToolOpening({ page, hero }: { page: ShownPage; hero: Extract<FeatureHero, { kind: "tool" }> }) {
	const row = sampleRow(page.tool);
	const icon = allTools().find((tool) => tool.id === page.tool?.id)?.icon;
	return (
		<ToolHero
			label={pageLabel(page, { dot: true })}
			title={<Marked title={page.title} mark={page.mark} />}
			lede={page.lede}
			actions={
				<>
					<TrialButtons from={HERO} trial={hero.button} second={{ href: "/pricing", label: "See pricing" }} arrow />
					<p className={`${SMALL} mt-4 text-zinc-600`}>{hero.note}</p>
				</>
			}
			notes={{
				icon,
				label: page.tool?.label ?? "",
				score: row.visibility,
				change: row.change,
				asked: 50,
				live: page.soon ? toolsOnSale().length : undefined,
			}}
			under={<Promises items={hero.promises} />}
		/>
	);
}

function Opening({ page, hero, back }: OpeningParts) {
	if (page.hero?.kind === "window") return <WindowOpening page={page} hero={hero} />;
	if (page.hero?.kind === "tool") return <ToolOpening page={page} hero={page.hero} />;
	const screen = WIDE_SCREEN[page.graphic];
	const across =
		hero ?? (page.look === "product" && screen && !page.wordsOnly ? <WideShot screen={screen} priority /> : null);
	if (!page.hero && (across || page.wordsOnly)) {
		return (
			<ShotHero
				label={pageLabel(page, { plain: true })}
				title={<Marked title={page.title} mark={page.mark} />}
				lede={page.lede}
				actions={<PageActions page={page} back={back} />}
				under={across}
			/>
		);
	}
	return <SplitOpening page={page} back={back} />;
}

const SOURCE_LINK = `rounded-sm underline underline-offset-2 transition-colors duration-200 hover:text-rust ${FOCUS}`;

/* One outside source on the page's subject: our sentence that links it, then a line in the source's own words. */
function FurtherReading({ source }: { source: FeatureSource }) {
	const [before, term, after] = source.text.split("|");
	const rel = externalRel(source.href);
	return (
		<section className={`${PANEL} pb-14 sm:pb-18`}>
			<Page>
				<aside
					aria-label="Further reading"
					className="mx-auto max-w-[50rem] border-l-[3px] border-zinc-300 py-0.5 pl-5"
				>
					<p className="text-[0.8125rem] leading-5 font-semibold text-zinc-600">Further reading</p>
					<p className="mt-2.5 text-[1rem] leading-[1.6] text-pretty text-zinc-700">
						{before}
						<a href={source.href} rel={rel} target="_blank" className={SOURCE_LINK}>
							{term}
						</a>
						{after}
					</p>
					<blockquote cite={source.href} className="mt-3">
						<p className="text-[1.0625rem] leading-[1.6] text-pretty text-ink italic">“{source.quote}”</p>
						<footer className="mt-1.5 text-[0.8125rem] leading-5 text-zinc-600">
							<cite className="not-italic">
								<a href={source.href} rel={rel} target="_blank" className={SOURCE_LINK}>
									{source.cite}
								</a>
							</cite>
						</footer>
					</blockquote>
				</aside>
			</Page>
		</section>
	);
}

/** A whole feature page: the offer, the screen, the page's own sections in their order, the questions, the close. */
export function FeaturePageView({
	page,
	back,
	hero,
}: {
	page: ShownPage;
	/** A small link under the head's buttons, to the page this one belongs under. */
	back?: { href: string; label: string };
	/** What stands under the head in place of the page's screen. */
	hero?: ReactNode;
}) {
	const look: Look = page.look ?? "editorial";
	const reading: FeatureLink[] = page.sections.flatMap((section) => (section.kind === "reading" ? section.links : []));
	return (
		<PageShell>
			<FeatureStyles />
			<Entrances key={page.title} />
			<Opening page={page} hero={hero} back={back} />
			{page.sections.map((section) => (
				<Section key={`${section.kind}:${section.title}`} section={section} look={look} tool={page.tool} />
			))}
			<FeatureFaq items={page.faqs} reading={reading} />
			{page.source ? <FurtherReading source={page.source} /> : null}
			<FeatureClosing />
		</PageShell>
	);
}
