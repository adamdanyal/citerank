// A brand's website is a website address and nothing else.
// Run with: node --test deploy/platform/brand/tests/website-address.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { websiteAddress } from "../assets/web/src/lib/website-address.ts";

test("a website is kept as its bare address, however it was typed", () => {
	for (const typed of ["acme.com", " Acme.com ", "https://www.acme.com/shop?a=1", "http://acme.com", "www.acme.com/"]) {
		assert.equal(websiteAddress(typed), "acme.com", typed);
	}
	assert.equal(websiteAddress("shop.acme.co.uk"), "shop.acme.co.uk");
	assert.equal(websiteAddress("münchen.de"), "xn--mnchen-3ya.de");
});

test("a handle, an e-mail address or a plain name is not a website", () => {
	for (const typed of ["@acmegroup", "acmegroup", "sam@acme.com", "https://@acmegroup", "acme group.com", "acme", "", null, "localhost", "192.168.1.1", "acme.", ".com", "-acme.com"]) {
		assert.equal(websiteAddress(typed), null, String(typed));
	}
});

test("a profile on someone else's site is not a website, the site's own address is", () => {
	for (const typed of ["t.me/acmegroup", "https://www.instagram.com/acme", "x.com/acme", "m.facebook.com/acme", "linktr.ee/acme"]) {
		assert.equal(websiteAddress(typed), null, typed);
	}
	assert.equal(websiteAddress("instagram.com"), "instagram.com");
	assert.equal(websiteAddress("https://x.com/"), "x.com");
	assert.equal(websiteAddress("acme-x.com/about"), "acme-x.com");
});
