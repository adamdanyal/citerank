import { useLocation } from "@tanstack/react-router";
import { cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight, LineChart, type LucideIcon, MessageCircle, Plug, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ENTRY_PLAN, FIRST_MONTH_OFFER, TRIAL, toolsOnSale } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { REPORT_PATH } from "@/lib/report";
import { SIGN_UP_BUTTON } from "@/lib/sign-up";

const SIGN_UP_URL = cloudSignupUrl("marketing-page-cta");
const FIRST_MONTH_USD = ((ENTRY_PLAN.monthlyUsd * (100 - FIRST_MONTH_OFFER.percentOff)) / 100).toFixed(2);

const KEY = "citerank.signup-card";
const DAY_MS = 86_400_000;
/* How long the card stays away after it was seen, closed, or used. */
const AWAY_DAYS = { seen: 7, closed: 14, used: 30 } as const;
const READ_MS = 30_000;
const EXIT_AFTER_MS = 8_000;
const COUNTS_AFTER_MS = 3_000;
const RETRY_MS = 3_000;

/* Pages where a visitor is already deciding, or is reading the small print. */
const QUIET_PATHS = /^\/(pricing|legal|support|status)(\/|$)/;

type Stamp = Partial<Record<keyof typeof AWAY_DAYS, number>>;

function load(): Stamp {
	try {
		return JSON.parse(window.localStorage.getItem(KEY) ?? "{}") as Stamp;
	} catch {
		return {};
	}
}

function mark(what: keyof typeof AWAY_DAYS) {
	try {
		window.localStorage.setItem(KEY, JSON.stringify({ ...load(), [what]: Date.now() }));
		window.sessionStorage.setItem(KEY, "1");
	} catch {
		// Private mode refuses storage: the card may then come back on a later page.
	}
}

function away(): boolean {
	const stamp = load();
	const now = Date.now();
	const kept = (Object.keys(AWAY_DAYS) as (keyof typeof AWAY_DAYS)[]).some((what) => {
		const at = stamp[what];
		return at !== undefined && now - at < AWAY_DAYS[what] * DAY_MS;
	});
	if (kept) return true;
	try {
		return window.sessionStorage.getItem(KEY) !== null;
	} catch {
		return false;
	}
}

const cookieQuestionOpen = () => document.querySelector('[aria-label="Cookie consent"]') !== null;

const PARTS: { id: string; icon: LucideIcon; title: string; text: string }[] = [
	{
		id: "workspace",
		icon: LineChart,
		title: "AI visibility workspace",
		text: `ChatGPT, Gemini, Google's AI and ${toolsOnSale().length - 3} more`,
	},
	{ id: "chat", icon: MessageCircle, title: "Chat", text: "Ask your data, get answers and reports" },
	{ id: "mcp", icon: Plug, title: "MCP", text: "Your data in Claude, ChatGPT and Cursor" },
	{ id: "settings", icon: SlidersHorizontal, title: "Advanced settings", text: "Extra tracking, 13 languages, roles" },
];

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust";

/*
 * A small card that offers the trial once a visitor has really read a page:
 * half a minute on it and half way down, or the pointer leaving through the
 * top. It waits while the cookie question is open, and stays away for days
 * after it was seen, closed or used.
 */
