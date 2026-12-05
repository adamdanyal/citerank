import { Link } from "@tanstack/react-router";
import {
	BookOpenText,
	Bot,
	CalendarCheck,
	ChartNoAxesCombined,
	Languages,
	ListOrdered,
	type LucideIcon,
	MousePointerClick,
	ShieldCheck,
} from "lucide-react";
import { CUSTOM_PLAN, ENTRY_PLAN } from "@/data/product";
import { BODY, CARD, SUBHEAD } from "../v2/kit";
import { SectionHead } from "./parts";

/*
 * Counted in the app's own files under platform/web/src: the shared skills in
 * lib/chat/skills/marketplace.json, rounded down, and the languages in
 * i18n/locales.ts. The ready-made agents carry no count here, because one of
 * them is for the top plan only.
 */
const SHARED_SKILLS = 700;
const APP_LANGUAGES = 13;

const EXTRAS: { icon: LucideIcon; title: string; text: string }[] = [
	{
		icon: CalendarCheck,
		title: "Asked in the AI tool itself",
		text: "Once a day, in each tool’s own interface, the way a buyer sees it.",
	},
	{
		icon: MousePointerClick,
		title: "Numbers you can open",
		text: "Open any figure to read the full answers it was counted from.",
	},
	{
		icon: ListOrdered,
		title: "A ranked list of what to do",
		text: "What changed becomes actions, each with the reason for its place.",
	},
	{
		icon: Bot,
		title: "Agents and skills, ready to use",
		text: `Agents draft the work and wait for you. Over ${SHARED_SKILLS} shared skills to add.`,
	},
	{
		icon: Languages,
		title: `The app in ${APP_LANGUAGES} languages`,
		text: "Each person picks their own, from English to Japanese and Arabic.",
	},
	{
		icon: ChartNoAxesCombined,
		title: "Visits and revenue from AI",
		text: "The visits AI sends you, what those visitors do and the revenue they bring.",
	},
	{
		icon: ShieldCheck,
		title: "Roles for your whole team",
		text: "Four roles set who can read, change, publish and pay. Unlimited seats.",
	},
];

function IconTile({ icon: Icon }: { icon: LucideIcon }) {
	return (
		<span className="grid size-10 place-items-center rounded-[10px] bg-paper-2 text-zinc-700 ring-1 ring-zinc-200">
			<Icon className="size-5" aria-hidden="true" />
		</span>
	);
}

/* What a plan brings besides its limits, a card each. The last cell leads to the method behind the first three, so the grid closes on a full row. */
export function PlanExtras() {
	return (
		<div>
			<SectionHead label="Platform extras" title="What every plan includes">
				From {ENTRY_PLAN.name} to {CUSTOM_PLAN.name}, these come with the price.
			</SectionHead>

			<ul className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 lg:mt-12 lg:gap-8 xl:grid-cols-3">
				{EXTRAS.map(({ icon, title, text }) => (
					<li key={title} className={`${CARD} min-w-0`}>
						<IconTile icon={icon} />
						<h3 className={`${SUBHEAD} mt-5 text-ink`}>{title}</h3>
						<p className={`${BODY} mt-2 text-zinc-600`}>{text}</p>
					</li>
				))}
				<li className="flex min-w-0 xl:col-span-2">
					<Link
						to="/ai-visibility-methodology"
						className={`${CARD} group block w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust`}
					>
						<IconTile icon={BookOpenText} />
						<h3 className={`${SUBHEAD} mt-5 text-ink transition-colors duration-200 group-hover:text-rust`}>
							How we collect and score AI answers
						</h3>
						<p className={`${BODY} mt-2 max-w-[60ch] text-zinc-600`}>
							Read how each question is asked, how the score is worked out and what happens when an answer is missing.
						</p>
					</Link>
				</li>
			</ul>
		</div>
	);
}
