import { Link } from "@tanstack/react-router";
import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import type { ReactNode } from "react";
import { trackEvent } from "@/lib/posthog";
import { TRIAL_BUTTON, TRIAL_NOTE } from "@/lib/sign-up";
import { ACTION, ACTION_QUIET, HEADING, LEAD, SMALL } from "../v2/kit";

/** The small label that stands over a section's head. */
export const LABEL_PILL =
	"w-fit rounded-full bg-white px-3 py-1 text-[0.8125rem] font-medium text-zinc-600 ring-1 ring-zinc-200";

/** A fact or a pointer worth setting apart: one or two sentences in a quiet box. */
export const NOTE_BOX =
	"mx-auto w-fit max-w-full rounded-[10px] bg-white px-4 py-3 text-center text-[0.9375rem] leading-normal text-pretty text-zinc-700 ring-1 ring-zinc-200";

/** A section's centred head: its label, the head, and at most one line under it. */
export function SectionHead({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
	return (
		<div className="mx-auto max-w-[46rem] text-center">
			<p className={`${LABEL_PILL} mx-auto`}>{label}</p>
			<h2 className={`${HEADING} mt-5 text-ink`}>{title}</h2>
			{children ? <p className={`${LEAD} mt-4 text-zinc-600`}>{children}</p> : null}
		</div>
	);
}

/** The trial button and the line that says a card is needed. The quiet button leads to the features, because this page is the prices. */
export function TrialOrFeatures({ from, centered = false }: { from: ReferralSource; centered?: boolean }) {
	return (
		<div>
			<div
				className={`flex flex-col items-stretch gap-3 sm:flex-row sm:items-center ${centered ? "sm:justify-center" : ""}`}
			>
				<a href={cloudSignupUrl(from)} onClick={() => trackEvent("signup_click", { from })} className={ACTION}>
					{TRIAL_BUTTON}
				</a>
				<Link to="/features" className={ACTION_QUIET}>
					See all features
				</Link>
			</div>
			<p className={`${SMALL} mt-4 text-balance text-zinc-600 ${centered ? "text-center" : "max-sm:text-center"}`}>
				{TRIAL_NOTE}
			</p>
		</div>
	);
}
