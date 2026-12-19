import { ChevronDown } from "lucide-react";
import { type ReactNode, useId } from "react";
import { externalRel } from "@/lib/external-link";
import type { FaqItem } from "@/lib/faqs";
import { FOCUS, HEADING, LINK, PANEL, SMALL, WRAP } from "./kit";

/*
 * The questions as rows parted by hairlines. One answer is open at a time and
 * the first is open from the start; the shared name is what closes the others.
 * Every answer is in the page as sent, open or folded.
 */
export function FaqList({ items, className = "" }: { items: FaqItem[]; className?: string }) {
	const group = useId();
	return (
		<div className={className}>
			{items.map((item, index) => (
				<details
					key={item.question}
					name={group}
					open={index === 0}
					className="faq-item group border-b border-zinc-200 last:border-b-0"
				>
					<summary
						className={`flex cursor-pointer list-none items-start justify-between gap-4 rounded-md py-4 text-left text-ink select-none hover:text-zinc-700 [&::-webkit-details-marker]:hidden ${FOCUS}`}
					>
						<h3 className="min-w-0 font-sans text-[1rem] leading-6 font-medium tracking-normal text-pretty">
							{item.question}
						</h3>
						<ChevronDown
							aria-hidden="true"
							className="size-4 shrink-0 translate-y-0.5 text-zinc-600 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
						/>
					</summary>
					<p className="pb-4 text-[0.875rem] leading-5 text-pretty text-zinc-600">
						<Answer item={item} />
					</p>
				</details>
			))}
		</div>
	);
}

/* A narrow page sets its section heads small, and the stacked block keeps to that size. */
const STACKED_HEAD = "font-heading text-[1.375rem] leading-[1.2] font-semibold";

/*
 * A page's questions: the head on the left two fifths, the questions on the
 * right three. Below the wide layout, and on a page whose column is too narrow
 * for two (`stacked`), the head is centred over them.
 */
export function Faq({
	items,
	title = "Frequently asked questions",
	wrap = WRAP,
	className = "",
	stacked = false,
	after,
}: {
	items: FaqItem[];
	title?: string;
	/** The column the block keeps to, for a page whose other parts are narrower than the site's own. */
	wrap?: string;
	className?: string;
	stacked?: boolean;
	/** What follows the questions, across the whole column. */
	after?: ReactNode;
}) {
	if (items.length === 0) return null;
	return (
		<section id="questions" className={`${PANEL} scroll-mt-24 py-14 md:py-24 ${className}`}>
			<div className={wrap}>
				<div className={`grid grid-cols-1 ${stacked ? "gap-8" : "gap-12 lg:grid-cols-5 lg:gap-20"}`}>
					<div className={`min-w-0 pt-4 text-center ${stacked ? "" : "lg:col-span-2 lg:text-left"}`}>
						<h2 className={`${stacked ? STACKED_HEAD : HEADING} text-ink`}>{title}</h2>
						<p className={`${SMALL} ${stacked ? "mt-3" : "mt-8"} text-zinc-600`}>
							Something we didn’t cover? Email us at{" "}
							<a href="mailto:team@citerank.com" className={`${LINK} text-ink`}>
								team@citerank.com
							</a>
							.
						</p>
					</div>
					<FaqList items={items} className={`min-w-0 ${stacked ? "" : "lg:col-span-3"}`} />
				</div>
				{after}
			</div>
		</section>
	);
}

/* Phrases listed on the item become links inside the answer, so the text stays one string. */
function Answer({ item }: { item: FaqItem }) {
	let parts: ReactNode[] = [item.answer];
	for (const link of item.links ?? []) {
		parts = parts.flatMap((part) => {
			if (typeof part !== "string" || !part.includes(link.text)) return [part];
			const [before, ...rest] = part.split(link.text);
			const leaves = !/^[#/]/.test(link.href);
			return [
				before,
				<a
					key={link.href}
					href={link.href}
					target={leaves ? "_blank" : undefined}
					rel={leaves ? externalRel(link.href) : undefined}
					className={`${LINK} text-ink ${link.text.length <= 24 ? "whitespace-nowrap" : ""}`}
				>
					{link.text}
				</a>,
				rest.join(link.text),
			];
		});
	}
	return <>{parts}</>;
}
