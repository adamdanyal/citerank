import { cloudAppUrl, cloudSignupUrl } from "@workspace/config/referrals";
import { openCookiePreferences } from "@workspace/ui/lib/cookie-consent";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { SoonTag, WRAP } from "@/components/citerank/v2/kit";
import { Logo } from "@/components/logo";
import { type AiTool, allTools, ENTRY_PLAN, usd } from "@/data/product";
import { externalRel } from "@/lib/external-link";
import { GLOSSARY_PATH } from "@/lib/glossary-paths";
import { type MenuLink, REPORT_LINK, type SiteMenu, useSiteMenu } from "@/lib/site-menu";
import { SOCIALS } from "@/lib/socials";

/** `lead` marks the page that lists the rest of its group, set in a stronger weight at the head of it. */
type FooterLink = MenuLink & { external?: boolean; lead?: boolean };
type Group = { heading?: string; links: FooterLink[] };
type Column = { heading: string; groups: Group[] };

const OWNER = "Danx Digital Limited";

const TRADEMARKS = [
	{ name: "CiteRank", number: "UK00004430998" },
	{ name: "CiteRank.com", number: "UK00004399266" },
];

const legalLinks = [
	{ label: "Terms", href: "/legal/terms" },
	{ label: "Privacy", href: "/legal/privacy" },
	{ label: "Cookies", href: "/legal/cookies" },
	{ label: "Subprocessors", href: "/legal/subprocessors" },
	{ label: "Acceptable use", href: "/legal/acceptable-use" },
];

const SIGN_UP_URL = cloudSignupUrl("marketing-cta");
const SIGN_IN_URL = cloudAppUrl("marketing-cta");

const WHY: FooterLink[] = [
	{ label: "Why CiteRank.com", href: "/why-citerank", lead: true },
	{ label: "How we collect AI answers", href: "/ai-visibility-methodology" },
	{ label: "From data to done", href: "/actionable-ai-visibility" },
	{ label: "Measured results", href: "/ai-visibility-results" },
	{ label: "Cost per AI answer", href: "/ai-visibility-cost-calculator" },
];

const OVERVIEW: FooterLink[] = [{ label: "Platform overview", href: "/platform", lead: true }];

const LEARN: FooterLink[] = [
	REPORT_LINK,
	{ label: "Blog", href: "/blog" },
	{ label: "What is AEO?", href: "/answer-engine-optimization" },
	{ label: "What is GEO?", href: "/generative-engine-optimization" },
	{ label: "AI visibility glossary", href: GLOSSARY_PATH },
	{ label: "AI search guides", href: "/ai-search" },
	{ label: "AI search statistics", href: "/statistics" },
];

const BUILD: FooterLink[] = [
	{ label: "Documentation", href: "/docs" },
	{ label: "API reference", href: "/docs/api" },
	{ label: "Integrations", href: "/integration" },
	{ label: "llms.txt", href: "/llms.txt" },
];

const COMPANY: FooterLink[] = [
	{ label: "About", href: "/about" },
	{ label: "Pricing", href: "/pricing" },
	{ label: "Support", href: "/support" },
	{ label: "Status", href: "https://status.citerank.com/", external: true },
];

const COMPARE_LEADS: FooterLink[] = [
	{ label: "All comparisons", href: "/compare", lead: true },
	{ label: "Tool directory", href: "/ai-visibility-tools" },
	{ label: "Compare tools", href: "/ai-visibility-tools/compare" },
];

const ACCOUNT: FooterLink[] = [
	{ label: "Sign up", href: SIGN_UP_URL },
	{ label: "Sign in", href: SIGN_IN_URL },
];

/* A list read from the site's own pages is left out, with the links that lead it, while it has no page. */
function listed(heading: string, leads: FooterLink[], pages: MenuLink[]): Group[] {
	return pages.length > 0 ? [{ heading, links: [...leads, ...pages] }] : [];
}

