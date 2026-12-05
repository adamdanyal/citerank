import { ArrowRight } from "lucide-react";
import { useSiteMenu } from "@/lib/site-menu";
import { CARD, SectionHeading } from "./ui";

/* The question each team brings to the same numbers, by the address of the team's own page. */
const ASKS: Record<string, string> = {
	"/solutions/seo-aeo-teams": "Why did we drop in ChatGPT this week?",
	"/solutions/content-teams": "What should we write or update next?",
	"/solutions/pr-brand-teams": "Does AI describe us the way we describe ourselves?",
	"/solutions/founders": "Is AI recommending us more than it did last month?",
	"/solutions/growth-teams": "Which answers bring visitors who go on to sign up?",
	"/solutions/product-development": "Which features does AI say we are missing?",
	"/solutions/business-development": "Are we on the shortlist AI gives our buyers?",
	"/solutions/ecommerce-teams": "Does AI show our products when people shop?",
	"/solutions/developers": "Can we pull these numbers into our own tools?",
	"/solutions/agencies": "How do we show each client what changed?",
};

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

/* A card for each team, read from the solution pages themselves, so a card never points at a page that is gone. */
export function Roles() {
	const [teams] = useSiteMenu().solutions;
	if (!teams?.links.length) return null;
	return (
		<section className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-20 md:px-6 lg:py-28">
				<SectionHeading
					label="Who it is for"
					title="One set of numbers, a different question for each team"
					lede="Everyone looks at the same answers and takes away what their job needs."
				/>
				<ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
					{teams.links.map((team) => (
						<li key={team.href} className="flex min-w-0">
							<a href={team.href} className={`group flex w-full flex-col p-5 transition-colors ${CARD} ${FOCUS}`}>
								<span className="text-[13px] font-medium text-zinc-500">{team.label}</span>
								<span className="mt-2 flex-1 text-pretty text-[15px]/6 font-semibold tracking-[-0.01em] text-zinc-950">
									{ASKS[team.href] ? `“${ASKS[team.href]}”` : null}
								</span>
								<span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-700 group-hover:text-blue-800">
									See how
									<ArrowRight
										className="size-3.5 transition-transform group-hover:translate-x-0.5"
										aria-hidden="true"
									/>
								</span>
							</a>
						</li>
					))}
				</ul>
				<p className="mt-8 text-sm/6 text-zinc-600">
					Looking for a use case instead?{" "}
					<a
						href="/solutions"
						className={`rounded-sm font-medium text-blue-700 underline decoration-dotted underline-offset-4 hover:text-blue-800 ${FOCUS}`}
					>
						See every solution
					</a>
				</p>
			</div>
		</section>
	);
}
