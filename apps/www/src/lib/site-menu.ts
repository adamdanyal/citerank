import { rootRouteId, useMatch } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { REPORT_PATH } from "@/lib/report";

export interface MenuLink {
	href: string;
	label: string;
	/** The page is about an AI tool that is not running yet, so its link carries the "Soon" tag. */
	soon?: boolean;
	/** One short line under the name, where a menu shows one. */
	about?: string;
}

export interface MenuGroup {
	heading: string;
	links: MenuLink[];
}

/** The free report's link, under Resources in the menu and in the footer. */
export const REPORT_LINK: MenuLink = { href: REPORT_PATH, label: "Free AI visibility report" };

/** The pages the menu and the footer list, read from the same data the pages are built from. */
export interface SiteMenu {
	/** Feature pages, in the four groups of the features index. */
	platform: MenuGroup[];
	/** Each AI tool's tracker page, by the tool's id in data/product.ts. */
	trackers: Record<string, string>;
	/** Solution pages: by team, then by use case. */
	solutions: MenuGroup[];
	industries: MenuLink[];
	/** One page for each other tool CiteRank.com is set beside. */
	comparisons: MenuLink[];
}

const EMPTY_MENU: SiteMenu = { platform: [], trackers: {}, solutions: [], industries: [], comparisons: [] };

/*
 * The page data is a few hundred kilobytes of text, and the bar is on every
 * page: the lists are worked out on the server and only their names and
 * addresses travel to the browser.
 */
export const getSiteMenu = createServerFn({ method: "GET" }).handler(async (): Promise<SiteMenu> => {
	const [features, solutions, { industries }, compare] = await Promise.all([
		import("@/data/features"),
		import("@/data/solutions"),
		import("@/data/industries"),
		import("@/data/compare"),
	]);
	const solutionLink = (page: { slug: string; name: string }): MenuLink => ({
		href: `/solutions/${page.slug}`,
		label: page.name,
	});
	return {
		platform: features.FEATURE_GROUPS.map((group) => ({
			heading: group.heading,
			links: features.productFeatures
				.filter((feature) => feature.group === group.key)
				.map((feature) => ({
					href: `/features/${feature.slug}`,
					label: feature.tool?.label ?? feature.name,
					...(feature.soon ? { soon: true } : {}),
				})),
		})),
		trackers: Object.fromEntries(
			features.productFeatures.flatMap((feature) =>
				feature.tool ? [[feature.tool.id, `/features/${feature.slug}`]] : [],
			),
		),
		solutions: [
			{ heading: "For teams", links: solutions.teamPages.map(solutionLink) },
			{ heading: "Use cases", links: solutions.useCasePages.map(solutionLink) },
		],
		industries: industries.map((industry) => ({ href: `/industries/${industry.slug}`, label: industry.name })),
		comparisons: compare.rivals.map((rival) => ({ href: compare.comparePath(rival), label: `vs ${rival.name}` })),
	};
});

/** The lists the root route loaded. A page drawn without them, such as an error page, gets empty lists and keeps its section links. */
export function useSiteMenu(): SiteMenu {
	const menu = useMatch({
		from: rootRouteId,
		shouldThrow: false,
		select: (match) => (match.loaderData as { menu?: SiteMenu } | undefined)?.menu,
	});
	return menu ?? EMPTY_MENU;
}

/** A page's link to a feature or a solution page is drawn only while the menu still lists that page. */
export function useListedPaths(): (href: string) => boolean {
	const menu = useSiteMenu();
	const listed = new Set(
		[...menu.platform, ...menu.solutions].flatMap((group) => group.links.map((link) => link.href)),
	);
	return (href) => listed.has(href);
}
