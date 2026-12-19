import { ArrowRight } from "lucide-react";
import { APP_SCREENS, type AppScreen } from "@/components/app-shot";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

/* The app's main area for one screen, without its side menu, as it stands on its panel. */
function Shot({ screen }: { screen: AppScreen }) {
	return (
		<img
			src={`/product/${screen}-hero-900.webp`}
			srcSet={`/product/${screen}-hero-900.webp 900w, /product/${screen}-hero-1800.webp 1800w`}
			sizes="(min-width: 1024px) 600px, 88vw"
			width={900}
			height={675}
			alt={APP_SCREENS[screen]}
			loading="lazy"
			decoding="async"
			className="block h-auto w-full"
		/>
	);
}

const POINTS = [
	{
		title: "Written from your own data",
		body: "The Content Agent drafts new pages and changes to old ones, each tied to a question where AI leaves you out.",
	},
	{
		title: "Approved by you",
		body: "You accept each change. By default nothing goes out until you say so.",
	},
	{
		title: "Sent to your site",
		body: "One button sends the page to WordPress, Webflow, Framer or Wix.",
	},
];

/*
 * The work the product does, after it has shown what is wrong: pages written
 * and updated by an AI agent, approved by the customer, sent to their site.
 */
export function AgentsWrite() {
	return (
		<section className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-x-14 gap-y-10 px-4 py-16 md:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-24">
				<div>
					<h2 className="text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-zinc-950 md:text-[2.75rem]">
						Your pages get written <span className="text-blue-600">and updated for you</span>
					</h2>
					<p className="mt-4 max-w-[50ch] text-pretty text-base/7 text-zinc-600 md:text-lg/8">
						Our AI agents write and update pages for your site, from what AI answers say about you.
					</p>
					<dl className="mt-7 divide-y divide-zinc-200 border-y border-zinc-200">
						{POINTS.map((point) => (
							<div key={point.title} className="py-4">
								<dt className="text-[15px] font-semibold text-zinc-950">{point.title}</dt>
								<dd className="mt-1 max-w-[52ch] text-[15px]/6 text-pretty text-zinc-600">{point.body}</dd>
							</div>
						))}
					</dl>
					<a
						href="/features/agentic-content-editor"
						className={`mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-[15px] font-medium leading-none text-white shadow-[0_1px_2px_rgb(26_25_23/0.2)] transition-colors hover:bg-blue-700 ${FOCUS}`}
					>
						See the content editor
						<ArrowRight className="size-4" aria-hidden="true" />
					</a>
				</div>
				<div className="overflow-hidden rounded-3xl bg-blue-600 bg-gradient-to-br from-blue-500 to-blue-700 pt-8 pl-8 sm:pt-12 sm:pl-12">
					<div className="overflow-hidden rounded-tl-xl shadow-[0_24px_60px_-20px_rgb(26_25_23/0.5)]">
						<Shot screen="editor" />
					</div>
				</div>
			</div>
		</section>
	);
}

const ASKS = [
	"Which questions did we lose this week?",
	"Draft a page for the question we are missing.",
	"What changed since my last report?",
];

const WORKS_WITH: { label: string; icon?: string }[] = [
	{ label: "Claude", icon: "claude" },
	{ label: "ChatGPT", icon: "chatgpt" },
	{ label: "Cursor" },
	{ label: "VS Code" },
];

/* The product inside the AI apps a customer already has open: what to ask it there, and where it works. */
export function Connect() {
	return (
		<section className="border-t border-zinc-200/80 bg-zinc-50/70">
			<div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-x-14 gap-y-10 px-4 py-16 md:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-24">
				<div>
					<h2 className="text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-zinc-950 md:text-[2.75rem]">
						Use CiteRank.com <span className="text-blue-600">inside your AI tools</span>
					</h2>
					<p className="mt-4 max-w-[50ch] text-pretty text-base/7 text-zinc-600 md:text-lg/8">
						Connect once, then ask about your own AI visibility data in plain words.
					</p>
					<ul className="mt-7 divide-y divide-zinc-200 border-y border-zinc-200">
						{ASKS.map((ask) => (
							<li key={ask} className="flex gap-3 py-3.5 text-[15px]/6 text-zinc-800">
								<span className="shrink-0 text-[13px]/6 font-semibold text-blue-700">Ask</span>
								<span className="min-w-0 text-pretty">“{ask}”</span>
							</li>
						))}
					</ul>
					<p className="mt-5 flex flex-wrap items-center gap-2 text-[13px] text-zinc-600">
						Works with
						{WORKS_WITH.map((app) => (
							<span
								key={app.label}
								className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-white px-2.5 font-medium text-zinc-900 ring-1 ring-zinc-200"
							>
								{app.icon ? <AppLogo id={appIconId(app.icon)} className="size-3.5" /> : null}
								{app.label}
							</span>
						))}
					</p>
					<a
						href="/docs/api/mcp"
						className={`mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-[15px] font-medium leading-none text-zinc-950 ring-1 ring-inset ring-zinc-200 transition-colors hover:bg-zinc-50 hover:ring-zinc-300 ${FOCUS}`}
					>
						See how to connect
						<ArrowRight className="size-4" aria-hidden="true" />
					</a>
				</div>
				<div className="rounded-3xl bg-zinc-200 bg-gradient-to-br from-zinc-200 to-zinc-300 p-6 sm:p-10">
					{/* The window is the middle of the photo, so the photo is drawn larger than its frame and cut to it. */}
					<div className="aspect-[4/3] overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_-24px_rgb(26_25_23/0.3)]">
						<img
							src="/product/connect-1440.webp"
							srcSet="/product/connect-780.webp 780w, /product/connect-1440.webp 1440w, /product/connect-2160.webp 2160w"
							sizes="(min-width: 1024px) 800px, 130vw"
							width={1440}
							height={900}
							alt={APP_SCREENS.connect}
							loading="lazy"
							decoding="async"
							className="size-full scale-[1.42] object-cover"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
