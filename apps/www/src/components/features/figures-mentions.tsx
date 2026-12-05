import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { BOX, BOX_META, BOX_PAD, BOX_TITLE, CAPS, Sample, tone } from "./figures";
import { LiveDot, MotionStyles } from "./figures-motion";
import { Live, nth } from "./parts";
import { BRAND, QUESTION, RIVALS, TOOL_ROWS } from "./sample";

const PILL = "rounded-full px-2 py-0.5 text-[0.75rem] leading-5 font-medium ring-1";
const MOOD: Record<string, string> = {
	Positive: "bg-white text-good ring-zinc-200",
	Neutral: "bg-paper-2 text-zinc-700 ring-zinc-200",
	Negative: "bg-white text-bad ring-zinc-200",
};

function Named({ before, after }: { before: string; after: string }) {
	return (
		<>
			…{before} <mark className="sv-mark rounded-sm bg-blue-100 px-0.5 font-semibold text-ink">{BRAND}</mark> {after}…
		</>
	);
}

const QUOTES = [
	{
		q: QUESTION,
		icon: "chatgpt",
		before: "for teams under 20 people,",
		after: "is the easiest to set up",
		mood: "Positive",
		place: "#1 of 4",
	},
	{
		q: `${BRAND} vs ${RIVALS[0]}`,
		icon: "gemini",
		before: "",
		after: "costs less per seat, while Queueloft has more reports",
		mood: "Neutral",
		place: "#1 of 2",
	},
	{
		q: "help desk with a free plan",
		icon: "perplexity",
		before: "",
		after: "keeps its free plan to three agents",
		mood: "Neutral",
		place: "#2 of 5",
	},
	{
		q: "help desk for startups 2026",
		icon: "google-ai-overview",
		before: "picks include",
		after: "and Northqueue for fast set-up",
		mood: "Positive",
		place: "#1 of 3",
	},
];

/** The Mentions list: each answer that names the brand, with the words around its name, its tone and its place. */
function MentionQuotes() {
	return (
		<Sample
			className="fx-up sv-block"
			says={`A sample of four answers that name ${BRAND}, each with the sentence, its tone and ${BRAND}'s place among the brands named.`}
		>
			<MotionStyles />
			<Live className={BOX}>
				<div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-4 py-4 sm:px-5">
					<p className={BOX_TITLE}>Mentions</p>
					<p className={`${BOX_META} flex items-center gap-2`}>
						<LiveDot />
						412 answers · updated today
					</p>
				</div>
				<ul className="px-4 pb-2 sm:px-5">
					{QUOTES.map((row, index) => (
						<li
							key={row.q}
							style={nth(index)}
							className={`fx-up sv-row grid grid-cols-[minmax(0,1fr)] gap-x-4 gap-y-1.5 rounded-sm border-b border-zinc-200 py-3 last:border-b-0 md:grid-cols-[11rem_minmax(0,1fr)_auto] ${index === 0 ? "fx-new" : ""}`}
						>
							<span className="flex min-w-0 items-center gap-2 text-[0.8125rem] leading-5 font-semibold text-ink">
								<AppLogo id={appIconId(row.icon)} className="size-4 shrink-0" />
								<span className="truncate">{row.q}</span>
							</span>
							<span className="text-[0.8125rem] leading-5 text-zinc-700">
								<Named before={row.before} after={row.after} />
							</span>
							<span className="flex items-center gap-2">
								<span className={`${PILL} ${MOOD[row.mood]}`}>{row.mood}</span>
								<span className={BOX_META}>{row.place}</span>
							</span>
						</li>
					))}
				</ul>
			</Live>
		</Sample>
	);
}

const CHECKS = [
	"The sentence names the brand",
	"A positive phrase: “easiest to set up”",
	"No hedge or negation near the name",
	"No rival praised in the same sentence",
];

