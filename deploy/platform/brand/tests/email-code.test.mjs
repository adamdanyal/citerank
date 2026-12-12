import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  checkCode,
  issueCode,
  renderCodeEmail,
} from '../assets/server/src/lib/report-card/email-code.js';

const env = { CRON_SECRET: 'a-test-secret' };
const request = { website: 'northpens.com', email: 'jane@northpens.com' };
const wrongFor = (code) => (code === '000000' ? '111111' : '000000');

test('the code sent for a request gives that request back, once', () => {
  const { code, token } = issueCode(request, { env });
  assert.match(code, /^\d{6}$/);

  const checked = checkCode(token, code, { env });
  assert.equal(checked.ok, true);
  assert.deepEqual(checked.request, request);

  checked.spend();
  assert.deepEqual(checkCode(token, code, { env }), { ok: false, why: 'spent' });
});

test('a code typed with spaces or a dash still fits', () => {
  const { token } = issueCode(request, { env, code: '042137' });
  assert.equal(checkCode(token, ' 042-137 ', { env }).ok, true);
});

test('a wrong code is refused, and the fifth wrong one spends the token', () => {
  const { code, token } = issueCode(request, { env });
  for (let tries = 0; tries < 4; tries += 1) {
    assert.deepEqual(checkCode(token, wrongFor(code), { env }), { ok: false, why: 'wrong' });
  }
  assert.deepEqual(checkCode(token, wrongFor(code), { env }), { ok: false, why: 'spent' });
  assert.deepEqual(checkCode(token, code, { env }), { ok: false, why: 'spent' });
});

test('a code stops working after fifteen minutes', () => {
  const sixteenMinutesAgo = Date.now() - 16 * 60 * 1000;
  const { code, token } = issueCode(request, { env, now: sixteenMinutesAgo });
  assert.deepEqual(checkCode(token, code, { env }), { ok: false, why: 'expired' });
});

test('a token that was changed, made up or signed elsewhere is refused', () => {
  const { code, token } = issueCode(request, { env });
  const [body, signature] = token.split('.');
  const carried = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
  const swapped = Buffer.from(
    JSON.stringify({ ...carried, r: { website: 'other.example', email: 'someone@other.example' } }),
  ).toString('base64url');

  assert.equal(checkCode(`${swapped}.${signature}`, code, { env }).why, 'invalid');
  assert.equal(checkCode('made.up', code, { env }).why, 'invalid');
  assert.equal(checkCode(undefined, code, { env }).why, 'invalid');
  const elsewhere = issueCode(request, { env: { CRON_SECRET: 'another-secret' }, code });
  assert.equal(checkCode(elsewhere.token, code, { env }).why, 'invalid');
});

test('the code cannot be read out of the token', () => {
  const { code, token } = issueCode(request, { env });
  assert.ok(!Buffer.from(token.split('.')[0], 'base64url').toString('utf8').includes(code));
});

test('no code is made when the server has no secret to sign with', () => {
  assert.equal(issueCode(request, { env: {} }), null);
});

test('the e-mail leads with the code and names the website', () => {
  const mail = renderCodeEmail({ code: '042137', site: 'northpens.com' });
  assert.ok(mail.subject.startsWith('042137'));
  assert.ok(mail.html.includes('042137'));
  assert.ok(mail.html.includes('northpens.com'));
});
