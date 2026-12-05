import { Link } from "@tanstack/react-router";
import type { ReferralSource } from "@workspace/config/referrals";
import { cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight, Check } from "lucide-react";
import type { ReactNode } from "react";
import { APP_SCREENS, AppPicture, type AppScreen } from "@/components/app-shot";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import {
	ACTION,
	ACTION_QUIET,
	CARD_LIFT,
	DISPLAY,
	DISPLAY_S,
	LEAD,
	PANEL,
	Page,
	SMALL,
} from "@/components/citerank/v2/kit";
import { BrowserFrame } from "@/components/home/ui";
import type { FeatureItem, FeatureScan } from "@/data/features";
import { trackEvent } from "@/lib/posthog";
import { TRIAL_BUTTON, TRIAL_NOTE } from "@/lib/sign-up";
import { Sample, tone } from "./figures";
import { Icon, type IconKey, Looping, MoreLink, nth } from "./parts";

/* The band of light that crosses the main button now and then, as on the pages this one follows. It is drawn only once the page's card starts to move. */
export function Shine() {
	return (
		<span
			aria-hidden="true"
			className="fx-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-[140%] bg-gradient-to-r from-transparent via-white/25 to-transparent"
		/>
	);
}

export function TrialButtons({
	from,
	trial = TRIAL_BUTTON,
	second = { href: "/platform", label: "Explore all features" },
	center = false,
	arrow = false,
}: {
	from: ReferralSource;
	trial?: string;
	second?: { href: string; label: string };
	center?: boolean;
	arrow?: boolean;
}) {
	return (
		<div className={`flex flex-col gap-3 sm:flex-row ${center ? "sm:justify-center" : ""}`}>
			<a
				href={cloudSignupUrl(from)}
				onClick={() => trackEvent("signup_click", { from })}
				className={`${ACTION} relative overflow-hidden`}
			>
				{trial}
				{arrow ? <ArrowRight aria-hidden="true" className="size-4" /> : null}
				<Shine />
			</a>
			{second.href === "/pricing" ? (
				<Link to="/pricing" className={ACTION_QUIET}>
					{second.label}
				</Link>
			) : (
				<a href={second.href} className={ACTION_QUIET}>
					{second.label}
				</a>
			)}
		</div>
	);
}

/* The email a visitor sends to hear when an AI tool that is not running yet works. Its subject names the tool, so the team knows what to write back about. */
export function notifyHref(awaited: string): string {
	return `mailto:team@citerank.com?subject=${encodeURIComponent(`Tell me when ${awaited} tracking is ready`)}`;
}

/** The small line under the buttons: what the trial needs, said beside the button that starts it. */
export function TrialNote({ children = TRIAL_NOTE, center = false }: { children?: ReactNode; center?: boolean }) {
	return (
		<p className={`${SMALL} mt-4 flex items-start gap-2 text-zinc-600 ${center ? "justify-center" : ""}`}>
			<Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-zinc-500" />
			<span>{children}</span>
		</p>
	);
}

/** The words of a headline that carry the page's subject stand on a band of tint. */
export function Marked({ title, mark }: { title: string; mark?: string }) {
	const at = mark ? title.indexOf(mark) : -1;
	if (!mark || at < 0) return title;
	return (
		<>
			{title.slice(0, at)}
			<span className="box-decoration-clone bg-[linear-gradient(transparent_60%,var(--color-blue-100)_60%)] px-[0.06em]">
				{mark}
			</span>
			{title.slice(at + mark.length)}
		</>
	);
}

/* The app's own addresses, for the bar over a photo of each screen a feature page shows. */
const SCREEN_PATH: Partial<Record<AppScreen, string>> = {
	overview: "insights",
	mentions: "mentions",
	citations: "citations",
	shopping: "shopping",
	competitors: "competitors",
	prompts: "prompts/tracked",
	suggestions: "prompts/suggestions",
	fanout: "prompts/fan-outs",
	traffic: "traffic",
	actions: "action-center/actions",
	audit: "audit",
	content: "content",
	plan: "content/plan",
	editor: "content/editor",
	agents: "action-center/agents",
	skills: "chat/skills",
	reports: "reports",
	chat: "chat",
};

