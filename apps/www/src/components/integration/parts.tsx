import { CLOUD_APP_URL, type ReferralSource } from "@workspace/config/referrals";
import { ChevronRight } from "lucide-react";
import { Fragment } from "react";
import { APP_SCREENS } from "@/components/app-shot";
import { BODY, FOCUS, HEADING, LEAD, LINK, PANEL, SMALL } from "@/components/citerank/v2/kit";
import { ACTION_WHITE, PillLabel, TITLE, TrialLink, WRAP_WIDE } from "@/components/site-page-kit";
import type { Integration, IntegrationCard, NotConnected } from "@/data/integrations";
import { TRIAL_NOTE } from "@/lib/sign-up";
import { IntegrationMark, MarkTile } from "./marks";

const css = `
@keyframes in-marks { to { transform: translateX(-50%); } }
.in-marks { animation: in-marks 48s linear infinite; }
@media (prefers-reduced-motion: reduce) {
	.in-marks { animation: none; width: 100%; flex-wrap: wrap; justify-content: center; row-gap: 0.75rem; }
	.in-marks > .in-again { display: none; }
}
`;

/** The index's opening, centred: its label, the h1, one sentence, and the marks of what it connects to moving past in a row. */
export function IndexHero({ cards }: { cards: IntegrationCard[] }) {
	return (
		<section className={`${PANEL} pt-12 pb-10 sm:pt-16 lg:pt-20 lg:pb-14`}>
			<style>{css}</style>
			<div className={`${WRAP_WIDE} flex flex-col items-center text-center`}>
				<PillLabel className="px-8">Integrations</PillLabel>
				<h1 className={`${TITLE} mt-4 max-w-[20ch] text-ink`}>Connect CiteRank.com to the tools you use</h1>
				<p data-speakable className="mt-5 max-w-[36rem] text-[0.9375rem] leading-[1.75] text-pretty text-zinc-700">
					CiteRank.com connects to WordPress, Webflow, Framer and Wix, to Google Search Console and Google Analytics, to
					your store, Slack and HubSpot. AI assistants read the same data through the MCP server.
				</p>
				<div
					aria-hidden="true"
					className="mt-9 w-full max-w-[40rem] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]"
				>
					<div className="in-marks flex w-max items-center">
						{[false, true].flatMap((again) =>
							cards.map((card) => (
								<span key={`${card.slug}${again ? "-again" : ""}`} className={`pr-5 ${again ? "in-again" : ""}`}>
									<MarkTile slug={card.slug} className="size-11" />
								</span>
							)),
						)}
					</div>
				</div>
			</div>
		</section>
	);
}

/** Integrations, a tinted card each: the kind of tool on a strip, the mark and the name, one sentence, and the way in. The whole card is the link. */
export function IntegrationGrid({ cards, action = "View integration" }: { cards: IntegrationCard[]; action?: string }) {
	return (
		<ul className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 lg:grid-cols-3">
			{cards.map((card) => (
				<li key={card.href} className="flex min-w-0">
					<a
						href={card.href}
						className={`group flex w-full flex-col overflow-hidden rounded-lg bg-paper-2 ring-1 ring-zinc-200 ${FOCUS}`}
					>
						<span className="border-b border-zinc-300 px-3 py-3 text-[0.875rem] leading-5 text-zinc-700">
							{card.tag}
						</span>
						<span className="flex flex-1 flex-col p-5">
							<span className="flex items-center gap-3">
								<MarkTile slug={card.slug} />
								<h3 className="min-w-0 font-heading text-[1.375rem] leading-tight font-semibold tracking-[-0.01em] text-ink transition-colors duration-200 group-hover:text-rust">
									{card.title}
								</h3>
							</span>
							<span className="mt-4 block text-[0.875rem] leading-5 text-zinc-700">{card.body}</span>
							<span className="mt-auto flex items-center gap-2 pt-6 text-[0.875rem] leading-6 text-ink">
								{action}
								<ChevronRight aria-hidden="true" className="size-5" />
							</span>
						</span>
					</a>
				</li>
			))}
		</ul>
	);
}

