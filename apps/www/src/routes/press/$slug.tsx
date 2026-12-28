import { createFileRoute, notFound } from "@tanstack/react-router";
import { BODY, LINK, Page } from "@/components/citerank/v2/kit";
import { PageHead, SKIP_LINK } from "@/components/citerank/v2/shell";
import { Footer } from "@/components/footer";
import { DOC_BODY, DOC_TEXT } from "@/components/mdx";
import { Navbar } from "@/components/navbar";
import { type PressRelease, pressReleaseSummary, pressReleases, pressReleaseTitle } from "@/data/press-releases";
import { canonicalUrl, ogMeta, SITE_NAME } from "@/lib/seo";
import { UNLISTED_ROBOTS } from "@/lib/unlisted";

export const Route = createFileRoute("/press/$slug")({
	loader: ({ params }) => {
		const release = pressReleases.find((item) => item.slug === params.slug);
		if (!release) throw notFound();
		return { release, title: pressReleaseTitle(release) };
	},
	head: ({ loaderData }) => {
		const robots = { name: "robots", content: UNLISTED_ROBOTS };
		if (!loaderData) return { meta: [robots] };

		const { release, title } = loaderData;
		const pageTitle = `${title} · ${SITE_NAME}`;
		const description = pressReleaseSummary(release);
		const path = `/press/${release.slug}`;
		return {
			meta: [
				{ title: pageTitle },
				{ name: "description", content: description },
				robots,
				...ogMeta({ title, description, path, type: "article" }),
			],
			links: [{ rel: "canonical", href: canonicalUrl(path) }],
		};
	},
	component: PressReleasePage,
});

const longDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function PageLink({ address }: { address: string }) {
	return (
		<a href={`https://www.${address}/`} rel="nofollow" className={LINK}>
			{address}
		</a>
	);
}

function Rename({ release }: { release: PressRelease }) {
	return (
		<p>
			CiteRank.com's LinkedIn page {release.oldName} (<PageLink address={release.linkedIn} />) is being renamed{" "}
			{release.newName}. We are changing the name for clarity. The page is still owned and run by CiteRank.com, with the
			same team and the same followers. This is a name change only: there has been no merger, acquisition or change of
			ownership.
		</p>
	);
}

function Rebrand({ release, newLinkedIn }: { release: PressRelease; newLinkedIn: string }) {
	return (
		<>
			<p>
				{release.oldName} has been rebranded as {release.newName}. The same business continues under the new name: Danx
				Digital Limited (company number 13275434), trading as CiteRank.com, owned and ran {release.oldName} and now owns
				and runs {release.newName}, with the same team.
			</p>
			<p>We changed the name for clarity. There has been no merger, acquisition or change of ownership.</p>
			<p>
				The new LinkedIn page is <PageLink address={newLinkedIn} />. It replaces <PageLink address={release.linkedIn} />
				.
			</p>
		</>
	);
}

function PressReleasePage() {
	const { release, title } = Route.useLoaderData();

	return (
		<div className="cr-v2 min-h-screen bg-paper antialiased">
			<a href="#content" className={SKIP_LINK}>
				Skip to content
			</a>
			<Navbar wide />
			<main id="content">
				<article>
					<PageHead title={title}>
						<p className={`${BODY} font-medium text-ink`}>Press release</p>
						<p className={`${BODY} text-zinc-600`}>
							<time dateTime={release.date}>{longDate.format(new Date(release.date))}</time>
						</p>
					</PageHead>
					<section className={DOC_BODY}>
						<Page>
							<div className={DOC_TEXT}>
								{release.newLinkedIn ? (
									<Rebrand release={release} newLinkedIn={release.newLinkedIn} />
								) : (
									<Rename release={release} />
								)}
								<p>
									<strong className="font-semibold text-ink">About CiteRank.com:</strong> CiteRank.com is an AI
									visibility platform that shows brands what ChatGPT, Gemini and Google's AI say about them, and what to
									fix.
								</p>
							</div>
						</Page>
					</section>
				</article>
			</main>
			<Footer wide />
		</div>
	);
}
