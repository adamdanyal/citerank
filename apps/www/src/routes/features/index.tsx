import { createFileRoute, Link } from "@tanstack/react-router";
import { cloudSignupUrl } from "@workspace/config/referrals";
import { ACTION, ACTION_QUIET, BODY, LINK, LinkCards, PanelHead, SMALL, SoonTag } from "@/components/citerank/v2/kit";
import { PageHead, PageShell, PanelSection } from "@/components/citerank/v2/shell";
import { featurePath } from "@/components/features";
import { FeatureClosing } from "@/components/features/sections";
import { FEATURE_GROUPS, productFeatures } from "@/data/features";
import { TOOL_COUNT } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { breadcrumbJsonLd, canonicalUrl, itemListJsonLd, ogMeta } from "@/lib/seo";
import { TRIAL_BUTTON, TRIAL_NOTE } from "@/lib/sign-up";

const FROM = "marketing-features-hero";
const title = "Features: AI Visibility Analytics, Actions and Agents · CiteRank.com";
const description = `What CiteRank.com does: AI visibility analytics, a ranked action list, a site audit, a content editor with an agent, chat, and trackers for ${TOOL_COUNT} AI tools.`;

export const Route = createFileRoute("/features/")({
	/* The head reads loader data so the feature catalog stays out of the client entry bundle. */
	loader: () => ({
		groups: FEATURE_GROUPS.map((group) => ({
			heading: group.heading,
			lede: group.lede,
			items: productFeatures
				.filter((feature) => feature.group === group.key)
				.map((feature) => ({
					href: featurePath(feature.slug),
					title: feature.name,
					body: feature.summary,
					soon: Boolean(feature.soon),
				})),
		})),
		/* The list search engines are given names what works today, so a tool that is not running yet is left out of it. */
		items: productFeatures
			.filter((feature) => !feature.soon)
			.map((f) => ({ name: f.name, path: featurePath(f.slug), description: f.summary })),
	}),
	head: ({ loaderData }) => ({
		meta: [
			{ title },
			{ name: "description", content: description },
			...ogMeta({ title, description, path: "/features" }),
		],
		links: [{ rel: "canonical", href: canonicalUrl("/features") }],
		scripts: [
			breadcrumbJsonLd([
				{ name: "Home", path: "/" },
				{ name: "Features", path: "/features" },
			]),
			itemListJsonLd(loaderData?.items ?? []),
		],
	}),
	component: FeaturesPage,
});

function FeaturesPage() {
	const { groups } = Route.useLoaderData();
	const signupUrl = cloudSignupUrl(FROM);
	return (
		<PageShell>
			<PageHead
				title="Everything CiteRank.com does"
				lede="From the first tracked question to the published page, in the order you would use it."
			>
				<div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
					<a href={signupUrl} onClick={() => trackEvent("signup_click", { from: FROM })} className={ACTION}>
						{TRIAL_BUTTON}
					</a>
					<Link to="/pricing" className={ACTION_QUIET}>
						See pricing
					</Link>
				</div>
				<p className={`${SMALL} mt-4 flex flex-wrap gap-x-6 gap-y-2 text-zinc-600`}>
					<span>{TRIAL_NOTE}</span>
					<a href="/platform" className={`${LINK} text-zinc-700`}>
						Platform overview
					</a>
				</p>
			</PageHead>

			{groups.map((group) => (
				<PanelSection key={group.heading}>
					<PanelHead title={group.heading}>
						<p className={`${BODY} text-zinc-600`}>{group.lede}</p>
					</PanelHead>
					<LinkCards
						className="mt-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3"
						items={group.items.map((item) => ({
							href: item.href,
							body: item.body,
							title: item.soon ? (
								<>
									{item.title}
									<SoonTag className="ml-1" />
								</>
							) : (
								item.title
							),
						}))}
					/>
				</PanelSection>
			))}

			<FeatureClosing />
		</PageShell>
	);
}
