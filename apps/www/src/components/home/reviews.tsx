import { Popover, PopoverContent, PopoverTrigger } from "@workspace/ui/components/popover";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { AI_ASKED, AI_PROMPT, REVIEWS, type Review } from "@/components/citerank/home/reviews";
import { EngineIcon } from "./engines";
import { HOME_FONT_CLASS } from "./styles";
import { CARD } from "./ui";

type AiReview = Extract<Review, { kind: "ai" }>;

const AI_REVIEWS = REVIEWS.filter((review): review is AiReview => review.kind === "ai");

// A wide screen reads the cards row by row, so each sits in the column its place in the list gives it.
const COLUMNS = [0, 1, 2].map((column) => AI_REVIEWS.filter((_, index) => index % 3 === column));

function Avatar({ review }: { review: AiReview }) {
	return (
		<span className="relative inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-white">
			<EngineIcon iconId={review.iconId} className="size-5" />
			<span className="absolute -bottom-0.5 -right-0.5 inline-flex size-4 items-center justify-center rounded-full bg-blue-600 ring-2 ring-white">
				<Sparkles className="size-2.5 text-white" aria-hidden="true" />
			</span>
		</span>
	);
}

function ReviewCard({ review }: { review: AiReview }) {
	return (
		<figure className={`p-6 ${CARD} bg-gradient-to-b from-blue-50/60 to-white`}>
			<blockquote className="text-pretty text-[16px]/7 tracking-[-0.01em] text-zinc-950">“{review.quote}”</blockquote>
			<figcaption className="mt-5 flex items-center gap-3">
				<Avatar review={review} />
				<div className="min-w-0 flex-1">
					<p className="text-[15px] font-semibold text-zinc-950">{review.name}</p>
					<AnswerDetails review={review} />
				</div>
				<a
					href={review.askUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="group inline-flex shrink-0 items-center gap-0.5 rounded-sm text-sm font-medium text-blue-700 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
				>
					Ask it<span className="sr-only"> ({review.name})</span>
					<ArrowUpRight
						aria-hidden="true"
						className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
					/>
				</a>
			</figcaption>
		</figure>
	);
}

function AnswerDetails({ review }: { review: AiReview }) {
	return (
		<Popover>
			<PopoverTrigger
				openOnHover
				delay={150}
				className="rounded-sm text-sm text-zinc-500 underline decoration-zinc-400 decoration-dotted underline-offset-4 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
			>
				Asked {AI_ASKED}
				<span className="sr-only">: see the question we asked {review.name}</span>
			</PopoverTrigger>
			<PopoverContent
				align="start"
				className={`${HOME_FONT_CLASS} w-[min(26rem,calc(100vw-2rem))] rounded-xl border-zinc-200 p-5 shadow-xl shadow-zinc-950/10`}
			>
				<p className="text-[13px] font-medium text-zinc-500">We asked {review.name}</p>
				<p className="mt-1.5 rounded-lg bg-zinc-50 p-3 text-pretty text-[13px]/5 text-zinc-800 ring-1 ring-zinc-200/70">
					{AI_PROMPT}
				</p>
				<p className="mt-4 text-[13px] font-medium text-zinc-500">From its answer, {AI_ASKED}</p>
				<p className="mt-1.5 rounded-lg p-3 text-pretty text-sm/6 text-zinc-800 ring-1 ring-zinc-200/70">
					{review.quote}
				</p>
				<p className="mt-4 border-t border-zinc-100 pt-3 text-xs text-zinc-500">
					Answers vary. Press Ask it to see what it says today.
				</p>
			</PopoverContent>
		</Popover>
	);
}

export function Reviews() {
	return (
		<section className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<div className="rounded-3xl bg-blue-600 bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-10 sm:px-12 sm:py-14">
					<p className="text-[13px] font-medium text-white">What AI says</p>
					<h2 className="mt-3 max-w-[18ch] text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-white md:text-[2.75rem]">
						We asked AI what CiteRank.com is
					</h2>
					<p className="mt-4 max-w-[52ch] text-pretty text-base/7 text-white">
						Answers vary. Press Ask it on a card to see what that AI tool says today.
					</p>
				</div>
				<div className="mt-6 grid gap-4 md:grid-cols-2 lg:hidden">
					{AI_REVIEWS.map((review) => (
						<ReviewCard key={review.name} review={review} />
					))}
				</div>
				<div className="mt-6 hidden grid-cols-3 items-start gap-5 lg:grid">
					{COLUMNS.map((column) => (
						<div key={column[0].name} className="flex flex-col gap-5">
							{column.map((review) => (
								<ReviewCard key={review.name} review={review} />
							))}
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
