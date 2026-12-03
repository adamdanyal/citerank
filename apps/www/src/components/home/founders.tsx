import { LinkedInMark } from "@/components/citerank/socials";
import { FOUNDERS } from "@/lib/founders";
import { CARD, SectionHeading } from "./ui";

/* The founders' own case for the product, a quote each on two cards of one size. */
export function Founders() {
	return (
		<section className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-20 md:px-6 lg:py-28">
				<SectionHeading align="center" title="Why we built CiteRank.com" />
				<div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
					{FOUNDERS.map((founder) => (
						<figure key={founder.name} className={`flex flex-col p-6 lg:p-8 ${CARD}`}>
							<blockquote className="flex-1 text-pretty text-[17px]/7 tracking-[-0.01em] text-zinc-950">
								“{founder.quote}”
							</blockquote>
							<figcaption className="mt-6 flex items-center gap-4">
								<img
									src={founder.photo}
									alt=""
									width={512}
									height={512}
									loading="lazy"
									decoding="async"
									className="size-12 shrink-0 rounded-full object-cover ring-1 ring-zinc-950/5"
								/>
								<span className="min-w-0">
									<span className="flex flex-wrap items-center gap-x-3 gap-y-1">
										<span className="text-[15px] font-semibold text-zinc-950">{founder.name}</span>
										<a
											href={founder.href}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm text-sm text-zinc-600 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-950 hover:decoration-zinc-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
										>
											<LinkedInMark />
											{founder.proof}
											<span className="sr-only"> on LinkedIn</span>
										</a>
									</span>
									<span className="mt-0.5 block text-sm text-zinc-500">{founder.role}, CiteRank.com</span>
								</span>
							</figcaption>
						</figure>
					))}
				</div>
			</div>
		</section>
	);
}
