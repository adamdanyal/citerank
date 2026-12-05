import { DEFAULT_APP_NAME } from "@workspace/config/constants";
import type { OpenAPIV3_2 } from "fumadocs-openapi";
import { createOpenAPI } from "fumadocs-openapi/server";

/**
 * The product publishes no OpenAPI description: its API is documented by hand
 * under /docs/api. A description with no operations yields no pages, and keeps
 * the docs loader's page types as they are.
 */
const noOperations: OpenAPIV3_2.Document = {
	openapi: "3.2.0",
	info: { title: `${DEFAULT_APP_NAME} API`, version: "1" },
	paths: {},
};

export const openapi = createOpenAPI({
	input: { "citerank-api": noOperations },
});
