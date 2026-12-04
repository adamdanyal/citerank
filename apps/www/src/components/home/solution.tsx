import { Link } from "@tanstack/react-router";
import { cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight } from "lucide-react";
import { ENTRY_PLAN } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { SIGN_UP_BUTTON } from "@/lib/sign-up";
import { CARD, SectionHeading } from "./ui";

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
			<div className="mx-auto max-w-6xl px-4 py-20 md:px-6 lg:py-28">
				<SectionHeading
					title="From what AI says to what you do next"
					lede="Three steps, repeated every day, so each week you are named in more answers than the week before."
				/>
				<ol className="mt-12 grid gap-5 md:grid-cols-3">
					{SOLUTION_STEPS.map((step, index) => (
						<li key={step.title} className={`p-6 ${CARD}`}>
							<span
								aria-hidden="true"
								className="inline-flex size-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white tabular-nums"
							>
								{index + 1}
							</span>
							<h3 className="mt-4 text-lg font-semibold tracking-[-0.015em] text-zinc-950">{step.title}</h3>
							<p className="mt-2 text-pretty text-[15px]/6 text-zinc-600">{step.body}</p>
						</li>
					))}
				</ol>
				<div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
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
		</section>
	);
}
