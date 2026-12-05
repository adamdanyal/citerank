import type { CSSProperties } from "react";

/*
 * Motion the drawn samples share with the pages they follow. Loops run only
 * inside a `Live` part, so only while on screen. The `sv-` parts are tied to
 * scrolling where the browser can do that, and otherwise keep the `fx-`
 * entrance they also carry, which plays once as they come into view.
 */
const MOTION_CSS = `
@keyframes cx-row{0%{opacity:0;transform:translateY(6px)}6%,100%{opacity:1;transform:none}}
@keyframes cx-who{50%{box-shadow:0 0 0 4px rgb(26 25 23/.12)}}
@keyframes cx-hi{0%,22%{background-color:#fff;box-shadow:0 0 0 1px var(--color-zinc-300),0 6px 16px -10px rgb(26 25 23/.3)}26%,100%{background-color:var(--color-paper-2);box-shadow:0 0 0 1px var(--color-zinc-200)}}
@keyframes cx-btn{0%,100%{box-shadow:0 0 0 0 rgb(26 25 23/.3)}50%{box-shadow:0 0 0 5px rgb(26 25 23/0)}}
@keyframes cx-draw{from{stroke-dashoffset:200}40%,100%{stroke-dashoffset:0}}
@keyframes cx-step{0%{width:0}30%,100%{width:100%}}
@keyframes sv-up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes sv-grow{from{transform:scaleX(0)}to{transform:none}}
@keyframes sv-pop{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:none}}
@keyframes sv-mark{from{background-size:0 100%}to{background-size:100% 100%}}
.cx-step{width:100%}
@media (prefers-reduced-motion: no-preference){
[data-fx="loop"] .cx-row{animation:cx-row 8s ease infinite}
[data-fx="loop"] .cx-who{animation:cx-who 3s ease-in-out infinite}
[data-fx="loop"] .cx-hi{animation:cx-hi 8s infinite}
[data-fx="loop"] .cx-btn{animation:cx-btn 2.4s infinite}
[data-fx="loop"] .cx-draw{stroke-dasharray:200;animation:cx-draw 5s ease infinite}
@media (min-width:40rem){[data-fx="loop"] .cx-step{width:0;animation:cx-step 9s infinite}}
@supports (animation-timeline: view()){
.sv-block.sv-block.sv-block{animation:sv-up linear both;animation-timeline:view();animation-range:entry 0% cover 30%}
.sv-row.sv-row.sv-row{animation:sv-up linear both;animation-timeline:view();animation-range:entry 10% cover 32%}
.sv-bar.sv-bar.sv-bar{transform-origin:left center;animation:sv-grow linear both;animation-timeline:view();animation-range:entry 20% cover 40%}
[data-fx="loop"] .sv-row.sv-row.fx-new{animation:sv-up linear both,fx-new 6s ease-in-out infinite;animation-timeline:view(),auto;animation-range:entry 10% cover 32%,normal}
.sv-pop.sv-pop.sv-pop{animation:sv-pop linear both;animation-timeline:--sv-cells;animation-range:entry 15% cover 40%}
.sv-cells{view-timeline-name:--sv-cells}
.sv-mark.sv-mark.sv-mark{background-image:linear-gradient(var(--color-blue-100),var(--color-blue-100));background-repeat:no-repeat;background-size:100% 100%;background-color:transparent;animation:sv-mark linear both;animation-timeline:view();animation-range:entry 20% cover 40%}
}
}
`;

export function MotionStyles() {
	return <style>{MOTION_CSS}</style>;
}

/** How long after its neighbour a looping part starts, in seconds. */
export function after(seconds: number): CSSProperties {
	return { animationDelay: `${seconds}s` };
}

/** A small green dot that sends out a ring every two seconds, as a list does while it is being kept up to date. */
export function LiveDot() {
	return <span aria-hidden="true" className="fx-ping inline-block size-[7px] rounded-full bg-good" />;
}
