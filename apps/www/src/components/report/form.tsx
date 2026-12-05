import { Spinner } from "@workspace/ui/components/spinner";
import { Plus } from "lucide-react";
import {
	type ComponentProps,
	type FocusEvent,
	type FormEvent,
	type ReactNode,
	useEffect,
	useId,
	useRef,
	useState,
} from "react";
import { ACTION, BODY, CARD, FOCUS, LINK, SMALL, SUBHEAD, Tick } from "@/components/citerank/v2/kit";
import { useBotCheck } from "@/components/report/bot-check";
import {
	type AcceptedCode,
	answersFrom,
	COMPANY_SIZES,
	type Country,
	checkAnswers,
	countryOptions,
	emailDomain,
	isFreeMail,
	REPORT_FIELDS,
	REPORT_LANGUAGES,
	type RefusalCode,
	type ReportAnswers,
	type ReportField,
	type ReportOutcome,
	type ReportProblems,
	reportRequest,
	SALE_CURRENCIES,
	sendReportRequest,
	websiteHost,
} from "@/lib/report-request";
import { useSiteMenu } from "@/lib/site-menu";
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile";

/*
 * A built site with no bot check key cannot get a request past the API, so it
 * says the form is closed instead of failing a visitor at the last step. A
 * development API skips the check, so there the form stays open.
 */
const OPEN = Boolean(TURNSTILE_SITE_KEY) || import.meta.env.DEV;

/* The cost calculator's field, with a heavier edge when it holds a problem. */
const FIELD_LOOK = `h-12 rounded-[10px] bg-white px-4 text-[1rem] text-ink ring-1 ring-zinc-500 ring-inset transition-colors duration-200 hover:bg-paper-2 aria-invalid:ring-2 aria-invalid:ring-rust ${FOCUS}`;
const FIELD = `${FIELD_LOOK} w-full`;
const LABEL = `${SMALL} block font-medium text-ink`;
const GRID = "grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2";

const OPTIONAL: ReportField[] = ["industry", "reportLanguage", "dealValue"];

interface Accepted {
	code: AcceptedCode;
	site: string;
	email: string;
}

const ACCEPTED: Record<AcceptedCode, { title: string; points: (accepted: Accepted) => string[] }> = {
	queued: {
		title: "Your report is on its way",
		points: ({ site, email }) => [
			`We have your request for ${site}.`,
			`The PDF arrives at ${email}, usually within a few minutes.`,
			"If you do not see it, look in your spam folder.",
		],
	},
	resent: {
		title: "Your company already has a report",
		points: ({ site, email }) => [
			`A report for ${site} was made in the last 30 days, and each company gets one new report every 30 days.`,
			`We email it once to each address that asks. Look for it at ${email}: it is on its way or already there.`,
		],
	},
	daily_cap: {
		title: "Your report is booked for a later day",
		points: ({ email }) => [
			"Today’s free reports are all taken, and yours is saved.",
			`We will make it on the next day with room and email the PDF to ${email}.`,
		],
	},
};

const REFUSALS: Record<RefusalCode, { title: string; text: string }> = {
	invalid: {
		title: "Some details were not accepted",
		text: "Check each answer, then send the form again.",
	},
	bot_check: {
		title: "We could not check that you are a person",
		text: "The bot check did not pass. Turn off any ad blocker on this page, then send the form again.",
	},
	rate_limited: {
		title: "Too many tries",
		text: "Too many requests came from your connection in the last hour. Wait an hour, then try again.",
	},
	unavailable: {
		title: "Free reports are paused",
		text: "We cannot make more free reports right now. Please try again later.",
	},
	forbidden: {
		title: "This page cannot send the form",
		text: "Our report service did not accept this page’s request. Email team@citerank.com and we will fix it.",
	},
	error: {
		title: "Something went wrong on our side",
		text: "We could not take your request. Please try again in a few minutes.",
	},
	network: {
		title: "We could not reach the report service",
		text: "Check your internet connection, then send the form again. If it keeps failing, email team@citerank.com.",
	},
	timeout: {
		title: "This is taking too long",
		text: "We stopped waiting for an answer. Look in your inbox in a few minutes before you try again.",
	},
};

function control(scope: string, name: string, hint?: string, problem?: string) {
	const id = `${scope}-${name}`;
	return {
		id,
		name,
		"aria-invalid": problem ? (true as const) : undefined,
		"aria-describedby": [hint && `${id}-hint`, problem && `${id}-problem`].filter(Boolean).join(" ") || undefined,
	};
}

