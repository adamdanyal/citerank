import { DEFAULT_APP_ICON } from "@workspace/config/constants";
import { X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { FOCUS } from "@/components/citerank/v2/kit";
import { toolsOnSale } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { dropPendingStart, leadStartLinksToTheBox, takePendingStart } from "@/lib/start-from-box";
import { StackedReportForm } from "./quick-form";

/* The AI tools a buyer knows by sight, as the window's picture: each mark once, so Google's two tools and ChatGPT with ads do not repeat one. */
const SHOWN_MARKS = [...new Set(toolsOnSale().map((tool) => appIconId(tool.icon ?? tool.id)))].slice(0, 6);

/*
 * The website box in a window over the page. A start button opens it, so the
 * visitor stays where they clicked; the box then sends them to sign-up with
 * their website. From the top: the AI tools' marks, the question, one line
 * from us, the field and its button. Escape, the close button and a click on
 * the dimmed page close it.
 */
export function StartWindow() {
	const [open, setOpen] = useState(false);
	const dialog = useRef<HTMLDialogElement>(null);
	const head = useId();

	useEffect(
		() =>
			leadStartLinksToTheBox(() => {
				trackEvent("start_window", { from: window.location.pathname });
				setOpen(true);
			}),
		[],
	);

	useEffect(() => {
		const box = dialog.current;
		if (!open || !box) return;
		try {
			if (!box.open) box.showModal();
		} catch {
			// The window could not open: the button does what it says and opens sign-up.
			const led = takePendingStart();
			setOpen(false);
			if (led) window.location.assign(led);
			return;
		}
		// On a touch screen the field is not given the cursor, so the keyboard does not cover the window.
		if (window.matchMedia("(pointer: coarse)").matches) box.focus();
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
			aria-labelledby={head}
			tabIndex={-1}
			onClose={() => {
				dropPendingStart();
				setOpen(false);
			}}
			className="m-auto w-[min(27.5rem,calc(100vw-2rem))] max-w-none rounded-[20px] border-0 bg-white p-0 text-ink shadow-[0_40px_90px_-30px_rgb(26_25_23/0.6)] outline-none backdrop:bg-zinc-950/55 backdrop:backdrop-blur-[3px] max-sm:mt-[9svh]"
		>
			<div className="relative px-5 pt-11 pb-6 sm:px-6 sm:pt-12">
				<div aria-hidden="true" className="flex justify-center -space-x-2.5">
					{SHOWN_MARKS.map((mark) => (
						<span
							key={mark}
							className="grid size-12 place-items-center rounded-full bg-white shadow-[0_0_0_1px_rgb(26_25_23/0.1),0_2px_6px_rgb(26_25_23/0.1)]"
						>
							<AppLogo id={mark} className="size-6" />
						</span>
					))}
				</div>
				<h2
					id={head}
					className="mt-7 font-heading text-[1.75rem] leading-[1.06] font-semibold tracking-[-0.03em] text-balance text-ink sm:text-[2rem]"
				>
					Is AI recommending your brand?
				</h2>
				<div className="mt-4 flex items-center gap-3">
					<img src={DEFAULT_APP_ICON} alt="" width={40} height={40} className="size-10 shrink-0" />
					<p className="relative rounded-[12px] border border-zinc-200 bg-paper-2 px-3.5 py-2.5 text-[0.875rem] leading-snug text-zinc-700">
						<span
							aria-hidden="true"
							className="absolute top-1/2 -left-[5.5px] size-2.5 -translate-y-1/2 rotate-45 border-b border-l border-zinc-200 bg-paper-2"
						/>
						Our AI agents read your site and get to work.
					</p>
				</div>
				<div className="mt-6">
					<StackedReportForm place="start-window" />
				</div>
				<button
					type="button"
					aria-label="Close"
					onClick={() => dialog.current?.close()}
					className={`absolute top-2.5 right-2.5 grid size-9 place-items-center rounded-full text-zinc-600 transition-colors duration-150 hover:bg-paper-2 hover:text-ink ${FOCUS}`}
				>
					<X className="size-4" aria-hidden="true" />
				</button>
			</div>
		</dialog>
	);
}
