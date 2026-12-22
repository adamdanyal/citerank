// The first e-mail after sign-up: one job, the free report the person signed up for.
// Run with: node --test deploy/platform/brand/tests/welcome-email.test.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EMAIL_WORDS } from '../assets/web/src/lib/email-words.ts';
import { renderWelcome } from '../assets/web/src/lib/welcome-email-copy.ts';

const ACCOUNT = 'https://app.example.com/dashboard';
const welcome = (firstName, website) =>
  renderWelcome({ firstName, accountUrl: ACCOUNT, website, words: EMAIL_WORDS.en });

test('names the website the person entered, in the subject and the first line', () => {
  const mail = welcome('Sam', 'https://www.northpens.com/shop?x=1');
  assert.equal(mail.subject, 'Your free AI report for northpens.com');
  assert.match(mail.text, /^Hi Sam,/);
  assert.match(mail.text, /Your free AI report for northpens\.com takes about three minutes\./);
});

test('has one button, which says what pressing it gets, and says it is free with no card', () => {
  const mail = welcome('Sam', 'northpens.com');
  assert.equal(mail.html.match(/<a /g).length, 1);
  assert.match(mail.html, /href="https:\/\/app\.example\.com\/dashboard"[^>]*>Get my free AI report<\/a>/);
  assert.match(mail.text, /Get my free AI report:\nhttps:\/\/app\.example\.com\/dashboard/);
  assert.match(mail.text, /Free\. No card needed\./);
});

test('still offers the report to a person who entered no website', () => {
  const mail = welcome('Sam');
  assert.equal(mail.subject, 'Your free AI report');
  assert.match(mail.text, /Your free AI report takes about three minutes\./);
});

test('stays a whole greeting without a name', () => {
  const mail = welcome('');
  assert.match(mail.text, /^Hi,/);
  assert.doesNotMatch(mail.text, /undefined|\{\{/);
  assert.doesNotMatch(mail.html, /undefined|\{\{/);
});

test('a name or a website cannot write markup into the e-mail', () => {
  const mail = welcome('<b>Sam</b>', 'a<b>.com');
  assert.match(mail.html, /Hi &lt;b&gt;Sam&lt;\/b&gt;,/);
  assert.doesNotMatch(mail.html, /<b>/);
});
