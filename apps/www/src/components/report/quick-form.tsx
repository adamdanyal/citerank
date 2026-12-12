import { useNavigate } from "@tanstack/react-router";
import { Spinner } from "@workspace/ui/components/spinner";
import { ArrowRight, Check, Globe, Mail } from "lucide-react";
import { type FormEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { ACTION, FOCUS, LINK, SMALL } from "@/components/citerank/v2/kit";
import { useBotCheck } from "@/components/report/bot-check";
import { trackGoal } from "@/lib/google-analytics";
import { REPORT_PATH } from "@/lib/report";
import {
	type AcceptedCode,
	emailProblem,
	type RefusalCode,
	type ReportOutcome,
	reportRequest,
	sendReportRequest,
	websiteHost,
	websiteProblem,
} from "@/lib/report-request";
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile";
import { getVisitorCountry } from "@/lib/visitor-country";

/*
 * A built site with no bot check key cannot get a request past the API, so it
 * offers the report page's link instead of failing a visitor at the last step.
 * A development API skips the check, so there the box stays open.
 */
const OPEN = Boolean(TURNSTILE_SITE_KEY) || import.meta.env.DEV;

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
const CAPTION = "px-3 py-2.5 text-[0.8125rem] leading-snug text-zinc-600";

/* What a visitor gets, in three ticks under the box. */
const PROMISES = ["Free report", "No credit card required", "Emailed when ready"];

const REFUSALS: Record<RefusalCode, string> = {
	invalid: "Those details were not accepted. Check your website and your email, then send again.",
	bot_check: "We could not check that you are a person. Turn off any ad blocker on this page, then send again.",
	rate_limited: "Too many requests came from your connection in the last hour. Wait an hour, then try again.",
	unavailable: "We cannot make more free reports right now. Please try again later.",
	forbidden: "Our report service did not accept this page’s request. Email team@citerank.com and we will fix it.",
	error: "Something went wrong on our side. Please try again in a few minutes.",
	network: "We could not reach the report service. Check your internet connection, then send again.",
	timeout: "This is taking too long. Look in your inbox in a few minutes before you try again.",
};

/* Shown in the box's place when the API took the request but named no report to open. */
const ON_ITS_WAY: Record<AcceptedCode, (site: string, email: string) => string> = {
	queued: (site, email) =>
		`Your report for ${site} is being made. We will email the link to ${email} in a few minutes.`,
	resent: (site, email) => `A report for ${site} was made in the last 30 days. We are emailing its link to ${email}.`,
	daily_cap: (site, email) =>
		`Today’s free reports are all taken. We will make yours for ${site} on the next day with room and email the link to ${email}.`,
};

/* The visitor's country is asked for once, when they first touch the box, and waited on briefly when they send. */
function useVisitorCountry() {
	const asked = useRef<Promise<string | null>>(null);
	const start = () => {
		asked.current ??= getVisitorCountry().catch(() => null);
		return asked.current;
	};
	const settled = () =>
		Promise.race([start(), new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 2500))]);
	return { start, settled };
}

/* The line under the row: what the box does, or what went wrong with what was typed. */
function Caption({ id, problem, children }: { id: string; problem?: string; children: ReactNode }) {
	return problem ? (
		<p id={id} role="alert" className={`${CAPTION} font-medium text-blue-800`}>
			{problem}
		</p>
	) : (
		<p className={CAPTION}>{children}</p>
	);
}

