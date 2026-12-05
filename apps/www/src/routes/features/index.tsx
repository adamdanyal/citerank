import { createFileRoute, redirect } from "@tanstack/react-router";

/* The platform overview lists every feature, so this address leads there. */
export const Route = createFileRoute("/features/")({
	beforeLoad: () => {
		throw redirect({ to: "/platform", statusCode: 301 });
	},
});
