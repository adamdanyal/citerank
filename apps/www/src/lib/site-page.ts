import type { SitePage } from "@/data/site-pages";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta } from "@/lib/seo";

/** What a site page's route loads. Its head reads this, so the page's text stays out of the entry bundle. */
export function loadSitePage(entry: SitePage) {
	return {
		page: entry.page,
		meta: { path: entry.path, name: entry.name, title: entry.metaTitle, description: entry.metaDescription },
	};
}

export function sitePageHead(loaderData: ReturnType<typeof loadSitePage> | undefined) {
	if (!loaderData) return {};
	const { meta, page } = loaderData;
	return {
		meta: [
			{ title: meta.title },
			{ name: "description", content: meta.description },
			...ogMeta({ title: meta.title, description: meta.description, path: meta.path }),
		],
		links: [{ rel: "canonical", href: canonicalUrl(meta.path) }],
		scripts: [
			breadcrumbJsonLd([
				{ name: "Home", path: "/" },
				{ name: meta.name, path: meta.path },
			]),
			faqJsonLd(page.faqs),
		],
	};
}
