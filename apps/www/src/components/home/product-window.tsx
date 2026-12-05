import { useState } from "react";
import { AppPicture, type AppScreen, SAMPLE_BRAND_NOTE } from "@/components/app-shot";
import { trackEvent } from "@/lib/posthog";
import { BrowserFrame, ExampleTag } from "./ui";

const SAYS: Partial<Record<AppScreen, string>> = {
	overview: "Your score, your next goal and where each rival stands, all from the same answers.",
	prompts: "Every question you track, with how often you are named and cited.",
	citations: "The pages AI tools quote in their answers, and which of them are yours.",
	actions: "A ranked list of what to do next, each action with its own steps.",
	chat: "Ask in plain words and get an answer drawn from your own data.",
	mcp: "Connect Claude, ChatGPT or another AI app to your data.",
	settings: "Link Search Console, Analytics and your CMS in a few clicks.",
};

const AREAS: { id: string; label: string; short?: string; screens: { id: AppScreen; label: string }[] }[] = [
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
	{ id: "chat", label: "Chat", screens: [{ id: "chat", label: "Chat" }] },
	{ id: "mcp", label: "MCP", screens: [{ id: "mcp", label: "MCP" }] },
	{
		id: "settings",
		label: "Advanced settings",
		short: "Settings",
		screens: [{ id: "settings", label: "Advanced settings" }],
	},
];

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

/* Only the screen on show is fetched. */
export function ProductWindow({ className = "" }: { className?: string }) {
	const [area, setArea] = useState(AREAS[0]);
	const [screen, setScreen] = useState<AppScreen>("overview");

	function open(next: (typeof AREAS)[number], id: AppScreen = next.screens[0].id) {
		setArea(next);
		setScreen(id);
		trackEvent("product_screen", { screen: id });
	}

	return (
		<figure className={`min-w-0 ${className}`}>
			<BrowserFrame url="app.citerank.com/dashboard">
				<AppPicture screen={screen} sizes="(min-width: 1100px) 1024px, 94vw" priority={screen === "overview"} />
			</BrowserFrame>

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
						className="grid w-full grid-cols-4 sm:flex sm:w-auto sm:gap-1"
					>
						{area.screens.map((entry) => (
							<button
								key={entry.id}
								type="button"
								role="tab"
								aria-selected={entry.id === screen}
								onClick={() => open(area, entry.id)}
								className={`h-10 rounded-lg text-[13px] whitespace-nowrap transition-colors sm:px-3 sm:text-sm ${FOCUS} ${
									entry.id === screen
										? "font-medium text-zinc-950 underline underline-offset-8"
										: "text-zinc-600 hover:text-zinc-950"
								}`}
							>
								{entry.label}
							</button>
						))}
					</div>
				) : null}

				<p className="max-w-[56ch] text-pretty text-[15px]/6 text-zinc-600">{SAYS[screen]}</p>
				<ExampleTag className="justify-center">{SAMPLE_BRAND_NOTE}</ExampleTag>
			</figcaption>
		</figure>
	);
}