export function SignUpNudge() {
	const pathname = useLocation({ select: (location) => location.pathname });
	const [open, setOpen] = useState(false);
	const shown = useRef(false);

	useEffect(() => {
		if (QUIET_PATHS.test(pathname) || away()) return;
		const startedAt = Date.now();
		let retry: number | undefined;
		let counts: number | undefined;

		const show = () => {
			if (shown.current || document.visibilityState === "hidden") return;
			if (cookieQuestionOpen()) {
				window.clearTimeout(retry);
				retry = window.setTimeout(show, RETRY_MS);
				return;
			}
			shown.current = true;
			setOpen(true);
			counts = window.setTimeout(() => mark("seen"), COUNTS_AFTER_MS);
		};
		const read = () => {
			const halfWay = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight / 2;
			if (halfWay && Date.now() - startedAt >= READ_MS) show();
		};
		const leaving = (event: MouseEvent) => {
			if (event.clientY <= 0 && event.relatedTarget === null && Date.now() - startedAt >= EXIT_AFTER_MS) show();
		};
		const timer = window.setTimeout(read, READ_MS);
		window.addEventListener("scroll", read, { passive: true });
		document.addEventListener("mouseout", leaving);
		return () => {
			window.clearTimeout(timer);
			window.clearTimeout(retry);
			window.clearTimeout(counts);
			window.removeEventListener("scroll", read);
			document.removeEventListener("mouseout", leaving);
		};
	}, [pathname]);

	if (!open) return null;

	const close = () => {
		mark("closed");
		setOpen(false);
	};
	const used = (place: string) => () => {
		mark("used");
		trackEvent("signup_click", { from: `nudge-${place}` });
	};

	return (
		<div
			role="dialog"
			data-cta="nudge"
			aria-label="Start your CiteRank.com free trial"
			className="cr-rise fixed inset-x-4 bottom-24 z-40 rounded-[18px] bg-white p-5 text-left shadow-[0_18px_55px_rgb(26_25_23/0.28)] ring-1 ring-zinc-200 sm:inset-x-auto sm:right-6 sm:w-[24.75rem]"
		>
			<button
				type="button"
				onClick={close}
				aria-label="Close"
				className={`absolute top-3 right-3 grid size-7 place-items-center rounded-lg text-zinc-500 transition-colors duration-200 hover:bg-zinc-100 hover:text-ink ${FOCUS}`}
			>
				<X className="size-4" aria-hidden="true" />
			</button>
			<p className="flex items-center gap-2 text-[0.75rem] font-semibold text-blue-800">
				<span aria-hidden="true" className="size-1.5 rounded-full bg-blue-600" />
				{TRIAL.days}-day free trial
			</p>
			<p className="mt-2 mr-8 text-[1.25rem] leading-[1.3] font-semibold tracking-[-0.02em] text-ink">
				See what AI says about you. Then change it.
			</p>
			<ul className="mt-4 grid grid-cols-2 gap-2 max-sm:hidden">
				{PARTS.map(({ id, icon: Icon, title, text }) => (
					<li key={id} className="rounded-xl bg-zinc-50 p-3 ring-1 ring-zinc-200">
						<Icon className="size-[1.125rem] text-blue-700" aria-hidden="true" />
						<span className="mt-2 block text-[0.8125rem] leading-snug font-semibold text-ink">{title}</span>
						<span className="mt-0.5 block text-[0.71875rem] leading-[1.45] text-zinc-600">{text}</span>
					</li>
				))}
			</ul>
			<p className="mt-3 flex items-center gap-3 rounded-xl bg-blue-50 p-3 ring-1 ring-blue-600/30">
				<span className="shrink-0 rounded-full bg-rust px-2 py-0.5 text-[0.6875rem] font-semibold text-paper">
					Limited offer
				</span>
				<span className="min-w-0">
					<span className="block text-[0.8125rem] leading-snug font-semibold text-ink">
						{FIRST_MONTH_OFFER.percentOff}% off your first month
					</span>
					<span className="block text-[0.71875rem] leading-[1.45] text-zinc-700">
						From ${FIRST_MONTH_USD}, monthly plans, code {FIRST_MONTH_OFFER.code}
					</span>
				</span>
			</p>
			<a
				href={SIGN_UP_URL}
				onClick={used("signup")}
				className={`mt-3 flex h-[2.625rem] items-center justify-center gap-1.5 rounded-[10px] bg-rust text-[0.875rem] font-medium text-paper transition-colors duration-200 hover:bg-blue-700 ${FOCUS}`}
			>
				{SIGN_UP_BUTTON}
				<ArrowRight className="size-3.5" aria-hidden="true" />
			</a>
			<p className="mt-2 text-center text-[0.71875rem] text-zinc-600">
				Free trial or the offer: you choose after sign-up.
			</p>
			{pathname === REPORT_PATH ? null : (
				<a
					href={REPORT_PATH}
					onClick={used("report")}
					className={`mt-2 block rounded-sm text-center text-[0.75rem] font-medium text-ink underline decoration-dotted underline-offset-4 hover:text-blue-800 ${FOCUS}`}
				>
					Not ready? Get a free AI visibility report
				</a>
			)}
		</div>
	);
}
