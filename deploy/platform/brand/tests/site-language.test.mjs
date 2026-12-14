// The free report asks its questions in the language the site is written in, and in the
// country's main language where the page does not say. Run with: node --test deploy/platform/brand/tests/site-language.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { declaredLanguage, englishShare, questionLanguage } from "../assets/server/src/lib/report-card/site-language.js";

const ENGLISH =
	"We help small and medium businesses plan their move to digital tools. Our team works with you to review the systems you have today, choose the software that fits your budget, and train your staff to use it with confidence. You get a clear plan for each phase, regular reports on progress, and support from people who have done this for many companies like yours. Talk to us about the results you want from your next project.";
const MALAY =
	"Kami membantu perniagaan kecil dan sederhana merancang peralihan kepada alat digital. Pasukan kami bekerjasama dengan anda untuk menilai sistem sedia ada, memilih perisian yang sesuai dengan bajet, dan melatih kakitangan menggunakannya dengan yakin. Anda menerima pelan yang jelas bagi setiap fasa, laporan kemajuan secara berkala, serta sokongan daripada pakar yang berpengalaman membantu banyak syarikat seperti anda. Hubungi kami hari ini untuk berbincang tentang hasil yang anda mahukan daripada projek seterusnya.";
const GERMAN =
	"Wir helfen kleinen und mittleren Unternehmen bei der Planung ihres Wechsels zu digitalen Werkzeugen. Unser Team prüft gemeinsam mit Ihnen die vorhandenen Systeme, wählt die Software aus, die zu Ihrem Budget passt, und schult Ihre Mitarbeiter im sicheren Umgang damit. Sie erhalten einen klaren Plan für jede Phase, regelmäßige Berichte über den Fortschritt und Unterstützung von Fachleuten, die das schon für viele Firmen wie Ihre getan haben. Sprechen Sie heute mit uns über Ihr nächstes Projekt.";

const page = (text, lang) => `<html${lang ? ` lang="${lang}"` : ""}><head><title>Home</title><script>const to = "the and for with";</script></head><body><p>${text}</p></body></html>`;

test("a page tells which language it is written in", () => {
	assert.equal(declaredLanguage(page(ENGLISH, "en-US")), "en");
	assert.equal(declaredLanguage(page(ENGLISH)), null);
	assert.ok(englishShare(page(ENGLISH)) > 0.1);
	assert.ok(englishShare(page(MALAY)) < 0.01);
	assert.equal(englishShare(page("Home")), null);
});

test("an English site is asked about in English wherever its visitor sits", () => {
	assert.equal(questionLanguage(page(ENGLISH, "en-US"), "ms"), "en");
	assert.equal(questionLanguage(page(ENGLISH), "ar"), "en");
	assert.equal(questionLanguage(page(ENGLISH, "en"), "en"), "en");
});

test("a site in the country's own language keeps it", () => {
	assert.equal(questionLanguage(page(MALAY, "ms"), "ms"), "ms");
	// A template's leftover "en" on a page that is not English.
	assert.equal(questionLanguage(page(MALAY, "en"), "ms"), "ms");
});

test("a site in another language is asked about in the one it declares", () => {
	assert.equal(questionLanguage(page(GERMAN, "de-DE"), "en"), "de");
	assert.equal(questionLanguage(page(GERMAN, "de"), "ms"), "de");
});

test("a page that says too little keeps the country's language", () => {
	assert.equal(questionLanguage(page("Home", "en"), "ms"), "ms");
	assert.equal(questionLanguage(null, "ms"), "ms");
	// Not English, and no language declared: nothing to go on.
	assert.equal(questionLanguage(page(GERMAN), "en"), "en");
});
