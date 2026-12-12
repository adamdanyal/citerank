import { cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight, Cloud, LineChart, type LucideIcon, MessageCircle, Plug, SlidersHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ENTRY_PLAN, FIRST_MONTH_OFFER, TRIAL, toolsOnSale } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { HEADER_BUTTON, SIGN_UP_BUTTON } from "@/lib/sign-up";

const SIGN_UP_URL = cloudSignupUrl("marketing-nav");
const REST_MS = 300;
const FIRST_MONTH_USD = ((ENTRY_PLAN.monthlyUsd * (100 - FIRST_MONTH_OFFER.percentOff)) / 100).toFixed(2);
const NAMED_TOOLS = 3;

const PARTS: { id: string; icon: LucideIcon; title: string; text: string }[] = [
	{
		id: "workspace",
		icon: LineChart,
		title: "AI visibility workspace",
		text: `Visibility, questions, citations and ranked actions from ChatGPT, Gemini, Google's AI and ${toolsOnSale().length - NAMED_TOOLS} more AI tools.`,
	},
	{
		id: "chat",
		icon: MessageCircle,
		title: "Chat",
		text: "Ask your own data and get answers, reports and drafts.",
	},
	{
		id: "mcp",
		icon: Plug,
		title: "MCP",
		text: "Use your CiteRank.com data in Claude, ChatGPT, Cursor and VS Code.",
	},
	{
		id: "settings",
		icon: SlidersHorizontal,
		title: "Advanced settings",
		text: "Extra tracking by the pack, 13 languages, team roles, menu access and integrations.",
	},
];

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust";
const OFFER = `block rounded-xl p-3.5 ring-1 transition-colors duration-200 ${FOCUS}`;

const went = (place: string) => () => trackEvent("signup_click", { from: `nav-panel-${place}` });

/*
 * The bar's sign-up button, and the panel that opens under it once a pointer
 * has rested on it for a moment, so a pointer only passing by does not cover
 * the page. The keyboard opens it at once. Everything in the panel leads to
 * sign-up, as the button itself does.
 */