/* Step one: the website. `refused` is what the API said about it on an earlier try, such as a site it could not open. */
function WebsiteStep({
	typed,
	refused,
	returned,
	centred,
	onTouch,
	onTaken,
}: {
	typed: string;
	refused?: string;
	/** The visitor came back to this step from the email one, so the cursor goes to the field. */
	returned: boolean;
	centred: boolean;
	onTouch: () => void;
	onTaken: (website: string) => void;
}) {
	const scope = useId();
	const input = useRef<HTMLInputElement>(null);
	const [ready, setReady] = useState(false);
	const [problem, setProblem] = useState(refused);

	// The button waits for the page's script, which is what moves the box on.
	useEffect(() => setReady(true), []);

	useEffect(() => {
		if (returned) input.current?.focus();
	}, [returned]);

	function take(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const website = String(new FormData(event.currentTarget).get("website") ?? "").trim();
		const found = websiteProblem(website);
		setProblem(found);
		if (found) input.current?.focus();
		else onTaken(website);
	}

	return (
		// method="post" keeps what was typed out of the address bar if the box is ever sent before the page's script runs.
		<form method="post" noValidate onSubmit={take} onFocus={onTouch}>
			<div className={FRAME}>
				<div className={ROW}>
					<label className={FIELD_WRAP}>
						<Globe aria-hidden="true" className="size-[18px] shrink-0" />
						<span className="sr-only">Your website</span>
						<input
							ref={input}
							name="website"
							type="text"
							inputMode="url"
							autoComplete="url"
							autoCapitalize="none"
							autoCorrect="off"
							spellCheck={false}
							maxLength={300}
							placeholder="Enter your website (e.g. example.com)"
							defaultValue={typed}
							onChange={() => setProblem(undefined)}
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
				<Caption id={`${scope}-problem`} problem={problem}>
					Up to 25 buyer questions, asked in ChatGPT, Gemini and Google’s AI.
				</Caption>
			</div>
			<ul
				className={`mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[0.8125rem] text-zinc-600 ${centred ? "justify-center" : ""}`}
			>
				{PROMISES.map((promise, index) => (
					<li key={promise} className="flex items-center gap-1.5">
						{index === 0 ? <Check aria-hidden="true" className="size-4 text-rust" /> : null}
						{promise}
					</li>
				))}
			</ul>
			<noscript>
				<p className={`${SMALL} mt-3 font-medium text-ink ${centred ? "text-center" : ""}`}>
					This box needs JavaScript. Turn it on in your browser to get your report.
				</p>
			</noscript>
		</form>
	);
}

/* Step two, in the same place: the email the report's link goes to. */
function EmailStep({
	site,
	centred,
	onTouch,
	onChangeWebsite,
	ask,
}: {
	site: string;
	centred: boolean;
	onTouch: () => void;
	onChangeWebsite: () => void;
	/** Sends the request. What it answers with, if anything, is shown under the field. */
	ask: (email: string, updates: boolean) => Promise<string | undefined>;
}) {
	const scope = useId();
	const input = useRef<HTMLInputElement>(null);
	const [sending, setSending] = useState(false);
	const [problem, setProblem] = useState<string>();

	// The field has just taken the website's place, so the cursor goes to it.
	useEffect(() => input.current?.focus(), []);

	async function send(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (sending) return;
		const form = new FormData(event.currentTarget);
		const email = String(form.get("email") ?? "")
			.trim()
			.toLowerCase();
		const found = emailProblem(email);
		setProblem(found);
		if (found) {
			input.current?.focus();
			return;
		}
		setSending(true);
		setProblem(await ask(email, form.has("consentMarketing")));
		setSending(false);
	}

	return (
		<form method="post" noValidate aria-busy={sending} onSubmit={(event) => void send(event)} onFocus={onTouch}>
			<div className={FRAME}>
				<div className={ROW}>
					<label className={FIELD_WRAP}>
						<Mail aria-hidden="true" className="size-[18px] shrink-0" />
						<span className="sr-only">Your email address</span>
						<input
							ref={input}
							name="email"
							type="email"
							inputMode="email"
							autoComplete="email"
							autoCapitalize="none"
							autoCorrect="off"
							spellCheck={false}
							maxLength={254}
							placeholder="Where do we send your report?"
							onChange={() => setProblem(undefined)}
							aria-invalid={problem ? true : undefined}
							aria-describedby={problem ? `${scope}-problem` : undefined}
							className={FIELD}
						/>
					</label>
					<button type="submit" disabled={sending} className={BUTTON}>
						{sending ? <Spinner /> : null}
						{sending ? "Sending…" : "Send my free report"}
						{sending ? null : <ArrowRight aria-hidden="true" className="size-4" />}
					</button>
				</div>
				<Caption id={`${scope}-problem`} problem={problem}>
					Your report is for <span className="font-medium text-ink">{site}</span>.{" "}
					<button type="button" onClick={onChangeWebsite} className={`${LINK} text-ink`}>
						Change website
					</button>
				</Caption>
			</div>
			<label
				className={`mt-4 flex items-start gap-2.5 text-[0.8125rem] text-zinc-700 ${centred ? "justify-center" : ""}`}
			>
				<input type="checkbox" name="consentMarketing" className={`mt-0.5 size-4 shrink-0 accent-rust ${FOCUS}`} />
				<span>Also send me CiteRank.com updates by email</span>
			</label>
			<p className={`mt-2 text-[0.8125rem] text-zinc-600 ${centred ? "text-center" : ""}`}>
				We use your email to send this report, as our{" "}
				<a href="/legal/privacy" target="_blank" rel="noopener" className={`${LINK} text-ink`}>
					privacy policy
				</a>{" "}
				explains.
			</p>
		</form>
	);
}

