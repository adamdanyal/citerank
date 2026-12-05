import { Link } from "@tanstack/react-router";
import { stats } from "@/data/statistics";
import { CARD, SectionHeading } from "./ui";

/* Three figures from the site's own sourced list, each linking to the post that examines it. */
const SLUGS = ["ai-overviews-share-of-searches", "where-ai-citations-come-from", "ghost-citations"];
const FIGURES = SLUGS.map((slug) => stats.find((stat) => stat.slug === slug)).filter((stat) => stat !== undefined);

export function WhyNow() {
	return (
		<section className="border-t border-zinc-200/80 bg-zinc-50/70">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<SectionHeading
					label="Why now"
					title="Why AI answers matter now"
					lede="Buyers ask an AI tool before they open a website. If the answer does not name you, you are not on their list."
				/>
				<ul className="mt-10 grid gap-4 md:grid-cols-3">
					{FIGURES.map((stat) => (
						<li key={stat.slug} className={`flex flex-col p-6 ${CARD}`}>
							<p className="text-[2.75rem] font-semibold leading-none tracking-[-0.04em] text-zinc-950 tabular-nums">
								{stat.value}
							</p>
							<p className="mt-3 flex-1 text-pretty text-[15px]/6 text-zinc-700">{stat.claim}</p>
							<p className="mt-4 text-[13px] text-zinc-500">
								Source:{" "}
								<Link
									to="/blog/$"
									params={{ _splat: stat.slug }}
									className="font-medium text-blue-700 underline decoration-dotted underline-offset-4 hover:text-blue-800"
								>
									{stat.source}
								</Link>
							</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
