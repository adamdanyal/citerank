import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/posthog";
import { ReportPitch } from "./report-pitch";

const KEY = "citerank.report-window";
const DAY_MS = 86_400_000;
/* How long the window stays away after it was closed, or after a website was sent from it. */
const AWAY_DAYS = { closed: 14, used: 30 } as const;
const OPEN_AFTER_MS = 12_000;
const EXIT_AFTER_MS = 5_000;
const RETRY_MS = 3_000;

type Stamp = Partial<Record<keyof typeof AWAY_DAYS, number>>;

function load(): Stamp {
	try {
		return JSON.parse(window.localStorage.getItem(KEY) ?? "{}") as Stamp;
	} catch {
		return {};
	}
}

function mark(what: keyof typeof AWAY_DAYS) {
	try {
		window.localStorage.setItem(KEY, JSON.stringify({ ...load(), [what]: Date.now() }));
	} catch {
		// Private mode refuses storage: the window may then come back on a later visit.
	}
}

/* One showing a visit, whatever the visitor did with it. */
function seenThisVisit(): boolean {
	try {
		return window.sessionStorage.getItem(KEY) !== null;
	} catch {
		return false;
	}
}

function away(): boolean {
	const stamp = load();
	const now = Date.now();
	const kept = (Object.keys(AWAY_DAYS) as (keyof typeof AWAY_DAYS)[]).some((what) => {
		const at = stamp[what];
		return at !== undefined && now - at < AWAY_DAYS[what] * DAY_MS;
	});
	return kept || seenThisVisit();
}

/*
 * The free report's offer in a window over the home page. It opens once a
 * visit: twelve seconds after the page, or sooner when the pointer leaves
 * through the top. It stays away for days after it was closed or used. The
 * cookie question, when it is open, waits under the window and is answered
 * once the window is closed.
 */
export function ReportPopup() {
	const [open, setOpen] = useState(false);
	const shown = useRef(false);
	const dialog = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		if (away()) return;
		const startedAt = Date.now();
		let retry: number | undefined;

		const show = (how: "timer" | "exit") => {
			if (shown.current) return;
			if (document.visibilityState === "hidden") {
				window.clearTimeout(retry);
				retry = window.setTimeout(() => show(how), RETRY_MS);
				return;
			}
			shown.current = true;
			try {
				window.sessionStorage.setItem(KEY, "1");
			} catch {
				// Without storage it can only open once a page anyway.
			}
			trackEvent("report_window", { how });
			setOpen(true);
		};
		const leaving = (event: MouseEvent) => {
			if (event.clientY <= 0 && event.relatedTarget === null && Date.now() - startedAt >= EXIT_AFTER_MS) show("exit");
		};
		const timer = window.setTimeout(() => show("timer"), OPEN_AFTER_MS);
		document.addEventListener("mouseout", leaving);
		return () => {
			window.clearTimeout(timer);
			window.clearTimeout(retry);
			document.removeEventListener("mouseout", leaving);
		};
	}, []);

	useEffect(() => {
		const box = dialog.current;
		if (!open || !box) return;
		if (!box.open) box.showModal();
		// On a touch screen the field is not given the cursor, so the keyboard does not cover the offer.
		if (window.matchMedia("(pointer: coarse)").matches) box.focus();
		// A click on the dimmed page around the window closes it, as Escape does from the keyboard.
		const outside = (event: MouseEvent) => {
			if (event.target === box) box.close();
		};
		box.addEventListener("click", outside);
		return () => box.removeEventListener("click", outside);
	}, [open]);

	if (!open) return null;

	return (
		<dialog
			ref={dialog}
			data-cta="exit-popup"
			aria-labelledby="report-window-head"
			tabIndex={-1}
			onClose={() => {
				mark("closed");
				setOpen(false);
			}}
			className="m-auto w-[min(50rem,calc(100vw-2rem))] max-w-none overflow-visible rounded-[22px] bg-transparent p-0 outline-none backdrop:bg-zinc-950/55 backdrop:backdrop-blur-[3px]"
		>
			<div className="relative shadow-[0_40px_90px_-30px_rgb(26_25_23/0.6)]">
				<ReportPitch place="exit-popup" headingId="report-window-head" onStart={() => mark("used")} />
				<button
					type="button"
					aria-label="Close"
					onClick={() => dialog.current?.close()}
					className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-white text-zinc-700 shadow-[0_1px_4px_rgb(26_25_23/0.25)] ring-1 ring-zinc-200 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
				>
					<X className="size-4" aria-hidden="true" />
				</button>
			</div>
		</dialog>
	);
}
