import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { BOX, BOX_META, BOX_PAD, BOX_TITLE, CAPS, Sample, UP } from "./figures";
import { Live, nth } from "./parts";
import { BRAND } from "./sample";

const CELL = "border-t border-zinc-200 py-2.5 text-[0.8125rem] leading-5";

const REFERRALS = [
	{ icon: "chatgpt", name: "ChatGPT", visits: 1192, change: "+18%", engaged: "74%" },
	{ icon: "gemini", name: "Gemini", visits: 466, change: "+52%", engaged: "69%" },
	{ icon: "perplexity", name: "Perplexity", visits: 405, change: "+33%", engaged: "71%" },
	{ icon: "copilot", name: "Microsoft Copilot", visits: 258, change: "+128%", engaged: "66%" },
	{ icon: "claude", name: "Claude", visits: 171, change: "+67%", engaged: "61%" },
];

const ENGAGED = [
	{ name: "AI visits", share: 71 },
	{ name: "Google organic", share: 52 },
	{ name: "Paid search", share: 38 },
];

/** AI visits by assistant, with the share of each kind of visit that stayed and did something. */
function Referrals() {
	return (
		<Sample
			says={`A sample of AI visits to ${BRAND} by assistant, led by ChatGPT with 1,192, and engaged visits at 71% against 52% from Google.`}
			inner="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
		>
			<Live className={`${BOX} ${BOX_PAD}`}>
				<p className={BOX_TITLE}>Visits by AI assistant</p>
				<p className={`${CAPS} mt-3 grid grid-cols-[minmax(0,1fr)_3.5rem_3.5rem_3.5rem] gap-3`}>
					<span>Assistant</span>
					<span className="text-right">Visits</span>
					<span className="text-right">Change</span>
					<span className="text-right">Engaged</span>
				</p>
				<ul>
					{REFERRALS.map((row, index) => (
						<li
							key={row.name}
							className={`${CELL} grid grid-cols-[minmax(0,1fr)_3.5rem_3.5rem_3.5rem] gap-3 rounded-sm ${index === 0 ? "fx-new" : ""}`}
						>
							<span className="flex min-w-0 items-center gap-2 font-semibold text-ink">
								<AppLogo id={appIconId(row.icon)} className="size-4 shrink-0" />
								<span className="truncate">{row.name}</span>
							</span>
							<span className="text-right text-zinc-700 tabular-nums">{row.visits.toLocaleString("en-US")}</span>
							<span className={`text-right tabular-nums ${UP}`}>{row.change}</span>
							<span className="text-right text-zinc-700 tabular-nums">{row.engaged}</span>
						</li>
					))}
				</ul>
			</Live>
			<div className={`${BOX} ${BOX_PAD}`}>
				<p className={BOX_TITLE}>Engaged visits</p>
				<p className={`${BOX_META} mt-0.5`}>Share of visits that stayed and did something</p>
				<ul className="mt-4 space-y-3">
					{ENGAGED.map((row, index) => (
						<li
							key={row.name}
							className="grid grid-cols-[7rem_minmax(0,1fr)_2.5rem] items-center gap-3 text-[0.8125rem] leading-5"
						>
							<span className="text-zinc-700">{row.name}</span>
							<span className="h-2 overflow-hidden rounded-full bg-paper-2">
								<span
									style={{ ...nth(index), width: `${row.share}%` }}
									className={`fx-grow block h-full rounded-full ${index === 0 ? "bg-rust" : "bg-zinc-400"}`}
								/>
							</span>
							<span className="text-right font-semibold text-ink tabular-nums">{row.share}%</span>
						</li>
					))}
				</ul>
			</div>
		</Sample>
	);
}

const STATUS_ROWS = [
	{ page: "/blog/help-desk-for-startups", cited: "Cited in 31 answers", visits: 0, next: "Add questions" },
	{ page: "/compare/queueloft", cited: "Cited in 18 answers", visits: 0, next: "Add questions" },
	{ page: "/integrations/old-slack", cited: "Cited in 9 answers", visits: 0, next: "Fix the link" },
	{ page: "/templates/support-macros", cited: "Cited in 6 answers", visits: 0, next: "Add questions" },
];

