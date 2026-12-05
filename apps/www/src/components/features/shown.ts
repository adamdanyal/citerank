import { featurePath } from "@/components/features";
import { type FeatureSection, getProductFeature, type ProductFeature, trackerSlug } from "@/data/features";
import { allTools } from "@/data/product";
import type { ShownPage, ShownSection } from "./sections";

function linked(slugs: string[]) {
	return slugs.flatMap((slug) => {
		const feature = getProductFeature(slug);
		return feature ? [{ href: featurePath(feature.slug), title: feature.name, body: feature.summary }] : [];
	});
}

function shownSection(section: FeatureSection, ownToolId?: string): ShownSection {
	if (section.kind === "links") {
		const { slugs, ...rest } = section;
		return { ...rest, items: linked(slugs) };
	}
	if (section.kind === "steps") {
		const { slugs, ...rest } = section;
		return slugs ? { ...rest, links: linked(slugs) } : rest;
	}
	if (section.kind === "tools") {
		const others = allTools().filter((tool) => tool.id !== ownToolId);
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
		name: feature.name,
		title: feature.title,
		mark: feature.mark,
		lede: feature.lede,
		graphic: feature.graphic,
		look: feature.look ?? (feature.group === "trackers" ? "tracker" : "editorial"),
		hero: feature.hero,
		icon: feature.icon,
		flag: feature.flag,
		second: feature.second,
		counts: feature.counts,
		wordsOnly: feature.wordsOnly,
		source: feature.source,
		tool: feature.tool,
		soon: feature.soon,
		sections: feature.sections.map((section) => shownSection(section, feature.tool?.id)),
		faqs: feature.faqs,
	};
}
