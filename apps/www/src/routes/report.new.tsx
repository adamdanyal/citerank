import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Spinner } from "@workspace/ui/components/spinner";
import { Globe } from "lucide-react";
import { type ReactNode, useEffect, useId, useMemo, useRef, useState } from "react";
import { FOCUS, LINK, SMALL } from "@/components/citerank/v2/kit";
import { Logo } from "@/components/logo";
import { useBotCheck } from "@/components/report/bot-check";
import { trackGoal } from "@/lib/google-analytics";
import {
	type AcceptedCode,
	type Audience,
	COMPANY_SIZES,
	type CodeOutcome,
	companyNameProblem,
	companySizeProblem,
	confirmCode,
	consentProblem,
	countryOptions,
	countryProblem,
	dealValueProblem,
	emailProblem,
	firstNameProblem,
	lastNameProblem,
	linkedinName,
	linkedinNameProblem,
	linkedinProfile,
	REPORT_LANGUAGES,
	type RefusalCode,
	type ReportField,
	type ReportProblems,
	requestCode,
	SALE_CURRENCIES,
	titleProblem,
	type VerifyOutcome,
	websiteHost,
	websiteProblem,
} from "@/lib/report-request";
import type { FlowSource } from "@/lib/report-source";
import { useSiteMenu } from "@/lib/site-menu";
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile";
import { getVisitorCountry } from "@/lib/visitor-country";

const STEPS = ["audience", "target", "website", "company", "buyers", "you", "more", "contact", "code"] as const;
type Step = (typeof STEPS)[number];

/* What rides in the address: the website from the box, the step, and where the visitor started. */
interface FlowSearch extends Partial<FlowSource> {
	domain?: string;
	step?: Step;
}

const carried = (value: unknown): string | undefined =>
	typeof value === "string" && value ? value.slice(0, 300) : undefined;

export const Route = createFileRoute("/report/new")({
	validateSearch: (search: Record<string, unknown>): FlowSearch => ({
		domain: carried(search.domain),
		step: STEPS.find((step) => step === search.step),
		from: carried(search.from),
		src: carried(search.src),
		utm_source: carried(search.utm_source),
		utm_medium: carried(search.utm_medium),
		utm_campaign: carried(search.utm_campaign),
		utm_term: carried(search.utm_term),
		utm_content: carried(search.utm_content),
	}),
	// The steps are a form, not a page to find: no search engine is asked to list them.
	head: () => ({
		meta: [
			{ title: "Get your free AI visibility report · CiteRank.com" },
			{ name: "robots", content: "noindex, nofollow" },
		],
	}),
	component: FlowPage,
});

const NAME = "Free AI visibility report";

const REFUSALS: Record<RefusalCode, string> = {
	invalid: "Those details were not accepted. Check each one, then try again.",
	bot_check: "We could not check that you are a person. Turn off any ad blocker on this page, then try again.",
	rate_limited: "Too many requests came from your connection in the last hour. Wait an hour, then try again.",
	unavailable: "We cannot make more free reports right now. Please try again later.",
	forbidden: "Our report service did not accept this page’s request. Email team@citerank.com and we will fix it.",
	error: "Something went wrong on our side. Please try again in a few minutes.",
	network: "We could not reach the report service. Check your internet connection, then try again.",
	timeout: "This is taking too long. Wait a minute, then try again.",
};

const CODE_PROBLEMS = {
	short: "Enter the 6 digits from the email.",
	wrong: "That code is not right. Check the email and try again.",
	expired: "That code has run out. Send a new one below.",
	spent: "That code can no longer be used. Send a new one below.",
};

/* Said in the steps' place when the report was asked for but the API named no page to open. */
const ON_ITS_WAY: Record<AcceptedCode, (site: string, email: string) => string> = {
	queued: (site, email) =>
		`Your report for ${site} is being made. We will email the link to ${email} in a few minutes.`,
	resent: (site, email) => `A report for ${site} was made in the last 30 days. We are emailing its link to ${email}.`,
	daily_cap: (site, email) =>
		`Today’s free reports are all taken. We will make yours for ${site} on the next day with room and email the link to ${email}.`,
};

const WHO = [
	{ value: "brand", title: "Brand", note: "I want AI to recommend my business or products" },
	{ value: "agency", title: "Agency", note: "I help clients get recommended by AI" },
] as const;

const WHOSE = [
	{ value: "own", title: "My agency", note: "Check the agency’s own website" },
	{ value: "client", title: "A client", note: "Check a client’s website" },
] as const;

const HEAD = "mt-3 font-heading text-[1.875rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink";
const SUB = "mt-2 text-[0.9375rem] leading-relaxed text-zinc-600";
/* A field's look without a width, for the two that share a row. */
const FIELD_LOOK = `h-11 rounded-[10px] bg-white px-3.5 text-[1rem] text-ink ring-1 ring-zinc-300 ring-inset transition-shadow duration-150 placeholder:text-zinc-500 hover:ring-zinc-400 aria-invalid:ring-2 aria-invalid:ring-rust ${FOCUS}`;
const FIELD = `w-full ${FIELD_LOOK}`;
const LABEL = "block text-[0.8125rem] font-medium text-zinc-700";
const CONTINUE = `mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-rust text-[0.9375rem] font-medium text-paper transition-colors duration-150 hover:bg-blue-700 active:bg-blue-800 disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-500 disabled:opacity-100! ${FOCUS}`;

