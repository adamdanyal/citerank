import { Link } from "@tanstack/react-router";
import type { ReferralSource } from "@workspace/config/referrals";
import { ChevronRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import {
	CARD_LIFT,
	DISPLAY,
	LEAD,
	LINK,
	PANEL,
	PANEL_PAD_TIGHT,
	PANEL_PAD_WIDE,
	Page,
	SMALL,
	SoonTag,
	SUBHEAD,
} from "@/components/citerank/v2/kit";
import { BrowserFrame } from "@/components/home/ui";
import {
	ACTION_WHITE,
	ActionPanel,
	type CheckItem,
	CheckList,
	DotLabel,
	FaqRows,
	HeroActions,
	IconTile,
	QUESTION,
	TextLink,
	TrialLink,
} from "@/components/site-page-kit";
import type { AiTool } from "@/data/product";
import type { FaqItem } from "@/lib/faqs";

export const HERO_FROM: ReferralSource = "marketing-features-hero";
export const MIDDLE_FROM: ReferralSource = "marketing-page-cta";
export const CLOSING_FROM: ReferralSource = "marketing-features-closing";

export const CAPTION = "text-[0.8125rem] leading-5 font-medium text-zinc-600";
export const CARD_TEXT = "text-[0.9375rem] leading-[1.55] text-zinc-600";
/* Long enough that the words fill a phone's first screen, so no picture is the first thing painted. */
const FILL_PHONE = "max-sm:flex max-sm:min-h-[calc(100svh-7rem)] max-sm:flex-col max-sm:justify-center";

/** A part of a page under a hairline, with the same room above and below. */
export function Section({ id, tight = false, children }: { id?: string; tight?: boolean; children: ReactNode }) {
	return (
		<section
			id={id}
			className={`${PANEL} scroll-mt-24 border-t border-zinc-200 ${tight ? PANEL_PAD_TIGHT : PANEL_PAD_WIDE}`}
		>
			<Page>{children}</Page>
		</section>
	);
}

/** A section's label, its question and the sentence that answers it. */
export function Head({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
	return (
		<div className="max-w-[51.25rem]">
			<DotLabel>{label}</DotLabel>
			<h2 className={`${QUESTION} mt-4 text-ink`}>{title}</h2>
			{children ? <p className={`${LEAD} mt-4 text-zinc-600`}>{children}</p> : null}
		</div>
	);
}

export interface HeroFact {
	figure: string;
	text: string;
}

/** The page's opening: where it sits under Why CiteRank.com, the h1, one sentence, the two buttons and a row of short facts. */
export function Hero({
	label,
	title,
	lede,
	facts,
	children,
}: {
	label: string;
	title: string;
	lede: string;
	facts?: HeroFact[];
	/** What stands under the words: cards or a picture. */
	children?: ReactNode;
}) {
	return (
		<section className={`${PANEL} pt-12 pb-14 sm:pt-16 sm:pb-16 lg:pt-24 lg:pb-20`}>
			<Page>
				<div className={FILL_PHONE}>
					<DotLabel>
						<span className="flex flex-wrap items-center gap-x-2 gap-y-1">
							<Link to="/why-citerank" className={`${LINK} inline-flex min-h-6 items-center`}>
								Why CiteRank.com
							</Link>
							<span aria-hidden="true">·</span>
							{label}
						</span>
					</DotLabel>
					<h1 className={`${DISPLAY} mt-5 max-w-[20ch] text-ink`}>{title}</h1>
					<p data-speakable className={`${LEAD} mt-6 max-w-[46.25rem] text-zinc-600`}>
						{lede}
					</p>
					<div className="mt-9">
						<HeroActions from={HERO_FROM} quiet={{ href: "/platform", label: "See the platform" }} />
					</div>
					{facts ? (
						<ul className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-[0.9375rem] leading-snug text-zinc-700">
							{facts.map((fact) => (
								<li key={fact.text}>
									<strong className="font-semibold text-ink">{fact.figure}</strong> {fact.text}
								</li>
							))}
						</ul>
					) : null}
				</div>
				{children ? <div className="mt-12 lg:mt-16">{children}</div> : null}
			</Page>
		</section>
	);
}

export interface Step {
	title: string;
	text: string;
}

/** Steps in a row of small numbered cards, an arrow between each from a wide screen up. */
export function StepStrip({ steps }: { steps: Step[] }) {
	return (
		<ol className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 lg:gap-4">
			{steps.map((step, index) => (
				<li key={step.title} className={`${CARD_LIFT} relative min-w-0 p-4`}>
					<span
						aria-hidden="true"
						className="grid size-6 place-items-center rounded-full bg-ink font-mono text-[0.75rem] leading-none text-paper"
					>
						{index + 1}
					</span>
					<h3 className="mt-3 text-[0.9375rem] leading-[1.35] font-semibold text-ink">{step.title}</h3>
					<p className="mt-1.5 text-[0.8125rem] leading-[1.5] text-zinc-600">{step.text}</p>
					{index < steps.length - 1 ? (
						<ChevronRight
							aria-hidden="true"
							className="absolute top-1/2 -right-4 z-10 hidden size-4 -translate-y-1/2 text-zinc-400 lg:block"
						/>
					) : null}
				</li>
			))}
		</ol>
	);
}

/** Words with their ticks on one side and something to look at on the other. `flip` puts the picture first on a wide screen. */
export function Split({
	words,
	picture,
	flip = false,
	className = "mt-12 lg:mt-16",
}: {
	words: ReactNode;
	picture: ReactNode;
	flip?: boolean;
	className?: string;
}) {
	return (
		<div className={`grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-2 lg:gap-16 ${className}`}>
			<div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>{words}</div>
			<div className={`min-w-0 ${flip ? "lg:order-1" : ""}`}>{picture}</div>
		</div>
	);
}

/** A section whose head and ticks stand beside its picture, the head on the side away from the picture. */
export function SplitSection({
	id,
	label,
	title,
	lede,
	checks,
	link,
	picture,
	flip = false,
	after,
}: {
	id?: string;
	label: string;
	title: string;
	lede: string;
	checks: CheckItem[];
	link?: { href: string; label: string };
	picture: ReactNode;
	flip?: boolean;
	/** What closes the section under both columns. */
	after?: ReactNode;
}) {
	return (
		<Section id={id}>
			<Split
				flip={flip}
				className=""
				words={
					<>
						<Head label={label} title={title}>
							{lede}
						</Head>
						<CheckList items={checks} className="mt-7" />
						{link ? (
							<TextLink href={link.href} className="mt-7">
								{link.label}
							</TextLink>
						) : null}
					</>
				}
				picture={picture}
			/>
			{after}
		</Section>
	);
}

/** One small part of a screen of the app, 1120 by 560, in a window. */
export function DetailShot({ name, alt }: { name: string; alt: string }) {
	return (
		<figure className="min-w-0">
			<BrowserFrame url="app.citerank.com">
				<img
					src={`/product/detail-${name}.webp`}
					width={1120}
					height={560}
					alt={alt}
					loading="lazy"
					decoding="async"
					className="block aspect-[2/1] h-auto w-full"
				/>
			</BrowserFrame>
		</figure>
	);
}

/** A card with a title and a sentence for each line, and the rows parted by hairlines. */
export function FactTable({
	rows,
	className = "mt-10",
}: {
	rows: { term: ReactNode; detail: ReactNode; key: string }[];
	className?: string;
}) {
	return (
		<dl className={`${CARD_LIFT} overflow-hidden ${className}`}>
			{rows.map((row) => (
				<div
					key={row.key}
					className="grid gap-1 border-t border-zinc-200 px-5 py-4 first:border-t-0 sm:px-6 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-8"
				>
					<dt className="text-[0.9375rem] leading-[1.5] font-semibold text-ink">{row.term}</dt>
					<dd className="text-[0.9375rem] leading-[1.55] text-zinc-700">{row.detail}</dd>
				</div>
			))}
		</dl>
	);
}

export interface IconCard {
	icon: LucideIcon;
	title: string;
	text: string;
	link?: { href: string; label: string };
	/** A few words over the title, such as the card's number. */
	label?: string;
}

const CARD_COLUMNS = {
	2: "sm:grid-cols-2",
	3: "sm:grid-cols-2 lg:grid-cols-3",
	4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

/** White cards, each with its icon, its title, a sentence and at most one link at the foot. */
export function IconCards({
	items,
	columns = 3,
	className = "mt-10",
	as: Title = "h3",
}: {
	items: IconCard[];
	columns?: keyof typeof CARD_COLUMNS;
	className?: string;
	/** The cards' own heading level: h2 where they stand straight under the page's h1. */
	as?: "h2" | "h3";
}) {
	return (
		<ul className={`grid grid-cols-[minmax(0,1fr)] gap-4 ${CARD_COLUMNS[columns]} ${className}`}>
			{items.map((item) => (
				<li key={item.title} className={`${CARD_LIFT} flex min-w-0 flex-col p-6`}>
					<div className="flex items-center gap-3">
						<IconTile>
							<item.icon strokeWidth={1.8} />
						</IconTile>
						{item.label ? <p className={CAPTION}>{item.label}</p> : null}
					</div>
					<Title className={`${SUBHEAD} mt-4 text-ink`}>{item.title}</Title>
					<p className={`${CARD_TEXT} mt-2`}>{item.text}</p>
					{item.link ? (
						<p className="mt-auto pt-5 text-[0.9375rem] leading-[1.5]">
							<a href={item.link.href} className={`${LINK} font-medium text-ink`}>
								{item.link.label}
							</a>
						</p>
					) : null}
				</li>
			))}
		</ul>
	);
}

/** Numbered cards on tinted paper, for parts that follow one another. */
export function NumberedCards({ items }: { items: Step[] }) {
	return (
		<ol className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3">
			{items.map((item, index) => (
				<li key={item.title} className="min-w-0 rounded-card bg-paper-2 p-6 ring-1 ring-zinc-200">
					<span
						aria-hidden="true"
						className="grid size-7 place-items-center rounded-full bg-ink font-mono text-[0.8125rem] leading-none text-paper"
					>
						{index + 1}
					</span>
					<h3 className={`${SUBHEAD} mt-4 text-ink`}>{item.title}</h3>
					<p className={`${CARD_TEXT} mt-2 text-zinc-700`}>{item.text}</p>
				</li>
			))}
		</ol>
	);
}

/** A sentence or two set apart under a section, with an optional link. */
export function Note({ children, className = "mt-6" }: { children: ReactNode; className?: string }) {
	return (
		<p
			className={`${SMALL} max-w-[52rem] rounded-card bg-paper-2 px-5 py-4 text-zinc-700 ring-1 ring-zinc-200 ${className}`}
		>
			{children}
		</p>
	);
}

export const NOTE_LINK = `${LINK} font-medium whitespace-nowrap text-ink`;

/** The offer again, halfway down a page. */
export function OfferPanel({
	title,
	text,
	quiet,
}: {
	title: string;
	text: string;
	quiet: { href: string; label: string };
}) {
	return (
		<ActionPanel title={title} text={text} className="mt-12 lg:mt-16">
			<TrialLink from={MIDDLE_FROM} />
			<a href={quiet.href} className={ACTION_WHITE}>
				{quiet.label}
			</a>
		</ActionPanel>
	);
}

/** An AI tool's mark and name, with the tag for one that cannot run yet. */
export function ToolName({ tool }: { tool: AiTool }) {
	return (
		<span className="inline-flex min-w-0 items-center gap-2">
			{tool.icon ? (
				<AppLogo id={appIconId(tool.icon)} className="size-5 shrink-0" />
			) : (
				<span
					aria-hidden="true"
					className="grid size-5 shrink-0 place-items-center rounded-md bg-paper-2 text-[0.6875rem] leading-none font-semibold text-zinc-700 ring-1 ring-zinc-200"
				>
					{tool.label.charAt(0)}
				</span>
			)}
			<span className="min-w-0">
				{tool.label}
				{tool.soon ? <SoonTag /> : null}
			</span>
		</span>
	);
}

const MORE = [
	{ to: "/why-citerank", label: "Overview", title: "Why CiteRank.com" },
	{ to: "/ai-visibility-methodology", label: "Data you can check", title: "How we collect AI answers" },
	{ to: "/actionable-ai-visibility", label: "Built for action", title: "How answers turn into actions" },
	{ to: "/ai-visibility-cost-calculator", label: "Best value", title: "AI visibility cost calculator" },
] as const;

/** The other pages under Why CiteRank.com, a small card each. */
export function MorePages({ current }: { current: (typeof MORE)[number]["to"] }) {
	return (
		<Section tight>
			<nav aria-labelledby="more-on-why">
				<div id="more-on-why">
					<DotLabel>More on why teams pick CiteRank.com</DotLabel>
				</div>
				<ul className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-4">
					{MORE.filter((page) => page.to !== current).map((page) => (
						<li key={page.to} className="flex min-w-0">
							<Link
								to={page.to}
								className={`${CARD_LIFT} group block w-full px-5 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust`}
							>
								<span className={`${CAPTION} block`}>{page.label}</span>
								<span className="mt-1 block text-[1rem] leading-[1.4] font-semibold text-ink transition-colors duration-200 group-hover:text-rust">
									{page.title}
								</span>
							</Link>
						</li>
					))}
					<li className="flex min-w-0">
						<Link
							to="/about"
							className={`${CARD_LIFT} group block w-full px-5 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust`}
						>
							<span className={`${CAPTION} block`}>Company</span>
							<span className="mt-1 block text-[1rem] leading-[1.4] font-semibold text-ink transition-colors duration-200 group-hover:text-rust">
								About CiteRank.com
							</span>
						</Link>
					</li>
				</ul>
			</nav>
		</Section>
	);
}

/** The page's questions, folded under a label and a head. */
export function Questions({ title, items }: { title: string; items: FaqItem[] }) {
	return (
		<Section id="questions">
			<DotLabel>FAQ</DotLabel>
			<h2 className={`${QUESTION} mt-4 text-ink`}>{title}</h2>
			<FaqRows items={items} className="mt-6 max-w-[53.75rem] lg:mt-8" />
		</Section>
	);
}
