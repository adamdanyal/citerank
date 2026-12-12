import { createFileRoute } from "@tanstack/react-router";
import { GrowthPanel } from "@/components/citerank/pricing/growth-panel";
import { Closing } from "@/components/citerank/v2/closing";
import { FaqFolded } from "@/components/citerank/v2/faq";
import {
	ACTION,
	DISPLAY,
	LEAD,
	LiftedRows,
	PANEL,
	Page,
	PanelHead,
	SMALL,
	StepCards,
	Tick,
} from "@/components/citerank/v2/kit";
import { PageShell, PanelSection } from "@/components/citerank/v2/shell";
import { ExamplePreview } from "@/components/report/example-preview";
import { QuickReportForm } from "@/components/report/quick-form";
import { PlatformUsersStrip } from "@/components/site-page-kit";
import { REPORT_FAQS, REPORT_GETS, REPORT_SHOWS, REPORT_STEPS } from "@/data/report";
import { REPORT_PATH } from "@/lib/report";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta } from "@/lib/seo";

const title = "Free AI Visibility Report for Your Company · CiteRank.com";
const description =
	"Free report: how ChatGPT, Gemini and Google’s AI answer up to 25 buyer questions, who they name and which sites they cite. Read it online in about seven minutes.";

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

/* The page opens on the box itself: the head, one sentence, the box, and the three things a visitor gets. */
function Opening() {
	return (
		<section id={BOX} className={`${PANEL} scroll-mt-24 pt-12 pb-6 sm:pt-16 lg:pt-24`}>
			<Page className="flex flex-col items-center text-center">
				<h1 className={`${DISPLAY} max-w-[18ch] text-ink`}>Free AI visibility report</h1>
				<p data-speakable className={`${LEAD} mt-6 max-w-[56ch] text-zinc-600`}>
					Find out if ChatGPT, Gemini and Google’s AI name your company when buyers ask, in a report you read online.
				</p>
				<div className="mt-9 w-full max-w-xl">
					<QuickReportForm place="report-page" />
				</div>
				<ul className="mt-7 flex flex-wrap justify-center gap-x-7 gap-y-2">
					{REPORT_GETS.map((line) => (
						<li key={line} className={`${SMALL} flex items-center gap-2 text-zinc-700`}>
							<Tick tone="quiet" className="size-5" />
							{line}
						</li>
					))}
				</ul>
				<p className={`${SMALL} mt-3 text-zinc-600`}>
					Each website gets one new report every 30 days. A Cloudflare check keeps bots out of this box.
				</p>
			</Page>
		</section>
	);
}

/* The box first, then who uses the product, the example report to open, what is in a report, how it is made, the objections and the offer. */
function ReportPage() {
	const { faqs } = Route.useLoaderData();
	return (
		<PageShell>
			<Opening />

			<PlatformUsersStrip />

			<PanelSection>
				<PanelHead title="See what your report shows">
					<p className="text-zinc-600">Open the example to see every part of a report before you ask for yours.</p>
				</PanelHead>
				<div className="mt-10 lg:mt-16">
					<ExamplePreview />
				</div>
			</PanelSection>

			<PanelSection>
				<PanelHead title="What is in the report">
					<p className="text-zinc-600">Four parts, made from the answers we collect for you.</p>
				</PanelHead>
				<div className="mt-10 lg:mt-16">
					<LiftedRows items={REPORT_SHOWS} />
				</div>
				<div className="mt-8 flex justify-center">
					<a href={`#${BOX}`} className={ACTION}>
						Get your free AI report
					</a>
				</div>
			</PanelSection>

			<PanelSection>
				<PanelHead title="How it works" />
				<StepCards steps={REPORT_STEPS} className="mt-10 lg:mt-16 lg:grid-cols-3" />
			</PanelSection>

			<FaqFolded items={faqs} />

			<PanelSection>
				<GrowthPanel />
			</PanelSection>

			<Closing from="marketing-page-cta" quotes={false} />
		</PageShell>
	);
}
