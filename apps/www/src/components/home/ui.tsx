export function SectionHeading({
	title,
	lede,
	label,
	align = "left",
	as: Heading = "h2",
}: {
	title: React.ReactNode;
	lede?: React.ReactNode;
	/** A few words on a pill over the heading, naming what the section is. */
	label?: string;
	align?: "left" | "center";
	as?: "h2" | "h3";
}) {
	const centered = align === "center";
	return (
		<div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
			{label ? (
				<p
					className={`mb-5 w-fit rounded-full bg-white px-3 py-1 text-[13px] font-medium text-zinc-700 ring-1 ring-zinc-200 ${centered ? "mx-auto" : ""}`}
				>
					{label}
				</p>
			) : null}
			<Heading className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-balance text-zinc-950 md:text-[2.75rem]">
				{title}
			</Heading>
			{lede ? (
				<p
					className={`mt-4 text-pretty text-base/7 text-zinc-600 md:text-lg/8 ${centered ? "mx-auto max-w-[54ch]" : "max-w-[56ch]"}`}
				>
					{lede}
				</p>
			) : null}
		</div>
	);
}

/** The frame every card on the page shares, so surfaces read as one system. */
export const CARD = "rounded-2xl bg-white shadow-card";

/** Marks sample data as sample data, wherever an illustration invents a brand. */
export function ExampleTag({ children, className = "" }: { children: React.ReactNode; className?: string }) {
	return (
		<p className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-zinc-500 ${className}`}>
			<span className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[0.75rem] font-medium text-amber-700 ring-1 ring-amber-200">
				Example
			</span>
			{children}
		</p>
	);
}

/** Browser chrome around product screenshots, so they read as the real app rather than a picture. */
export function BrowserFrame({
	children,
	url,
	className = "",
}: {
	children: React.ReactNode;
	/** The address shown in the bar, without its scheme. */
	url?: string;
	className?: string;
}) {
	return (
		<div className={`overflow-hidden rounded-xl bg-white shadow-card ${className}`}>
			<div
				aria-hidden="true"
				className="relative flex h-8 items-center gap-1.5 border-b border-zinc-200/80 bg-zinc-50/80 px-3.5"
			>
				<span className="size-2.5 rounded-full bg-zinc-300" />
				<span className="size-2.5 rounded-full bg-zinc-300" />
				<span className="size-2.5 rounded-full bg-zinc-300" />
				{url ? (
					<span className="absolute inset-x-16 mx-auto w-fit max-w-[60%] truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-zinc-500 ring-1 ring-zinc-200/80">
						{url}
					</span>
				) : null}
			</div>
			{children}
		</div>
	);
}
