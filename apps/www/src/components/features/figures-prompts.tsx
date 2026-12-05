import { BOX, BOX_META, BOX_TITLE, CAPS, Sample } from "./figures";
import { nth } from "./parts";
import { BRAND, QUESTION } from "./sample";

const HEAD = "flex items-start justify-between gap-4 border-b border-zinc-200 px-4 py-4 sm:px-5";
const ROW =
	"grid grid-cols-[minmax(0,1fr)_5.5rem_4.5rem] items-center gap-3 sm:grid-cols-[minmax(0,1fr)_7rem_3rem_3rem_5rem]";

const TRACKED = [
	{ q: QUESTION, score: 82.4, cited: 24, pos: "#1.4", volume: "1.4k–3.7k" },
	{ q: "help desk with a shared inbox", score: 76.1, cited: 19, pos: "#1.7", volume: "580–1.1k" },
	{ q: "help desk pricing for small teams", score: 66.8, cited: 21, pos: "#2.1", volume: "1.1k–2.4k" },
	{ q: "best help desk for startups", score: 63.2, cited: 12, pos: "#2.2", volume: "880–1.6k" },
];

/** Tracked questions: each with its visibility, citations, position and estimated AI volume. */
function Tracked() {
	return (
		<Sample
			says={`A sample of four tracked questions for ${BRAND}, each with its visibility, citations, position and estimated monthly AI volume.`}
		>
			<div className={BOX}>
				<div className={HEAD}>
					<div>
						<p className={BOX_TITLE}>Tracked questions</p>
						<p className={`${BOX_META} mt-0.5`}>{BRAND} · Last 30 days</p>
					</div>
					<p className={`${BOX_META} flex items-center gap-2`}>
						<span className="fx-pulse size-1.5 rounded-full bg-good" />
						Updated today
					</p>
				</div>
				<div className="px-4 pb-2 sm:px-5">
					<p className={`${CAPS} ${ROW} py-3`}>
						<span>Question</span>
						<span>Visibility</span>
						<span className="hidden text-right sm:block">Cited</span>
						<span className="hidden text-right sm:block">Pos.</span>
						<span className="text-right">AI volume</span>
					</p>
					<ul>
						{TRACKED.map((row, index) => (
							<li key={row.q} className={`${ROW} border-t border-zinc-200 py-3 text-[0.8125rem] leading-5`}>
								<span className="truncate font-semibold text-ink">{row.q}</span>
								<span className="flex items-center gap-2">
									<span className="w-8 tabular-nums text-ink">{row.score}</span>
									<span className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper-2">
										<span
											style={{ ...nth(index), width: `${row.score}%` }}
											className="fx-grow block h-full rounded-full bg-rust"
										/>
									</span>
								</span>
								<span className="hidden text-right text-zinc-700 tabular-nums sm:block">{row.cited}</span>
								<span className="hidden text-right text-zinc-700 tabular-nums sm:block">{row.pos}</span>
								<span className="text-right text-zinc-700 tabular-nums">{row.volume}</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</Sample>
	);
}

const VOLUMES = [
	{ q: QUESTION, low: 1400, high: 3700, sure: "High" },
	{ q: "help desk pricing for small teams", low: 1100, high: 2400, sure: "High" },
	{ q: "best help desk for startups", low: 880, high: 1600, sure: "Medium" },
	{ q: "help desk with a shared inbox", low: 580, high: 1100, sure: "Medium" },
	{ q: "help desk that works with Slack", low: 140, high: 570, sure: "Low" },
];

const SCALE = 4000;

/** Estimated monthly AI volume for each question, as a range with how sure the estimate is. */
function Volumes() {
	return (
		<Sample says="A sample of five questions ranked by estimated monthly AI volume, each shown as a range with a confidence level.">
			<div className={BOX}>
				<div className={HEAD}>
					<div>
						<p className={BOX_TITLE}>Question volumes</p>
						<p className={`${BOX_META} mt-0.5`}>Estimated AI searches a month</p>
					</div>
					<p className={BOX_META}>Estimate</p>
				</div>
				<ul className="space-y-3 px-4 py-4 sm:px-5">
					{VOLUMES.map((row, index) => (
						<li key={row.q} className="text-[0.8125rem] leading-5">
							<p className="flex justify-between gap-3">
								<span className="truncate text-ink">{row.q}</span>
								<span className="shrink-0 text-zinc-600 tabular-nums">
									{row.low.toLocaleString("en-US")}–{row.high.toLocaleString("en-US")} · {row.sure}
								</span>
							</p>
							<span className="relative mt-1.5 block h-1.5 rounded-full bg-paper-2">
								<span
									style={{
										...nth(index),
										left: `${(row.low / SCALE) * 100}%`,
										width: `${((row.high - row.low) / SCALE) * 100}%`,
									}}
									className="fx-grow absolute inset-y-0 rounded-full bg-ink"
								/>
							</span>
						</li>
					))}
				</ul>
			</div>
		</Sample>
	);
}

export const PROMPT_FIGURES = { tracked: Tracked, volumes: Volumes };
