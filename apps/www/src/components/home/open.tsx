import { cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight, Check, Minus, Plug } from "lucide-react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { toolsOnSale } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { START_BUTTON } from "@/lib/sign-up";
import { usePhase } from "./moving";
import { SectionHeading } from "./ui";

const FROM = "marketing-page-cta";
const SIGN_UP = cloudSignupUrl(FROM);

const TAGS = ["AI visibility", "AEO", "GEO", "MCP server", "Agents"];
const MARKS = toolsOnSale()
	.filter((tool) => tool.icon && tool.id !== "chatgpt-ads")
	.slice(0, 5);

/* What an AI app sees when it is connected: the server's own address, who it acts as, one call and its answer. */
const SESSION = [
	{ id: "server", tone: "text-zinc-950", text: "server  https://app.citerank.com/api/mcp" },
	{ id: "who", tone: "text-blue-700", text: "✓ signed in as you, with your role" },
	{ id: "call", tone: "text-zinc-950", text: '> get_visibility_summary("Brewline Coffee")' },
	{ id: "answer", tone: "text-zinc-600", text: "# visibility 48.9 · #2 of 5 brands" },
];

const ROWS = [
	{ label: "Scoring", other: "Black box", ours: "Formula on every score" },
	{ label: "Answers", other: "A number only", ours: "Every answer kept in full" },
	{ label: "Your data", other: "Stays in the dashboard", ours: "API, MCP and CSV export" },
	{ label: "Team", other: "Paid by the seat", ours: "Unlimited team members" },
];

const BUTTON =
	"inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-[15px] font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
const SHEET = "rounded-2xl bg-white shadow-card ring-1 ring-zinc-200/70";

/* The lines type themselves out one after another, hold, clear and start again, while the block is on the screen. */
function Session() {
	return (
		<div
			className={`${SHEET} overflow-hidden p-3 font-mono text-[clamp(8.5px,2.7vw,12.5px)]/[1.7] sm:p-5`}
			aria-hidden="true"
		>
			{SESSION.map((line) => (
				<p key={line.id} className={`type-line ${line.tone}`}>
					{line.text}
				</p>
			))}
		</div>
	);
}

export function Open() {
	const { ref, phase } = usePhase<HTMLDivElement>();
	return (
		<section className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<div
					ref={ref}
					data-phase={phase}
					className="grid grid-cols-[minmax(0,1fr)] items-center gap-9 rounded-[20px] bg-zinc-100 p-[18px] sm:rounded-[28px] sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 lg:p-12"
				>
					<div className="min-w-0">
						<SectionHeading
							label="Open data · API and MCP"
							title="CiteRank.com is the AI visibility platform that shows its working"
							lede="Every score opens the answers and the formula behind it. Read your data in the app, or pull it into your own tools through the API and the MCP server, on Starter and Growth."
						/>
						<div className="mt-7 flex flex-wrap gap-3">
							<a
								href="/docs/api"
								className={`${BUTTON} bg-white text-zinc-950 ring-1 ring-inset ring-zinc-200 hover:ring-zinc-300`}
							>
								Read the API docs
							</a>
							<a
								href={SIGN_UP}
								onClick={() => trackEvent("signup_click", { from: FROM })}
								className={`${BUTTON} bg-blue-600 text-white hover:bg-blue-700`}
							>
								{START_BUTTON}
								<ArrowRight className="size-4" aria-hidden="true" />
							</a>
						</div>
					</div>

					<div className="grid min-w-0 gap-3">
						<div className={`${SHEET} p-4 sm:p-5`}>
							<p className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[14px] text-zinc-950">
								<Plug className="size-4 shrink-0 text-zinc-600" aria-hidden="true" />
								<span className="text-zinc-600">app.citerank.com /</span>
								<span className="font-semibold">api</span>
								<span className="rounded-full px-2 py-0.5 text-[11.5px] text-zinc-700 ring-1 ring-zinc-200">
									Starter and Growth
								</span>
								<span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11.5px] font-medium text-blue-900">
									API and MCP
								</span>
							</p>
							<ul className="mt-3 flex flex-wrap gap-1.5">
								{TAGS.map((tag) => (
									<li key={tag} className="rounded-full bg-zinc-100 px-2.5 py-1 text-[11.5px] text-zinc-700">
										{tag}
									</li>
								))}
							</ul>
							<p className="mt-3 flex items-center gap-2.5 text-[12.5px] text-zinc-600">
								<span className="flex -space-x-1.5" aria-hidden="true">
									{MARKS.map((tool) => (
										<span
											key={tool.id}
											className="grid size-6 place-items-center rounded-full bg-white ring-1 ring-zinc-200"
										>
											<AppLogo id={appIconId(tool.icon ?? "")} className="size-3.5" />
										</span>
									))}
								</span>
								<span>
									<strong className="font-semibold text-zinc-950">{toolsOnSale().length}</strong> AI tools tracked
								</span>
							</p>
						</div>

						<Session />

						<div className={`${SHEET} overflow-hidden`}>
							<table className="w-full text-left text-[12.5px]/[1.35]">
								<thead>
									<tr className="text-[11.5px] text-zinc-600">
										<th scope="col" className="px-4 pt-3.5 pb-2 font-medium">
											<span className="sr-only">What is compared</span>
										</th>
										<th scope="col" className="px-2 pt-3.5 pb-2 font-medium">
											Many AI trackers
										</th>
										<th scope="col" className="bg-blue-600/[0.05] px-4 pt-3.5 pb-2 font-semibold text-zinc-950">
											CiteRank.com
										</th>
									</tr>
								</thead>
								<tbody>
									{ROWS.map((row) => (
										<tr key={row.label} className="border-t border-zinc-200/80">
											<th scope="row" className="px-4 py-2.5 font-normal text-zinc-600">
												{row.label}
											</th>
											<td className="px-2 py-2.5 text-zinc-600">
												<span className="flex items-center gap-1.5">
													<Minus className="size-3 shrink-0 text-zinc-400" aria-hidden="true" />
													{row.other}
												</span>
											</td>
											<td className="bg-blue-600/[0.05] px-4 py-2.5 font-medium text-zinc-950">
												<span className="flex items-center gap-1.5">
													<span
														aria-hidden="true"
														className="grid size-4 shrink-0 place-items-center rounded-full bg-blue-600 text-white"
													>
														<Check className="size-2.5" strokeWidth={3} />
													</span>
													{row.ours}
												</span>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