/** What the product does not connect to today, said before anyone signs up: a white card each, tagged "Not yet". */
export function NotConnectedSection({ items }: { items: NotConnected[] }) {
	return (
		<section className={`${PANEL} pt-12 pb-9 sm:pt-16 lg:pt-20`}>
			<div className={WRAP_WIDE}>
				<PillLabel>Not connected yet</PillLabel>
				<h2 className={`${HEADING} mt-4 text-ink`}>What CiteRank.com does not connect to yet</h2>
				<p className={`${LEAD} mt-4 max-w-[45rem] text-zinc-600`}>
					Better to read it here than to find out after you sign up. Each card says what covers the gap today.
				</p>
				<ul className="mt-9 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 lg:grid-cols-3">
					{items.map((item) => (
						<li key={item.name} className="flex min-h-[13rem] flex-col rounded-card bg-white p-6 ring-1 ring-zinc-200">
							<div className="flex items-start justify-between gap-3">
								<h3 className="font-sans text-[1.125rem] leading-snug font-semibold tracking-normal text-ink">
									{item.name}
								</h3>
								<span className="shrink-0 rounded-full bg-paper-2 px-2.5 py-1 text-[0.6875rem] leading-none font-semibold text-zinc-700 ring-1 ring-zinc-200">
									Not yet
								</span>
							</div>
							<p className="mt-2 text-[0.75rem] leading-4 font-medium text-zinc-600">{item.kind}</p>
							<p className="mt-auto pt-6 text-[0.875rem] leading-[1.6] text-zinc-700">{item.text}</p>
						</li>
					))}
				</ul>
				<div className="mt-12 flex flex-col gap-6 rounded-[1.375rem] bg-paper-2 p-6 ring-1 ring-zinc-200 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
					<div className="min-w-0">
						<h2 className="font-heading text-[clamp(1.375rem,1vw+1.05rem,1.75rem)] leading-tight font-bold tracking-[-0.02em] text-ink">
							Need another integration?
						</h2>
						<p className={`${BODY} mt-2 max-w-[41rem] text-zinc-700`}>
							Have a tool in mind, or a question about connecting your data to CiteRank.com? Tell us what you need.
						</p>
					</div>
					<div className="flex shrink-0 flex-col items-stretch gap-3 sm:flex-row sm:items-center">
						<a href="mailto:team@citerank.com" className={ACTION_WHITE}>
							Email us
						</a>
						<TrialLink from="marketing-page-cta" />
					</div>
				</div>
			</div>
		</section>
	);
}

/** An integration's page opens centred: its mark, the h1, one sentence and the trial. */
export function DetailHero({ integration, from }: { integration: Integration; from: ReferralSource }) {
	return (
		<section className={`${PANEL} pt-12 pb-9 sm:pt-16 lg:pt-20 lg:pb-14`}>
			<div className={`${WRAP_WIDE} flex flex-col items-center text-center`}>
				<span
					aria-hidden="true"
					className="grid size-20 place-items-center rounded-lg bg-white shadow-lift ring-1 ring-zinc-200"
				>
					<IntegrationMark slug={integration.slug} className="size-11" />
				</span>
				<h1 className={`${TITLE} mt-8 max-w-[22ch] text-ink`}>{integration.title}</h1>
				<p data-speakable className="mt-5 max-w-[35rem] text-[1rem] leading-[1.55] text-pretty text-zinc-700">
					{integration.lede}
				</p>
				<div className="mt-7 flex w-full justify-center max-sm:flex-col">
					<TrialLink from={from} />
				</div>
				<p className={`${SMALL} mt-3 text-zinc-600`}>{TRIAL_NOTE}</p>
			</div>
		</section>
	);
}

