import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { APP_SCREENS, type AppScreen } from "@/components/app-shot";
import { useListedPaths } from "@/lib/site-menu";
import { SOLUTION_STEPS } from "./steps";

interface Block {
	label: string;
	title: string;
	body: string;
	/** The feature page that goes into this part of the product. */
	href: string;
	screen: AppScreen;
	/** The screens inside this part, each with a page of its own. */
	features?: { name: string; href: string }[];
}

const BLOCKS: Block[] = [
	{
		label: "AI visibility",
		title: "See where AI names your brand, and why",
		body: "Your daily view of how AI answers treat your brand, with the reasons behind every change.",
		href: "/features/answer-engine-insights",
		screen: "overview",
		features: [
			{ name: "Visibility", href: "/features/answer-engine-insights" },
			{ name: "Mentions", href: "/features/ai-brand-mentions-sentiment" },
			{ name: "Citations", href: "/features/citations-monitoring" },
			{ name: "Competitors", href: "/features/competitor-tracking-benchmarking" },
			{ name: "AI traffic", href: "/features/ai-traffic-analytics" },
		],
	},
	{
		label: "Site audit",
		title: "Score any page for AI search",
		body: "A score out of 100 for any page, from 49 checks, with written fixes for what failed.",
		href: "/features/site-audit",
		screen: "audit",
	},
	{
		label: "Chat and agents",
		title: "Three ways to get the work done",
		body: "Ask why a number moved, hand the fix to an agent, or use your data inside Claude or ChatGPT. By default nothing changes until you approve it.",
		href: "/features/ai-agent-chat",
		screen: "chat",
	},
	{
		label: "Content",
		title: "Write the page with an agent, and stay in charge",
		body: "An editor where an AI agent drafts the page, you accept each change, and a score says when it is ready.",
		href: "/features/agentic-content-editor",
		screen: "editor",
	},
];

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

const PANELS = [
	{
		surface: "bg-blue-600 bg-gradient-to-br from-blue-500 to-blue-700",
		shot: "shadow-[0_24px_60px_-20px_rgb(26_25_23/0.5)]",
	},
	{
		surface: "bg-zinc-200 bg-gradient-to-br from-zinc-200 to-zinc-300",
		shot: "shadow-[0_24px_60px_-24px_rgb(26_25_23/0.3)]",
	},
];

/* The app's main area for one screen, without its side menu, as it stands on its panel. */
function Shot({ screen }: { screen: AppScreen }) {
	return (
		<img
			src={`/product/${screen}-hero-900.webp`}
			srcSet={`/product/${screen}-hero-900.webp 900w, /product/${screen}-hero-1800.webp 1800w`}
			sizes="(min-width: 1024px) 660px, 88vw"
			width={900}
			height={675}
			alt={APP_SCREENS[screen]}
			loading="lazy"
			decoding="async"
			className="block h-auto w-full"
		/>
	);
}

/* A link to a feature page, drawn as plain words while the menu does not list that page. */
function PageLink({
	href,
	listed,
	className,
	children,
}: {
	href: string;
	listed: boolean;
	className: string;
	children: ReactNode;
}) {
	return listed ? (
		<a href={href} className={`${className} rounded-sm transition-colors hover:text-blue-700 ${FOCUS}`}>
			{children}
		</a>
	) : (
		<span className={className}>{children}</span>
	);
}

/*
 * The four parts of the product, one block each: what it is in a few words on
 * one side, and its own screen on a panel on the other. From block to block
 * the sides swap and the panel takes turns between the brand's colour and grey.
 */
export function Features() {
	const listed = useListedPaths();
	return (
		<section id="product" className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-24">
				<div className="max-w-2xl">
					<h2 className="text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-zinc-950 md:text-[2.75rem]">
						From what AI says to what you do next
					</h2>
					<p className="mt-4 max-w-[56ch] text-pretty text-base/7 text-zinc-600">
						{SOLUTION_STEPS.map((step) => step.body).join(" ")}
					</p>
				</div>

				<ul className="mt-12 space-y-5 lg:mt-16">
					{BLOCKS.map((block, index) => {
						const flip = index % 2 === 1;
						const panel = PANELS[index % PANELS.length];
						return (
							<li key={block.label} className="rounded-3xl bg-zinc-50 p-2 ring-1 ring-zinc-200/70">
								<div className="grid items-stretch gap-2 lg:grid-cols-12">
									<div
										className={`flex flex-col justify-center px-5 py-8 sm:px-8 lg:col-span-4 lg:py-10 ${flip ? "lg:order-2" : ""}`}
									>
										<p className="text-[13px] font-medium text-blue-700">{block.label}</p>
										<h3 className="mt-3 text-[1.625rem] leading-[1.15] font-semibold tracking-[-0.025em] text-balance text-zinc-950">
											{block.title}
										</h3>
										<p className="mt-3 text-pretty text-[15px]/6 text-zinc-600">{block.body}</p>
										{block.features ? (
											<>
												<p className="mt-7 text-[13px] text-zinc-500">Features</p>
												<ul className="mt-2 space-y-1.5">
													{block.features.map((feature) => (
														<li key={feature.name}>
															<PageLink
																href={feature.href}
																listed={listed(feature.href)}
																className="text-[15px] font-medium text-zinc-950"
															>
																{feature.name}
															</PageLink>
														</li>
													))}
												</ul>
											</>
										) : null}
										<p className="mt-7">
											<PageLink
												href={block.href}
												listed={listed(block.href)}
												className="inline-flex items-center gap-1.5 text-[15px] font-medium text-zinc-700"
											>
												Learn more
												<span className="sr-only"> about {block.label.toLowerCase()}</span>
												<ArrowRight className="size-3.5" aria-hidden="true" />
											</PageLink>
										</p>
									</div>
									<div className={`lg:col-span-8 ${flip ? "lg:order-1" : ""}`}>
										<div
											className={`h-full overflow-hidden rounded-[1.25rem] pt-6 sm:pt-10 ${panel.surface} ${flip ? "pr-6 sm:pr-10" : "pl-6 sm:pl-10"}`}
										>
											<div
												className={`h-full overflow-hidden bg-white ${panel.shot} ${flip ? "rounded-tr-xl" : "rounded-tl-xl"}`}
											>
												<Shot screen={block.screen} />
											</div>
										</div>
									</div>
								</div>
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
