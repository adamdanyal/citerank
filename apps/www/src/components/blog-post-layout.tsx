// Mirrors docs-page-layout.tsx: the heavy fumadocs-ui / browser-collection
// imports live here, NOT in the route file. routes/blog/$.tsx only
// references BlogPostLayout from inside the route's `component:`, which
// @tanstack/router-plugin auto-splits into its own chunk, keeping these deps
// out of the bundle that loads on other marketing pages.

import browserCollections from "collections/browser";
import { RootProvider } from "fumadocs-ui/provider/tanstack";
import { ArrowLeft, CalendarDays, ChevronDown, Clock } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Suspense, useState } from "react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { CARD_LIFT, FOCUS, LINK, SMALL } from "@/components/citerank/v2/kit";
import { Closing } from "@/components/home/closing";
import { DOC_H2, DOC_H3, DOC_TEXT, getDocumentComponents } from "@/components/mdx";
import { StackedReportForm } from "@/components/report/quick-form";
import {
	CARD_HEAD_HOVER,
	META,
	PostCover,
	PreferredSourceCard,
	RISE_CSS,
	SECTION_HEAD,
	TAG,
} from "@/components/resources/parts";
import { ResourceShell } from "@/components/resources/shell";
import { ClosingBand, WRAP_WIDE } from "@/components/site-page-kit";
import { resolveAuthor } from "@/data/authors";
import { formatPostDate } from "@/lib/format";
import { websiteHost } from "@/lib/report-request";
import { canonicalUrl } from "@/lib/seo";
import type { BlogPostFaqItem, BlogPostLoaderData } from "@/routes/blog/$";

function isElmoHref(href: string): boolean {
	if (href.startsWith("/") || href.startsWith("#")) return true;
	try {
		const { hostname } = new URL(href);
		return hostname === "citerank.com" || hostname.endsWith(".citerank.com");
	} catch {
		// mailto:, tel:, or other non-http(s) hrefs — not an outbound web link.
		return true;
	}
}

// Outbound hosts we intentionally pass SEO equity to (dofollow), e.g. partners
// we've agreed to link to. An explicit allowlist keeps the default nofollow.
// Empty until CiteRank.com has partners of its own; the hosts this shipped with were Elmo's.
const DOFOLLOW_HOSTS: string[] = [];

function isDofollowHref(href: string): boolean {
	try {
		const { hostname } = new URL(href);
		return DOFOLLOW_HOSTS.some((host) => hostname === host || hostname.endsWith(`.${host}`));
	} catch {
		return false;
	}
}