export function SignUpButton({
	pad,
	className,
	onOpen,
}: {
	/** The bar's own side padding, so the panel ends where the button does. */
	pad: string;
	className: string;
	onOpen?: () => void;
}) {
	const [open, setOpen] = useState(false);
	const root = useRef<HTMLDivElement>(null);
	const opened = useRef(onOpen);
	opened.current = onOpen;

	useEffect(() => {
		const node = root.current;
		if (!node) return;
		let rest: number | undefined;
		const show = () => {
			opened.current?.();
			setOpen(true);
		};
		const hide = () => {
			window.clearTimeout(rest);
			setOpen(false);
		};
		const enter = () => {
			rest = window.setTimeout(show, REST_MS);
		};
		const focusOut = (event: FocusEvent) => {
			if (!node.contains(event.relatedTarget as Node)) hide();
		};
		node.addEventListener("mouseenter", enter);
		node.addEventListener("mouseleave", hide);
		node.addEventListener("focusin", show);
		node.addEventListener("focusout", focusOut);
		return () => {
			window.clearTimeout(rest);
			node.removeEventListener("mouseenter", enter);
			node.removeEventListener("mouseleave", hide);
			node.removeEventListener("focusin", show);
			node.removeEventListener("focusout", focusOut);
		};
	}, []);

	useEffect(() => {
		if (!open) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);

	return (
		// As tall as the bar, so the pointer reaches the panel under it without leaving the button's own box.
		<div ref={root} className="flex h-14 items-center max-[359px]:hidden">
			<a href={SIGN_UP_URL} onClick={() => trackEvent("signup_click", { from: "nav" })} className={className}>
				{HEADER_BUTTON}
				<ArrowRight className="size-3.5 max-sm:hidden" aria-hidden="true" />
			</a>
			<div
				inert={!open}
				className={`pointer-events-none absolute inset-x-0 top-full z-50 flex justify-end transition-[opacity,transform] duration-200 ease-out max-lg:hidden ${pad} ${open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"}`}
			>
				<div className={`pt-2 ${open ? "pointer-events-auto" : ""}`}>
					<div className="w-[49rem] max-w-[calc(100vw-2rem)] rounded-[18px] bg-white p-6 text-left shadow-[0_18px_55px_rgb(26_25_23/0.22)] ring-1 ring-zinc-200">
						<p className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-1 text-[0.75rem] font-medium text-zinc-800">
							<Cloud className="size-3.5" aria-hidden="true" />
							Run by us, nothing to set up
						</p>
						<p className="mt-3 text-[1.4375rem] leading-[1.3] font-semibold tracking-[-0.025em] text-ink">
							See what AI says about you. Then change it.
						</p>
						<p className="mt-1.5 max-w-[62ch] text-[0.8125rem] leading-[1.6] text-zinc-600">
							We run the tracking, the AI models, the agents and the updates for you. There are no servers or keys to
							look after.
						</p>

						<p className="mt-5 text-[0.8125rem] font-semibold text-ink">What is inside CiteRank.com</p>
						<ul className="mt-2.5 grid grid-cols-2 gap-2.5">
							{PARTS.map(({ id, icon: Icon, title, text }) => (
								<li key={id} className="min-w-0">
									<a
										href={SIGN_UP_URL}
										onClick={went(id)}
										className={`flex h-full gap-3 rounded-xl bg-zinc-50 p-3.5 ring-1 ring-zinc-200 transition-colors duration-200 hover:bg-white hover:ring-zinc-300 ${FOCUS}`}
									>
										<Icon className="mt-0.5 size-4 shrink-0 text-blue-700" aria-hidden="true" />
										<span className="min-w-0">
											<span className="block text-[0.875rem] leading-snug font-semibold text-ink">{title}</span>
											<span className="mt-1 block text-[0.8125rem] leading-[1.5] text-zinc-600">{text}</span>
										</span>
									</a>
								</li>
							))}
						</ul>

						<div className="mt-5 border-t border-zinc-200 pt-4">
							<p className="text-[0.875rem] font-semibold text-ink">Measure first. Then improve.</p>
							<div className="mt-2.5 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-stretch gap-2.5">
								<a
									href={SIGN_UP_URL}
									onClick={went("trial")}
									className={`${OFFER} bg-zinc-50 ring-zinc-200 hover:bg-white hover:ring-zinc-300`}
								>
									<span className="block text-[0.875rem] leading-snug font-semibold text-ink">
										{TRIAL.days}-day free trial
									</span>
									<span className="mt-1 block text-[0.75rem] leading-[1.5] text-zinc-600">
										Card required, cancel any time
									</span>
								</a>
								<a
									href={SIGN_UP_URL}
									onClick={went("offer")}
									className={`${OFFER} relative bg-blue-50 ring-blue-600/40 hover:ring-blue-600/70`}
								>
									<span className="absolute -top-2.5 right-3 rounded-full bg-rust px-2 py-0.5 text-[0.6875rem] font-semibold text-paper">
										Limited offer
									</span>
									<span className="block text-[0.875rem] leading-snug font-semibold text-ink">
										{FIRST_MONTH_OFFER.percentOff}% off your first month
									</span>
									<span className="mt-0.5 block text-[0.8125rem] leading-snug font-semibold text-blue-800">
										From ${FIRST_MONTH_USD} for the first month
									</span>
									<span className="mt-1 block text-[0.75rem] leading-[1.5] text-zinc-700">
										Monthly plans, code {FIRST_MONTH_OFFER.code}
									</span>
								</a>
								<a
									href={SIGN_UP_URL}
									onClick={went("button")}
									className={`inline-flex items-center justify-center gap-1.5 self-center rounded-[10px] bg-rust px-4 py-3.5 text-[0.875rem] font-medium whitespace-nowrap text-paper transition-colors duration-200 hover:bg-blue-700 ${FOCUS}`}
								>
									{SIGN_UP_BUTTON}
									<ArrowRight className="size-3.5" aria-hidden="true" />
								</a>
							</div>
							<p className="mt-2.5 text-[0.75rem] text-zinc-600">
								Sign up first. You choose the trial or the offer right after.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
