import type { ReferralSource } from "@workspace/config/referrals";
import {
	BODY,
	CARD,
	CARD_LIFT,
	DISPLAY_S,
	LEAD,
	LINK,
	PANEL,
	Page,
	PILL_QUIET,
	SMALL,
	SUBHEAD,
	Tick,
} from "@/components/citerank/v2/kit";
import { TrialActions } from "@/components/solutions/parts";
import type { CompareGroup, IndexCard, Rival } from "@/data/compare";
import { externalRel } from "@/lib/external-link";

function RivalSite({ rival }: { rival: Rival }) {
	return (
		<a href={rival.url} target="_blank" rel={`${externalRel(rival.url)} nofollow`} className={`${LINK} text-ink`}>
			{rival.domain}
		</a>
	);
}

/** A comparison's opening: the matchup, one sentence, the two actions, and the day the rival's site was read. */
export function CompareHero({
	rival,
	lede,
	checked,
	from,
}: {
	rival: Rival;
	lede: string;
	checked: string;
	from: ReferralSource;
}) {
	return (
		<section className={`${PANEL} pt-12 pb-3 sm:pt-16 sm:pb-4 lg:pt-24`}>
			<Page>
				<h1 className={`${DISPLAY_S} max-w-[20ch] text-ink`}>CiteRank.com vs {rival.name}</h1>
				<p data-speakable className={`${LEAD} mt-6 max-w-[56ch] text-zinc-600`}>
					{lede}
				</p>
				<div className="mt-9">
					<TrialActions from={from} />
				</div>
				<p className={`${SMALL} mt-6 text-zinc-600 max-sm:text-center`}>
					Last checked {checked} on <RivalSite rival={rival} />.
				</p>
			</Page>
		</section>
	);
}

/** A few of our own figures, a tile each. The label sits under its figure, and a reader hears it first. */
export function FigureTiles({ figures }: { figures: { value: string; label: string }[] }) {
	return (
		<dl className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-8">
			{figures.map((figure) => (
				<div key={figure.label} className={`${CARD_LIFT} flex min-w-0 flex-col-reverse justify-end p-5 sm:p-8`}>
					<dt className={`${SMALL} mt-2 text-zinc-600`}>{figure.label}</dt>
					<dd className="font-heading text-section leading-none font-bold tracking-[-0.02em] text-ink">
						{figure.value}
					</dd>
				</div>
			))}
		</dl>
	);
}

/** Short facts of one kind, a ticked row each, on one lifted card. */
export function TickList({ items }: { items: string[] }) {
	return (
		<ul className={`${CARD_LIFT} max-w-[72ch] px-6 sm:px-8`}>
			{items.map((item) => (
				<li
					key={item}
					className={`${BODY} flex items-start gap-4 border-t border-zinc-200 py-5 text-ink first:border-t-0`}
				>
					<Tick tone="quiet" className="mt-0.5 size-5" />
					<span className="min-w-0">{item}</span>
				</li>
			))}
		</ul>
	);
}

const COLUMN_HEAD = `${SMALL} border-b border-zinc-200 py-4 pr-6 text-left align-bottom font-medium text-ink`;
const CELL = `${BODY} py-4 pr-6 align-top text-zinc-700 max-sm:block max-sm:py-0 max-sm:pr-0`;
/* On a phone the column heads are out of sight, so each cell says whose it is. */
const CELL_OWNER = `${SMALL} block font-medium text-ink sm:hidden`;

/*
 * Both products row by row. From sm it is a three-column table. On a phone a
 * row becomes a block: the feature, then the two answers side by side, or one
 * under the other where they run long.
 */
export function CompareTable({ rival, groups, checked }: { rival: Rival; groups: CompareGroup[]; checked: string }) {
	return (
		<div className="relative">
			<table className="w-full border-collapse max-sm:block">
				<caption className="sr-only">CiteRank.com and {rival.name}, feature by feature</caption>
				<thead className="max-sm:sr-only">
					<tr>
						<th scope="col" className={`${COLUMN_HEAD} sm:w-[28%]`}>
							Feature
						</th>
						<th scope="col" className={`${COLUMN_HEAD} sm:w-[36%]`}>
							CiteRank.com
						</th>
						<th scope="col" className={`${COLUMN_HEAD} pr-0 sm:w-[36%]`}>
							{rival.name}
						</th>
					</tr>
				</thead>
				{groups.map((group) => (
					<tbody key={group.label} className="max-sm:block">
						<tr className="max-sm:block">
							<th
								scope="rowgroup"
								colSpan={3}
								className={`${SMALL} border-b border-zinc-200 pt-8 pb-3 text-left font-medium text-ink max-sm:block`}
							>
								{group.label}
							</th>
						</tr>
						{group.rows.map((row) => (
							<tr
								key={row.label}
								className={`border-b border-zinc-200 max-sm:grid max-sm:gap-x-5 max-sm:gap-y-3 max-sm:py-5 ${row.long ? "max-sm:grid-cols-1" : "max-sm:grid-cols-2"}`}
							>
								<th
									scope="row"
									className={`${BODY} py-4 pr-6 text-left align-top font-medium text-ink max-sm:block max-sm:py-0 max-sm:pr-0 ${row.long ? "" : "max-sm:col-span-2"}`}
								>
									{row.label}
								</th>
								<td className={CELL}>
									<span className={CELL_OWNER}>CiteRank.com</span>
									{row.ours}
								</td>
								<td className={`${CELL} sm:pr-0`}>
									<span className={CELL_OWNER}>{rival.name}</span>
									{row.theirs}
								</td>
							</tr>
						))}
					</tbody>
				))}
			</table>
			<p className={`${SMALL} mt-6 max-w-[78ch] text-zinc-600`}>
				The {rival.name} side was read on <RivalSite rival={rival} /> on {checked}. “Listed” means its own site names
				the feature. “Not seen” means we found no mention of it on the pages we read. We did not test {rival.name}.
			</p>
		</div>
	);
}

/** Pages of one kind, a lifted card each, with the kind of thing it is as a quiet tag. The whole card is the link. */
export function TagCards({ cards }: { cards: IndexCard[] }) {
	return (
		<ul className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
			{cards.map((card) => (
				<li key={card.href} className="flex min-w-0">
					<a
						href={card.href}
						className={`${CARD} group flex w-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust`}
					>
						<span className={`${PILL_QUIET} self-start`}>{card.tag}</span>
						<h3 className={`${SUBHEAD} mt-4 text-ink transition-colors duration-200 group-hover:text-rust`}>
							{card.title}
						</h3>
						<p className={`${BODY} mt-2 text-zinc-600`}>{card.body}</p>
						{card.note ? <p className={`${SMALL} mt-auto pt-5 text-zinc-600`}>{card.note}</p> : null}
					</a>
				</li>
			))}
		</ul>
	);
}
