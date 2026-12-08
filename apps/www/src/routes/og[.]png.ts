import { createFileRoute } from "@tanstack/react-router";
import { DEFAULT_APP_NAME } from "@workspace/config/constants";
import { COVER_HEIGHT, COVER_WIDTH, renderTitleCard, shortTitle } from "@workspace/og/cover";
import { OG_FONTS } from "@workspace/og/fonts";
import { renderOgPng } from "@workspace/og/rasterize";

export const Route = createFileRoute("/og.png")({
	server: {
		handlers: {
			GET: async ({ request }) => {
				const title = new URL(request.url).searchParams.get("title") || DEFAULT_APP_NAME;
				const png = await renderOgPng(renderTitleCard({ title: shortTitle(title) }), {
					width: COVER_WIDTH,
					height: COVER_HEIGHT,
					fonts: OG_FONTS,
				});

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
