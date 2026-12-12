import { createFileRoute } from "@tanstack/react-router";
import { OnlineReport } from "@/components/report/online/report";
import { EXAMPLE_REPORT } from "@/data/report-example";
import { EXAMPLE_REPORT_PATH } from "@/lib/report";
import { canonicalUrl, ogMeta } from "@/lib/seo";

const title = "Example AI Visibility Report · CiteRank.com";
const description =
	"An example of the free AI visibility report, for a made-up coffee shop: how often AI names it, who it names instead, every question asked and what to do first.";

export const Route = createFileRoute("/report/example")({
	head: () => ({
		meta: [
			{ title },
			{ name: "description", content: description },
			...ogMeta({ title, description, path: EXAMPLE_REPORT_PATH }),
		],
		links: [{ rel: "canonical", href: canonicalUrl(EXAMPLE_REPORT_PATH) }],
	}),
	component: () => <OnlineReport card={EXAMPLE_REPORT} />,
});
