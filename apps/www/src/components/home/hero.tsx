import { CLOUD_ENTRY_PRICE_USD } from "@workspace/config/plans";
import { cloudSignupUrl, demoSiteUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { DEMO_BRAND_PATH } from "@/components/citerank/product/data";
import { Product, type ScreenId } from "@/components/citerank/product/product";
import { externalRel } from "@/lib/external-link";
import { trackEvent } from "@/lib/posthog";
import { SIGN_UP_BUTTON } from "@/lib/sign-up";

// One size and box model for both buttons, so they sit on the same line.
const BUTTON =
	"inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 text-base font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

const SCREENS: ScreenId[] = [
	"overview",
	"visibility",
	"share-of-voice",
	"sentiment",
	"responses",
	"query-fan-out",
	"citations",
	"opportunities",
];

function titleWords(title: string) {
	let at = 0;
	return title.split(" ").map((word) => {
		const entry = { word, at };
		at += word.length + 1;
		return entry;
	});
}

const DEFAULT_LEDE = "Your buyers ask AI who to choose. See who it names, and what to fix when it is not you.";

/* Title, lede and source are overridden when a visitor arrives from an AI assistant, or on a tested variant. */
export function Hero({
	title = "Know what AI says about your brand",
	lede = DEFAULT_LEDE,
	from = "marketing-hero",
}: {
	title?: string;
	lede?: ReactNode;
	from?: ReferralSource;
} = {}) {
	const signupUrl = cloudSignupUrl(from);
	const demoUrl = demoSiteUrl(from, DEMO_BRAND_PATH);
	// The display size suits a short slogan; a longer headline steps down so it holds to two lines.
	const short = title.length <= 16;

	return (
		<section className="relative overflow-hidden bg-white">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgb(0_0_0/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.04)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
			/>

			<div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 md:px-6 md:pt-20 lg:pb-28">
				<div className="mx-auto flex max-w-3xl flex-col items-center text-center">
					<h1
						className={`font-semibold text-balance text-zinc-950 ${short ? "text-[3.5rem] leading-[0.95] tracking-[-0.045em] sm:text-7xl lg:text-[6.5rem]" : "text-[2.75rem] leading-[1] tracking-[-0.04em] sm:text-6xl lg:text-7xl"}`}
					>
						{titleWords(title).map(({ word, at }) => (
							<Fragment key={at}>
								{at > 0 ? " " : null}
								{/* A display-size line break at a hyphen ("e-" / "commerce") reads as a typo. */}
								{word.includes("-") ? <span className="whitespace-nowrap">{word}</span> : word}
							</Fragment>
						))}
					</h1>
					<p data-speakable className="mt-6 max-w-[60ch] text-balance text-[17px]/7 text-zinc-600 md:text-xl/8">
						{lede}
					</p>
					<div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
						<a
							href={signupUrl}
							onClick={() => trackEvent("signup_click", { from })}
							className={`${BUTTON} bg-blue-600 text-white hover:bg-blue-700`}
						>
							{SIGN_UP_BUTTON}
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
						<a
							href={demoUrl}
							target="_blank"
							rel={externalRel(demoUrl)}
							onClick={() => trackEvent("demo_open", { from })}
							className={`${BUTTON} bg-white text-zinc-950 ring-1 ring-inset ring-zinc-200 hover:bg-zinc-50 hover:ring-zinc-300`}
						>
							Try the live demo
							<ArrowUpRight className="size-4" aria-hidden="true" />
						</a>
					</div>
					<p className="mt-5 text-balance text-sm text-zinc-500">
						From ${CLOUD_ENTRY_PRICE_USD} a month. Try the live demo first, no sign-up needed.
					</p>
				</div>

				<Product
					screen="overview"
					tabs={SCREENS}
					from={from}
					className="mx-auto mt-16 max-w-5xl shadow-[0_32px_64px_-32px_rgb(26_25_23/0.28)] md:mt-20"
				/>
			</div>
		</section>
	);
}
