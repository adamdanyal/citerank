import { useEffect, useState } from "react";
import { BODY, CARD, LINK, SMALL, StepRows } from "@/components/citerank/v2/kit";
import { PageHead, PanelSection } from "@/components/citerank/v2/shell";
import { QuickReportForm } from "@/components/report/quick-form";

/* Reports made so far took five to eight minutes, and one waits up to a minute for its turn. */
const USUAL_MINUTES = 7;
const USUAL_MS = USUAL_MINUTES * 60_000;
/* Past this the usual time has clearly gone, and the page says so instead of counting down. */
const LATE_MS = 9 * 60_000;

const MAKING_STEPS = [
	{ title: "We read your home page", body: "To see what you sell, and to write questions a buyer would ask about it." },
	{
		title: "We put the questions to AI",
		body: "Up to 25 questions, each asked once in ChatGPT, Gemini and Google’s AI.",
	},
	{
		title: "We count who gets named",
		body: "How often the answers name you, which competitors they name instead, and which websites they cite.",
	},
];

function useElapsed(since: string): number {
	const started = Date.parse(since);
	const [now, setNow] = useState(() => Date.now());
	useEffect(() => {
		const timer = window.setInterval(() => setNow(Date.now()), 5000);
		return () => window.clearInterval(timer);
	}, []);
	return Number.isFinite(started) ? Math.max(now - started, 0) : 0;
}

/* How far along the usual time is. It never reaches the end by the clock alone: only a finished report does that. */
function Progress({ askedAt }: { askedAt: string }) {
	const elapsed = useElapsed(askedAt);
	const late = elapsed > LATE_MS;
	const left = Math.max(Math.ceil((USUAL_MS - elapsed) / 60_000), 1);
	const share = Math.min(elapsed / USUAL_MS, 0.95);
	return (
		<div className={CARD}>
			<div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
				<p className="font-medium text-ink">
					{late ? "Taking a little longer than usual" : `About ${left} ${left === 1 ? "minute" : "minutes"} left`}
				</p>
				<p className={`${SMALL} text-zinc-600`}>A report usually takes about {USUAL_MINUTES} minutes.</p>
			</div>
			<div
				role="progressbar"
				aria-label="Your report’s progress"
				aria-valuemin={0}
				aria-valuemax={100}
				aria-valuenow={Math.round(share * 100)}
				className="mt-4 h-2 overflow-hidden rounded-full bg-paper-2"
			>
				<div
					className="h-full rounded-full bg-rust transition-[width] duration-1000 ease-linear motion-reduce:transition-none"
					style={{ width: `${Math.max(share * 100, 3)}%` }}
				/>
			</div>
			<p className={`${BODY} mt-4 text-zinc-600`}>This page shows your report by itself as soon as it is ready.</p>
		</div>
	);
}

/** The page while the report is being made: how long is left, where the link is going, and what is being done. */
export function Making({ site, askedAt, email }: { site: string; askedAt: string; email?: string }) {
	return (
		<>
			<PageHead
				title="Your report is being made"
				lede={
					email
						? `We are checking what AI says about ${site}. We will email the link to this page to ${email} when the report is ready, so you can close it and come back.`
						: `We are checking what AI says about ${site}. You can close this page and come back to the same link.`
				}
			/>
			<PanelSection>
				<Progress askedAt={askedAt} />
				<StepRows steps={MAKING_STEPS} className="mt-8" />
				<p className={`${SMALL} mt-6 text-zinc-600`}>
					While you wait,{" "}
					<a href="/platform" className={`${LINK} text-ink`}>
						see how the platform works
					</a>
					.
				</p>
			</PanelSection>
		</>
	);
}

/** A short page for a report that is not on show: its head says what happened, and the line under it what happens next. */
export function Notice({ title, lede, askAgain = false }: { title: string; lede: string; askAgain?: boolean }) {
	return (
		<>
			<PageHead title={title} lede={lede} />
			{askAgain ? (
				<PanelSection>
					<div className={`${CARD} max-w-3xl`}>
						<QuickReportForm place="report-link" align="start" />
					</div>
				</PanelSection>
			) : (
				<PanelSection>
					<p className={`${BODY} text-zinc-600`}>
						Questions? Email{" "}
						<a href="mailto:team@citerank.com" className={`${LINK} text-ink`}>
							team@citerank.com
						</a>
						.
					</p>
				</PanelSection>
			)}
		</>
	);
}
