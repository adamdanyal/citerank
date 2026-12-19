import type { ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, ChevronRight } from "lucide-react";
import { type ReactNode, useState } from "react";
import { AppPicture } from "@/components/app-shot";
import { Faq } from "@/components/citerank/v2/faq";
import {
	BODY,
	DISPLAY_S,
	FOCUS,
	HEADING,
	LEAD,
	LINK,
	PANEL,
	PANEL_PAD,
	PANEL_TINT,
	Page,
	SMALL,
	SUBHEAD,
} from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { BrowserFrame } from "@/components/home/ui";
import { QuickReportForm } from "@/components/report/quick-form";
import { APP_GROUPS, APP_PART_COUNT, type AppPart, type AppSection } from "@/data/app-sections";
import type { FaqItem } from "@/lib/faqs";
import { trackEvent } from "@/lib/posthog";
import { useListedPaths } from "@/lib/site-menu";

/*
 * One tab in a section's list. Every row is a button of the same kind: the
 * one that is picked carries the brand's mark, and on a narrow screen its
 * picture opens right under it.
 */
function TabRow({
	item,
	on,
	onPick,
	more,
	picture,
}: {
	item: AppPart;
	on: boolean;
	onPick: () => void;
	/** The tab's own page on the site, where it has one. */
	more?: string;
	picture: ReactNode;
}) {
	return (
		<li className="border-t border-zinc-200">
			<button
				type="button"
				aria-pressed={on}
				onClick={onPick}
				className={`group -mx-3 flex w-[calc(100%+1.5rem)] items-start gap-3 rounded-lg px-3 py-3.5 text-left transition-colors ${FOCUS} ${
					on ? "bg-paper-2" : "hover:bg-paper-2/60"
				}`}
			>
				<span
					aria-hidden="true"
					className={`mt-1 h-5 w-[3px] shrink-0 rounded-full transition-colors ${
						on ? "bg-rust" : "bg-zinc-200 group-hover:bg-zinc-400"
					}`}
				/>
				<span className="min-w-0 flex-1">
					<span className="block text-[1rem] font-semibold text-ink">{item.name}</span>
					<span className={`${SMALL} mt-0.5 block text-pretty text-zinc-600`}>{item.what}</span>
				</span>
				<ChevronRight
					aria-hidden="true"
					className={`mt-1 size-4 shrink-0 transition-colors max-lg:rotate-90 ${
						on ? "text-rust" : "text-zinc-400 group-hover:text-ink"
					}`}
				/>
			</button>
			{on ? <div className="pt-1 pb-4 lg:hidden">{picture}</div> : null}
			{more ? (
				<a href={more} className={`${SMALL} mb-3 ml-3 inline-flex items-center gap-1 font-medium text-ink ${LINK}`}>
					More about {item.name}
					<ArrowRight aria-hidden="true" className="size-3.5" />
				</a>
			) : null}
		</li>
	);
}

/*
 * One section of the app: its name, what it is for, and every tab inside it
 * under the tab's own name. Every tab is picked the same way: its row lights
 * up and the app's own screen for it shows, beside the list on a wide screen
 * and under the row on a narrow one, as the tabs do in the app.
 */
function SectionBlock({ section }: { section: AppSection }) {
	const listed = useListedPaths();
	const [picked, setPicked] = useState(0);
	const part = section.parts[picked];
	const screen = part?.screen ?? section.screen;

	function pick(index: number) {
		setPicked(index);
		trackEvent("product_screen", { screen: section.parts[index]?.screen ?? section.screen });
	}

	const picture = (sizes: string) => (
		<BrowserFrame url="app.citerank.com" className="shadow-[0_24px_48px_-28px_rgb(26_25_23/0.3)]!">
			<AppPicture key={screen} screen={screen} sizes={sizes} />
		</BrowserFrame>
	);

	return (
		<article
			id={`section-${section.id}`}
			className="grid scroll-mt-28 grid-cols-[minmax(0,1fr)] items-start gap-x-14 gap-y-8 border-t border-zinc-200 py-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-16"
		>
			<div className="min-w-0">
				<h3 className="font-heading text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.025em] text-ink">
					{section.name}
				</h3>
				<p className={`${BODY} mt-3 max-w-[52ch] text-zinc-700`}>{section.what}</p>

				{section.parts.length > 0 ? (
					<ul className="mt-6 border-b border-zinc-200">
						{section.parts.map((item, index) => (
							<TabRow
								key={item.name}
								item={item}
								on={index === picked}
								onPick={() => pick(index)}
								more={item.href && listed(item.href) ? item.href : undefined}
								picture={picture("92vw")}
							/>
						))}
					</ul>
				) : null}

				<p className={`${SMALL} mt-5 flex flex-wrap gap-x-6 gap-y-2`}>
					{section.href && listed(section.href) ? (
						<a href={section.href} className={`inline-flex items-center gap-1 font-medium text-ink ${LINK}`}>
							More about {section.name}
							<ArrowRight aria-hidden="true" className="size-3.5" />
						</a>
					) : null}
					<a href={section.docs} className={`inline-flex items-center gap-1 font-medium text-ink ${LINK}`}>
						Read the guide
						<ArrowRight aria-hidden="true" className="size-3.5" />
					</a>
				</p>
			</div>

			<div className={`min-w-0 lg:sticky lg:top-28 ${part ? "max-lg:hidden" : ""}`}>
				{picture("(min-width: 1024px) 720px, 92vw")}
				{part ? (
					<p aria-live="polite" className={`${SMALL} mt-3 text-center text-zinc-600`}>
						{section.name} › {part.name}
					</p>
				) : null}
			</div>
		</article>
	);
}

