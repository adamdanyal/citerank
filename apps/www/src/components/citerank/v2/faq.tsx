import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { externalRel } from "@/lib/external-link";
import type { FaqItem } from "@/lib/faqs";
import { BODY, CARD_LIFT, HEADING, LINK, PANEL, PANEL_PAD, Page, PanelHead, WRAP } from "./kit";

/*
 * The first answer stands open and the rest are folded, as on every FAQ list
 * of the site. Every answer is in the page's source and in its FAQ data
 * whether it is open or not.
 */
export function Faq({
	items,
	title = "Frequently asked questions",
	wrap = WRAP,
}: {
	items: FaqItem[];
	title?: string;
	/** The column the block keeps to, for a page whose other parts are narrower than the site's own. */
	wrap?: string;
}) {
	if (items.length === 0) return null;
	return (
		<section id="questions" className={`${PANEL} ${PANEL_PAD}`}>
			<div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:gap-8`}>
				<div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
					<PanelHead title={title}>
						<p className={`${BODY} text-zinc-600`}>
							Something we didn’t cover? Email us at{" "}
							<a href="mailto:team@citerank.com" className={`${LINK} text-ink`}>
								team@citerank.com
							</a>
							.
						</p>
					</PanelHead>
				</div>
				<div className="border-b border-zinc-200 lg:col-span-8">
					{items.map((item, index) => (
						<details key={item.question} open={index === 0} className="group border-t border-zinc-200">
							<summary className="flex cursor-pointer list-none select-none items-start justify-between gap-6 rounded-sm py-6 text-[1.125rem] leading-[1.4] font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust [&::-webkit-details-marker]:hidden">
								{item.question}
								<Plus
									aria-hidden="true"
									className="mt-0.5 size-5 shrink-0 text-zinc-500 transition-transform duration-200 ease-out group-open:rotate-45"
								/>
							</summary>
							<p className={`${BODY} max-w-[66ch] pb-7 text-zinc-600`}>
								<Answer item={item} />
							</p>
						</details>
					))}
				</div>
			</div>
		</section>
	);
}

/*
 * The same questions for a page that closes on them: a centred head over one
 * narrow column of white cards, each answer folded under its question. The
 * answers are in the page as sent, so they are read with scripting off.
 */
export function FaqFolded({ items }: { items: FaqItem[] }) {
	if (items.length === 0) return null;
	return (
		<section id="questions" className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<div className="text-center">
					<h2 className={`${HEADING} text-ink`}>FAQ</h2>
					<p className={`${BODY} mt-3 text-zinc-600`}>Frequently asked questions.</p>
				</div>
				<div className="mx-auto mt-10 flex max-w-[40rem] flex-col gap-4">
					{items.map((item, index) => (
						<details key={item.question} open={index === 0} className={`group ${CARD_LIFT}`}>
							<summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-card py-4 pr-5 pl-6 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust [&::-webkit-details-marker]:hidden">
								<h3 className="font-sans text-[1.0625rem] leading-7 font-medium tracking-normal text-pretty text-ink">
									{item.question}
								</h3>
								<span
									aria-hidden="true"
									className="grid size-7 shrink-0 place-items-center rounded-full bg-rust text-white transition-transform duration-200 ease-out group-open:rotate-45 motion-reduce:transition-none"
								>
									<Plus className="size-4" strokeWidth={2.5} />
								</span>
							</summary>
							<p className={`${BODY} max-w-[60ch] pr-12 pb-5 pl-6 text-zinc-600`}>
								<Answer item={item} />
							</p>
						</details>
					))}
				</div>
			</Page>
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
