import type { ReactNode } from "react";
import { BODY, SMALL, SUBHEAD } from "@/components/citerank/v2/kit";

/** A share drawn as a bar: the company's own in rust, everyone else's in grey. */
export function Bar({
	label,
	value,
	pct,
	own = false,
	quiet = false,
}: {
	label: ReactNode;
	value: string;
	pct: number;
	own?: boolean;
	/** A bar of the next plan's AI tools, drawn lighter than the headline's. */
	quiet?: boolean;
}) {
	const width = pct > 0 ? Math.max(Math.min(pct, 100), 2) : 0;
	const fill = own ? "bg-rust" : quiet ? "bg-zinc-300" : "bg-zinc-500";
	return (
		<li className="py-3">
			<div className="flex items-baseline justify-between gap-4">
				<span className={`min-w-0 [overflow-wrap:anywhere] ${own ? "font-medium text-ink" : "text-zinc-700"}`}>
					{label}
				</span>
				<span className={`${SMALL} shrink-0 text-zinc-600 tabular-nums`}>{value}</span>
			</div>
			<div className="mt-2 h-2 overflow-hidden rounded-full bg-paper-2">
				<div className={`h-full rounded-full ${fill}`} style={{ width: `${width}%` }} />
			</div>
		</li>
	);
}

/** The head of a card inside a section: its name, and at most one line under it. */
export function CardHead({ title, children }: { title: string; children?: ReactNode }) {
	return (
		<>
			<h3 className={`${SUBHEAD} text-ink`}>{title}</h3>
			{children ? <p className={`${BODY} mt-2 text-zinc-600`}>{children}</p> : null}
		</>
	);
}

/** A quiet note under a section's content: how a figure was counted, or what it does not mean. */
export function Note({ children, className = "" }: { children: ReactNode; className?: string }) {
	return <p className={`${SMALL} max-w-[90ch] text-zinc-600 ${className}`}>{children}</p>;
}
