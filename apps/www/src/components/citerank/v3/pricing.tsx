import { Link } from "@tanstack/react-router";
import { TRIAL_OFFER } from "@/lib/trial";
import { LINK } from "../v2/kit";
import { PlanTable } from "../v2/pricing";
import { HEAD_GAP, LEAD, Page, SECTION, SectionHead, TEXT_2 } from "./kit";

/* The pricing page's own plan cards, so the plans look the same wherever a visitor meets them. */
export function Pricing() {
	return (
		<section id="pricing" className={SECTION}>
			<Page>
				<SectionHead title="Simple pricing">
					<p className={`${LEAD} ${TEXT_2}`}>{TRIAL_OFFER}. Cancel any time.</p>
				</SectionHead>

				<div className={HEAD_GAP}>
					<PlanTable>
						Need more?{" "}
						<a href="mailto:team@citerank.com?subject=Custom%20plan" className={`${LINK} text-ink`}>
							Email us
						</a>
						, or{" "}
						<Link to="/pricing" className={`${LINK} text-ink`}>
							compare every plan
						</Link>
						.
					</PlanTable>
				</div>
			</Page>
		</section>
	);
}
