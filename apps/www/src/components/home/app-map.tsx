import { ArrowRight } from "lucide-react";
import { APP_GROUPS } from "@/data/app-sections";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

/** Where the features page keeps a section, for a link from anywhere. */
export function sectionPath(id: string): string {
	return `/platform#section-${id}`;
}

/*
 * The whole product on one screen: every section of the app under the name its
 * own menu gives it, in the menu's groups, with a few plain words each. A card
 * opens that section on the features page.
 */
export function AppMap() {
	return (
		<section id="product" className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-10 px-4 py-16 md:px-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:py-24">
				<div className="lg:sticky lg:top-28 lg:self-start">
					<h2 className="text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-zinc-950 md:text-[2.75rem]">
						From what AI says to <span className="text-blue-600">what you do next</span>
					</h2>
					<p className="mt-4 max-w-[46ch] text-pretty text-base/7 text-zinc-600 md:text-lg/8">
						Every part of CiteRank.com, under the name you will find it by in the app.
					</p>
					<a
						href="/platform"
						className={`mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-[15px] font-medium leading-none text-zinc-950 ring-1 ring-inset ring-zinc-200 transition-colors hover:bg-zinc-50 hover:ring-zinc-300 ${FOCUS}`}
					>
						See every feature
						<ArrowRight className="size-4" aria-hidden="true" />
					</a>
				</div>

				<ol className="space-y-9">
					{APP_GROUPS.map((group, index) => (
						<li key={group.id}>
							<div className="flex items-baseline gap-3">
								<span aria-hidden="true" className="text-[12px] font-semibold text-blue-700 tabular-nums">
									0{index + 1}
								</span>
								<div>
									<h3 className="text-[17px] font-semibold text-zinc-950">{group.name}</h3>
									<p className="mt-0.5 text-sm text-zinc-600">{group.promise}</p>
								</div>
							</div>
							<ul className="mt-4 grid gap-3 sm:grid-cols-2">
								{group.sections.map((section) => (
									<li key={section.id} className="min-w-0">
										<a
											href={sectionPath(section.id)}
											className={`group flex h-full flex-col rounded-[14px] bg-white p-4 shadow-card ring-1 ring-zinc-200/70 transition-[box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:ring-zinc-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${FOCUS}`}
										>
											<span className="flex items-center justify-between gap-3 text-[15px] font-semibold text-zinc-950">
												{section.name}
												<ArrowRight
													aria-hidden="true"
													className="size-4 shrink-0 text-zinc-400 transition-colors group-hover:text-blue-700"
												/>
											</span>
											<span className="mt-1 text-[13.5px]/5 text-pretty text-zinc-600">{section.short}</span>
										</a>
									</li>
								))}
							</ul>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
