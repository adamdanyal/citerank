import { Link, useLocation } from "@tanstack/react-router";
import { cloudAppUrl, cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { GLOSSARY_PATH } from "@/lib/glossary-paths";
import { trackEvent } from "@/lib/posthog";
import { type MenuGroup, type MenuLink, REPORT_LINK, type SiteMenu, useSiteMenu } from "@/lib/site-menu";
import { ACTION, SoonTag, WRAP } from "./v2/kit";

const SIGN_IN_URL = cloudAppUrl("marketing-nav");
const SIGN_UP_URL = cloudSignupUrl("marketing-nav");

const PRICING: MenuLink = { href: "/pricing", label: "Pricing" };

/** A group of links in a panel. A long group runs down two or three columns. */
type PanelGroup = MenuGroup & { columns?: 2 | 3 };

interface Section {
	id: string;
	label: string;
	/** A shorter name for the bar where the full one does not fit beside the others. */
	short?: string;
	/** One line under the section's name in its panel. */
	about: string;
	/** The section's own pages, listed before its groups. */
	index: MenuLink[];
	groups: PanelGroup[];
	/** The panel's columns on a wide screen: the section's own column, then one for each group. */
	layout: string;
}

const RESOURCE_GROUPS: PanelGroup[] = [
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
		heading: "Docs and tools",
		links: [
			REPORT_LINK,
			{ href: "/blog", label: "Blog" },
			{ href: "/docs", label: "Documentation" },
			{ href: "/docs/api", label: "API reference" },
			{ href: "/integration", label: "Integrations" },
			{ href: "/compare", label: "CiteRank.com vs other tools" },
			{ href: "/ai-visibility-tools", label: "Tool directory" },
			{ href: "/ai-visibility-tools/compare", label: "Compare tools" },
			{ href: "/support", label: "Support" },
		],
	},
];

function sections(menu: SiteMenu): Section[] {
	return [
		{
			id: "why",
			label: "Why CiteRank.com",
			short: "Why us",
			about: "How the numbers are collected, and how they turn into work.",
			index: [{ href: "/why-citerank", label: "Why CiteRank.com" }],
			groups: [
				{
					heading: "Numbers you can check",
					links: [{ href: "/ai-visibility-methodology", label: "How we collect AI answers" }],
				},
				{
					heading: "From data to done",
					links: [{ href: "/actionable-ai-visibility", label: "How answers turn into actions" }],
				},
				{ heading: "Company", links: [{ href: "/about", label: "About" }] },
			],
			layout: "grid-cols-[11rem_repeat(3,minmax(0,14rem))] xl:grid-cols-[14rem_repeat(3,minmax(0,14rem))]",
		},
		{
			id: "platform",
			label: "Platform",
			about: "Tracking, analytics, a ranked list of work and AI agents in one place.",
			index: [
				{ href: "/platform", label: "Platform overview" },
				{ href: "/features", label: "All features" },
			],
			groups: menu.platform,
			layout: "grid-cols-[11rem_repeat(4,minmax(0,1fr))] xl:grid-cols-[14rem_repeat(4,minmax(0,1fr))]",
		},
		{
			id: "solutions",
			label: "Solutions",
			about: "How each team uses CiteRank.com, and the jobs it is used for.",
			index: [{ href: "/solutions", label: "All solutions" }],
			groups: menu.solutions.map((group): PanelGroup => (group.links.length > 10 ? { ...group, columns: 2 } : group)),
			layout: "grid-cols-[11rem_minmax(0,1fr)_minmax(0,2fr)] xl:grid-cols-[14rem_minmax(0,1fr)_minmax(0,2fr)]",
		},
		{
			id: "industries",
			label: "Industries",
			about: "What buyers ask AI in your field, and how to be named in the answers.",
			index: [{ href: "/industries", label: "All industries" }],
			groups: menu.industries.length > 0 ? [{ heading: "By industry", links: menu.industries, columns: 3 }] : [],
			layout: "grid-cols-[11rem_minmax(0,1fr)] xl:grid-cols-[14rem_minmax(0,1fr)]",
		},
		{
			id: "resources",
			label: "Resources",
			about: "Guides, documentation and tools for AI search.",
			index: [],
			groups: RESOURCE_GROUPS,
			layout: "grid-cols-[11rem_repeat(2,minmax(0,16rem))] xl:grid-cols-[14rem_repeat(2,minmax(0,16rem))]",
		},
	];
}

