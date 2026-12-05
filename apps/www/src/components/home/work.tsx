import { CLOUD_APP_URL } from "@workspace/config/referrals";
import { ArrowRight, Bot, type LucideIcon, MessagesSquare, Plug } from "lucide-react";
import type { ReactNode } from "react";
import { PREVIEW } from "@/components/citerank/product/data";
import { useListedPaths } from "@/lib/site-menu";
import { CARD, ExampleTag, SectionHeading } from "./ui";

const BRAND = PREVIEW.brand;
const RIVAL = PREVIEW.leaderboard.find((entry) => entry.name !== BRAND)?.name ?? "a competitor";

const SCREEN = "rounded-xl bg-zinc-50/80 p-4 ring-1 ring-zinc-200/80";
const CHIP = "rounded-md bg-white px-2 py-0.5 text-xs font-medium text-zinc-600 ring-1 ring-zinc-200";
const FAUX_BUTTON = "inline-flex h-8 items-center rounded-md px-3 text-[13px] font-medium";

function ChatScreen() {
	return (
		<div className={`${SCREEN} flex flex-col gap-2.5`}>
			<p className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-blue-600 px-3.5 py-2 text-sm/5 text-white">
				Why did we drop on ChatGPT this week?
			</p>
			<div className="max-w-[94%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-sm/6 text-zinc-800 ring-1 ring-zinc-200/80">
				<p className="text-pretty">
					Visibility on ChatGPT fell from 75% to 68%. Two pricing questions stopped naming {BRAND}, and {RIVAL} is named
					first in both.
				</p>
				<p className="mt-2 flex flex-wrap gap-1.5">
					<span className={CHIP}>14 answers read</span>
					<span className={CHIP}>2 questions changed</span>
				</p>
			</div>
		</div>
	);
}

function AgentScreen() {
	return (
		<div className={SCREEN}>
			<div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
				<div className="min-w-0">
					<p className="text-sm font-semibold text-zinc-950">Fan-out Gap Filler</p>
					<p className="text-[13px] text-zinc-500">Runs each Monday</p>
				</div>
				<span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-blue-200">
					Waiting for you
				</span>
			</div>
			<p className="mt-3 text-pretty text-sm/6 text-zinc-700">
				Drafted 3 sections for searches where no answer named {BRAND}.
			</p>
			<p aria-hidden="true" className="mt-3 flex flex-wrap gap-2">
				<span className={`${FAUX_BUTTON} bg-blue-600 text-white`}>Approve</span>
				<span className={`${FAUX_BUTTON} bg-white text-zinc-700 ring-1 ring-zinc-200`}>Change</span>
			</p>
		</div>
	);
}

function ConnectScreen() {
	return (
		<div className={SCREEN}>
			<p className="text-[13px] font-medium text-zinc-500">MCP server address</p>
			<p className="mt-1.5 rounded-lg bg-white px-3 py-2 font-mono text-[13px]/5 break-all text-zinc-900 ring-1 ring-zinc-200">
				{CLOUD_APP_URL}/api/mcp
			</p>
			<ul className="mt-3 space-y-1 text-sm/6 text-zinc-700">
				<li>Sign in from Claude or ChatGPT</li>
				<li>No key to paste</li>
				<li>Included in every plan</li>
			</ul>
		</div>
	);
}

interface Way {
	title: string;
	name: string;
	body: string;
	icon: LucideIcon;
	screen: ReactNode;
	href: string;
	more: string;
}

const WAYS: Way[] = [
	{
		title: "Ask in plain words",
		name: "Chat",
		body: "Ask why a number moved. The answer comes with the figures and the AI answers behind it.",
		icon: MessagesSquare,
		screen: <ChatScreen />,
		href: "/features/ai-agent-chat",
		more: "How Chat works",
	},
	{
		title: "Hand the work to an agent",
		name: "Agents",
		body: "Saved agents draft pages, plan content and fix audit findings on a schedule, then wait for your OK.",
		icon: Bot,
		screen: <AgentScreen />,
		href: "/features/agent-center",
		more: "How agents work",
	},
	{
		title: "Use it inside Claude or ChatGPT",
		name: "MCP server",
		body: "Connect your AI assistant once, then ask about your visibility where you already work.",
		icon: Plug,
		screen: <ConnectScreen />,
		href: "/features/ai-agent-chat",
		more: "How to connect your assistant",
	},
];

export function Work() {
	const listed = useListedPaths();
	return (
		<section className="border-t border-zinc-200/80 bg-zinc-50/70">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<SectionHeading
					label="Getting work done"
					title="Three ways to get the work done"
					lede="All three read the same data as the screens above. Unless you choose otherwise, nothing is changed until you approve it."
				/>
				<ul className="mt-10 grid gap-4 lg:grid-cols-3">
					{WAYS.map((way) => (
						<li
							key={way.name}
							className={`flex flex-col gap-5 p-5 md:flex-row md:items-center lg:flex-col lg:items-stretch ${CARD}`}
						>
							<div className="min-w-0 md:w-1/2 lg:w-auto">{way.screen}</div>
							<div className="flex min-w-0 flex-1 flex-col">
								<way.icon className="size-6 text-blue-700" aria-hidden="true" />
								<h3 className="mt-3 text-lg font-semibold tracking-[-0.015em] text-zinc-950">{way.title}</h3>
								<p className="mt-1 text-[13px] font-medium text-zinc-500">{way.name}</p>
								<p className="mt-2 flex-1 text-pretty text-[15px]/6 text-zinc-600">{way.body}</p>
								{listed(way.href) ? (
									<a
										href={way.href}
										className="mt-4 inline-flex items-center gap-1 self-start rounded-sm text-sm font-medium text-blue-700 underline decoration-dotted underline-offset-4 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
									>
										{way.more}
										<ArrowRight className="size-3.5" aria-hidden="true" />
									</a>
								) : null}
							</div>
						</li>
					))}
				</ul>
				<div className="mt-4">
					<ExampleTag>{BRAND} is a made-up help desk brand.</ExampleTag>
				</div>
			</div>
		</section>
	);
}
