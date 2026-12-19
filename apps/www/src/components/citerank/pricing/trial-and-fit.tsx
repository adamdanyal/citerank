import { Check, X } from "lucide-react";
import { ENTRY_PLAN, TRIAL, usd } from "@/data/product";
import { BODY, SMALL } from "../v2/kit";
import { SectionHead } from "./parts";

/* The way from the website box to the first payment, with the card in its own step. */
const STEPS: [string, string][] = [
	["Sign up free", "With Google or your email. No card. Enter your website and the app reads it."],
	["Check your setup", "Confirm the topics, questions and competitors the app suggests for your brand. Still free."],
	[
		`Start the ${TRIAL.days}-day free trial`,
		"A card is needed. Your questions are asked that day, and every day after.",
	],
	[
		`Then from ${usd(ENTRY_PLAN.monthlyUsd)} a month`,
		"Billing starts when the trial ends. Cancel before then and you pay nothing.",
	],
];

/** The trial as four numbered steps: what is free, where the card comes in, and when the first payment is. */
export function TrialSteps() {
	return (
		<div>
			<SectionHead title="How the free trial works" />
			<ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
				{STEPS.map(([lead, rest], index) => (
					<li key={lead} className="min-w-0 rounded-card bg-white p-6 ring-1 ring-zinc-200">
						<span
							aria-hidden="true"
							className="grid size-8 place-items-center rounded-lg bg-rust text-[0.875rem] font-semibold text-paper tabular-nums"
						>
							{index + 1}
						</span>
						<h3 className="mt-4 text-[1.0625rem] leading-snug font-semibold text-ink">{lead}</h3>
						<p className={`${SMALL} mt-2 text-pretty text-zinc-600`}>{rest}</p>
					</li>
				))}
			</ol>
		</div>
	);
}

const FOR = [
	"You want to know whether AI tools name your brand, and who they name instead.",
	"You want a ranked list of what to fix, with the answers behind each item.",
	"You want pages drafted for you, and you want to approve each one.",
	"You look after one brand, or several as an agency.",
];

const NOT_FOR = [
	"A promise of a place in AI answers. No tool can promise one.",
	"Running your ads. It tracks answers and helps you earn a place in them.",
	"A one-off check. Answers change daily, so tracking is daily and plans are monthly.",
];

/** Who the product suits and who it does not, said plainly, so a visitor can rule it out as well as in. */
export function FitOrNot() {
	return (
		<div>
			<SectionHead title="Who CiteRank.com is for, and who it isn’t for" />
			<div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-12">
				<div className="min-w-0 rounded-card bg-white p-6 ring-1 ring-zinc-200 sm:p-8">
					<h3 className="text-[1.0625rem] font-semibold text-ink">It is for you if</h3>
					<ul className="mt-4 space-y-3">
						{FOR.map((line) => (
							<li key={line} className={`${BODY} flex gap-3 text-zinc-700`}>
								<Check aria-hidden="true" className="mt-1 size-4.5 shrink-0 text-rust" strokeWidth={2.5} />
								<span className="min-w-0 text-pretty">{line}</span>
							</li>
						))}
					</ul>
				</div>
				<div className="min-w-0 rounded-card bg-paper-2 p-6 ring-1 ring-zinc-200 sm:p-8">
					<h3 className="text-[1.0625rem] font-semibold text-ink">It isn’t for</h3>
					<ul className="mt-4 space-y-3">
						{NOT_FOR.map((line) => (
							<li key={line} className={`${BODY} flex gap-3 text-zinc-700`}>
								<X aria-hidden="true" className="mt-1 size-4.5 shrink-0 text-zinc-500" strokeWidth={2.5} />
								<span className="min-w-0 text-pretty">{line}</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}
