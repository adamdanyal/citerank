import {
	AppWindow,
	Building2,
	Car,
	Factory,
	GraduationCap,
	HeartPulse,
	Landmark,
	type LucideIcon,
	Package,
	Plane,
	Scale,
	ShoppingBag,
	Sparkles,
} from "lucide-react";
import type { Industry } from "@/data/industries";
import { planTools, STARTER_PLAN, TOP_PLAN } from "@/data/product";

const SYMBOLS: Record<string, LucideIcon> = {
	"saas-technology": AppWindow,
	"ai-startups-companies": Sparkles,
	"ecommerce-retail": ShoppingBag,
	"consumer-brands-cpg": Package,
	healthcare: HeartPulse,
	"financial-services-banking": Landmark,
	"legal-services": Scale,
	"education-edtech": GraduationCap,
	"manufacturing-industrial": Factory,
	"automotive-mobility": Car,
	"real-estate": Building2,
	"travel-hospitality": Plane,
};

/* What tracking covers, from the plans themselves: nothing here is a measured figure. */
const COVERS = [
	{ value: String(STARTER_PLAN.prompts), label: `questions on ${STARTER_PLAN.name}` },
	{ value: String(planTools(TOP_PLAN).length), label: `AI tools on ${TOP_PLAN.name}` },
	{ value: "Daily", label: `every question is asked on ${STARTER_PLAN.name}` },
];

/* The kind of question, read from its own words. */
function kindOf(question: string): string {
	if (/alternativ|replace/i.test(question)) return "Alternatives";
	if (/\bor\b|\bvs\b|compare|better/i.test(question)) return "Comparison";
	if (/near me|\bin [A-Z]/.test(question)) return "Local";
	if (/\bbest\b|\btop\b|cheapest|lowest|longest/i.test(question)) return "Best of";
	if (/^(who|which|where)\b/i.test(question)) return "Shortlist";
	return "Advice";
}

/** Beside an industry page's head: the questions people in that field ask, in a window, with the sources AI quotes for them. */
export function IndustryVisual({ industry }: { industry: Industry }) {
	const Mark = SYMBOLS[industry.slug] ?? Sparkles;
	return (
		<div className="relative min-w-0 max-lg:hidden sm:pb-32">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-[8%_0_0_9%] rounded-full bg-[radial-gradient(circle,rgb(184_77_37/0.13),transparent_68%)]"
			/>
			<div className="relative ml-auto w-full max-w-[35.5rem] rounded-[24px] bg-white p-3.5 shadow-[0_30px_80px_rgb(26_25_23/0.14)] ring-1 ring-zinc-200 sm:p-[1.125rem]">
				<div className="flex items-center justify-between gap-4 px-1 pt-1.5 pb-4">
					<span aria-hidden="true" className="flex gap-1.5">
						<span className="size-2 rounded-full bg-zinc-300" />
						<span className="size-2 rounded-full bg-zinc-300" />
						<span className="size-2 rounded-full bg-zinc-300" />
					</span>
					<span className="truncate text-[0.75rem] leading-4 text-zinc-600">{industry.name}</span>
				</div>
				<div className="rounded-[17px] bg-paper-2 p-4 sm:p-5">
					<p className="text-[0.75rem] leading-4 font-medium text-zinc-600">Example questions</p>
					<p className="mt-2 font-heading text-[1.25rem] leading-[1.2] font-semibold text-balance text-ink sm:text-[1.4375rem]">
						{industry.promptsLabel}
					</p>
					<ul className="mt-5 grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
						{COVERS.map((cover) => (
							<li
								key={cover.label}
								className="flex min-w-0 items-baseline gap-2 rounded-xl bg-white p-3 ring-1 ring-zinc-200 min-[420px]:block sm:p-3.5"
							>
								<span className="block text-[1.25rem] leading-none font-semibold text-ink sm:text-[1.375rem]">
									{cover.value}
								</span>
								<span className="block text-[0.75rem] leading-[1.35] text-zinc-600 min-[420px]:mt-1.5">
									{cover.label}
								</span>
							</li>
						))}
					</ul>
					<ul className="mt-4 grid gap-2">
						{industry.prompts.map((prompt) => (
							<li
								key={prompt}
								className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-[11px] bg-white px-3.5 py-3 text-[0.8125rem] leading-[1.4] text-ink ring-1 ring-zinc-200"
							>
								<span className="min-w-0 [overflow-wrap:anywhere]">{prompt}</span>
								<span className="rounded-full bg-blue-50 px-2 py-1 text-[0.75rem] leading-none font-medium whitespace-nowrap text-blue-800">
									{kindOf(prompt)}
								</span>
							</li>
						))}
					</ul>
				</div>
			</div>
			<div className="relative w-full rounded-[17px] bg-white p-[1.125rem] shadow-[0_24px_65px_rgb(26_25_23/0.15)] ring-1 ring-zinc-200 max-sm:mt-3 sm:absolute sm:bottom-0 sm:left-0 sm:w-[15.5rem] lg:-left-6">
				<p className="text-[0.8125rem] leading-5 font-semibold text-ink">Sources AI quotes</p>
				<ol className="mt-1">
					{industry.sources.map((source, index) => (
						<li key={source} className="mt-2 flex items-center gap-2.5 text-[0.75rem] leading-4 text-zinc-700">
							<span
								aria-hidden="true"
								className="grid size-7 shrink-0 place-items-center rounded-lg bg-blue-50 text-[0.75rem] font-bold text-blue-800"
							>
								{String(index + 1).padStart(2, "0")}
							</span>
							{source}
						</li>
					))}
				</ol>
			</div>
			<div
				aria-hidden="true"
				className="absolute right-0 bottom-[4.75rem] grid size-[5.5rem] place-items-center rounded-[26px] bg-white text-rust shadow-[0_24px_60px_rgb(26_25_23/0.12)] ring-1 ring-zinc-200 max-sm:hidden lg:-right-5 lg:bottom-12 lg:size-[7rem]"
			>
				<Mark className="size-10 lg:size-12" strokeWidth={1.75} />
			</div>
		</div>
	);
}
