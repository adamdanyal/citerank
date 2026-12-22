import { cloudSignupUrlFor, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, Globe } from "lucide-react";
import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import { FOCUS, SMALL } from "@/components/citerank/v2/kit";
import { firstCheckTools, toolNames } from "@/data/product";
import { trackGoal } from "@/lib/google-analytics";
import { trackEvent } from "@/lib/posthog";
import { websiteHost, websiteProblem } from "@/lib/report-request";
import { takePendingStart } from "@/lib/start-from-box";

/*
 * The box: the field's name above a tinted frame holding one white row, with
 * the field and its button inside the row's own edge, and a line of small
 * text under the row. The button stands beside the field only where the box
 * is wide enough to leave a website room to be typed; in a narrower box it
 * goes under the field.
 */
const FRAME = "@container rounded-[12px] bg-paper-2 text-left";
const ROW =
	"flex flex-col gap-2 rounded-[12px] bg-white p-1.5 ring-1 ring-rust ring-inset focus-within:ring-2 @[29rem]:flex-row @[29rem]:items-center";
const FIELD_WRAP = "flex h-11 min-w-0 flex-1 items-center gap-2.5 px-2.5 text-zinc-500";
const FIELD =
	"h-11 min-w-0 flex-1 bg-transparent text-[1rem] text-ink outline-none placeholder:text-zinc-500 aria-invalid:placeholder:text-blue-800";
const BUTTON = `inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[6px] bg-rust px-5 text-[1rem] font-medium whitespace-nowrap text-paper transition-colors duration-150 hover:bg-blue-700 active:bg-blue-800 ${FOCUS}`;
const CAPTION = "px-3 py-2.5 text-[0.8125rem] leading-snug";

/* On a closing panel the box is the one thing to do: a white card that lifts off the panel, a taller row and a heavier rust edge. */
const LOOK = {
	plain: { label: "mb-2 text-[0.875rem]", frame: FRAME, row: ROW, wrap: FIELD_WRAP, field: FIELD, button: BUTTON },
	strong: {
		label: "mb-3 text-[1.0625rem]",
		frame: "@container rounded-[14px] bg-white text-left shadow-lift",
		row: "flex flex-col gap-2 rounded-[14px] bg-white p-2 ring-2 ring-rust ring-inset @[31rem]:flex-row @[31rem]:items-center",
		wrap: "flex h-12 min-w-0 flex-1 items-center gap-2.5 px-3 text-zinc-500",
		field:
			"h-12 min-w-0 flex-1 bg-transparent text-[1.0625rem] text-ink outline-none placeholder:text-zinc-500 aria-invalid:placeholder:text-blue-800",
		button: `inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[8px] bg-rust px-6 text-[1.0625rem] font-semibold whitespace-nowrap text-paper transition-colors duration-150 hover:bg-blue-700 active:bg-blue-800 ${FOCUS}`,
	},
} as const;

/** The button of every box. */
export const BOX_BUTTON = "Get my free AI report";

/*
 * The small line with every box: what the visitor gets for the website. It
 * is always one line. A wide box holds the whole sentence. A phone's box says
 * it in fewer words, in type that follows the box's width down to 11px. A box
 * too narrow even for that keeps to the two facts that fit.
 */
const CHECKED = toolNames(firstCheckTools());
const BOX_NOTE = `Free report. Checks ${CHECKED}. No card needed.`;
const BOX_NOTE_PHONE = `See what ${CHECKED} say. Free.`;
const BOX_NOTE_NARROW = "Free. No card needed.";

/**
 * Inside a box that is a container. `padded` says the line has the box's
 * 0.75rem on each side, which is room the words do not get.
 */
function BoxNote({ padded = false, className }: { padded?: boolean; className: string }) {
	return (
		<p className={`text-[0.8125rem] leading-snug text-zinc-600 ${className}`}>
			<span className={padded ? "@[19.5rem]:hidden" : "@[18rem]:hidden"}>{BOX_NOTE_NARROW}</span>
			<span
				className={
					padded
						? "hidden whitespace-nowrap text-[length:clamp(0.6875rem,calc((100cqw_-_1.5rem)_/_26.2),0.8125rem)] @[19.5rem]:inline @[31rem]:hidden"
						: "hidden whitespace-nowrap text-[length:clamp(0.6875rem,calc(100cqw_/_26.2),0.8125rem)] @[18rem]:inline @[31rem]:hidden"
				}
			>
				{BOX_NOTE_PHONE}
			</span>
			<span className="hidden @[31rem]:inline">{BOX_NOTE}</span>
		</p>
	);
}

/*
 * What every box does with a website: checks it, then opens sign-up in the
 * app, which sets the brand up from that website before its plan step.
 * `place` names the box in what we keep of where a sign-up came from.
 */