/* Four columns in the order a visitor reads them: the product and its parts, who it is for, what to read, then the company. The pages of single AI tools stand in their own row under the columns. */
function columns(menu: SiteMenu): Column[] {
	const [teams, useCases] = menu.solutions;
	const trackerPages = new Set(Object.values(menu.trackers));
	const features = menu.platform.flatMap((group) =>
		listed(
			group.heading,
			[],
			group.links.filter((link) => !trackerPages.has(link.href)),
		),
	);
	return [
		{
			heading: "Platform",
			groups: [{ heading: "Why CiteRank.com", links: WHY }, { heading: "Overview", links: OVERVIEW }, ...features],
		},
		{
			heading: "Solutions",
			groups: [
				...listed("Teams", [{ label: "All solutions", href: "/solutions", lead: true }], teams?.links ?? []),
				...listed("Industries", [{ label: "All industries", href: "/industries", lead: true }], menu.industries),
			],
		},
		{
			heading: "Resources",
			groups: [
				{ heading: "Learn", links: LEARN },
				{ heading: "Build", links: BUILD },
				...listed("Use cases", [], useCases?.links ?? []),
			],
		},
		{
			heading: "Company",
			groups: [
				{ links: COMPANY },
				{ heading: "Compare", links: [...COMPARE_LEADS, ...menu.comparisons] },
				{ heading: "Account", links: ACCOUNT },
			],
		},
	].filter((column) => column.groups.length > 0);
}

/* Each AI tool's own page, with the tool it is about, in the order the site lists the tools. */
function trackers(menu: SiteMenu): { tool: AiTool; link: MenuLink }[] {
	const links = new Map(menu.platform.flatMap((group) => group.links).map((link) => [link.href, link]));
	return allTools().flatMap((tool) => {
		const link = links.get(menu.trackers[tool.id] ?? "");
		return link ? [{ tool, link }] : [];
	});
}

const RING = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust";
const FOCUS = `rounded-sm ${RING}`;
const NARROW = "mx-auto w-full max-w-6xl px-4 md:px-6";
const RULE = "border-zinc-200/80";
const HEAD = "font-sans text-[0.8125rem] font-medium tracking-normal text-ink";