function Notes({
	id,
	hint,
	problem,
	className = "",
}: {
	id: string;
	hint?: string;
	problem?: string;
	className?: string;
}) {
	return (
		<>
			{hint ? (
				<p id={`${id}-hint`} className={`${SMALL} mt-2 text-zinc-600 ${className}`}>
					{hint}
				</p>
			) : null}
			{problem ? (
				<p id={`${id}-problem`} className={`${SMALL} mt-2 font-medium text-blue-800 ${className}`}>
					{problem}
				</p>
			) : null}
		</>
	);
}

interface Labelled {
	scope: string;
	name: ReportField;
	label: string;
	hint?: string;
	problems: ReportProblems;
	className?: string;
}

function TextField({
	scope,
	name,
	label,
	hint,
	problems,
	className = "",
	...input
}: Labelled & Omit<ComponentProps<"input">, "name" | "id" | "className">) {
	const props = control(scope, name, hint, problems[name]);
	return (
		<div className={`min-w-0 ${className}`}>
			<label htmlFor={props.id} className={LABEL}>
				{label}
			</label>
			<input type="text" {...input} {...props} className={`${FIELD} mt-2`} />
			<Notes id={props.id} hint={hint} problem={problems[name]} />
		</div>
	);
}

function SelectField({
	scope,
	name,
	label,
	hint,
	problems,
	className = "",
	children,
	...select
}: Labelled & Omit<ComponentProps<"select">, "name" | "id" | "className">) {
	const props = control(scope, name, hint, problems[name]);
	return (
		<div className={`min-w-0 ${className}`}>
			<label htmlFor={props.id} className={LABEL}>
				{label}
			</label>
			<select defaultValue="" {...select} {...props} className={`${FIELD} mt-2`}>
				{children}
			</select>
			<Notes id={props.id} hint={hint} problem={problems[name]} />
		</div>
	);
}

function TickBox({
	scope,
	name,
	problem,
	required = false,
	children,
}: {
	scope: string;
	name: ReportField | "consentMarketing";
	problem?: string;
	required?: boolean;
	children: ReactNode;
}) {
	const props = control(scope, name, undefined, problem);
	return (
		<div>
			<label className={`${BODY} flex cursor-pointer items-start gap-3 text-zinc-700`}>
				<input type="checkbox" required={required} {...props} className={`mt-1 size-4 shrink-0 accent-rust ${FOCUS}`} />
				<span className="min-w-0">{children}</span>
			</label>
			<Notes id={props.id} problem={problem} className="pl-7" />
		</div>
	);
}

function MainFields({
	scope,
	problems,
	countries,
	onEmailBlur,
}: {
	scope: string;
	problems: ReportProblems;
	countries: Country[];
	onEmailBlur: (event: FocusEvent<HTMLInputElement>) => void;
}) {
	const field = { scope, problems };
	const address = { inputMode: "url", autoCapitalize: "none", spellCheck: false, maxLength: 300 } as const;
	return (
		<div className={`${GRID} mt-6`}>
			<TextField {...field} name="firstName" label="First name" autoComplete="given-name" maxLength={60} required />
			<TextField {...field} name="lastName" label="Last name" autoComplete="family-name" maxLength={60} required />
			<TextField
				{...field}
				name="email"
				label="Work email"
				hint="Not Gmail, Outlook or another free address."
				type="email"
				autoComplete="email"
				maxLength={254}
				required
				onBlur={onEmailBlur}
			/>
			<TextField
				{...field}
				{...address}
				name="website"
				label="Company website"
				hint="On the same domain as your work email."
				required
			/>
			<TextField
				{...field}
				name="companyName"
				label="Company name"
				autoComplete="organization"
				maxLength={100}
				required
			/>
			<TextField {...field} name="title" label="Job title" autoComplete="organization-title" maxLength={100} required />
			<TextField
				{...field}
				{...address}
				name="linkedinUrl"
				label="LinkedIn profile link"
				hint="It starts with linkedin.com/in/"
				required
			/>
			<SelectField {...field} name="companySize" label="Company size" required>
				<option value="">Choose a size</option>
				{COMPANY_SIZES.map((size) => (
					<option key={size.value} value={size.value}>
						{size.label}
					</option>
				))}
			</SelectField>
			<SelectField
				{...field}
				name="targetCountry"
				label="Country your buyers are in"
				hint="We ask the AI tools from this country, in its main language or in English."
				className="sm:col-span-2"
				required
			>
				<option value="">Choose a country</option>
				{countries.map((country) => (
					<option key={country.code} value={country.code}>
						{country.name}
					</option>
				))}
			</SelectField>
		</div>
	);
}

