import { useEffect, useId, useRef, useState } from "react";
import { FOCUS, SMALL } from "@/components/citerank/v2/kit";
import { MARKET_READ_IN } from "@/data/market-costs";
import { SLOTS_PER_PACK, TOP_PLAN, toolNames, usd, YEARLY_PERCENT_OFF } from "@/data/product";
import {
	type Billing,
	barWidth,
	cents,
	count,
	DAYS_A_MONTH,
	MARKET_RATES,
	money,
	OUR_RATE,
	PLAN_PACK_USD,
	PLAN_TOOLS,
	packRate,
	roundRate,
} from "./cost-calculator-rates";

type FieldKey = "questions" | "tools" | "countries";

interface Range {
	min: number;
	max: number;
}

interface Field {
	key: FieldKey;
	label: string;
	hint: string;
	/** What may be typed. The slider covers a shorter stretch of it, in steps. */
	box: Range;
	slider: Range & { step: number };
}

/* The ranges are the controls' reach, not limits of the product: the slider runs to four times the middle plan's questions and the box to twenty times. */
const FIELDS: Field[] = [
	{
		key: "questions",
		label: "Questions",
		hint: "The buyer questions you want to track in AI answers.",
		box: { min: 1, max: TOP_PLAN.prompts * 20 },
		slider: { min: 10, max: TOP_PLAN.prompts * 4, step: 10 },
	},
	{
		key: "tools",
		label: "AI tools",
		hint: `${TOP_PLAN.name} tracks ${toolNames(PLAN_TOOLS)}.`,
		box: { min: 1, max: PLAN_TOOLS.length },
		slider: { min: 1, max: PLAN_TOOLS.length, step: 1 },
	},
	{
		key: "countries",
		label: "Countries",
		hint: `The countries you track in. More than one needs ${TOP_PLAN.name}.`,
		// The app lists a little over fifty countries to track in, so the box stops at fifty.
		box: { min: 1, max: 50 },
		slider: { min: 1, max: 20, step: 1 },
	},
];

const START: Record<FieldKey, number> = { questions: TOP_PLAN.prompts, tools: PLAN_TOOLS.length, countries: 1 };

const BILLING: { value: Billing; label: string }[] = [
	{ value: "monthly", label: "Monthly" },
	{ value: "yearly", label: `Yearly, save ${YEARLY_PERCENT_OFF}%` },
];

/* A reader hears the new result once the sliders have stood still this long, not at every step on the way. */
const SAY_AFTER_MS = 700;

const LABEL = "text-[0.9375rem] leading-snug font-medium text-ink";
const HINT = "mt-1.5 text-[0.8125rem] leading-[1.45] text-zinc-600";
const CAPTION = "text-[0.8125rem] leading-[1.45] font-medium text-zinc-600";
const BOX = `h-11 w-24 shrink-0 rounded-[10px] bg-white px-3 text-right text-[1rem] font-medium text-ink tabular-nums ring-1 ring-zinc-500 ring-inset ${FOCUS}`;
const BAR_ROW =
	"grid grid-cols-[5.75rem_minmax(0,1fr)_4.5rem] items-center gap-2.5 text-[0.8125rem] leading-snug sm:grid-cols-[7rem_minmax(0,1fr)_5.375rem] sm:text-[0.84375rem]";

function within(value: number, range: Range) {
	return Number.isNaN(value) ? range.min : Math.min(range.max, Math.max(range.min, value));
}

function plural(value: number, one: string, many: string) {
	return `${count(value)} ${value === 1 ? one : many}`;
}

function fits(tracked: number) {
	if (tracked <= TOP_PLAN.prompts) {
		return `Fits in one ${TOP_PLAN.name} plan: ${usd(TOP_PLAN.monthlyUsd)} a month, or ${usd(TOP_PLAN.yearlyUsd)} a year, for up to ${count(TOP_PLAN.prompts)} tracked questions on all ${PLAN_TOOLS.length} of its AI tools.`;
	}
	return `That is ${count(tracked)} tracked questions (questions × countries). ${TOP_PLAN.name} includes ${count(TOP_PLAN.prompts)}. Each extra ${SLOTS_PER_PACK} costs from ${usd(PLAN_PACK_USD)} a month per AI tool, about ${roundRate(packRate(PLAN_PACK_USD))} per 1,000 answers.`;
}

