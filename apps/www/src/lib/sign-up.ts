import { ENTRY_PLAN, usd } from "@/data/product";

export const SIGN_UP_BUTTON = "Start for free";

/** The button in the site's header, on every page. */
export const HEADER_BUTTON = "Start for free";

/** The button on a plan's card. */
export const PLAN_BUTTON = "Start for free";

/** A start button that stands beside START_NOTE. */
export const START_BUTTON = "Start for free";

export const START_NOTE = `No card needed. Plans from ${usd(ENTRY_PLAN.monthlyUsd)} a month.`;

/** On the page of an AI tool that is not running yet, this stands in place of the start button and opens an email to the team. */
export const NOTIFY_BUTTON = "Tell me when it is ready";

export const PRICE_LINE = `First check free, no card. Then from ${usd(ENTRY_PLAN.monthlyUsd)} a month.`;
