import { createFileRoute, notFound } from "@tanstack/react-router";
import { DEFAULT_APP_NAME } from "@workspace/config/constants";
import { COVER_HEIGHT, COVER_WIDTH, renderTitleCard, shortTitle } from "@workspace/og/cover";
import { OG_FONTS } from "@workspace/og/fonts";
import { renderOgPng } from "@workspace/og/rasterize";
import { source } from "@/lib/source";

export const Route = createFileRoute("/og/docs/$")({
	server: {
		handlers: {
			GET: async ({ params }) => {
				const slugs = (params._splat?.split("/") ?? []).slice(0, -1);
				const page = source.getPage(slugs);
				if (!page) throw notFound();

				const png = await renderOgPng(
					renderTitleCard({ title: shortTitle(page.data.title ?? DEFAULT_APP_NAME), graphic: { icon: "book-open" } }),
					{ width: COVER_WIDTH, height: COVER_HEIGHT, fonts: OG_FONTS },
				);

				return new Response(png, {
					headers: {
						"Content-Type": "image/png",
						"Cache-Control": "public, max-age=86400, s-maxage=604800",
					},
				});
			},
		},
	},
});
