import { featurePath } from "@/components/features";
import { type FeatureSection, getProductFeature, type ProductFeature, trackerSlug } from "@/data/features";
import { toolsOnSale } from "@/data/product";
import type { ShownPage, ShownSection } from "./sections";

function shownSection(section: FeatureSection, ownToolId?: string): ShownSection {
	if (section.kind === "links") {
		return {
			kind: "links",
			title: section.title,
			intro: section.intro,
			items: section.slugs.flatMap((slug) => {
				const linked = getProductFeature(slug);
				return linked ? [{ href: featurePath(linked.slug), title: linked.name, body: linked.summary }] : [];
			}),
		};
	}
	if (section.kind === "tools") {
		const others = toolsOnSale().filter((tool) => tool.id !== ownToolId);
		return {
			...section,
			hrefs: Object.fromEntries(others.map((tool) => [tool.id, featurePath(trackerSlug(tool.id))])),
		};
	}
	return section;
}

/** A page as its route hands it to the browser: links to other features carry their names and addresses, so the catalog stays on the server. */
export function shownPage(feature: ProductFeature): ShownPage {
	return {
		title: feature.title,
		lede: feature.lede,
		graphic: feature.graphic,
		tool: feature.tool,
		byContract: feature.byContract,
		sections: feature.sections.map((section) => shownSection(section, feature.tool?.id)),
		faqs: feature.faqs,
	};
}
