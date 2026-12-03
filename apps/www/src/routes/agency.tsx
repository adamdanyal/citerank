import { createFileRoute, redirect } from "@tanstack/react-router";

/* Off-site AEO took the agency's place; a link to the old address lands on it. */
export const Route = createFileRoute("/agency")({
	beforeLoad: () => {
		throw redirect({ to: "/off-site-aeo", statusCode: 301 });
	},
});
