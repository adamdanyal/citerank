import { Bot, type LucideIcon, MessagesSquare, Plug } from "lucide-react";
import { SectionHeading } from "./ui";

const WAYS: { title: string; name: string; body: string; icon: LucideIcon }[] = [
	{
		title: "Ask in plain words",
		name: "Chat",
		body: "Ask why a number moved. The answer comes with the figures and the AI answers behind it.",
		icon: MessagesSquare,
	},
	{
		title: "Hand the work to an agent",
		name: "Agents",
		body: "Saved agents draft pages, plan content and fix audit findings on a schedule, then wait for your OK.",
		icon: Bot,
	},
	{
		title: "Use it inside Claude or ChatGPT",
		name: "MCP server",
		body: "Connect your AI assistant once, then ask about your visibility where you already work.",
		icon: Plug,
	},
];

export function Work() {
	return (
		<section className="border-t border-zinc-200/80 bg-zinc-50/70">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<SectionHeading
					title="Three ways to get the work done"
					lede="All three read the same data as the screens above, and none of them changes your site without you."
				/>
				<ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-zinc-200/80 ring-1 ring-zinc-200/80 md:grid-cols-3">
					{WAYS.map((way) => (
						<li key={way.name} className="bg-white p-6">
							<way.icon className="size-6 text-blue-700" aria-hidden="true" />
							<h3 className="mt-4 text-lg font-semibold tracking-[-0.015em] text-zinc-950">{way.title}</h3>
							<p className="mt-1 text-[13px] font-medium text-zinc-500">{way.name}</p>
							<p className="mt-2 text-pretty text-[15px]/6 text-zinc-600">{way.body}</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