/* One label names both controls. The box keeps what is typed, so it can stand empty while a new number goes in; the sum reads it as the smallest number until then. */
function Slide({ field, value, onChange }: { field: Field; value: number; onChange: (value: number) => void }) {
	const id = useId();
	const [typed, setTyped] = useState<string>();
	const { box, slider } = field;
	return (
		<div>
			<div className="flex items-center justify-between gap-3">
				<label id={`${id}-label`} htmlFor={`${id}-box`} className={LABEL}>
					{field.label}
				</label>
				<input
					id={`${id}-box`}
					type="number"
					inputMode="numeric"
					min={box.min}
					max={box.max}
					step={1}
					value={typed ?? value}
					onChange={(event) => {
						setTyped(event.target.value);
						onChange(within(Number.parseInt(event.target.value, 10), box));
					}}
					onBlur={() => setTyped(undefined)}
					aria-describedby={`${id}-hint`}
					className={BOX}
				/>
			</div>
			<input
				type="range"
				min={slider.min}
				max={slider.max}
				step={slider.step}
				value={within(Math.round(value / slider.step) * slider.step, slider)}
				onChange={(event) => {
					setTyped(undefined);
					onChange(Number(event.target.value));
				}}
				aria-labelledby={`${id}-label`}
				aria-describedby={`${id}-hint`}
				className={`mt-2.5 block h-6 w-full cursor-pointer accent-rust ${FOCUS}`}
			/>
			<p id={`${id}-hint`} className={HINT}>
				{field.hint}
			</p>
		</div>
	);
}

function Bars({ answers, ourRate }: { answers: number; ourRate: number }) {
	const rows = [
		{ tool: "CiteRank.com", rate: ourRate, ours: true },
		...MARKET_RATES.map((entry) => ({ ...entry, ours: false })),
	];
	return (
		<ul className="mt-2.5 space-y-2.5">
			{rows.map((row) => (
				<li key={row.tool} className={BAR_ROW}>
					<span className={row.ours ? "font-medium text-ink" : "text-zinc-700"}>{row.tool}</span>
					{row.rate === undefined ? (
						<span className="col-span-2 text-zinc-600">No public price</span>
					) : (
						<>
							<span aria-hidden="true" className="h-2.5 overflow-hidden rounded-full bg-zinc-200">
								<span
									className={`block h-full rounded-full ${row.ours ? "bg-rust" : "bg-zinc-400"}`}
									style={{ width: barWidth(row.rate) }}
								/>
							</span>
							<span className="text-right font-medium text-ink tabular-nums">{money((answers / 1000) * row.rate)}</span>
						</>
					)}
				</li>
			))}
		</ul>
	);
}

/*
 * Questions times AI tools times countries times the days in a month: the AI
 * answers in a month, then what that many answers cost at the middle plan's
 * rate here and at each other tool's.
 */
