import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import type { Plugin } from "vite";

const EMBEDDED_BINARIES: Record<string, string> = {
	"virtual:font/titan-one-400": "@fontsource/titan-one/files/titan-one-latin-400-normal.woff2",
	"virtual:font/geist-sans-400": "@fontsource/geist-sans/files/geist-sans-latin-400-normal.woff2",
	"virtual:font/geist-sans-500": "@fontsource/geist-sans/files/geist-sans-latin-500-normal.woff2",
	"virtual:font/geist-mono-400": "@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff2",
	"virtual:font/schibsted-grotesk-600": "@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-600-normal.woff2",
	"virtual:font/schibsted-grotesk-700": "@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-700-normal.woff2",
	"virtual:font/inter-400": "@fontsource/inter/files/inter-latin-400-normal.woff2",
	"virtual:font/inter-500": "@fontsource/inter/files/inter-latin-500-normal.woff2",
	"virtual:font/inter-600": "@fontsource/inter/files/inter-latin-600-normal.woff2",
	"virtual:font/jetbrains-mono-400": "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2",
};

export function embedBinaries(): Plugin {
	const require = createRequire(import.meta.url);
	return {
		name: "embed-binaries",
		resolveId(id) {
			if (id in EMBEDDED_BINARIES) return `\0${id}`;
		},
		load(id) {
			const key = id.startsWith("\0") ? id.slice(1) : id;
			const spec = EMBEDDED_BINARIES[key];
			if (!spec) return;
			const filePath = require.resolve(spec);
			const base64 = readFileSync(filePath).toString("base64");
			return `export default Buffer.from(${JSON.stringify(base64)}, "base64");`;
		},
	};
}
