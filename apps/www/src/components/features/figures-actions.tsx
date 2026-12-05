import { BOX, BOX_META, BOX_TITLE, CAPS, Sample, UP } from "./figures";
import { nth } from "./parts";
import { BRAND, QUESTION, RIVALS } from "./sample";

const ACTIONS = [
	{ name: "Win back citations on 3 pricing questions", score: 92, level: "Critical", status: "In progress · 4/6" },
	{ name: `Compete on 4 questions where ${RIVALS[0]} leads`, score: 88, level: "Critical", status: "New · 0/8" },
	{ name: `Write a page for “${QUESTION}”`, score: 81, level: "High", status: "In progress · 2/5" },
	{ name: "Protect your most cited comparison page", score: 77, level: "High", status: "New · 0/4" },
	{ name: "Add FAQ markup to /pricing", score: 73, level: "Medium", status: "On hold · 1/3" },
];

const HEAD = "flex items-start justify-between gap-4 border-b border-zinc-200 px-4 py-4 sm:px-5";

/** The Action Center's list: each action with its priority score, its level and how far its tasks have got. */
function TopActions() {
	return (
		<Sample says={`A sample of five actions for ${BRAND}, ranked by priority from 92 down to 73.`}>
			<div className={BOX}>
				<div className={HEAD}>
					<div>
						<p className={BOX_TITLE}>Top actions</p>
						<p className={`${BOX_META} mt-0.5`}>{BRAND} · by priority</p>
					</div>
					<p className={`${BOX_META} flex items-center gap-2`}>
						<span className="fx-pulse size-1.5 rounded-full bg-good" />
						Updated today
					</p>
				</div>
				<div className="px-4 pb-2 sm:px-5">
					<p
						className={`${CAPS} grid grid-cols-[minmax(0,1fr)_6.5rem] gap-3 py-3 sm:grid-cols-[minmax(0,1fr)_6.5rem_7.5rem]`}
					>
						<span>Action</span>
						<span>Priority</span>
						<span className="hidden sm:block">Status</span>
					</p>
					<ul>
						{ACTIONS.map((action, index) => (
							<li
								key={action.name}
								style={nth(index)}
								className="fx-up grid grid-cols-[minmax(0,1fr)_6.5rem] items-center gap-3 border-t border-zinc-200 py-3 sm:grid-cols-[minmax(0,1fr)_6.5rem_7.5rem]"
							>
								<span className="text-[0.8125rem] leading-5 font-semibold text-ink">{action.name}</span>
								<span className="flex items-center gap-1.5 text-[0.8125rem] leading-5 text-zinc-700">
									<span className="rounded-full bg-blue-50 px-2 text-[0.75rem] leading-5 font-semibold text-ink ring-1 ring-blue-200 tabular-nums">
										{action.score}
									</span>
									{action.level}
								</span>
								<span className="hidden text-[0.8125rem] leading-5 text-zinc-600 sm:block">{action.status}</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</Sample>
	);
}

const KPIS = [
	{ name: "AI visibility", value: "61.7", change: "+4.2 pts", goal: 103 },
	{ name: "Citations", value: "1,603", change: "+31%", goal: 110 },
	{ name: "Mentions", value: "2,412", change: "+24%", goal: 93 },
	{ name: "Share of voice", value: "20.7%", change: "+0.2 pts", goal: 90 },
	{ name: "AI referral traffic", value: "2,480", change: "+46%", goal: 83 },
];

/** The brand's KPIs, each with its value, its change and how far it has got toward its goal. */
function Kpis() {
	return (
		<Sample says="A sample of five KPIs with their values, their change and how close each is to its goal.">
			<div className={BOX}>
				<div className={HEAD}>
					<div>
						<p className={BOX_TITLE}>KPIs</p>
						<p className={`${BOX_META} mt-0.5`}>{BRAND} · Last 30 days</p>
					</div>
				</div>
				<div className="px-4 pb-2 sm:px-5">
					<p
						className={`${CAPS} grid grid-cols-[minmax(0,1fr)_4rem_minmax(0,9rem)] gap-3 py-3 sm:grid-cols-[minmax(0,1fr)_4rem_4.5rem_minmax(0,10rem)]`}
					>
						<span>KPI</span>
						<span className="text-right">Value</span>
						<span className="hidden text-right sm:block">Change</span>
						<span>Against goal</span>
					</p>
					<ul>
						{KPIS.map((kpi, index) => (
							<li
								key={kpi.name}
								className="grid grid-cols-[minmax(0,1fr)_4rem_minmax(0,9rem)] items-center gap-3 border-t border-zinc-200 py-3 text-[0.8125rem] leading-5 sm:grid-cols-[minmax(0,1fr)_4rem_4.5rem_minmax(0,10rem)]"
							>
								<span className="font-semibold text-ink">{kpi.name}</span>
								<span className="text-right text-zinc-700 tabular-nums">{kpi.value}</span>
								<span className={`hidden text-right tabular-nums sm:block ${UP}`}>{kpi.change}</span>
								<span className="flex items-center gap-2">
									<span className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper-2">
										<span
											style={{ ...nth(index), width: `${Math.min(kpi.goal, 100)}%` }}
											className="fx-grow block h-full rounded-full bg-rust"
										/>
									</span>
									<span className="w-10 text-right text-zinc-600 tabular-nums">{kpi.goal}%</span>
								</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</Sample>
	);
}

export const ACTION_FIGURES = { "top-actions": TopActions, kpis: Kpis };
