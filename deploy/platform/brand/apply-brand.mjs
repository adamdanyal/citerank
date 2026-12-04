#!/usr/bin/env node
// Puts our name, addresses and company into a copy of the platform's source, at
// build time, so platform/ itself stays identical to the release it came from
// and the next release merges without conflicts.
//
//   node apply-brand.mjs <folder>...            rewrite the files in place
//   node apply-brand.mjs --check <folder>...    change nothing, report what would change
//
// BRAND_APP_URL and BRAND_API_URL replace the addresses in brand.json, for a
// server that runs on test names.

import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const brand = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "brand.json"), "utf8"));
const app = (process.env.BRAND_APP_URL || brand.app).replace(/\/$/, "");
const api = (process.env.BRAND_API_URL || brand.api).replace(/\/$/, "");
const host = (url) => url.replace(/^https?:\/\//, "");

const args = process.argv.slice(2);
const check = args.includes("--check");
const roots = args.filter((arg) => !arg.startsWith("--"));
if (roots.length === 0) {
	console.error("usage: apply-brand.mjs [--check] <folder>...");
	process.exit(2);
}

const TEXT_FILES = new Set([".ts", ".tsx", ".js", ".mjs", ".json", ".md", ".mdx", ".html", ".txt", ".svg", ".css"]);
const SKIPPED_FOLDERS = new Set(["node_modules", ".next", ".git", "coverage", "__tests__"]);
// A name inside a longer code name (openAnsvisor, keyUseAnsvisor) is code, not text.
const CODE_CHAR = "A-Za-z0-9_$";

const sitePaths = Object.entries(brand.sitePaths).map(([from, to]) => [
	new RegExp(`https?://(?:www\\.)?ansvisor\\.com${from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/?(?![A-Za-z0-9_-])`, "g"),
	`${brand.site}${to}`,
]);

// Order matters: the specific addresses first, the bare name last.
const RULES = [
	["app address", /https?:\/\/app\.ansvisor\.com/g, app],
	["api address", /https?:\/\/api\.ansvisor\.com/g, api],
	["docs address", /https?:\/\/docs\.ansvisor\.com/g, brand.docs],
	...sitePaths.map(([pattern, to]) => ["site page", pattern, to]),
	["site address", /https?:\/\/(?:www\.)?ansvisor\.com/g, brand.site],
	["code repository link", /https?:\/\/github\.com\/ansvisor\/ansvisor[^\s"'`)<>\\]*/g, `${brand.site}/support`],
	["email address", /[A-Za-z0-9._-]+@ansvisor\.com/gi, brand.email],
	["bare app host", /(?<![A-Za-z0-9.@/-])app\.ansvisor\.com/g, host(app)],
	["bare site host", /(?<![A-Za-z0-9.@/-])(?:www\.)?ansvisor\.com/g, host(brand.site)],
	["crawler name", /AnsvisorBot/g, brand.bot],
	["hyphenated code name", new RegExp(`(?<![${CODE_CHAR}])Ansvisor(?=-[A-Za-z])`, "g"), brand.shortName],
	["name", new RegExp(`(?<![${CODE_CHAR}@.])Ansvisor(?![${CODE_CHAR}])`, "g"), brand.name],
	["company", /Empler AI,? Inc\.?|Empler AI(?! (?:offers|leads|is)\b)/g, brand.company],
];

function* files(folder) {
	if (statSync(folder).isFile()) {
		yield folder;
		return;
	}
	for (const entry of readdirSync(folder)) {
		const path = join(folder, entry);
		const info = statSync(path);
		if (info.isDirectory()) {
			if (!SKIPPED_FOLDERS.has(entry)) yield* files(path);
		} else if (TEXT_FILES.has(extname(entry)) && !/\.(test|spec)\./.test(entry)) {
			yield path;
		}
	}
}

const totals = new Map();
const leftovers = [];
let changedFiles = 0;

for (const root of roots) {
	for (const path of files(root)) {
		const before = readFileSync(path, "utf8");
		let after = before;
		for (const [label, pattern, replacement] of RULES) {
			after = after.replace(pattern, () => {
				totals.set(label, (totals.get(label) ?? 0) + 1);
				return replacement;
			});
		}
		if (after !== before) {
			changedFiles += 1;
			if (!check) writeFileSync(path, after);
		}
		// What still names the platform in a way a person could read: a capitalised
		// name that is not part of a longer code name.
		for (const line of after.split("\n")) {
			if (new RegExp(`(?<![${CODE_CHAR}])Ansvisor(?![${CODE_CHAR}])|Empler`).test(line)) {
				leftovers.push(`${path}: ${line.trim().slice(0, 140)}`);
			}
		}
	}
}

console.log(`${check ? "would change" : "changed"} ${changedFiles} files`);
for (const [label, count] of [...totals].sort((a, b) => b[1] - a[1])) console.log(`  ${String(count).padStart(5)}  ${label}`);
console.log(`still naming the platform: ${leftovers.length} lines`);
for (const line of leftovers.slice(0, 25)) console.log(`  ${line}`);
