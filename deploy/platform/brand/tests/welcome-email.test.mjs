import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderWelcome } from '../assets/web/src/lib/welcome-email-copy.ts';

const ACCOUNT = 'https://app.example.com/dashboard';

test('greets by first name, names the three first steps and links to the account', () => {
  const mail = renderWelcome('Sam', ACCOUNT);
  assert.equal(mail.subject, 'Welcome to CiteRank.com');
  assert.match(mail.text, /^Hi Sam,/);
  assert.match(mail.text, /1\. Add your brand and its website\./);
  assert.match(mail.text, /2\. Choose the questions your buyers ask AI tools\./);
  assert.match(mail.text, /3\. See which AI tools name your brand, and what to fix first\./);
  assert.match(mail.text, /https:\/\/app\.example\.com\/dashboard/);
  assert.match(mail.html, /href="https:\/\/app\.example\.com\/dashboard"/);
  assert.match(mail.html, /Open my account/);
});

test('stays a whole greeting without a name', () => {
  const mail = renderWelcome('', ACCOUNT);
  assert.match(mail.text, /^Hi,/);
  assert.doesNotMatch(mail.text, /undefined|\{\{/);
  assert.doesNotMatch(mail.html, /undefined|\{\{/);
});

test('a name cannot write markup into the e-mail', () => {
  const mail = renderWelcome('<b>Sam</b>', ACCOUNT);
  assert.match(mail.html, /Hi &lt;b&gt;Sam&lt;\/b&gt;,/);
  assert.doesNotMatch(mail.html, /<b>Sam<\/b>/);
});