/** A photo of one of the app's screens in its browser window, as wide as the page. */
export function WideShot({ screen, priority = false }: { screen: AppScreen; priority?: boolean }) {
	return (
		<figure className="min-w-0">
			<BrowserFrame
				url={`app.citerank.com/dashboard/${SCREEN_PATH[screen] ?? ""}`}
				className="shadow-lift ring-1 ring-zinc-200"
			>
				<AppPicture screen={screen} priority={priority} sizes="(min-width: 1440px) 1312px, 94vw" />
			</BrowserFrame>
			<figcaption className="sr-only">{APP_SCREENS[screen]}</figcaption>
		</figure>
	);
}

/*
 * The card beside a page's headline: one of the app's lists, read out row by
 * row and summed up at its foot. Once the page has drawn, the rows come in one
 * after another, hold, and leave, over and over.
 */
export function ScanCard({ scan }: { scan: FeatureScan }) {
	return (
		<Sample
			says={`A sample of ${scan.title}: ${scan.rows.map((row) => row.name).join(", ")}. ${scan.result.title}.`}
			className="rounded-[1.25rem] bg-paper-2 p-2.5 ring-1 ring-zinc-200 sm:p-3"
		>
			<div className={`${CARD_LIFT} p-4 sm:p-5`}>
				<div className="flex items-center justify-between gap-4 border-b border-zinc-200 pb-4">
					<p className="flex items-center gap-2 text-[0.9375rem] leading-5 font-semibold text-ink">
						<Icon name={scan.icon} className="size-4" />
						{scan.title}
					</p>
					<p className="flex items-center gap-2 text-[0.75rem] leading-5 text-zinc-600">
						<span className="fx-pulse size-1.5 rounded-full bg-good" />
						{scan.status}
					</p>
				</div>
				<div className="mt-4 flex gap-2 text-[0.75rem] leading-5">
					<p className="min-w-0 flex-1 truncate rounded-lg px-3 py-2 text-zinc-600 ring-1 ring-zinc-200">
						{scan.scope}
					</p>
					<p className="shrink-0 rounded-lg bg-paper-2 px-3 py-2 font-medium text-ink ring-1 ring-zinc-200">
						{scan.range}
					</p>
				</div>
				<ol className="mt-3 space-y-2">
					{scan.rows.map((row, index) => (
						<li
							key={row.name}
							style={nth(index)}
							className="fx-scan flex items-center gap-3 rounded-lg bg-white px-3 py-2.5 ring-1 ring-zinc-200"
						>
							<span className="grid size-7 shrink-0 place-items-center rounded-md bg-paper-2 font-mono text-[0.75rem] font-medium text-ink">
								{String(index + 1).padStart(2, "0")}
							</span>
							<span className="min-w-0 flex-1">
								<span className="block truncate text-[0.8125rem] leading-5 font-semibold text-ink">{row.name}</span>
								<span className="block truncate text-[0.75rem] leading-5 text-zinc-600">{row.note}</span>
							</span>
							<span
								className={`shrink-0 rounded-full bg-paper-2 px-2 py-0.5 text-[0.75rem] leading-5 font-medium tabular-nums ${/^[+−-]\d/.test(row.value) ? tone(row.value) : "text-zinc-700"}`}
							>
								{row.value}
							</span>
						</li>
					))}
				</ol>
				<div
					style={nth(5.08)}
					className="fx-scan mt-3 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-xl bg-paper-2 p-4 ring-1 ring-zinc-200"
				>
					<p className="shrink-0">
						<span className="block font-heading text-[1.75rem] leading-none text-ink">{scan.result.value}</span>
						<span className="mt-1 block text-[0.75rem] leading-4 text-zinc-600">{scan.result.unit}</span>
					</p>
					<div className="min-w-0 flex-1 basis-48">
						<p className="text-[0.875rem] leading-5 font-semibold text-ink">{scan.result.title}</p>
						<ul className="mt-2 flex flex-wrap gap-1.5">
							{scan.result.chips.map((chip) => (
								<li
									key={chip}
									className="rounded-full bg-white px-2.5 py-0.5 text-[0.75rem] leading-5 text-zinc-700 ring-1 ring-zinc-200"
								>
									{chip}
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</Sample>
	);
}

/** The pill over a page's headline. */
export function HeroLabel({
	children,
	icon,
	flag,
	plain = false,
	dot = false,
	center = false,
}: {
	children: ReactNode;
	icon?: IconKey;
	/** One word on its own small pill before the label, such as "New". */
	flag?: string;
	plain?: boolean;
	dot?: boolean;
	center?: boolean;
}) {
	const pill = plain ? "" : "rounded-lg bg-white px-3 py-1 ring-1 ring-zinc-200";
	return (
		<p
			className={`mb-6 flex w-fit items-center gap-2 text-[0.875rem] leading-5 font-medium text-ink ${pill} ${center ? "mx-auto rounded-full" : ""}`}
		>
			{flag ? (
				<span className="rounded-full bg-white px-2.5 py-0.5 text-[0.75rem] leading-5 font-semibold ring-1 ring-zinc-200">
					{flag}
				</span>
			) : null}
			{dot ? <span aria-hidden="true" className="size-1.5 rounded-full bg-rust" /> : null}
			{icon ? <Icon name={icon} className="size-4" /> : null}
			{children}
		</p>
	);
}

/* On a phone the words take the whole first screen, so they paint first and the picture loads under them. */
const FILL_PHONE = "max-sm:flex max-sm:min-h-[calc(100svh-6.5625rem)] max-sm:flex-col max-sm:justify-center";

/** Words on the left and a drawn card on the right; `under` is the app's screen below them both. */
export function SplitHero({
	label,
	title,
	lede,
	actions,
	card,
	under,
}: {
	label: ReactNode;
	title: ReactNode;
	lede: string;
	actions: ReactNode;
	card: ReactNode;
	under?: ReactNode;
}) {
	return (
		<>
			<Looping as="section" className={`${PANEL} pt-12 pb-9 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-18`}>
				<Page className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
					<div className={`min-w-0 lg:col-span-5 ${FILL_PHONE}`}>
						{label}
						<h1 className={`${DISPLAY_S} max-w-[18ch] text-ink`}>{title}</h1>
						<p data-speakable className={`${LEAD} mt-6 max-w-[56ch] text-zinc-600`}>
							{lede}
						</p>
						<div className="mt-9">{actions}</div>
					</div>
					<div className="min-w-0 lg:col-span-7">{card}</div>
				</Page>
			</Looping>
			{under ? (
				<section className={`${PANEL} border-t border-zinc-200 pt-3 pb-9 sm:pb-12 lg:pb-18`}>
					<Page>{under}</Page>
				</section>
			) : null}
		</>
	);
}

/** Words first, then the app's screen across the page. */
export function ShotHero({
	label,
	title,
	lede,
	actions,
	under,
	center = false,
}: {
	label: ReactNode;
	title: ReactNode;
	lede: string;
	actions: ReactNode;
	under?: ReactNode;
	center?: boolean;
}) {
	return (
		<Looping as="section" className={`${PANEL} pt-12 pb-9 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-18`}>
			<Page>
				<div
					className={`${FILL_PHONE} ${center ? "mx-auto max-w-[56rem] text-center sm:flex sm:flex-col sm:items-center" : ""}`}
				>
					{label}
					<h1 className={`${center ? DISPLAY : DISPLAY_S} ${center ? "max-w-[20ch]" : "max-w-[22ch]"} text-ink`}>
						{title}
					</h1>
					<p data-speakable className={`${LEAD} mt-6 max-w-[60ch] text-zinc-600`}>
						{lede}
					</p>
					<div className={`mt-9 ${center ? "w-full" : ""}`}>{actions}</div>
				</div>
				{under ? <div className="mt-12 lg:mt-14">{under}</div> : null}
			</Page>
		</Looping>
	);
}

/** What the two notes pinned over a tracker's screen say: the tool's sample score, and how many questions were asked today. */
export interface PinnedNotes {
	icon?: string;
	label: string;
	score: string;
	change: string;
	asked: number;
	/** For a tool not running yet: how many AI tools work today. The notes then say it is coming soon. */
	live?: number;
}

/** A tracker's head: the words, then the app's screen with two notes pinned over it, then what stands under them both. */
export function ToolHero({
	label,
	title,
	lede,
	actions,
	notes,
	under,
}: {
	label: ReactNode;
	title: ReactNode;
	lede: string;
	actions: ReactNode;
	notes: PinnedNotes;
	under: ReactNode;
}) {
	const note = `${CARD_LIFT} absolute z-10 px-4 py-2.5 shadow-[0_12px_32px_-12px_rgb(26_25_23/0.28)]`;
	return (
		<Looping as="section" className={`${PANEL} pt-12 pb-9 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-18`}>
			<Page className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-2 lg:items-center lg:gap-14">
				<div className={`min-w-0 ${FILL_PHONE}`}>
					{label}
					<h1 className={`${DISPLAY} max-w-[14ch] text-ink`}>{title}</h1>
					<p data-speakable className={`${LEAD} mt-6 max-w-[52ch] text-zinc-600`}>
						{lede}
					</p>
					<div className="mt-9">{actions}</div>
				</div>
				<div className="relative min-w-0 py-6 sm:px-4 sm:py-5">
					<figure>
						<BrowserFrame className="shadow-lift ring-1 ring-zinc-200">
							<AppPicture screen="overview" shape="beside" priority />
						</BrowserFrame>
						<figcaption className="sr-only">{APP_SCREENS.overview}</figcaption>
					</figure>
					{notes.live === undefined ? (
						<div aria-hidden="true">
							<p className={`${note} top-0 left-0 flex items-center gap-3`}>
								{notes.icon ? <AppLogo id={appIconId(notes.icon)} className="size-5" /> : null}
								<span>
									<span className="block text-[0.8125rem] leading-5 text-ink">{notes.label} visibility</span>
									<span className="block text-[1.0625rem] leading-6 font-semibold text-ink tabular-nums">
										{notes.score}{" "}
										<span className={`text-[0.8125rem] font-medium ${tone(notes.change)}`}>{notes.change}</span>
									</span>
								</span>
							</p>
							<p className={`${note} right-0 bottom-0`}>
								<span className="block text-[0.8125rem] leading-5 text-ink">Checked today</span>
								<span className="block text-[0.8125rem] leading-5 text-zinc-600">
									<b className="text-[1.0625rem] font-semibold text-ink tabular-nums">{notes.asked}</b> questions · full
									answers kept
								</span>
							</p>
						</div>
					) : (
						<div>
							<p className={`${note} top-0 left-0 flex items-center gap-3`}>
								{notes.icon ? <AppLogo id={appIconId(notes.icon)} className="size-5" /> : null}
								<span>
									<span className="block text-[0.8125rem] leading-5 text-ink">{notes.label} tracking</span>
									<span className="block text-[1.0625rem] leading-6 font-semibold text-ink">Coming soon</span>
								</span>
							</p>
							<p className={`${note} right-0 bottom-0`}>
								<span className="block text-[0.8125rem] leading-5 text-ink">Live today</span>
								<span className="block text-[0.8125rem] leading-5 text-zinc-600">
									<b className="text-[1.0625rem] font-semibold text-ink tabular-nums">{notes.live}</b> AI tools
								</span>
							</p>
						</div>
					)}
				</div>
			</Page>
			<Page className="mt-12 lg:mt-16">{under}</Page>
		</Looping>
	);
}

/** Three things a tracker promises, a card each, under its head. */
export function Promises({ items }: { items: FeatureItem[] }) {
	return (
		<ul className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3">
			{items.map((item) => (
				<li key={item.name} className={`${CARD_LIFT} flex min-w-0 flex-col p-6`}>
					{item.icon ? (
						<span
							aria-hidden="true"
							className="grid size-10 place-items-center rounded-[10px] bg-paper-2 text-ink ring-1 ring-zinc-200"
						>
							<Icon name={item.icon} />
						</span>
					) : null}
					<h2 className="mt-4 font-heading text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.01em] text-ink">
						{item.name}
					</h2>
					<p className="mt-2 flex-1 text-[0.9375rem] leading-[1.6] text-pretty text-zinc-600">{item.text}</p>
					{item.href ? (
						<p className="mt-4">
							<MoreLink href={item.href}>{item.link ?? "Read more"}</MoreLink>
						</p>
					) : null}
				</li>
			))}
		</ul>
	);
}
