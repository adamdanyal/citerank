import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { cloudSignupUrl } from "@workspace/config/referrals";
import { Search } from "lucide-react";
import { appIconId } from "@/components/citerank/v2/app-logo";
import { Closing } from "@/components/citerank/v2/closing";
import { Faq } from "@/components/citerank/v2/faq";
import {
	ACTION,
	ACTION_QUIET,
	BODY,
	CARD,
	LEAD,
	PANEL,
	PANEL_PAD,
	PANEL_PAD_TIGHT,
	Page,
	PanelHead,
	SMALL,
	StepRows,
	SUBHEAD,
} from "@/components/citerank/v2/kit";
import { Pricing } from "@/components/citerank/v2/pricing";
import { PageShell } from "@/components/citerank/v2/shell";
import { HowItWorks } from "@/components/citerank/v3/how-it-works";
import { EngineIcon } from "@/components/home/engines";
import { Hero } from "@/components/home/hero";
import { LABEL } from "@/components/pillar";
import { type AeoVertical, aeoHeadline, aeoVerticals, getAeoVertical } from "@/data/aeo-verticals";
import { PRODUCT_PLANS, planTools, STARTER_PLAN, TOP_PLAN, toolNames, usd } from "@/data/product";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, howToJsonLd, itemListJsonLd, ogMeta } from "@/lib/seo";
import { SIGN_UP_BUTTON } from "@/lib/sign-up";

export const Route = createFileRoute("/aeo-for/$slug")({
	loader: ({ params }) => {
		const v = getAeoVertical(params.slug);
		if (!v) throw notFound();
		const others = aeoVerticals.filter((x) => x.slug !== v.slug);
		/* The head reads these so the vertical data stays out of the client entry bundle. */
		return {
			vertical: v,
			others,
			headline: aeoHeadline(v),
			otherItems: others.map((o) => ({ name: aeoHeadline(o), path: `/aeo-for/${o.slug}`, description: o.short })),
		};
	},
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const { vertical: v, headline, otherItems } = loaderData;
		const title = v.metaTitle ?? `${headline}: Track AI Visibility · CiteRank.com`;
		const description = v.metaDescription ?? v.short;
		const path = `/aeo-for/${v.slug}`;
		return {
			meta: [{ title }, { name: "description", content: description }, ...ogMeta({ title, description, path })],
			links: [{ rel: "canonical", href: canonicalUrl(path) }],
			scripts: [
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "AEO by industry", path: "/aeo-for" },
					{ name: headline, path },
				]),
				faqJsonLd(v.faqs),
				howToJsonLd({
					name: `How to improve AI visibility for ${v.audience}`,
					description: v.short,
					steps: v.plays.map((play) => ({ name: play.name, text: play.text })),
				}),
				itemListJsonLd(otherItems),
			],
		};
	},
	component: VerticalPage,
});

const FROM = "marketing-aeo-for-hero";

/* One mark for each maker among the top plan's AI tools. Google's two search answers share a mark, so the second is left out. */
const PROMPT_ENGINES = planTools(TOP_PLAN)
	.flatMap((tool) => (tool.icon ? [{ name: tool.label, iconId: appIconId(tool.icon) }] : []))
	.filter((engine, index, engines) => engines.findIndex((other) => other.iconId === engine.iconId) === index);

function capitalize(s: string) {
	return s.charAt(0).toUpperCase() + s.slice(1);
}

