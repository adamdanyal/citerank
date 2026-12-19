import { ENTRY_PLAN, FIRST_MONTH_OFFER, TRIAL, usd } from "@/data/product";

export const SIGN_UP_BUTTON = "Start for $0";

/** The button beside a price that includes paid extras. The free trial does not cover them, so it names that price and no $0. */
export const withExtrasButton = (price: string) => `Get started for ${price}`;

/** The button in the site's header, on every page. */
export const HEADER_BUTTON = "Start for $0";

/** The button on a plan's card. It names the trial, so the line under it does not. */
export const PLAN_BUTTON = `Start a ${TRIAL.days}-day trial for $0`;

/** A button that names the trial stands beside TRIAL_NOTE, which says a card is needed. */
export const TRIAL_BUTTON = `Start a ${TRIAL.days}-day trial for $0`;

export const TRIAL_NOTE = `Card required. Then from ${usd(ENTRY_PLAN.monthlyUsd)} a month.`;

/** On the page of an AI tool that is not running yet, this stands in place of the trial button and opens an email to the team. */
export const NOTIFY_BUTTON = "Tell me when it is ready";

export const PRICE_LINE = `${TRIAL.days}-day free trial, card required. Then from ${usd(ENTRY_PLAN.monthlyUsd)} a month.`;

export const BUY_NOW_LINE = `Or buy now and take ${FIRST_MONTH_OFFER.percentOff}% off your first month.`;
