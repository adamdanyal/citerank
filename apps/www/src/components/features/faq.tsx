import { Faq } from "@/components/citerank/v2/faq";
import { LINK } from "@/components/citerank/v2/kit";
import type { FeatureLink } from "@/data/features";
import type { FaqItem } from "@/lib/faqs";

/* A feature page's questions, then the pages to read on as one small line. */
export function FeatureFaq({ items, reading }: { items: FaqItem[]; reading?: FeatureLink[] }) {
	return (
		<Faq
			items={items}
			after={
				reading?.length ? (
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
				) : null
			}
		/>
	);
}