function Prompts({ vertical }: { vertical: AeoVertical }) {
	const [lead, ...rest] = vertical.intro;
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
				<div className="min-w-0 lg:col-span-6">
					<PanelHead title="Your buyers are asking AI. Is it naming you?">
						<p className={`${LEAD} text-zinc-600`}>{lead}</p>
					</PanelHead>
					<div className={`${BODY} mt-6 max-w-[56ch] space-y-4 text-zinc-600`}>
						{rest.map((p) => (
							<p key={p.slice(0, 32)}>{p}</p>
						))}
					</div>
				</div>
				<div className="min-w-0 lg:col-span-6">
					<div className={CARD}>
						<p className={LABEL}>Prompts {vertical.audience} should track</p>
						<ul className="mt-4 space-y-2.5">
							{vertical.examplePrompts.map((p) => (
								<li key={p} className="flex items-center gap-3 rounded-xl bg-paper px-4 py-3 text-ink">
									<Search className="size-4 shrink-0 text-zinc-400" aria-hidden="true" />
									<span className={`${BODY} min-w-0 flex-1 [overflow-wrap:anywhere] sm:truncate`}>{p}</span>
								</li>
							))}
						</ul>
						<div
							className={`${SMALL} mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-zinc-200 pt-4 text-zinc-600`}
						>
							Asked once a day in
							<ul className="flex items-center gap-1.5" aria-label="Engines">
								{PROMPT_ENGINES.map((e) => (
									<li
										key={e.name}
										title={e.name}
										className="inline-flex size-7 items-center justify-center rounded-lg bg-paper"
									>
										<EngineIcon iconId={e.iconId} className="size-3.5" />
										<span className="sr-only">{e.name}</span>
									</li>
								))}
							</ul>
							and more
						</div>
					</div>
				</div>
			</Page>
		</section>
	);
}

function Playbook({ vertical }: { vertical: AeoVertical }) {
	const signupUrl = cloudSignupUrl(FROM);
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<PanelHead title={`The AEO checklist for ${vertical.audience}`} className="max-w-[46rem]">
					<p className={`${LEAD} text-zinc-600`}>
						What gets a brand named in AI answers in your category, and where CiteRank.com shows you the content gaps.
					</p>
				</PanelHead>
				<StepRows className="mt-12" steps={vertical.plays.map((play) => ({ title: play.name, body: play.text }))} />

				<div className="mt-10 flex flex-col gap-6 rounded-card bg-paper-2 p-6 ring-1 ring-zinc-200 sm:p-8 md:flex-row md:items-center md:justify-between">
					<div className="max-w-[60ch]">
						<h3 className={`${SUBHEAD} text-ink`}>Where CiteRank.com fits</h3>
						<p className={`${BODY} mt-2 text-zinc-600`}>{vertical.fit}</p>
					</div>
					<div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
						<a href={signupUrl} className={ACTION}>
							{SIGN_UP_BUTTON}
						</a>
						<Link to="/pricing" className={ACTION_QUIET}>
							See pricing
						</Link>
					</div>
				</div>
			</Page>
		</section>
	);
}

function OtherIndustries({ others }: { others: AeoVertical[] }) {
	return (
		<section className={`${PANEL} ${PANEL_PAD_TIGHT}`}>
			<Page>
				<p className={LABEL}>CiteRank.com for other industries</p>
				<ul className="mt-5 flex flex-wrap gap-2.5">
					{others.map((o) => (
						<li key={o.slug}>
							<a
								href={`/aeo-for/${o.slug}`}
								className="inline-flex h-11 items-center rounded-[10px] bg-paper-2 px-5 text-[0.9375rem] whitespace-nowrap text-ink ring-1 ring-zinc-200 transition-[box-shadow] duration-200 hover:ring-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust"
							>
								{capitalize(o.audience)}
							</a>
						</li>
					))}
				</ul>
			</Page>
		</section>
	);
}

function VerticalPage() {
	const { vertical, others } = Route.useLoaderData() as {
		vertical: AeoVertical;
		others: AeoVertical[];
	};
	const plan = PRODUCT_PLANS.find((entry) => entry.key === vertical.plan) ?? STARTER_PLAN;
	const tools = planTools(plan);
	const platforms = tools.length <= 2 ? toolNames(tools) : `${tools.length} AI tools`;
	return (
		<PageShell>
			<Hero title={aeoHeadline(vertical)} lede={vertical.short} from={FROM} start="button" />
			<Prompts vertical={vertical} />
			<Playbook vertical={vertical} />
			<HowItWorks />
			<Pricing
				lede={`We recommend ${plan.name} for ${vertical.audience}: ${plan.prompts} prompts on ${platforms}, checked ${plan.checked === "daily" ? "once a day" : "every 7 days"}, for ${usd(plan.monthlyUsd)}/mo.`}
				recommended={{ plan: vertical.plan, label: `Best for ${vertical.audience}` }}
			/>
			<Faq items={vertical.faqs} />
			<Closing from="marketing-aeo-for-closing" />
			<OtherIndustries others={others} />
		</PageShell>
	);
}
