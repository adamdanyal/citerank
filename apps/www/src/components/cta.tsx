import { CLOUD_ENTRY_PRICE_USD } from "@workspace/config/plans";
import { CloudSignupCTA } from "./cta-buttons";

export function CTA() {
	return (
		<section className="relative border-b border-zinc-200 bg-white">
			<div aria-hidden="true" className="pointer-events-none absolute inset-0" />
			<div className="relative mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-24">
				<div className="grid items-center gap-10 lg:grid-cols-12">
					<div className="lg:col-span-7">
						<h2 className="max-w-[18ch] text-4xl font-semibold leading-[1.05] tracking-tight text-balance text-zinc-950 md:text-5xl">
							Start tracking AI answers today.
						</h2>
						<p className="mt-5 max-w-[52ch] text-pretty text-zinc-600 md:text-lg">
							Sign up for the cloud and we run everything for you from ${CLOUD_ENTRY_PRICE_USD}/mo, with unlimited seats
							and API/MCP access on every plan.
						</p>
						<div className="mt-7 flex flex-wrap items-center gap-2">
							<CloudSignupCTA />
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
