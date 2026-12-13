// A site built as a browser app serves an almost empty page, and the free
// report has to read what a visitor sees. Run with: node --test deploy/platform/brand/tests/shown-page.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import {
	browserRead,
	nearlyEmpty,
	pageAsShown,
	shownText,
} from "../assets/server/src/lib/report-card/shown-page.js";

const words = (count) => Array.from({ length: count }, (_, i) => `word${i}`).join(" ");
const page = (body, head = "") =>
	`<html><head><title>Little Oaks</title>${head}<style>p { color: red }</style></head><body>${body}</body></html>`;
const BUILDERS_LINE = "A simple platform for managing bookings.";

// What a browser-app builder serves before its scripts run: the builder's own line, hidden from people.
const shell = page(
	`<div id="root"><div style="position:absolute;width:1px;height:1px;overflow:hidden"><h1>Little Oaks</h1><p>${BUILDERS_LINE}</p></div></div><script src="/app.js"></script>`,
	`<meta content="${BUILDERS_LINE}" name="description"/>`,
);
const bakery = `<h1>Little Oaks Bakery</h1><p>Sourdough and pastries baked every morning in Leeds. ${words(200)}</p>`;
const inBrowser = page(bakery);

test("only the words a page shows are counted", () => {
	const html = page(
		'<p>Fresh &amp; warm</p><!-- <p>draft</p> --><script>var hidden = "<p>never shown</p>";</script><noscript>Turn on JavaScript</noscript><svg><title>logo</title></svg><p>bread</p>',
	);
	assert.equal(shownText(html), "Fresh warm bread");
	assert.equal(shownText(null), "");
});

test("a page that serves its words is read as served, with no browser", async () => {
	const served = page(`<p>${words(300)}</p>`);
	const read = async () => assert.fail("no browser read is needed");
	assert.equal(await pageAsShown(served, "littleoaks.example", read), served);
});

test("a browser app's empty page is read as a browser shows it", async () => {
	const asked = [];
	const read = async (url) => {
		asked.push(url);
		return inBrowser;
	};
	assert.equal(await pageAsShown(shell, "littleoaks.example", read), inBrowser);
	assert.deepEqual(asked, ["https://littleoaks.example/"]);
});

test("the empty page's own description is left out when the browser's page still carries it", async () => {
	const stillThere = page(bakery, `<meta content="${BUILDERS_LINE}" name="description">`);
	const read = await pageAsShown(shell, "littleoaks.example", async () => stillThere);
	assert.ok(read.includes("Sourdough and pastries"));
	assert.ok(!read.includes(BUILDERS_LINE));
});

test("a description the page wrote for itself in the browser is kept", async () => {
	const ownWords = page(bakery, '<meta name="description" content="A bakery in Leeds.">');
	assert.equal(await pageAsShown(shell, "littleoaks.example", async () => ownWords), ownWords);
});

test("a site that could not be read directly is read in a browser", async () => {
	assert.equal(await pageAsShown(null, "littleoaks.example", async () => inBrowser), inBrowser);
});

test("the www address is tried when the bare one gives nothing", async () => {
	const read = async (url) => (url === "https://www.littleoaks.example/" ? inBrowser : null);
	assert.equal(await pageAsShown(shell, "littleoaks.example", read), inBrowser);
});

test("the served page stands when the browser read fails or shows no more", async () => {
	assert.equal(await pageAsShown(shell, "littleoaks.example", async () => null), shell);
	assert.equal(await pageAsShown(shell, "littleoaks.example", async () => page("<p>Loading</p>")), shell);
	assert.equal(await pageAsShown(null, "littleoaks.example", async () => null), null);
});

test("a page with almost no words, or none read, is marked", () => {
	assert.equal(nearlyEmpty(shell), true);
	assert.equal(nearlyEmpty(null), true);
	assert.equal(nearlyEmpty(inBrowser), false);
});

test("the browser read asks for the page with its scripts run", async () => {
	let asked = null;
	const fetcher = async (url) => {
		asked = new URL(url);
		return { ok: true, text: async () => inBrowser };
	};
	assert.equal(await browserRead("https://littleoaks.example/", { token: "t", fetcher }), inBrowser);
	assert.equal(asked.searchParams.get("url"), "https://littleoaks.example/");
	assert.equal(asked.searchParams.get("render"), "true");
});

test("the browser read gives nothing when it can't be trusted or made", async () => {
	const answer = (ok) => async () => ({ ok, text: async () => inBrowser });
	const url = "https://littleoaks.example/";
	assert.equal(await browserRead(url, { token: "", fetcher: () => assert.fail("no key, no request") }), null);
	assert.equal(await browserRead(url, { token: "t", fetcher: answer(false) }), null);
	assert.equal(await browserRead(url, { token: "t", fetcher: answer(true), tooDeep: () => true }), null);
	assert.equal(
		await browserRead(url, {
			token: "t",
			fetcher: async () => {
				throw new Error("timed out");
			},
		}),
		null,
	);
});

test("a page of unclosed tags is read at once", () => {
	const started = Date.now();
	assert.equal(shownText(page(`<p>bread</p>${"<svg <!-- <script ".repeat(20_000)}`)), "bread");
	assert.equal(shownText(page(`${"<svg><title>logo</title></svg>".repeat(20_000)}<p>bread</p>`)), "bread");
	shownText(page(`<p>bread</p>${"< &a ".repeat(100_000)}`));
	assert.ok(Date.now() - started < 2000);
});
