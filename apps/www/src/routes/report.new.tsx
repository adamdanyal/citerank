import { createFileRoute, redirect } from "@tanstack/react-router";

/* Links to this address are still out there; they land on the home page, where the box now starts sign-up. */
export const Route = createFileRoute("/report/new")({
	beforeLoad: () => {
		throw redirect({ to: "/", statusCode: 301 });
	},
});
