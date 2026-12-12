import { useEffect, useRef, useState } from "react";
import { AppPicture, type AppScreen } from "@/components/app-shot";
import { trackEvent } from "@/lib/posthog";
import { BrowserFrame } from "./ui";

/*
 * The four parts of the product in the order a customer meets them: what AI
 * says, what to fix, the agents that do it, the page they write. The page goes
 * into them in the same order further down.
 */
const TABS: { id: string; label: string; short: string; screen: AppScreen }[] = [
	{ id: "visibility", label: "AI visibility", short: "Visibility", screen: "overview" },
	{ id: "audit", label: "Site audit", short: "Audit", screen: "audit" },
	{ id: "chat", label: "Chat and agents", short: "Chat", screen: "chatting" },
	{ id: "content", label: "Content", short: "Content", screen: "editor" },
];

const TURN_MS = 6000;
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600";

/*
 * The product under the headline: four tabs in one ruled strip, and the app's
 * own screen for the tab on show. The tabs take turns by themselves while the
 * strip is on screen, until the visitor picks one. Only the screen on show is
 * fetched.
 */
export function Showcase({ className = "" }: { className?: string }) {
	const [at, setAt] = useState(0);
	const [turning, setTurning] = useState(true);
	const root = useRef<HTMLDivElement>(null);
	const tab = TABS[at] ?? TABS[0];

	useEffect(() => {
		if (!turning || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let onScreen = false;
		const watch = new IntersectionObserver(([entry]) => {
			onScreen = entry?.isIntersecting ?? false;
		});
		if (root.current) watch.observe(root.current);
		const timer = window.setInterval(() => {
			if (onScreen && !document.hidden) setAt((current) => (current + 1) % TABS.length);
		}, TURN_MS);
		return () => {
			watch.disconnect();
			window.clearInterval(timer);
		};
	}, [turning]);

	function open(index: number) {
		setTurning(false);
		setAt(index);
		trackEvent("product_screen", { screen: TABS[index]?.screen });
	}

	return (
		<div ref={root} className={className}>
			<div role="tablist" aria-label="Parts of the product" className="grid grid-cols-4 border-y border-zinc-200">
				{TABS.map((entry, index) => {
					const on = index === at;
					return (
						<button
							key={entry.id}
							type="button"
							role="tab"
							id={`showcase-tab-${entry.id}`}
							aria-selected={on}
							aria-controls="showcase-panel"
							aria-label={entry.label}
							onClick={() => open(index)}
							className={`relative h-14 border-l border-dashed border-zinc-200 px-1 text-[13px] transition-colors first:border-l-0 sm:text-sm ${FOCUS} ${
								on ? "font-medium text-zinc-950" : "text-zinc-600 hover:text-zinc-950"
							}`}
						>
							<span className="sm:hidden">{entry.short}</span>
							<span className="max-sm:hidden">{entry.label}</span>
							<span
								aria-hidden="true"
								className={`absolute inset-x-0 -bottom-px h-0.5 bg-zinc-950 transition-opacity duration-200 ${on ? "opacity-100" : "opacity-0"}`}
							/>
						</button>
					);
				})}
			</div>
			<div
				role="tabpanel"
				id="showcase-panel"
				aria-labelledby={`showcase-tab-${tab.id}`}
				className="border-x border-b border-dashed border-zinc-200 bg-zinc-50/70 p-2 sm:p-6 lg:p-8"
			>
				<BrowserFrame url="app.citerank.com/dashboard" className="shadow-[0_24px_48px_-28px_rgb(26_25_23/0.3)]!">
					<AppPicture
						screen={tab.screen}
						sizes="(min-width: 1152px) 1040px, 92vw"
						priority={tab.screen === "overview"}
					/>
				</BrowserFrame>
			</div>
		</div>
	);
}
