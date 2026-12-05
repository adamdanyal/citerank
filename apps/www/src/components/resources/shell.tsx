import type { ReactNode } from "react";
import { SKIP_LINK } from "@/components/citerank/v2/shell";
import { Footer } from "@/components/footer";
import { Announcement } from "@/components/home/announcement";
import { Navbar } from "@/components/navbar";

/* The blog and the glossary: the line of news, the bar and the footer, with no sign-up card floating over the reading. */
export function ResourceShell({ children }: { children: ReactNode }) {
	return (
		<div className="cr-v2 min-h-screen bg-paper antialiased">
			<a href="#content" className={SKIP_LINK}>
				Skip to content
			</a>
			<Announcement />
			<Navbar wide />
			<main id="content">{children}</main>
			<Footer wide />
		</div>
	);
}
