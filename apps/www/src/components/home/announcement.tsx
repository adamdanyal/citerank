import { ArrowRight } from "lucide-react";
import { REPORT_PATH } from "@/lib/report";

/* One line above the bar, for the thing a returning visitor has not seen yet. */
export function Announcement() {
	return (
		<aside aria-label="Announcement" className="border-b border-blue-600/15 bg-blue-50">
			<p className="mx-auto max-w-6xl px-4 py-2.5 text-center text-[13px]/5 text-balance text-zinc-700 md:px-6">
				Is AI naming your brand? See it in a free report, sent by email.{" "}
				<a
					href={REPORT_PATH}
					className="inline-flex items-center gap-1 rounded-sm font-medium whitespace-nowrap text-blue-700 underline decoration-dotted underline-offset-4 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
				>
					Get the free report
					<ArrowRight className="size-3.5" aria-hidden="true" />
				</a>
			</p>
		</aside>
	);
}