/*
 * The features page: the whole app, section by section, in the order and under
 * the names of its own menu. It opens on what the page is and the box that
 * starts sign-up, lists the sections to jump to, goes through each one,
 * and closes on the questions and the box again.
 */
export function AppSectionsPage({ faqs }: { faqs: FaqItem[] }) {
	const from: ReferralSource = "marketing-page-cta";
	return (
		<PageShell>
			<section className={`${PANEL} pt-10 pb-10 sm:pt-14 lg:pt-20 lg:pb-14`}>
				<Page className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
					<div className="min-w-0">
						<h1 className={`${DISPLAY_S} max-w-[15em] text-ink`}>Every part of CiteRank.com, in plain words</h1>
						<p data-speakable className={`${LEAD} mt-6 max-w-[52ch] text-zinc-600`}>
							All {APP_PART_COUNT} sections and tabs of the app, under the names you will find them by, with what each
							one is for.
						</p>
						<div className="mt-9 w-full max-w-[36rem]">
							<QuickReportForm place="platform" align="start" source={from} />
						</div>
					</div>
					<nav aria-label="Sections of the app" className="rounded-card bg-paper-2 p-6 sm:p-8">
						<ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
							{APP_GROUPS.map((group) => (
								<li key={group.id}>
									<a href={`#group-${group.id}`} className={`${SMALL} font-semibold text-ink ${LINK}`}>
										{group.name}
									</a>
									<ul className="mt-2 space-y-1.5">
										{group.sections.map((section) => (
											<li key={section.id}>
												<a
													href={`#section-${section.id}`}
													className={`${SMALL} rounded-sm text-zinc-700 transition-colors hover:text-rust ${FOCUS}`}
												>
													{section.name}
												</a>
											</li>
										))}
									</ul>
								</li>
							))}
						</ul>
					</nav>
				</Page>
			</section>

			{APP_GROUPS.map((group, index) => (
				<section
					key={group.id}
					id={`group-${group.id}`}
					className={`${index % 2 === 1 ? PANEL_TINT : PANEL} scroll-mt-24 ${PANEL_PAD}`}
				>
					<Page>
						<h2 className={`${HEADING} text-ink`}>{group.name}</h2>
						<p className={`${SUBHEAD} mt-3 font-normal text-zinc-600`}>{group.promise}</p>
						<div className="mt-8">
							{group.sections.map((section) => (
								<SectionBlock key={section.id} section={section} />
							))}
						</div>
					</Page>
				</section>
			))}

			<Faq items={faqs} />

			<section className={`${PANEL} ${PANEL_PAD}`}>
				<Page>
					<div className="rounded-card bg-rust px-6 py-12 text-paper sm:px-10 lg:px-14 lg:py-16">
						<h2 className={`${HEADING} max-w-[16ch]`}>Is AI recommending your brand?</h2>
						<p className={`${BODY} mt-5 max-w-[44ch]`}>
							Enter your website and see what ChatGPT, Gemini and Google’s AI say about you.
						</p>
						<div className="mt-8 max-w-[36rem]">
							<QuickReportForm place="platform-closing" align="start" tone="rust" source={from} />
						</div>
					</div>
				</Page>
			</section>
		</PageShell>
	);
}
