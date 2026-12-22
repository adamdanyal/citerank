// Our e-mails' words: every language of the app has every text, with the same blanks, for the app and for the server alike.
// Run with: node --test deploy/platform/brand/tests/email-words.test.mjs
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { EMAIL_WORDS as SERVER_WORDS } from "../assets/server/src/lib/email-words.js";
import { renderFirstReportEmail } from "../assets/server/src/lib/first-report-email.js";
import { renderCheckEnded } from "../assets/web/src/lib/billing/check-ended-copy.ts";
import { EMAIL_WORDS, emailLocaleOf, pickEmailLocale } from "../assets/web/src/lib/email-words.ts";
import { renderWelcome } from "../assets/web/src/lib/welcome-email-copy.ts";

const APP_LANGUAGES = readdirSync(new URL("../../../../platform/web/messages/", import.meta.url))
	.filter((file) => file.endsWith(".json") && file !== "glossary.json")
	.map((file) => file.replace(/\.json$/, ""));

const flat = (node, path = []) =>
	Object.entries(node).flatMap(([key, value]) =>
		typeof value === "string" ? [[[...path, key].join("."), value]] : flat(value, [...path, key]),
	);
const blanks = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();

test("the e-mails are written in every language the app has", () => {
	assert.deepEqual(Object.keys(EMAIL_WORDS).sort(), [...APP_LANGUAGES].sort());
});

test("every language has every text of the English e-mails, with the same blanks", () => {
	const english = flat(EMAIL_WORDS.en);
	for (const [language, words] of Object.entries(EMAIL_WORDS)) {
		const own = new Map(flat(words));
		for (const [key, text] of english) {
			assert.ok(own.get(key)?.trim(), `${key} in ${language}`);
			assert.deepEqual(blanks(own.get(key)), blanks(text), `${key} in ${language}`);
		}
		assert.equal(own.size, english.length, `extra texts in ${language}`);
	}
});

test("the app and the server hold the same words", () => {
	assert.deepEqual(SERVER_WORDS, EMAIL_WORDS);
});

test("a language code is matched to the app's language, and English stands in for one it does not have", () => {
	assert.equal(emailLocaleOf("NL"), "nl");
	assert.equal(emailLocaleOf("pt"), "pt-BR");
	assert.equal(emailLocaleOf("zh-cn"), "zh-CN");
	assert.equal(emailLocaleOf("xx"), null);
	assert.equal(pickEmailLocale(null, "de"), "de");
	assert.equal(pickEmailLocale("fr", "de"), "fr");
	assert.equal(pickEmailLocale(undefined, "xx", ""), "en");
});

const REPORT = { answers: 60, named: 6, rival: { name: "Northbean", answers: 39 }, questions: 15, leftOut: 13, tools: ["ChatGPT", "Gemini"] };

test("each e-mail fills every blank in every language, and Arabic is set from the right", () => {
	for (const [language, words] of Object.entries(EMAIL_WORDS)) {
		const mails = [
			renderWelcome({ firstName: "Sam", accountUrl: "https://app.example.com/dashboard", website: "northpens.com", words, locale: language }),
			renderCheckEnded({
				firstName: "Sam",
				brand: "Northpens",
				named: 6,
				answers: 60,
				rival: "Northbean",
				plans: [
					{ id: "lite", name: "Lite", monthlyUsd: 9 },
					{ id: "starter", name: "Starter", monthlyUsd: 49 },
					{ id: "growth", name: "Growth", monthlyUsd: 249 },
				],
				reportUrl: "https://app.example.com/dashboard",
				words,
				locale: language,
			}),
			renderFirstReportEmail({ firstName: "Sam", brand: "Northpens", reportUrl: "https://app.example.com/dashboard", report: REPORT, locale: language }),
		];
		for (const mail of mails) {
			assert.doesNotMatch(`${mail.subject}\n${mail.html}`, /\{\w+\}/, language);
			assert.match(mail.subject, /northpens|Northpens/, language);
			assert.equal(/dir="rtl"/.test(mail.html), language === "ar", language);
		}
		assert.match(mails[1].html, /\$49/, language);
	}
});
