import { type ReactNode, useState } from "react";
import { trackEvent } from "@/lib/posthog";
import { PREVIEW } from "./data";
import { Press, Still } from "./parts";
import {
	Citations,
	FanOut,
	Opportunities,
	Overview,
	Prompts,
	Responses,
	type ScreenProps,
	Sentiment,
	ShareOfVoice,
	Visibility,
} from "./screens";

/* Each screen, under the name the app gives it and at the address the demo serves it from. */
const SCREENS = {
	overview: { label: "Overview", path: "", view: Overview },
	visibility: { label: "Visibility", path: "/visibility", view: Visibility },
	"share-of-voice": { label: "Share of Voice", path: "/share-of-voice", view: ShareOfVoice },
	sentiment: { label: "Sentiment", path: "/sentiment", view: Sentiment },
	responses: { label: "Responses", path: "/responses", view: Responses },
	"query-fan-out": { label: "Query Fan-Out", path: "/query-fan-out", view: FanOut },
	citations: { label: "Citations", path: "/citations", view: Citations },
	opportunities: { label: "Opportunities", path: "/opportunities", view: Opportunities },
	prompts: { label: "Prompts", path: "/settings/prompts", view: Prompts },
} satisfies Record<string, { label: string; path: string; view: (props: ScreenProps) => ReactNode }>;

export type ScreenId = keyof typeof SCREENS;

/* Behind tabs the screens share one frame, so most keep to their first block and the frame holds its height. */
const WHOLE_IN_TABS: ScreenId[] = ["overview", "responses"];

/*
 * The product, as HTML. Never a picture of it and never a frame around it: the
 * words can be read by a person, a search engine and an AI assistant alike, it
 * lays itself out for the width it is given, and its tabs, filters and charts
 * answer like the real ones.
 *
 * `tabs` adds a row for moving between screens. `lead` keeps to a screen's
 * first block. `still` draws it as a picture, for inside a link. `peek` is a
 * height to fade it out at.
 */
export function Product({
	screen = "overview",
	tabs,
	lead = false,
	still = false,
	peek = "",
	className = "",
}: {
	screen?: ScreenId;
	tabs?: ScreenId[];
	lead?: boolean;
	still?: boolean;
	peek?: string;
	className?: string;
}) {
	const [current, setCurrent] = useState<ScreenId>(screen);
	const shown = SCREENS[current];
	const brief = lead || (tabs ? !WHOLE_IN_TABS.includes(current) : false);
	const View = shown.view;

	return (
		<figure
			data-slot={`product-${screen}`}
			data-kind="product"
			data-nosnippet
			aria-hidden={still || undefined}
			className={`min-w-0 overflow-hidden rounded-card bg-paper text-left font-sans text-base font-normal text-ink ring-1 ring-zinc-200 ${className}`}
		>
			<Still value={still}>
				{tabs ? (
					<nav aria-label="Product screens" className="flex gap-1 overflow-x-auto border-b border-zinc-200 px-2 py-1.5">
						{tabs.map((id) => (
							<Press
								key={id}
								pressed={id === current}
								onPress={() => {
									setCurrent(id);
									trackEvent("product_screen", { screen: id });
								}}
								className={`inline-flex h-10 shrink-0 items-center rounded-lg px-3 text-sm whitespace-nowrap ${
									id === current ? "bg-paper-2 font-medium text-ink" : "text-zinc-600 hover:text-ink"
								}`}
							>
								{SCREENS[id].label}
							</Press>
						))}
					</nav>
				) : null}
				<div className={`@container p-3 sm:p-4 ${peek}`}>
					<View lead={brief} />
				</div>
				{peek ? null : (
					<figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-zinc-200 px-4 py-2 text-sm text-zinc-600">
						<span>Sample data. {PREVIEW.brand} is a made-up brand.</span>
					</figcaption>
				)}
			</Still>
		</figure>
	);
}
