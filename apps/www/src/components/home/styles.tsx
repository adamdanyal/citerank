/**
 * Scopes the homepage's body face. Popovers and dialogs portal out of the page
 * wrapper, so they take the class too.
 */
export const HOME_FONT_CLASS = "home-font";

// Entrance motion only: the static end state is the design, which is what a
// screenshot, a crawler, or a reduced-motion visitor gets.
const css = `
.${HOME_FONT_CLASS} { --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif; font-family: var(--font-sans); }
@keyframes home-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes home-grow { from { transform: scaleX(0); } }
.home-rise { animation: home-rise 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: var(--d, 0ms); }
.home-grow { transform-origin: left; animation: home-grow 900ms cubic-bezier(0.3, 0.7, 0.2, 1) both; animation-delay: var(--d, 0ms); }
@keyframes hero-word { from { opacity: 0; transform: translateY(0.2em); } to { opacity: 1; transform: none; } }
.hero-word { animation: hero-word 420ms cubic-bezier(0.2, 0.7, 0.2, 1) both; }
.why-line { stroke-dasharray: 1; stroke-dashoffset: 0; }
.why-ring { stroke-dasharray: var(--share) 100; }
[data-phase="armed"] .why-line { stroke-dashoffset: 1; }
[data-phase="armed"] .why-ring { stroke-dasharray: 0 100; }
[data-phase="armed"] .why-area, [data-phase="armed"] .why-dot { opacity: 0; }
@keyframes why-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes why-ring { from { stroke-dasharray: 0 100; } to { stroke-dasharray: var(--share) 100; } }
@keyframes why-fade { from { opacity: 0; } to { opacity: 1; } }
[data-phase="run"] .why-line { animation: why-draw 1400ms cubic-bezier(0.3, 0.7, 0.2, 1) both; }
[data-phase="run"] .why-area { animation: why-fade 900ms 500ms ease-out both; }
[data-phase="run"] .why-ring { animation: why-ring 1300ms cubic-bezier(0.3, 0.7, 0.2, 1) both; }
[data-phase="run"] .why-dot { animation: why-fade 260ms ease-out both; animation-delay: calc(var(--i) * 14ms); }
@media (prefers-reduced-motion: reduce) { .home-rise, .home-grow, .hero-word, .why-line, .why-area, .why-ring, .why-dot { animation: none; } }
`;

export function HomeStyles() {
	return <style>{css}</style>;
}

/** Staggers an entrance by `ms`, for elements carrying home-rise or home-grow. */
export function delay(ms: number): React.CSSProperties {
	return { "--d": `${ms}ms` } as React.CSSProperties;
}
