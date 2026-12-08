import { createFileRoute } from "@tanstack/react-router";
import { COVER_HEIGHT, COVER_WIDTH, renderPostCover } from "@workspace/og/cover";
import { OG_FONTS } from "@workspace/og/fonts";
import { renderOgPng } from "@workspace/og/rasterize";
import { COVER_WIDTHS, type CoverWidth, postCoverData } from "@/lib/post-cover";

const FILE = /^cover-(\d+)\.png$/;
const missing = () => new Response("Not found", { status: 404 });

export const Route = createFileRoute("/og/blog/$")({
	server: {
		handlers: {
			GET: async ({ params, request }) => {
				const segments = params._splat?.split("/") ?? [];
				const width = Number(FILE.exec(segments.at(-1) ?? "")?.[1]) as CoverWidth;
				if (!COVER_WIDTHS.includes(width)) return missing();

				const { blogSource } = await import("@/lib/blog");
				const page = blogSource.getPage(segments.slice(0, -1));
				if (!page) return missing();

				const png = await renderOgPng(renderPostCover(await postCoverData(page)), {
					width: COVER_WIDTH,
					height: COVER_HEIGHT,
					fonts: OG_FONTS,
					scale: width / COVER_WIDTH,
				});

				// An address that carries the cover's version never shows another picture.
				const versioned = new URL(request.url).searchParams.has("v");
				return new Response(png, {
					headers: {
						"Content-Type": "image/png",
						"Cache-Control": versioned
							? "public, max-age=31536000, immutable"
							: "public, max-age=86400, s-maxage=604800",
					},
				});
			},
		},
	},
});
