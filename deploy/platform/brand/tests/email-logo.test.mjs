// The logo header every e-mail of ours opens with, from the server and from the app.
// Run with: node --test deploy/platform/brand/tests/email-logo.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { logoHeader, withLogo } from "../assets/server/src/lib/email-logo.js";
import { logoHeader as appLogoHeader, withLogo as appWithLogo } from "../assets/web/src/lib/email-logo.ts";

const SITE = "https://citerank.com/?utm_source=email-logo&amp;utm_medium=email";
const senders = { server: withLogo, app: appWithLogo };
const headers = (html) => html.split("citerank-icon-96.png").length - 1;

test("the logo and the name both lead to the site", () => {
	const header = logoHeader();
	const links = [...header.matchAll(/<a href="([^"]*)"[^>]*>(.*?)<\/a>/g)];
	assert.deepEqual(
		links.map((link) => link[1]),
		[SITE, SITE],
	);
	assert.match(links[0][2], /^<img src="https:\/\/citerank\.com\/icons\/citerank-icon-96\.png"/);
	assert.equal(links[1][2], "CiteRank.com");
});

test("the server and the app send the same header", () => {
	assert.equal(appLogoHeader(), logoHeader());
});

for (const [name, add] of Object.entries(senders)) {
	test(`${name}: an e-mail that opens with its content block gets the header inside it`, () => {
		const html = add('<div style="max-width:600px;margin:0 auto;padding:24px;">\n  <p>Your code</p>\n</div>');
		assert.match(html, /^<div style="max-width:600px;margin:0 auto;padding:24px;">\n<table/);
		assert.ok(html.indexOf("citerank-icon-96.png") < html.indexOf("Your code"));
		assert.equal(headers(html), 1);
	});

	test(`${name}: a whole page keeps its head and gets the header first in its content block`, () => {
		const html = add(
			'<!doctype html>\n<html lang="en"><body style="margin:0;">\n<div style="max-width:520px;margin:0 auto;">\n<p>Hi Sam,</p>\n</div>\n</body></html>',
		);
		assert.match(html, /^<!doctype html>\n<html lang="en"><body style="margin:0;">\n<div style="max-width:520px;margin:0 auto;">\n<table/);
		assert.ok(html.indexOf("citerank-icon-96.png") < html.indexOf("Hi Sam,"));
	});

	test(`${name}: a whole page laid out as a table gets the header above the table`, () => {
		const html = add(
			'<!doctype html>\n<html>\n<head>\n<title>Weekly visits</title>\n<style>.stack { display: block; }</style>\n</head>\n<body style="margin:0;">\n<table><tr><td>Visits</td></tr></table>\n</body>\n</html>',
		);
		const body = html.indexOf("<body");
		const logo = html.indexOf("citerank-icon-96.png");
		assert.ok(body < logo && logo < html.indexOf("<td>Visits</td>"));
		assert.ok(html.indexOf("</head>") < logo);
	});

	test(`${name}: a few bare lines get the header on top`, () => {
		const html = add("<p>The free AI report failed.</p>");
		assert.match(html, /^<table/);
		assert.match(html, /<p>The free AI report failed\.<\/p>$/);
	});

	test(`${name}: a hidden first block is not where the header goes`, () => {
		const html = add('<div style="display:none;">Preview words</div><p>Hello</p>');
		assert.match(html, /^<table/);
	});

	test(`${name}: an e-mail is never given the header twice`, () => {
		const once = add("<div><p>Hello</p></div>");
		assert.equal(add(once), once);
	});
}

test("an e-mail sent under a white label company's name is left as it is", () => {
	const html = "<div><p>Your weekly report</p></div>";
	assert.equal(withLogo(html, { fromName: "Acme Agency" }), html);
	assert.equal(headers(withLogo(html, { fromName: "CiteRank.com" })), 1);
	assert.equal(headers(withLogo(html)), 1);
});

test("an e-mail without words is left as it is", () => {
	assert.equal(withLogo(""), "");
	assert.equal(withLogo(undefined), undefined);
});
