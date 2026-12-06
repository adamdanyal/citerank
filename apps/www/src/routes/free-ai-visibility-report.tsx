import { createFileRoute } from "@tanstack/react-router";
import { GrowthPanel } from "@/components/citerank/pricing/growth-panel";
import { Closing } from "@/components/citerank/v2/closing";
import { FaqFolded } from "@/components/citerank/v2/faq";
import { LiftedRows, PanelHead, SMALL, StepCards, SUBHEAD, Tick } from "@/components/citerank/v2/kit";
import { PageHead, PageShell, PanelSection } from "@/components/citerank/v2/shell";
import { ReportForm } from "@/components/report/form";
import { SampleReport } from "@/components/report/sample";
import { REPORT_FAQS, REPORT_GETS, REPORT_SHOWS, REPORT_STEPS } from "@/data/report";
import { REPORT_PATH } from "@/lib/report";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta } from "@/lib/seo";

const title = "Free AI Visibility Report for Your Company · CiteRank.com";
const description =
	"Free report: how ChatGPT, Gemini and Google’s AI answer up to 25 buyer questions, who they name and which sites they cite. Sent as a PDF by email.";

/* A ticked line keeps to one line on a small phone: its type gives way first. */
const TICKED_LINE =
	"text-lead max-sm:whitespace-nowrap max-sm:text-[length:min(var(--text-lead),calc((100vw_-_5rem)_/_15.2))]";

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

/* The form first, then what is in the report, how it is made, a sample of its first page, the objections and the offer. */
function ReportPage() {
	const { faqs } = Route.useLoaderData();
	return (
		<PageShell>
			<PageHead
				title="Free AI visibility report"
				lede="Find out if ChatGPT, Gemini and Google’s AI name your company when buyers ask, in a PDF sent by email."
			/>

			<PanelSection>
				<div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12 lg:gap-8">
					<div className="min-w-0 lg:col-span-7">
						<ReportForm />
					</div>
					{/* On a phone the three lines stand over the form, where they are read before it is filled in. */}
					<aside className="min-w-0 max-lg:order-first lg:sticky lg:top-28 lg:col-span-5 lg:self-start lg:pl-8">
						<h2 className={`${SUBHEAD} text-ink`}>In your inbox</h2>
						<ul className="mt-6 space-y-4">
							{REPORT_GETS.map((line) => (
								<li key={line} className={`flex items-start gap-4 leading-snug text-ink ${TICKED_LINE}`}>
									<Tick className="size-7" />
									<span className="min-w-0">{line}</span>
								</li>
							))}
						</ul>
						<p className={`${SMALL} mt-6 text-zinc-600`}>Each company can ask for a new report every 30 days.</p>
					</aside>
				</div>
			</PanelSection>

			<PanelSection>
				<PanelHead title="What is in the report">
					<p className="text-zinc-600">Four pages, made from the answers we collect for you.</p>
				</PanelHead>
				<div className="mt-10 lg:mt-16">
					<LiftedRows items={REPORT_SHOWS} />
				</div>
			</PanelSection>

			<PanelSection>
				<PanelHead title="How it works" />
				<StepCards steps={REPORT_STEPS} className="mt-10 lg:mt-16 lg:grid-cols-3" />
			</PanelSection>

			<PanelSection>
				<PanelHead title="A sample first page">
					<p className="text-zinc-600">Made-up figures for a made-up company.</p>
				</PanelHead>
				<div className="mt-10 lg:mt-16">
					<SampleReport />
				</div>
				<p className={`${SMALL} mt-5 text-zinc-600`}>
					Pages 2 to 4 list every question we asked, set out the first things to do, and end on our two plans.
				</p>
			</PanelSection>

			<FaqFolded items={faqs} />

			<PanelSection>
				<GrowthPanel />
			</PanelSection>

			<Closing from="marketing-page-cta" quotes={false} />
		</PageShell>
	);
}
