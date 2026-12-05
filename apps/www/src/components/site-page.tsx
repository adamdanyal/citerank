import type { ReactNode } from "react";
import { FeaturePageView, type ShownPage, type ShownSection } from "@/components/features/sections";
import { useListedPaths } from "@/lib/site-menu";

const CATALOG_PAGE = /^\/(features|solutions)\//;

/* A link to a feature or solution page is drawn only while that page is listed, so these pages never point at one that is gone. */
export function SitePageView({ page, hero }: { page: ShownPage; hero?: ReactNode }) {
	const listed = useListedPaths();
	const sections = page.sections.flatMap((section): ShownSection[] => {
		if (section.kind !== "links") return [section];
		const items = section.items.filter((item) => !CATALOG_PAGE.test(item.href) || listed(item.href));
		return items.length > 0 ? [{ ...section, items }] : [];
	});
	return (
		<FeaturePageView
			page={{ ...page, sections }}
			back={{ href: "/platform", label: "Platform overview" }}
			hero={hero}
		/>
	);
}
