import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { Faq } from "@/components/citerank/v2/faq";
import {
	BODY,
	CARD,
	DISPLAY_S,
	FOCUS,
	HEADING,
	LEAD,
	LINK,
	PANEL,
	PANEL_PAD,
	PANEL_PAD_TIGHT,
	Page,
	SMALL,
} from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { ExampleEmbed } from "@/components/report/example-embed";
import { QuickReportForm } from "@/components/report/quick-form";
import { PlatformUsersStrip } from "@/components/site-page-kit";
import { REPORT_FAQS, REPORT_SHOWS } from "@/data/report";
import { REPORT_PATH } from "@/lib/report";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta } from "@/lib/seo";

const title = "Free AI Visibility Report for Your Company · CiteRank.com";
const description =
	"Free report: how ChatGPT, Gemini and Google’s AI answer up to 25 buyer questions, who they name and which sites they cite. Read it online in minutes.";

/* Where the page's other buttons send a visitor: back up to the box. */
const BOX = "get-report";

export const Route = createFileRoute("/free-ai-visibility-report")({
	/* The head reads loader data so the page's questions stay out of the client entry bundle. */
	loader: () => ({ faqs: REPORT_FAQS }),
	head: ({ loaderData }) => ({
		meta: [
			{ title },
			{ name: "description", content: description },
			...ogMeta({ title, description, path: REPORT_PATH }),
		],
		links: [{ rel: "canonical", href: canonicalUrl(REPORT_PATH) }],
		scripts: [
			breadcrumbJsonLd([
				{ name: "Home", path: "/" },
				{ name: "Free AI visibility report", path: REPORT_PATH },
			]),
			faqJsonLd(loaderData?.faqs ?? []),
		],
	}),
	component: ReportPage,
});

/* The page opens on the box: the head, one sentence, and the box with its three ticks. */
function Opening() {
	return (
		<section id={BOX} className={`${PANEL} scroll-mt-24 pt-12 pb-6 sm:pt-16 lg:pt-24`}>
			<Page className="flex flex-col items-center text-center">
				<h1 className={`${DISPLAY_S} max-w-[16em] text-ink`}>Run a free AI visibility report for your brand</h1>
				<p data-speakable className={`${LEAD} mt-6 max-w-[54ch] text-zinc-600`}>
					Find out if ChatGPT, Gemini and Google’s AI name your company when buyers ask. Free, ready in minutes.
				</p>
				<div className="mt-9 w-full max-w-[38.75rem]">
					<QuickReportForm place="report-page" />
				</div>
			</Page>
		</section>
	);
}

function WhatIsAiVisibility() {
	return (
		<section className={`${PANEL} ${PANEL_PAD_TIGHT}`}>
			<Page>
				<div className={`${CARD} max-w-[52rem]`}>
					<h2 className={`${HEADING} text-ink`}>What is AI visibility?</h2>
					<p data-speakable className={`${BODY} mt-4 max-w-[62ch] text-zinc-700`}>
						AI visibility is a metric that tracks how frequently and accurately your brand is mentioned or cited as a
						source by AI search engines and LLMs like ChatGPT, Claude, and Perplexity. Measuring AI visibility allows
						brands to quantify their share of voice in AI-generated answers and optimize for lost search traffic.
					</p>
				</div>
			</Page>
		</section>
	);
}

/* The example report in the page, a line under it, and what a report holds, folded. */
function Inside() {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<div className="grid grid-cols-[minmax(0,1fr)] items-end gap-x-12 gap-y-5 lg:grid-cols-2">
					<h2 className={`${HEADING} max-w-[18ch] text-ink`}>What your free report shows</h2>
					<p className={`${BODY} max-w-[44ch] text-zinc-600 lg:justify-self-end`}>
						The report itself: your score, who AI names in your place, and every question behind the numbers.
					</p>
				</div>

				<div className="mt-10 lg:mt-14">
					<ExampleEmbed />
				</div>
				<div className={`${SMALL} mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-zinc-600`}>
					<p>A read-only example for a made-up coffee shop. Yours is made for your website.</p>
					<a href={`#${BOX}`} className={`inline-flex items-center gap-1 font-medium text-ink ${LINK}`}>
						Get your free AI report
						<ArrowUpRight aria-hidden="true" className="size-4" />
					</a>
				</div>

				<details className="group mt-8 border-y border-zinc-200">
					<summary
						className={`flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm py-4 font-medium text-ink select-none [&::-webkit-details-marker]:hidden ${FOCUS}`}
					>
						What’s included in your free report
						<ChevronDown
							aria-hidden="true"
							className="size-5 shrink-0 text-zinc-500 transition-transform duration-200 ease-out group-open:rotate-180 motion-reduce:transition-none"
						/>
					</summary>
					<div className="mb-6 overflow-hidden rounded-card bg-white ring-1 ring-zinc-200">
						<table className="w-full border-collapse text-left">
							<thead>
								<tr className={`${SMALL} text-zinc-600`}>
									<th scope="col" className="w-[38%] px-5 py-3 font-medium sm:w-[26%]">
										In your report
									</th>
									<th scope="col" className="px-5 py-3 font-medium">
										What you get
									</th>
								</tr>
							</thead>
							<tbody>
								{REPORT_SHOWS.map((row) => (
									<tr key={row.title} className="border-t border-zinc-200 align-top">
										<th scope="row" className="px-5 py-4 font-medium text-ink">
											{row.title}
										</th>
										<td className="px-5 py-4 text-zinc-600">{row.body}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</details>
			</Page>
		</section>
	);
}

/* The offer once more, on the brand's own colour: the line, and the button back to the box. */
function CallToAction() {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<div className="grid grid-cols-[minmax(0,1fr)] items-center gap-x-12 gap-y-8 rounded-card bg-rust px-6 py-12 text-paper sm:px-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:px-14 lg:py-20">
					<div>
						<h2 className={`${HEADING} max-w-[16ch]`}>See where your brand stands in AI answers</h2>
						<p className={`${BODY} mt-5 max-w-[44ch]`}>
							Visibility, competitors, sources and the questions behind your results.
						</p>
					</div>
					<div className="flex flex-col items-start gap-3 lg:items-center">
						<a
							href={`#${BOX}`}
							className={`inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-white px-6 text-[1rem] font-medium whitespace-nowrap text-ink transition-colors duration-150 hover:bg-paper-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
						>
							Get your free AI report
							<ArrowRight aria-hidden="true" className="size-4" />
						</a>
						<p className={SMALL}>Emailed when ready. No credit card required.</p>
					</div>
				</div>
			</Page>
		</section>
	);
}

/* In their page's order: the box, who uses the platform, what AI visibility is, the example report with what it holds, the offer again, the questions. */
function ReportPage() {
	const { faqs } = Route.useLoaderData();
	return (
		<PageShell>
			<Opening />
			<PlatformUsersStrip />
			<WhatIsAiVisibility />
			<Inside />
			<CallToAction />
			<Faq items={faqs} title="Free AI visibility report FAQs" />
		</PageShell>
	);
}
