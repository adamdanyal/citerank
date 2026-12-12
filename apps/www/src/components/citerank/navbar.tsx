import { Link, useLocation } from "@tanstack/react-router";
import { cloudAppUrl, cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { GLOSSARY_PATH } from "@/lib/glossary-paths";
import { trackEvent } from "@/lib/posthog";
import { HEADER_BUTTON } from "@/lib/sign-up";
import { type MenuLink, REPORT_LINK, useSiteMenu } from "@/lib/site-menu";
import { ACTION, SoonTag, WRAP } from "./v2/kit";

const SIGN_IN_URL = cloudAppUrl("marketing-nav");
const SIGN_UP_URL = cloudSignupUrl("marketing-nav");

const PRICING: MenuLink = { href: "/pricing", label: "Pricing" };

const MENU_PAGE = /^\/(features|solutions|industries)\/./;

/** A link to a feature, solution or industry page is kept only while the site menu lists that page, under the menu's name for it. */
export function useMenuLinks(): (links: MenuLink[]) => MenuLink[] {
	const menu = useSiteMenu();
	const listed = new Map(
		[...menu.platform, ...menu.solutions]
			.flatMap((group) => group.links)
			.concat(menu.industries)
			.map((link) => [link.href, link]),
	);
	return (links) =>
		links.flatMap((link) => {
			if (!MENU_PAGE.test(link.href)) return [link];
			const found = listed.get(link.href);
			return found ? [found] : [];
		});
}

interface Column {
	heading?: string;
	links: MenuLink[];
}

interface Section {
	id: string;
	label: string;
	columns: Column[];
	/** The pages that mark the section as the current one. */
	own: RegExp;
}

const SECTIONS: Section[] = [
	{
		id: "platform",
		label: "Platform",
		columns: [
			{
				links: [
					{ href: "/platform", label: "Platform overview" },
					{ href: "/features/answer-engine-insights", label: "Answer engine insights" },
					{ href: "/features/site-audit", label: "Site audit" },
					{ href: "/features/ai-search-actions-kpis-action-center", label: "Action Center and KPIs" },
					{ href: "/features/agentic-content-editor", label: "Content editor" },
					{ href: "/features/ai-agent-chat", label: "Chat" },
					{ href: "/features/agent-center", label: "Agents" },
					{ href: "/integration", label: "Integrations" },
				],
			},
		],
		own: /^\/(platform(\/|$)|features\/|integration)/,
	},
	{
		id: "solutions",
		label: "Solutions",
		columns: [
			{
				heading: "For teams",
				links: [
					{ href: "/solutions/seo-aeo-teams", label: "SEO and AEO teams" },
					{ href: "/solutions/content-teams", label: "Content teams" },
					{ href: "/solutions/pr-brand-teams", label: "PR and brand teams" },
					{ href: "/solutions/founders", label: "Founders" },
					{ href: "/solutions/growth-teams", label: "Growth teams" },
					{ href: "/solutions/agencies", label: "Agencies" },
					{ href: "/solutions", label: "All solutions" },
				],
			},
			{
				heading: "By industry",
				links: [
					{ href: "/industries/saas-technology", label: "SaaS and technology" },
					{ href: "/industries/ecommerce-retail", label: "E-commerce and retail" },
					{ href: "/industries/healthcare", label: "Healthcare" },
					{ href: "/industries/financial-services-banking", label: "Financial services" },
					{ href: "/industries/legal-services", label: "Legal services" },
					{ href: "/industries/ai-startups-companies", label: "AI companies" },
					{ href: "/industries", label: "All industries" },
				],
			},
		],
		own: /^\/(solutions|industries)(\/|$)/,
	},
	{
		id: "resources",
		label: "Resources",
		columns: [
			{
				links: [
					REPORT_LINK,
					{ href: "/blog", label: "Blog" },
					{ href: GLOSSARY_PATH, label: "Glossary" },
					{ href: "/docs", label: "Documentation" },
					{ href: "/compare", label: "Compare tools" },
					{ href: "/ai-visibility-cost-calculator", label: "Cost calculator" },
					{ href: "/about", label: "About" },
				],
			},
		],
		own: /^\/(ai-visibility-|ai-search|(blog|docs|compare|why-citerank|actionable-ai-visibility|about|free-ai-visibility-report|answer-engine-optimization|generative-engine-optimization|statistics|support)(\/|$))/,
	},
];

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust";
const NAV_ITEM = `inline-flex h-9 items-center gap-1 rounded-md px-2.5 text-sm xl:px-3 font-medium whitespace-nowrap text-zinc-600 transition-colors duration-200 hover:text-zinc-950 aria-[current=page]:text-zinc-950 ${FOCUS}`;
const BAR_BUTTON = `inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-sm font-medium leading-none whitespace-nowrap transition-colors duration-200 ${FOCUS}`;
/* The home page's measure. An inner page asks for the wide one, so the bar lines up with its wider content. */
const NARROW = "mx-auto w-full max-w-6xl px-4 md:px-6";
/* Between 1024 and 1280 wide the bar keeps less room at its sides than the page does, or its last buttons would not fit. */
const WIDE_BAR = "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 xl:px-16";
const MENU_LINK = `block rounded-md px-2 py-2 text-[0.9375rem] leading-snug font-medium whitespace-nowrap text-zinc-700 transition-colors duration-200 hover:bg-paper-2 hover:text-ink aria-[current=page]:text-blue-700 ${FOCUS}`;
const COLUMN_HEADING = "px-2 text-[0.875rem] text-zinc-500";
const ICON_BUTTON = `inline-flex size-11 items-center justify-center rounded-full transition-colors duration-200 ${FOCUS}`;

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

function ColumnLinks({ column, pathname, onFollow }: { column: Column; pathname: string; onFollow?: () => void }) {
	return (
		<div className="min-w-0">
			{column.heading ? <p className={`pt-1 pb-1 ${COLUMN_HEADING}`}>{column.heading}</p> : null}
			<ul>
				{column.links.map((link) => (
					<li key={link.href}>
						<a
							href={link.href}
							aria-current={isUnder(pathname, link.href) ? "page" : undefined}
							onClick={onFollow}
							className={MENU_LINK}
						>
							{link.label}
							{link.soon ? <SoonTag className="ml-1" /> : null}
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}

/*
 * One section of the bar and the small panel under it. It opens on hover, on
 * a click and from the keyboard; the bar closes it on Escape and on a click
 * outside.
 */
function DropMenu({
	section,
	open,
	pathname,
	onOpen,
	onClose,
	onToggle,
}: {
	section: Section;
	open: boolean;
	pathname: string;
	onOpen: () => void;
	onClose: () => void;
	onToggle: () => void;
}) {
	const root = useRef<HTMLLIElement>(null);
	const panelId = `${section.id}-menu`;

	return (
		<li
			ref={root}
			// The item is as tall as the bar, so the pointer reaches the panel under it without leaving the item.
			className="relative flex h-14 items-center"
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
				aria-current={section.own.test(pathname) ? "page" : undefined}
				// A mouse has already opened it by hovering, so its click must not close it again. Only the keyboard toggles.
				onClick={(event) => (event.detail === 0 ? onToggle() : onOpen())}
				className={NAV_ITEM}
			>
				{section.label}
				<ChevronDown
					className={`size-4 transition-transform duration-200 ease-out ${open ? "rotate-180" : ""}`}
					aria-hidden="true"
				/>
			</button>
			<div
				id={panelId}
				inert={!open}
				className={`absolute top-full left-0 z-50 pt-2 transition-[opacity,transform] duration-200 ease-out ${open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"}`}
			>
				<div className="flex w-max gap-x-4 rounded-xl bg-white p-2 shadow-[0_24px_48px_-24px_rgb(26_25_23/0.28)] ring-1 ring-zinc-200">
					{section.columns.map((column) => (
						<ColumnLinks key={column.heading ?? section.id} column={column} pathname={pathname} onFollow={onClose} />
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
			<p className="font-heading py-4 text-[1.5rem] leading-[1.2] font-semibold tracking-[-0.03em] text-ink">
				{section.label}
			</p>
		);
	}
	return (
		<details className="group">
			<summary
				className={`font-heading flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[1.5rem] leading-[1.2] font-semibold tracking-[-0.03em] text-ink select-none [&::-webkit-details-marker]:hidden ${FOCUS}`}
			>
				{section.label}
				<ChevronDown
					className="size-6 shrink-0 text-zinc-500 transition-transform duration-200 ease-out group-open:rotate-180"
					aria-hidden="true"
				/>
			</summary>
			<div className="flex flex-col gap-5 pb-6">
				{section.columns.map((column) => (
					<ColumnLinks key={column.heading ?? section.id} column={column} pathname={pathname} />
				))}
			</div>
		</details>
	);
}

/* A white bar on every page: the wordmark, three sections with their pages, the price and the one action. */
export function Navbar({ wide = false }: { wide?: boolean } = {}) {
	const wrap = wide ? WRAP : NARROW;
	const [open, setOpen] = useState(false);
	const [opened, setOpened] = useState(false);
	const [panel, setPanel] = useState<string | null>(null);
	const bar = useRef<HTMLUListElement>(null);
	const pathname = useLocation({ select: (location) => location.pathname });
	const menuLinks = useMenuLinks();
	const menu = SECTIONS.map((section) => ({
		...section,
		columns: section.columns.map((column) => ({ ...column, links: menuLinks(column.links) })),
	}));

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
								open={panel === section.id}
								pathname={pathname}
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
						<a
							href={SIGN_UP_URL}
							onClick={() => trackEvent("signup_click", { from: "nav" })}
							className={`${BAR_BUTTON} bg-blue-600 text-white ring-1 ring-blue-600 hover:bg-blue-700 max-[359px]:hidden`}
						>
							{HEADER_BUTTON}
							<ArrowRight className="size-3.5 max-sm:hidden" aria-hidden="true" />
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
									className={`font-heading block py-4 text-[1.5rem] leading-[1.2] font-semibold tracking-[-0.03em] text-ink aria-[current=page]:text-blue-700 ${FOCUS}`}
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
						{HEADER_BUTTON}
					</a>
				</div>
			</div>
		</>
	);
}
