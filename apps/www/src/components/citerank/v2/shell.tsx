import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Announcement } from "@/components/home/announcement";
import { Navbar } from "@/components/navbar";
import { SignUpNudge } from "../signup-nudge";
import { ACTION_SM, DISPLAY, LEAD, PANEL, PANEL_PAD, Page } from "./kit";

export const SKIP_LINK = `${ACTION_SM} sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50`;

/* The shell every marketing page shares: the line of news, the white bar, full-width sections on warm paper, the footer. */
export function PageShell({ children }: { children: ReactNode }) {
	return (
		<div className="cr-v2 min-h-screen bg-paper antialiased">
			<a href="#content" className={SKIP_LINK}>
				Skip to content
			</a>
			<Announcement />
			<Navbar wide />
			<main id="content">{children}</main>
			<Footer wide />
			<SignUpNudge />
		</div>
	);
}

/** An inner page's opening: the h1 and one sentence under it. It brings little space below, so the first section sits close to the head that introduces it. */
export function PageHead({
	title,
	lede,
	children,
	fillPhone = false,
}: {
	title: string;
	lede?: ReactNode;
	children?: ReactNode;
	/**
	 * For a page whose next section is a large picture: on a phone the head takes the whole first screen,
	 * so the words are what paints first and the picture loads as the visitor scrolls to it.
	 */
	fillPhone?: boolean;
}) {
	return (
		<section
			className={`${PANEL} pt-12 pb-3 sm:pt-16 sm:pb-4 lg:pt-24 ${fillPhone ? "max-sm:flex max-sm:min-h-[calc(100svh-3.5625rem)] max-sm:flex-col max-sm:justify-center" : ""}`}
		>
			<Page>
				<h1 className={`${DISPLAY} max-w-[18ch] text-ink`}>{title}</h1>
				{lede ? (
					<p data-speakable className={`${LEAD} mt-6 max-w-[56ch] text-zinc-600`}>
						{lede}
					</p>
				) : null}
				{children ? <div className="mt-9">{children}</div> : null}
			</Page>
		</section>
	);
}

/** A plain section for a page's other content. */
export function PanelSection({ children, id }: { children: ReactNode; id?: string }) {
	return (
		<section id={id} className={`${PANEL} ${PANEL_PAD}`}>
			<Page>{children}</Page>
		</section>
	);
}
