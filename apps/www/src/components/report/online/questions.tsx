import { Check, ChevronRight, Minus, X } from "lucide-react";
import { CARD_LIFT, FOCUS, LIST_CARD, MONO, SMALL, StepDisc, SUBHEAD } from "@/components/citerank/v2/kit";
import { countryInSentence, list, QUESTIONS, STATUS } from "@/lib/report-card/copy";
import type { Mark, ReportCard, ReportEngine } from "@/lib/report-card/payload";
import {
	engineLabel,
	engineShort,
	growthEngineRows,
	mainEngineRows,
	namedIn,
	type QuestionGroup,
	type QuestionLine,
	questionGroups,
	questionSummary,
	questionsVerdict,
	searchesLabel,
	topMissed,
} from "@/lib/report-card/rules";
import { Part } from "./frame";
import { Note } from "./parts";

const MARK_LOOK: Record<Mark, string> = {
	named: "bg-rust text-paper",
	missed: "bg-paper-2 text-zinc-700 ring-1 ring-inset ring-zinc-300",
	none: "border border-dashed border-zinc-400 text-zinc-600",
};
const MARK_MEANS: Record<Mark, string> = {
	named: QUESTIONS.legendNamed,
	missed: QUESTIONS.legendMissed,
	none: QUESTIONS.legendNone,
};
const MARK_SIGN: Record<Mark, typeof Check> = { named: Check, missed: X, none: Minus };
const MARK =
	"inline-flex h-7 items-center gap-1 rounded-full pr-2.5 pl-2 text-[0.8125rem] leading-none font-medium whitespace-nowrap";

/* A tick for a tool that named the company, a cross for one that answered without it, a dash for no answer. */
function MarkSign({ mark }: { mark: Mark }) {
	const Sign = MARK_SIGN[mark];
	return <Sign aria-hidden="true" strokeWidth={2.5} className="size-3.5 shrink-0" />;
}

/* What one AI tool did with one question: its name on a mark whose sign and look say whether it named the company. */
function ToolMark({ engine, mark, lighter }: { engine: ReportEngine; mark: Mark; lighter: boolean }) {
	return (
		<li className={`${MARK} ${MARK_LOOK[mark]} ${lighter ? "opacity-70" : ""}`}>
			<MarkSign mark={mark} />
			<span aria-hidden="true">{engineShort(engine)}</span>
			<span className="sr-only">
				{engineLabel(engine)}: {MARK_MEANS[mark]}
			</span>
		</li>
	);
}

function Legend({ lighter }: { lighter: boolean }) {
	return (
		<div className={`${SMALL} mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-zinc-700`}>
			{(["named", "missed", "none"] as const).map((mark) => (
				<span key={mark} className="inline-flex items-center gap-2">
					<span aria-hidden="true" className={`${MARK} ${MARK_LOOK[mark]}`}>
						<MarkSign mark={mark} />
						AI tool
					</span>
					{MARK_MEANS[mark]}
				</span>
			))}
			{lighter ? <span className="text-zinc-600">{QUESTIONS.growthKey}</span> : null}
		</div>
	);
}

interface Tools {
	main: ReportEngine[];
	growth: ReportEngine[];
	withVolume: boolean;
}

function Row({ line, tools }: { line: QuestionLine; tools: Tools }) {
	return (
		<li className="grid gap-x-8 gap-y-3 border-t border-zinc-200 py-5 lg:grid-cols-12 lg:items-start print:grid-cols-12 print:items-start print:py-4">
			<div className="flex items-start gap-3 lg:col-span-6 print:col-span-6">
				<span aria-hidden="true" className={`${MONO} w-6 shrink-0 pt-0.5 text-right`}>
					{line.number}
				</span>
				<p className="min-w-0 text-ink">
					{line.text}
					{line.textEn ? <span className={`${SMALL} block text-zinc-600`}>{line.textEn}</span> : null}
					{line.fit === "related" ? <span className={`${SMALL} block text-zinc-600`}>{QUESTIONS.related}</span> : null}
				</p>
			</div>
			<div className="max-lg:pl-9 lg:col-span-6 print:col-span-6 print:pl-0!">
				<ul className="flex flex-wrap gap-2">
					{tools.main.map((engine) => (
						<ToolMark key={engine} engine={engine} mark={line.named[engine] ?? "none"} lighter={false} />
					))}
					{tools.growth.map((engine) => (
						<ToolMark key={engine} engine={engine} mark={line.named[engine] ?? "none"} lighter />
					))}
				</ul>
				<p className={`${SMALL} mt-2 text-zinc-600`}>
					{[
						line.instead ? QUESTIONS.instead(line.instead) : null,
						tools.withVolume ? `${QUESTIONS.colSearches}: ${searchesLabel(line.volume)}` : null,
					]
						.filter(Boolean)
						.join(". ")}
				</p>
			</div>
		</li>
	);
}

