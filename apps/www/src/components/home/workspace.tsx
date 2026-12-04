import { PREVIEW } from "@/components/citerank/product/data";
import { BrowserFrame, ExampleTag } from "./ui";

const percent = (share: number) => `${Math.round(share * 1000) / 10}%`;
const signed = (points: number) => `${points >= 0 ? "+" : "−"}${Math.abs(Math.round(points * 1000) / 10)}`;

const TABS = ["Overview", "Prompts", "Citations", "Actions"];

const TILES = [
	{
		label: "Visibility",
		value: percent(PREVIEW.cards.visibility.value),
		change: signed(PREVIEW.cards.visibility.change),
	},
	{ label: "Share of voice", value: percent(PREVIEW.cards.share.value), change: signed(PREVIEW.cards.share.change) },
	{
		label: "Positive tone",
		value: percent(PREVIEW.cards.sentiment.value),
		change: signed(PREVIEW.cards.sentiment.change),
	},
	{ label: "Sites cited", value: String(PREVIEW.citations.uniqueDomains), change: null },
];

const LEADERS = PREVIEW.leaderboard.slice(0, 4);
const TOP_SHARE = Math.max(...LEADERS.map((entry) => entry.share));
const ACTIONS = PREVIEW.opportunities.items.slice(0, 3);

/* The product's main screen as HTML, with the sample brand the rest of the site uses. */
export function Workspace({ className = "" }: { className?: string }) {
	return (
		<div className={className}>
			<BrowserFrame>
				<div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-zinc-200/80 px-4 py-3 sm:px-6">
					<p className="text-[15px] font-semibold text-zinc-950">{PREVIEW.brand}</p>
					<ul className="flex gap-1 text-[13px] font-medium text-zinc-500" aria-hidden="true">
						{TABS.map((tab, index) => (
							<li
								key={tab}
								className={`rounded-md px-2.5 py-1 ${index === 0 ? "bg-zinc-100 text-zinc-950" : "hidden sm:block"}`}
							>
								{tab}
							</li>
						))}
					</ul>
				</div>

				<dl className="grid grid-cols-2 gap-px bg-zinc-200/80 lg:grid-cols-4">
					{TILES.map((tile) => (
						<div key={tile.label} className="bg-white px-4 py-4 sm:px-6">
							<dt className="text-[13px] text-zinc-500">{tile.label}</dt>
							<dd className="mt-1 flex items-baseline gap-2">
								<span className="text-2xl font-semibold tracking-[-0.03em] text-zinc-950 tabular-nums sm:text-3xl">
									{tile.value}
								</span>
								{tile.change ? (
									<span className="text-[13px] font-medium text-emerald-700 tabular-nums">{tile.change}</span>
								) : null}
							</dd>
						</div>
					))}
				</dl>

				<div className="grid gap-px border-t border-zinc-200/80 bg-zinc-200/80 lg:grid-cols-2">
					<div className="bg-white px-4 py-5 sm:px-6">
						<p className="text-[13px] font-medium text-zinc-500">Who AI names most</p>
						<ol className="mt-3 space-y-3">
							{LEADERS.map((entry, index) => (
								<li key={entry.name} className="text-sm">
									<div className="flex items-baseline justify-between gap-3">
										<span className={index === 0 ? "font-semibold text-zinc-950" : "text-zinc-700"}>
											{index + 1}. {entry.name}
										</span>
										<span className="text-zinc-500 tabular-nums">{percent(entry.share)}</span>
									</div>
									<div className="mt-1.5 h-1.5 rounded-full bg-zinc-100">
										<div
											className={`home-grow h-full rounded-full ${index === 0 ? "bg-blue-600" : "bg-zinc-300"}`}
											style={{ width: `${(entry.share / TOP_SHARE) * 100}%` }}
										/>
									</div>
								</li>
							))}
						</ol>
					</div>
					<div className="bg-white px-4 py-5 sm:px-6">
						<p className="text-[13px] font-medium text-zinc-500">What to do next</p>
						<ol className="mt-3 space-y-3">
							{ACTIONS.map((action, index) => (
								<li key={action.title} className="flex gap-3 text-sm/6 text-zinc-700">
									<span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700">
										{index + 1}
									</span>
									<span className="text-pretty">{action.title}</span>
								</li>
							))}
						</ol>
					</div>
				</div>
			</BrowserFrame>
			<div className="mt-3 flex justify-center">
				<ExampleTag>{PREVIEW.brand} is a made-up help desk brand.</ExampleTag>
			</div>
		</div>
	);
}
