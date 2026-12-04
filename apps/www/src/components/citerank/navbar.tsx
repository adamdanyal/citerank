import { Link, useLocation } from "@tanstack/react-router";
import { cloudAppUrl, cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { trackEvent } from "@/lib/posthog";
import { ACTION, WRAP } from "./v2/kit";

const SIGN_IN_URL = cloudAppUrl("marketing-nav");
const SIGN_UP_URL = cloudSignupUrl("marketing-nav");

const LINKS = [
	{ href: "/platform", label: "Platform" },
	{ href: "/features", label: "Features" },
	{ href: "/solutions", label: "Solutions" },
	{ href: "/industries", label: "Industries" },
	{ href: "/pricing", label: "Pricing" },
];

const RESOURCE_GROUPS = [
	{
		heading: "Learn",
		links: [
			{ href: "/answer-engine-optimization", label: "What is AEO?" },
			{ href: "/generative-engine-optimization", label: "What is GEO?" },
			{ href: "/ai-search", label: "AI search guides" },
			{ href: "/glossary", label: "Glossary" },
			{ href: "/statistics", label: "AI search statistics" },
		],
	},
	{
		heading: "Docs and tools",
		links: [
			{ href: "/blog", label: "Blog" },
			{ href: "/docs", label: "Documentation" },
			{ href: "/docs/api", label: "API reference" },
			{ href: "/ai-visibility-tools", label: "Tool directory" },
			{ href: "/ai-visibility-tools/compare", label: "Compare tools" },
			{ href: "/support", label: "Support" },
		],
	},
];

const RESOURCE_PATHS = RESOURCE_GROUPS.flatMap((group) => group.links.map((link) => link.href));

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust";
const NAV_ITEM = `inline-flex h-9 items-center gap-1 rounded-md px-3 text-sm font-medium whitespace-nowrap text-zinc-600 transition-colors duration-200 hover:text-zinc-950 aria-[current=page]:text-zinc-950 ${FOCUS}`;
const BAR_BUTTON = `inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-sm font-medium leading-none whitespace-nowrap transition-colors duration-200 ${FOCUS}`;
/* The home page's measure. An inner page asks for the wide one, so the bar lines up with its wider content. */
const NARROW = "mx-auto w-full max-w-6xl px-4 md:px-6";
const MENU_LINK = `block rounded-md px-2 py-2 text-[0.9375rem] font-medium whitespace-nowrap text-zinc-700 transition-colors duration-200 hover:bg-paper-2 hover:text-ink aria-[current=page]:text-blue-700 ${FOCUS}`;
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

/* Opens on hover, click or the keyboard; closes on Escape, on a click outside, or when focus or the pointer leaves it. */
function ResourcesMenu({ pathname }: { pathname: string }) {
	const [open, setOpen] = useState(false);
	const root = useRef<HTMLLIElement>(null);

	useEffect(() => {
		if (!open) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") setOpen(false);
		};
		const onPointer = (event: PointerEvent) => {
			if (root.current && !root.current.contains(event.target as Node)) setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		document.addEventListener("pointerdown", onPointer);
		return () => {
			window.removeEventListener("keydown", onKey);
			document.removeEventListener("pointerdown", onPointer);
		};
	}, [open]);

	const current = RESOURCE_PATHS.some((href) => isUnder(pathname, href)) ? "page" : undefined;

	return (
		<li
			ref={root}
			className="relative"
			onMouseEnter={() => setOpen(true)}
			onMouseLeave={() => setOpen(false)}
			onBlur={(event) => {
				if (!root.current?.contains(event.relatedTarget as Node)) setOpen(false);
			}}
		>
			<button
				type="button"
				aria-expanded={open}
				aria-controls="resources-menu"
				aria-current={current}
				// A mouse has already opened it by hovering, so its click must not close it again. Only the keyboard toggles.
				onClick={(event) => setOpen(event.detail === 0 ? (value) => !value : true)}
				className={NAV_ITEM}
			>
				Resources
				<ChevronDown
					className={`size-4 transition-transform duration-200 ease-out ${open ? "rotate-180" : ""}`}
					aria-hidden="true"
				/>
			</button>
			<div
				id="resources-menu"
				inert={!open}
				className={`absolute top-full left-0 z-50 pt-2 transition-[opacity,transform] duration-200 ease-out ${open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"}`}
			>
				<div className="grid w-[32rem] grid-cols-2 gap-6 rounded-card bg-paper p-5 shadow-card ring-1 ring-zinc-200">
					{RESOURCE_GROUPS.map((group) => (
						<div key={group.heading}>
							<p className="px-2 text-[0.875rem] text-zinc-500">{group.heading}</p>
							<ul className="mt-1">
								{group.links.map((link) => (
									<li key={link.href}>
										<a
											href={link.href}
											aria-current={isUnder(pathname, link.href) ? "page" : undefined}
											className={MENU_LINK}
										>
											{link.label}
										</a>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>
		</li>
	);
}

/* A white bar on every page: the wordmark, the four places a visitor goes, and the one action. */
export function Navbar({ wide = false }: { wide?: boolean } = {}) {
	const wrap = wide ? WRAP : NARROW;
	const [open, setOpen] = useState(false);
	const pathname = useLocation({ select: (location) => location.pathname });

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

	const current = (href: string) => (isUnder(pathname, href) ? "page" : undefined);

	return (
		<>
			<header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur">
				<nav aria-label="Main" className={`${wrap} flex h-14 items-center gap-2 min-[480px]:gap-6`}>
					<Link to="/" aria-label="CiteRank.com home" className={`flex items-center rounded-md ${FOCUS}`}>
						<Logo className="text-[clamp(1.0625rem,5.2vw,1.25rem)]" />
					</Link>
					<ul className="hidden items-center lg:flex lg:flex-1 lg:pl-4">
						{LINKS.map((link) => (
							<li key={link.href}>
								<a href={link.href} aria-current={current(link.href)} className={NAV_ITEM}>
									{link.label}
								</a>
							</li>
						))}
						<ResourcesMenu pathname={pathname} />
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
							onClick={() => setOpen((value) => !value)}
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
				<div className={`${wrap} flex flex-1 flex-col gap-8 py-6`}>
					<ul className="flex flex-col border-b border-zinc-200">
						{[...LINKS, { href: SIGN_IN_URL, label: "Sign in" }].map((link, index) => (
							<li
								key={link.href}
								className="cr-menu-link border-t border-zinc-200"
								style={{ transitionDelay: open ? `${index * 40}ms` : "0ms" }}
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
					<div
						className="cr-menu-link grid grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] gap-6"
						style={{ transitionDelay: open ? `${(LINKS.length + 1) * 40}ms` : "0ms" }}
					>
						{RESOURCE_GROUPS.map((group) => (
							<div key={group.heading}>
								<p className="px-2 text-[0.875rem] text-zinc-500">{group.heading}</p>
								<ul className="mt-1 flex flex-col">
									{group.links.map((link) => (
										<li key={link.href}>
											<a href={link.href} aria-current={current(link.href)} className={MENU_LINK}>
												{link.label}
											</a>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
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