/* Puts the cursor in a step's first field when the step opens. */
function useFirstField<Element extends HTMLElement = HTMLInputElement>() {
	const field = useRef<Element>(null);
	useEffect(() => field.current?.focus(), []);
	return field;
}

interface Option<Value extends string> {
	value: Value;
	title: string;
	note: string;
}

/* A step that picks one of two answers. Each answer is a row to click, lettered so a key picks it too. */
function Choices<Value extends string>({
	legend,
	options,
	value,
	onChange,
	onContinue,
}: {
	legend: string;
	options: readonly Option<Value>[];
	value: Value | undefined;
	onChange: (value: Value) => void;
	onContinue: () => void;
}) {
	const name = useId();
	const inputs = useRef<(HTMLInputElement | null)[]>([]);

	useEffect(() => {
		const onKey = (event: KeyboardEvent) => {
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			const at = "ab".indexOf(event.key.toLowerCase());
			const picked = options[at];
			if (!picked) return;
			onChange(picked.value);
			// The answer takes the cursor, so Enter moves on.
			inputs.current[at]?.focus();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [options, onChange]);

	return (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				if (value) onContinue();
			}}
		>
			<fieldset className="mt-6 space-y-2">
				<legend className="sr-only">{legend}</legend>
				{options.map((option, index) => {
					const chosen = value === option.value;
					return (
						<label
							key={option.value}
							className={`flex cursor-pointer items-center gap-4 rounded-[14px] bg-white px-4 py-3 ring-inset transition-shadow duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-rust ${chosen ? "shadow-lift ring-2 ring-ink" : "ring-1 ring-zinc-300 hover:ring-zinc-400"}`}
						>
							<input
								ref={(input) => {
									inputs.current[index] = input;
								}}
								type="radio"
								name={name}
								value={option.value}
								checked={chosen}
								onChange={() => onChange(option.value)}
								className="sr-only"
							/>
							<span
								aria-hidden="true"
								className={`grid size-7 shrink-0 place-items-center rounded-md text-[0.75rem] font-medium ring-1 ring-inset ${chosen ? "bg-ink text-paper ring-ink" : "text-zinc-600 ring-zinc-300"}`}
							>
								{"AB"[index]}
							</span>
							<span className="min-w-0">
								<span className="block text-[0.9375rem] font-medium text-ink">{option.title}</span>
								<span className="block text-[0.8125rem] text-zinc-600">{option.note}</span>
							</span>
						</label>
					);
				})}
			</fieldset>
			<button type="submit" disabled={!value} className={CONTINUE}>
				Continue
			</button>
		</form>
	);
}

function Field({
	label,
	hint,
	problem,
	children,
}: {
	label: string;
	hint?: string;
	problem?: string;
	children: (ids: { id: string; "aria-describedby"?: string; "aria-invalid"?: true }) => ReactNode;
}) {
	const id = useId();
	const note = problem ? `${id}-problem` : hint ? `${id}-hint` : undefined;
	return (
		<div className="min-w-0">
			<label htmlFor={id} className={LABEL}>
				{label}
			</label>
			<div className="mt-1.5">
				{children({ id, "aria-describedby": note, "aria-invalid": problem ? true : undefined })}
			</div>
			{problem ? (
				<p id={`${id}-problem`} role="alert" className="mt-1.5 text-[0.8125rem] font-medium text-blue-800">
					{problem}
				</p>
			) : hint ? (
				<p id={`${id}-hint`} className="mt-1.5 text-[0.8125rem] text-zinc-600">
					{hint}
				</p>
			) : null}
		</div>
	);
}

function TickBox({
	ticked,
	problem,
	onChange,
	children,
}: {
	ticked: boolean;
	problem?: string;
	onChange: (ticked: boolean) => void;
	children: ReactNode;
}) {
	const id = useId();
	return (
		<div>
			<label className="flex cursor-pointer items-start gap-3 text-[0.875rem] leading-relaxed text-zinc-700">
				<input
					type="checkbox"
					checked={ticked}
					onChange={(event) => onChange(event.target.checked)}
					aria-invalid={problem ? true : undefined}
					aria-describedby={problem ? `${id}-problem` : undefined}
					className={`mt-1 size-4 shrink-0 accent-rust ${FOCUS}`}
				/>
				<span>{children}</span>
			</label>
			{problem ? (
				<p id={`${id}-problem`} role="alert" className="mt-1 ml-7 text-[0.8125rem] font-medium text-blue-800">
					{problem}
				</p>
			) : null}
		</div>
	);
}

/* The website's own icon inside its field, and a globe until it loads or when the website has none. */
function SiteIcon({ website }: { website: string }) {
	const typed = websiteHost(website);
	// The icon is asked for once the typing stops, not for every address on the way to the full one.
	const [host, setHost] = useState(typed);
	useEffect(() => {
		const timer = window.setTimeout(() => setHost(typed), 600);
		return () => window.clearTimeout(timer);
	}, [typed]);
	const [shown, setShown] = useState<string>();
	return (
		<span aria-hidden="true" className="relative grid size-4 shrink-0 place-items-center text-zinc-500">
			{host && shown === host ? null : <Globe className="size-4" />}
			{host ? (
				<img
					key={host}
					src={`https://${host}/favicon.ico`}
					alt=""
					width={16}
					height={16}
					onLoad={() => setShown(host)}
					className={`absolute inset-0 size-4 rounded-[3px] ${shown === host ? "" : "invisible"}`}
				/>
			) : null}
		</span>
	);
}

