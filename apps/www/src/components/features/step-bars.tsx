import type { ReactNode } from "react";
import { Live } from "./parts";

/*
 * Each step's bar fills in its turn, three seconds apart. In turns, the bars
 * stay full until all start again together; in a relay, each empties as the
 * next one starts. Waiting for its turn, a bar stands empty.
 */
const TURNS_CSS = `
.fs-bar{transform-origin:left center}
.fs-relay{transform-origin:left center}
@keyframes fs-bar{0%{transform:scaleX(0)}30%,100%{transform:none}}
@keyframes fs-relay{0%{transform:scaleX(0)}22%,25%{transform:none}26%,100%{transform:scaleX(0)}}
@media (prefers-reduced-motion: no-preference){
[data-fx="loop"] .fs-bar{animation:fs-bar 9s infinite backwards;animation-delay:calc(var(--i,0)*3s)}
[data-fx="loop"] .fs-relay{animation:fs-relay 12s infinite backwards;animation-delay:calc(var(--i,0)*3s)}
}
`;

export type Turns = boolean | "relay";

/** The class of a step's bar: one that waits its turn, or one that grows once as it comes into view. */
export function barClass(loop: Turns): string {
	if (loop === "relay") return "fs-relay";
	return loop ? "fs-bar" : "fx-grow";
}

/** Steps whose bars fill one after another, again and again, while they are on screen. */
export function TakingTurns({ children }: { children: ReactNode }) {
	return (
		<Live>
			<style>{TURNS_CSS}</style>
			{children}
		</Live>
	);
}
