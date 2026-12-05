import { useState } from "react";
import { AppPicture, type AppScreen } from "@/components/app-shot";
import { addOnsOnSale, SLOT_DISCOUNT_STEPS, SLOTS_PER_PACK, usd } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { BrowserFrame } from "./ui";

const PACK_FROM_USD = Math.min(...addOnsOnSale("slots").map((addOn) => addOn.monthlyUsd ?? Number.POSITIVE_INFINITY));
const MOST_OFF = Math.max(...SLOT_DISCOUNT_STEPS.map((step) => step.percentOff));

const SAYS: Partial<Record<AppScreen, string>> = {
	overview: "Your score, your next goal and where each rival stands, all from the same answers.",
	prompts: "Every question you track, with how often you are named and cited.",
	citations: "The pages AI tools quote in their answers, and which of them are yours.",
	actions: "A ranked list of what to do next, each action with its own steps.",
	chatting: "Chat reads your data, drafts the fix and waits for your OK before it changes anything.",
	connect: "Connect Claude, ChatGPT, Cursor or another AI app to your data.",
	billing: `Add ${SLOTS_PER_PACK} more questions on one AI tool from ${usd(PACK_FROM_USD)} a month, with up to ${MOST_OFF}% off as you add more.`,
	language: "Each person uses the app in their own language, out of thirteen.",
	appearance: "Light, dark or the system's setting, chosen by each person.",
	settings: "Link Search Console, Analytics and your CMS in a few clicks.",
	team: "Invite your team and give each person a role.",
	menu: "Choose which parts of the menu each role sees.",
	whitelabel: "Put your own logo, colour and name on the reports you send clients.",
	providers: "Run Chat and agents on your own AI keys, on a plan by contract.",
};

interface Screen {
	id: AppScreen;
	label: string;
	/** A shorter name for a phone, where eight names share two rows. */
	short?: string;
}

const AREAS: { id: string; label: string; short?: string; screens: Screen[] }[] = [
	{
		id: "workspace",
		label: "AI visibility workspace",
		short: "Workspace",
		screens: [
			{ id: "overview", label: "Overview" },
			{ id: "prompts", label: "Prompts" },
			{ id: "citations", label: "Citations" },
			{ id: "actions", label: "Actions" },
		],
	},
	{ id: "chat", label: "Chat", screens: [{ id: "chatting", label: "Chat" }] },
	{ id: "mcp", label: "MCP", screens: [{ id: "connect", label: "MCP" }] },
	{
		id: "settings",
		label: "Advanced settings",
		short: "Settings",
		screens: [
			{ id: "billing", label: "Extra tracking", short: "Tracking" },
			{ id: "language", label: "Language" },
			{ id: "appearance", label: "Theme" },
			{ id: "settings", label: "Integrations", short: "Apps" },
			{ id: "team", label: "Team and roles", short: "Team" },
			{ id: "menu", label: "Menu access", short: "Menu" },
			{ id: "whitelabel", label: "White label", short: "Branding" },
			{ id: "providers", label: "AI providers", short: "AI keys" },
		],
	},
];

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

/* Only the screen on show is fetched. */
export function ProductWindow({
	className = "",
	mat = false,
}: {
	className?: string;
	/** Sets the window on a tinted mat, where it is the main picture of a page's head. */
	mat?: boolean;
}) {
	const [area, setArea] = useState(AREAS[0]);
	const [screen, setScreen] = useState<AppScreen>("overview");

	function open(next: (typeof AREAS)[number], id: AppScreen = next.screens[0].id) {
		setArea(next);
		setScreen(id);
		trackEvent("product_screen", { screen: id });
	}

	return (
		<figure className={`min-w-0 ${className}`}>
			{mat ? (
				<div className="rounded-2xl bg-zinc-100 p-2 ring-1 ring-zinc-200/70 sm:rounded-[1.75rem] sm:p-5 lg:p-6">
					<BrowserFrame url="app.citerank.com/dashboard" className="shadow-[0_24px_48px_-28px_rgb(26_25_23/0.3)]!">
						<AppPicture screen={screen} sizes="(min-width: 1152px) 1056px, 92vw" priority={screen === "overview"} />
					</BrowserFrame>
				</div>
			) : (
				<BrowserFrame url="app.citerank.com/dashboard">
					<AppPicture screen={screen} sizes="(min-width: 1100px) 1024px, 94vw" priority={screen === "overview"} />
				</BrowserFrame>
			)}

			<figcaption className="mt-6 flex flex-col items-center gap-3 text-center">
				<div
					role="tablist"
					aria-label="Parts of the product"
					className="grid w-full grid-cols-2 gap-1 rounded-3xl bg-zinc-100 p-1 sm:flex sm:w-auto sm:rounded-full"
				>
					{AREAS.map((entry) => (
						<button
							key={entry.id}
							type="button"
							role="tab"
							aria-selected={entry.id === area.id}
							onClick={() => open(entry)}
							aria-label={entry.label}
							className={`h-10 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors ${FOCUS} ${
								entry.id === area.id ? "bg-zinc-950 text-white" : "text-zinc-700 hover:text-zinc-950"
							}`}
						>
							{entry.short ? (
								<>
									<span className="sm:hidden">{entry.short}</span>
									<span className="hidden sm:inline">{entry.label}</span>
								</>
							) : (
								entry.label
							)}
						</button>
					))}
				</div>

				{area.screens.length > 1 ? (
					<div
						role="tablist"
						aria-label={`Screens in ${area.label}`}
						className="grid min-h-10 w-full grid-cols-4 sm:flex sm:w-auto sm:flex-wrap sm:justify-center sm:gap-x-1"
					>
						{area.screens.map((entry) => (
							<button
								key={entry.id}
								type="button"
								role="tab"
								aria-selected={entry.id === screen}
								aria-label={entry.label}
								onClick={() => open(area, entry.id)}
								className={`h-10 rounded-lg text-[13px] whitespace-nowrap transition-colors sm:px-3 sm:text-sm ${FOCUS} ${
									entry.id === screen
										? "font-medium text-zinc-950 underline underline-offset-8"
										: "text-zinc-600 hover:text-zinc-950"
								}`}
							>
								{entry.short ? (
									<>
										<span className="sm:hidden">{entry.short}</span>
										<span className="hidden sm:inline">{entry.label}</span>
									</>
								) : (
									entry.label
								)}
							</button>
						))}
					</div>
				) : (
					// An area with one screen keeps the row's height, so the line under it does not jump when the area changes.
					<div className="min-h-10" />
				)}

				<p className="min-h-12 max-w-[56ch] text-pretty text-[15px]/6 text-zinc-600">{SAYS[screen]}</p>
			</figcaption>
		</figure>
	);
}
