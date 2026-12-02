import { hasTrial, TRIAL_DAYS, TRIAL_ENTRY_PRICE_USD, TRIAL_PLAN_NAMES } from "@workspace/config/trial";

export { TRIAL_RATE_NOTE } from "@workspace/config/trial";

export const TRIAL_OFFER = `Try ${TRIAL_PLAN_NAMES} free for ${TRIAL_DAYS} days`;

export const TRIAL_OFFER_WITH_PRICE = `${TRIAL_OFFER}, then from $${TRIAL_ENTRY_PRICE_USD} a month.`;

/** The site's main sign-up button, so the button itself says what starting costs. */
export const TRIAL_BUTTON = `Start ${TRIAL_DAYS}-day free trial`;

export function planButtonLabel(key: string, name: string): string {
	return hasTrial(key) ? "Start free trial" : `Get ${name}`;
}
