import { createFileRoute, notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { BlogPostLayout } from "@/components/blog-post-layout";
import { resolveAuthor } from "@/data/authors";
import { coverVersion, postCoverData, postCoverPath } from "@/lib/post-cover";
import { type PostCard, postCategory, postCover, readMinutes } from "@/lib/resource-pages";
import {
	blogPostingJsonLd,
	breadcrumbJsonLd,
	canonicalUrl,
	definedTermSetJsonLd,
	faqJsonLd,
	howToJsonLd,
	itemListJsonLd,
	ogMeta,
	SITE_NAME,
} from "@/lib/seo";

export interface BlogPostFaqItem {
	question: string;
	answer: string;
}

export interface BlogPostLoaderData {
	slugs: string[];
	/** Collection-relative file path, passed to the browser client loader. */
	path: string;
	title: string;
	description: string;
	date: string;
	updated?: string;
	author: string;
	tags: string[];
	/** SEO <title> override; falls back to `${title} · Elmo` (see source.config.ts). */
	metaTitle?: string;
	/** Rendered at the foot of the post and emitted as FAQPage JSON-LD. */
	faq?: BlogPostFaqItem[];
	/** Emitted as ItemList JSON-LD on roundup posts. */
	itemList?: { name: string; url?: string; description?: string }[];
	/** Emitted as DefinedTermSet JSON-LD on the glossary. */
	definedTerms?: { term: string; definition: string; href?: string }[];
	/** Emitted as HowTo JSON-LD on step-by-step guides. */
	howTo?: { name?: string; description?: string; steps: { name: string; text: string }[] };
	category: string;
	readMinutes: number;
	cover: PostCard["cover"];
	/** Changes whenever the post's own cover would, so its address is never a stale picture's. */
	coverVersion: string;
	/** Up to three other posts, on the same topic first. */
	related: PostCard[];
}

/* The post's author as the Person for its BlogPosting schema; AI-generated posts credit the company instead. */
function schemaAuthor(author: string) {
	const resolved = resolveAuthor(author);
	if (resolved.kind === "team") {
		return {
			name: resolved.author.name,
			jobTitle: resolved.author.jobTitle ?? resolved.author.role,
			image: resolved.author.avatar,
			url: resolved.author.url,
		};
	}
	if (resolved.kind === "unknown") return { name: resolved.name };
	return undefined;
}

export const Route = createFileRoute("/blog/$")({
	component: Page,
	head: ({ loaderData }) => {
		const data = loaderData as BlogPostLoaderData | undefined;
		if (!data) return {};

		const { title, description, date, updated, author, slugs, metaTitle, faq, itemList, definedTerms, howTo } = data;
		const pageTitle = metaTitle ?? `${title} · ${SITE_NAME}`;
		const pageDescription = description || `${title}, from the ${SITE_NAME} blog.`;
		const path = `/blog/${slugs.join("/")}`;
		const cover = postCoverPath(slugs.join("/"), 1200, data.coverVersion);
		const person = schemaAuthor(author);

		return {
			meta: [
				{ title: pageTitle },
				{ name: "description", content: pageDescription },
				{ property: "article:published_time", content: date },
				...(updated ? [{ property: "article:modified_time", content: updated }] : []),
				...ogMeta({
					title: pageTitle,
					description: pageDescription,
					path,
					type: "article",
					image: cover,
				}),
			],
			links: [{ rel: "canonical", href: canonicalUrl(path) }],
			scripts: [
				blogPostingJsonLd({
					title,
					description: pageDescription,
					path,
					datePublished: date,
					dateModified: updated,
					image: cover,
					author: person,
				}),
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Blog", path: "/blog" },
					{ name: title, path },
				]),
				...(faq && faq.length > 0 ? [faqJsonLd(faq)] : []),
				...(itemList && itemList.length > 0 ? [itemListJsonLd(itemList)] : []),
				...(definedTerms && definedTerms.length > 0
					? [
							definedTermSetJsonLd({
								name: title,
								description: pageDescription,
								path,
								terms: definedTerms.map((t) => ({ term: t.term, definition: t.definition, url: t.href })),
							}),
						]
					: []),
				...(howTo
					? [howToJsonLd({ name: howTo.name ?? title, description: howTo.description, steps: howTo.steps })]
					: []),
			],
		};
	},
	loader: async ({ params }) => {
		const slugs = params._splat?.split("/") ?? [];
		return await serverLoader({ data: slugs });
	},
});

const serverLoader = createServerFn({ method: "GET" })
	.validator((slugs: string[]) => slugs)
	.handler(async ({ data: slugs }): Promise<BlogPostLoaderData> => {
		// Lazy import keeps the server-only blog source out of the client bundle
		// (see the note in @/lib/blog and the same pattern in routes/docs/$.tsx).
		const { blogSource } = await import("@/lib/blog");
		const page = blogSource.getPage(slugs);
		if (!page) throw notFound();
		const category = postCategory(page.data.tags ?? []);
		const others = blogSource
			.getPages()
			.filter((other) => other.url !== page.url)
			.sort((a, b) => (a.data.date < b.data.date ? 1 : a.data.date > b.data.date ? -1 : 0));
		const sameTopic = others.filter((other) => postCategory(other.data.tags ?? []) === category);
		const picked = [...sameTopic, ...others.filter((other) => !sameTopic.includes(other))].slice(0, 3);
		const related = await Promise.all(
			picked.map(async (other) => ({
				url: other.url,
				title: other.data.title,
				description: other.data.description ?? "",
				date: other.data.date,
				author: other.data.author,
				category: postCategory(other.data.tags ?? []),
				readMinutes: readMinutes(await other.data.getText("processed")),
				cover: postCover(other.slugs.join("/")),
			})),
		);

		return {
			slugs,
			path: page.path,
			title: page.data.title,
			description: page.data.description ?? "",
			date: page.data.date,
			updated: page.data.updated,
			author: page.data.author,
			tags: page.data.tags ?? [],
			metaTitle: page.data.metaTitle,
			faq: page.data.faq,
			itemList: page.data.itemList,
			definedTerms: page.data.definedTerms,
			howTo: page.data.howTo,
			category,
			readMinutes: readMinutes(await page.data.getText("processed")),
			cover: postCover(slugs.join("/")),
			coverVersion: coverVersion(await postCoverData(page)),
			related,
		};
	});

function Page() {
	const loaderData = Route.useLoaderData() as BlogPostLoaderData;
	return <BlogPostLayout data={loaderData} />;
}
