import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { ArrowRight } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type { AppScreen } from "@/components/app-shot";
import { BODY, FOCUS, PANEL, PANEL_TINT, SMALL } from "@/components/citerank/v2/kit";
import {
	CARD_HEAD_HOVER,
	CompareBand,
	Cover,
	META,
	PILL_BUTTON,
	PILL_OFF,
	PILL_ON,
	PostCover,
	PreferredSourceButton,
	RISE_CSS,
	SECTION_HEAD,
	SearchBox,
	ShowWhenNoScript,
	TAG,
	useSlashFocus,
	WRAP,
} from "@/components/resources/parts";
import { ResourceShell } from "@/components/resources/shell";
import { ACTION_WHITE_SM, ClosingBand, PillLabel, TITLE } from "@/components/site-page-kit";
import { formatPostDate } from "@/lib/format";
import { postCoverRef } from "@/lib/post-cover";
import { loadCompareBand, type PostCard, postCategory, readMinutes } from "@/lib/resource-pages";
import { breadcrumbJsonLd, canonicalUrl, ogMeta, SITE_NAME } from "@/lib/seo";

const title = "Blog · CiteRank.com";
const description = "Learn how to optimize your brand's AI search visibility.";

interface FeatureCard {
	href: string;
	name: string;
	summary: string;
	screen: AppScreen;
}

const FEATURE_CARDS: { slug: string; screen: AppScreen }[] = [
	{ slug: "ai-agent-chat", screen: "chat" },
	{ slug: "ai-search-actions-kpis-action-center", screen: "actions" },
	{ slug: "site-audit", screen: "audit" },
	{ slug: "ai-traffic-analytics", screen: "traffic" },
];

const listPosts = createServerFn({ method: "GET" }).handler(async (): Promise<PostCard[]> => {
	const { blogSource } = await import("@/lib/blog");
	const posts = await Promise.all(
		blogSource.getPages().map(async (page) => ({
			url: page.url,
			title: page.data.title,
			description: page.data.description ?? "",
			date: page.data.date,
			author: page.data.author,
			category: postCategory(page.data.tags ?? []),
			readMinutes: readMinutes(await page.data.getText("processed")),
			cover: postCoverRef(page),
		})),
	);
	return posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
});

const listFeatures = createServerFn({ method: "GET" }).handler(async (): Promise<FeatureCard[]> => {
	const { getProductFeature } = await import("@/data/features");
	return FEATURE_CARDS.flatMap(({ slug, screen }) => {
		const feature = getProductFeature(slug);
		return feature ? [{ href: `/features/${slug}`, name: feature.name, summary: feature.summary, screen }] : [];
	});
});

export const Route = createFileRoute("/blog/")({
	head: () => ({
		meta: [{ title }, { name: "description", content: description }, ...ogMeta({ title, description, path: "/blog" })],
		links: [
			{ rel: "canonical", href: canonicalUrl("/blog") },
			{
				rel: "alternate",
				type: "application/rss+xml",
				title: `${SITE_NAME} Blog`,
				href: canonicalUrl("/blog/rss.xml"),
			},
		],
		scripts: [
			breadcrumbJsonLd([
				{ name: "Home", path: "/" },
				{ name: "Blog", path: "/blog" },
			]),
		],
	}),
	loader: async () => {
		const [posts, features, compare] = await Promise.all([listPosts(), listFeatures(), loadCompareBand()]);
		return { posts, features, compare };
	},
	component: BlogIndexPage,
});

function PostMeta({ post, read = true }: { post: PostCard; read?: boolean }) {
	return (
		<p className={META}>
			<time dateTime={post.date}>{formatPostDate(post.date)}</time>
			{read ? ` · ${post.readMinutes} min read` : null}
		</p>
	);
}

function PostTile({ post, held }: { post: PostCard; held: boolean }) {
	return (
		<li data-held={held ? "post" : undefined} className={held ? "hidden" : "min-w-0"}>
			<a href={post.url} className={`group block rounded-[14px] ${FOCUS}`}>
				<PostCover cover={post.cover} className="mb-3.5" />
				<span className={TAG}>{post.category}</span>
				<h3
					className={`mt-2.5 mb-1.5 text-[1.09375rem] leading-[1.35] font-medium tracking-[-0.01em] text-ink ${CARD_HEAD_HOVER}`}
				>
					{post.title}
				</h3>
				<PostMeta post={post} />
			</a>
		</li>
	);
}

