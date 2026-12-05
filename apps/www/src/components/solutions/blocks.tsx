import { Link } from "@tanstack/react-router";
import {
	ArrowLeftRight,
	ArrowRight,
	BarChart3,
	Blocks,
	Bot,
	Braces,
	FileText,
	GitFork,
	Handshake,
	KeyRound,
	Languages,
	LayoutGrid,
	Link2,
	ListChecks,
	type LucideIcon,
	MessagesSquare,
	Minus,
	Palette,
	PenLine,
	Plug,
	Plus,
	Quote,
	ScanSearch,
	ShoppingBag,
	Sparkles,
	Store,
	TrendingUp,
	Upload,
	Users,
	Webhook,
} from "lucide-react";
import type { ReactNode } from "react";
import { APP_SCREENS, AppPicture, type AppScreen } from "@/components/app-shot";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { BODY, FOCUS, HEADING, LINK, PANEL, PANEL_PAD, Page } from "@/components/citerank/v2/kit";
import { BrowserFrame } from "@/components/home/ui";
import { TOOL_COUNT, TOP_PLAN, TRIAL, toolsOnSale, usdPerThousandAnswers } from "@/data/product";
import type { CutScreen, PageRef, ShownPoint, Tool, ToolKey } from "@/data/solutions";
import type { FaqItem } from "@/lib/faqs";
import { useListedPaths } from "@/lib/site-menu";

/** The few words over a section's head, where the page sets them as plain text. */
export const KICKER = "text-[0.8125rem] leading-5 font-semibold text-blue-800";

/** The few words over a page's h1: a pill behind a dot. */
export function Eyebrow({ children }: { children: ReactNode }) {
	return (
		<p className="flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[0.8125rem] leading-5 font-medium text-zinc-700 ring-1 ring-zinc-200">
			<span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-rust" />
			{children}
		</p>
	);
}

/** A head with a marker stripe under the words that carry its point. */
export function Marked({ title, mark }: { title: string; mark: string }) {
	const at = title.indexOf(mark);
	if (at < 0) return title;
	return (
		<>
			{title.slice(0, at)}
			<em className="bg-[linear-gradient(transparent_62%,var(--color-blue-200)_62%,var(--color-blue-200)_92%,transparent_92%)] box-decoration-clone px-0.5 not-italic">
				{mark}
			</em>
			{title.slice(at + mark.length)}
		</>
	);
}

/** A section's head: the label and the head on the left, one line level with the head's foot on the right. */
export function SplitHead({ label, title, lede }: { label: string; title: string; lede: string }) {
	return (
		<div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
			<div className="min-w-0">
				<p className={KICKER}>{label}</p>
				<h2 className={`${HEADING} mt-3 max-w-[22ch] text-ink`}>{title}</h2>
			</div>
			<p className={`${BODY} max-w-[24rem] text-zinc-600 lg:pb-1`}>{lede}</p>
		</div>
	);
}

/** The AI tools that run today, a chip each for the ones with a mark, and how many more there are. */
export function ToolChips() {
	const tools = toolsOnSale();
	const drawn = tools.filter((tool) => tool.icon);
	const chip = "inline-flex items-center gap-1.5 rounded-full py-1 pr-2.5 text-[0.75rem] leading-5 text-zinc-600";
	return (
		<ul aria-label="AI tools tracked today" className="flex max-w-[34rem] flex-wrap gap-1.5">
			{drawn.map((tool) => (
				<li key={tool.id} className={`${chip} bg-white pl-1.5 ring-1 ring-zinc-200`}>
					{tool.icon ? <AppLogo id={appIconId(tool.icon)} className="size-4" /> : null}
					{tool.label}
				</li>
			))}
			{tools.length > drawn.length ? (
				<li className={`${chip} border border-dashed border-zinc-300 pl-2.5`}>+{tools.length - drawn.length} more</li>
			) : null}
		</ul>
	);
}

const FRAME = "shadow-[0_30px_60px_-30px_rgb(26_25_23/0.35)] ring-1 ring-zinc-200";

