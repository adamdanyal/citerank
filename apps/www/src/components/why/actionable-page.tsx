import { Bell, FileText, PenLine, Send, Users, Wrench } from "lucide-react";
import { AppShot } from "@/components/app-shot";
import { CARD_LIFT, SUBHEAD } from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import {
	ACTION_WHITE,
	CheckList,
	ClosingBand,
	IconTile,
	PlatformUsersStrip,
	TextLink,
} from "@/components/site-page-kit";
import { FIRST_MONTH_OFFER, TOP_PLAN, TRIAL } from "@/data/product";
import type { FaqItem } from "@/lib/faqs";
import {
	CLOSING_FROM,
	DetailShot,
	FactTable,
	Head,
	Hero,
	type IconCard,
	IconCards,
	MorePages,
	Note,
	NumberedCards,
	OfferPanel,
	Questions,
	Section,
	Split,
} from "./parts";

const GROWTH = TOP_PLAN.name;

const FLOW = [
	{
		title: "Signals",
		text: "After each daily run, a signal records what changed: a drop, a lost citation, a competitor gaining or a site issue.",
	},
	{
		title: "Actions",
		text: "Related signals are grouped into one action, with a priority score and the reason it ranks there. At most five new ones a day.",
	},
	{
		title: "Tasks",
		text: "Every action comes with tasks that name the page, the change to make and how the work is checked.",
	},
];

const PRIORITY = [
	["Impact", "How much the action could matter: high, medium or low."],
	["Demand", "How much its questions, searches or pages are searched or visited."],
	["Severity", "A loss ranks above a sharp drop, and a drop above a gap or a site issue."],
	["Business value", "How commercial the searches are, or what a page is worth in Google Analytics."],
	["Confidence", "How many kinds of finding agree, and for how many nights in a row."],
	["Recoverability", "Ground you held and lost is nearer than ground you never held."],
	["Recency", "Newer evidence counts more."],
	["Past success", "Earlier actions of the same kind at your brand move the score by up to 10 points."],
];

const CHECKED = [
	{ where: "On your own site", how: "The page is fetched again each night, and a task that passes completes itself." },
	{ where: "In the answers", how: "The questions are asked again, and the new answers decide." },
	{ where: "Anything else", how: "Where neither can tell, you confirm the task yourself." },
];

const WORK: IconCard[] = [
	{
		icon: FileText,
		title: "Content briefs",
		text: "A brief for each opportunity, built from your questions and the pages AI cites.",
	},
	{
		icon: PenLine,
		title: "Pages and answer sections",
		text: "The content agent drafts the page in the editor, and you accept each change.",
	},
	{
		icon: Wrench,
		title: "Site audit fixes",
		text: "The audit lists what keeps AI crawlers out, with a written fix for each finding.",
	},
	{
		icon: Users,
		title: "Competitor comparisons",
		text: "An overnight task reads the competitor pages AI cited and lists what they have that yours lacks.",
	},
];

const DESTINATIONS = [
	{
		icon: Send,
		title: "Publish approved drafts",
		rows: ["Webflow", "Framer", "WordPress", "Wix", "HubSpot blog"],
		note: "The page arrives as a draft, and the publish button stays with you.",
	},
	{
		icon: Bell,
		title: "Keep the team in the loop",
		rows: ["Slack: alerts and the daily digest", "Webhook: a task sent to your own workflow tool"],
		note: "Your team hears about a change without opening the app.",
	},
];

