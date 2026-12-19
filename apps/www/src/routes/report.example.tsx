import { createFileRoute, redirect } from "@tanstack/react-router";

/* Links to the sample report are still out there; they land on the home page, where the box now starts sign-up. */
export const Route = createFileRoute("/report/example")({
	beforeLoad: () => {
		throw redirect({ to: "/", statusCode: 301 });
	},
});