/** One screen of the app in a browser frame with its address. */
export function ShotFrame({
	screen,
	shape,
	priority,
	sizes,
	className = "",
}: {
	screen: AppScreen;
	shape?: "wide" | "beside";
	priority?: boolean;
	sizes?: string;
	className?: string;
}) {
	return (
		<BrowserFrame url="app.citerank.com/dashboard" className={`${FRAME} ${className}`}>
			<AppPicture screen={screen} shape={shape} priority={priority} sizes={sizes} />
		</BrowserFrame>
	);
}

const MORE = "inline-flex w-fit items-center gap-1 border-b-[1.5px] border-rust pb-0.5 font-semibold text-ink";

function More({ link, className }: { link: PageRef; className: string }) {
	return (
		<span className={`${MORE} ${className}`}>
			{link.label}
			<ArrowRight aria-hidden="true" className="size-3.5" />
		</span>
	);
}

/* A link to a feature page is drawn only while the menu still lists that page; the card stays either way. */
function Card({ link, className, children }: { link: PageRef; className: string; children: ReactNode }) {
	const listed = useListedPaths();
	if (link.href.startsWith("/features/") && !listed(link.href)) return <div className={className}>{children}</div>;
	return (
		<a href={link.href} className={`${className} ${FOCUS}`}>
			{children}
		</a>
	);
}

/* The top left of a screen, larger than the card it sits in, so the figures in it stay readable. The box keeps one height whatever loads. */
function ShotTop({ screen }: { screen: CutScreen }) {
	const file = (width: number) => `/product/${screen}-hero-${width}.webp`;
	return (
		<div className="h-[11.875rem] overflow-hidden border-b border-zinc-200 bg-paper min-[480px]:h-[13.75rem]">
			<img
				src={file(900)}
				srcSet={`${file(900)} 900w, ${file(1800)} 1800w`}
				sizes="(min-width: 1024px) 51vw, (min-width: 768px) 78vw, 160vw"
				width={900}
				height={675}
				alt={APP_SCREENS[screen]}
				loading="lazy"
				decoding="async"
				className="block h-auto w-[165%] max-w-none"
			/>
		</div>
	);
}

/** Three things a team gets, a card each: the top of the screen that shows it, what it is, and the page about it. */
export function PictureCards({ cards }: { cards: ShownPoint[] }) {
	return (
		<ul className="mt-9 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 lg:grid-cols-3">
			{cards.map((card) => (
				<li key={card.title} className="flex min-w-0">
					<Card
						link={card.link}
						className="flex w-full flex-col overflow-hidden rounded-[18px] bg-white ring-1 ring-zinc-200 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgb(26_25_23/0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
					>
						<ShotTop screen={card.screen} />
						<div className="flex flex-1 flex-col gap-2.5 p-5 sm:p-[1.375rem]">
							<h3 className="font-heading text-[1.25rem] leading-[1.25] font-semibold text-ink">{card.title}</h3>
							<p className="flex-1 text-[0.9375rem] leading-[1.55] text-pretty text-zinc-600">{card.text}</p>
							<More link={card.link} className="mt-1 text-[0.875rem]" />
						</div>
					</Card>
				</li>
			))}
		</ul>
	);
}

const TOOL_ICONS: Record<ToolKey, LucideIcon> = {
	audit: ScanSearch,
	fanout: GitFork,
	suggestions: Sparkles,
	traffic: TrendingUp,
	editor: PenLine,
	mentions: Quote,
	agents: Bot,
	mcp: Plug,
	plan: ListChecks,
	citations: Link2,
	skills: Blocks,
	publishing: Upload,
	competitors: ArrowLeftRight,
	chat: MessagesSquare,
	reports: FileText,
	languages: Languages,
	api: Braces,
	webhooks: Webhook,
	roles: Users,
	whiteLabel: Palette,
	shopping: ShoppingBag,
	catalog: LayoutGrid,
	shopify: Store,
	analytics: BarChart3,
	hubspot: Handshake,
	snippet: Braces,
	keys: KeyRound,
};

