import { cloudAppUrl, cloudSignupUrl } from "@workspace/config/referrals";
import { openCookiePreferences } from "@workspace/ui/lib/cookie-consent";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useMenuLinks, useTrackerLinks } from "@/components/citerank/navbar";
import { SoonTag, WRAP } from "@/components/citerank/v2/kit";
import { Logo } from "@/components/logo";
import { ENTRY_PLAN, usd } from "@/data/product";
import { externalRel } from "@/lib/external-link";
import { GLOSSARY_PATH } from "@/lib/glossary-paths";
import { type MenuLink, REPORT_LINK, useSiteMenu } from "@/lib/site-menu";
import { SOCIALS } from "@/lib/socials";

type Column = { heading: string; links: MenuLink[] };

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

const PRODUCT: Column = {
	heading: "Product",
	links: [
		{ label: "Platform", href: "/platform" },
		{ label: "All solutions", href: "/solutions" },
		{ label: "All industries", href: "/industries" },
		{ label: "Integrations", href: "/integration" },
		{ label: "Pricing", href: "/pricing" },
		REPORT_LINK,
		{ label: "Cost calculator", href: "/ai-visibility-cost-calculator" },
		{ label: "Documentation", href: "/docs" },
	],
};

/* The tools a buyer most often sets us beside, in that order. The rest are on the page of all comparisons. */
const COMPARED_FIRST = ["vs Profound", "vs Peec AI", "vs Searchable", "vs OtterlyAI", "vs Semrush", "vs Ahrefs"];
const COMPARE_HUBS: MenuLink[] = [
	{ label: "All comparisons", href: "/compare" },
	{ label: "Tool directory", href: "/ai-visibility-tools" },
];

const LEARN: Column = {
	heading: "Learn",
	links: [
		{ label: "What is AEO?", href: "/answer-engine-optimization" },
		{ label: "What is GEO?", href: "/generative-engine-optimization" },
		{ label: "AI search guides", href: "/ai-search" },
		{ label: "AI search statistics", href: "/statistics" },
		{ label: "Glossary", href: GLOSSARY_PATH },
		{ label: "Blog", href: "/blog" },
	],
};

const COMPANY: Column = {
	heading: "Company",
	links: [
		{ label: "About", href: "/about" },
		{ label: "Why CiteRank.com", href: "/why-citerank" },
		{ label: "How we collect AI answers", href: "/ai-visibility-methodology" },
		{ label: "Support", href: "/support" },
		{ label: "Sign in", href: SIGN_IN_URL },
		{ label: "Sign up", href: SIGN_UP_URL },
	],
};

/*
 * What the footer links from every page: the product's own pages, each AI
 * tool's tracker page, the comparisons buyers look for most, the guides, and
 * the company. The header's menus carry the rest.
 */
function useColumns(): Column[] {
	const menuLinks = useMenuLinks();
	const trackers = useTrackerLinks();
	const { comparisons } = useSiteMenu();
	const compared = COMPARED_FIRST.flatMap((label) => comparisons.filter((link) => link.label === label));
	return [
		{ ...PRODUCT, links: menuLinks(PRODUCT.links) },
		{ heading: "AI visibility trackers", links: trackers.map(({ tool, href }) => ({ label: tool.label, href })) },
		{ heading: "Compare", links: [...compared, ...COMPARE_HUBS] },
		LEARN,
		COMPANY,
	];
}

const RING = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust";
const FOCUS = `rounded-sm ${RING}`;
const NARROW = "mx-auto w-full max-w-6xl px-4 md:px-6";
const RULE = "border-zinc-200/80";
const HEAD = "font-sans text-[0.8125rem] font-medium tracking-normal text-ink";

/* On a phone a column is a row that opens; from a tablet up its list always shows. The list follows the row instead of sitting inside it, so it needs no script to stand open on a wide screen. */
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
			<ul className="hidden space-y-2.5 pb-[18px] text-sm peer-open:block md:block md:pb-0">
				{column.links.map((link) => (
					<li key={link.href}>
						<a
							href={link.href}
							className={`inline-flex items-center gap-1 text-pretty text-zinc-600 transition-colors hover:text-blue-700 ${FOCUS}`}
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

/* The name and what it is beside five columns of links, then the legal line. */
export function Footer({ wide = false }: { wide?: boolean } = {}) {
	const columns = useColumns();
	return (
		<footer className={`border-t bg-white ${RULE}`}>
			<div className={`${wide ? WRAP : NARROW} pt-16 pb-7`}>
				<div className="grid gap-x-10 md:grid-cols-2 md:gap-y-8 lg:grid-cols-[minmax(200px,1.2fr)_repeat(5,minmax(0,1fr))] lg:gap-x-8">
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
					{columns.map((column) => (
						<FooterColumn key={column.heading} column={column} />
					))}
				</div>

				<div
					className={`mt-14 flex flex-col gap-3 border-t pt-[22px] max-md:mt-0 text-[0.8125rem] text-zinc-500 md:flex-row md:items-center md:justify-between md:gap-5 ${RULE}`}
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