/** Pages AI cites that send no visits, each with a next step. */
function PageStatus() {
	return (
		<Sample says="A sample of four pages AI cites that get no AI visits, each with a next step.">
			<Live className={`${BOX} ${BOX_PAD}`}>
				<p className="flex flex-wrap gap-1 rounded-lg bg-paper-2 p-1 text-[0.75rem] leading-5">
					{["With AI visits", "Cited, no visits", "Neither"].map((tab, index) => (
						<span
							key={tab}
							className={`rounded-md px-2.5 py-1 ${index === 1 ? "bg-white font-medium text-ink ring-1 ring-zinc-200" : "text-zinc-600"}`}
						>
							{tab}
						</span>
					))}
				</p>
				<ul className="mt-2">
					{STATUS_ROWS.map((row, index) => (
						<li key={row.page} className={`${CELL} flex items-center justify-between gap-3`}>
							<span className="min-w-0">
								<span className="block truncate font-semibold text-ink">{row.page}</span>
								<span className={BOX_META}>
									{row.cited} · {row.visits} AI visits
								</span>
							</span>
							<span
								className={`shrink-0 rounded-md bg-white px-2.5 py-1 text-[0.75rem] font-medium text-ink ring-1 ring-zinc-300 ${index === 0 ? "fx-act" : ""}`}
							>
								{row.next}
							</span>
						</li>
					))}
				</ul>
			</Live>
		</Sample>
	);
}

const BOTS = [
	{ name: "GPTBot", hits: 4812 },
	{ name: "ClaudeBot", hits: 2140 },
	{ name: "OAI-SearchBot", hits: 1940 },
	{ name: "PerplexityBot", hits: 1208 },
	{ name: "Google-Extended", hits: 264 },
];

/** Verified AI bots that fetched the site's pages, by how often. */
function Bots() {
	return (
		<Sample says="A sample of five AI bots that read the site, led by GPTBot with 4,812 requests.">
			<div className={`${BOX} ${BOX_PAD}`}>
				<p className="flex items-center justify-between gap-3">
					<span className={BOX_TITLE}>AI bots, by bot</span>
					<span className={BOX_META}>From your server logs</span>
				</p>
				<ul className="mt-4 space-y-3">
					{BOTS.map((bot, index) => (
						<li
							key={bot.name}
							className="grid grid-cols-[8rem_minmax(0,1fr)_4rem] items-center gap-3 text-[0.8125rem] leading-5"
						>
							<span className="text-zinc-700">{bot.name}</span>
							<span className="h-2 overflow-hidden rounded-full bg-paper-2">
								<span
									style={{ ...nth(index), width: `${(bot.hits / 5000) * 100}%` }}
									className="fx-grow block h-full rounded-full bg-ink"
								/>
							</span>
							<span className="text-right text-zinc-600 tabular-nums">{bot.hits.toLocaleString("en-US")}</span>
						</li>
					))}
				</ul>
			</div>
		</Sample>
	);
}

const VISITS = [
	{ when: "2 min ago", icon: "chatgpt", tool: "ChatGPT", page: "/pricing" },
	{ when: "6 min ago", icon: "perplexity", tool: "Perplexity", page: "/compare/queueloft" },
	{ when: "11 min ago", icon: "gemini", tool: "Gemini", page: "/blog/help-desk-for-startups" },
	{ when: "14 min ago", icon: "copilot", tool: "Microsoft Copilot", page: "/features/shared-inbox" },
];

/** The latest AI visits as they arrive, newest on top. */
function LiveVisits() {
	return (
		<Sample says="A sample of the four latest AI visits, each with its time, assistant and landing page.">
			<Live className={`${BOX} ${BOX_PAD}`}>
				<p className="flex items-center justify-between gap-3">
					<span className={BOX_TITLE}>Recent AI visits</span>
					<span className={`${BOX_META} flex items-center gap-2`}>
						<span className="fx-ping size-[7px] rounded-full bg-good" />
						Live
					</span>
				</p>
				<ul className="mt-2">
					{VISITS.map((visit, index) => (
						<li
							key={visit.when}
							className={`${CELL} grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 rounded-sm sm:grid-cols-[4.5rem_9rem_minmax(0,1fr)] ${index === 0 ? "fx-new" : ""}`}
						>
							<span className="text-zinc-600">{visit.when}</span>
							<span className="flex min-w-0 items-center gap-2 text-ink">
								<AppLogo id={appIconId(visit.icon)} className="size-4 shrink-0" />
								<span className="truncate">{visit.tool}</span>
							</span>
							<span className="hidden truncate text-zinc-700 sm:block">{visit.page}</span>
						</li>
					))}
				</ul>
			</Live>
		</Sample>
	);
}

export const TRAFFIC_FIGURES = {
	referrals: Referrals,
	"page-status": PageStatus,
	bots: Bots,
	"live-visits": LiveVisits,
};
