import { useSiteMenu } from "@/lib/site-menu";
import { CARD, SectionHeading } from "./ui";

/* What each team takes from the same answers, and the question it brings, by the address of the team's own page. Nine teams, three to a row, from the people who own the result to the people who build on it. */
const TEAMS: { href: string; gets: string; asks: string }[] = [
	{
		href: "/solutions/founders",
		gets: "See how often AI names you, who it names instead and whether that is getting better.",
		asks: "Is AI recommending us more than it did last month?",
	},
	{
		href: "/solutions/growth-teams",
		gets: "Measure the visitors AI tools send, the pages they land on and what they do next.",
		asks: "Which answers bring visitors who go on to sign up?",
	},
	{
		href: "/solutions/seo-aeo-teams",
		gets: "See where AI answers name you, which pages they quote and what to fix first.",
		asks: "Why did we drop in ChatGPT this week?",
	},
	{
		href: "/solutions/content-teams",
		gets: "Find the pages worth writing, then brief, draft, check and publish them.",
		asks: "Which page should we write next?",
	},
	{
		href: "/solutions/pr-brand-teams",
		gets: "Read the exact sentences AI writes about you, their tone and where they came from.",
		asks: "Does AI describe us the way we describe ourselves?",
	},
	{
		href: "/solutions/agencies",
		gets: "Run each client as its own brand and send reports under your own logo.",
		asks: "How do we show each client what changed?",
	},
	{
		href: "/solutions/product-development",
		gets: "See which features, prices and weak points AI attaches to your product.",
		asks: "Which features does AI say we are missing?",
	},
	{
		href: "/solutions/business-development",
		gets: "See whether AI puts you on the shortlist in each market, and who is named beside you.",
		asks: "Are we on the shortlist AI gives our buyers?",
	},
	{
		href: "/solutions/developers",
		gets: "Read every number through the API, or connect Claude and ChatGPT over MCP.",
		asks: "Can we pull these numbers into our own tools?",
	},
];

/* A card for each team, named from the solution pages themselves, so a card never points at a page that is gone. */
export function Roles() {
	const [teams] = useSiteMenu().solutions;
	const names = new Map(teams?.links.map((team) => [team.href, team.label]));
	const cards = TEAMS.flatMap((team) => {
		const name = names.get(team.href);
		return name ? [{ ...team, name }] : [];
	});
	if (cards.length === 0) return null;
	return (
		<section className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-20 md:px-6 lg:py-28">
				<div className="grid gap-x-10 gap-y-4 lg:grid-cols-[1.1fr_1fr] lg:items-end">
					<SectionHeading title="For every team that grows your brand" />
					<p className="max-w-[56ch] text-pretty text-base/7 text-zinc-600 md:text-lg/8">
						Everyone reads the same AI answers. Each team brings its own question.
					</p>
				</div>
				<ul className="mt-12 grid gap-3.5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
					{cards.map((team) => (
						<li key={team.href} className="flex min-w-0">
							<a
								href={team.href}
								className={`group flex w-full flex-col p-[22px] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${CARD}`}
							>
								<h3 className="text-[17px]/7 font-semibold tracking-[-0.01em] text-zinc-950 transition-colors group-hover:text-blue-700">
									{team.name}
								</h3>
								<p className="mt-1.5 mb-3.5 text-pretty text-sm/[1.55] text-zinc-700">{team.gets}</p>
								<p className="mt-auto min-h-[calc(2.9em+13px)] border-t border-zinc-200 pt-3 text-pretty text-[13px]/[1.45] text-zinc-500">
									“{team.asks}”
								</p>
							</a>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
