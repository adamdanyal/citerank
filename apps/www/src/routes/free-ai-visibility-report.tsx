import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Faq } from "@/components/citerank/v2/faq";
import {
	BODY,
	CARD,
	CARD_LIFT,
	DISPLAY_S,
	HEADING,
	LEAD,
	LINK,
	PANEL,
	PANEL_PAD,
	PANEL_PAD_TIGHT,
	Page,
	SMALL,
	SUBHEAD,
} from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { ExampleEmbed } from "@/components/report/example-embed";
import { QuickReportForm } from "@/components/report/quick-form";
import { PlatformUsersStrip } from "@/components/site-page-kit";
import { REPORT_FAQS, REPORT_SHOWS } from "@/data/report";
import { EXAMPLE_REPORT_PATH, REPORT_PATH } from "@/lib/report";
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

/*
 * The page opens on the box: the head, one sentence and the box on one side,
 * and the first page of the example report on the brand's colour on the other.
 */
function Opening() {
	return (
		<section id={BOX} className={`${PANEL} scroll-mt-24 pt-10 pb-8 sm:pt-14 lg:pt-20 lg:pb-12`}>
			<Page className="grid grid-cols-[minmax(0,1fr)] items-center gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
				<div className="min-w-0">
					<h1 className={`${DISPLAY_S} max-w-[14em] text-ink`}>Run a free AI visibility report for your brand</h1>
					<p data-speakable className={`${LEAD} mt-6 max-w-[50ch] text-zinc-600`}>
						Find out if ChatGPT, Gemini and Google’s AI name your company when buyers ask. Free, ready in minutes.
					</p>
					<div className="mt-9 w-full max-w-[36rem]">
						<QuickReportForm place="report-page" align="start" />
					</div>
				</div>
				<a
					href={EXAMPLE_REPORT_PATH}
					className="relative block aspect-[5/4] overflow-hidden rounded-[22px] bg-rust bg-gradient-to-br from-blue-500 to-blue-700 max-lg:hidden"
				>
					<span className="sr-only">See an example report</span>
					<img
						src="/report/example-cover.jpg"
						alt=""
						width={760}
						height={1075}
						decoding="async"
						className="absolute top-10 left-1/2 w-[70%] max-w-none -translate-x-1/2 rotate-[4deg] rounded-md shadow-[0_30px_60px_-20px_rgb(26_25_23/0.6)]"
					/>
				</a>
			</Page>
		</section>
	);
}

const STEPS = [
	{
		title: "Enter your website",
		body: "Type your company’s website in the box. That is all the first step asks.",
	},
	{
		title: "Confirm your email",
		body: "Answer a few short questions about your company, then enter the 6-digit code we email you.",
	},
	{
		title: "Read your report",
		body: "It opens on its own page in minutes. Save it as a PDF or share the link.",
	},
];

/* The way to a report in three numbered steps, so nothing after the box is a surprise. */
function HowItWorks() {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<h2 className={`${HEADING} max-w-[18ch] text-ink`}>How to get your free report</h2>
				<ol className="mt-10 grid gap-5 md:grid-cols-3">
					{STEPS.map((step, index) => (
						<li key={step.title} className={`${CARD_LIFT} p-6`}>
							<span
								aria-hidden="true"
								className="grid size-9 place-items-center rounded-full bg-rust text-[0.9375rem] font-semibold text-paper"
							>
								{index + 1}
							</span>
							<h3 className={`${SUBHEAD} mt-5 text-ink`}>{step.title}</h3>
							<p className={`${BODY} mt-2 text-zinc-600`}>{step.body}</p>
						</li>
					))}
				</ol>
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

/* What a report holds as five cards, then the example report itself in the page. */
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

				<ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
					{REPORT_SHOWS.map((row) => (
						<li key={row.title} className={`${CARD_LIFT} p-5`}>
							<h3 className="font-sans text-[1rem] leading-6 font-semibold text-ink">{row.title}</h3>
							<p className={`${SMALL} mt-2 text-zinc-600`}>{row.body}</p>
						</li>
					))}
				</ul>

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
			</Page>
		</section>
	);
}

/* The offer once more, on the brand's own colour, with the box itself. */
function CallToAction() {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<div className="rounded-card bg-rust px-6 py-12 text-paper sm:px-10 lg:px-14 lg:py-16">
					<h2 className={`${HEADING} max-w-[16ch]`}>See where your brand stands in AI answers</h2>
					<p className={`${BODY} mt-5 max-w-[44ch]`}>
						Visibility, competitors, sources and the questions behind your results.
					</p>
					<div className="mt-8 max-w-[36rem]">
						<QuickReportForm place="report-page-closing" align="start" tone="rust" />
					</div>
				</div>
			</Page>
		</section>
	);
}

/* In order: the box beside the example, who uses the platform, the three steps, what a report holds with the example, what AI visibility is, the questions, and the box again. */
function ReportPage() {
	const { faqs } = Route.useLoaderData();
	return (
		<PageShell>
			<Opening />
			<PlatformUsersStrip />
			<HowItWorks />
			<Inside />
			<WhatIsAiVisibility />
			<Faq items={faqs} title="Free AI visibility report FAQs" />
			<CallToAction />
		</PageShell>
	);
}
