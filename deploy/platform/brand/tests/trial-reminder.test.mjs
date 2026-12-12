import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderTrialReminder } from '../assets/web/src/lib/billing/trial-reminder-copy.ts';

const FULL = {
  first_name: 'Sam',
  workspace_name: 'Brewline Coffee',
  plan_name: 'Starter',
  trial_ends_on: 'December 16, 2026',
  trial_ends_at: '2026-12-16T01:18:00.000Z',
  amount: '$49.00',
  currency: 'USD',
  manage_url: 'https://app.example.com/dashboard/settings/billing',
};

test('says when the trial ends, what is charged and where to change it', () => {
  const mail = renderTrialReminder(FULL);
  assert.equal(mail.subject, 'Your CiteRank.com free trial ends on December 16, 2026');
  assert.match(mail.text, /^Hi Sam,/);
  assert.match(mail.text, /free trial of CiteRank\.com for Brewline Coffee ends on December 16, 2026\./);
  assert.match(mail.text, /your Starter plan starts and we charge \$49\.00 to the card you added\./);
  assert.match(mail.text, /https:\/\/app\.example\.com\/dashboard\/settings\/billing/);
  assert.match(mail.html, /href="https:\/\/app\.example\.com\/dashboard\/settings\/billing"/);
  assert.match(mail.html, /Manage my plan/);
});

test('stays a whole sentence without a name, a plan or an amount', () => {
  const { first_name, plan_name, amount, ...rest } = FULL;
  const mail = renderTrialReminder(rest);
  assert.match(mail.text, /^Hi,/);
  assert.match(mail.text, /your plan starts and the card you added is charged\./);
  assert.doesNotMatch(mail.text, /undefined|\{\{/);
  assert.doesNotMatch(mail.html, /undefined|\{\{/);
});

test('a workspace name cannot write markup into the e-mail', () => {
  const mail = renderTrialReminder({ ...FULL, workspace_name: '<b>Brew</b> & "Co"' });
  assert.match(mail.html, /&lt;b&gt;Brew&lt;\/b&gt; &amp; &quot;Co&quot;/);
  assert.doesNotMatch(mail.html, /<b>Brew<\/b>/);
});
