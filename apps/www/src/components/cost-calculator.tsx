import { useId, useState } from "react";
import { appIconId } from "@/components/citerank/v2/app-logo";
import { BODY, CARD_LIFT, FOCUS, LINK, SMALL, SUBHEAD } from "@/components/citerank/v2/kit";
import { EngineIcon } from "@/components/home/engines";
import {
	type AiTool,
	answersPerMonth,
	CUSTOM_PLAN,
	ENTRY_PLAN,
	type ProductPlan,
	planTools,
	SLOTS_PER_PACK,
	TOP_PLAN,
	type ToolTier,
	toolsOnSale,
	usd,
	usdPerThousandAnswers,
} from "@/data/product";
import { type ToolPacks, trackingCost } from "@/lib/tracking-cost";

const TOOLS = toolsOnSale();
const STARTER_IDS = planTools(ENTRY_PLAN).map((tool) => tool.id);

const MAX_QUESTIONS = CUSTOM_PLAN.prompts;
const DAYS = [28, 29, 30, 31];

const count = (value: number) => value.toLocaleString("en-US");
const cents = (value: number) => `$${value.toFixed(2)}`;

const TIER_NOTE: Record<ToolTier, string> = {
	starter: `In ${ENTRY_PLAN.name} and ${TOP_PLAN.name}`,
	growth: `In ${TOP_PLAN.name}`,
	extra: `Add-on for ${TOP_PLAN.name}`,
};

function wholeQuestions(typed: string) {
	const value = Math.round(Number(typed));
	return Number.isFinite(value) && value >= 1 ? Math.min(MAX_QUESTIONS, value) : 0;
}

const FIELD = `h-12 w-full rounded-[10px] bg-white px-4 text-[1rem] text-ink ring-1 ring-zinc-500 ring-inset transition-colors duration-200 hover:bg-paper-2 ${FOCUS}`;
const LABEL = `${SMALL} block font-medium text-ink`;

function Mark({ tool }: { tool: AiTool }) {
	return (
		<span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-paper-2 text-[13px] font-semibold text-zinc-600 ring-1 ring-zinc-200">
			{tool.icon ? <EngineIcon iconId={appIconId(tool.icon)} className="size-4" /> : tool.label.charAt(0)}
		</span>
	);
}

function Figure({ label, value, note }: { label: string; value: string; note?: string }) {
	return (
		<div className="border-t border-zinc-300 py-4 first:border-t-0 first:pt-0">
			<dt className={`${SMALL} text-zinc-600`}>{label}</dt>
			<dd className="mt-1 font-heading text-[1.75rem] leading-[1.15] font-bold tracking-[-0.02em] text-ink tabular-nums">
				{value}
			</dd>
			{note ? <dd className={`${SMALL} mt-1 text-zinc-600`}>{note}</dd> : null}
		</div>
	);
}

function plural(value: number, one: string, many: string) {
	return `${count(value)} ${value === 1 ? one : many}`;
}

function packNote(packs: ToolPacks[]) {
	const list = packs.map((pack) => `${plural(pack.packs, "pack", "packs")} for ${pack.tool.label}`).join(", ");
	return `With ${list}. A pack adds ${SLOTS_PER_PACK} questions on one AI tool.`;
}

function fullUseNote(plan: ProductPlan) {
	return `At full use, ${plan.name} gives ${count(answersPerMonth(plan))} answers a month, at ${cents(usdPerThousandAnswers(plan))} for every 1,000.`;
}

/* What stands in place of a cost while the pick cannot be priced. */
function missing(questions: number, tools: AiTool[]) {
	if (questions === 0) return "Enter how many questions you track.";
	if (tools.length === 0) return "Pick at least one AI tool to see your cost.";
	return `This pick has no list price. Ask us about the ${CUSTOM_PLAN.name} plan at team@citerank.com.`;
}

