import { BODY, CARD, PILL_QUIET, SMALL, StepDisc, SUBHEAD } from "@/components/citerank/v2/kit";
import { list, PLAN } from "@/lib/report-card/copy";
import type { ReportCard } from "@/lib/report-card/payload";
import { examplePrompt, findings, targetGroups } from "@/lib/report-card/rules";
import { Part } from "./frame";
import { CardHead, Note } from "./parts";

/* What the report found, each with the first thing to do about it, then the sites worth getting onto and how the work is done. */
export function PlanPart({ card }: { card: ReportCard }) {
	const found = findings(card);
	const { groups, leftOut } = targetGroups(card);
	const prompt = examplePrompt(card);
	return (
		<Part id="plan" title={PLAN.title} lede={PLAN.subtitle(card.companyName)}>
			<ol className="space-y-5">
				{found.map((finding, index) => (
					<li key={finding.title} className={`${CARD} grid gap-x-10 gap-y-5 lg:grid-cols-2 print:grid-cols-2`}>
						<div className="min-w-0">
							<h3 className={`${SUBHEAD} flex items-start gap-3 text-ink`}>
								<StepDisc step={index + 1} />
								<span className="min-w-0 [overflow-wrap:anywhere]">{finding.title}</span>
							</h3>
							<p className={`${BODY} mt-3 text-zinc-600 lg:pl-10 print:pl-10`}>{finding.detail}</p>
						</div>
						<div className="min-w-0 max-lg:border-t max-lg:border-zinc-200 max-lg:pt-5 lg:border-l lg:border-zinc-200 lg:pl-10 print:border-t-0! print:border-l print:pt-0! print:pl-10">
							<p className={`${BODY} text-ink`}>
								<span className="font-medium">{PLAN.weekOne}:</span> {finding.week}
							</p>
							<p className="mt-4">
								<span className={PILL_QUIET}>
									{PLAN.inProduct}: {PLAN.feature[finding.feature]}
								</span>
							</p>
						</div>
					</li>
				))}
			</ol>

			{groups.length > 0 ? (
				<div className={`${CARD} mt-8`}>
					<CardHead title={PLAN.targetsTitle}>{PLAN.targetsSub}</CardHead>
					<div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-5 print:grid-cols-5">
						{groups.map((group) => (
							<div key={group.kind} className="min-w-0">
								<h4 className={`${SMALL} font-medium text-ink`}>{PLAN.targetKind[group.kind]}</h4>
								{group.sites.length === 0 ? (
									<p className={`${SMALL} mt-2 text-zinc-600`}>{PLAN.targetsNone}</p>
								) : (
									<ul className="mt-2 space-y-1">
										{group.sites.map((site) => (
											<li key={site.domain} className={`${SMALL} text-zinc-700`}>
												<span className="[overflow-wrap:anywhere] text-ink">{site.domain}</span>
												<span className="block text-zinc-600">{PLAN.targetAnswers(site.answers)}</span>
											</li>
										))}
									</ul>
								)}
							</div>
						))}
					</div>
					{leftOut.length > 0 ? <Note className="mt-6">{PLAN.targetsLeftOut(list(leftOut.slice(0, 4)))}</Note> : null}
				</div>
			) : null}

			<h3 className={`${SUBHEAD} mt-12 text-ink`}>{PLAN.howTitle}</h3>
			<div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-5 xl:grid-cols-2 print:grid-cols-2">
				<div className={CARD}>
					<CardHead title={PLAN.approveTitle}>{PLAN.approveBody}</CardHead>
				</div>
				<div className={CARD}>
					<CardHead title={PLAN.autoTitle}>{PLAN.autoBody}</CardHead>
				</div>
			</div>

			{prompt ? (
				<figure className="mt-8">
					<figcaption className="text-zinc-600">{PLAN.examplePrompt}</figcaption>
					<blockquote className="mt-2 font-mono text-[1rem] leading-relaxed text-ink">“{prompt}”</blockquote>
				</figure>
			) : null}
		</Part>
	);
}
