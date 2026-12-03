import { Link } from "@tanstack/react-router";
import { DEFAULT_APP_NAME } from "@workspace/config/constants";
import { openCookiePreferences } from "@workspace/ui/lib/cookie-consent";
import { ArrowUpRight } from "lucide-react";
import { SocialIcons } from "@/components/citerank/socials";
import { WRAP } from "@/components/citerank/v2/kit";
import { Logo } from "@/components/logo";
import { externalRel } from "@/lib/external-link";

type FooterLink = { label: string; href: string; external?: boolean };

const COMPANY = "Danx Digital Limited";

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

const cols: { heading: string; links: FooterLink[] }[] = [
	{
		heading: "Product",
		links: [
			{ label: "Features", href: "/features" },
			{ label: "Pricing", href: "/pricing" },
			{ label: "Off-site AEO", href: "/off-site-aeo" },
		],
	},
	{
		heading: "Resources",
		links: [
			{ label: "Blog", href: "/blog" },
			{ label: "Documentation", href: "/docs" },
			{ label: "API reference", href: "/docs/api" },
			{ label: "Support", href: "/support" },
			{ label: "Status", href: "https://status.citerank.com/", external: true },
			{ label: "Provider status", href: "/status" },
		],
	},
	{
		heading: "Learn",
		links: [
			{ label: "What is AEO?", href: "/answer-engine-optimization" },
			{ label: "What is GEO?", href: "/generative-engine-optimization" },
			{ label: "AEO glossary", href: "/glossary" },
			{ label: "AI search guides", href: "/ai-search" },
			{ label: "AI search statistics", href: "/statistics" },
			{ label: "AEO by industry", href: "/aeo-for" },
		],
	},
	{
		heading: "Tools",
		links: [
			{ label: "Tool directory", href: "/ai-visibility-tools" },
			{ label: "Compare tools", href: "/ai-visibility-tools/compare" },
		],
	},
	{
		heading: "Company",
		links: [
			{ label: "About", href: "/about" },
			{ label: "llms.txt", href: "/llms.txt" },
		],
	},
];

const FOCUS = "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust";
const NARROW = "mx-auto w-full max-w-6xl px-4 md:px-6";

/* The whole site as an index: five lists a visitor or a crawler can read down, the legal line, then the name. */
export function Footer({ wide = false }: { wide?: boolean } = {}) {
	return (
		<footer className="relative overflow-hidden border-t border-zinc-200/80 bg-white">
			<div className={wide ? WRAP : NARROW}>
				<div className="grid grid-cols-2 gap-10 pt-16 pb-12 sm:grid-cols-3 lg:grid-cols-5">
					{cols.map((col) => (
						<div key={col.heading}>
							<h3 className="font-sans text-[0.8125rem] font-medium tracking-normal text-zinc-500">{col.heading}</h3>
							<ul className="mt-4 space-y-3 text-sm">
								{col.links.map((link) => (
									<li key={link.href}>
										<a
											href={link.href}
											target={link.external ? "_blank" : undefined}
											rel={link.external ? externalRel(link.href) : undefined}
											className={`group inline-flex items-center gap-1 text-zinc-600 transition-colors hover:text-blue-700 ${FOCUS}`}
										>
											{link.label}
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
						&copy; {new Date().getFullYear()} {COMPANY}. <Trademark {...TRADEMARKS[0]} /> and{" "}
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
