import { createFileRoute } from "@tanstack/react-router";
import { FeaturePageView } from "@/components/features/sections";
import { shownPage } from "@/components/features/shown";
import { ProductWindow } from "@/components/home/product-window";
import { platformPage } from "@/data/features";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta, softwareApplicationJsonLd } from "@/lib/seo";

const PATH = "/platform";

export const Route = createFileRoute("/platform")({
	loader: () => ({
		page: shownPage(platformPage),
		meta: { title: platformPage.metaTitle, description: platformPage.metaDescription },
	}),
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const { meta, page } = loaderData;
		return {
			meta: [
				{ title: meta.title },
				{ name: "description", content: meta.description },
				...ogMeta({ title: meta.title, description: meta.description, path: PATH }),
			],
			links: [{ rel: "canonical", href: canonicalUrl(PATH) }],
			scripts: [
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Platform", path: PATH },
				]),
				softwareApplicationJsonLd(),
				faqJsonLd(page.faqs),
			],
		};
	},
	component: PlatformPage,
});

function PlatformPage() {
	const { page } = Route.useLoaderData();
	return <FeaturePageView page={page} back={{ href: "/features", label: "All features" }} hero={<ProductWindow />} />;
}
