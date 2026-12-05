import { Link } from "@tanstack/react-router";
import { cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight } from "lucide-react";
import { SAMPLE_BRAND_NOTE } from "@/components/app-shot";
import { ENTRY_PLAN } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { SIGN_UP_BUTTON } from "@/lib/sign-up";
import { CARD, ExampleTag, SectionHeading } from "./ui";

const FROM = "marketing-page-cta";

export const SOLUTION_STEPS = [
	{
		title: "Find the questions",
		body: "CiteRank.com reads your website and suggests the questions your buyers ask AI. You pick the ones to follow.",
	},
	{
		title: "Track the answers",
		body: "Every day it asks each AI tool and records who was named, what was said about you and which pages were quoted.",
	},
	{
		title: "Do the work",
		body: "Changes turn into a short list of actions. An AI agent drafts the page or the fix, and nothing goes out until you approve it.",
	},
];

export function Solution() {
	return (
		<section id="how-it-works" className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 px-4 py-20 md:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-28">
				<figure className="min-w-0 max-lg:order-last">
					<img
						src="/product/detail-platforms.webp"
						width={1180}
						height={590}
						alt="A detail of the mentions screen: mentions, rate and tone for each AI tool"
						loading="lazy"
						decoding="async"
						className={`block aspect-[2/1] w-full object-cover object-left-top ${CARD}`}
					/>
					<figcaption className="mt-4">
						<ExampleTag>{SAMPLE_BRAND_NOTE}</ExampleTag>
					</figcaption>
				</figure>
				<div className="min-w-0">
					<SectionHeading
						label="How it works"
						title="From what AI says to what you do next"
						lede="Three steps, repeated every day, so each week you are named in more answers than the week before."
					/>
					<ol className="mt-8 space-y-5">
						{SOLUTION_STEPS.map((step, index) => (
							<li key={step.title} className="flex gap-4">
								<span
									aria-hidden="true"
									className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white tabular-nums"
								>
									{index + 1}
								</span>
								<div className="min-w-0">
									<h3 className="text-base font-semibold tracking-[-0.01em] text-zinc-950">{step.title}</h3>
									<p className="mt-1 text-pretty text-[15px]/6 text-zinc-600">{step.body}</p>
								</div>
							</li>
						))}
					</ol>
					<div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
						<a
							href={cloudSignupUrl(FROM)}
							onClick={() => trackEvent("signup_click", { from: FROM })}
							className="inline-flex h-11 items-center gap-2 rounded-lg bg-blue-600 px-5 text-[15px] font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
						>
							{SIGN_UP_BUTTON}
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
						<Link
							to="/pricing"
							className="text-[15px] font-medium text-blue-700 underline decoration-dotted underline-offset-4 hover:text-blue-800"
						>
							See plans from ${ENTRY_PLAN.monthlyUsd} a month
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
