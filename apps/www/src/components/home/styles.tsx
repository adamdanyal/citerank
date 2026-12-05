/**
 * Scopes the homepage's body face. Popovers and dialogs portal out of the page
 * wrapper, so they take the class too.
 */
export const HOME_FONT_CLASS = "home-font";

// The still arrangement is the design: it is what a screenshot, a crawler or a
// reduced-motion visitor gets, and what every loop opens on.
const css = `
.${HOME_FONT_CLASS} { --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif; font-family: var(--font-sans); }
@keyframes home-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes home-grow { from { transform: scaleX(0); } }
.home-rise { animation: home-rise 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: var(--d, 0ms); }
.home-grow { transform-origin: left; animation: home-grow 900ms cubic-bezier(0.3, 0.7, 0.2, 1) both; animation-delay: var(--d, 0ms); }
.why-line { stroke-dasharray: 1; stroke-dashoffset: 0; }
.why-ring { stroke-dasharray: var(--share) 100; }
@keyframes why-draw { 0%, 8% { stroke-dashoffset: 1; opacity: 1; } 45%, 90% { stroke-dashoffset: 0; opacity: 1; } 100% { stroke-dashoffset: 0; opacity: 0; } }
@keyframes why-area { 0%, 25% { opacity: 0; } 50%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes why-end { 0%, 42% { opacity: 0; } 48%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes why-ring { 0%, 8% { stroke-dasharray: 0 100; } 40%, 90% { stroke-dasharray: var(--share) 100; } 100% { stroke-dasharray: 0 100; } }
@keyframes why-dot { 0%, 10% { opacity: 0.25; transform: scale(1); } 30%, 90% { opacity: 1; transform: scale(1.25); } 100% { opacity: 0.25; transform: scale(1); } }
[data-phase="run"] :is(.why-line, .why-area, .why-end, .why-ring, .why-dot) { animation: 7s ease-in-out calc(var(--d, 0ms) - 3.5s) infinite; }
[data-phase="run"] .why-line { animation-name: why-draw; }
[data-phase="run"] .why-area { animation-name: why-area; }
[data-phase="run"] .why-end { animation-name: why-end; }
[data-phase="run"] .why-ring { animation-name: why-ring; }
[data-phase="run"] .why-dot { animation-name: why-dot; }
.type-line { overflow: hidden; max-width: 100%; white-space: nowrap; }
@keyframes type-1 { 0% { max-width: 0; } 18%, 95% { max-width: 100%; } 100% { max-width: 0; } }
@keyframes type-2 { 0%, 22% { max-width: 0; } 30%, 95% { max-width: 100%; } 100% { max-width: 0; } }
@keyframes type-3 { 0%, 34% { max-width: 0; } 42%, 95% { max-width: 100%; } 100% { max-width: 0; } }
@keyframes type-4 { 0%, 46% { max-width: 0; } 62%, 95% { max-width: 100%; } 100% { max-width: 0; } }
[data-phase="run"] .type-line { animation: 10s steps(48) -6.5s infinite; }
[data-phase="run"] .type-line:nth-of-type(1) { animation-name: type-1; }
[data-phase="run"] .type-line:nth-of-type(2) { animation-name: type-2; }
[data-phase="run"] .type-line:nth-of-type(3) { animation-name: type-3; }
[data-phase="run"] .type-line:nth-of-type(4) { animation-name: type-4; }
.hero-rot { position: relative; display: inline-block; height: 1.25em; vertical-align: bottom; overflow: hidden; transition: width 450ms cubic-bezier(0.65, 0, 0.35, 1) 50ms; }
.hero-ri { display: inline-flex; align-items: center; gap: 0.26em; height: 1.25em; white-space: nowrap; transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1) 120ms, opacity 300ms 120ms; }
.hero-ri:not(:first-child) { position: absolute; left: 0; top: 0; }
.hero-ri::after { content: attr(data-name); }
.hero-ri[data-state="off"] { opacity: 0; transform: translateY(40%); }
.hero-ri[data-state="out"] { opacity: 0; transform: translateY(-40%); transition: transform 350ms cubic-bezier(0.55, 0, 1, 0.45), opacity 200ms; }
@media (max-width: 639px) {
	.hero-rot { display: block; width: 100% !important; }
	.hero-ri { display: flex; justify-content: center; }
	.hero-ri:not(:first-child) { right: 0; }
	.hero-ri::after { content: attr(data-short); }
}
@media (prefers-reduced-motion: reduce) { .home-rise, .home-grow, .why-line, .why-area, .why-end, .why-ring, .why-dot, .type-line { animation: none; } .hero-rot, .hero-ri { transition: none; } }
`;

export function HomeStyles() {
	return <style>{css}</style>;
}

/** Staggers an entrance by `ms`, for elements carrying home-rise or home-grow. */
export function delay(ms: number): React.CSSProperties {
	return { "--d": `${ms}ms` } as React.CSSProperties;
}