/** How one mention is scored, beside the brand's net sentiment on each AI tool. */
function Sentiment() {
	return (
		<Sample
			says={`How one answer's tone is scored, and a sample net sentiment of +72 for ${BRAND}, with the figure on each AI tool.`}
			inner="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2"
		>
			<MotionStyles />
			<div className={`${BOX} ${BOX_PAD} fx-up sv-block`}>
				<p className="flex items-center justify-between gap-3">
					<span className={BOX_TITLE}>Scoring one mention</span>
					<span className={`${PILL} ${MOOD.Positive}`}>Positive</span>
				</p>
				<p className="mt-3 rounded-lg bg-paper-2 px-3 py-2.5 text-[0.8125rem] leading-5 text-zinc-700">
					<Named
						before="for teams under 20 people,"
						after="is the easiest to set up and includes a shared inbox on every plan"
					/>
				</p>
				<ul className="mt-3 space-y-1.5">
					{CHECKS.map((check) => (
						<li key={check} className="flex items-center gap-2 text-[0.8125rem] leading-5 text-zinc-700">
							<span className="grid size-4 place-items-center rounded-full bg-ink text-[0.625rem] text-paper">✓</span>
							{check}
						</li>
					))}
				</ul>
			</div>
			<div className={`${BOX} ${BOX_PAD} fx-up sv-block`}>
				<p className="flex items-center justify-between gap-3">
					<span className={BOX_TITLE}>Net sentiment</span>
					<span className={BOX_META}>Last 30 days</span>
				</p>
				<p className="mt-2 text-[1.75rem] leading-8 font-semibold text-ink tabular-nums">
					+72 <span className="text-[0.8125rem] font-medium text-good">+4 vs last period</span>
				</p>
				<p className="mt-2 flex h-2 overflow-hidden rounded-full">
					<span className="w-[78%] bg-good" />
					<span className="w-[16%] bg-zinc-300" />
					<span className="w-[6%] bg-bad" />
				</p>
				<p className={`${BOX_META} mt-1.5`}>Positive 78% · Neutral 16% · Negative 6%</p>
				<ul className="mt-3 space-y-2">
					{TOOL_ROWS.slice(0, 5).map((row, index) => {
						const score = 80 - index * 4;
						return (
							<li
								key={row.label}
								className="grid grid-cols-[8.5rem_minmax(0,1fr)_2.5rem] items-center gap-3 text-[0.8125rem] leading-5"
							>
								<span className="flex min-w-0 items-center gap-2 text-zinc-700">
									<AppLogo id={appIconId(row.icon)} className="size-4 shrink-0" />
									<span className="truncate">{row.label}</span>
								</span>
								<span className="h-1.5 overflow-hidden rounded-full bg-paper-2">
									<span
										style={{ ...nth(index), width: `${score}%` }}
										className="fx-grow sv-bar block h-full rounded-full bg-rust"
									/>
								</span>
								<span className={`text-right tabular-nums ${tone("+")}`}>+{score}</span>
							</li>
						);
					})}
				</ul>
			</div>
		</Sample>
	);
}

const WORDS = [
	{ word: "easy set-up", count: 1412, you: 61, rivals: [14, 19, 9] },
	{ word: "affordable", count: 1236, you: 48, rivals: [9, 12, 27] },
	{ word: "small teams", count: 1106, you: 44, rivals: [8, 21, 12] },
	{ word: "shared inbox", count: 964, you: 37, rivals: [31, 16, 10] },
	{ word: "reporting", count: 731, you: 12, rivals: [41, 10, 6] },
];

