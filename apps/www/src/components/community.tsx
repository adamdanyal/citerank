import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";

const BUTTON =
	"inline-flex h-8 items-center gap-2 rounded-md px-3 text-sm font-medium leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

/* Where a visitor with a question goes: the people who run the product, by email, or a call about the done-for-you work. */
export function Community() {
	return (
		<section id="talk-to-us" className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<div className="relative overflow-hidden rounded-2xl bg-blue-600/[0.04] px-6 py-12 ring-1 ring-blue-600/25 md:px-12 lg:py-16">
					{/* Below lg the text is centered, so one faint mark sits centered behind it instead of the scattered set. */}
					<div
						aria-hidden="true"
						className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600/[0.07] lg:hidden"
					>
						<MessageCircle className="size-64" strokeWidth={1.25} />
					</div>
					<div
						aria-hidden="true"
						className="pointer-events-none absolute -right-10 top-1/2 hidden -translate-y-1/2 text-blue-600/10 lg:block"
					>
						<MessageCircle className="size-[22rem]" strokeWidth={1} />
					</div>
					<div
						aria-hidden="true"
						className="pointer-events-none absolute right-[28%] top-10 hidden text-blue-600/5 lg:block"
					>
						<MessageCircle className="size-28 -rotate-12" strokeWidth={1.25} />
					</div>
					<div
						aria-hidden="true"
						className="pointer-events-none absolute bottom-10 right-[44%] hidden text-blue-600/5 lg:block"
					>
						<MessageCircle className="size-20 rotate-[15deg]" strokeWidth={1.25} />
					</div>

					<div className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
						<h2 className="max-w-[20ch] text-4xl font-semibold leading-[1.05] tracking-tight text-balance text-zinc-950 md:text-5xl">
							Talk to us
						</h2>
						<p className="mt-5 max-w-[58ch] text-pretty text-zinc-600 md:text-lg">
							Questions, or want it done for you? The team that runs CiteRank.com answers by email or chat.
						</p>
						<div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
							<a
								href="mailto:team@citerank.com"
								className={`${BUTTON} bg-blue-600 text-white ring-1 ring-blue-600 hover:bg-blue-700`}
							>
								<Mail className="size-4" aria-hidden="true" />
								Email us
							</a>
							<Link
								to="/off-site-aeo"
								className={`${BUTTON} bg-white text-zinc-900 ring-1 ring-zinc-200 hover:bg-zinc-50 hover:ring-zinc-300`}
							>
								Have it done for you
								<ArrowRight className="size-3.5" aria-hidden="true" />
							</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
