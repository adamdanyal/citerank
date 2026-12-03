import { Product, type ScreenId } from "@/components/citerank/product/product";
import { CARD, SectionHeading } from "./ui";

interface Step {
	title: string;
	body: string;
	screen: ScreenId;
	shows: string;
}

export const HOW_IT_WORKS_STEPS: Step[] = [
	{
		title: "Add your website",
		body: "We put your buyers’ questions to every engine and keep each answer whole, with the brands it named and the sources it cited.",
		screen: "prompts",
		shows: "The list of buyer questions CiteRank.com asks the AI tools",
	},
	{
		title: "See the answers",
		body: "How often you are named, how often each rival is, how AI describes you, and which pages it trusts.",
		screen: "visibility",
		shows: "The visibility screen: how often each AI tool names the brand",
	},
	{
		title: "Know what to fix",
		body: "Opportunities ranks the fixes, biggest win first: a page to write, a page to update, a review site to get on.",
		screen: "opportunities",
		shows: "The opportunities screen: fixes ranked biggest win first",
	},
];

/*
 * Each screen sits in a window that bleeds off the panel's right and bottom
 * edges, so the crop reads as deliberate. It is the product's own HTML, drawn
 * as a picture at a fixed width so all three crops share one scale.
 */
function Crop({ screen, shows }: { screen: ScreenId; shows: string }) {
	return (
		<div
			role="img"
			aria-label={shows}
			className="relative aspect-[16/10] overflow-hidden rounded-t-2xl border-b border-zinc-200/80 bg-gradient-to-br from-blue-50 to-zinc-50"
		>
			<div className="absolute bottom-0 left-6 right-0 top-6 overflow-hidden rounded-tl-xl shadow-[0_0_0_1px_rgb(26_25_23/0.08),0_12px_32px_-12px_rgb(26_25_23/0.18)]">
				<Product
					screen={screen}
					lead
					still
					peek="h-[28rem] overflow-hidden"
					className="w-[36rem] rounded-none ring-0"
				/>
			</div>
		</div>
	);
}

export function HowItWorks() {
	return (
		<section id="how-it-works" className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-20 md:px-6 lg:py-28">
				<SectionHeading title="Add your website. See the answers. Know what to fix." />
				<ol className="mt-12 grid gap-5 md:grid-cols-3">
					{HOW_IT_WORKS_STEPS.map((step, i) => (
						<li key={step.title} className={`flex flex-col overflow-hidden ${CARD}`}>
							<Crop screen={step.screen} shows={step.shows} />
							<div className="p-6">
								<h3 className="flex items-center gap-2.5 text-lg font-semibold tracking-[-0.015em] text-zinc-950">
									<span
										aria-hidden="true"
										className="inline-flex size-6 items-center justify-center rounded-full bg-blue-600 font-sans text-xs font-semibold text-white tabular-nums"
									>
										{i + 1}
									</span>
									{step.title}
								</h3>
								<p className="mt-2 text-pretty text-[15px]/6 text-zinc-600">{step.body}</p>
							</div>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