/**
 * The free report in one box. It asks for a website, then, in the same place,
 * for the email to send the report to. Once the API takes the request the
 * visitor is on the report's own page, which fills in when the report is ready.
 *
 * `place` names the box in what we keep of where a request came from.
 */
export function QuickReportForm({ place, align = "center" }: { place: string; align?: "center" | "start" }) {
	const navigate = useNavigate();
	const check = useBotCheck();
	const country = useVisitorCountry();
	const [website, setWebsite] = useState("");
	const [step, setStep] = useState<"website" | "email">("website");
	const [refused, setRefused] = useState<string>();
	const [returned, setReturned] = useState(false);
	const [onItsWay, setOnItsWay] = useState<string>();
	const centred = align === "center";
	const site = websiteHost(website) ?? website;

	if (!OPEN) {
		return (
			<div className={centred ? "flex justify-center" : ""}>
				<a href={REPORT_PATH} className={ACTION}>
					Get your free AI report
				</a>
			</div>
		);
	}

	if (onItsWay) {
		return (
			<p
				role="status"
				className={`text-[1.0625rem] leading-relaxed font-medium text-ink ${centred ? "text-center" : ""}`}
			>
				{onItsWay}
			</p>
		);
	}

	const touched = () => {
		void check.start();
		void country.start();
	};

	function backToWebsite(problem?: string) {
		setRefused(problem);
		setReturned(true);
		setStep("website");
	}

	async function request(email: string, updates: boolean): Promise<ReportOutcome> {
		const [botToken, visitorCountry] = await Promise.all([check.token(), country.settled()]);
		if (TURNSTILE_SITE_KEY && !botToken) return { kind: "refused", code: "bot_check" };
		const outcome = await sendReportRequest(
			reportRequest({ website, email, updates }, { botToken, country: visitorCountry, place }),
		);
		check.reset();
		return outcome;
	}

	/* Sends the request and moves the visitor on. What it returns is a problem for the email step to show. */
	async function ask(email: string, updates: boolean): Promise<string | undefined> {
		const outcome = await request(email, updates);
		if (outcome.kind === "refused") return REFUSALS[outcome.code];
		if (outcome.kind === "fields") {
			// A website the API could not open sends the visitor back to that field.
			if (outcome.problems.website) backToWebsite(outcome.problems.website);
			return outcome.problems.email;
		}
		trackGoal("generate_lead", { place, outcome: outcome.code });
		if (outcome.id) {
			await navigate({ to: "/report/$id", params: { id: outcome.id }, state: { reportEmail: email } });
		} else setOnItsWay(ON_ITS_WAY[outcome.code](outcome.site ?? site, email));
		return undefined;
	}

	return (
		<div className="w-full">
			{step === "website" ? (
				<WebsiteStep
					typed={website}
					refused={refused}
					returned={returned}
					centred={centred}
					onTouch={touched}
					onTaken={(taken) => {
						setWebsite(taken);
						setRefused(undefined);
						setStep("email");
						trackGoal("report_site_entered", { place });
					}}
				/>
			) : (
				<EmailStep site={site} centred={centred} onTouch={touched} onChangeWebsite={() => backToWebsite()} ask={ask} />
			)}
			{check.asksForTick ? (
				<p className={`${SMALL} mt-3 font-medium text-ink ${centred ? "text-center" : ""}`}>
					Tick the box below to show you are a person.
				</p>
			) : null}
			{/* Always on the page, under either step: the bot check draws itself here, and only if it needs a box ticked. */}
			<div ref={check.slot} className={`[&:not(:empty)]:mt-3 ${centred ? "flex justify-center" : ""}`} />
		</div>
	);
}
