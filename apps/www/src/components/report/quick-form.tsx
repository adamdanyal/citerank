import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Check, Globe } from "lucide-react";
import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import { FOCUS, SMALL } from "@/components/citerank/v2/kit";
import { trackGoal } from "@/lib/google-analytics";
import { websiteHost, websiteProblem } from "@/lib/report-request";
import { flowSource } from "@/lib/report-source";

/*
 * The box: a tinted frame holding one white row, with the field and its button
 * inside the row's own edge, and a line of small text under the row. The field
 * carries its name inside it, so nothing stands above the box.
 */
const FRAME = "rounded-[12px] bg-paper-2 text-left";
const ROW =
	"flex flex-col gap-2 rounded-[12px] bg-white p-1.5 ring-1 ring-rust ring-inset focus-within:ring-2 sm:flex-row sm:items-center";
const FIELD_WRAP = "flex h-11 min-w-0 flex-1 items-center gap-2.5 px-2.5 text-zinc-500";
const FIELD =
	"h-11 min-w-0 flex-1 bg-transparent text-[1rem] text-ink outline-none placeholder:text-zinc-500 aria-invalid:placeholder:text-blue-800";
const BUTTON = `inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[6px] bg-rust px-5 text-[1rem] font-medium whitespace-nowrap text-paper transition-colors duration-150 hover:bg-blue-700 active:bg-blue-800 ${FOCUS}`;
const CAPTION = "px-3 py-2.5 text-[0.8125rem] leading-snug";

/* What a visitor gets, in three ticks under the box. */
const PROMISES = ["Free report", "No credit card required", "Emailed when ready"];

/*
 * What every box that starts a free report does with a website: checks it,
 * then opens the report's steps with the website filled in. `place` names the
 * box in what we keep of where a request came from.
 */
function useReportStart(place: string, onStart?: () => void) {
	const navigate = useNavigate();
	const input = useRef<HTMLInputElement>(null);
	const [ready, setReady] = useState(false);
	const [problem, setProblem] = useState<string>();

	// The button waits for the page's script, which is what moves the visitor on.
	useEffect(() => setReady(true), []);

	function take(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const website = String(new FormData(event.currentTarget).get("website") ?? "").trim();
		const found = websiteProblem(website);
		setProblem(found);
		if (found) {
			input.current?.focus();
			return;
		}
		trackGoal("report_site_entered", { place });
		onStart?.();
		void navigate({ to: "/report/new", search: { domain: websiteHost(website) ?? website, ...flowSource(place) } });
	}

	return { input, ready, problem, clear: () => setProblem(undefined), take };
}

/* What the website field is, wherever it stands. */
const WEBSITE_FIELD = {
	name: "website",
	type: "text",
	inputMode: "url",
	autoComplete: "url",
	autoCapitalize: "none",
	autoCorrect: "off",
	spellCheck: false,
	maxLength: 300,
} as const;

/**
 * Where the free report starts: one box for a website. Sending it opens the
 * report's own steps with the website filled in, which ask who is asking and
 * where the report goes, and confirm the address with a code.
 */
export function QuickReportForm({
	place,
	align = "center",
	tone = "paper",
	placeholder = "Enter your website (e.g. example.com)",
}: {
	place: string;
	align?: "center" | "start";
	/** What the empty field shows. A narrow box takes a shorter hint. */
	placeholder?: string;
	/** "rust" for a box that stands on the brand's colour, where the lines under it are white. */
	tone?: "paper" | "rust";
}) {
	const scope = useId();
	const { input, ready, problem, clear, take } = useReportStart(place);
	const centred = align === "center";
	const onRust = tone === "rust";

	return (
		// method="post" keeps what was typed out of the address bar if the box is ever sent before the page's script runs.
		<form method="post" noValidate onSubmit={take} className="w-full">
			<div className={FRAME}>
				<div className={ROW}>
					<label className={FIELD_WRAP}>
						<Globe aria-hidden="true" className="size-[18px] shrink-0" />
						<span className="sr-only">Your website</span>
						<input
							ref={input}
							{...WEBSITE_FIELD}
							placeholder={placeholder}
							onChange={clear}
							aria-invalid={problem ? true : undefined}
							aria-describedby={problem ? `${scope}-problem` : undefined}
							className={FIELD}
						/>
					</label>
					{/* It waits for the page's script without looking switched off: the wait is a moment, and this is the page's main button. */}
					<button
						type="submit"
						disabled={!ready}
						className={`${BUTTON} disabled:cursor-default! disabled:opacity-100!`}
					>
						Get your free AI report
						<ArrowRight aria-hidden="true" className="size-4" />
					</button>
				</div>
				{problem ? (
					<p id={`${scope}-problem`} role="alert" className={`${CAPTION} font-medium text-blue-800`}>
						{problem}
					</p>
				) : (
					<p className={`${CAPTION} text-zinc-600`}>
						Up to 25 buyer questions, asked in ChatGPT, Gemini and Google’s AI.
					</p>
				)}
			</div>
			<ul
				className={`mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[0.8125rem] ${onRust ? "text-white" : "text-zinc-600"} ${centred ? "justify-center" : ""}`}
			>
				{PROMISES.map((promise, index) => (
					<li key={promise} className="flex items-center gap-1.5">
						{index === 0 ? (
							<Check aria-hidden="true" className={`size-4 ${onRust ? "text-white" : "text-rust"}`} />
						) : null}
						{promise}
					</li>
				))}
			</ul>
			<noscript>
				<p
					className={`${SMALL} mt-3 font-medium ${onRust ? "text-white" : "text-ink"} ${centred ? "text-center" : ""}`}
				>
					This box needs JavaScript. Turn it on in your browser to get your report.
				</p>
			</noscript>
		</form>
	);
}

/**
 * The same start in a narrow column: the field under its name, and the button
 * under the field at its full width. For the offer on the home page and the
 * window that opens over it. `onStart` is told when a website is on its way
 * to the steps.
 */
export function StackedReportForm({ place, onStart }: { place: string; onStart?: () => void }) {
	const scope = useId();
	const { input, ready, problem, clear, take } = useReportStart(place, onStart);

	return (
		<form method="post" noValidate onSubmit={take}>
			<label htmlFor={`${scope}-website`} className="block text-[0.8125rem] font-medium text-zinc-700">
				Your website
			</label>
			<input
				ref={input}
				id={`${scope}-website`}
				{...WEBSITE_FIELD}
				placeholder="example.com"
				onChange={clear}
				aria-invalid={problem ? true : undefined}
				aria-describedby={problem ? `${scope}-problem` : undefined}
				className={`mt-1.5 h-11 w-full rounded-[10px] bg-white px-3.5 text-[1rem] text-ink ring-1 ring-rust ring-inset placeholder:text-zinc-500 aria-invalid:ring-2 ${FOCUS}`}
			/>
			{problem ? (
				<p id={`${scope}-problem`} role="alert" className="mt-1.5 text-[0.8125rem] font-medium text-blue-800">
					{problem}
				</p>
			) : null}
			<button
				type="submit"
				disabled={!ready}
				className={`mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-rust px-5 text-[0.9375rem] font-medium text-paper transition-colors duration-150 hover:bg-blue-700 active:bg-blue-800 disabled:cursor-default! disabled:opacity-100! ${FOCUS}`}
			>
				Get your free AI report
				<ArrowRight aria-hidden="true" className="size-4" />
			</button>
		</form>
	);
}
