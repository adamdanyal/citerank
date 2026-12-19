import { ArrowRight } from "lucide-react";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

/* Eight of the industry pages, each with what a business of that kind looks for in an AI answer. */
const INDUSTRIES = [
	{
		slug: "saas-technology",
		name: "SaaS and technology",
		text: "See if AI puts your software on the shortlist buyers ask for.",
	},
	{
		slug: "ecommerce-retail",
		name: "E-commerce and retail",
		text: "See which products AI recommends, and which shop gets the link.",
	},
	{
		slug: "healthcare",
		name: "Healthcare",
		text: "See what AI says about your practice or product before patients ask.",
	},
	{
		slug: "financial-services-banking",
		name: "Financial services",
		text: "Check that AI answers about your products and rates are right.",
	},
	{
		slug: "legal-services",
		name: "Legal services",
		text: "See whether AI names your firm when someone asks who to call.",
	},
	{
		slug: "education-edtech",
		name: "Education and edtech",
		text: "See which schools, courses and tools AI suggests to learners.",
	},
	{
		slug: "real-estate",
		name: "Real estate",
		text: "See which agents and areas AI names to buyers and sellers.",
	},
	{
		slug: "travel-hospitality",
		name: "Travel and hospitality",
		text: "See which places AI sends travellers to, and whether yours is one.",
	},
];

/* Who it is for, by the business a visitor is in: eight cards, each to that industry's own page. */
export function Industries() {
	return (
		<section className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-24">
				<h2 className="text-center text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-zinc-950 md:text-[2.75rem]">
					Built for <span className="text-blue-600">your industry</span>
				</h2>
				<ul className="mt-10 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
					{INDUSTRIES.map((industry) => (
						<li key={industry.slug} className="min-w-0 border-t border-zinc-200">
							<a href={`/industries/${industry.slug}`} className={`group block rounded-sm py-5 ${FOCUS}`}>
								<span className="block text-[15px] font-semibold text-zinc-950 transition-colors group-hover:text-blue-700">
									{industry.name}
								</span>
								<span className="mt-1.5 block text-[13.5px]/5 text-pretty text-zinc-600">{industry.text}</span>
								<span className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-blue-700">
									Learn more
									<ArrowRight aria-hidden="true" className="size-3.5" />
								</span>
							</a>
						</li>
					))}
				</ul>
				<p className="mt-8 text-center">
					<a
						href="/industries"
						className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-[15px] font-medium leading-none text-zinc-950 ring-1 ring-inset ring-zinc-200 transition-colors hover:bg-zinc-50 hover:ring-zinc-300 ${FOCUS}`}
					>
						See all industries
						<ArrowRight className="size-4" aria-hidden="true" />
					</a>
				</p>
			</div>
		</section>
	);
}
