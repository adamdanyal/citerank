import { ArrowRight } from "lucide-react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { SoonTag } from "@/components/citerank/v2/kit";
import { type AiTool, allTools, TOOL_COUNT } from "@/data/product";
import { useSiteMenu } from "@/lib/site-menu";
import { SectionHeading } from "./ui";

const TOOLS = allTools();
const SOON_COUNT = TOOLS.filter((tool) => tool.soon).length;

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
const SURFACE = "bg-zinc-100 ring-1 ring-zinc-200";
const LIFT =
	"transition-[color,background-color,box-shadow,translate] duration-200 hover:-translate-y-px motion-reduce:transition-none motion-reduce:hover:translate-y-0";

function Mark({ tool }: { tool: AiTool }) {
	if (tool.icon) return <AppLogo id={appIconId(tool.icon)} className="size-7" />;
	return (
		<span
			aria-hidden="true"
			className="inline-flex size-7 shrink-0 items-center justify-center rounded-[7px] bg-zinc-100 text-[13px] font-semibold text-zinc-600 ring-1 ring-zinc-200"
		>
			{tool.label.charAt(0)}
		</span>
	);
}

/* A tile opens the AI tool's own page, when the tool has one. */
function Tile({ tool, href }: { tool: AiTool; href?: string }) {
	// Copilot is known by its one word, and a screen reader still gets the full name.
	const maker = tool.label.startsWith("Microsoft ") ? "Microsoft " : "";
	const face = (
		<>
			<Mark tool={tool} />
			<span className="min-w-0 leading-[1.2] text-pretty">
				{maker ? <span className="sr-only">{maker}</span> : null}
				{tool.label.slice(maker.length)}
			</span>
			<span className="ml-auto flex shrink-0 items-center gap-2">
				{tool.soon ? <SoonTag /> : null}
				{href ? <ArrowRight className="size-4 text-zinc-500" aria-hidden="true" /> : null}
			</span>
		</>
	);
	const tile =
		"flex h-full min-h-14 items-center gap-3 rounded-[14px] bg-white px-4 py-2.5 text-[15px] font-medium text-zinc-950 shadow-card ring-1 ring-zinc-200/70";
	return (
		<li className="min-w-0">
			{href ? (
				<a href={href} className={`${tile} ${LIFT} hover:text-blue-700 hover:ring-zinc-300 ${FOCUS}`}>
					{face}
				</a>
			) : (
				<div className={tile}>{face}</div>
			)}
		</li>
	);
}

export function Tools() {
	const { trackers } = useSiteMenu();
	return (
		<section className="border-t border-zinc-200/80 bg-zinc-50/70">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<SectionHeading
					title="Every AI tool your buyers ask"
					lede="Each of your questions is asked once a day on every AI tool in your plan, in the tool itself, so you see the answer a real person gets."
				/>

				<p className="mt-10 text-[13px]/5 font-medium text-zinc-600 lg:mt-14">
					<span className="whitespace-nowrap">{TOOL_COUNT} AI tools tracked</span> ·{" "}
					<span className="whitespace-nowrap">{SOON_COUNT} more soon</span> ·{" "}
					<span className="whitespace-nowrap">nothing to install</span>
				</p>
				<div className="mt-5 grid gap-2.5 min-[480px]:grid-cols-2 min-[480px]:gap-3 lg:mt-6 lg:grid-cols-4">
					<ul className="contents" aria-label="AI tools, tracked today or coming soon">
						{TOOLS.map((tool) => (
							<Tile key={tool.id} tool={tool} href={trackers[tool.id]} />
						))}
					</ul>
				</div>

				<div
					className={`mt-13 flex flex-col items-start gap-6 rounded-2xl px-6 py-7 md:flex-row md:items-center md:justify-between md:gap-8 md:px-[38px] md:py-[34px] lg:mt-18 ${SURFACE}`}
				>
					<div className="min-w-0 max-w-[630px]">
						<p className="text-balance text-xl/[1.25] font-semibold tracking-[-0.025em] text-zinc-950 md:text-[23px]/[1.25]">
							From numbers to next steps.
						</p>
						<p className="mt-1.5 text-pretty text-sm/[1.55] text-zinc-600">
							See every part of CiteRank.com, from tracking to actions, content and AI agents.
						</p>
					</div>
					<a
						href="/platform"
						className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-[21px] text-[15px] font-medium leading-none whitespace-nowrap text-white ${LIFT} hover:bg-blue-700 max-md:w-full ${FOCUS}`}
					>
						Explore all features
						<ArrowRight className="size-4" aria-hidden="true" />
					</a>
				</div>
			</div>
		</section>
	);
}
