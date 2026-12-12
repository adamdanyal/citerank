import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

/** Set by the edge in front of the site, in the order they are trusted. */
const COUNTRY_HEADERS = ["cf-ipcountry", "x-vercel-ip-country", "x-country-code"];

/**
 * The visitor's country, as two capital letters, or null when the edge did not
 * say. The free report asks the AI tools from it. The report API is not behind
 * the same edge, so the site reads the country and sends it along.
 */
export const getVisitorCountry = createServerFn({ method: "GET" }).handler((): string | null => {
	const { headers } = getRequest();
	for (const name of COUNTRY_HEADERS) {
		const value = headers.get(name)?.trim().toUpperCase();
		if (value && /^[A-Z]{2}$/.test(value)) return value;
	}
	return null;
});