const ARTICLE_HEAD =
	"font-heading text-[clamp(1.75rem,2vw+1rem,2.5rem)] leading-[1.15] font-bold tracking-[-0.02em] text-balance text-ink";
const ARTICLE_HEAD_S =
	"font-heading text-[clamp(1.5rem,1.2vw+1.1rem,2rem)] leading-[1.2] font-bold tracking-[-0.02em] text-ink";
const ARTICLE_TEXT = "text-[0.9375rem] leading-[1.75] text-zinc-700";
const ARTICLE_SUBHEAD = "mt-6 font-sans text-[1.25rem] leading-[1.4] font-semibold tracking-normal text-ink";
const SETTINGS_PATH = "/dashboard/settings/integrations";
/* The address as it is read, in the parts a narrow screen may break it at. */
const SETTINGS_LABEL = `${CLOUD_APP_URL.replace(/^https?:\/\//, "")}${SETTINGS_PATH}`.split("/");

/**
 * An integration's own text on one tinted sheet, as an article: what it does
 * under four small heads, the steps from connecting to using it, its facts in
 * a table and its questions with their answers open.
 */
export function Article({ integration }: { integration: Integration }) {
	const { does, flow } = integration;
	return (
		<section className={`${PANEL} pb-9 sm:pb-12 lg:pb-18`}>
			<div className="mx-auto w-full max-w-[60rem] sm:px-6">
				<article className="bg-paper-2 px-5 py-10 ring-1 ring-zinc-200 sm:rounded-lg sm:px-10 sm:py-14 lg:px-[3.75rem] lg:py-[3.75rem]">
					<h2 className={ARTICLE_HEAD}>{does.title}</h2>
					<p className={`${ARTICLE_TEXT} mt-3`}>{integration.summary}</p>
					{does.cards.map((card) => (
						<div key={card.title}>
							<h3 className={ARTICLE_SUBHEAD}>{card.title}</h3>
							<p className={`${ARTICLE_TEXT} mt-2`}>{card.text}</p>
						</div>
					))}
					{does.reads ? (
						<>
							<p className={`${ARTICLE_TEXT} mt-5`}>{does.reads.lede}</p>
							<ul className={`${ARTICLE_TEXT} mt-3 space-y-2`}>
								{does.reads.items.map((item) => (
									<li key={item.title}>
										<strong className="font-semibold text-ink">{item.title}.</strong> {item.text}
									</li>
								))}
							</ul>
						</>
					) : null}
					{does.after ? (
						<>
							<h3 className={ARTICLE_SUBHEAD}>{does.after.title}</h3>
							<p className={`${ARTICLE_TEXT} mt-2`}>{does.after.text}</p>
						</>
					) : null}

					<h2 className={`${ARTICLE_HEAD} mt-10`}>{flow.title}</h2>
					{flow.screen ? (
						<figure className="mt-5 overflow-hidden rounded-lg bg-white ring-1 ring-zinc-200">
							{/* The wide photo at every width: the phone-shaped one shows the settings menu, not the connections. */}
							<img
								src={`/product/${flow.screen}-1440.webp`}
								srcSet={[780, 1440, 2160].map((width) => `/product/${flow.screen}-${width}.webp ${width}w`).join(", ")}
								sizes="(min-width: 1024px) 840px, 94vw"
								width={1440}
								height={900}
								alt={APP_SCREENS[flow.screen]}
								loading="lazy"
								decoding="async"
								className="block aspect-[8/5] h-auto w-full"
							/>
						</figure>
					) : null}
					<p className={`${ARTICLE_TEXT} ${flow.screen ? "mt-5" : "mt-3"}`}>{flow.lede}</p>
					<ol className={`${ARTICLE_TEXT} mt-3 list-decimal space-y-1.5 pl-5 marker:font-medium marker:text-zinc-600`}>
						{flow.steps.map((step) => (
							<li key={step.title} className="pl-1">
								<strong className="font-semibold text-ink">{step.title}.</strong> {step.text}
							</li>
						))}
					</ol>
					{flow.path ? (
						<>
							<p className={`${ARTICLE_TEXT} mt-5`}>
								<strong className="font-semibold text-ink">{integration.name} connection path:</strong>
								<br />
								{flow.path.join(" › ")}
							</p>
							<p className={`${ARTICLE_TEXT} mt-3`}>
								<strong className="font-semibold text-ink">Open settings:</strong>
								<br />
								<a href={`${CLOUD_APP_URL}${SETTINGS_PATH}`} className={`${LINK} text-ink`}>
									{SETTINGS_LABEL.map((part, index) => (
										<Fragment key={part}>
											{index > 0 ? (
												<>
													/<wbr />
												</>
											) : null}
											{part}
										</Fragment>
									))}
								</a>
							</p>
						</>
					) : null}
					{flow.guide ? (
						<p className={`${ARTICLE_TEXT} mt-5`}>
							<a href={flow.guide.href} className={`${LINK} font-medium text-ink`}>
								{flow.guide.label}
							</a>
						</p>
					) : null}

					<h2 className={`${ARTICLE_HEAD_S} mt-14`}>At a glance</h2>
					<p className={`${ARTICLE_TEXT} mt-3`}>{integration.lede}</p>
					<table className="mt-6 w-full border-collapse border-b border-zinc-300 text-[0.875rem] leading-5 max-sm:block">
						<caption className="sr-only">{integration.name} at a glance</caption>
						<tbody className="max-sm:block">
							{integration.glance.map((row) => (
								<tr key={row.label} className="border-t border-zinc-300 max-sm:block max-sm:py-3">
									<th
										scope="row"
										className="w-[32%] px-3.5 py-3.5 text-left align-top font-medium text-ink max-sm:block max-sm:w-auto max-sm:p-0"
									>
										{row.label}
									</th>
									<td className="px-3.5 py-3.5 align-top text-zinc-700 max-sm:block max-sm:p-0 max-sm:pt-1">
										{row.value}
									</td>
								</tr>
							))}
						</tbody>
					</table>

					<h2 id="questions" className={`${ARTICLE_HEAD_S} mt-12`}>
						Frequently asked questions
					</h2>
					{integration.faqs.map((item) => (
						<div key={item.question}>
							<h3 className="mt-6 font-sans text-[1.125rem] leading-[1.5] font-semibold tracking-normal text-ink">
								{item.question}
							</h3>
							<p className={`${ARTICLE_TEXT} mt-1.5`}>{item.answer}</p>
						</div>
					))}
				</article>
			</div>
		</section>
	);
}

/** The other integrations under a page: a head and one line set in from the left, then every card. */
export function MoreIntegrations({ cards }: { cards: IntegrationCard[] }) {
	return (
		<section className={`${PANEL} py-9 sm:py-12`}>
			<div className={WRAP_WIDE}>
				<div className="mx-auto max-w-[33rem]">
					<h2 className={`${HEADING} text-ink`}>More integrations</h2>
					<p className={`${LEAD} mt-3 text-zinc-600`}>
						Every tool that connects to CiteRank.com, from search data and analytics to publishing and alerts.
					</p>
				</div>
				<div className="mt-10">
					<IntegrationGrid cards={cards} action="View integration" />
				</div>
			</div>
		</section>
	);
}

/** A section's head on the index, at the left. */
export function GridSection({ title, cards }: { title: string; cards: IntegrationCard[] }) {
	return (
		<section className={`${PANEL} py-6 sm:py-8`}>
			<div className={WRAP_WIDE}>
				<h2 className={`${HEADING} text-ink`}>{title}</h2>
				<div className="mt-6">
					<IntegrationGrid cards={cards} />
				</div>
			</div>
		</section>
	);
}
