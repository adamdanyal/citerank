import { FileText, Maximize2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FOCUS, SMALL } from "@/components/citerank/v2/kit";
import { OnlineReport } from "@/components/report/online/report";
import { EXAMPLE_REPORT } from "@/data/report-example";

const NAME = `${EXAMPLE_REPORT.companyName} example report`;

/*
 * The example report, shown in the page as the report's own page draws it and
 * cut to one height. It is a picture until clicked: then the same report opens
 * large over the page, where it scrolls and its section list works.
 */
export function ExampleEmbed() {
	const dialog = useRef<HTMLDialogElement>(null);
	const scroller = useRef<HTMLDivElement>(null);
	const [open, setOpen] = useState(false);

	// The page under the open report stays where it is.
	useEffect(() => {
		if (!open) return;
		const root = document.documentElement;
		const before = root.style.overflow;
		root.style.overflow = "hidden";
		return () => {
			root.style.overflow = before;
		};
	}, [open]);

	function show() {
		setOpen(true);
		dialog.current?.showModal();
	}

	return (
		<>
			<div className="overflow-hidden rounded-card bg-white shadow-lift ring-1 ring-zinc-200">
				<div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-5 py-3">
					<span className="flex items-center gap-2 text-[0.8125rem] font-medium text-ink">
						<FileText aria-hidden="true" className="size-4 text-rust" />
						{NAME}
					</span>
					<span className="text-[0.75rem] text-zinc-600">Read-only preview</span>
				</div>
				<div className="relative h-[30rem] overflow-hidden sm:h-[38rem]">
					{/* The report as it is drawn on its own page. Nothing in it takes a click or the keyboard here. */}
					<div inert aria-hidden="true" className="pointer-events-none select-none">
						<OnlineReport card={EXAMPLE_REPORT} embedding={{ idPrefix: "preview-" }} />
					</div>
					<button
						type="button"
						onClick={show}
						className={`group absolute inset-0 grid w-full place-items-center bg-white/40 ${FOCUS}`}
					>
						<span className="flex w-[17rem] max-w-[calc(100%-2rem)] flex-col items-center rounded-card bg-white px-6 py-6 text-center shadow-lift ring-1 ring-zinc-200">
							<span
								aria-hidden="true"
								className="grid size-11 place-items-center rounded-[10px] bg-rust text-paper transition-colors duration-150 group-hover:bg-blue-700"
							>
								<Maximize2 className="size-5" />
							</span>
							<span className="mt-4 text-[1rem] font-medium text-ink">Click or tap to view report</span>
							<span className="mt-1 text-[0.75rem] text-zinc-600">Explore the full example in a larger view</span>
						</span>
					</button>
				</div>
			</div>

			<dialog
				ref={dialog}
				aria-label={NAME}
				onClose={() => {
					setOpen(false);
					// A jump inside the report left its part in the address. The page's own address comes back.
					if (window.location.hash) {
						window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
					}
				}}
				className="m-auto h-[calc(100dvh-5rem)] w-[calc(100vw-3rem)] max-w-none overflow-clip rounded-card bg-white p-0 shadow-lift backdrop:bg-ink/50 max-sm:h-[calc(100dvh-2rem)] max-sm:w-[calc(100vw-1rem)]"
			>
				{/* Only the report's own box scrolls: a jump to one of its parts must never move the bar above it. */}
				<div className="flex h-full flex-col overflow-clip">
					<div className="flex shrink-0 items-center justify-between gap-4 border-b border-zinc-200 py-2 pr-2 pl-5">
						<span className={`${SMALL} font-medium text-ink`}>{NAME}</span>
						<button
							type="button"
							aria-label="Close report preview"
							onClick={() => dialog.current?.close()}
							className={`grid size-11 place-items-center rounded-[10px] text-zinc-700 transition-colors duration-150 hover:bg-paper-2 ${FOCUS}`}
						>
							<X aria-hidden="true" className="size-5" />
						</button>
					</div>
					<div ref={scroller} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
						{/* Drawn only while open, so the page carries one working copy at most. */}
						{open ? (
							<OnlineReport card={EXAMPLE_REPORT} embedding={{ idPrefix: "example-", scrollRoot: scroller }} />
						) : null}
					</div>
				</div>
			</dialog>
		</>
	);
}
