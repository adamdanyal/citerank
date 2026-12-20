import type { CSSProperties } from "react";
import { dotTile } from "@/components/home/moving";

const INK = "#1a1917";
const RUST = "#b84d25";
const DOTS = [
	{
		image: dotTile({ seed: 21, size: 400, count: 26, radius: 1.7, fill: INK, opacity: 0.22 }),
		size: 400,
		path: "pd-drift-a",
		seconds: 11,
	},
	{
		image: dotTile({ seed: 22, size: 340, count: 16, radius: 1.7, fill: INK, opacity: 0.22 }),
		size: 340,
		path: "pd-drift-b",
		seconds: 13,
	},
	{
		image: dotTile({ seed: 23, size: 460, count: 22, radius: 2.3, fill: RUST, opacity: 0.5 }),
		size: 460,
		path: "pd-drift-c",
		seconds: 12,
	},
];

const css = `
@keyframes pd-drift-a { 0%, 100% { transform: none; } 25% { transform: translate(4px, 2px); } 50% { transform: translate(0, 5px); } 75% { transform: translate(-4px, 2px); } }
@keyframes pd-drift-b { 0%, 100% { transform: none; } 25% { transform: translate(-3px, 3px); } 50% { transform: translate(-5px, 0); } 75% { transform: translate(-3px, -3px); } }
@keyframes pd-drift-c { 0%, 100% { transform: none; } 25% { transform: translate(2px, -4px); } 50% { transform: translate(5px, 0); } 75% { transform: translate(2px, 4px); } }
@media (prefers-reduced-motion: no-preference) {
	[data-phase="run"] .pd-drift { animation: var(--path) var(--s) ease-in-out infinite; }
}
`;

/*
 * The scattered dots behind a white panel: two layers in ink and one in rust,
 * each drifting on its own path while the panel that holds them is on the
 * screen (the panel carries usePhase's data-phase).
 */
export function PanelDots() {
	return (
		<div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
			<style>{css}</style>
			{DOTS.map((layer) => (
				<i
					key={layer.path}
					className="pd-drift absolute -inset-3"
					style={
						{
							backgroundImage: layer.image,
							backgroundSize: `${layer.size}px ${layer.size}px`,
							"--path": layer.path,
							"--s": `${layer.seconds}s`,
						} as CSSProperties
					}
				/>
			))}
		</div>
	);
}
