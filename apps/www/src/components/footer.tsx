import { Link } from "@tanstack/react-router";
import { DEFAULT_APP_NAME } from "@workspace/config/constants";
import { cloudAppUrl, cloudSignupUrl } from "@workspace/config/referrals";
import { openCookiePreferences } from "@workspace/ui/lib/cookie-consent";
import { ArrowUpRight } from "lucide-react";
import { SocialIcons } from "@/components/citerank/socials";
import { SoonTag, WRAP } from "@/components/citerank/v2/kit";
import { Logo } from "@/components/logo";
import { externalRel } from "@/lib/external-link";
import { GLOSSARY_PATH } from "@/lib/glossary-paths";
import { REPORT_LINK, type SiteMenu, useSiteMenu } from "@/lib/site-menu";

type FooterLink = { label: string; href: string; external?: boolean; soon?: boolean };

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

const PLATFORM: FooterLink[] = [
	{ label: "Platform overview", href: "/platform" },
	{ label: "All features", href: "/features" },
	{ label: "Why CiteRank.com", href: "/why-citerank" },
	{ label: "How we collect AI answers", href: "/ai-visibility-methodology" },
	{ label: "From data to done", href: "/actionable-ai-visibility" },
	{ label: "Cost per AI answer", href: "/ai-visibility-cost-calculator" },
	{ label: "Pricing", href: "/pricing" },
];

const RESOURCES: FooterLink[] = [
	REPORT_LINK,
	{ label: "Blog", href: "/blog" },
	{ label: "Documentation", href: "/docs" },
	{ label: "API reference", href: "/docs/api" },
	{ label: "What is AEO?", href: "/answer-engine-optimization" },
	{ label: "What is GEO?", href: "/generative-engine-optimization" },
	{ label: "AI visibility glossary", href: GLOSSARY_PATH },
	{ label: "AI search guides", href: "/ai-search" },
	{ label: "AI search statistics", href: "/statistics" },
	{ label: "Integrations", href: "/integration" },
	{ label: "Tool directory", href: "/ai-visibility-tools" },
	{ label: "Compare tools", href: "/ai-visibility-tools/compare" },
	{ label: "llms.txt", href: "/llms.txt" },
];

const ALL_COMPARISONS: FooterLink = { label: "All comparisons", href: "/compare" };

const COMPANY: FooterLink[] = [
	{ label: "About", href: "/about" },
	{ label: "Support", href: "/support" },
	{ label: "Status", href: "https://status.citerank.com/", external: true },
];

const ACCOUNT: FooterLink[] = [
	{ label: "Sign up", href: SIGN_UP_URL },
	{ label: "Sign in", href: SIGN_IN_URL },
];

/* The lists in the order a visitor reads them: the product, its parts, who it is for, then everything else. A list with no page yet is left out. */
function columns(menu: SiteMenu): { heading: string; links: FooterLink[] }[] {
	const [teams, useCases] = menu.solutions;
	return [
		{ heading: "Platform", links: PLATFORM },
		...menu.platform.map((group) => ({ heading: group.heading, links: group.links })),
		{ heading: "Solutions", links: teams?.links ?? [] },
		{ heading: "Use cases", links: useCases?.links ?? [] },
		{ heading: "Industries", links: menu.industries },
		{ heading: "Resources", links: RESOURCES },
		{ heading: "Company", links: COMPANY },
		{ heading: "Compare", links: menu.comparisons.length > 0 ? [ALL_COMPARISONS, ...menu.comparisons] : [] },
		{ heading: "Account", links: ACCOUNT },
	].filter((column) => column.links.length > 0);
}

const FOCUS = "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust";
const NARROW = "mx-auto w-full max-w-6xl px-4 md:px-6";

/* The whole site as an index: lists a visitor or a crawler can read down, the legal line, then the name. */
export function Footer({ wide = false }: { wide?: boolean } = {}) {
	const cols = columns(useSiteMenu());
	return (
		<footer className="relative overflow-hidden border-t border-zinc-200/80 bg-white">
			<div className={wide ? WRAP : NARROW}>
				{/* The lists differ in length, so they flow down columns instead of standing in rows: one column on a phone, six on a wide screen. */}
				<div className="columns-1 gap-x-10 pt-16 pb-4 min-[420px]:columns-2 md:columns-3 lg:columns-4 xl:columns-6">
					{cols.map((col) => (
						<div key={col.heading} className="mb-10 break-inside-avoid">
							<h3 className="font-sans text-[0.8125rem] font-medium tracking-normal text-zinc-500">{col.heading}</h3>
							<ul className="mt-4 space-y-3 text-sm">
								{col.links.map((link) => (
									<li key={link.href}>
										<a
											href={link.href}
											target={link.external ? "_blank" : undefined}
											rel={link.external ? externalRel(link.href) : undefined}
											className={`group inline-flex items-center gap-1 text-pretty text-zinc-600 transition-colors hover:text-blue-700 ${FOCUS}`}
										>
											{link.label}
											{link.soon ? <SoonTag className="ml-1" /> : null}
											{link.external ? (
												<ArrowUpRight
													className="size-3 opacity-50 transition group-hover:-translate-y-px group-hover:translate-x-px group-hover:opacity-100"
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

				<div className="flex flex-col gap-4 pb-8 sm:flex-row sm:items-center sm:justify-between">
					<a href="/" aria-label="CiteRank.com home" className={`inline-flex w-fit ${FOCUS}`}>
						<Logo className="text-lg" />
					</a>
					<SocialIcons linkClassName="text-zinc-400 hover:text-zinc-950" />
				</div>

				<div className="flex flex-col gap-3 border-t border-zinc-200/80 py-6 text-xs text-zinc-500 md:flex-row md:items-start md:justify-between md:gap-6">
					<p className="max-w-[60ch] text-pretty">
						&copy; {new Date().getFullYear()} {OWNER}. <Trademark {...TRADEMARKS[0]} /> and{" "}
						<Trademark {...TRADEMARKS[1]} /> are registered trade marks.
					</p>
					<nav aria-label="Legal" className="flex flex-wrap items-center gap-x-4 gap-y-2">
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
			{/* Deliberately oversized and cropped by the page edge. */}
			<Link
				to="/"
				tabIndex={-1}
				aria-hidden="true"
				className="-mb-[0.14em] block translate-y-[0.1em] select-none whitespace-nowrap text-center font-heading text-[clamp(2.5rem,12.5vw,11.5rem)] leading-[0.8] font-bold tracking-[-0.04em] text-blue-600"
			>
				{DEFAULT_APP_NAME}
			</Link>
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