/* The newest post on a large card, the four after it in a column beside it. */
function Featured({ lead, latest }: { lead: PostCard; latest: PostCard[] }) {
	return (
		<div className="grid grid-cols-[minmax(0,1fr)] items-start gap-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-8">
			<a href={lead.url} className={`group block rounded-[14px] ${FOCUS}`}>
				<PostCover cover={lead.cover} eager sizes="(min-width: 1024px) 600px, 92vw" className="mb-[1.125rem]" />
				<span className={TAG}>{lead.category}</span>
				<h2
					className={`mt-3.5 mb-2.5 font-heading text-[1.5rem] leading-[1.15] font-semibold tracking-[-0.03em] text-balance text-ink sm:text-[2rem] ${CARD_HEAD_HOVER}`}
				>
					{lead.title}
				</h2>
				<PostMeta post={lead} />
			</a>
			<div>
				<p className="mb-3.5 text-[0.8125rem] leading-5 font-medium tracking-[0.06em] text-zinc-600 uppercase">
					Latest
				</p>
				<ul>
					{latest.map((post) => (
						<li key={post.url} className="border-b border-zinc-300 py-3.5 first:pt-0">
							<a
								href={post.url}
								className={`group grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-3.5 rounded-[10px] sm:grid-cols-[9.375rem_minmax(0,1fr)] sm:gap-4 ${FOCUS}`}
							>
								<PostCover cover={post.cover} sizes="150px" className="rounded-[10px]" />
								<div className="min-w-0">
									<span className={TAG}>{post.category}</span>
									<h3
										className={`mt-1.5 mb-1 text-[0.9375rem] leading-[1.35] font-medium text-ink sm:text-[1rem] ${CARD_HEAD_HOVER}`}
									>
										{post.title}
									</h3>
									<PostMeta post={post} read={false} />
								</div>
							</a>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}

function ProductBand({ features }: { features: FeatureCard[] }) {
	return (
		<section className={`${PANEL_TINT} py-14 sm:py-[4.5rem]`}>
			<div className={WRAP}>
				<div className="mb-7 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
					<div>
						<PillLabel>Product</PillLabel>
						<h2 className={`${SECTION_HEAD} mt-5`}>What you can do in CiteRank.com</h2>
					</div>
					<a href="/platform" className={`${ACTION_WHITE_SM} shrink-0 rounded-full`}>
						All features
						<ArrowRight aria-hidden="true" className="size-4" />
					</a>
				</div>
				<ul className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:grid-cols-4">
					{features.map((feature) => (
						<li key={feature.href} className="flex min-w-0">
							<a
								href={feature.href}
								className={`group block w-full rounded-[16px] bg-white p-2.5 ring-1 ring-zinc-200 transition-colors duration-200 hover:ring-zinc-400 sm:p-3.5 ${FOCUS}`}
							>
								<Cover screen={feature.screen} sizes="(min-width: 1024px) 240px, 46vw" className="rounded-[10px]" />
								<h3
									className={`mx-0.5 mt-2.5 mb-1 text-[0.875rem] leading-[1.35] font-medium text-ink sm:mx-1 sm:mt-3 sm:text-[0.96875rem] ${CARD_HEAD_HOVER}`}
								>
									{feature.name}
								</h3>
								<p className="mx-0.5 mb-1 line-clamp-2 text-[0.75rem] leading-[1.45] text-zinc-600 sm:mx-1 sm:text-[0.8125rem]">
									{feature.summary}
								</p>
							</a>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}

/* Every post past the first five, or every post that matches; twelve at a time. */
function PostGrid({
	title,
	filtering,
	list,
	shown,
	onMore,
}: {
	title: string;
	filtering: boolean;
	list: PostCard[];
	shown: number;
	onMore: () => void;
}) {
	return (
		<section id="all-posts" className={`${PANEL} py-14 sm:py-[5.5rem]`}>
			<div className={WRAP}>
				<h2 className={`${SECTION_HEAD} mb-7`} aria-live="polite">
					{title}
					{filtering ? (
						<span className="ml-2.5 align-middle font-sans text-[1rem] font-normal tracking-normal text-zinc-500">
							{list.length} {list.length === 1 ? "post" : "posts"}
						</span>
					) : null}
				</h2>
				{list.length === 0 ? (
					<p className={`${SMALL} py-10 text-zinc-600`}>No posts match your search. Try another word or topic.</p>
				) : (
					<ul className="grid grid-cols-[minmax(0,1fr)] gap-7 sm:grid-cols-2 sm:gap-x-[1.375rem] sm:gap-y-8 lg:grid-cols-3">
						{list.map((post, index) => (
							<PostTile key={post.url} post={post} held={index >= shown} />
						))}
					</ul>
				)}
				{list.length > shown ? (
					<p className="mt-11 flex justify-center" data-show-more>
						<button
							type="button"
							onClick={onMore}
							className={`${ACTION_WHITE_SM} h-11 rounded-full px-[1.375rem] text-[0.9375rem]`}
						>
							Show more posts
						</button>
					</p>
				) : null}
				<ShowWhenNoScript css='[data-held="post"]{display:block!important}[data-show-more]{display:none!important}' />
			</div>
		</section>
	);
}

const STEP = 12;
const ALL = "";

/*
 * The index, in order: the head with the search box and the topics, the
 * newest post beside the four after it, what the product does, every other
 * post on a grid held to twelve until more are asked for, the comparisons and
 * the sign-up. Searching or picking a topic folds away the parts between the
 * head and the grid, and the grid holds every post that matches.
 */
function BlogIndexPage() {
	const { posts, features, compare } = Route.useLoaderData();
	const [query, setQuery] = useState("");
	const [topic, setTopic] = useState(ALL);
	const [shown, setShown] = useState(STEP);
	const input = useRef<HTMLInputElement>(null);
	useSlashFocus(input);

	const topics = useMemo(() => {
		const counts = new Map<string, number>();
		for (const post of posts) counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
		return [...counts].sort((a, b) => b[1] - a[1]);
	}, [posts]);

	const words = query.trim().toLowerCase();
	const filtering = words !== "" || topic !== ALL;
	const list = filtering
		? posts.filter(
				(post) =>
					(topic === ALL || post.category === topic) &&
					(words === "" || `${post.title} ${post.category}`.toLowerCase().includes(words)),
			)
		: posts.slice(5);
	const gridTitle = filtering ? topic || "Search results" : "All posts";

	function pick(next: string) {
		setTopic(next);
		setShown(STEP);
	}

	return (
		<ResourceShell>
			<style>{RISE_CSS}</style>
			<section
				className={`${PANEL} pt-11 pb-6 max-sm:flex max-sm:min-h-[calc(100svh-7.3125rem)] max-sm:flex-col max-sm:justify-center sm:pt-[4.5rem] sm:pb-9`}
			>
				<div className={`${WRAP} rs-rise`}>
					<PillLabel>CiteRank.com blog</PillLabel>
					<h1 className={`${TITLE} mt-5 max-w-[20ch] text-ink`}>Guides and studies on getting named by AI</h1>
					<p
						data-speakable
						className="mt-[1.125rem] max-w-[42.5rem] text-[1.03125rem] leading-[1.55] text-zinc-600 sm:text-[1.1875rem]"
					>
						Plain guides, our own tests and tool lists for teams that want AI answers to name and cite their brand.
					</p>
					<div className="mt-7 flex flex-wrap items-center gap-3.5">
						<SearchBox
							inputRef={input}
							value={query}
							onChange={(value) => {
								setQuery(value);
								setShown(STEP);
							}}
							placeholder="Search posts"
							label="Search posts"
						/>
						<PreferredSourceButton />
					</div>
					<fieldset className="mt-[1.375rem] flex min-w-0 gap-2 pb-1 max-sm:-mx-4 max-sm:overflow-x-auto max-sm:px-4 max-sm:[scrollbar-width:none] sm:flex-wrap">
						<legend className="sr-only">Topics</legend>
						{[[ALL, posts.length] as const, ...topics].map(([name, count]) => (
							<button
								type="button"
								key={name || "all"}
								aria-pressed={topic === name}
								onClick={() => pick(name)}
								className={`${PILL_BUTTON} shrink-0 ${topic === name ? PILL_ON : PILL_OFF}`}
							>
								{name || "All"}
								<span className={`text-[0.78125rem] ${topic === name ? "text-zinc-300" : "text-zinc-500"}`}>
									{count}
								</span>
							</button>
						))}
					</fieldset>
				</div>
			</section>

			{posts.length === 0 ? (
				<section className={`${PANEL} pb-20`}>
					<div className={WRAP}>
						<p className={`${BODY} text-zinc-600`}>No posts yet. Check back soon.</p>
					</div>
				</section>
			) : (
				<>
					{filtering ? null : (
						<>
							<section className={`${PANEL} pt-5 pb-14 sm:pb-20`}>
								<div className={WRAP}>
									<Featured lead={posts[0] as PostCard} latest={posts.slice(1, 5)} />
								</div>
							</section>
							<ProductBand features={features} />
						</>
					)}

					<PostGrid
						title={gridTitle}
						filtering={filtering}
						list={list}
						shown={shown}
						onMore={() => setShown((count) => count + STEP)}
					/>
				</>
			)}

			<CompareBand data={compare} />
			<ClosingBand from="marketing-page-cta" />
		</ResourceShell>
	);
}