/* On a phone a column is a row that opens; from a tablet up its lists always show. The lists follow the row instead of sitting inside it, so they need no script to stand open on a wide screen. */
function FooterColumn({ column }: { column: Column }) {
	return (
		<div className={`max-md:border-t ${RULE}`}>
			<h3 className={`${HEAD} mb-3.5 border-b pb-3.5 max-md:hidden ${RULE}`}>{column.heading}</h3>
			<details className="group peer md:hidden">
				<summary
					className={`flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
				>
					<h3 className={HEAD}>{column.heading}</h3>
					<ChevronDown
						className="size-4 text-zinc-600 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
						aria-hidden="true"
					/>
				</summary>
			</details>
			<div className="hidden pb-[18px] peer-open:block md:block md:pb-0">
				{column.groups.map((group) => (
					<div key={group.heading ?? column.heading} className="mt-[18px] first:mt-0">
						{group.heading ? (
							<h4 className="mb-2 font-sans text-xs/[1.5] font-medium tracking-normal text-zinc-500">
								{group.heading}
							</h4>
						) : null}
						<ul className="space-y-2.5 text-sm">
							{group.links.map((link) => (
								<li key={link.href}>
									<a
										href={link.href}
										target={link.external ? "_blank" : undefined}
										rel={link.external ? externalRel(link.href) : undefined}
										className={`group/link inline-flex items-center gap-1 text-pretty transition-colors hover:text-blue-700 ${link.lead ? "font-medium text-ink" : "text-zinc-600"} ${FOCUS}`}
									>
										{link.label}
										{link.soon ? <SoonTag className="ml-1" /> : null}
										{link.external ? (
											<ArrowUpRight
												className="size-3 opacity-50 transition group-hover/link:-translate-y-px group-hover/link:translate-x-px group-hover/link:opacity-100"
												aria-hidden="true"
											/>
										) : null}
									</a>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</div>
	);
}

function TrackerMark({ tool }: { tool: AiTool }) {
	if (tool.icon) return <AppLogo id={appIconId(tool.icon)} className="size-5" />;
	return (
		<span
			aria-hidden="true"
			className="grid size-5 shrink-0 place-items-center rounded-full bg-zinc-100 text-[11px] leading-none font-medium text-zinc-700"
		>
			{tool.label.charAt(0)}
		</span>
	);
}

/* The whole site as an index: the name and what it is beside four columns of lists, the AI tools' own pages in a row of their own, then the legal line. */
export function Footer({ wide = false }: { wide?: boolean } = {}) {
	const menu = useSiteMenu();
	const tools = trackers(menu);
	return (
		<footer className={`border-t bg-white ${RULE}`}>
			<div className={`${wide ? WRAP : NARROW} pt-16 pb-7`}>
				<div className="grid gap-x-10 md:grid-cols-2 md:gap-y-8 lg:grid-cols-[minmax(220px,1.25fr)_repeat(4,minmax(0,1fr))]">
					<div className="max-md:mb-7 md:col-span-2 lg:col-span-1">
						<a href="/" aria-label="CiteRank.com home" className={`inline-flex w-fit ${FOCUS}`}>
							<Logo className="text-lg" />
						</a>
						<p className="mt-[18px] max-w-[260px] text-pretty text-[0.90625rem]/[1.6] text-zinc-600">
							The AI visibility platform. Track what AI answers say about your brand, then act on it.
						</p>
						<a
							href="/pricing"
							className={`mt-[18px] inline-flex h-8 items-center gap-2 rounded-full bg-white px-3 text-[0.8125rem] font-medium whitespace-nowrap text-ink ring-1 ring-zinc-200 transition-shadow hover:ring-zinc-400 ${RING}`}
						>
							<i aria-hidden="true" className="size-[7px] rounded-full bg-rust" />
							Plans from {usd(ENTRY_PLAN.monthlyUsd)} a month
						</a>
						<ul className="mt-[22px] flex flex-wrap gap-2">
							{SOCIALS.map((social) => (
								<li key={social.href}>
									<a
										href={social.href}
										target="_blank"
										rel="noopener noreferrer"
										className={`inline-flex size-[34px] items-center justify-center rounded-[10px] bg-white text-ink ring-1 ring-zinc-200 transition-transform duration-200 hover:-translate-y-px motion-reduce:transition-none ${RING}`}
									>
										<span className="sr-only">{social.name}</span>
										<svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
											<path d={social.path} />
										</svg>
									</a>
								</li>
							))}
						</ul>
					</div>
					{columns(menu).map((column) => (
						<FooterColumn key={column.heading} column={column} />
					))}
				</div>

				{tools.length > 0 ? (
					<div className={`mt-14 border-t pt-7 max-md:mt-0 ${RULE}`}>
						<h3 className={HEAD}>AI visibility trackers</h3>
						<ul className="mt-4 flex flex-wrap gap-2">
							{tools.map(({ tool, link }) => (
								<li key={link.href}>
									<a
										href={link.href}
										className={`inline-flex h-[34px] items-center gap-2 rounded-full bg-white pr-3 pl-2 text-[0.84375rem] font-medium whitespace-nowrap text-ink ring-1 ring-zinc-200 transition-shadow hover:ring-zinc-400 ${RING}`}
									>
										<TrackerMark tool={tool} />
										{link.label}
										{link.soon ? <SoonTag /> : null}
									</a>
								</li>
							))}
						</ul>
					</div>
				) : null}

				<div
					className={`mt-7 flex flex-col gap-3 border-t pt-[22px] text-[0.8125rem] text-zinc-500 md:flex-row md:items-center md:justify-between md:gap-5 ${RULE}`}
				>
					<p className="max-w-[60ch] text-pretty">
						&copy; {new Date().getFullYear()} {OWNER}. <Trademark {...TRADEMARKS[0]} /> and{" "}
						<Trademark {...TRADEMARKS[1]} /> are registered trade marks.
					</p>
					<nav aria-label="Legal" className="flex flex-wrap items-center gap-x-[22px] gap-y-2">
						{legalLinks.map((link) => (
							<a key={link.href} href={link.href} className={`whitespace-nowrap hover:text-zinc-950 ${FOCUS}`}>
								{link.label}
							</a>
						))}
						<button
							type="button"
							onClick={openCookiePreferences}
							className={`whitespace-nowrap hover:text-zinc-950 ${FOCUS}`}
						>
							Cookie preferences
						</button>
					</nav>
				</div>
			</div>
		</footer>
	);
}

/* The name is plain text; only the arrow after it opens the mark's UK IPO record. */
function Trademark({ name, number }: { name: string; number: string }) {
	const href = `https://trademarks.ipo.gov.uk/ipo-tmcase/page/Results/1/${number}`;
	return (
		<>
			{name}
			<a
				href={href}
				target="_blank"
				rel={externalRel(href)}
				title={`UK trade mark ${number}`}
				aria-label={`${name} trade mark record`}
				className="ml-px inline-flex align-middle transition-colors duration-200 hover:text-zinc-950"
			>
				<ArrowUpRight className="size-3" aria-hidden="true" />
			</a>
		</>
	);
}
