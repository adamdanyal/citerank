import { createFileRoute, redirect } from "@tanstack/react-router";

/* Links to this address are still out there; they land on the home page. */
export const Route = createFileRoute("/agency")({
	beforeLoad: () => {
		throw redirect({ to: "/", statusCode: 301 });
	},
});
