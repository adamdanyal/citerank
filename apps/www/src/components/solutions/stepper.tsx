import { ArrowRight } from "lucide-react";
import { useState } from "react";
import type { ShownPoint } from "@/data/solutions";
import { useListedPaths } from "@/lib/site-menu";
import { ShotFrame } from "./blocks";

const css = `
@keyframes flow-show { from { opacity: 0; } to { opacity: 1; } }
.flow-show { animation: flow-show 260ms ease-out both; }
@media (prefers-reduced-motion: reduce) { .flow-show { animation: none; } }
`;

/*
 * Steps in order beside the screen each one happens on. Picking a step changes
 * the picture, which keeps one size whatever it shows. The first step is the one
 * in the page as sent, so it is there with scripting off. On a phone the steps
 * run in a row that scrolls sideways, above the picture.
 */
export function FlowStepper({ steps }: { steps: ShownPoint[] }) {
	const [active, setActive] = useState(0);
	const [picked, setPicked] = useState(false);
	const listed = useListedPaths();
	const shown = steps[active] ?? steps[0];
	if (!shown) return null;

	return (
		<div className="mt-9 grid grid-cols-[minmax(0,1fr)] gap-7 lg:grid-cols-[21.25rem_minmax(0,1fr)] lg:items-start">
			<style>{css}</style>
			<ol className="flex gap-2 max-md:-mx-4 max-md:snap-x max-md:snap-mandatory max-md:scroll-px-4 max-md:overflow-x-auto max-md:px-4 max-md:py-1 md:flex-col">
				{steps.map((step, index) => {
					const on = index === active;
					const linked = !step.link.href.startsWith("/features/") || listed(step.link.href);
					return (
						<li
							key={step.title}
							className={`relative min-w-0 rounded-[14px] py-[1.125rem] pr-[1.125rem] pl-[3.875rem] ring-1 transition-colors duration-200 ring-inset max-md:w-[15rem] max-md:shrink-0 max-md:snap-start motion-reduce:transition-none ${
								on ? "bg-white shadow-lift ring-blue-300" : "ring-zinc-300 hover:ring-zinc-400"
							}`}
						>
							<span
								aria-hidden="true"
								className={`absolute top-[1.0625rem] left-[1.125rem] grid size-7 place-items-center rounded-full text-[0.8125rem] leading-none ${
									on ? "bg-rust font-bold text-paper" : "text-zinc-600 ring-1 ring-zinc-400 ring-inset"
								}`}
							>
								{index + 1}
							</span>
							<h3 className="text-[1rem] leading-6 font-semibold text-ink">
								<button
									type="button"
									aria-pressed={on}
									onClick={() => {
										setActive(index);
										setPicked(true);
									}}
									className="text-left after:absolute after:inset-0 after:rounded-[14px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-rust"
								>
									{step.title}
								</button>
							</h3>
							<p className="mt-1.5 text-[0.84375rem] leading-[1.5] text-pretty text-zinc-600">{step.text}</p>
							{on && linked ? (
								<a
									href={step.link.href}
									className="relative z-10 mt-2.5 inline-flex items-center gap-1 rounded-sm text-[0.8125rem] font-semibold text-blue-800 underline decoration-dotted underline-offset-4 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust"
								>
									{step.link.label}
									<ArrowRight aria-hidden="true" className="size-3.5" />
								</a>
							) : null}
						</li>
					);
				})}
			</ol>
			<figure className="min-w-0">
				<ShotFrame
					key={shown.screen}
					screen={shown.screen}
					sizes="(min-width: 1024px) 60vw, 94vw"
					className={picked ? "flow-show" : ""}
				/>
			</figure>
		</div>
	);
}