export function ActionableView({ title, lede, faqs }: { title: string; lede: string; faqs: FaqItem[] }) {
	return (
		<PageShell>
			<Hero
				label="Built for action"
				title={title}
				lede={lede}
				facts={[
					{ figure: "0 to 100", text: "priority, with the reasons" },
					{ figure: "Done when", text: "on every task" },
					{ figure: "5 a day", text: "new actions at most" },
					{ figure: "Your approval", text: "before anything goes out" },
				]}
			>
				<AppShot screen="actions" />
			</Hero>

			<Section>
				<Head label="How it works" title="How does CiteRank.com turn data into actions?">
					A signal marks a real change, an action says what to do about it, and tasks split the action into work someone
					can finish.
				</Head>
				<NumberedCards items={FLOW} />
				<TextLink href="/features/ai-search-actions-kpis-action-center" className="mt-7">
					Explore the Action Center
				</TextLink>
			</Section>

			<Section>
				<Head label="Priority" title="How does CiteRank.com decide what to fix first?">
					With a priority score from 0 to 100. Critical is 90 and above, High 75 to 89, Medium 50 to 74 and Low below
					50.
				</Head>
				<FactTable rows={PRIORITY.map(([term, detail]) => ({ key: term, term, detail }))} />
				<Note>The score is worked out again every night from that night's evidence.</Note>
			</Section>

			<Section>
				<Split
					className=""
					words={
						<>
							<Head label="Done when" title="What does “Done when” mean?">
								It is the line that says when the work is finished. Every task has one, so nobody has to argue later
								about whether it is done.
							</Head>
							<CheckList
								className="mt-7"
								items={[
									{ text: "Each task states what must be true for it to count as done." },
									{ text: "A change on your own site is checked each night, and a task that passes completes itself." },
									{ text: "Closed actions are then read again after 7, 14 and 30 days." },
								]}
							/>
						</>
					}
					picture={
						<div className={`${CARD_LIFT} p-6`}>
							<p className="text-[0.9375rem] leading-[1.4] font-semibold text-ink">How a task is checked</p>
							<ul className="mt-4">
								{CHECKED.map((row) => (
									<li
										key={row.where}
										className="grid gap-1 border-t border-zinc-200 py-3.5 first:border-t-0 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4"
									>
										<span className="text-[0.875rem] leading-[1.5] font-semibold text-ink">{row.where}</span>
										<span className="text-[0.875rem] leading-[1.5] text-zinc-700">{row.how}</span>
									</li>
								))}
							</ul>
						</div>
					}
				/>
			</Section>

			<Section>
				<Head label="Agents" title="Who does the work: agents or your team?">
					Both. Your team can take any task, and an agent can prepare it. Nothing outside CiteRank.com changes until a
					person approves it.
				</Head>
				<IconCards items={WORK} columns={4} />
				<Split
					flip
					words={
						<>
							<CheckList
								items={[
									{
										lead: "A person approves what goes out.",
										text: "Agents stop and wait before anything changes on your site.",
									},
									{
										lead: "Publishing alone is an admin's choice.",
										text: `On ${GROWTH}, an admin can let a trusted agent publish by itself.`,
									},
									{ lead: "Drafts go where you publish:", text: "Webflow, Framer, WordPress, Wix or a HubSpot blog." },
								]}
							/>
							<div className="mt-7 flex flex-col gap-3 sm:flex-row">
								<a href="/features/agent-center" className={ACTION_WHITE}>
									Explore agents
								</a>
								<a href="/features/agentic-content-editor" className={ACTION_WHITE}>
									See the content editor
								</a>
							</div>
						</>
					}
					picture={<DetailShot name="editor" alt="A page drafted in the content editor, waiting for approval" />}
				/>
				<OfferPanel
					title="Start the week with a ranked list"
					text={`${TRIAL.days}-day free trial, or ${FIRST_MONTH_OFFER.percentOff}% off your first month with Buy now.`}
					quiet={{ href: "/features/ai-search-actions-kpis-action-center", label: "See the Action Center" }}
				/>
			</Section>

			<Section>
				<Head label="Integrations" title="Where does the finished work go?">
					Into the tools your team already uses. Approved drafts go to your website, and updates reach people where they
					work.
				</Head>
				<ul className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
					{DESTINATIONS.map((card) => (
						<li key={card.title} className={`${CARD_LIFT} min-w-0 p-6`}>
							<IconTile>
								<card.icon strokeWidth={1.8} />
							</IconTile>
							<h3 className={`${SUBHEAD} mt-4 text-ink`}>{card.title}</h3>
							<ul className="mt-3">
								{card.rows.map((row) => (
									<li
										key={row}
										className="border-t border-zinc-200 py-2.5 text-[0.9375rem] leading-[1.5] text-zinc-700 first:border-t-0"
									>
										{row}
									</li>
								))}
							</ul>
							<p className="mt-3 text-[0.875rem] leading-[1.5] text-zinc-600">{card.note}</p>
						</li>
					))}
				</ul>
			</Section>

			<MorePages current="/actionable-ai-visibility" />
			<Questions title="Questions about actions and agents" items={faqs} />
			<PlatformUsersStrip />
			<ClosingBand from={CLOSING_FROM} />
		</PageShell>
	);
}
