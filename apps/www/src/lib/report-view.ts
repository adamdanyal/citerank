import { REPORT_ENDPOINT } from "@/lib/report";
import { type ReportCard, readReportCard } from "@/lib/report-card/payload";

/*
 * A report's own page reads it from the report API by the id in its address.
 * The id is the link: whoever holds it reads the report, and the API answers
 * with the report's figures only, never who asked for it.
 */

/** A report's id, as the API makes it. Anything else is not asked for. */
const REPORT_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const isReportId = (id: string): boolean => REPORT_ID.test(id);

export const reportPath = (id: string): string => `/report/${id}`;

/** The same report as a PDF, drawn by the API when asked for. */
export const reportPdfUrl = (id: string): string => `${REPORT_ENDPOINT}/${id}/pdf`;

export type ReportView =
	/** Being made. `askedAt` is when the first request for it came in. */
	| { state: "making"; site: string; askedAt: string }
	/** Today's free reports were all taken: it starts on a later day. */
	| { state: "booked"; site: string; startsAt: string }
	/** Every try at it failed. We have been told and are looking at it. */
	| { state: "delayed"; site: string }
	| { state: "ready"; site: string; card: ReportCard }
	/** No report has this id. */
	| { state: "missing" }
	/** The API could not be reached, or said something the page cannot read. */
	| { state: "unreachable" };

const text = (value: unknown): string | undefined => (typeof value === "string" && value ? value : undefined);

function readView(answer: unknown): ReportView {
	const { state, site, askedAt, startsAt, card } = (answer && typeof answer === "object" ? answer : {}) as Record<
		string,
		unknown
	>;
	const name = text(site);
	if (!name) return { state: "unreachable" };
	if (state === "ready") {
		const figures = readReportCard(card);
		return figures ? { state: "ready", site: name, card: figures } : { state: "unreachable" };
	}
	if (state === "booked") return { state: "booked", site: name, startsAt: text(startsAt) ?? "" };
	if (state === "delayed") return { state: "delayed", site: name };
	if (state === "making") return { state: "making", site: name, askedAt: text(askedAt) ?? "" };
	return { state: "unreachable" };
}

export async function fetchReport(id: string, signal?: AbortSignal): Promise<ReportView> {
	if (!isReportId(id)) return { state: "missing" };
	try {
		const response = await fetch(`${REPORT_ENDPOINT}/${id}`, { signal });
		if (response.status === 404) return { state: "missing" };
		if (!response.ok) return { state: "unreachable" };
		return readView(await response.json().catch(() => null));
	} catch {
		return { state: "unreachable" };
	}
}
