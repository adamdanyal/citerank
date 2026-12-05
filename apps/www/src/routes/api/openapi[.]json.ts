import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/openapi.json")({
	server: {
		handlers: {
			GET: async () =>
				new Response(JSON.stringify({ error: "No OpenAPI description is published. See /docs/api." }), {
					status: 404,
					headers: { "Content-Type": "application/json" },
				}),
		},
	},
});
