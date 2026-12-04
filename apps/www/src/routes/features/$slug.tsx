import { createFileRoute, notFound } from "@tanstack/react-router";
import { featurePath } from "@/components/features";
import { FeaturePageView } from "@/components/features/sections";
import { shownPage } from "@/components/features/shown";
import { getProductFeature } from "@/data/features";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta } from "@/lib/seo";

export const Route = createFileRoute("/features/$slug")({
	loader: ({ params }) => {
		const feature = getProductFeature(params.slug);
		if (!feature) throw notFound();
		return {
			page: shownPage(feature),
			meta: {
				slug: feature.slug,
				name: feature.name,
				title: feature.metaTitle,
				description: feature.metaDescription,
			},
		};
	},
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const { meta, page } = loaderData;
		const path = featurePath(meta.slug);
		return {
			meta: [
				{ title: meta.title },
				{ name: "description", content: meta.description },
				...ogMeta({ title: meta.title, description: meta.description, path, label: "Features" }),
			],
			links: [{ rel: "canonical", href: canonicalUrl(path) }],
			scripts: [
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Features", path: "/features" },
					{ name: meta.name, path },
				]),
				faqJsonLd(page.faqs),
			],
		};
	},
	component: FeaturePage,
});

function FeaturePage() {
	const { page } = Route.useLoaderData();
	return <FeaturePageView page={page} back={{ href: "/features", label: "All features" }} />;
}