function MoreChoices({
	scope,
	problems,
	open,
	onToggle,
}: {
	scope: string;
	problems: ReportProblems;
	open: boolean;
	onToggle: (open: boolean) => void;
}) {
	const industries = useSiteMenu().industries;
	const field = { scope, problems };
	const hint = "With it, the last page also works out what visits from AI could earn you.";
	const amount = control(scope, "dealValue", hint, problems.dealValue);
	return (
		<details
			open={open}
			onToggle={(event) => onToggle(event.currentTarget.open)}
			className="group mt-6 border-y border-zinc-200"
		>
			<summary
				className={`flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm py-4 font-medium text-ink select-none [&::-webkit-details-marker]:hidden ${FOCUS}`}
			>
				More choices (optional)
				<Plus
					aria-hidden="true"
					className="size-5 shrink-0 text-zinc-500 transition-transform duration-200 ease-out group-open:rotate-45"
				/>
			</summary>
			<div className={`${GRID} pt-2 pb-6`}>
				<SelectField {...field} name="industry" label="Industry">
					<option value="">No choice</option>
					{industries.map((industry) => (
						<option key={industry.href} value={industry.label}>
							{industry.label}
						</option>
					))}
					<option value="Other">Other</option>
				</SelectField>
				<SelectField {...field} name="reportLanguage" label="Language of the PDF">
					<option value="">English, or Turkish for Türkiye</option>
					{REPORT_LANGUAGES.map((language) => (
						<option key={language.value} value={language.value}>
							{language.label}
						</option>
					))}
				</SelectField>
				<div className="min-w-0 sm:col-span-2">
					<label htmlFor={amount.id} className={LABEL}>
						What one sale is worth
					</label>
					<div className="mt-2 flex gap-3">
						<input
							type="number"
							inputMode="decimal"
							min="0"
							step="any"
							{...amount}
							className={`${FIELD_LOOK} min-w-0 flex-1 tabular-nums`}
						/>
						<select
							name="dealCurrency"
							aria-label="Currency"
							defaultValue={SALE_CURRENCIES[0]}
							className={`${FIELD_LOOK} w-28 shrink-0`}
						>
							{SALE_CURRENCIES.map((currency) => (
								<option key={currency} value={currency}>
									{currency}
								</option>
							))}
						</select>
					</div>
					<Notes id={amount.id} hint={hint} problem={problems.dealValue} />
				</div>
			</div>
		</details>
	);
}

function Consents({ scope, problems }: { scope: string; problems: ReportProblems }) {
	return (
		<div className="mt-6 space-y-4">
			<TickBox scope={scope} name="consentPrivacy" problem={problems.consentPrivacy} required>
				I agree that CiteRank.com uses these details to make my report and email it to me, as the{" "}
				<a href="/legal/privacy" target="_blank" rel="noopener" className={`${LINK} text-ink`}>
					privacy policy
				</a>{" "}
				explains.
			</TickBox>
			<TickBox scope={scope} name="consentOwnSite" problem={problems.consentOwnSite} required>
				This website belongs to the company I work for.
			</TickBox>
			<TickBox scope={scope} name="consentMarketing">
				Also send me CiteRank.com updates by email. You can leave this box empty.
			</TickBox>
		</div>
	);
}

function Refusal({ code }: { code: RefusalCode }) {
	const { title, text } = REFUSALS[code];
	return (
		<div role="alert" className="mt-6 rounded-[10px] bg-blue-50 p-4 ring-1 ring-blue-200">
			<p className="font-medium text-ink">{title}</p>
			<p className={`${SMALL} mt-1 text-zinc-700`}>{text}</p>
		</div>
	);
}

