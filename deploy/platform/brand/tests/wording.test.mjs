// Our own texts for the app: every one in every language, with the same
// blanks as the English one, and well-formed.
// Run with: node --test deploy/platform/brand/tests/wording.test.mjs
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const changed = read(join(here, "..", "wording.json"));
const added = read(join(here, "..", "wording-new.json"));
const messages = join(here, "..", "..", "..", "..", "platform", "web", "messages");
const languages = readdirSync(messages)
	.filter((name) => name.endsWith(".json") && name !== "glossary.json")
	.map((name) => name.slice(0, -5));
const english = read(join(messages, "en.json"));
const textAt = (key) => key.split(".").reduce((node, part) => node?.[part], english);

/** The names of a text's blanks, read at the top level of its braces. */
function blanks(text) {
	const names = new Set();
	let depth = 0;
	for (let i = 0; i < text.length; i++) {
		if (text[i] === "{") {
			if (depth === 0) names.add(text.slice(i + 1).match(/^\s*([A-Za-z_][\w]*)/)?.[1] ?? "?");
			depth++;
		} else if (text[i] === "}") {
			depth--;
			assert.ok(depth >= 0, `a closing brace with no opening one: ${text}`);
		}
	}
	assert.equal(depth, 0, `a brace left open: ${text}`);
	return [...names].sort();
}

const written = [...Object.entries(changed), ...Object.entries(added).filter(([, entry]) => !entry.copyOf && !entry.all)];

test("every text of ours is written in every language of the app", () => {
	for (const [key, byLanguage] of written) {
		for (const language of languages) {
			assert.equal(typeof byLanguage[language], "string", `${key} has no ${language} text`);
			assert.notEqual(byLanguage[language].trim(), "", `${key} is empty in ${language}`);
		}
	}
});

test("every language keeps the blanks of the English text", () => {
	for (const [key, byLanguage] of written) {
		const wanted = blanks(byLanguage.en);
		for (const language of languages) {
			assert.deepEqual(blanks(byLanguage[language]), wanted, `${key} in ${language}`);
		}
	}
});

test("a text that counts has a form for every other number", () => {
	for (const [key, byLanguage] of written) {
		for (const language of languages) {
			const text = byLanguage[language];
			if (/,\s*(plural|select)\s*,/.test(text)) assert.match(text, /\bother\s*\{/, `${key} in ${language}`);
		}
	}
});

// Blanks a patch of ours hands to a text the app words without them.
const OUR_BLANKS = { "planOffer.freeUntil": ["interval"] };

test("a changed text replaces one the app has, with blanks the app or a patch of ours fills", () => {
	for (const [key, byLanguage] of Object.entries(changed)) {
		const original = textAt(key);
		assert.equal(typeof original, "string", `${key} is not a text of the app`);
		const offered = new Set([...blanks(original), ...(OUR_BLANKS[key] ?? [])]);
		for (const name of blanks(byLanguage.en)) assert.ok(offered.has(name), `${key} uses {${name}}, which nothing fills`);
	}
});

test("an added text is new to the app, and a copied one copies a text the app has", () => {
	for (const [key, entry] of Object.entries(added)) {
		assert.equal(textAt(key), undefined, `${key} is already a text of the app`);
		if (entry.copyOf) assert.equal(typeof textAt(entry.copyOf), "string", `${key} copies ${entry.copyOf}, which is not a text of the app`);
	}
});

test("no apostrophe stands right before a brace, where the app's message format would read it as a quote", () => {
	for (const [key, byLanguage] of written) {
		for (const language of languages) {
			assert.doesNotMatch(byLanguage[language], /'[{}#]/, `${key} in ${language}`);
		}
	}
});
