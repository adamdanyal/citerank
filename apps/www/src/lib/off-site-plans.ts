export interface OffSitePlan {
	id: string;
	name: string;
	desc: string;
	monthlyPriceUsd: number;
	posts: number;
	/** How many of the month's placements go on sites at or above each domain rating. */
	buckets: { dr: string; count: number }[];
	features: string[];
	highlighted?: boolean;
}

export const OFFSITE_PLANS: OffSitePlan[] = [
	{
		id: "starter",
		name: "Starter",
		desc: "Four placements a month to get started.",
		monthlyPriceUsd: 1950,
		posts: 4,
		buckets: [
			{ dr: "DR20+", count: 2 },
			{ dr: "DR30+", count: 1 },
			{ dr: "DR40+", count: 1 },
		],
		features: ["Monthly placement report", "Humanized text", "Dofollow links"],
	},
	{
		id: "growth",
		name: "Growth",
		desc: "More reach across higher-authority sites.",
		monthlyPriceUsd: 4950,
		posts: 8,
		highlighted: true,
		buckets: [
			{ dr: "DR20+", count: 3 },
			{ dr: "DR30+", count: 2 },
			{ dr: "DR40+", count: 2 },
			{ dr: "DR50+", count: 1 },
		],
		features: ["Monthly placement report", "Humanized text", "Dofollow links", "Priority support"],
	},
	{
		id: "authority",
		name: "Authority",
		desc: "The most placements, including one DR60+ site.",
		monthlyPriceUsd: 9950,
		posts: 14,
		buckets: [
			{ dr: "DR20+", count: 4 },
			{ dr: "DR30+", count: 4 },
			{ dr: "DR40+", count: 3 },
			{ dr: "DR50+", count: 2 },
			{ dr: "DR60+", count: 1 },
		],
		features: [
			"Monthly placement report",
			"Humanized text",
			"Dofollow links",
			"Priority support",
			"Shared Slack channel",
		],
	},
];

export const OFFSITE_FROM_USD = Math.min(...OFFSITE_PLANS.map((plan) => plan.monthlyPriceUsd));

export function formatUsd(amount: number): string {
	return `$${amount.toLocaleString("en-US")}`;
}
