import { createFileRoute, redirect } from "@tanstack/react-router";

/* Links to this address are still out there, many with campaign tags; they land on the home page with the tags kept. */
export const Route = createFileRoute("/free-ai-visibility-report")({
	beforeLoad: ({ location }) => {
		throw redirect({ href: `/${location.searchStr}`, statusCode: 301 });
	},
});
