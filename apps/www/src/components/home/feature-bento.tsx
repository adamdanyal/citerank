import { ArrowDown } from "lucide-react";
import { APP_SCREENS, type AppScreen } from "@/components/app-shot";
import { planTools, STARTER_PLAN, toolNames } from "@/data/product";
import { SectionHeading } from "./ui";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

interface Card {
	/** The deep section further down the page that this card opens on. */
	to: string;
	name: string;
	title: string;
	text: string;
	screen: AppScreen;
	wide?: boolean;
}

/* What the product does, as five cards a visitor can read in a few seconds each. */
const CARDS: Card[] = [
	{
		to: "ask",
		name: "Prompts",
		title: "Your buyers’ questions, asked every day",
		text: `Up to ${STARTER_PLAN.prompts} questions run in ${toolNames(planTools(STARTER_PLAN))} each day on ${STARTER_PLAN.name}.`,
		screen: "prompts",
	},
	{
		to: "see",
		name: "Visibility",
		title: "See who AI names, and who it quotes",
		text: "Every answer is kept in full, with the brands it names and the pages it cites.",
		screen: "mentions",
	},
	{
		to: "fix",
		name: "Action Center",
		title: "A list of fixes, ranked",
		text: "Each gap becomes an action with a score from 0 to 100, so you know what to do first.",
		screen: "actions",
	},
	{
		to: "write",
		name: "Content",
		title: "Pages written for you",
		text: "Our AI agents write and update pages for your site. Nothing goes out until you approve it.",
		screen: "plan",
	},
	{
		to: "chat",
		name: "Chat",
		title: "Ask in plain words, and hand over the work",
		text: "Ask Chat about your own data, or connect Claude, ChatGPT, Cursor or VS Code and ask there.",
		screen: "chatting",
		wide: true,
	},
];

/*
 * The product in five cards, two to a row and the last one across: the app's
 * name for the part, what it does for the visitor, one sentence, and the
 * app's own screen. Each card opens on its longer section below.
 */
export function FeatureBento() {
	return (
		<section className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-24">
				<SectionHeading
					align="center"
					title={
						<>
							Everything you need to <span className="text-blue-600">get named by AI</span>
						</>
					}
					lede="Five parts, one after the other: ask, see, fix, write, and check again."
				/>
				<ul className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14">
					{CARDS.map((card, index) => (
						<li
							key={card.to}
							className={`flex min-w-0 flex-col overflow-hidden rounded-2xl ring-1 ring-zinc-200/80 ${
								index % 3 === 1 ? "bg-blue-50/60" : "bg-zinc-50"
							} ${card.wide ? "md:col-span-2 md:flex-row md:items-stretch" : ""}`}
						>
							<div className={`p-6 sm:p-8 ${card.wide ? "md:w-[42%] md:shrink-0 md:self-center" : ""}`}>
								<p className="text-[13px] font-semibold text-blue-700">{card.name}</p>
								<h3 className="mt-2 text-[1.5rem] leading-[1.2] font-semibold tracking-[-0.02em] text-balance text-zinc-950">
									{card.title}
								</h3>
								<p className="mt-3 max-w-[46ch] text-pretty text-[15px]/6 text-zinc-600">{card.text}</p>
								<a
									href={`#${card.to}`}
									className={`mt-5 inline-flex items-center gap-1 rounded-sm text-sm font-medium text-zinc-950 underline decoration-zinc-300 decoration-dotted underline-offset-4 hover:text-blue-700 ${FOCUS}`}
								>
									How {card.name} works
									<ArrowDown aria-hidden="true" className="size-3.5" />
								</a>
							</div>
							<div
								className={`mt-auto min-w-0 px-6 sm:px-8 ${card.wide ? "md:mt-0 md:flex-1 md:self-end md:pt-8 md:pl-0" : ""}`}
							>
								<div className="overflow-hidden rounded-t-xl bg-white shadow-[0_-8px_28px_-18px_rgb(26_25_23/0.35)] ring-1 ring-zinc-200">
									<img
										src={`/product/${card.screen}-hero-900.webp`}
										srcSet={`/product/${card.screen}-hero-900.webp 900w, /product/${card.screen}-hero-1800.webp 1800w`}
										sizes="(min-width: 768px) 500px, 90vw"
										width={900}
										height={560}
										alt={APP_SCREENS[card.screen]}
										loading="lazy"
										decoding="async"
										className={`block w-full object-cover object-left-top ${card.wide ? "aspect-[4/3]" : "aspect-[16/10]"}`}
									/>
								</div>
							</div>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
