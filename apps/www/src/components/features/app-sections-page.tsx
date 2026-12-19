import { cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { AppPicture, type AppScreen } from "@/components/app-shot";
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
import { APP_GROUPS, APP_PART_COUNT, type AppSection } from "@/data/app-sections";
import type { FaqItem } from "@/lib/faqs";
import { trackEvent } from "@/lib/posthog";
import { TRIAL_BUTTON } from "@/lib/sign-up";
import { useListedPaths } from "@/lib/site-menu";

/*
 * One section of the app: its name, what it is for, and every tab inside it
 * under the tab's own name. A tab the site has a photo of can be picked, and
 * the photo beside the list follows it, as the tabs do in the app.
 */
function SectionBlock({ section }: { section: AppSection }) {
	const listed = useListedPaths();
	const [screen, setScreen] = useState<AppScreen>(section.screen);
	const shows = (candidate?: AppScreen) => candidate !== undefined && candidate === screen;

	function open(next: AppScreen) {
		setScreen(next);
		trackEvent("product_screen", { screen: next });
	}

	return (
		<article
			id={section.id}
			className="grid scroll-mt-28 grid-cols-[minmax(0,1fr)] items-start gap-x-14 gap-y-8 border-t border-zinc-200 py-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-16"
		>
			<div className="min-w-0">
				<h3 className="font-heading text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.025em] text-ink">
					{section.name}
				</h3>
				<p className={`${BODY} mt-3 max-w-[52ch] text-zinc-700`}>{section.what}</p>

				{section.parts.length > 0 ? (
					<ul className="mt-6 border-b border-zinc-200">
						{section.parts.map((part) => {
							const on = shows(part.screen);
							const more = part.href && listed(part.href) ? part.href : undefined;
							const words = (
								<>
									<span className="block text-[1rem] font-semibold text-ink">{part.name}</span>
									<span className={`${SMALL} mt-0.5 block text-pretty text-zinc-600`}>{part.what}</span>
								</>
							);
							return (
								<li key={part.name} className="border-t border-zinc-200">
									{part.screen ? (
										<button
											type="button"
											aria-pressed={on}
											onClick={() => part.screen && open(part.screen)}
											className={`-mx-3 block w-[calc(100%+1.5rem)] rounded-lg px-3 py-3.5 text-left transition-colors ${FOCUS} ${
												on ? "bg-paper-2" : "hover:bg-paper-2/60"
											}`}
										>
											{words}
										</button>
									) : (
										<div className="py-3.5">{words}</div>
									)}
									{more ? (
										<a
											href={more}
											className={`${SMALL} mb-3 inline-flex items-center gap-1 font-medium text-ink ${LINK}`}
										>
											More about {part.name}
											<ArrowRight aria-hidden="true" className="size-3.5" />
										</a>
									) : null}
								</li>
							);
						})}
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

			<div className="min-w-0 lg:sticky lg:top-28">
				<BrowserFrame url="app.citerank.com" className="shadow-[0_24px_48px_-28px_rgb(26_25_23/0.3)]!">
					<AppPicture key={screen} screen={screen} sizes="(min-width: 1024px) 720px, 92vw" />
				</BrowserFrame>
			</div>
		</article>
	);
}

/*
 * The features page: the whole app, section by section, in the order and under
 * the names of its own menu. It opens on what the page is and the box that
 * starts a free report, lists the sections to jump to, goes through each one,
 * and closes on the questions and the box again.
 */
export function AppSectionsPage({ faqs }: { faqs: FaqItem[] }) {
	const from = "marketing-page-cta";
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
							<QuickReportForm place="platform" align="start" placeholder="yourcompany.com" />
						</div>
						<p className={`${SMALL} mt-5`}>
							<a
								href={cloudSignupUrl(from)}
								onClick={() => trackEvent("signup_click", { from })}
								className={`inline-flex items-center gap-1 font-medium text-ink ${LINK}`}
							>
								{TRIAL_BUTTON}
								<ArrowRight aria-hidden="true" className="size-3.5" />
							</a>
						</p>
					</div>
					<nav aria-label="Sections of the app" className="rounded-card bg-paper-2 p-6 sm:p-8">
						<ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
							{APP_GROUPS.map((group) => (
								<li key={group.id}>
									<a href={`#${group.id}`} className={`${SMALL} font-semibold text-ink ${LINK}`}>
										{group.name}
									</a>
									<ul className="mt-2 space-y-1.5">
										{group.sections.map((section) => (
											<li key={section.id}>
												<a
													href={`#${section.id}`}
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
					id={group.id}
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
							<QuickReportForm place="platform-closing" align="start" tone="rust" placeholder="yourcompany.com" />
						</div>
					</div>
				</Page>
			</section>
		</PageShell>
	);
}