// Links inside post content: outbound links are nofollow and open in a new
// tab, so blog posts don't pass SEO equity to external sites (e.g. competitors
// we reference). Internal / elmohq-owned links stay followed; noopener keeps
// the referrer for analytics on owned domains. Hosts in DOFOLLOW_HOSTS are the
// exception — followed outbound links for agreed partners.
function BlogLink({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
	if (isElmoHref(href)) {
		const rel = /^https?:\/\//.test(href) ? "noopener" : undefined;
		return <a {...props} href={href} rel={rel} />;
	}
	const rel = isDofollowHref(href) ? "noopener noreferrer" : "nofollow noopener noreferrer";
	return <a {...props} href={href} target="_blank" rel={rel} />;
}

// getDocumentComponents is a plain factory (no React hooks), so the components
// map is built once at module scope rather than per render.
const mdxComponents = getDocumentComponents({ a: BlogLink });

interface TocEntry {
	title: ReactNode;
	url: string;
	depth: number;
}

/* The text sits a little wider than a document's usual measure, as the side column takes the place of a margin. */
const POST_TEXT = `${DOC_TEXT} [&>*]:max-w-[47.5rem]! [&>figure]:max-w-[47.5rem]!`;

const clientLoader = browserCollections.blog.createClientLoader({
	component({ toc, default: MDX }, props: { side: (toc: TocEntry[]) => ReactNode; foot: ReactNode; end: ReactNode }) {
		return (
			<div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[21.875rem_minmax(0,1fr)] xl:gap-[8.125rem]">
				{props.side(toc as TocEntry[])}
				<div className={POST_TEXT}>
					<MDX components={mdxComponents} />
					{props.foot}
				</div>
				{props.end}
			</div>
		);
	},
});

// Rendered from frontmatter `faq` so the visible Q&A and the FAQPage JSON-LD
// (emitted in routes/blog/$.tsx) come from one source. Questions are h3s so
// they nest under the post's h2 outline.
function PostFaq({ items }: { items: BlogPostFaqItem[] }) {
	return (
		<section>
			<h2 id="faq" className={DOC_H2}>
				Frequently asked questions
			</h2>
			{items.map((item) => (
				<div key={item.question}>
					<h3 className={DOC_H3}>{item.question}</h3>
					<p>{item.answer}</p>
				</div>
			))}
		</section>
	);
}

function Avatar({ src, name, className }: { src?: string; name: string; className: string }) {
	if (src) return <img src={src} alt="" width={96} height={96} className={`shrink-0 object-cover ${className}`} />;
	const initials = name
		.split(/\s+/)
		.map((word) => word[0])
		.filter(Boolean)
		.slice(0, 2)
		.join("")
		.toUpperCase();
	return (
		<span
			aria-hidden="true"
			className={`grid shrink-0 place-items-center bg-paper-2 font-medium text-zinc-700 ring-1 ring-zinc-200 ${className}`}
		>
			{initials}
		</span>
	);
}

/* The post's head is centred: the way back and its topic, the title, the line under it, then who wrote it, how long it takes and when it changed. */
function PostHead({ data }: { data: BlogPostLoaderData }) {
	const author = resolveAuthor(data.author);
	const name = author.kind === "team" ? author.author.name : author.kind === "unknown" ? author.name : undefined;
	const changed = data.updated ?? data.date;
	return (
		<section className="relative bg-paper pt-10 pb-10 max-sm:flex max-sm:min-h-[calc(100svh-7.3125rem)] max-sm:flex-col max-sm:justify-center sm:pt-16 sm:pb-14">
			<div className={`${WRAP_WIDE} rs-rise text-center`}>
				<div className="relative flex flex-col items-center gap-3 lg:block">
					<nav aria-label="Breadcrumb" className="self-start lg:absolute lg:top-0 lg:left-0">
						<a
							href="/blog"
							className={`inline-flex items-center gap-1.5 rounded-sm text-[0.9375rem] text-zinc-600 transition-colors duration-200 hover:text-ink ${FOCUS}`}
						>
							<ArrowLeft aria-hidden="true" className="size-4" />
							All posts
						</a>
					</nav>
					<span className="inline-block min-w-[9rem] rounded-full bg-blue-100 px-5 py-0.5 text-[0.875rem] leading-6 text-blue-800 sm:min-w-[17.5rem]">
						{data.category}
					</span>
				</div>
				<h1 className="mx-auto mt-4 max-w-[24ch] font-heading text-[clamp(1.75rem,2.6vw+1rem,3rem)] leading-[1.15] font-semibold tracking-[-0.035em] text-balance text-ink [overflow-wrap:break-word]">
					{data.title}
				</h1>
				{data.description ? (
					<p className="mx-auto mt-6 max-w-[50rem] text-[0.9375rem] leading-[1.75] text-pretty text-zinc-700 sm:text-[1rem]">
						{data.description}
					</p>
				) : null}
				<div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[0.9375rem] text-zinc-700">
					{name ? (
						<span className="flex items-center gap-2">
							<Avatar
								src={author.kind === "team" ? author.author.avatar : undefined}
								name={name}
								className="size-12 rounded-full text-[0.875rem]"
							/>
							{name}
						</span>
					) : null}
					<span className="flex items-center gap-1.5">
						<Clock aria-hidden="true" className="size-[1.125rem] text-zinc-500" />
						{data.readMinutes} min read
					</span>
					<span className="flex items-center gap-1.5">
						<CalendarDays aria-hidden="true" className="size-[1.125rem] text-zinc-500" />
						<span className="text-zinc-600">{data.updated ? "Last updated:" : "Published:"}</span>
						<time dateTime={changed}>{formatPostDate(changed)}</time>
					</span>
				</div>
			</div>
		</section>
	);
}

const ASK_AI = [
	{ label: "ChatGPT", icon: appIconId("chatgpt"), href: (prompt: string) => `https://chatgpt.com/?prompt=${prompt}` },
	{ label: "Claude", icon: appIconId("claude"), href: (prompt: string) => `https://claude.ai/new?q=${prompt}` },
	{
		label: "Google AI Mode",
		icon: "google",
		href: (prompt: string) => `https://www.google.com/search?udm=50&q=${prompt}`,
	},
];

/** Links that open the post in an AI app with a request to sum it up. */
function ExploreWithAi({ path }: { path: string }) {
	const prompt = encodeURIComponent(
		`Read ${canonicalUrl(path)} and sum up its main points, then say what a marketing team should do about them. The source is the CiteRank.com blog.`,
	);
	return (
		<div className="flex items-center justify-center gap-2 lg:justify-start lg:pl-8">
			<span className={`${SMALL} mr-2 text-zinc-700`}>Explore with AI</span>
			{ASK_AI.map((app) => (
				<a
					key={app.label}
					href={app.href(prompt)}
					target="_blank"
					rel="nofollow noopener noreferrer"
					aria-label={`Sum up this post with ${app.label}`}
					className={`grid size-10 place-items-center rounded-full bg-white ring-1 ring-zinc-200 transition-opacity duration-200 hover:opacity-70 ${FOCUS}`}
				>
					<AppLogo id={app.icon} className="size-6" />
				</a>
			))}
		</div>
	);
}

/* An AI answer in small: a buyer's question, two competitors named, and the third place still open. The website typed under it takes that place. */
function AnswerPicture({ website }: { website: string }) {
	const you = websiteHost(website) ?? website.trim();
	return (
		<div aria-hidden="true" className="rounded-t-card bg-blue-50 px-4 pt-4 pb-4 text-[0.8125rem] leading-5">
			<p className="ml-auto w-fit rounded-[14px] rounded-br-[4px] bg-rust px-3 py-1.5 text-paper">
				Which one should I buy?
			</p>
			<div className="mt-2.5 flex items-start gap-2">
				<span className="grid size-7 shrink-0 place-items-center rounded-full bg-white ring-1 ring-zinc-200">
					<AppLogo id={appIconId("chatgpt")} className="size-4" />
				</span>
				<div className="min-w-0 flex-1 rounded-[14px] rounded-tl-[4px] bg-white p-1.5 text-zinc-700 ring-1 ring-zinc-200">
					<p className="px-2 py-0.5">1. Your competitor</p>
					<p className="px-2 py-0.5">2. Another competitor</p>
					<p className="truncate rounded-[8px] bg-blue-50 px-2 py-0.5 font-semibold text-blue-800 outline-1 -outline-offset-1 outline-blue-400 outline-dashed">
						3. {you || "You"}?
					</p>
				</div>
			</div>
		</div>
	);
}

/** The free AI report, sold by what the reader does not know yet: whether an AI answer names them. */
function ReportCard({ place }: { place: string }) {
	const [website, setWebsite] = useState("");
	return (
		<div className={CARD_LIFT}>
			<AnswerPicture website={website} />
			<div className="p-4">
				<p className="font-heading text-[1.25rem] leading-[1.2] font-semibold tracking-[-0.02em] text-balance text-ink">
					When buyers ask AI, does it name you?
				</p>
				<div className="mt-3">
					<StackedReportForm place={place} size="card" onType={setWebsite} />
				</div>
			</div>
		</div>
	);
}

function TocLinks({ toc, faq }: { toc: TocEntry[]; faq: boolean }) {
	const entries = [...toc.filter((entry) => entry.depth <= 3)];
	if (faq) entries.push({ title: "Frequently asked questions", url: "#faq", depth: 2 });
	return (
		<ol className="mt-4 space-y-1">
			{entries.map((entry) => (
				<li key={entry.url}>
					<a
						href={entry.url}
						className={`block rounded-sm py-1 transition-[color,padding] duration-300 hover:pl-2 hover:text-blue-800 motion-reduce:hover:pl-0 ${FOCUS} ${
							entry.depth > 2
								? "pl-6 text-[0.8125rem] leading-5 text-zinc-600"
								: "text-[0.9375rem] leading-[1.45] font-medium text-ink"
						}`}
					>
						{entry.title}
					</a>
				</li>
			))}
		</ol>
	);
}

/* The column beside the text: ways to read it with AI, the free AI report, and the post's contents. The last two stay in view as the text scrolls. */
function SideColumn({ toc, faq, path }: { toc: TocEntry[]; faq: boolean; path: string }) {
	return (
		<aside className="flex min-w-0 flex-col gap-4">
			<ExploreWithAi path={path} />
			<div className="h-px bg-zinc-200 max-lg:hidden" />
			<div className="flex flex-col gap-4 lg:sticky lg:top-[5.25rem]">
				<div className="max-lg:hidden">
					<ReportCard place="blog-card" />
				</div>
				{toc.length > 0 ? (
					<>
						<nav
							aria-label="In this post"
							className={`${CARD_LIFT} max-h-[calc(100vh-32.5rem)] min-h-44 overflow-y-auto px-8 py-6 [scrollbar-width:thin] max-lg:hidden`}
						>
							<h2 className="text-[1.25rem] leading-[1.3] font-medium text-ink">In this post</h2>
							<div className="mt-4 h-px bg-zinc-300" />
							<TocLinks toc={toc} faq={faq} />
						</nav>
						<details className={`${CARD_LIFT} group px-5 py-1 lg:hidden`}>
							<summary
								className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-3.5 text-[1rem] font-medium text-ink [&::-webkit-details-marker]:hidden ${FOCUS}`}
							>
								In this post
								<ChevronDown
									aria-hidden="true"
									className="size-5 transition-transform duration-200 group-open:rotate-180"
								/>
							</summary>
							<div className="pb-4">
								<TocLinks toc={toc} faq={faq} />
							</div>
						</details>
					</>
				) : null}
			</div>
		</aside>
	);
}

/** Who wrote the post, on a card under it. A post written by AI has no card. */
function AuthorCard({ author }: { author: string }) {
	const resolved = resolveAuthor(author);
	if (resolved.kind !== "team") return null;
	const { name, role, avatar, url } = resolved.author;
	return (
		<section className="bg-paper pb-14 sm:pb-20">
			<div className="mx-auto w-full max-w-[56.25rem] px-4 sm:px-6">
				<div className={`${CARD_LIFT} flex flex-col gap-5 p-6 sm:flex-row sm:gap-6 sm:p-7`}>
					<Avatar src={avatar} name={name} className="size-20 rounded-[14px] text-[1.25rem] sm:size-[6.25rem]" />
					<div className="min-w-0">
						<h2 className="font-heading text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.03em] text-ink">
							{name}
						</h2>
						<p className="mt-1.5 text-[0.9375rem] text-zinc-700">{role}</p>
						{url ? (
							<a
								href={url}
								target="_blank"
								rel="nofollow noopener noreferrer"
								className={`${LINK} mt-4 inline-block text-[0.9375rem] font-medium text-ink`}
							>
								LinkedIn
							</a>
						) : null}
					</div>
				</div>
			</div>
		</section>
	);
}

function RelatedPosts({ posts }: { posts: BlogPostLoaderData["related"] }) {
	if (posts.length === 0) return null;
	return (
		<section className="bg-paper pb-16 sm:pb-24">
			<div className={WRAP_WIDE}>
				<a
					href="/blog"
					className={`flex h-11 items-center gap-1.5 rounded-[10px] bg-paper-2 px-4 text-[0.9375rem] font-medium text-ink ring-1 ring-zinc-200 transition-colors duration-200 hover:ring-zinc-400 ${FOCUS}`}
				>
					<ArrowLeft aria-hidden="true" className="size-4" />
					All posts
				</a>
				<h2 className={`${SECTION_HEAD} mt-6`}>Related posts</h2>
				<ul className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-7 sm:grid-cols-3 sm:gap-6">
					{posts.map((post) => (
						<li key={post.url} className="min-w-0">
							<a href={post.url} className={`group block rounded-[14px] ${FOCUS}`}>
								<PostCover cover={post.cover} sizes="(min-width: 640px) 384px, 92vw" />
								<span className={`${TAG} mt-4`}>{post.category}</span>
								<h3
									className={`mt-2.5 font-heading text-[1.25rem] leading-[1.4] font-semibold tracking-[-0.01em] text-ink underline decoration-1 underline-offset-[3px] ${CARD_HEAD_HOVER}`}
								>
									{post.title}
								</h3>
								<p className={`${META} mt-1.5`}>
									<time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readMinutes} min read
								</p>
							</a>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}

/*
 * A post, in order: the centred head, the picture, the side column beside the
 * text, the author, the related posts, the moving sign-up card, the Google
 * preferred-source card and the closing band.
 */
export function BlogPostLayout({ data }: { data: BlogPostLoaderData }) {
	const path = `/blog/${data.slugs.join("/")}`;
	const faq = Boolean(data.faq && data.faq.length > 0);
	return (
		<RootProvider theme={{ defaultTheme: "light", forcedTheme: "light" }} search={{ enabled: false }}>
			<ResourceShell>
				<style>{RISE_CSS}</style>
				<article>
					<PostHead data={data} />
					<section className="bg-paper pt-12 pb-16 sm:pt-16 sm:pb-24">
						<div className={WRAP_WIDE}>
							<Suspense>
								{clientLoader.useContent(data.path, {
									side: (toc) => <SideColumn toc={toc} faq={faq} path={path} />,
									foot: data.faq && data.faq.length > 0 ? <PostFaq items={data.faq} /> : null,
									// The side column's card has no room beside the text on a small screen, so there it follows the text.
									end: (
										<div className="mx-auto w-full max-w-[27.5rem] lg:hidden">
											<ReportCard place="blog-end" />
										</div>
									),
								})}
							</Suspense>
						</div>
					</section>
					<AuthorCard author={data.author} />
				</article>
				<RelatedPosts posts={data.related} />
				<Closing from="marketing-page-cta" />
				<PreferredSourceCard />
				<ClosingBand from="marketing-page-cta" />
			</ResourceShell>
		</RootProvider>
	);
}
