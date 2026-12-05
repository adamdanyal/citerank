import { ArrowRight } from "lucide-react";
import { PREVIEW } from "@/components/citerank/product/data";
import { appIconId } from "@/components/citerank/v2/app-logo";
import { type AiTool, planTools, TOP_PLAN } from "@/data/product";
import { useListedPaths } from "@/lib/site-menu";
import { EngineIcon } from "./engines";
import { CARD, ExampleTag, SectionHeading } from "./ui";

const BRAND = PREVIEW.brand;
const QUESTION = "Best help desk software for B2B SaaS companies";

/* One made-up day for the sample brand: its place in each AI tool's answer, who was named first and the sites cited. */
const SAMPLE: Record<string, { place: number | null; first: string; cites: string }> = {
	chatgpt: { place: 1, first: BRAND, cites: "quaildesk.com, g2.com" },
	gemini: { place: 3, first: "Queueloft", cites: "g2.com, reddit.com" },
	"google-ai-overviews": { place: null, first: "Northqueue", cites: "capterra.com, zdnet.com" },
	"google-ai-mode": { place: 2, first: "Queueloft", cites: "quaildesk.com, techradar.com" },
	"bing-ai-mode": { place: null, first: "Ticketwren", cites: "techradar.com, reddit.com" },
};

const ROWS = planTools(TOP_PLAN).flatMap((tool) => {
	const answer = SAMPLE[tool.id];
	return answer ? [{ tool, ...answer }] : [];
});
const NAMED = ROWS.filter((row) => row.place !== null).length;

const PLACES = ["First", "Second", "Third"];
const PLACE_LABEL = `${BRAND}'s place`;

function standing(place: number | null) {
	if (place === null) return "Not named";
	return PLACES[place - 1] ?? `Place ${place}`;
}

const POINTS = [
	{ title: "A score for each AI tool", body: "Visibility, share of voice and position, tool by tool." },
	{ title: "The answers side by side", body: "Read what each tool said about you on the same day." },
	{ title: "Where a competitor leads", body: "See the tools where someone else is named first." },
];

const LINKS = [
	{ href: "/features/answer-engine-insights", label: "How answers are compared" },
	{ href: "/features/competitor-tracking-benchmarking", label: "How competitors are tracked" },
];

const COLUMNS = "md:grid md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.5fr)] md:gap-x-6";
const LABEL = "text-[13px] font-medium text-zinc-500";

function Mark({ tool }: { tool: AiTool }) {
	return (
		<span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-zinc-50 text-[13px] font-semibold text-zinc-600 ring-1 ring-zinc-200/70">
			{tool.icon ? <EngineIcon iconId={appIconId(tool.icon)} className="size-[18px]" /> : tool.label.charAt(0)}
		</span>
	);
}

export function OneQuestion() {
	const listed = useListedPaths();
	const links = LINKS.filter((link) => listed(link.href));
	return (
		<section className="border-t border-zinc-200/80 bg-zinc-50/70">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<SectionHeading
					title="One question, a different answer on each AI tool"
					lede="AI tools do not agree with each other. Every tool in your plan gets the same question on the same day, and the answers are set side by side."
				/>

				<figure className="mt-10">
					<div className={`overflow-hidden ${CARD}`}>
						<p className="border-b border-zinc-200/80 px-4 py-4 text-[15px] text-zinc-950 sm:px-6">
							<span className={`${LABEL} block`}>Question</span>
							<span className="mt-0.5 block font-semibold text-pretty">“{QUESTION}”</span>
						</p>
						<div aria-hidden="true" className={`hidden px-4 py-3 sm:px-6 ${LABEL} ${COLUMNS}`}>
							<span>AI tool</span>
							<span>{PLACE_LABEL}</span>
							<span>Named first</span>
							<span>Sites cited</span>
						</div>
						<ul>
							{ROWS.map((row) => (
								<li
									key={row.tool.id}
									className={`border-t border-zinc-200/80 px-4 py-4 text-sm/6 text-zinc-700 first:border-t-0 sm:px-6 md:items-center md:first:border-t ${COLUMNS}`}
								>
									<p className="flex items-center gap-3 text-[15px] font-medium text-zinc-950">
										<Mark tool={row.tool} />
										{row.tool.label}
									</p>
									<p className="mt-3 md:mt-0">
										<span className={`${LABEL} mr-2 md:sr-only`}>{PLACE_LABEL}</span>
										<span
											className={`inline-block rounded-md px-2 py-0.5 text-[13px] font-medium ring-1 ${row.place === null ? "bg-zinc-100 text-zinc-600 ring-zinc-200" : "bg-blue-50 text-blue-700 ring-blue-200"}`}
										>
											{standing(row.place)}
										</span>
									</p>
									<p className="mt-1.5 md:mt-0">
										<span className={`${LABEL} mr-2 md:sr-only`}>Named first</span>
										{row.first}
									</p>
									<p className="mt-1.5 text-zinc-600 md:mt-0">
										<span className={`${LABEL} mr-2 md:sr-only`}>Sites cited</span>
										{row.cites}
									</p>
								</li>
							))}
						</ul>
						<p className="border-t border-zinc-200/80 bg-zinc-50/70 px-4 py-3 text-sm text-zinc-700 sm:px-6">
							{BRAND} is named in {NAMED} of {ROWS.length} answers.
						</p>
					</div>
					<figcaption className="mt-3">
						<ExampleTag>{BRAND} is a made-up help desk brand.</ExampleTag>
					</figcaption>
				</figure>

				<ul className="mt-10 grid gap-x-10 gap-y-6 md:grid-cols-3">
					{POINTS.map((point) => (
						<li key={point.title} className="border-t border-zinc-200 pt-5">
							<h3 className="text-base font-semibold tracking-[-0.01em] text-zinc-950">{point.title}</h3>
							<p className="mt-1.5 text-pretty text-[15px]/6 text-zinc-600">{point.body}</p>
						</li>
					))}
				</ul>
				{links.length > 0 ? (
					<p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm/6">
						{links.map((link) => (
							<a
								key={link.href}
								href={link.href}
								className="inline-flex items-center gap-1 rounded-sm font-medium text-blue-700 underline decoration-dotted underline-offset-4 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
							>
								{link.label}
								<ArrowRight className="size-3.5" aria-hidden="true" />
							</a>
						))}
					</p>
				) : null}
			</div>
		</section>
	);
}