/** The parts of the product a team needs, a small card each, four to a row. */
export function ToolCards({ tools }: { tools: Tool[] }) {
	return (
		<ul className="mt-9 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-4">
			{tools.map((tool) => {
				const Icon = TOOL_ICONS[tool.key];
				return (
					<li key={tool.key} className="flex min-w-0">
						<Card
							link={tool.link}
							className="flex w-full flex-col rounded-[14px] bg-white p-5 ring-1 ring-zinc-200 transition-shadow duration-200 hover:ring-blue-400 motion-reduce:transition-none"
						>
							<span
								aria-hidden="true"
								className="mb-3.5 grid size-[2.125rem] place-items-center rounded-[10px] bg-blue-50 text-blue-800 ring-1 ring-blue-200"
							>
								<Icon className="size-4" />
							</span>
							<h3 className="text-[0.96875rem] leading-6 font-semibold text-ink">{tool.title}</h3>
							<p className="mt-1.5 mb-3.5 flex-1 text-[0.84375rem] leading-[1.5] text-pretty text-zinc-600">
								{tool.text}
							</p>
							<More link={tool.link} className="text-[0.8125rem]" />
						</Card>
					</li>
				);
			})}
		</ul>
	);
}

const FACTS: { value: string; label: string }[] = [
	{ value: String(TOOL_COUNT), label: "AI tools tracked today" },
	{
		value: `$${usdPerThousandAnswers(TOP_PLAN).toFixed(2)}`,
		label: `for every 1,000 AI answers on ${TOP_PLAN.name}`,
	},
	{ value: `${TRIAL.days} days`, label: "free trial, cancel any time" },
	{ value: "Unlimited", label: "team members on every plan" },
];

/** Four facts about the product on one white strip. */
export function FactStrip() {
	return (
		<section className={`${PANEL} pb-2`}>
			<Page>
				<ul className="grid grid-cols-2 rounded-[18px] bg-white ring-1 ring-zinc-200 lg:grid-cols-4">
					{FACTS.map((fact) => (
						<li
							key={fact.label}
							className="border-zinc-200 p-4 max-lg:odd:border-r max-lg:[&:nth-child(-n+2)]:border-b sm:p-6 lg:border-r lg:last:border-r-0"
						>
							<p className="text-[1.5rem] leading-none font-semibold tracking-[-0.02em] text-ink sm:text-[1.875rem]">
								{fact.value}
							</p>
							<p className="mt-2 text-[0.84375rem] leading-[1.45] text-zinc-600">{fact.label}</p>
						</li>
					))}
				</ul>
			</Page>
		</section>
	);
}

const SUMMARY = `flex cursor-pointer list-none items-start justify-between gap-5 rounded-sm py-5 text-[1.0625rem] leading-[1.4] font-semibold text-ink select-none [&::-webkit-details-marker]:hidden ${FOCUS}`;

/** A team's questions: the head and where else to ask on the left, the questions on the right with the first one open. */
export function FaqSplit({ title, items }: { title: string; items: FaqItem[] }) {
	if (items.length === 0) return null;
	return (
		<section id="questions" className={`${PANEL} ${PANEL_PAD}`}>
			<Page className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[22.5rem_minmax(0,1fr)] lg:gap-14">
				<div className="min-w-0">
					<p className={KICKER}>FAQ</p>
					<h2 className={`${HEADING} mt-3 text-ink`}>{title}</h2>
					<p className={`${BODY} mt-3.5 text-zinc-600`}>
						Something else on your mind?{" "}
						<Link to="/support" className={`${LINK} text-ink`}>
							Write to us
						</Link>{" "}
						or{" "}
						<Link to="/pricing" className={`${LINK} text-ink`}>
							see the prices
						</Link>
						.
					</p>
				</div>
				<div className="min-w-0 border-b border-zinc-200">
					{items.map((item, index) => (
						<details key={item.question} open={index === 0} className="group border-t border-zinc-200">
							<summary className={SUMMARY}>
								{item.question}
								<span aria-hidden="true" className="mt-0.5 shrink-0 text-blue-800">
									<Plus className="size-5 group-open:hidden" />
									<Minus className="hidden size-5 group-open:block" />
								</span>
							</summary>
							<p className="-mt-1.5 max-w-[42.5rem] pb-5 text-[0.9375rem] leading-[1.65] text-pretty text-zinc-600">
								{item.answer}
							</p>
						</details>
					))}
				</div>
			</Page>
		</section>
	);
}
