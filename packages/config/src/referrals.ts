/** Links back to our sites carry a `ref` naming the surface clicked, since each wants different things. */

// Local and staging builds of the Vite apps point these elsewhere; the CLI runs outside Vite, where import.meta.env is undefined.
const env = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;

export const MARKETING_SITE_URL = env?.VITE_MARKETING_SITE_URL || "https://citerank.com";
export const CLOUD_APP_URL = env?.VITE_CLOUD_APP_URL || "https://app.citerank.com";
const DEMO_SITE_URL = env?.VITE_DEMO_SITE_URL || "https://demo.citerank.com";

/** A closed set: in analytics a typo is indistinguishable from a real source. */
export type ReferralSource =
	| "cli"
	| "self-hosted-signin"
	| "self-hosted-signup"
	| "cloud-signin"
	| "cloud-signup"
	| "marketing-cta"
	| "marketing-nav"
	| "marketing-hero"
	| "marketing-ai-referral"
	| "marketing-demo-frame"
	| "marketing-closing"
	| "marketing-pricing-closing"
	| "marketing-aeo-for-hero"
	| "marketing-aeo-for-closing"
	| "marketing-profound-users-hero"
	| "marketing-profound-users-closing"
	| "marketing-features-hero"
	| "marketing-features-closing"
	| "marketing-page-cta"
	| "marketing-box"
	| "marketing-report"
	| "marketing-vision"
	| "marketing-about"
	| "marketing-support"
	| "marketing-webmcp"
	| "demo-chat"
	| "demo-header"
	| "demo-read-only"
	| "demo-opportunities"
	| "marketing-plan-lite"
	| "marketing-plan-starter"
	| "marketing-plan-basic"
	| "marketing-plan-pro"
	| "marketing-plan-business"
	| "marketing-pricing-starter"
	| "marketing-pricing-basic"
	| "marketing-pricing-pro"
	| "marketing-pricing-business";

function tagged(url: string, ref: ReferralSource): string {
	const link = new URL(url);
	link.searchParams.set("ref", ref);
	return link.toString();
}

export function marketingUrl(path: string, ref: ReferralSource): string {
	return tagged(new URL(path, MARKETING_SITE_URL).toString(), ref);
}

/** Routes new visitors to sign-up on its own. */
export function cloudAppUrl(ref: ReferralSource): string {
	return tagged(`${CLOUD_APP_URL}/`, ref);
}

export function cloudSignupUrl(ref: ReferralSource): string {
	return tagged(`${CLOUD_APP_URL}/sign-up`, ref);
}

/** Sign-up for a visitor who typed their website into the site's box: the app's setup opens with it filled in. */
export function cloudSignupUrlFor(website: string, ref: ReferralSource, from?: string): string {
	const link = new URL(cloudSignupUrl(ref));
	link.searchParams.set("website", website);
	if (from) link.searchParams.set("from", from);
	return link.toString();
}

export function cloudPricingUrl(ref: ReferralSource): string {
	return marketingUrl("/pricing", ref);
}

/** Booking a call with the team, which happens on the agency page. */
export function bookDemoUrl(ref: ReferralSource): string {
	return marketingUrl("/agency", ref);
}

export function demoSiteUrl(ref: ReferralSource, path = "/"): string {
	return tagged(new URL(path, DEMO_SITE_URL).toString(), ref);
}