export function CostCalculator() {
	const id = useId();
	const [values, setValues] = useState(START);
	const [billing, setBilling] = useState<Billing>("monthly");

	const answers = values.questions * values.tools * values.countries * DAYS_A_MONTH;
	const rate = OUR_RATE[billing];
	const cost = money((answers / 1000) * rate);
	const result = `${count(answers)} AI answers a month. ${cost} a month at the CiteRank.com ${TOP_PLAN.name} rate.`;

	const [said, setSaid] = useState("");
	const heard = useRef(result);
	useEffect(() => {
		if (result === heard.current) return;
		const timer = window.setTimeout(() => {
			heard.current = result;
			setSaid(result);
		}, SAY_AFTER_MS);
		return () => window.clearTimeout(timer);
	}, [result]);

	return (
		<section
			aria-labelledby={`${id}-title`}
			className="overflow-hidden rounded-card bg-white shadow-[0_32px_64px_-32px_rgb(26_25_23/0.28)] ring-1 ring-zinc-200"
		>
			<div className="relative flex h-10 items-center gap-1.5 border-b border-zinc-200 bg-paper-2 px-4">
				<span aria-hidden="true" className="size-2.5 rounded-full bg-zinc-300" />
				<span aria-hidden="true" className="size-2.5 rounded-full bg-zinc-300" />
				<span aria-hidden="true" className="size-2.5 rounded-full bg-zinc-300" />
				<p
					id={`${id}-title`}
					className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-0.5 text-[0.8125rem] leading-[1.45] whitespace-nowrap text-zinc-600 ring-1 ring-zinc-200 max-sm:hidden"
				>
					Cost per AI answer
				</p>
			</div>

			<div className="grid grid-cols-[minmax(0,1fr)] min-[861px]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
				<div className="min-w-0 space-y-6 border-zinc-200 p-5 max-[860px]:border-b sm:p-7 min-[861px]:border-r">
					{FIELDS.map((field) => (
						<Slide
							key={field.key}
							field={field}
							value={values[field.key]}
							onChange={(value) => setValues((current) => ({ ...current, [field.key]: value }))}
						/>
					))}
					<div>
						<p className={`${LABEL} flex items-center justify-between gap-3`}>
							Days a month
							<span className="text-[1rem] tabular-nums">{DAYS_A_MONTH}</span>
						</p>
						<p className={HINT}>Every question is asked once a day.</p>
					</div>
					<fieldset className="min-w-0">
						<legend className={LABEL}>CiteRank.com billing</legend>
						<div className="mt-2.5 inline-flex max-w-full flex-wrap gap-1 rounded-[1.375rem] bg-zinc-100 p-1">
							{BILLING.map((option) => (
								<button
									key={option.value}
									type="button"
									aria-pressed={billing === option.value}
									onClick={() => setBilling(option.value)}
									className={`h-10 rounded-full px-4 text-[0.875rem] font-medium whitespace-nowrap transition-[background-color,color,box-shadow] duration-150 ${FOCUS} ${
										billing === option.value
											? "bg-white text-ink shadow-card ring-1 ring-zinc-200"
											: "text-zinc-600 hover:text-ink"
									}`}
								>
									{option.label}
								</button>
							))}
						</div>
					</fieldset>
				</div>

				<div className="min-w-0 bg-paper p-5 sm:p-7">
					<p className={CAPTION}>AI answers a month</p>
					<p className="mt-1.5 font-heading text-[clamp(2.25rem,11vw,3rem)] leading-none font-semibold tracking-[-0.03em] text-ink">
						{count(answers)}
					</p>
					<p className={`${SMALL} mt-2.5 text-zinc-700 tabular-nums max-sm:min-h-[2.625rem]`}>
						{plural(values.questions, "question", "questions")} × {plural(values.tools, "AI tool", "AI tools")} ×{" "}
						{plural(values.countries, "country", "countries")} × {DAYS_A_MONTH} days
					</p>

					<div className="mt-4 rounded-xl bg-blue-50 px-4 py-3.5 ring-1 ring-blue-200 ring-inset">
						<p className="text-[0.8125rem] leading-[1.45] font-medium text-zinc-700">
							At the CiteRank.com {TOP_PLAN.name} rate
						</p>
						<p className="mt-1 font-heading text-[1.875rem] leading-[1.1] font-semibold tracking-[-0.03em] text-ink">
							{cost}
						</p>
						<p className="mt-1 text-[0.8125rem] leading-[1.5] text-zinc-700">
							a month for these answers, at {cents(rate)} for every 1,000, paid {billing}
						</p>
					</div>

					<p className={`${CAPTION} mt-5`}>The same answers at each tool’s middle-plan rate</p>
					<Bars answers={answers} ourRate={rate} />

					{/* The line has two lengths. The box keeps the room of the longer one at each width, so nothing under it moves when the line changes. */}
					<p className="mt-4 flex min-h-[7.625rem] items-center rounded-xl bg-white px-4 py-3 text-[0.8125rem] leading-[1.5] text-ink ring-1 ring-zinc-200 ring-inset min-[360px]:min-h-[6.375rem] sm:min-h-[5.4375rem] sm:text-[0.875rem]">
						{fits(values.questions * values.countries)}
					</p>
					<p className="mt-3 text-[0.8125rem] leading-[1.5] text-zinc-600">
						Rate = the middle plan’s public price ÷ the AI answers it gives, read in {MARKET_READ_IN}. What you really
						pay depends on what each plan allows.
					</p>
					<output aria-live="polite" className="sr-only">
						{said}
					</output>
				</div>
			</div>
		</section>
	);
}
