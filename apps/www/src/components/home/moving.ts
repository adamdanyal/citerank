import { useEffect, useRef, useState } from "react";

/* What the page's moving graphics share: when they may move, and the scattered dots behind them. */

export type Phase = "still" | "run";

/**
 * A graphic stands still as the page is sent, complete, and moves only while it
 * is on the screen: nothing waits hidden for a script, so a page read without
 * scrolling shows every part. A loop therefore opens on the still arrangement.
 * A visitor who asked for less motion keeps that arrangement. `once` is for an
 * entrance: it plays one time, starting just before the graphic scrolls in, and
 * never if the graphic is already on the screen when it would start.
 */
export function usePhase<T extends Element>({ once = false, threshold = 0.3 } = {}) {
	const ref = useRef<T>(null);
	const [phase, setPhase] = useState<Phase>("still");

	useEffect(() => {
		const node = ref.current;
		if (!node || !("IntersectionObserver" in window)) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const observer = once ? entrance(setPhase) : loop(setPhase, threshold);
		observer.observe(node);
		return () => observer.disconnect();
	}, [once, threshold]);

	return { ref, phase };
}

function loop(setPhase: (phase: Phase) => void, threshold: number): IntersectionObserver {
	return new IntersectionObserver(([entry]) => setPhase(entry?.isIntersecting ? "run" : "still"), { threshold });
}

/* It starts while the graphic is still under the screen's edge, so the first frame is never seen replacing the still one. */
function entrance(setPhase: (phase: Phase) => void): IntersectionObserver {
	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry?.isIntersecting) return;
			if (entry.boundingClientRect.top >= window.innerHeight) setPhase("run");
			observer.disconnect();
		},
		{ rootMargin: "0px 0px 30% 0px" },
	);
	return observer;
}

/** Numbers that look random and come out the same on the server and in the browser, so both draw one picture. */
export function seeded(seed: number): () => number {
	let state = seed >>> 0;
	return () => {
		state = (state + 0x6d2b79f5) >>> 0;
		let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
		mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
		return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
	};
}

/**
 * A square of scattered dots as a CSS background image. It repeats without a
 * seam: a dot that crosses an edge is drawn again on the far side.
 */
export function dotTile({
	seed,
	size,
	count,
	radius,
	fill,
	opacity,
}: {
	seed: number;
	size: number;
	count: number;
	radius: number;
	fill: string;
	opacity: number;
}): string {
	const random = seeded(seed);
	const reach = [-size, 0, size];
	const circles: string[] = [];
	for (let dot = 0; dot < count; dot++) {
		const x = random() * size;
		const y = random() * size;
		for (const dx of reach) {
			for (const dy of reach) {
				const cx = x + dx;
				const cy = y + dy;
				const inside = cx > -radius && cx < size + radius && cy > -radius && cy < size + radius;
				if (inside) circles.push(`<circle cx='${cx.toFixed(1)}' cy='${cy.toFixed(1)}' r='${radius}'/>`);
			}
		}
	}
	const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' fill='${fill}' fill-opacity='${opacity}'>${circles.join("")}</svg>`;
	return `url("data:image/svg+xml,${svg.replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E")}")`;
}