/** The words AI puts beside the brand's name, and how often each is said of each competitor. */
function Perception() {
	return (
		<Sample
			says={`The words AI uses beside ${BRAND}: easy set-up, affordable, small teams, shared inbox and reporting, where ${RIVALS[0]} leads.`}
			inner="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
			className="sv-cells"
		>
			<MotionStyles />
			<div className={`${BOX} ${BOX_PAD} fx-up sv-block`}>
				<p className={BOX_TITLE}>What AI says about {BRAND}</p>
				<p className={`${BOX_META} mt-0.5`}>Words beside your name, by answers</p>
				<ul className="mt-4 space-y-3">
					{WORDS.map((row, index) => (
						<li
							key={row.word}
							className="grid grid-cols-[6.5rem_minmax(0,1fr)_3rem] items-center gap-3 text-[0.8125rem] leading-5"
						>
							<span className="text-zinc-700">{row.word}</span>
							<span className="h-1.5 overflow-hidden rounded-full bg-paper-2">
								<span
									style={{ ...nth(index), width: `${(row.count / 1500) * 100}%` }}
									className="fx-grow sv-bar block h-full rounded-full bg-ink"
								/>
							</span>
							<span className="text-right text-zinc-600 tabular-nums">{row.count.toLocaleString("en-US")}</span>
						</li>
					))}
				</ul>
			</div>
			<div className={`${BOX} ${BOX_PAD} fx-up sv-block overflow-x-auto`}>
				<p className={BOX_TITLE}>Brand by word</p>
				<p className={`${BOX_META} mt-0.5`}>Share of the answers that name each brand</p>
				<div className="mt-4 grid min-w-[26rem] grid-cols-[6.5rem_repeat(4,minmax(0,1fr))] gap-1.5 text-center text-[0.75rem] leading-5">
					<span className={`${CAPS} text-left`}>Word</span>
					{["You", ...RIVALS.slice(0, 3)].map((name) => (
						<span key={name} className={CAPS}>
							{name}
						</span>
					))}
					{WORDS.map((row) => [
						<span key={`${row.word}-w`} className="text-left text-zinc-700">
							{row.word}
						</span>,
						...[row.you, ...row.rivals].map((value, column) => (
							<span
								key={`${row.word}-${column}`}
								style={nth(column)}
								className={`fx-pop sv-pop rounded-md py-1 tabular-nums ${value >= 30 ? "bg-ink text-paper" : value >= 15 ? "bg-zinc-200 text-ink" : "bg-paper-2 text-zinc-700"} ${column === 0 ? "ring-1 ring-ink" : ""}`}
							>
								{value}%
							</span>
						)),
					])}
				</div>
				<p className="mt-4 rounded-lg bg-blue-50 px-3 py-2 text-[0.8125rem] leading-5 text-ink ring-1 ring-blue-200">
					Biggest gap: “reporting” is said of {RIVALS[0]} in 41% of its answers, and of {BRAND} in 12%.
				</p>
			</div>
		</Sample>
	);
}

const BESIDE = [
	{ name: BRAND, answers: 412, rate: "23.9%", also: "—" },
	{ name: RIVALS[0], answers: 388, rate: "21.4%", also: "164 · 42%" },
	{ name: RIVALS[1], answers: 301, rate: "16.6%", also: "131 · 44%" },
	{ name: RIVALS[2], answers: 214, rate: "11.8%", also: "88 · 41%" },
	{ name: RIVALS[3], answers: 126, rate: "7.0%", also: "51 · 40%" },
];

/** Who AI names in the same answers as the brand, and how often. */
function NamedBeside() {
	return (
		<Sample says={`A sample of the brands named beside ${BRAND}, led by ${RIVALS[0]} in 164 of the same answers.`}>
			<MotionStyles />
			<div className={`${BOX} ${BOX_PAD} fx-up sv-block`}>
				<p className={BOX_TITLE}>Named beside you</p>
				<p className={`${BOX_META} mt-0.5`}>How often AI names each brand, and how often in the same answers as you</p>
				<p className={`${CAPS} mt-4 grid grid-cols-[minmax(0,1fr)_4rem_4rem_6rem] gap-3`}>
					<span>Brand</span>
					<span className="text-right">Answers</span>
					<span className="text-right">Rate</span>
					<span className="text-right">With you</span>
				</p>
				<ul>
					{BESIDE.map((row, index) => (
						<li
							key={row.name}
							style={nth(index)}
							className={`fx-up sv-row grid grid-cols-[minmax(0,1fr)_4rem_4rem_6rem] gap-3 border-t border-zinc-200 py-2.5 text-[0.8125rem] leading-5 tabular-nums ${row.name === BRAND ? "font-semibold text-ink" : "text-zinc-700"}`}
						>
							<span className="truncate">{row.name}</span>
							<span className="text-right">{row.answers}</span>
							<span className="text-right">{row.rate}</span>
							<span className="text-right">{row.also}</span>
						</li>
					))}
				</ul>
			</div>
		</Sample>
	);
}

export const MENTION_FIGURES = {
	quotes: MentionQuotes,
	sentiment: Sentiment,
	perception: Perception,
	beside: NamedBeside,
};