function WebsiteStep({
	client,
	website,
	problem,
	onChange,
	onContinue,
}: {
	client: boolean;
	website: string;
	problem?: string;
	onChange: (website: string) => void;
	onContinue: () => void;
}) {
	const field = useFirstField();
	return (
		<form
			noValidate
			onSubmit={(event) => {
				event.preventDefault();
				onContinue();
			}}
		>
			<h1 className={HEAD}>{client ? "What’s your client’s website?" : "What’s your website?"}</h1>
			<p className={SUB}>We check how often ChatGPT, Gemini and Google’s AI name it, and email you the report.</p>
			<div className="mt-6">
				<Field label={client ? "Client’s website" : "Website"} problem={problem}>
					{(ids) => (
						<div
							className={`flex h-11 items-center gap-2 rounded-[10px] bg-white px-3.5 ring-inset focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-rust ${problem ? "ring-2 ring-rust" : "ring-1 ring-zinc-300 hover:ring-zinc-400"}`}
						>
							<SiteIcon website={website} />
							<span aria-hidden="true" className="text-[1rem] text-zinc-500">
								https://
							</span>
							<input
								{...ids}
								ref={field}
								name="website"
								type="text"
								inputMode="url"
								autoComplete="url"
								autoCapitalize="none"
								autoCorrect="off"
								spellCheck={false}
								maxLength={300}
								placeholder="example.com"
								value={website}
								onChange={(event) => onChange(event.target.value.replace(/^https?:\/\//i, ""))}
								className="-ml-2 h-11 min-w-0 flex-1 bg-transparent text-[1rem] text-ink outline-none placeholder:text-zinc-500"
							/>
						</div>
					)}
				</Field>
			</div>
			<button type="submit" className={CONTINUE}>
				Continue
			</button>
		</form>
	);
}

type Change = (changed: Partial<Answers>) => void;

function CompanyStep({
	client,
	answers,
	problems,
	onChange,
	onContinue,
}: {
	client: boolean;
	answers: Answers;
	problems: ReportProblems;
	onChange: Change;
	onContinue: () => void;
}) {
	const field = useFirstField();
	return (
		<form
			noValidate
			onSubmit={(event) => {
				event.preventDefault();
				onContinue();
			}}
		>
			<h1 className={HEAD}>{client ? "What’s your client’s company called?" : "What’s your company called?"}</h1>
			<p className={SUB}>The report looks for this name in AI answers, so write it the way people say it.</p>
			<div className="mt-6 space-y-4">
				<Field label="Company name" problem={problems.companyName}>
					{(ids) => (
						<input
							{...ids}
							ref={field}
							name="companyName"
							autoComplete="organization"
							maxLength={100}
							value={answers.companyName}
							onChange={(event) => onChange({ companyName: event.target.value })}
							className={FIELD}
						/>
					)}
				</Field>
				<Field label="Company size" problem={problems.companySize}>
					{(ids) => (
						<select
							{...ids}
							name="companySize"
							value={answers.companySize}
							onChange={(event) => onChange({ companySize: event.target.value })}
							className={FIELD}
						>
							<option value="">Choose a size</option>
							{COMPANY_SIZES.map((size) => (
								<option key={size.value} value={size.value}>
									{size.label}
								</option>
							))}
						</select>
					)}
				</Field>
			</div>
			<button type="submit" className={CONTINUE}>
				Continue
			</button>
		</form>
	);
}

function BuyersStep({
	country,
	suggested,
	problem,
	onChange,
	onContinue,
}: {
	country: string;
	/** The visitor's own country, offered once for them to keep or change. */
	suggested: string | null;
	problem?: string;
	onChange: (country: string) => void;
	onContinue: () => void;
}) {
	const field = useFirstField<HTMLSelectElement>();
	const countries = useMemo(countryOptions, []);
	const offered = useRef(false);
	useEffect(() => {
		if (offered.current || country || !suggested) return;
		offered.current = true;
		onChange(suggested);
	}, [country, suggested, onChange]);
	return (
		<form
			noValidate
			onSubmit={(event) => {
				event.preventDefault();
				onContinue();
			}}
		>
			<h1 className={HEAD}>Which country are your buyers in?</h1>
			<div className="mt-6">
				<Field label="Country your buyers are in" hint="We ask the AI tools from this country." problem={problem}>
					{(ids) => (
						<select
							{...ids}
							ref={field}
							name="targetCountry"
							autoComplete="country"
							value={country}
							onChange={(event) => onChange(event.target.value)}
							className={FIELD}
						>
							<option value="">Choose a country</option>
							{countries.map((option) => (
								<option key={option.code} value={option.code}>
									{option.name}
								</option>
							))}
						</select>
					)}
				</Field>
			</div>
			<button type="submit" className={CONTINUE}>
				Continue
			</button>
		</form>
	);
}

function YouStep({
	answers,
	problems,
	onChange,
	onContinue,
}: {
	answers: Answers;
	problems: ReportProblems;
	onChange: Change;
	onContinue: () => void;
}) {
	const field = useFirstField();
	return (
		<form
			noValidate
			onSubmit={(event) => {
				event.preventDefault();
				onContinue();
			}}
		>
			<h1 className={HEAD}>What’s your name and job title?</h1>
			<div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
				<Field label="First name" problem={problems.firstName}>
					{(ids) => (
						<input
							{...ids}
							ref={field}
							name="firstName"
							autoComplete="given-name"
							maxLength={60}
							value={answers.firstName}
							onChange={(event) => onChange({ firstName: event.target.value })}
							className={FIELD}
						/>
					)}
				</Field>
				<Field label="Last name" problem={problems.lastName}>
					{(ids) => (
						<input
							{...ids}
							name="lastName"
							autoComplete="family-name"
							maxLength={60}
							value={answers.lastName}
							onChange={(event) => onChange({ lastName: event.target.value })}
							className={FIELD}
						/>
					)}
				</Field>
				<div className="sm:col-span-2">
					<Field label="Job title" problem={problems.title}>
						{(ids) => (
							<input
								{...ids}
								name="title"
								autoComplete="organization-title"
								maxLength={100}
								value={answers.title}
								onChange={(event) => onChange({ title: event.target.value })}
								className={FIELD}
							/>
						)}
					</Field>
				</div>
				<div className="sm:col-span-2">
					<Field label="LinkedIn profile link" problem={problems.linkedinUrl}>
						{(ids) => (
							<div
								className={`flex h-11 items-center rounded-[10px] bg-white px-3.5 ring-inset focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-rust ${problems.linkedinUrl ? "ring-2 ring-rust" : "ring-1 ring-zinc-300 hover:ring-zinc-400"}`}
							>
								<span aria-hidden="true" className="text-[1rem] text-zinc-500">
									linkedin.com/in/
								</span>
								<input
									{...ids}
									name="linkedinUrl"
									type="text"
									autoCapitalize="none"
									autoCorrect="off"
									spellCheck={false}
									maxLength={300}
									placeholder="your-name"
									value={answers.linkedinUrl}
									// A whole link pasted in is cut down to the part the box asks for.
									onChange={(event) => onChange({ linkedinUrl: linkedinName(event.target.value) })}
									className="h-11 min-w-0 flex-1 bg-transparent text-[1rem] text-ink outline-none placeholder:text-zinc-500"
								/>
							</div>
						)}
					</Field>
				</div>
			</div>
			<button type="submit" className={CONTINUE}>
				Continue
			</button>
		</form>
	);
}

function MoreStep({
	answers,
	problems,
	onChange,
	onContinue,
}: {
	answers: Answers;
	problems: ReportProblems;
	onChange: Change;
	onContinue: () => void;
}) {
	const industries = useSiteMenu().industries;
	const field = useFirstField<HTMLSelectElement>();
	return (
		<form
			noValidate
			onSubmit={(event) => {
				event.preventDefault();
				onContinue();
			}}
		>
			<h1 className={HEAD}>More choices (optional)</h1>
			<p className={SUB}>Leave any of these empty.</p>
			<div className="mt-6 space-y-4">
				<Field label="Industry" problem={problems.industry}>
					{(ids) => (
						<select
							{...ids}
							ref={field}
							name="industry"
							value={answers.industry}
							onChange={(event) => onChange({ industry: event.target.value })}
							className={FIELD}
						>
							<option value="">No choice</option>
							{industries.map((industry) => (
								<option key={industry.href} value={industry.label}>
									{industry.label}
								</option>
							))}
							<option value="Other">Other</option>
						</select>
					)}
				</Field>
				<Field label="Language of the PDF" problem={problems.reportLanguage}>
					{(ids) => (
						<select
							{...ids}
							name="reportLanguage"
							value={answers.reportLanguage}
							onChange={(event) => onChange({ reportLanguage: event.target.value })}
							className={FIELD}
						>
							{/* English when nothing is chosen, so it is listed once, as the choice already made. */}
							<option value="">English</option>
							{REPORT_LANGUAGES.filter((language) => language.value !== "en").map((language) => (
								<option key={language.value} value={language.value}>
									{language.label}
								</option>
							))}
						</select>
					)}
				</Field>
				<Field
					label="What one sale is worth"
					hint="With it, the last page also works out what visits from AI could earn you."
					problem={problems.dealValue}
				>
					{(ids) => (
						<div className="flex gap-3">
							<input
								{...ids}
								name="dealValue"
								type="number"
								inputMode="decimal"
								min="0"
								step="any"
								placeholder="Amount"
								value={answers.dealValue}
								onChange={(event) => onChange({ dealValue: event.target.value })}
								className={`${FIELD_LOOK} min-w-0 flex-1 tabular-nums`}
							/>
							<select
								name="dealCurrency"
								aria-label="Currency"
								value={answers.dealCurrency}
								onChange={(event) => onChange({ dealCurrency: event.target.value })}
								className={`${FIELD_LOOK} w-28 shrink-0`}
							>
								{SALE_CURRENCIES.map((currency) => (
									<option key={currency} value={currency}>
										{currency}
									</option>
								))}
							</select>
						</div>
					)}
				</Field>
			</div>
			<button type="submit" className={CONTINUE}>
				Continue
			</button>
		</form>
	);
}

function ContactStep({
	client,
	answers,
	problems,
	sending,
	onChange,
	onSubmit,
}: {
	client: boolean;
	answers: Answers;
	problems: ReportProblems;
	sending: boolean;
	onChange: Change;
	onSubmit: () => void;
}) {
	const field = useFirstField();
	return (
		<form
			noValidate
			aria-busy={sending}
			onSubmit={(event) => {
				event.preventDefault();
				onSubmit();
			}}
		>
			<h1 className={HEAD}>Where do we send your report?</h1>
			<div className="mt-6">
				<Field label="Work email" problem={problems.email}>
					{(ids) => (
						<input
							{...ids}
							ref={field}
							name="email"
							type="email"
							inputMode="email"
							autoComplete="email"
							autoCapitalize="none"
							autoCorrect="off"
							spellCheck={false}
							maxLength={254}
							value={answers.email}
							onChange={(event) => onChange({ email: event.target.value })}
							className={FIELD}
						/>
					)}
				</Field>
			</div>
			<div className="mt-6 space-y-4">
				<TickBox
					ticked={answers.consentPrivacy}
					problem={problems.consentPrivacy}
					onChange={(consentPrivacy) => onChange({ consentPrivacy })}
				>
					I agree that CiteRank.com uses these details to make my report and email it to me, as the{" "}
					<a href="/legal/privacy" target="_blank" rel="noopener" className={`${LINK} text-ink`}>
						privacy policy
					</a>{" "}
					explains.
				</TickBox>
				<TickBox
					ticked={answers.consentOwnSite}
					problem={problems.consentOwnSite}
					onChange={(consentOwnSite) => onChange({ consentOwnSite })}
				>
					{client
						? "I have this company’s agreement to ask for its report."
						: "This website belongs to the company I work for."}
				</TickBox>
				<TickBox ticked={answers.consentMarketing} onChange={(consentMarketing) => onChange({ consentMarketing })}>
					Also send me CiteRank.com updates by email. You can leave this box empty.
				</TickBox>
			</div>
			<button type="submit" disabled={sending || !answers.email.trim()} className={CONTINUE}>
				{sending ? <Spinner /> : null}
				{sending ? "Sending your code…" : "Get my free report"}
			</button>
		</form>
	);
}

function CodeStep({
	email,
	problem,
	sending,
	sentAgain,
	onType,
	onSubmit,
	onSendAgain,
}: {
	email: string;
	problem?: string;
	sending: boolean;
	sentAgain: boolean;
	onType: () => void;
	onSubmit: (code: string) => void;
	onSendAgain: () => void;
}) {
	const field = useFirstField();
	// A code that did not fit is marked whole, so the next one typed takes its place.
	useEffect(() => {
		if (problem) field.current?.select();
	}, [problem, field]);
	return (
		<form
			noValidate
			aria-busy={sending}
			onSubmit={(event) => {
				event.preventDefault();
				onSubmit(field.current?.value ?? "");
			}}
		>
			<h1 className={HEAD}>Enter the 6-digit code</h1>
			<p className={SUB}>
				We sent it to <span className="font-medium break-all text-ink">{email}</span> to check the address is yours. It
				works for 15 minutes.
			</p>
			<div className="mt-6">
				<Field label="Code" problem={problem}>
					{(ids) => (
						<input
							{...ids}
							ref={field}
							name="code"
							inputMode="numeric"
							autoComplete="one-time-code"
							maxLength={7}
							placeholder="000000"
							onChange={(event) => {
								onType();
								// The sixth digit sends the code, so nobody has to find the button.
								if (event.target.value.replace(/\D/g, "").length === 6) onSubmit(event.target.value);
							}}
							className={`${FIELD} h-14 text-center font-mono text-[1.5rem] tracking-[0.4em] placeholder:text-zinc-300`}
						/>
					)}
				</Field>
			</div>
			<button type="submit" disabled={sending} className={CONTINUE}>
				{sending ? <Spinner /> : null}
				{sending ? "One moment…" : "Verify and get my report"}
			</button>
			<p className="mt-4 text-center text-[0.875rem] text-zinc-600">
				{sentAgain ? "A new code is on its way. " : "No email? Check your spam folder, or "}
				<button type="button" disabled={sending} onClick={onSendAgain} className={`${LINK} text-ink`}>
					{sentAgain ? "Send another" : "send a new code"}
				</button>
			</p>
		</form>
	);
}

/* How far along the steps are, as a small ring before the step's name. */
function Ring({ progress }: { progress: number }) {
	const round = 2 * Math.PI * 6;
	return (
		<svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 -rotate-90">
			<circle cx="8" cy="8" r="6" fill="none" strokeWidth="2" className="stroke-zinc-200" />
			<circle
				cx="8"
				cy="8"
				r="6"
				fill="none"
				strokeWidth="2"
				strokeLinecap="round"
				strokeDasharray={`${round * progress} ${round}`}
				className="stroke-rust transition-[stroke-dasharray] duration-300 motion-reduce:transition-none"
			/>
		</svg>
	);
}

/* The page the steps stand on: the steps on the left under a thin line of progress, the offer on the brand's colour on the right. */
function FlowShell({
	progress,
	about,
	children,
}: {
	progress: number;
	/** Whose report the right side speaks of: a business until the visitor says it is their own. */
	about: string;
	children: ReactNode;
}) {
	return (
		<div className="cr-v2 grid min-h-screen bg-white antialiased lg:grid-cols-2">
			{/* min-w-0: without it a field's own width can push the step wider than a narrow phone. */}
			<div className="relative flex min-h-screen min-w-0 flex-col px-5 sm:px-10 lg:px-20">
				<div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-paper-2">
					<div
						className="h-full bg-rust transition-[width] duration-300 ease-out motion-reduce:transition-none"
						style={{ width: `${Math.round(progress * 100)}%` }}
					/>
				</div>
				<header className="pt-8">
					<a href="/" aria-label="CiteRank.com home" className={`inline-block rounded-sm ${FOCUS}`}>
						<Logo />
					</a>
				</header>
				<main id="content" className="flex w-full max-w-[30rem] flex-1 flex-col justify-center py-12">
					{children}
				</main>
			</div>
			<aside className="relative isolate hidden overflow-hidden bg-rust p-14 text-paper lg:flex lg:flex-col lg:justify-between">
				<div
					aria-hidden="true"
					className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(var(--color-paper)_1px,transparent_1.5px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse_at_62%_38%,black,transparent_62%)]"
				/>
				<p className={SMALL}>{NAME}</p>
				<div>
					<p className="max-w-[16ch] font-heading text-[3.25rem] leading-[1.05] font-semibold tracking-[-0.03em] text-balance">
						See where {about} stands in AI answers.
					</p>
					<p className="mt-6 max-w-[36ch] text-[1.0625rem] leading-relaxed">
						How often AI names you, who it names instead, and what to do next. All in one free report.
					</p>
				</div>
			</aside>
		</div>
	);
}

interface Answers {
	who?: "brand" | "agency";
	whose?: "own" | "client";
	website: string;
	companyName: string;
	companySize: string;
	targetCountry: string;
	firstName: string;
	lastName: string;
	title: string;
	/** The end of the profile's address, after linkedin.com/in/. */
	linkedinUrl: string;
	industry: string;
	reportLanguage: string;
	dealValue: string;
	dealCurrency: string;
	email: string;
	consentPrivacy: boolean;
	consentOwnSite: boolean;
	consentMarketing: boolean;
}

type Asked = Exclude<Step, "code">;

/* The steps a visitor passes, by who they are: an agency is also asked whose website it is. */
const stepsFor = (who: Answers["who"]): Asked[] => [
	"audience",
	...(who === "agency" ? (["target"] as const) : []),
	"website",
	"company",
	"buyers",
	"you",
	"more",
	"contact",
];

const forClient = ({ who, whose }: Answers) => who === "agency" && whose === "client";

function audienceOf(answers: Answers): Audience {
	if (answers.who !== "agency") return "brand";
	return forClient(answers) ? "agency-client" : "agency";
}

/* What is still wrong on a step, by field. A step with nothing wrong is answered. */
const PROBLEMS_ON: Record<Asked, (answers: Answers) => ReportProblems> = {
	audience: () => ({}),
	target: () => ({}),
	website: (a) => ({ website: websiteProblem(a.website.trim()) }),
	company: (a) => ({
		companyName: companyNameProblem(a.companyName.trim()),
		companySize: companySizeProblem(a.companySize),
	}),
	buyers: (a) => ({ targetCountry: countryProblem(a.targetCountry) }),
	you: (a) => ({
		firstName: firstNameProblem(a.firstName.trim()),
		lastName: lastNameProblem(a.lastName.trim()),
		title: titleProblem(a.title.trim()),
		linkedinUrl: linkedinNameProblem(a.linkedinUrl.trim()),
	}),
	more: (a) => ({ dealValue: dealValueProblem(a.dealValue.trim()) }),
	contact: (a) => ({
		email: emailProblem(a.email.trim()),
		consentPrivacy: consentProblem("consentPrivacy", a.consentPrivacy),
		consentOwnSite: consentProblem("consentOwnSite", a.consentOwnSite, forClient(a)),
	}),
};

/* The step each field stands on, so a problem the API finds opens the step that holds it. */
const STEP_OF: Record<ReportField, Asked> = {
	website: "website",
	companyName: "company",
	companySize: "company",
	targetCountry: "buyers",
	firstName: "you",
	lastName: "you",
	title: "you",
	linkedinUrl: "you",
	industry: "more",
	reportLanguage: "more",
	dealValue: "more",
	email: "contact",
	consentPrivacy: "contact",
	consentOwnSite: "contact",
};

const hasProblem = (problems: ReportProblems) => Object.values(problems).some(Boolean);

/* The first step whose answer is still missing, so a reloaded or shared address never opens on a later one. */
function firstOpen(answers: Answers, order: Asked[], token: string | undefined): Step {
	if (!answers.who) return "audience";
	if (answers.who === "agency" && !answers.whose) return "target";
	const open = order.find((step) => hasProblem(PROBLEMS_ON[step](answers)));
	return open ?? (token ? "code" : "contact");
}

/* The step to show: the one in the address, unless an earlier one is still unanswered. */
function stepShown(wanted: Step | undefined, order: Asked[], open: Step): Step {
	const reachable: Step[] = [...order, "code"];
	const at = reachable.indexOf(wanted ?? "audience");
	return at >= 0 && at <= reachable.indexOf(open) ? (reachable[at] ?? open) : open;
}

/* The steps' answers, where they stand, and what each button does. */
function useFlow(search: FlowSearch) {
	const navigate = useNavigate();
	const check = useBotCheck();
	const [answers, setAnswers] = useState<Answers>({
		website: search.domain ?? "",
		companyName: "",
		companySize: "",
		targetCountry: "",
		firstName: "",
		lastName: "",
		title: "",
		linkedinUrl: "",
		industry: "",
		reportLanguage: "",
		dealValue: "",
		dealCurrency: SALE_CURRENCIES[0] ?? "USD",
		email: "",
		consentPrivacy: false,
		consentOwnSite: false,
		consentMarketing: false,
	});
	const [visitorCountry, setVisitorCountry] = useState<string | null>(null);
	const [token, setToken] = useState<string>();
	const [problems, setProblems] = useState<ReportProblems>({});
	const [notice, setNotice] = useState<string>();
	const [codeProblem, setCodeProblem] = useState<string>();
	const [sending, setSending] = useState(false);
	const [sentAgain, setSentAgain] = useState(false);
	const [onItsWay, setOnItsWay] = useState<string>();

	const order = stepsFor(answers.who);
	const step = stepShown(search.step, order, firstOpen(answers, order, token));
	const at = step === "code" ? order.length : order.indexOf(step);
	const email = answers.email.trim().toLowerCase();
	const startCheck = check.start;

	// The visitor's own country is offered on its step, for them to keep or change.
	useEffect(() => {
		let asked = true;
		getVisitorCountry()
			.then((code) => {
				if (asked && code && !countryProblem(code)) setVisitorCountry(code);
			})
			.catch(() => undefined);
		return () => {
			asked = false;
		};
	}, []);
	// The address follows the step on show, so an address that names a later step does not skip ahead as answers come in.
	useEffect(() => {
		if ((search.step ?? "audience") === step) return;
		void navigate({ to: "/report/new", search: (current) => ({ ...current, step }), replace: true });
	}, [search.step, step, navigate]);
	// The bot check starts with the step that sends something, so it is ready by the time the button is pressed.
	useEffect(() => {
		if (step === "contact" || step === "code") void startCheck();
	}, [step, startCheck]);

	// A changed answer makes a code sent for the old ones no use.
	const set = (changed: Partial<Answers>) => {
		setAnswers((current) => ({ ...current, ...changed }));
		setProblems({});
		setToken(undefined);
	};
	const go = (next: Step) => {
		setNotice(undefined);
		void navigate({
			to: "/report/new",
			search: (current) => ({ ...current, domain: websiteHost(answers.website) ?? current.domain, step: next }),
		});
	};
	const back = () => go(order[Math.max(at - 1, 0)] ?? "audience");

	// A problem with a field sends the visitor back to the first step that holds one.
	const showProblems = (found: ReportProblems) => {
		setProblems(found);
		setToken(undefined);
		const fields = Object.keys(found) as ReportField[];
		go(order.find((asked) => fields.some((field) => found[field] && STEP_OF[field] === asked)) ?? "contact");
	};

	/* Sends the details and has a code emailed to the address. */
	const sendCode = async (): Promise<boolean> => {
		setSending(true);
		setNotice(undefined);
		setCodeProblem(undefined);
		const botToken = await check.token();
		const outcome: CodeOutcome =
			TURNSTILE_SITE_KEY && !botToken
				? { kind: "refused", code: "bot_check" }
				: await requestCode(
						{
							website: answers.website.trim(),
							companyName: answers.companyName.trim(),
							companySize: answers.companySize,
							targetCountry: answers.targetCountry,
							firstName: answers.firstName.trim(),
							lastName: answers.lastName.trim(),
							title: answers.title.trim(),
							linkedinUrl: linkedinProfile(answers.linkedinUrl.trim()),
							industry: answers.industry,
							reportLanguage: answers.reportLanguage,
							dealValue: answers.dealValue.trim(),
							dealCurrency: answers.dealCurrency,
							email,
							consentMarketing: answers.consentMarketing,
							audience: audienceOf(answers),
						},
						{ botToken },
					);
		check.reset();
		setSending(false);
		if (outcome.kind === "sent") {
			setToken(outcome.token);
			return true;
		}
		if (outcome.kind === "fields") showProblems(outcome.problems);
		else setNotice(REFUSALS[outcome.code]);
		return false;
	};

	/* Moves on from a step once nothing on it is wrong. */
	const submit = (asked: Asked) => {
		const found = PROBLEMS_ON[asked](answers);
		setProblems(found);
		const next = order[order.indexOf(asked) + 1];
		if (!hasProblem(found) && next) go(next);
	};

	const submitContact = async () => {
		if (sending) return;
		const found = PROBLEMS_ON.contact(answers);
		setProblems(found);
		if (hasProblem(found)) return;
		setSentAgain(false);
		if (await sendCode()) go("code");
	};

	const sendAgain = async () => {
		if (!sending && (await sendCode())) setSentAgain(true);
	};

	/* What a checked code leads to: the report's page, a code to type again, or a step to put right. */
	const settle = async (outcome: VerifyOutcome) => {
		if (outcome.kind === "code") setCodeProblem(CODE_PROBLEMS[outcome.problem]);
		else if (outcome.kind === "fields") showProblems(outcome.problems);
		else if (outcome.kind === "refused") setNotice(REFUSALS[outcome.code]);
		else {
			trackGoal("generate_lead", { outcome: outcome.code });
			if (outcome.id) await navigate({ to: "/report/$id", params: { id: outcome.id }, state: { reportEmail: email } });
			else setOnItsWay(ON_ITS_WAY[outcome.code](outcome.site ?? websiteHost(answers.website) ?? "your website", email));
		}
	};

	const submitCode = async (typed: string) => {
		if (sending || !token) return;
		const code = typed.replace(/\D/g, "");
		if (code.length !== 6) {
			setCodeProblem(CODE_PROBLEMS.short);
			return;
		}
		setSending(true);
		setCodeProblem(undefined);
		setNotice(undefined);
		const outcome = await confirmCode(token, code);
		setSending(false);
		await settle(outcome);
	};

	return {
		answers,
		set,
		step,
		at,
		steps: order.length,
		email,
		visitorCountry,
		problems,
		notice,
		codeProblem,
		clearCodeProblem: () => setCodeProblem(undefined),
		sending,
		sentAgain,
		onItsWay,
		check,
		go,
		back,
		submit,
		submitContact: () => void submitContact(),
		submitCode: (code: string) => void submitCode(code),
		sendAgain: () => void sendAgain(),
	};
}

type Flow = ReturnType<typeof useFlow>;

function StepBody({ flow }: { flow: Flow }) {
	const { answers, set, problems } = flow;
	const client = forClient(answers);
	switch (flow.step) {
		case "audience":
			return (
				<>
					<h1 className={HEAD}>Are you a brand or an agency?</h1>
					<Choices
						legend="Are you a brand or an agency?"
						options={WHO}
						value={answers.who}
						onChange={(who) => set({ who })}
						onContinue={() => flow.go(answers.who === "agency" ? "target" : "website")}
					/>
				</>
			);
		case "target":
			return (
				<>
					<h1 className={HEAD}>Who is this report about?</h1>
					<p className={SUB}>Choose the business the report should check.</p>
					<Choices
						legend="Who is this report about?"
						options={WHOSE}
						value={answers.whose}
						onChange={(whose) => set({ whose })}
						onContinue={() => flow.go("website")}
					/>
				</>
			);
		case "website":
			return (
				<WebsiteStep
					client={client}
					website={answers.website}
					problem={problems.website}
					onChange={(website) => set({ website })}
					onContinue={() => flow.submit("website")}
				/>
			);
		case "company":
			return (
				<CompanyStep
					client={client}
					answers={answers}
					problems={problems}
					onChange={set}
					onContinue={() => flow.submit("company")}
				/>
			);
		case "buyers":
			return (
				<BuyersStep
					country={answers.targetCountry}
					suggested={flow.visitorCountry}
					problem={problems.targetCountry}
					onChange={(targetCountry) => set({ targetCountry })}
					onContinue={() => flow.submit("buyers")}
				/>
			);
		case "you":
			return <YouStep answers={answers} problems={problems} onChange={set} onContinue={() => flow.submit("you")} />;
		case "more":
			return <MoreStep answers={answers} problems={problems} onChange={set} onContinue={() => flow.submit("more")} />;
		case "contact":
			return (
				<ContactStep
					client={client}
					answers={answers}
					problems={problems}
					sending={flow.sending}
					onChange={set}
					onSubmit={flow.submitContact}
				/>
			);
		default:
			return (
				<CodeStep
					email={flow.email}
					problem={flow.codeProblem}
					sending={flow.sending}
					sentAgain={flow.sentAgain}
					onType={flow.clearCodeProblem}
					onSubmit={flow.submitCode}
					onSendAgain={flow.sendAgain}
				/>
			);
	}
}

function FlowPage() {
	const flow = useFlow(Route.useSearch());
	const { check } = flow;
	const progress = (flow.at + 1) / (flow.steps + 1);
	const where = flow.step === "code" ? "Confirm your email" : `Step ${flow.at + 1} of ${flow.steps}`;

	return (
		<FlowShell progress={progress} about={flow.answers.who === "brand" ? "your brand" : "a business"}>
			{flow.onItsWay ? (
				<p role="status" className="text-[1.0625rem] leading-relaxed font-medium text-ink">
					{flow.onItsWay}
				</p>
			) : (
				<>
					<p aria-live="polite" className="flex items-center gap-2 text-[0.8125rem] text-zinc-600">
						<Ring progress={progress} />
						{NAME} · {where}
					</p>
					{/* Keyed by step, so each one opens fresh with the cursor in its first field. */}
					<StepBody key={flow.step} flow={flow} />
					{flow.notice ? (
						<p role="alert" className="mt-4 text-[0.875rem] font-medium text-blue-800">
							{flow.notice}
						</p>
					) : null}
					{check.asksForTick ? (
						<p className="mt-4 text-[0.875rem] font-medium text-ink">Tick the box below to show you are a person.</p>
					) : null}
					{/* Always on the page: the bot check draws itself here, and only if it needs a box ticked. */}
					<div ref={check.slot} className="[&:not(:empty)]:mt-3" />
					{flow.at > 0 ? (
						<p className="mt-3 text-center">
							<button
								type="button"
								onClick={flow.back}
								className={`rounded-sm px-3 py-1.5 text-[0.875rem] font-medium text-ink ${FOCUS}`}
							>
								Back
							</button>
						</p>
					) : null}
					<noscript>
						<p className="mt-3 text-[0.875rem] font-medium text-ink">
							These steps need JavaScript. Turn it on in your browser to get your report.
						</p>
					</noscript>
				</>
			)}
		</FlowShell>
	);
}