function useSiteStart(place: string, onStart?: () => void, source: ReferralSource = "marketing-box") {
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
		trackGoal("site_entered", { place });
		trackEvent("signup_click", { from: `box-${place}` });
		onStart?.();
		const host = websiteHost(website) ?? website;
		const from = `${window.location.pathname}#${place}`.slice(0, 100);
		// A start button that led here keeps its own address, with the website added.
		const led = takePendingStart();
		if (led) {
			const link = new URL(led);
			link.searchParams.set("website", host);
			link.searchParams.set("from", from);
			window.location.assign(link.toString());
			return;
		}
		window.location.assign(cloudSignupUrlFor(host, source, from));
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
 * Where a visitor starts: one box for a website. Sending it opens sign-up in
 * the app with the website carried along, and the brand's setup follows.
 */
export function QuickReportForm({
	place,
	align = "center",
	strong = false,
	placeholder = "yourcompany.com",
	source,
}: {
	place: string;
	/** The sign-up's `ref`, where a page keeps its own; the box's otherwise. */
	source?: ReferralSource;
	align?: "center" | "start";
	/** What the empty field shows. A narrow box takes a shorter hint. */
	placeholder?: string;
	/** The larger box of a closing panel. */
	strong?: boolean;
}) {
	const scope = useId();
	const { input, ready, problem, clear, take } = useSiteStart(place, undefined, source);
	const centred = align === "center";
	const look = strong ? LOOK.strong : LOOK.plain;

	return (
		// method="post" keeps what was typed out of the address bar if the box is ever sent before the page's script runs.
		<form method="post" noValidate onSubmit={take} className="w-full">
			<label
				htmlFor={`${scope}-website`}
				className={`${look.label} block font-semibold text-ink ${centred ? "text-center" : ""}`}
			>
				Enter your website
			</label>
			<div className={look.frame}>
				<div className={look.row}>
					<div className={look.wrap}>
						<Globe aria-hidden="true" className="size-[18px] shrink-0" />
						<input
							ref={input}
							id={`${scope}-website`}
							{...WEBSITE_FIELD}
							placeholder={placeholder}
							onChange={clear}
							aria-invalid={problem ? true : undefined}
							aria-describedby={problem ? `${scope}-problem` : undefined}
							className={look.field}
						/>
					</div>
					{/* It waits for the page's script without looking switched off: the wait is a moment, and this is the page's main button. */}
					<button
						type="submit"
						disabled={!ready}
						className={`${look.button} disabled:cursor-default! disabled:opacity-100!`}
					>
						{BOX_BUTTON}
						<ArrowRight aria-hidden="true" className="size-4" />
					</button>
				</div>
				{problem ? (
					<p id={`${scope}-problem`} role="alert" className={`${CAPTION} font-medium text-blue-800`}>
						{problem}
					</p>
				) : (
					<BoxNote padded className="px-3 py-2.5" />
				)}
			</div>
			<noscript>
				<p className={`${SMALL} mt-3 font-medium text-ink ${centred ? "text-center" : ""}`}>
					This box needs JavaScript. Turn it on in your browser to start.
				</p>
			</noscript>
		</form>
	);
}

/**
 * The same start in a narrow column: the field under its name, the button
 * under the field at its full width, and the small line under the button.
 * `onStart` is told when a website is on its way to sign-up.
 */
export function StackedReportForm({ place, onStart }: { place: string; onStart?: () => void }) {
	const scope = useId();
	const { input, ready, problem, clear, take } = useSiteStart(place, onStart);

	return (
		<form method="post" noValidate onSubmit={take} className="@container">
			<label htmlFor={`${scope}-website`} className="block text-[0.9375rem] font-semibold text-ink">
				Enter your website
			</label>
			<input
				ref={input}
				id={`${scope}-website`}
				{...WEBSITE_FIELD}
				placeholder="yourcompany.com"
				onChange={clear}
				aria-invalid={problem ? true : undefined}
				aria-describedby={problem ? `${scope}-problem` : undefined}
				className={`mt-2 h-[3.125rem] w-full rounded-[10px] bg-white px-4 text-[1rem] text-ink ring-1 ring-rust ring-inset placeholder:text-zinc-500 aria-invalid:ring-2 ${FOCUS}`}
			/>
			<button
				type="submit"
				disabled={!ready}
				className={`mt-3 inline-flex h-[3.125rem] w-full items-center justify-center gap-2 rounded-[10px] bg-rust px-5 text-[1rem] font-semibold text-paper transition-colors duration-150 hover:bg-blue-700 active:bg-blue-800 disabled:cursor-default! disabled:opacity-100! ${FOCUS}`}
			>
				{BOX_BUTTON}
				<ArrowRight aria-hidden="true" className="size-4" />
			</button>
			{problem ? (
				<p
					id={`${scope}-problem`}
					role="alert"
					className="mt-3 text-[0.8125rem] leading-snug font-medium text-blue-800"
				>
					{problem}
				</p>
			) : (
				<BoxNote className="mt-3" />
			)}
		</form>
	);
}
