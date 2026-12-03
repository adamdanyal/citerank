import { CLOUD_PLATFORMS, PLANS, premiumPlanNames, STANDARD_PLATFORM_MENU } from "@workspace/config/plans";
import { appIconId, appLabel } from "@/components/citerank/v2/app-logo";
import { EngineIcon } from "./engines";
import { SectionHeading } from "./ui";

const MODELS = Object.keys(CLOUD_PLATFORMS);
/* The ones a brand picks from first, then the premium ones. */
const BOARD = [...STANDARD_PLATFORM_MENU, ...MODELS.filter((model) => !STANDARD_PLATFORM_MENU.includes(model))];
const RUNS_PER_DAY = Math.max(...Object.values(PLANS).map((plan) => plan.standardRunsPerDay));

function Tile({ model }: { model: string }) {
	return (
		<li className="flex h-14 items-center gap-3 rounded-xl bg-white px-4 text-[15px] font-medium text-zinc-900 shadow-card">
			<span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-zinc-50 ring-1 ring-zinc-200/70">
				<EngineIcon iconId={appIconId(model)} className="size-[18px]" />
			</span>
			<span className="min-w-0">
				{/* The mark beside it already says Google. */}
				<span className="block truncate">{appLabel(model).replace(/^Google /, "")}</span>
				{STANDARD_PLATFORM_MENU.includes(model) ? null : (
					<span className="block text-xs/4 font-normal text-zinc-500">Premium</span>
				)}
			</span>
		</li>
	);
}

export function ModelCoverage() {
	return (
		<section className="border-t border-zinc-200/80 bg-zinc-50/70">
			<div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
				<div className="lg:col-span-5">
					<SectionHeading
						title="Every AI tool your buyers ask"
						lede={`Your customers’ questions go to ${MODELS.length} AI tools, up to ${RUNS_PER_DAY} times a day, so you can tell whether you are being named more often or less.`}
					/>
				</div>
				<div className="lg:col-span-7">
					<ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3" aria-label="AI tools CiteRank.com tracks">
						{BOARD.map((model) => (
							<Tile key={model} model={model} />
						))}
					</ul>
					<p className="mt-4 text-pretty text-sm/6 text-zinc-600">
						Each brand tracks any {PLANS.basic.platformPicks} of the {STANDARD_PLATFORM_MENU.length} standard tools, or
						ChatGPT alone on {PLANS.starter.name}. Premium tools come with {premiumPlanNames()}.
					</p>
				</div>
			</div>
		</section>
	);
}
