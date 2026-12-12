import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHead, PageShell } from "@/components/citerank/v2/shell";
import { OnlineReport } from "@/components/report/online/report";
import { Making, Notice } from "@/components/report/online/waiting";
import { fetchReport, type ReportView } from "@/lib/report-view";

const title = "Your AI visibility report · CiteRank.com";

export const Route = createFileRoute("/report/$id")({
	// A report is for whoever holds its link, so no search engine is asked to list it.
	head: () => ({ meta: [{ title }, { name: "robots", content: "noindex, nofollow" }] }),
	component: ReportPage,
});

/* How long until the page asks again, by where the report stands. A finished or unknown report is not asked for again. */
const ASK_AGAIN_MS: Partial<Record<ReportView["state"], number>> = {
	making: 8000,
	booked: 60_000,
	delayed: 60_000,
	unreachable: 15_000,
};

/* The report at this link, asked for again while it is still being made. A hidden tab waits, and asks the moment it is shown. */
function useReport(id: string): ReportView | undefined {
	const [view, setView] = useState<ReportView>();

	useEffect(() => {
		const stop = new AbortController();
		let timer: number | undefined;

		const ask = async () => {
			window.clearTimeout(timer);
			const found = await fetchReport(id, stop.signal);
			if (stop.signal.aborted) return;
			// A report on show stays on show if a later try cannot reach the API.
			setView((shown) => (found.state === "unreachable" && shown && shown.state !== "unreachable" ? shown : found));
			const wait = ASK_AGAIN_MS[found.state];
			if (wait && !document.hidden) timer = window.setTimeout(() => void ask(), wait);
		};
		const onShown = () => {
			if (!document.hidden) void ask();
		};

		void ask();
		document.addEventListener("visibilitychange", onShown);
		return () => {
			stop.abort();
			window.clearTimeout(timer);
			document.removeEventListener("visibilitychange", onShown);
		};
	}, [id]);

	return view;
}

const dayOf = (iso: string) =>
	new Date(iso).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

type Waiting = Exclude<ReportView, { state: "ready" }>;

function ReportBody({ view, email }: { view: Waiting | undefined; email?: string }) {
	if (!view) return <PageHead title="Opening your report" lede="One moment." />;
	switch (view.state) {
		case "making":
			return <Making site={view.site} askedAt={view.askedAt} email={email} />;
		case "booked":
			return (
				<Notice
					title="Your report is booked"
					lede={`Today’s free reports are all taken. We will make the report for ${view.site} ${view.startsAt ? `on ${dayOf(view.startsAt)}` : "on the next day with room"} and email you the link to this page.`}
				/>
			);
		case "delayed":
			return (
				<Notice
					title="Your report is taking longer"
					lede={`Something went wrong on our side while making the report for ${view.site}. We are looking at it, and will email you the link to this page as soon as it is ready.`}
				/>
			);
		case "missing":
			return (
				<Notice
					title="This report link does not work"
					lede="Check the link in your email. Or ask for a new report here:"
					askAgain
				/>
			);
		default:
			return (
				<Notice
					title="We could not open this report"
					lede="Check your internet connection. This page tries again by itself every few seconds."
				/>
			);
	}
}

function ReportPage() {
	const { id } = Route.useParams();
	const email = useRouterState({ select: (state) => state.location.state.reportEmail });
	const view = useReport(id);
	const announce = (
		<p role="status" className="sr-only">
			{view?.state === "ready" ? "Your report is ready." : ""}
		</p>
	);
	// A finished report has a frame of its own. Until then the page is an ordinary one of the site's.
	if (view?.state === "ready") {
		return (
			<>
				{announce}
				<OnlineReport card={view.card} id={id} />
			</>
		);
	}
	return (
		<PageShell>
			{announce}
			<ReportBody view={view} email={email} />
		</PageShell>
	);
}
