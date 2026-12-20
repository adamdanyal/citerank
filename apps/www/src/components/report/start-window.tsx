import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FOCUS } from "@/components/citerank/v2/kit";
import { trackEvent } from "@/lib/posthog";
import { dropPendingStart, leadStartLinksToTheBox } from "@/lib/start-from-box";
import { QuickReportForm } from "./quick-form";

/*
 * The website box in a window over the page. Every start button opens it, so
 * the visitor stays where they clicked; the box then sends them to sign-up
 * with their website. Escape, the close button and a click on the dimmed page
 * close it.
 */
export function StartWindow() {
	const [open, setOpen] = useState(false);
	const dialog = useRef<HTMLDialogElement>(null);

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
		if (!box.open) box.showModal();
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
			aria-label="Enter your website"
			onClose={() => {
				dropPendingStart();
				setOpen(false);
			}}
			className="m-auto w-[min(35rem,calc(100vw-2rem))] max-w-none rounded-[20px] border-0 bg-white p-0 text-ink shadow-[0_40px_90px_-30px_rgb(26_25_23/0.6)] outline-none backdrop:bg-zinc-950/55 backdrop:backdrop-blur-[3px] max-sm:mt-[12svh]"
		>
			<div className="relative p-5 sm:p-8">
				<QuickReportForm place="start-window" align="start" strong />
				<button
					type="button"
					aria-label="Close"
					onClick={() => dialog.current?.close()}
					className={`absolute top-2.5 right-2.5 grid size-9 place-items-center rounded-full text-zinc-600 transition-colors duration-150 hover:bg-paper-2 hover:text-ink sm:top-5 sm:right-5 ${FOCUS}`}
				>
					<X className="size-4" aria-hidden="true" />
				</button>
			</div>
		</dialog>
	);
}
