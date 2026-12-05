import { Plus } from "lucide-react";
import { BODY, CARD_LIFT, HEADING, LINK, PANEL, PANEL_PAD_WIDE, Page } from "@/components/citerank/v2/kit";
import type { FeatureLink } from "@/data/features";
import type { FaqItem } from "@/lib/faqs";

/*
 * A page's questions in one narrow column, a card each. Every answer stands
 * open from the start: an answer engine that reads the page as a browser draws
 * it would miss one that began folded. A visitor can fold any of them away.
 */
export function FeatureFaq({
	items,
	title = "FAQ",
	sub = "Frequently asked questions.",
	reading,
}: {
	items: FaqItem[];
	title?: string;
	sub?: string;
	/** Pages to read on, as one small line under the questions. */
	reading?: FeatureLink[];
}) {
	if (items.length === 0) return null;
	return (
		<section id="questions" className={`${PANEL} ${PANEL_PAD_WIDE}`}>
			<Page>
				<div className="mx-auto max-w-[40rem] text-center">
					<h2 className={`${HEADING} text-ink`}>{title}</h2>
					<p className={`${BODY} mt-3 text-zinc-600`}>{sub}</p>
				</div>
				<div className="mx-auto mt-10 max-w-[40rem] space-y-4 lg:mt-12">
					{items.map((item) => (
						<details key={item.question} open className={`${CARD_LIFT} group px-5 sm:px-6`}>
							<summary className="flex cursor-pointer list-none select-none items-start justify-between gap-5 rounded-sm py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust [&::-webkit-details-marker]:hidden">
								<h3 className="text-[1.0625rem] leading-[1.4] font-medium text-ink">{item.question}</h3>
								<span
									aria-hidden="true"
									className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ink text-paper transition-transform duration-200 ease-out group-open:rotate-45"
								>
									<Plus className="size-3.5" strokeWidth={2.5} />
								</span>
							</summary>
							<p className={`${BODY} -mt-1 max-w-[62ch] pr-6 pb-6 text-zinc-600`}>{item.answer}</p>
						</details>
					))}
				</div>
				{reading?.length ? (
					<p className="mx-auto mt-12 max-w-[52rem] text-center text-[0.8125rem] leading-6 text-zinc-600 lg:mt-16">
						Read more:{" "}
						{reading.map((link, index) => (
							<span key={link.href}>
								{index > 0 ? " · " : null}
								<a href={link.href} className={`${LINK} text-zinc-700`}>
									{link.title}
								</a>
							</span>
						))}
					</p>
				) : null}
			</Page>
		</section>
	);
}