function Fields({ onAccepted }: { onAccepted: (accepted: Accepted) => void }) {
	const scope = useId();
	const form = useRef<HTMLFormElement>(null);
	const check = useBotCheck();
	const [countries, setCountries] = useState<Country[]>([]);
	const [sending, setSending] = useState(false);
	const [problems, setProblems] = useState<ReportProblems>({});
	const [refusal, setRefusal] = useState<RefusalCode>();
	const [moreOpen, setMoreOpen] = useState(false);
	const focusProblem = useRef(false);

	// Named by the visitor's own browser once the page is drawn. The server names a few countries differently, and a list drawn by both would not match.
	useEffect(() => setCountries(countryOptions()), []);

	useEffect(() => {
		if (!focusProblem.current) return;
		focusProblem.current = false;
		const first = REPORT_FIELDS.find((field) => problems[field]);
		if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
	}, [problems]);

	function show(found: ReportProblems) {
		focusProblem.current = true;
		if (OPTIONAL.some((field) => found[field])) setMoreOpen(true);
		setProblems(found);
	}

	function forget(name: string) {
		setProblems((current) =>
			name in current ? Object.fromEntries(Object.entries(current).filter(([field]) => field !== name)) : current,
		);
	}

	/* The website is the email's own domain for most people, so it is filled in for them to check. */
	function offerWebsite(event: FocusEvent<HTMLInputElement>) {
		const website = form.current?.elements.namedItem("website");
		const email = event.currentTarget.value;
		const domain = emailDomain(email);
		if (!(website instanceof HTMLInputElement) || website.value || !domain || isFreeMail(email)) return;
		website.value = domain;
		forget("website");
	}

	async function ask(answers: ReportAnswers): Promise<ReportOutcome> {
		const botToken = await check.token();
		if (TURNSTILE_SITE_KEY && !botToken) return { kind: "refused", code: "bot_check" };
		const outcome = await sendReportRequest(reportRequest(answers, { botToken, search: window.location.search }));
		check.reset();
		return outcome;
	}

	async function send(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (sending) return;
		const answers = answersFrom(new FormData(event.currentTarget));
		const found = checkAnswers(answers);
		if (Object.keys(found).length > 0) {
			show(found);
			return;
		}
		setRefusal(undefined);
		setSending(true);
		const outcome = await ask(answers);
		setSending(false);
		if (outcome.kind === "accepted") {
			const site = outcome.site ?? websiteHost(answers.website) ?? answers.website;
			onAccepted({ code: outcome.code, site, email: answers.email });
		} else if (outcome.kind === "fields") show(outcome.problems);
		else setRefusal(outcome.code);
	}

	return (
		// method="post" keeps what was typed out of the address bar if the form is ever sent before the page's script runs.
		<form
			ref={form}
			method="post"
			noValidate
			aria-busy={sending}
			onSubmit={(event) => void send(event)}
			onChange={(event) => forget(event.target.getAttribute("name") ?? "")}
			onFocus={() => void check.start()}
		>
			<h2 className={`${SUBHEAD} text-ink`}>Your details</h2>
			<MainFields scope={scope} problems={problems} countries={countries} onEmailBlur={offerWebsite} />
			<MoreChoices scope={scope} problems={problems} open={moreOpen} onToggle={setMoreOpen} />
			<Consents scope={scope} problems={problems} />
			{refusal ? <Refusal code={refusal} /> : null}
			<div className="mt-8">
				{check.asksForTick ? (
					<p className={`${SMALL} mb-3 font-medium text-ink`}>Tick the box below to show you are a person.</p>
				) : null}
				<div ref={check.slot} className="[&:not(:empty)]:mb-4" />
				{/* The button waits for the page's script, which is what sends the form. */}
				<button type="submit" disabled={countries.length === 0 || sending} className={`${ACTION} w-full sm:w-auto`}>
					{sending ? <Spinner /> : null}
					{sending ? "Sending…" : "Send my free report"}
				</button>
				<p className={`${SMALL} mt-4 text-center text-zinc-600 sm:text-left`}>
					Free, with no card and no account. A Cloudflare check keeps bots out of this form.
				</p>
				<noscript>
					<p className={`${SMALL} mt-2 text-center font-medium text-ink sm:text-left`}>
						This form needs JavaScript. Turn it on in your browser to send it.
					</p>
				</noscript>
			</div>
		</form>
	);
}

function Sent({ accepted }: { accepted: Accepted }) {
	const heading = useRef<HTMLHeadingElement>(null);
	const { title, points } = ACCEPTED[accepted.code];
	useEffect(() => heading.current?.focus(), []);
	return (
		<div>
			<div className="flex items-start gap-4">
				<Tick className="size-7" />
				<h2 ref={heading} tabIndex={-1} className={`${SUBHEAD} text-ink outline-none`}>
					{title}
				</h2>
			</div>
			<ul className="mt-5 space-y-3">
				{points(accepted).map((point) => (
					<li key={point} className={`${BODY} text-zinc-700`}>
						{point}
					</li>
				))}
			</ul>
			<p className={`${SMALL} mt-6 text-zinc-600`}>
				While you wait,{" "}
				<a href="/platform" className={`${LINK} text-ink`}>
					see how the platform works
				</a>
				.
			</p>
		</div>
	);
}

function Closed() {
	return (
		<div>
			<h2 className={`${SUBHEAD} text-ink`}>The free report is not open yet</h2>
			<p className={`${BODY} mt-3 text-zinc-700`}>
				We are still switching this form on. Please come back soon, or email{" "}
				<a href="mailto:team@citerank.com" className={`${LINK} text-ink`}>
					team@citerank.com
				</a>{" "}
				with any question.
			</p>
		</div>
	);
}

/* The form on one lifted card. Once the API takes a request, the card says what happens next in the form's place. */
export function ReportForm() {
	const [accepted, setAccepted] = useState<Accepted>();
	if (!OPEN) {
		return (
			<div className={CARD}>
				<Closed />
			</div>
		);
	}
	return <div className={CARD}>{accepted ? <Sent accepted={accepted} /> : <Fields onAccepted={setAccepted} />}</div>;
}
