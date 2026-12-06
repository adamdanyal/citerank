import type { ReactNode } from "react";
import { toolsOnSale } from "@/data/product";
import { useListedPaths } from "@/lib/site-menu";
import { BENTO_CARD, CardLink, CardRows, Pills, PULSE_CSS } from "./bento";
import { usePhase } from "./moving";

const TOOL = toolsOnSale()[0]?.label;

function ChatGraphic() {
	return (
		<div className="flex flex-col gap-2 text-[12.5px]/[1.5]">
			<p className="max-w-[88%] self-end rounded-[14px] rounded-br-[4px] bg-blue-600 px-[11px] py-2 text-white">
				Why did we drop{TOOL ? ` on ${TOOL}` : ""} this week?
			</p>
			<p className="max-w-[94%] self-start rounded-[14px] rounded-bl-[4px] bg-white px-[11px] py-2 text-zinc-950 ring-1 ring-zinc-200 ring-inset">
				Two answers now name Northbound Roasters first. I drafted a fix for each.
			</p>
		</div>
	);
}

function AgentsGraphic() {
	return (
		<CardRows
			rows={[
				{ title: "Citation win-back", facts: ["Drafting 2 page fixes"], tag: "Running" },
				{ title: "Weekly report", facts: ["Sent on Friday at 16:00"], tag: "Done", quiet: true },
			]}
		/>
	);
}

function ConnectGraphic() {
	return (
		<>
			<code className="block rounded-[10px] bg-white px-3 py-3.5 font-mono text-[11px]/[1.7] text-blue-700 ring-1 ring-zinc-200 ring-inset">
				get_visibility_summary(
				<wbr />
				<span className="whitespace-nowrap">"Brewline Coffee")</span>
			</code>
			<Pills items={[{ label: "Claude" }, { label: "ChatGPT" }, { label: "Other AI apps" }]} />
		</>
	);
}

interface Way {
	title: string;
	name: string;
	body: string;
	href: string;
	graphic: ReactNode;
}

const WAYS: Way[] = [
	{
		title: "Ask in plain words",
		name: "Chat",
		body: "Ask why a number moved and get the figures and answers behind it.",
		href: "/features/ai-agent-chat",
		graphic: <ChatGraphic />,
	},
	{
		title: "Hand the work to an agent",
		name: "Agents",
		body: "Agents write and update your pages and fix audit findings, then wait for your OK.",
		href: "/features/agent-center",
		graphic: <AgentsGraphic />,
	},
	{
		title: "Use it inside Claude or ChatGPT",
		name: "MCP server",
		body: "Connect your AI assistant once, then ask about your visibility there.",
		href: "/features/ai-agent-chat",
		graphic: <ConnectGraphic />,
	},
];

/* Drawn as the last card of the grid of screens above it, so it brings no band or rule of its own. */
export function Work() {
	const listed = useListedPaths();
	const { ref, phase } = usePhase<HTMLDivElement>({ threshold: 0 });
	return (
		<section className="bg-zinc-50/70">
			<style>{PULSE_CSS}</style>
			<div className="mx-auto max-w-6xl px-4 pt-3.5 pb-12 md:px-6 lg:pb-16">
				<div ref={ref} data-phase={phase} className={BENTO_CARD}>
					<div className="mb-[18px] flex flex-col gap-1.5 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
						<h2 className="py-[5px] text-[19px]/[1.3] font-semibold tracking-[-0.02em] text-zinc-950">
							Three ways to get the work done
						</h2>
						<p className="max-w-[440px] text-pretty text-sm/[1.55] text-zinc-700">
							All three read the same data as the screens above. By default nothing changes until you approve it.
						</p>
					</div>
					<ul className="grid gap-2.5 md:gap-3.5 lg:grid-cols-3">
						{WAYS.map((way) => (
							<li
								key={way.name}
								className="flex min-w-0 flex-col rounded-2xl bg-zinc-50 p-[18px] ring-1 ring-zinc-200 ring-inset"
							>
								<CardLink href={way.href} listed={listed(way.href)}>
									{way.name}
								</CardLink>
								<h3 className="mt-2 py-[9.5px] text-base/[1.3] font-semibold tracking-[-0.02em] text-zinc-950">
									{way.title}
								</h3>
								<p className="text-pretty text-[13.5px]/[1.55] text-zinc-700">{way.body}</p>
								<div aria-hidden="true" className="mt-auto hidden pt-3.5 md:block">
									{way.graphic}
								</div>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
