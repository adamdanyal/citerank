import { useState } from "react";
import { AGENT_GOALS, type AgentGoal, BUILT_IN_SKILLS, READY_AGENTS, SKILL_AREAS } from "./data-agents";

const CARD = "flex min-w-0 flex-col rounded-card bg-white p-5 shadow-lift ring-1 ring-zinc-200 sm:p-6";
const AREA = "text-[0.6875rem] leading-4 font-medium tracking-[0.06em] text-zinc-600 uppercase";
const COMMAND =
	"w-fit rounded-md bg-paper-2 px-2 py-0.5 font-mono text-[0.8125rem] leading-5 text-ink ring-1 ring-zinc-200";

type Shown = "All" | AgentGoal;

/* Every ready-to-use agent on a card, with chips over them that narrow the list to one goal. With scripting off, every card shows. */
function AgentLibrary() {
	const [shown, setShown] = useState<Shown>("All");
	const chips: Shown[] = ["All", ...AGENT_GOALS];
	return (
		<div className="min-w-0">
			<fieldset className="flex min-w-0 flex-wrap gap-2">
				<legend className="sr-only">Show agents by goal</legend>
				{chips.map((chip) => (
					<button
						key={chip}
						type="button"
						aria-pressed={chip === shown}
						onClick={() => setShown(chip)}
						className={`h-9 rounded-full px-4 text-[0.875rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust ${
							chip === shown ? "bg-ink text-white" : "bg-white text-zinc-700 ring-1 ring-zinc-200 hover:text-ink"
						}`}
					>
						{chip}
					</button>
				))}
			</fieldset>
			<ul className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{READY_AGENTS.map((agent) => (
					<li key={agent.name} hidden={shown !== "All" && agent.goal !== shown} className={CARD}>
						<p className={AREA}>{agent.goal}</p>
						<h3 className="mt-2 font-heading text-[1.125rem] leading-[1.3] text-ink">{agent.name}</h3>
						<p className="mt-2 text-[0.875rem] leading-[1.55] text-pretty text-zinc-600">{agent.text}</p>
						<p className="mt-4 flex flex-wrap gap-1.5">
							{agent.commands.map((command) => (
								<code key={command} className={COMMAND}>
									{command}
								</code>
							))}
						</p>
						<p className="mt-3 text-[0.8125rem] leading-5 font-medium text-good">{agent.mode}</p>
						<div className="mt-auto pt-4">
							<p className="border-t border-zinc-200 pt-3 text-[0.8125rem] leading-5">
								<span className="block text-[0.75rem] text-zinc-600">Runs</span>
								<span className="text-ink">{agent.runs}</span>
							</p>
						</div>
					</li>
				))}
			</ul>
		</div>
	);
}

/* The built-in skills by their slash command, each under the part of the work it is for. */
function SkillGrid() {
	return (
		<ul className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{BUILT_IN_SKILLS.map((skill) => (
				<li key={skill.command} className={CARD}>
					<p className={AREA}>{skill.area}</p>
					<h3 className="mt-3">
						<code className={`${COMMAND} block text-[0.9375rem]`}>{skill.command}</code>
					</h3>
					<p className="mt-3 text-[0.875rem] leading-[1.55] text-pretty text-zinc-600">{skill.text}</p>
				</li>
			))}
		</ul>
	);
}

/* The library's groups: how many skills each holds, what they are for and three of them by name. */
function SkillAreas() {
	return (
		<ul className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{SKILL_AREAS.map((area) => (
				<li key={area.name} className={CARD}>
					<p className="font-heading text-[1.75rem] leading-none text-ink tabular-nums">{area.count}</p>
					<h3 className="mt-3 font-heading text-[1.125rem] leading-[1.3] text-ink">{area.name} skills</h3>
					<p className="mt-2 text-[0.875rem] leading-[1.55] text-pretty text-zinc-600">{area.text}</p>
					<ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
						{area.examples.map((example) => (
							<li
								key={example}
								className="rounded-full bg-paper-2 px-2.5 py-1 text-[0.8125rem] leading-5 text-ink ring-1 ring-zinc-200"
							>
								{example}
							</li>
						))}
					</ul>
				</li>
			))}
		</ul>
	);
}

export const AGENT_FIGURES = {
	"agent-library": AgentLibrary,
	"skill-grid": SkillGrid,
	"skill-areas": SkillAreas,
};
