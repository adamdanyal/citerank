#!/usr/bin/env node
// Puts our name, addresses, logo and a few small changes onto a copy of the
// platform's source, at build time, so platform/ itself stays identical to the
// release it came from and the next release merges without conflicts.
//
//   node apply-brand.mjs --target web <folder>...     rewrite the files in place
//   node apply-brand.mjs --check <folder>...          change nothing, report what would change
//
// Run it from the folder the paths in patches.json and assets/ start at.
// BRAND_APP_URL and BRAND_API_URL replace the addresses in brand.json, for a
// server that runs on test names.

import { cpSync, existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const brand = JSON.parse(readFileSync(join(here, "brand.json"), "utf8"));
const app = (process.env.BRAND_APP_URL || brand.app).replace(/\/$/, "");
const api = (process.env.BRAND_API_URL || brand.api).replace(/\/$/, "");
const host = (url) => url.replace(/^https?:\/\//, "");

const args = process.argv.slice(2);
const check = args.includes("--check");
const targetAt = args.indexOf("--target");
const target = targetAt === -1 ? null : args[targetAt + 1];
const roots = args.filter((arg, index) => !arg.startsWith("--") && (targetAt === -1 || index !== targetAt + 1));
if (roots.length === 0) {
	console.error("usage: apply-brand.mjs [--check] [--target web|server] <folder>...");
	process.exit(2);
}

// Changes that a name swap cannot make. Each must match its file exactly as
// often as it says (once, unless it gives a count), so a release that moves
// the text stops the build instead of passing unnoticed.
if (target && !check) {
	const patches = JSON.parse(readFileSync(join(here, "patches.json"), "utf8"))[target] ?? [];
	for (const patch of patches) {
		const before = readFileSync(patch.file, "utf8");
		const expected = patch.count ?? 1;
		const found = before.split(patch.find).length - 1;
		if (found !== expected) {
			console.error(`patch "${patch.why}" matched ${found} times in ${patch.file}; it must match ${expected}`);
			process.exit(1);
		}
		writeFileSync(patch.file, before.replaceAll(patch.find, () => patch.replace));
	}
	console.log(`applied ${patches.length} patches`);

	// Wording of our own, by key, in every language (wording.json): where the
	// platform's text walks through another app's menus and those have changed.
	// A text the release no longer has, or a language left out, stops the build.
	const wordingFile = join(here, "wording.json");
	if (target === "web" && existsSync(wordingFile)) {
		const wording = JSON.parse(readFileSync(wordingFile, "utf8"));
		const languages = readdirSync("messages")
			.filter((name) => name.endsWith(".json") && name !== "glossary.json")
			.map((name) => name.slice(0, -5));
		for (const language of languages) {
			const file = join("messages", `${language}.json`);
			const messages = JSON.parse(readFileSync(file, "utf8"));
			for (const [key, byLanguage] of Object.entries(wording)) {
				const path = key.split(".");
				const last = path.pop();
				const holder = path.reduce((node, part) => node?.[part], messages);
				if (typeof holder?.[last] !== "string" || typeof byLanguage[language] !== "string") {
					console.error(`wording "${key}" has no place in ${file}, or no text for it`);
					process.exit(1);
				}
				holder[last] = byLanguage[language];
			}
			writeFileSync(file, `${JSON.stringify(messages, null, 2)}\n`);
		}
		console.log(`set ${Object.keys(wording).length} texts of our own in ${languages.length} languages`);
	}

	// Texts for what we add (wording-new.json): a key the release does not
	// have, in every language: written out per language, one text for all of
	// them ("all", for a name), or copied from a key the release has ("copyOf").
	// A key the release starts to ship stops the build, so its own text is
	// never overwritten unseen.
	const addedFile = join(here, "wording-new.json");
	if (target === "web" && existsSync(addedFile)) {
		const added = JSON.parse(readFileSync(addedFile, "utf8"));
		const languages = readdirSync("messages")
			.filter((name) => name.endsWith(".json") && name !== "glossary.json")
			.map((name) => name.slice(0, -5));
		const textAt = (messages, key) => key.split(".").reduce((node, part) => node?.[part], messages);
		for (const language of languages) {
			const file = join("messages", `${language}.json`);
			const messages = JSON.parse(readFileSync(file, "utf8"));
			for (const [key, entry] of Object.entries(added)) {
				const path = key.split(".");
				const last = path.pop();
				let holder = messages;
				for (const part of path) {
					holder[part] ??= {};
					holder = holder[part];
				}
				const text = typeof entry.copyOf === "string" ? textAt(messages, entry.copyOf) : (entry[language] ?? entry.all);
				if (typeof holder !== "object" || holder[last] !== undefined || typeof text !== "string") {
					console.error(`new wording "${key}" is already in ${file}, or has no text for it`);
					process.exit(1);
				}
				holder[last] = text;
			}
			writeFileSync(file, `${JSON.stringify(messages, null, 2)}\n`);
		}
		console.log(`added ${Object.keys(added).length} texts of our own in ${languages.length} languages`);
	}

	// Pictures of theirs that carry their name or their own screens and that
	// nothing of ours shows. One that is gone from a release stops the build, so
	// this list never names what is not there.
	const removed = JSON.parse(readFileSync(join(here, "removed.json"), "utf8"))[target] ?? [];
	for (const file of removed) {
		if (!existsSync(file)) {
			console.error(`removed.json names ${file}, which the release no longer has`);
			process.exit(1);
		}
		rmSync(file);
	}
	if (removed.length > 0) console.log(`left out ${removed.length} pictures of the platform's own`);

	const assets = join(here, "assets", target);
	if (existsSync(assets)) {
		// Our pictures replace the publisher's. Our code only adds files: one that
		// landed on a file of theirs would drop theirs without a word.
		const code = new Set([".ts", ".tsx", ".js", ".mjs", ".json"]);
		const taken = readdirSync(assets, { recursive: true }).filter((file) => code.has(extname(file)) && existsSync(file));
		if (taken.length > 0) {
			console.error(`the publisher now ships ${taken.join(", ")}: merge our file into it with a patch`);
			process.exit(1);
		}
		cpSync(assets, ".", { recursive: true });
		console.log("copied our own files");
	}
}

const TEXT_FILES = new Set([".ts", ".tsx", ".js", ".mjs", ".json", ".md", ".mdx", ".html", ".txt", ".svg", ".css"]);
const SKIPPED_FOLDERS = new Set(["node_modules", ".next", ".git", "coverage", "__tests__"]);
// A name inside a longer code name (openAnsvisor, keyUseAnsvisor) is code, not text.
const CODE_CHAR = "A-Za-z0-9_$";

const sitePaths = Object.entries(brand.sitePaths).map(([from, to]) => [
	new RegExp(`https?://(?:www\\.)?ansvisor\\.com${from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/?(?![A-Za-z0-9_-])`, "g"),
	`${brand.site}${to}`,
]);
// "an Ansvisor account" would otherwise become "an CiteRank.com account".
const article = /^[aeiou]/i.test(brand.name) ? "n" : "";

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
	["article", new RegExp(`\\b([Aa])n (?=Ansvisor(?![${CODE_CHAR}]))`, "g"), (_match, a) => `${a}${article} `],
	["hyphenated code name", new RegExp(`(?<![${CODE_CHAR}])Ansvisor(?=-[A-Za-z])`, "g"), brand.shortName],
	["name", new RegExp(`(?<![${CODE_CHAR}@.])Ansvisor(?![${CODE_CHAR}])`, "g"), brand.name],
	["company", /Empler AI,? Inc\.?|Empler AI(?! (?:offers|leads|is)\b)/g, brand.company],
];

// The forms the name rules above pass by, wherever a person meets them: text
// they read or copy, files they download, and what the product leaves on their
// site, in their browser, in their CRM and in their server logs. The lowercase
// word is also code and stored data (the ansvisor_data column, origin
// 'ansvisor'), so every rule is an exact form or names its files.
const lower = brand.connection;
const upper = lower.toUpperCase();
const NOT_CODE = `(?![${CODE_CHAR}])`;
const WORD = new RegExp(`(?<![${CODE_CHAR}])ansvisor${NOT_CODE}`, "g");
// In a file name the word is followed by an underscore.
const FILE_WORD = new RegExp(`(?<![${CODE_CHAR}])ansvisor(?![A-Za-z0-9$])`, "g");
const anyFile = /^/;
const files_ = (...paths) => new RegExp(`(?:^|/)(?:${paths.join("|")})$`);
const VISIBLE_RULES = [
	[anyFile, "name after a line break", new RegExp(`(?<=\\\\n)Ansvisor${NOT_CODE}`, "g"), brand.name],
	[anyFile, "Slack name", new RegExp(`@Ansvisor${NOT_CODE}`, "g"), `@${brand.shortName}`],
	[anyFile, "key variable", /ANSVISOR_(?=TOKEN|BOT_SECRET|TRACK)/g, `${upper}_`],
	[anyFile, "visit tag", new RegExp(`(?<=window\\.|data-|\\(\\))ansvisor${NOT_CODE}|(?<![${CODE_CHAR}.])ansvisor(?=\\.q\\b|\\(|_v${NOT_CODE})`, "g"), lower],
	[anyFile, "request header", /x-ansvisor-/g, `x-${lower}-`],
	[anyFile, "sign-in realm", /realm="ansvisor"/g, `realm="${lower}"`],
	[anyFile, "published block class", /ansvisor-product/g, `${lower}-product`],
	[anyFile, "CRM property", new RegExp(`(?<![${CODE_CHAR}])ansvisor_(?=ai_|brand)`, "g"), `${lower}_`],
	[files_("src/lib/hubspot/properties\\.js"), "CRM property", new RegExp(`name: 'ansvisor'|(?<![${CODE_CHAR}])ansvisor(?=_)`, "g"), (match) => match.replace("ansvisor", lower)],
	[anyFile, "cookie or stored key", new RegExp(`(?<![${CODE_CHAR}])ansvisor(?=_active_brand|_ui_locale|_setup_deferred|\\.chat|:plan-started|:action-run-started|-prompts-guide)`, "g"), lower],
	[anyFile, "crawler name", /Ansvisor(?=SiteAudit|Catalog\/)/g, brand.shortName],
	[anyFile, "crawler name", /ansvisorbot/g, brand.bot.toLowerCase()],
	[anyFile, "page address", /(?<=what-|data-slot="why-)ansvisor(?=-did|")/g, lower],
	[files_("src/lib/mcp/(?:connect-snippets|client-setup)\\.ts"), "connection name", WORD, lower],
	[files_("src/lib/mcp/server\\.ts"), "connection name", /name: 'ansvisor'/g, `name: '${lower}'`],
	[files_("messages/[A-Za-z-]+\\.json"), "connection name", /<b>ansvisor<\/b>/g, `<b>${lower}</b>`],
	[
		files_(
			"src/components/reports/impact-report\\.tsx",
			"src/lib/(?:traffic|mentions)-export\\.ts",
			"src/lib/white-label/kit\\.ts",
			"src/lib/content/(?:draft|opportunity)-export\\.ts",
			"src/lib/report-card/deliver\\.js",
		),
		"download name",
		FILE_WORD,
		lower,
	],
	[files_("src/lib/help/approved-articles\\.json", "src/lib/help/search\\.ts"), "help search word", WORD, lower],
	[files_("dashboard/chat/preview/_card-samples\\.ts"), "sample text", WORD, lower],
	// The wording file travels in every page's source, keys included.
	[anyFile, "wording key", /(?<=keyUse|open|by)Ansvisor(?=['"])/g, brand.shortName],
	[anyFile, "action name", /(?<=let)Ansvisor(?=In\b)/g, brand.shortName],
	[anyFile, "cookie or stored key", /(?<=['"`])ansvisor(?=[.:](?:first-moves|rival-alerts|value-cards|prompts\.|sidebar\.|insights\.|playbook|sheetSize|url-params|visibility-address))/g, lower],
	[anyFile, "visit test", /ansvisor(?=_test\b|-test-)/g, lower],
	[anyFile, "visit tag", /ansvisor(?=_(?:t|s|sq)\b)/g, lower],
	[anyFile, "link tag", /(?<=utm_source=)ansvisor(?=_email)/g, lower],
	[anyFile, "download name", /(?<=['"`/])ansvisor(?=-export|-sheets)/g, lower],
	[anyFile, "guide address", /(?<=\/guides\/)ansvisor(?=-bot)/g, lower],
	[anyFile, "metric name", /ansvisor(?=_(?:http|jobs|tracking)_)/g, lower],
	[files_("src/lib/warehouse-export\\.(?:js|ts)"), "export name", /ansvisor(?=-\$\{organizationId|: 'test')/g, lower],
	[files_("src/components/settings/warehouse-export-dialog\\.tsx"), "sample text", WORD, lower],
	[files_("src/lib/bot-sender-setup\\.js"), "sign-in name", /(?<=username: ')ansvisor/g, lower],
	[files_("messages/[A-Za-z-]+\\.json"), "wording key", /"ansvisor":/g, `"${lower}":`],
	[files_("src/components/chat/skills/chat-skills\\.tsx", "src/components/chat/agents/agent-form\\.tsx"), "wording key", /'ansvisor'/g, `'${lower}'`],
	[files_("dashboard/content/editor/\\[draftId\\]/_your-input\\.tsx"), "wording key", /'data\.ansvisor'/g, `'data.${lower}'`],
];
const rulesFor = (path) => [
	...RULES,
	...VISIBLE_RULES.filter(([file]) => file.test(path)).map(([, ...rule]) => rule),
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

// Every form of the name that stays in the copy is listed in
// internal-names.json: code names and stored values no person meets. One that
// is not listed came with a new release, so the build stops until it has a
// rule above or a line in that file.
const internal = JSON.parse(readFileSync(join(here, "internal-names.json"), "utf8"));
const internalForms = new Set(internal.forms);
const unaccounted = new Map();

const totals = new Map();
const leftovers = [];
let changedFiles = 0;

for (const root of roots) {
	for (const path of files(root)) {
		const before = readFileSync(path, "utf8");
		let after = before;
		for (const [label, pattern, replacement] of rulesFor(path)) {
			after = after.replace(pattern, (...match) => {
				totals.set(label, (totals.get(label) ?? 0) + 1);
				return typeof replacement === "function" ? replacement(...match) : replacement;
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
		if (!path.includes("__fixtures__")) {
			for (const [form] of after.matchAll(/[A-Za-z0-9_$-]*(?:ansvisor|empler)[A-Za-z0-9_$-]*/gi)) {
				const plain = form === "ansvisor";
				const known = plain ? internal.plainWordIn.some((part) => path.includes(part)) : internalForms.has(form);
				if (!known) unaccounted.set(plain ? `ansvisor in ${path}` : form, path);
			}
		}
	}
}

console.log(`${check ? "would change" : "changed"} ${changedFiles} files`);
for (const [label, count] of [...totals].sort((a, b) => b[1] - a[1])) console.log(`  ${String(count).padStart(5)}  ${label}`);
console.log(`still naming the platform: ${leftovers.length} lines`);
for (const line of leftovers.slice(0, 25)) console.log(`  ${line}`);
if (unaccounted.size > 0) {
	console.error(`${unaccounted.size} forms of the platform's name are not accounted for:`);
	for (const [form, path] of unaccounted) console.error(`  ${form}  (${path})`);
	if (target && !check) process.exit(1);
}