function Cost({ questions, tools, days }: { questions: number; tools: AiTool[]; days: number }) {
	const answers = questions * tools.length * days;
	const result = answers > 0 ? trackingCost(questions, tools) : undefined;
	if (!result) return <p className={`${BODY} mt-4 text-zinc-700`}>{missing(questions, tools)}</p>;
	const custom = questions >= CUSTOM_PLAN.prompts || result.monthlyUsd >= CUSTOM_PLAN.fromMonthlyUsd;
	return (
		<>
			<p className={`${SMALL} mt-2 text-zinc-600 tabular-nums`}>
				{plural(questions, "question", "questions")} × {plural(tools.length, "AI tool", "AI tools")} × {days} days
			</p>
			<dl className="mt-6">
				<Figure label="Answers in the month" value={count(answers)} />
				<Figure
					label="Plan that fits"
					value={result.plan.name}
					note={result.packs.length > 0 ? packNote(result.packs) : fullUseNote(result.plan)}
				/>
				<Figure label="Price a month" value={usd(result.monthlyUsd)} note="List price, paid monthly." />
				<Figure label="For every 1,000 answers" value={cents((result.monthlyUsd / answers) * 1000)} />
			</dl>
			{custom ? (
				<p className={`${SMALL} mt-2 text-zinc-700`}>
					At this size, ask about the {CUSTOM_PLAN.name} plan, sold by contract from {usd(CUSTOM_PLAN.fromMonthlyUsd)} a
					month:{" "}
					<a href="mailto:team@citerank.com?subject=Custom%20plan" className={`${LINK} text-ink`}>
						team@citerank.com
					</a>
				</p>
			) : null}
		</>
	);
}

function ToolPick({ tool, picked, onToggle }: { tool: AiTool; picked: boolean; onToggle: () => void }) {
	return (
		<label
			className={`flex cursor-pointer items-center gap-3 rounded-[10px] bg-white px-3 py-2.5 ring-1 ring-inset transition-colors duration-200 hover:bg-paper-2 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-rust ${picked ? "ring-rust" : "ring-zinc-300"}`}
		>
			<input type="checkbox" checked={picked} onChange={onToggle} className="size-4 shrink-0 accent-rust" />
			<Mark tool={tool} />
			<span className="min-w-0">
				<span className="block text-[0.9375rem] leading-snug font-medium text-ink">{tool.label}</span>
				<span className="block text-[0.8125rem] leading-snug text-zinc-600">{TIER_NOTE[tool.tier]}</span>
			</span>
		</label>
	);
}

/* Questions times AI tools times days: the answers a month, the plan that covers them and the price of every 1,000. */
export function CostCalculator() {
	const id = useId();
	// The field keeps what was typed, so it can stand empty while a new number goes in.
	const [typed, setTyped] = useState(String(ENTRY_PLAN.prompts));
	const [picked, setPicked] = useState(() => new Set(STARTER_IDS));
	const [days, setDays] = useState(30);

	const questions = wholeQuestions(typed);
	const tools = TOOLS.filter((tool) => picked.has(tool.id));

	const toggle = (toolId: string) =>
		setPicked((current) => {
			const next = new Set(current);
			if (next.has(toolId)) next.delete(toolId);
			else next.add(toolId);
			return next;
		});

	return (
		<div
			className={`${CARD_LIFT} grid grid-cols-[minmax(0,1fr)] overflow-hidden lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]`}
		>
			<form className="min-w-0 p-6 sm:p-8" onSubmit={(event) => event.preventDefault()}>
				<h2 className={`${SUBHEAD} text-ink`}>Your tracking</h2>
				<div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2">
					<div className="min-w-0">
						<label htmlFor={`${id}-questions`} className={LABEL}>
							Questions you track
						</label>
						<input
							id={`${id}-questions`}
							type="number"
							inputMode="numeric"
							min={1}
							max={MAX_QUESTIONS}
							step={1}
							value={typed}
							onChange={(event) => setTyped(event.target.value)}
							onBlur={() => setTyped(String(questions || ENTRY_PLAN.prompts))}
							className={`${FIELD} mt-2 tabular-nums`}
						/>
					</div>
					<div className="min-w-0">
						<label htmlFor={`${id}-days`} className={LABEL}>
							Days in the month
						</label>
						<select
							id={`${id}-days`}
							value={days}
							onChange={(event) => setDays(Number(event.target.value))}
							className={`${FIELD} mt-2 tabular-nums`}
						>
							{DAYS.map((value) => (
								<option key={value} value={value}>
									{value} days
								</option>
							))}
						</select>
					</div>
				</div>

				<fieldset className="mt-6 min-w-0">
					<legend className={LABEL}>AI tools you track on</legend>
					<ul className="mt-2 grid grid-cols-[minmax(0,1fr)] gap-2 sm:grid-cols-2">
						{TOOLS.map((tool) => (
							<li key={tool.id} className="min-w-0">
								<ToolPick tool={tool} picked={picked.has(tool.id)} onToggle={() => toggle(tool.id)} />
							</li>
						))}
					</ul>
				</fieldset>
			</form>

			<div className="min-w-0 bg-paper-2 p-6 sm:p-8" aria-live="polite">
				<h2 className={`${SUBHEAD} text-ink`}>Your cost</h2>
				<Cost questions={questions} tools={tools} days={days} />
			</div>
		</div>
	);
}