function sectionPaths(section: Section) {
	return [...section.index, ...section.groups.flatMap((group) => group.links)].map((link) => link.href);
}

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust";
const NAV_ITEM = `inline-flex h-9 items-center gap-1 rounded-md px-3 text-sm font-medium whitespace-nowrap text-zinc-600 transition-colors duration-200 hover:text-zinc-950 aria-[current=page]:text-zinc-950 ${FOCUS}`;
const BAR_BUTTON = `inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-sm font-medium leading-none whitespace-nowrap transition-colors duration-200 ${FOCUS}`;
/* The home page's measure. An inner page asks for the wide one, so the bar lines up with its wider content. */
const NARROW = "mx-auto w-full max-w-6xl px-4 md:px-6";
const NARROW_PAD = "px-4 md:px-6";
const WIDE_PAD = "px-4 sm:px-6 lg:px-16";
const MENU_LINK = `block rounded-md px-2 py-2 text-[0.9375rem] leading-snug font-medium text-zinc-700 transition-colors duration-200 hover:bg-paper-2 hover:text-ink aria-[current=page]:text-blue-700 ${FOCUS}`;
const INDEX_LINK = `inline-flex items-center gap-1.5 rounded-md py-1.5 text-[0.9375rem] font-medium text-blue-700 transition-colors duration-200 hover:text-blue-800 aria-[current=page]:text-ink ${FOCUS}`;
const GROUP_HEADING = "px-2 text-[0.875rem] text-zinc-500";
const ICON_BUTTON = `inline-flex size-11 items-center justify-center rounded-full transition-colors duration-200 ${FOCUS}`;
const COLUMNS = { 2: "columns-2 gap-x-4", 3: "columns-3 gap-x-4" };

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

function GroupLinks({ group, pathname }: { group: PanelGroup; pathname: string }) {
	return (
		<ul className={`mt-1 ${group.columns ? COLUMNS[group.columns] : ""}`}>
			{group.links.map((link) => (
				<li key={link.href} className="break-inside-avoid">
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
 * One section of the bar and its panel. The panel is as wide as the bar, not
 * as its own button, so it cannot run off the side of a narrow window. It
 * opens on hover, on a click and from the keyboard; the bar closes it on
 * Escape and on a click outside.
 */
function DropMenu({
	section,
	open,
	pathname,
	pad,
	onOpen,
	onClose,
	onToggle,
}: {
	section: Section;
	open: boolean;
	pathname: string;
	pad: string;
	onOpen: () => void;
	onClose: () => void;
	onToggle: () => void;
}) {
	const root = useRef<HTMLLIElement>(null);
	const panelId = `${section.id}-menu`;
	const current = sectionPaths(section).some((href) => isUnder(pathname, href)) ? "page" : undefined;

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
				<div
					className={`grid max-h-[calc(100vh-5rem)] gap-x-6 gap-y-6 overflow-y-auto rounded-card bg-paper p-6 shadow-card ring-1 ring-zinc-200 ${section.layout}`}
				>
					<div className="min-w-0">
						<p className="font-heading text-[1.125rem] leading-tight font-bold text-ink">{section.label}</p>
						<p className="mt-2 text-[0.875rem] leading-[1.5] text-pretty text-zinc-600">{section.about}</p>
						<ul className="mt-3">
							{section.index.map((link) => (
								<li key={link.href}>
									<a href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={INDEX_LINK}>
										{link.label}
										<ArrowRight className="size-3.5" aria-hidden="true" />
									</a>
								</li>
							))}
						</ul>
					</div>
					{section.groups.map((group) => (
						<div key={group.heading} className="min-w-0">
							<p className={GROUP_HEADING}>{group.heading}</p>
							<GroupLinks group={group} pathname={pathname} />
						</div>
					))}
				</div>
			</div>
		</li>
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
						<GroupLinks group={{ ...group, columns: undefined }} pathname={pathname} />
					</div>
				))}
			</div>
		</details>
	);
}

/* A white bar on every page: the wordmark, the four sections with their pages, the price and the one action. */
export function Navbar({ wide = false }: { wide?: boolean } = {}) {
	const wrap = wide ? WRAP : NARROW;
	const pad = wide ? WIDE_PAD : NARROW_PAD;
	const [open, setOpen] = useState(false);
	const [opened, setOpened] = useState(false);
	const [panel, setPanel] = useState<string | null>(null);
	const bar = useRef<HTMLUListElement>(null);
	const pathname = useLocation({ select: (location) => location.pathname });
	const menu = sections(useSiteMenu());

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
				<nav aria-label="Main" className={`${wrap} relative flex h-14 items-center gap-2 min-[480px]:gap-6`}>
					<Link to="/" aria-label="CiteRank.com home" className={`flex items-center rounded-md ${FOCUS}`}>
						<Logo className="text-[clamp(1.0625rem,5.2vw,1.25rem)]" />
					</Link>
					<ul ref={bar} className="hidden items-center lg:flex lg:flex-1 lg:pl-4">
						{menu.map((section) => (
							<DropMenu
								key={section.id}
								section={section}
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
						<a
							href={SIGN_UP_URL}
							onClick={() => trackEvent("signup_click", { from: "nav" })}
							// Below 360px the words would squeeze the logo, so the button leaves the bar; the menu still carries it.
							className={`${BAR_BUTTON} bg-blue-600 text-white ring-1 ring-blue-600 hover:bg-blue-700 max-[359px]:hidden`}
						>
							Sign up
							<ArrowRight className="size-3.5" aria-hidden="true" />
						</a>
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
