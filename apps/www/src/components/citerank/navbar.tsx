import { Link, useLocation } from "@tanstack/react-router";
import { cloudAppUrl, cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { MENU_NOTES } from "@/data/menu-notes";
import { type AiTool, allTools, TOP_PLAN, toolsOnSale, usd, usdPerThousandAnswers } from "@/data/product";
import { GLOSSARY_PATH } from "@/lib/glossary-paths";
import { trackEvent } from "@/lib/posthog";
import { PRICE_LINE, SIGN_UP_BUTTON, TRIAL_BUTTON } from "@/lib/sign-up";
import { type MenuGroup, type MenuLink, REPORT_LINK, type SiteMenu, useSiteMenu } from "@/lib/site-menu";
import { SignUpButton } from "./signup-panel";
import { AppLogo, appIconId } from "./v2/app-logo";
import { ACTION, ACTION_SM, SoonTag, WRAP } from "./v2/kit";

const SIGN_IN_URL = cloudAppUrl("marketing-nav");
const SIGN_UP_URL = cloudSignupUrl("marketing-nav");

const PRICING: MenuLink = { href: "/pricing", label: "Pricing" };
const COST = usd(Number(usdPerThousandAnswers(TOP_PLAN).toFixed(2)));

type SectionId = "why" | "platform" | "solutions" | "industries" | "resources";

interface Section {
	id: SectionId;
	label: string;
	/** A shorter name for the bar where the full one does not fit beside the others. */
	short?: string;
	/** The section's own pages, listed before its groups in the phone menu. */
	index: MenuLink[];
	groups: MenuGroup[];
	/** The pages that mark the section as the current one, where that is fewer than every page it links. */
	own?: string[];
}

const WHY_POINTS: MenuLink[] = [
	{
		href: "/ai-visibility-methodology",
		label: "Numbers you can check",
		about: "Real AI answers every day, with the formulas shown.",
	},
	{
		href: "/actionable-ai-visibility",
		label: "A list of what to do",
		about: "Ranked actions, drafted by agents for you.",
	},
	{
		href: "/features/ai-traffic-analytics",
		label: "Results you can see",
		about: "Visits from AI tools, measured over time.",
	},
	{ href: "/pricing", label: "Best value", about: `${COST} for every 1,000 AI answers on ${TOP_PLAN.name}.` },
];

/* Pages the platform panel lists beside the feature pages of its last column. */
const CONNECT_LINKS: MenuLink[] = [
	{ href: "/integration", label: "Integrations" },
	{ href: "/docs/api/mcp", label: "MCP" },
	{ href: "/docs/api", label: "API" },
];

const RESOURCE_GROUPS: MenuGroup[] = [
	{
		heading: "Learn",
		links: [
			{ href: "/answer-engine-optimization", label: "What is AEO?" },
			{ href: "/generative-engine-optimization", label: "What is GEO?" },
			{ href: "/ai-search", label: "AI search guides" },
			{ href: GLOSSARY_PATH, label: "Glossary" },
			{ href: "/statistics", label: "AI search statistics" },
		],
	},
	{
		heading: "Docs and help",
		links: [
			{ href: "/docs", label: "Documentation" },
			{ href: "/docs/api", label: "API reference" },
			{ href: "/integration", label: "Integrations" },
			{ href: "/support", label: "Support" },
			{ href: "/blog", label: "Blog" },
		],
	},
	{
		heading: "Compare and company",
		links: [
			{ href: "/compare", label: "CiteRank.com vs other tools" },
			{ href: "/ai-visibility-tools", label: "Tool directory" },
			{ href: "/ai-visibility-tools/compare", label: "Compare tools" },
			{ href: "/about", label: "About" },
		],
	},
];

/* The industries in three columns. One the lists do not name goes under the last, so a new page is never left out. */
const INDUSTRY_COLUMNS: { heading: string; slugs: string[] }[] = [
	{
		heading: "Regulated fields",
		slugs: ["healthcare", "financial-services-banking", "legal-services", "education-edtech"],
	},
	{
		heading: "Technology and consumer",
		slugs: ["saas-technology", "ai-startups-companies", "ecommerce-retail", "consumer-brands-cpg"],
	},
	{
		heading: "Makers, property and travel",
		slugs: ["manufacturing-industrial", "automotive-mobility", "real-estate", "travel-hospitality"],
	},
];

function industryGroups(links: MenuLink[]): MenuGroup[] {
	if (links.length === 0) return [];
	const placed = new Set(INDUSTRY_COLUMNS.flatMap((column) => column.slugs.map((slug) => `/industries/${slug}`)));
	const groups = INDUSTRY_COLUMNS.map((column) => ({
		heading: column.heading,
		links: column.slugs.flatMap((slug) => links.filter((link) => link.href === `/industries/${slug}`)),
	}));
	groups[groups.length - 1]?.links.push(...links.filter((link) => !placed.has(link.href)));
	return groups;
}

/* One line under a column's name, by the name. */
const COLUMN_NOTES: Record<string, string> = {
	Analytics: "Real AI answers, measured.",
	"Built for action": "From what you see to what you ship.",
	"Agentic AI": "Agents, skills and your own data.",
	"For teams": "Every team has a part in AI visibility.",
	"Use cases": "The jobs CiteRank.com is used for.",
};

function sections(menu: SiteMenu): Section[] {
	return [
		{
			id: "why",
			label: "Why CiteRank.com",
			short: "Why us",
			index: [{ href: "/why-citerank", label: "Why CiteRank.com" }],
			groups: [{ heading: "What you get", links: WHY_POINTS }],
			own: ["/why-citerank", "/ai-visibility-methodology", "/actionable-ai-visibility"],
		},
		{
			id: "platform",
			label: "Platform",
			index: [
				{ href: "/platform", label: "Platform overview" },
				{ href: "/features", label: "All features" },
			],
			groups: menu.platform,
		},
		{
			id: "solutions",
			label: "Solutions",
			index: [{ href: "/solutions", label: "All solutions" }],
			groups: menu.solutions,
		},
		{
			id: "industries",
			label: "Industries",
			index: [{ href: "/industries", label: "All industries" }],
			groups: industryGroups(menu.industries),
		},
		{
			id: "resources",
			label: "Resources",
			index: [REPORT_LINK],
			groups: RESOURCE_GROUPS,
		},
	];
}

function sectionPaths(section: Section) {
	return section.own ?? [...section.index, ...section.groups.flatMap((group) => group.links)].map((link) => link.href);
}

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust";
const NAV_ITEM = `inline-flex h-9 items-center gap-1 rounded-md px-2.5 text-sm xl:px-3 font-medium whitespace-nowrap text-zinc-600 transition-colors duration-200 hover:text-zinc-950 aria-[current=page]:text-zinc-950 ${FOCUS}`;
const BAR_BUTTON = `inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-sm font-medium leading-none whitespace-nowrap transition-colors duration-200 ${FOCUS}`;
/* The home page's measure. An inner page asks for the wide one, so the bar lines up with its wider content. */
const NARROW = "mx-auto w-full max-w-6xl px-4 md:px-6";
const NARROW_PAD = "px-4 md:px-6";
/* Between 1024 and 1280 wide the bar keeps less room at its sides than the page does, or its last buttons would not fit. */
const WIDE_PAD = "px-4 sm:px-6 lg:px-8 xl:px-16";
const WIDE_BAR = `mx-auto w-full max-w-[1440px] ${WIDE_PAD}`;
const MENU_LINK = `block rounded-md px-2 py-2 text-[0.9375rem] leading-snug font-medium text-zinc-700 transition-colors duration-200 hover:bg-paper-2 hover:text-ink aria-[current=page]:text-blue-700 ${FOCUS}`;
const INDEX_LINK = `inline-flex items-center gap-1.5 rounded-md py-1.5 text-[0.9375rem] font-medium text-blue-700 transition-colors duration-200 hover:text-blue-800 aria-[current=page]:text-ink ${FOCUS}`;
const GROUP_HEADING = "px-2 text-[0.875rem] text-zinc-500";
const ICON_BUTTON = `inline-flex size-11 items-center justify-center rounded-full transition-colors duration-200 ${FOCUS}`;

const PILL = "inline-flex h-6 items-center rounded-full bg-zinc-100 px-2.5 text-[0.75rem] font-medium text-zinc-800";
const NOTE = "text-[0.8125rem] leading-snug text-zinc-600";
const ITEM = `group block rounded-lg px-2 py-1.5 transition-colors duration-200 hover:bg-paper-2 ${FOCUS}`;
const ITEM_NAME = "block text-[0.9375rem] leading-snug font-semibold text-ink group-aria-[current=page]:text-blue-700";
const ARROW_LINK = `inline-flex items-center gap-1.5 rounded-sm text-[0.875rem] font-medium text-blue-700 transition-colors duration-200 hover:text-blue-800 ${FOCUS}`;
const BOX =
	"overflow-y-auto rounded-2xl bg-white p-6 shadow-[0_24px_48px_-24px_rgb(26_25_23/0.28)] ring-1 ring-zinc-200";

function isUnder(pathname: string, href: string) {
	return pathname === href || pathname.startsWith(`${href}/`);
}

function MenuIcon({ open }: { open: boolean }) {
	const line =
		"absolute left-0 top-1/2 -mt-px h-0.5 w-5 rounded-full bg-current transition-transform duration-200 ease-out";
	return (
		<span aria-hidden="true" className="relative block size-5">
			<span className={`${line} ${open ? "rotate-45" : "-translate-y-1.5"}`} />
			<span className={`${line} ${open ? "-rotate-45" : "translate-y-1.5"}`} />
		</span>
	);
}

/* A page in a panel: its name, and one line about it where the page has one. */
function Item({ link, pathname, bare = false }: { link: MenuLink; pathname: string; bare?: boolean }) {
	const note = bare ? undefined : (link.about ?? MENU_NOTES[link.href]);
	return (
		<a href={link.href} aria-current={isUnder(pathname, link.href) ? "page" : undefined} className={ITEM}>
			<span className={ITEM_NAME}>
				{link.label}
				{link.soon ? <SoonTag className="ml-1" /> : null}
			</span>
			{note ? <span className={`mt-0.5 block ${NOTE}`}>{note}</span> : null}
		</a>
	);
}

function Column({
	heading,
	links,
	pathname,
	bare = false,
	listClassName = "",
	className = "",
	children,
}: {
	heading: string;
	links: MenuLink[];
	pathname: string;
	/** Names alone, for a long list. */
	bare?: boolean;
	listClassName?: string;
	className?: string;
	/** A link under the list. */
	children?: ReactNode;
}) {
	const about = COLUMN_NOTES[heading];
	return (
		<div className={`min-w-0 ${className}`}>
			<p className={PILL}>{heading}</p>
			{about ? <p className={`mt-2 px-2 ${NOTE}`}>{about}</p> : null}
			<ul className={`mt-2 ${listClassName}`}>
				{links.map((link) => (
					<li key={link.href} className="break-inside-avoid">
						<Item link={link} pathname={pathname} bare={bare} />
					</li>
				))}
			</ul>
			{children}
		</div>
	);
}

interface CardSpec {
	label: string;
	title: string;
	text: string;
	/** A photo of the app, fetched once the panel has been opened. */
	picture: string;
	ticks?: string[];
	action: { href: string; label: string; filled?: boolean; event?: string };
}

function Card({ card, seen, className = "" }: { card: CardSpec; seen: boolean; className?: string }) {
	const { action } = card;
	return (
		<div className={`flex min-w-0 flex-col rounded-xl p-4 ring-1 ring-zinc-200 ${className}`}>
			<p className={`self-start ${PILL}`}>{card.label}</p>
			<p className="mt-3 text-[1.0625rem] leading-snug font-semibold text-pretty text-ink">{card.title}</p>
			<p className={`mt-1 text-pretty ${NOTE}`}>{card.text}</p>
			<div className="mt-3 aspect-[2/1] overflow-hidden rounded-lg bg-zinc-100 ring-1 ring-zinc-200">
				{seen ? (
					<img
						src={card.picture}
						alt=""
						width={1120}
						height={560}
						loading="lazy"
						decoding="async"
						className="size-full object-cover object-left-top"
					/>
				) : null}
			</div>
			{card.ticks ? (
				<ul className="mt-3 space-y-1.5">
					{card.ticks.map((tick) => (
						<li key={tick} className={`flex gap-2 ${NOTE}`}>
							<Check className="mt-0.5 size-3.5 shrink-0 text-blue-600" aria-hidden="true" />
							{tick}
						</li>
					))}
				</ul>
			) : null}
			<div className="mt-auto pt-4">
				<a
					href={action.href}
					onClick={action.event ? () => trackEvent("signup_click", { from: action.event }) : undefined}
					className={action.filled ? `${ACTION_SM} w-full` : ARROW_LINK}
				>
					{action.label}
					<ArrowRight className="size-3.5" aria-hidden="true" />
				</a>
			</div>
		</div>
	);
}

const WHY_CARD: CardSpec = {
	label: "Why CiteRank.com",
	title: "See the answer behind every number",
	text: "From the first AI answer to the visits it brings.",
	picture: "/product/detail-visibility.webp",
	action: { href: "/why-citerank", label: "Why CiteRank.com" },
};

const BRAND_CARD: CardSpec = {
	label: "For brands",
	title: "Know what AI says about you",
	text: "Track, understand and improve how AI tools answer about your brand.",
	picture: "/product/detail-actions.webp",
	ticks: [`${toolsOnSale().length} AI tools tracked daily`, "Answers turned into ranked actions", PRICE_LINE],
	action: { href: SIGN_UP_URL, label: TRIAL_BUTTON, filled: true, event: "nav-brands" },
};

const AGENCY_CARD: CardSpec = {
	label: "For agencies",
	title: "Run AI visibility for every client",
	text: "Tracking, reports and actions for each brand you look after.",
	picture: "/product/detail-competitors.webp",
	ticks: [
		"Unlimited team members on every plan",
		`Reports under your own name on ${TOP_PLAN.name}`,
		"Roles and menu access for each person",
	],
	action: { href: "/solutions/agencies", label: "See how agencies use it" },
};

const INDUSTRY_CARD: CardSpec = {
	label: "AI visibility by industry",
	title: "Be the name AI gives in your field",
	text: "What buyers ask, and who gets named.",
	picture: "/product/detail-mentions.webp",
	action: { href: "/industries", label: "All industries" },
};

const REPORT_CARD: CardSpec = {
	label: "Free report",
	title: "Is AI naming your brand?",
	text: "A four-page report on your brand, sent by email.",
	picture: "/product/detail-citations.webp",
	action: { href: REPORT_LINK.href, label: "Get the free report" },
};

function WhyPanel({ pathname, seen }: { pathname: string; seen: boolean }) {
	return (
		<div className="grid max-w-[46rem] grid-cols-[16rem_minmax(0,1fr)] gap-6">
			<Card card={WHY_CARD} seen={seen} />
			<div className="flex min-w-0 flex-col">
				<ul>
					{WHY_POINTS.map((link) => (
						<li key={link.href}>
							<Item link={link} pathname={pathname} />
						</li>
					))}
				</ul>
				<a href="/ai-visibility-cost-calculator" className={`mt-2 ml-2 self-start ${ARROW_LINK}`}>
					Work out your cost for 1,000 AI answers
					<ArrowRight className="size-3.5" aria-hidden="true" />
				</a>
				<div className="mt-auto pt-4">
					<div className="flex items-center justify-between gap-4 rounded-xl bg-zinc-100 p-4">
						<div className="min-w-0">
							<p className="text-[0.9375rem] leading-snug font-semibold text-ink">Try CiteRank.com on your brand</p>
							<p className={`mt-0.5 ${NOTE}`}>{PRICE_LINE}</p>
						</div>
						<a
							href={SIGN_UP_URL}
							onClick={() => trackEvent("signup_click", { from: "nav-why" })}
							className={`${ACTION_SM} shrink-0`}
						>
							{SIGN_UP_BUTTON}
							<ArrowRight className="size-3.5" aria-hidden="true" />
						</a>
					</div>
				</div>
			</div>
		</div>
	);
}

function ToolMark({ tool, className }: { tool: AiTool; className: string }) {
	return (
		<span
			aria-hidden="true"
			className={`grid shrink-0 place-items-center rounded-lg bg-white text-[0.8125rem] font-semibold text-zinc-700 ring-1 ring-zinc-200 ${className}`}
		>
			{tool.icon ? <AppLogo id={appIconId(tool.icon)} className="size-[55%]" /> : tool.label.charAt(0)}
		</span>
	);
}

/* Every AI tool with its own tracker page: the first few large, the rest in a grid, the ones not running yet marked. */
function Trackers({ trackers, pathname }: { trackers: SiteMenu["trackers"]; pathname: string }) {
	const listed = allTools().filter((tool) => trackers[tool.id]);
	const lead = toolsOnSale()
		.filter((tool) => tool.icon && trackers[tool.id])
		.slice(0, 5);
	const rest = listed.filter((tool) => !lead.includes(tool)).sort((a, b) => Number(a.soon) - Number(b.soon));
	const current = (tool: AiTool) => (isUnder(pathname, trackers[tool.id] ?? "") ? "page" : undefined);

	return (
		<div className="min-w-0 border-l border-zinc-200 pl-5">
			<p className="px-2 text-[0.9375rem] leading-snug font-semibold text-ink">AI visibility trackers</p>
			<p className={`mt-1 px-2 ${NOTE}`}>One tracker for each AI tool.</p>
			<ul className="mt-2">
				{lead.map((tool) => (
					<li key={tool.id}>
						<a
							href={trackers[tool.id]}
							aria-current={current(tool)}
							className={`${ITEM} flex items-center gap-3 py-1.5`}
						>
							<ToolMark tool={tool} className="size-8" />
							<span className="min-w-0">
								<span className={ITEM_NAME}>{tool.label}</span>
								<span className={`block ${NOTE}`}>Visibility tracker</span>
							</span>
						</a>
					</li>
				))}
			</ul>
			{rest.length > 0 ? (
				<>
					<p className={`mt-3 px-2 ${NOTE}`}>More AI tools</p>
					<ul className="mt-1">
						{rest.map((tool) => (
							<li key={tool.id}>
								<a
									href={trackers[tool.id]}
									aria-current={current(tool)}
									className={`flex items-center gap-2.5 rounded-md px-2 py-1 text-[0.8125rem] leading-snug font-medium whitespace-nowrap text-zinc-700 transition-colors duration-200 hover:bg-paper-2 hover:text-ink aria-[current=page]:text-blue-700 ${FOCUS}`}
								>
									<ToolMark tool={tool} className="size-5 rounded-md text-[0.6875rem]" />
									<span>
										{tool.label}
										{tool.soon ? <SoonTag /> : null}
									</span>
								</a>
							</li>
						))}
					</ul>
				</>
			) : null}
		</div>
	);
}

function PlatformPanel({ menu, pathname }: { menu: SiteMenu; pathname: string }) {
	const trackerPaths = new Set(Object.values(menu.trackers));
	const columns = menu.platform.filter((group) => !group.links.some((link) => trackerPaths.has(link.href)));
	return (
		<div className="grid grid-cols-[repeat(3,minmax(0,1fr))_15.5rem] gap-x-4">
			{columns.map((group, index) => (
				<Column
					key={group.heading}
					heading={group.heading}
					pathname={pathname}
					links={[
						...(index === 0 ? [{ href: "/platform", label: "Platform overview" }] : []),
						...group.links,
						...(index === columns.length - 1 ? CONNECT_LINKS : []),
					]}
				>
					{index === 0 ? (
						<a href="/features" className={`mt-2 ml-2 ${ARROW_LINK}`}>
							All features
							<ArrowRight className="size-3.5" aria-hidden="true" />
						</a>
					) : null}
				</Column>
			))}
			<Trackers trackers={menu.trackers} pathname={pathname} />
		</div>
	);
}

function SolutionsPanel({ menu, pathname, seen }: { menu: SiteMenu; pathname: string; seen: boolean }) {
	const [teams, ...others] = menu.solutions;
	return (
		<div className="grid grid-cols-[12rem_minmax(0,1fr)_15rem] gap-x-6 xl:grid-cols-[12.5rem_minmax(0,1fr)_14rem_14rem]">
			{teams ? (
				<Column
					heading={teams.heading}
					pathname={pathname}
					bare
					links={[{ href: "/solutions", label: "Solutions overview" }, ...teams.links]}
				/>
			) : null}
			<div className="min-w-0">
				{others.map((group) => (
					<Column
						key={group.heading}
						heading={group.heading}
						links={group.links}
						pathname={pathname}
						bare
						listClassName="columns-2 gap-x-2"
					/>
				))}
			</div>
			<Card card={BRAND_CARD} seen={seen} />
			<Card card={AGENCY_CARD} seen={seen} className="max-xl:hidden" />
		</div>
	);
}

function ColumnsPanel({
	groups,
	card,
	pathname,
	seen,
}: {
	groups: MenuGroup[];
	card: CardSpec;
	pathname: string;
	seen: boolean;
}) {
	return (
		<div className="grid grid-cols-[repeat(3,minmax(0,1fr))_15rem] gap-x-4">
			{groups.map((group) => (
				<Column key={group.heading} heading={group.heading} links={group.links} pathname={pathname} />
			))}
			<Card card={card} seen={seen} className="col-start-4" />
		</div>
	);
}

function PanelBody({
	section,
	menu,
	pathname,
	seen,
}: {
	section: Section;
	menu: SiteMenu;
	pathname: string;
	seen: boolean;
}): ReactNode {
	switch (section.id) {
		case "why":
			return <WhyPanel pathname={pathname} seen={seen} />;
		case "platform":
			return <PlatformPanel menu={menu} pathname={pathname} />;
		case "solutions":
			return <SolutionsPanel menu={menu} pathname={pathname} seen={seen} />;
		case "industries":
			return <ColumnsPanel groups={section.groups} card={INDUSTRY_CARD} pathname={pathname} seen={seen} />;
		case "resources":
			return <ColumnsPanel groups={section.groups} card={REPORT_CARD} pathname={pathname} seen={seen} />;
	}
}

/*
 * One section of the bar and its panel. The panel is as wide as the bar, not
 * as its own button, so it cannot run off the side of a narrow window. It
 * opens on hover, on a click and from the keyboard; the bar closes it on
 * Escape and on a click outside.
 */
function DropMenu({
	section,
	menu,
	open,
	pathname,
	pad,
	onOpen,
	onClose,
	onToggle,
}: {
	section: Section;
	menu: SiteMenu;
	open: boolean;
	pathname: string;
	pad: string;
	onOpen: () => void;
	onClose: () => void;
	onToggle: () => void;
}) {
	const root = useRef<HTMLLIElement>(null);
	const [seen, setSeen] = useState(false);
	const panelId = `${section.id}-menu`;
	const current = sectionPaths(section).some((href) => isUnder(pathname, href)) ? "page" : undefined;

	useEffect(() => {
		if (open) setSeen(true);
	}, [open]);

	return (
		<li
			ref={root}
			// The item is as tall as the bar, so the pointer reaches the panel under it without leaving the item.
			className="flex h-14 items-center"
			onMouseEnter={onOpen}
			onMouseLeave={onClose}
			onBlur={(event) => {
				if (!root.current?.contains(event.relatedTarget as Node)) onClose();
			}}
		>
			<button
				type="button"
				data-menu-trigger={section.id}
				aria-expanded={open}
				aria-controls={panelId}
				aria-current={current}
				// A mouse has already opened it by hovering, so its click must not close it again. Only the keyboard toggles.
				onClick={(event) => (event.detail === 0 ? onToggle() : onOpen())}
				className={NAV_ITEM}
			>
				{section.short ? (
					<>
						<span className="xl:hidden">{section.short}</span>
						<span className="max-xl:hidden">{section.label}</span>
					</>
				) : (
					section.label
				)}
				<ChevronDown
					className={`size-4 transition-transform duration-200 ease-out ${open ? "rotate-180" : ""}`}
					aria-hidden="true"
				/>
			</button>
			<div
				id={panelId}
				inert={!open}
				className={`absolute inset-x-0 top-full z-50 pt-2 ${pad} transition-[opacity,transform] duration-200 ease-out ${open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"}`}
			>
				<div className={`max-h-[calc(100vh-5rem)] ${BOX} ${section.id === "why" ? "w-fit" : ""}`}>
					<PanelBody section={section} menu={menu} pathname={pathname} seen={seen} />
				</div>
			</div>
		</li>
	);
}

function GroupLinks({ group, pathname }: { group: MenuGroup; pathname: string }) {
	return (
		<ul className="mt-1">
			{group.links.map((link) => (
				<li key={link.href}>
					<a href={link.href} aria-current={isUnder(pathname, link.href) ? "page" : undefined} className={MENU_LINK}>
						{link.label}
						{link.soon ? <SoonTag className="ml-1" /> : null}
					</a>
				</li>
			))}
		</ul>
	);
}

/*
 * A section in the phone menu: its name in large type, and its pages folded
 * under it until it is opened. The pages are drawn once the menu has been
 * opened: before that they would only repeat every link the bar already holds.
 */
function FoldedSection({ section, pathname, filled }: { section: Section; pathname: string; filled: boolean }) {
	if (!filled) {
		return (
			<p className="font-heading py-4 text-[1.5rem] leading-[1.2] font-bold tracking-[-0.02em] text-ink">
				{section.label}
			</p>
		);
	}
	return (
		<details className="group">
			<summary
				className={`font-heading flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[1.5rem] leading-[1.2] font-bold tracking-[-0.02em] text-ink select-none [&::-webkit-details-marker]:hidden ${FOCUS}`}
			>
				{section.label}
				<ChevronDown
					className="size-6 shrink-0 text-zinc-500 transition-transform duration-200 ease-out group-open:rotate-180"
					aria-hidden="true"
				/>
			</summary>
			<div className="flex flex-col gap-5 pb-6">
				<ul>
					{section.index.map((link) => (
						<li key={link.href}>
							<a href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={INDEX_LINK}>
								{link.label}
								<ArrowRight className="size-3.5" aria-hidden="true" />
							</a>
						</li>
					))}
				</ul>
				{section.groups.map((group) => (
					<div key={group.heading}>
						<p className={GROUP_HEADING}>{group.heading}</p>
						<GroupLinks group={group} pathname={pathname} />
					</div>
				))}
			</div>
		</details>
	);
}

/* A white bar on every page: the wordmark, the five sections with their pages, the price and the one action. */
export function Navbar({ wide = false }: { wide?: boolean } = {}) {
	const wrap = wide ? WRAP : NARROW;
	const pad = wide ? WIDE_PAD : NARROW_PAD;
	const [open, setOpen] = useState(false);
	const [opened, setOpened] = useState(false);
	const [panel, setPanel] = useState<string | null>(null);
	const bar = useRef<HTMLUListElement>(null);
	const pathname = useLocation({ select: (location) => location.pathname });
	const siteMenu = useSiteMenu();
	const menu = sections(siteMenu);

	useEffect(() => {
		if (!open) return;
		const previous = document.documentElement.style.overflow;
		document.documentElement.style.overflow = "hidden";
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => {
			document.documentElement.style.overflow = previous;
			window.removeEventListener("keydown", onKey);
		};
	}, [open]);

	useEffect(() => {
		if (!panel) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key !== "Escape") return;
			// Focus goes back to the section's button, or it would be left on a link that is no longer shown.
			bar.current?.querySelector<HTMLButtonElement>(`[data-menu-trigger="${panel}"]`)?.focus();
			setPanel(null);
		};
		const onPointer = (event: PointerEvent) => {
			if (bar.current && !bar.current.contains(event.target as Node)) setPanel(null);
		};
		window.addEventListener("keydown", onKey);
		document.addEventListener("pointerdown", onPointer);
		return () => {
			window.removeEventListener("keydown", onKey);
			document.removeEventListener("pointerdown", onPointer);
		};
	}, [panel]);

	const current = (href: string) => (isUnder(pathname, href) ? "page" : undefined);

	return (
		<>
			<header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur">
				<nav
					aria-label="Main"
					className={`${wide ? WIDE_BAR : wrap} relative flex h-14 items-center gap-2 min-[480px]:gap-6`}
				>
					<Link to="/" aria-label="CiteRank.com home" className={`flex items-center rounded-md ${FOCUS}`}>
						<Logo className="text-[clamp(1.0625rem,5.2vw,1.25rem)]" />
					</Link>
					<ul ref={bar} className="hidden items-center lg:flex lg:flex-1 lg:pl-4">
						{menu.map((section) => (
							<DropMenu
								key={section.id}
								section={section}
								menu={siteMenu}
								open={panel === section.id}
								pathname={pathname}
								pad={pad}
								onOpen={() => setPanel(section.id)}
								onClose={() => setPanel((value) => (value === section.id ? null : value))}
								onToggle={() => setPanel((value) => (value === section.id ? null : section.id))}
							/>
						))}
						<li className="flex h-14 items-center">
							<a href={PRICING.href} aria-current={current(PRICING.href)} className={NAV_ITEM}>
								{PRICING.label}
							</a>
						</li>
					</ul>
					<div className="ml-auto flex items-center gap-2 lg:ml-0">
						<a
							href={SIGN_IN_URL}
							className={`${BAR_BUTTON} bg-white text-zinc-700 ring-1 ring-zinc-200 hover:bg-zinc-50 hover:ring-zinc-300 max-sm:hidden`}
						>
							Sign in
						</a>
						{/* Below 360px the words would squeeze the logo, so the button leaves the bar; the menu still carries it. */}
						<SignUpButton
							pad={pad}
							className={`${BAR_BUTTON} bg-blue-600 text-white ring-1 ring-blue-600 hover:bg-blue-700`}
							onOpen={() => setPanel(null)}
						/>
						<button
							type="button"
							onClick={() => {
								setOpened(true);
								setOpen((value) => !value);
							}}
							aria-expanded={open}
							aria-controls="site-menu"
							aria-label={open ? "Close menu" : "Open menu"}
							className={`${ICON_BUTTON} text-ink hover:bg-zinc-100 lg:hidden`}
						>
							<MenuIcon open={open} />
						</button>
					</div>
				</nav>
			</header>

			<div
				id="site-menu"
				data-menu={open ? "open" : "closed"}
				inert={!open}
				className={`fixed inset-0 z-50 flex flex-col overflow-y-auto bg-paper transition-opacity duration-200 ease-out lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
			>
				<div className={`${wrap} flex h-14 shrink-0 items-center justify-between`}>
					<Link to="/" aria-label="CiteRank.com home" className={`flex items-center rounded-md ${FOCUS}`}>
						<Logo className="text-[clamp(1.0625rem,5.2vw,1.25rem)]" />
					</Link>
					<button
						type="button"
						onClick={() => setOpen(false)}
						aria-label="Close menu"
						className={`${ICON_BUTTON} text-ink hover:bg-paper-2`}
					>
						<MenuIcon open />
					</button>
				</div>
				<div className={`${wrap} flex flex-1 flex-col py-6`}>
					<ul className="flex flex-col border-b border-zinc-200">
						{menu.map((section, index) => (
							<li
								key={section.id}
								className="cr-menu-link border-t border-zinc-200"
								style={{ transitionDelay: open ? `${index * 40}ms` : "0ms" }}
							>
								<FoldedSection section={section} pathname={pathname} filled={opened} />
							</li>
						))}
						{[PRICING, { href: SIGN_IN_URL, label: "Sign in" }].map((link, index) => (
							<li
								key={link.href}
								className="cr-menu-link border-t border-zinc-200"
								style={{ transitionDelay: open ? `${(menu.length + index) * 40}ms` : "0ms" }}
							>
								<a
									href={link.href}
									aria-current={current(link.href)}
									className={`font-heading block py-4 text-[1.5rem] leading-[1.2] font-bold tracking-[-0.02em] text-ink aria-[current=page]:text-blue-700 ${FOCUS}`}
								>
									{link.label}
								</a>
							</li>
						))}
					</ul>
				</div>
				<div className={`${wrap} shrink-0 pb-8`}>
					<a
						href={SIGN_UP_URL}
						onClick={() => trackEvent("signup_click", { from: "nav-menu" })}
						className={`${ACTION} w-full`}
					>
						Sign up
					</a>
				</div>
			</div>
		</>
	);
}
