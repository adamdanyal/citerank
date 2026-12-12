import { cloudSignupUrl } from "@workspace/config/referrals";
import { ACTION, ACTION_QUIET, DISPLAY_S, LEAD, LINK, PILL_QUIET, SMALL } from "@/components/citerank/v2/kit";
import { REPORT_PATH } from "@/lib/report";
import { countryInSentence, STATUS, VERDICT } from "@/lib/report-card/copy";
import type { ReportCard } from "@/lib/report-card/payload";
import { dateOf, engineList, mainEngineRows } from "@/lib/report-card/rules";
import { reportPdfUrl } from "@/lib/report-view";
import { TRIAL_BUTTON, TRIAL_NOTE } from "@/lib/sign-up";
import { type Embedding, ReportFrame, type ReportPart, usePartId } from "./frame";
import { PlanPart } from "./plan";
import { QuestionsPart } from "./questions";
import { Overview, RivalsPart, SourcesPart, ToolsPart } from "./status";
import { NextPart, ValuePart } from "./value";

const PARTS: ReportPart[] = [
	{ id: "overview", label: "Overview" },
	{ id: "tools", label: "AI tools" },
	{ id: "competitors", label: "Competitors" },
	{ id: "sources", label: "Sources" },
	{ id: "questions", label: "Questions" },
	{ id: "plan", label: "Your plan" },
	{ id: "value", label: "What it’s worth" },
	{ id: "next", label: "Next step" },
];

const GET_YOURS = { href: REPORT_PATH, label: "Get your free AI report", short: "Get your report" };

/* The report's opening: its question as the head, what was asked, then the one action and the score. */
function Opening({
	card,
	action,
	pdf,
	trialNote,
	asPageHead,
}: {
	card: ReportCard;
	action: { href: string; label: string };
	pdf?: { href: string; label: string };
	trialNote: boolean;
	/** The page's own h1. Inside another page that page has one already, and this is a head under it. */
	asPageHead: boolean;
}) {
	const id = usePartId("overview");
	const Title = asPageHead ? "h1" : "h2";
	return (
		<section id={id} aria-labelledby={`${id}-head`} className="scroll-mt-32 lg:scroll-mt-24">
			<Title id={`${id}-head`} className={`${DISPLAY_S} max-w-[20ch] text-ink`}>
				{STATUS.title(card.companyName)}
			</Title>
			<p className={`${LEAD} mt-5 max-w-[62ch] text-zinc-600`}>
				{VERDICT.lede(
					engineList(mainEngineRows(card)),
					card.questionCount,
					card.audience === "readers",
					countryInSentence(card.country),
				)}
			</p>
			<ul className="mt-6 flex flex-wrap gap-2">
				<li className={PILL_QUIET}>{card.domain}</li>
				<li className={PILL_QUIET}>
					{card.country.name}, in {card.language}
				</li>
				<li className={PILL_QUIET}>{dateOf(card.generatedAt)}</li>
			</ul>
			<div className="mt-8 flex flex-wrap items-center gap-3">
				<a href={action.href} className={ACTION}>
					{action.label}
				</a>
				{pdf ? (
					<a href={pdf.href} className={ACTION_QUIET}>
						{pdf.label}
					</a>
				) : null}
			</div>
			{trialNote ? <p className={`${SMALL} mt-4 text-zinc-600`}>{TRIAL_NOTE}</p> : null}
			<div className="mt-10">
				<Overview card={card} />
			</div>
		</section>
	);
}

/**
 * A finished report, in the PDF's order: where the company stands, every
 * question, what to do first, and what it is worth.
 *
 * With an `id` it is someone's own report: the one action is the trial, and
 * the PDF is offered beside it. Without one it is the example, whose one
 * action is to get a report of your own. `embedding` draws it inside another
 * page, as the free report page shows the example.
 */
export function OnlineReport({ card, id, embedding }: { card: ReportCard; id?: string; embedding?: Embedding }) {
	const trial = {
		href: cloudSignupUrl("marketing-report"),
		label: TRIAL_BUTTON,
		short: "Start free trial",
		note: TRIAL_NOTE,
	};
	const action = id ? trial : GET_YOURS;
	const pdf = id ? { href: reportPdfUrl(id), label: "Download PDF" } : undefined;
	return (
		<ReportFrame
			parts={PARTS}
			action={action}
			extra={pdf}
			embedding={embedding}
			notice={
				id ? undefined : (
					<>
						An example report for a made-up coffee shop.{" "}
						<a href={REPORT_PATH} className={`${LINK} text-ink`}>
							Get one for your website
						</a>
					</>
				)
			}
		>
			<Opening card={card} action={action} pdf={pdf} trialNote={Boolean(id)} asPageHead={!embedding} />
			<ToolsPart card={card} />
			<RivalsPart card={card} />
			<SourcesPart card={card} />
			<QuestionsPart card={card} />
			<PlanPart card={card} />
			<ValuePart card={card} />
			<NextPart card={card} action={action} />
		</ReportFrame>
	);
}
