import { cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FIRST_MONTH_OFFER, TOP_PLAN, usd, usdPerThousandAnswers } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { REPORT_PATH } from "@/lib/report";
import { TRIAL_BUTTON } from "@/lib/sign-up";

const FROM = "marketing-page-cta";
const SIGN_UP = cloudSignupUrl(FROM);
const COST = usd(Number(usdPerThousandAnswers(TOP_PLAN).toFixed(2)));

const MESSAGES = [
	{
		id: "offer",
		text: `${FIRST_MONTH_OFFER.percentOff}% off your first month with code ${FIRST_MONTH_OFFER.code}.`,
		action: "Start now",
		href: SIGN_UP,
	},
	{
		id: "report",
		text: "Is AI naming your brand? Get a free report in minutes.",
		action: "Get the free report",
		href: REPORT_PATH,
	},
	{
		id: "why",
		text: "Why CiteRank.com: numbers you can check, then actions.",
		action: "See why",
		href: "/why-citerank",
	},
	{
		id: "answers",
		text: "Open the real AI answer behind every number.",
		action: "How answers are collected",
		href: "/ai-visibility-methodology",
	},
	{
		id: "cost",
		text: `${COST} for every 1,000 AI answers on ${TOP_PLAN.name}.`,
		action: "Work out your cost",
		href: "/ai-visibility-cost-calculator",
	},
	{ id: "workspace", text: "Workspace, Chat and MCP in one place.", action: "Start now", href: SIGN_UP },
	{ id: "tools", text: "Track ChatGPT, Gemini and Google’s AI every day.", action: TRIAL_BUTTON, href: SIGN_UP },
];

const TURN_MS = 4000;
const HIDE_MS = 300;
const QUIET_START_MS = 20_000;
const FIRST_MOVES = ["pointermove", "pointerdown", "keydown", "scroll", "touchstart"] as const;

/*
 * One line above the bar that changes every few seconds: it lifts and fades,
 * and the next one settles in its place. The whole bar is the line's link.
 * The bar keeps its height whatever the line, the first line is in the page as
 * sent, and nothing moves until the visitor does or a few seconds have passed.
 * A pointer or the keyboard on the bar holds the line that is showing.
 */
export function Announcement() {
	const [turn, setTurn] = useState(0);
	const [hiding, setHiding] = useState(false);
	const [moving, setMoving] = useState(false);
	const held = useRef(false);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let timer: number | undefined;
		let swap: number | undefined;
		const step = () => {
			if (held.current || document.hidden) return;
			setHiding(true);
			swap = window.setTimeout(() => {
				setTurn((current) => current + 1);
				setHiding(false);
			}, HIDE_MS);
		};
		const start = () => {
			if (timer !== undefined) return;
			setMoving(true);
			timer = window.setInterval(step, TURN_MS);
			window.clearTimeout(wait);
			for (const move of FIRST_MOVES) window.removeEventListener(move, start);
		};
		const wait = window.setTimeout(start, QUIET_START_MS);
		for (const move of FIRST_MOVES) window.addEventListener(move, start, { passive: true });
		return () => {
			window.clearTimeout(wait);
			window.clearTimeout(swap);
			window.clearInterval(timer);
			for (const move of FIRST_MOVES) window.removeEventListener(move, start);
		};
	}, []);

	const message = MESSAGES[turn % MESSAGES.length];
	const hold = (value: boolean) => () => {
		held.current = value;
	};
	const ring = `absolute rounded-full border border-blue-600/70 ${moving ? "bar-pulse" : "opacity-0"}`;

	return (
		<aside aria-label="Announcements" data-cta="announcement" className="border-b border-blue-600/15 bg-blue-50">
			<a
				href={message.href}
				onClick={() => trackEvent("announcement_click", { message: message.id })}
				onPointerEnter={hold(true)}
				onPointerLeave={hold(false)}
				onFocus={hold(true)}
				onBlur={hold(false)}
				className="group block transition-colors duration-200 hover:bg-blue-100/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600"
			>
				<span className="mx-auto flex min-h-[3.75rem] max-w-6xl items-center justify-center gap-2.5 px-4 py-2.5 text-[12px]/5 font-medium text-zinc-900 sm:text-[13px]/5 md:min-h-[2.5625rem] md:px-6">
					<span aria-hidden="true" className="relative grid size-4 shrink-0 place-items-center">
						<span className={`size-2.5 ${ring}`} />
						<span className={`size-4 [animation-delay:500ms] ${ring}`} />
						<span className="size-[5px] rounded-full bg-blue-600" />
					</span>
					<span
						className={`text-center text-balance transition-[opacity,transform] duration-300 motion-reduce:transition-none ${hiding ? "-translate-y-1.5 opacity-0" : ""}`}
					>
						{message.text}{" "}
						<span className="font-semibold whitespace-nowrap text-blue-700 group-hover:text-blue-800">
							{message.action}
							{/* Inside the line, so a narrow screen spends no column on it and the line keeps to two rows. */}
							<ArrowRight
								className="ml-1 inline size-3.5 align-[-0.15em] transition-transform duration-200 group-hover:translate-x-1"
								aria-hidden="true"
							/>
						</span>
					</span>
				</span>
			</a>
		</aside>
	);
}
