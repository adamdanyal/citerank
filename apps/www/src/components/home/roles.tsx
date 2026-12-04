import { SectionHeading } from "./ui";

const ROLES = [
	{ role: "Founders", asks: "Is AI recommending us more than it did last month?" },
	{ role: "Marketing", asks: "Which answers bring visitors who go on to sign up?" },
	{ role: "SEO", asks: "Why did we drop in ChatGPT this week?" },
	{ role: "Content", asks: "What should we write or update next?" },
	{ role: "Brand and PR", asks: "Does AI describe us the way we describe ourselves?" },
	{ role: "Agencies", asks: "How do we show each client what changed?" },
];

export function Roles() {
	return (
		<section className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-20 md:px-6 lg:py-28">
				<SectionHeading
					title="One set of numbers, a different question for each team"
					lede="Everyone looks at the same answers and takes away what their job needs."
				/>
				<dl className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
					{ROLES.map((entry) => (
						<div key={entry.role} className="border-t border-zinc-200 pt-5">
							<dt className="text-[13px] font-medium text-zinc-500">{entry.role}</dt>
							<dd className="mt-2 text-pretty text-xl/7 font-semibold tracking-[-0.02em] text-zinc-950">
								“{entry.asks}”
							</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}
