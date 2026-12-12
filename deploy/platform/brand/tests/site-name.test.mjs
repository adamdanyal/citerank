// The free report asks for a website and an e-mail only, so the name an answer
// is searched for comes from the site. Run with: node --test deploy/platform/brand/tests/site-name.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { addressNames, nameFromSite, nameOnPage, reportName } from "../assets/server/src/lib/report-card/site-name.js";

const page = ({ siteName, title }) =>
	`<html><head>${siteName ? `<meta property="og:site_name" content="${siteName}">` : ""}${title ? `<title>${title}</title>` : ""}</head><body></body></html>`;

test("an address alone gives a name", () => {
	assert.equal(nameFromSite("northpens.com"), "Northpens");
	assert.equal(nameFromSite("the-band.com"), "The Band");
	assert.equal(nameFromSite("shop.acme.co.uk"), "Acme");
	assert.equal(nameOnPage(null, "northpens.com"), "Northpens");
});

test("the home page's own spelling of the address's name is used", () => {
	assert.equal(nameOnPage(page({ title: "North Pens - Fountain Pens and Ink" }), "northpens.com"), "North Pens");
	assert.equal(nameOnPage(page({ title: "Welcome to North Pens | Pen shop" }), "northpens.com"), "North Pens");
	assert.equal(nameOnPage(page({ title: "HubSpot | Software &amp; Tools for your Business" }), "hubspot.com"), "HubSpot");
	assert.equal(nameOnPage(page({ siteName: "The River Band", title: "Live music" }), "theriverband.com"), "The River Band");
});

test("a word the address adds is dropped when the page stands the name alone", () => {
	assert.equal(nameOnPage(page({ title: "Acme | Invoicing for freelancers" }), "getacme.io"), "Acme");
	assert.equal(nameOnPage(page({ siteName: "Acme", title: "Welcome" }), "acmehq.com"), "Acme");
});

test("a page that names something else never names the report", () => {
	assert.equal(nameOnPage(page({ siteName: "Home", title: "Home" }), "example.com"), "Example");
	assert.equal(nameOnPage(page({ siteName: "My WordPress Site", title: "Just another site" }), "example.com"), "Example");
	// A word inside a longer title is not taken for the company, however well it fits the address.
	assert.equal(nameOnPage(page({ title: "Compare Insurance Quotes Fast" }), "getquotes.com"), "Getquotes");
});

test("a name a person typed is kept, and one the address gave is looked up", () => {
	assert.equal(reportName("Acme Corp", page({ title: "Getacme" }), "getacme.io"), "Acme Corp");
	assert.equal(reportName("Getacme", page({ title: "Acme | Invoicing" }), "getacme.io"), "Acme");
});

test("the address's own spelling counts as the company in an answer", () => {
	assert.deepEqual(addressNames("North Pens", "northpens.com"), ["northpens"]);
	assert.deepEqual(addressNames("Northpens", "northpens.com"), []);
	// Three letters would match too much.
	assert.deepEqual(addressNames("Example Business Machines", "ebm.com"), []);
});
