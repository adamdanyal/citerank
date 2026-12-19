import { Plus } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { externalRel } from "@/lib/external-link";
import type { FaqItem } from "@/lib/faqs";
import { usePhase } from "./moving";
import { CARD, SectionHeading } from "./ui";

const css = `
@keyframes faq-rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
@keyframes faq-open { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: no-preference) {
	.faq-list[data-phase="run"] > details { animation: faq-rise 500ms cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: calc(var(--i) * 60ms); }
	.faq-list > details[open] > p { animation: faq-open 220ms ease-out both; }
}
`;

/** Answers live inside closed <details>, so they stay in the DOM for crawlers and the FAQPage JSON-LD. */
export function Faq({ items }: { items: FaqItem[] }) {
	const { ref, phase } = usePhase<HTMLDivElement>({ once: true });
	return (
		<section className="border-t border-zinc-200/80 bg-zinc-50/70">
			<style>{css}</style>
			<div className="mx-auto max-w-6xl px-4 py-20 md:px-6 lg:py-28">
				<SectionHeading title="FAQ" align="center" />
				<div ref={ref} data-phase={phase} className="faq-list mx-auto mt-12 grid max-w-[40rem] gap-4">
					{items.map((item, index) => (
						<details
							key={item.question}
							open={index === 0}
							className={`group ${CARD}`}
							style={{ "--i": index } as CSSProperties}
						>
							<summary className="flex cursor-pointer list-none select-none items-center justify-between gap-6 rounded-2xl py-4 pr-5 pl-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 [&::-webkit-details-marker]:hidden">
								<h3 className="text-pretty text-[17px]/7 font-medium tracking-[-0.01em] text-zinc-950">
									{item.question}
								</h3>
								<span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none">
									<Plus className="size-4" strokeWidth={2.5} aria-hidden="true" />
								</span>
							</summary>
							<p className="max-w-[60ch] pr-12 pb-5 pl-6 text-pretty text-[15px]/7 text-zinc-600">
								<FaqAnswer item={item} />
							</p>
						</details>
					))}
				</div>
			</div>
		</section>
	);
}

function FaqAnswer({ item }: { item: FaqItem }) {
	let parts: ReactNode[] = [item.answer];
	for (const link of item.links ?? []) {
		parts = parts.flatMap((part) => {
			if (typeof part !== "string" || !part.includes(link.text)) return [part];
			const [before, ...rest] = part.split(link.text);
			return [
				before,
				<a
					key={link.href}
					href={link.href}
					target="_blank"
					rel={externalRel(link.href)}
					className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-950"
				>
					{link.text}
				</a>,
				rest.join(link.text),
			];
		});
	}
	return <>{parts}</>;
}
