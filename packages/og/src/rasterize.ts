import { type FontLoader, Renderer } from "@takumi-rs/core";
import { fromJsx } from "@takumi-rs/helpers/jsx";
import type { ReactNode } from "react";

export interface RasterizeOptions {
	width: number;
	height: number;
	fonts: FontLoader[];
	/** Pixels drawn for each unit of `width` and `height`: 2 draws a 1200 by 630 design on 2400 by 1260. */
	scale?: number;
}

// Process-wide so the parsed font faces are reused across cards.
const renderer = new Renderer();

/** Lay out a React element with Takumi and encode it as a PNG. */
export async function renderOgPng(
	element: ReactNode,
	{ width, height, fonts, scale = 1 }: RasterizeOptions,
): Promise<Buffer<ArrayBuffer>> {
	const { node, css } = await fromJsx(element);
	return renderer.render(node, {
		width: Math.round(width * scale),
		height: Math.round(height * scale),
		devicePixelRatio: scale,
		format: "png",
		css,
		fonts,
	});
}