/* One topic's questions, folded behind a row that says how many there are and how many named the company. */
function Group({ card, group, tools, open }: { card: ReportCard; group: QuestionGroup; tools: Tools; open: boolean }) {
	const named = namedIn(card, group.lines);
	return (
		<details open={open} className={`${CARD_LIFT} group`}>
			<summary
				className={`flex cursor-pointer list-none flex-wrap items-center gap-x-4 gap-y-1 rounded-card px-6 py-5 select-none sm:px-8 [&::-webkit-details-marker]:hidden ${FOCUS}`}
			>
				<ChevronRight
					aria-hidden="true"
					className="size-5 shrink-0 text-zinc-500 transition-transform duration-200 ease-out group-open:rotate-90 motion-reduce:transition-none print:hidden"
				/>
				<span className="min-w-0 flex-1 font-medium text-ink">{group.product ?? QUESTIONS.ungrouped}</span>
				<span className={`${SMALL} shrink-0 text-zinc-600 max-sm:w-full max-sm:pl-9`}>
					{QUESTIONS.groupCount(group.lines.length)}
					<span aria-hidden="true">, </span>
					<span className={named > 0 ? "font-medium text-ink" : ""}>
						{QUESTIONS.groupNamed(named, group.lines.length).toLowerCase()}
					</span>
				</span>
			</summary>
			<ol className="px-6 sm:px-8">
				{group.lines.map((line) => (
					<Row key={line.number} line={line} tools={tools} />
				))}
			</ol>
		</details>
	);
}

/* The questions competitors win most, as the report run ranked them. */
function Wins({ card }: { card: ReportCard }) {
	const missed = topMissed(card);
	if (missed.length === 0) return null;
	return (
		<>
			<h3 className={`${SUBHEAD} text-ink`}>{QUESTIONS.winsTitle}</h3>
			<ol className={`${LIST_CARD} mt-5`}>
				{missed.map((line, index) => (
					<li
						key={line.text}
						className="grid gap-x-8 gap-y-1 border-t border-zinc-200 py-5 lg:grid-cols-12 lg:items-baseline print:grid-cols-12 print:items-baseline print:py-4"
					>
						<p className="flex items-start gap-3 font-medium text-ink lg:col-span-7 print:col-span-7">
							<StepDisc step={index + 1} />
							<span className="min-w-0">
								{line.text}
								{line.textEn ? <span className={`${SMALL} block font-normal text-zinc-600`}>{line.textEn}</span> : null}
							</span>
						</p>
						<p className={`${SMALL} text-zinc-600 max-lg:pl-10 lg:col-span-5 print:col-span-5 print:pl-0!`}>
							{line.instead.length ? STATUS.missedInstead(list(line.instead)) : null}
						</p>
					</li>
				))}
			</ol>
		</>
	);
}

/** Every question asked: the ones competitors win first, then all of them by what they are about, folded. */
export function QuestionsPart({ card }: { card: ReportCard }) {
	const groups = questionGroups(card);
	const lines = groups.flatMap((group) => group.lines);
	const tools: Tools = {
		main: mainEngineRows(card).map((e) => e.engine),
		growth: growthEngineRows(card).map((e) => e.engine),
		withVolume: lines.some((line) => line.volume !== null),
	};
	const summary = questionSummary(card);
	return (
		<Part
			id="questions"
			title={questionsVerdict(card)}
			lede={QUESTIONS.subtitle(
				card.domain,
				countryInSentence(card.country),
				card.language,
				groups.some((group) => group.product),
			)}
		>
			<Wins card={card} />
			{lines.length > 0 ? (
				<>
					{/* One block in the PDF, kept with the first group under it. */}
					<div className="mt-12 break-inside-avoid break-after-avoid">
						<h3 className={`${SUBHEAD} text-ink`}>{QUESTIONS.allTitle}</h3>
						{summary ? <p className="mt-2 text-zinc-600">{summary}</p> : null}
						<Legend lighter={tools.growth.length > 0} />
					</div>
					<div className="mt-6 space-y-4">
						{groups.map((group, index) => (
							<Group key={group.product ?? "other"} card={card} group={group} tools={tools} open={index === 0} />
						))}
					</div>
					{tools.withVolume ? (
						<Note className="mt-6">{QUESTIONS.searchesNote(lines.some((line) => !line.volume))}</Note>
					) : null}
				</>
			) : null}
		</Part>
	);
}
