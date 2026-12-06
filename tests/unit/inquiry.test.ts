import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isEmail, looksAutomated, RULES, validateStep } from '../../src/client/inquiry-logic';

const form = (entries: Record<string, string | string[]>) => ({
  getAll: (name: string) => {
    const v = entries[name];
    return v === undefined ? [] : Array.isArray(v) ? v : [v];
  },
});

test('five steps', () => assert.equal(RULES.length, 5));

test('step 1 needs a project type', () => {
  assert.deepEqual(validateStep(0, form({})), { field: 'project_type[]', message: 'chooseOne' });
  assert.equal(validateStep(0, form({ 'project_type[]': ['web'] })), null);
});

test('step 2 needs real goals and a platform', () => {
  assert.equal(validateStep(1, form({ goals: 'short', 'platforms[]': 'web' }))?.field, 'goals');
  assert.equal(validateStep(1, form({ goals: 'A client portal for orders', 'platforms[]': [] }))?.field, 'platforms[]');
  assert.equal(validateStep(1, form({ goals: 'A client portal for orders', 'platforms[]': ['ios', 'android'] })), null);
});

test('step 3 is optional', () => assert.equal(validateStep(2, form({})), null));

test('step 4 needs budget and timeline', () => {
  assert.equal(validateStep(3, form({ budget: 'b2' }))?.field, 'timeline');
  assert.equal(validateStep(3, form({ budget: 'b2', timeline: 'q1' })), null);
});

test('step 5: name, valid email, consent', () => {
  assert.equal(validateStep(4, form({ email: 'a@b.co', consent: 'yes' }))?.field, 'name');
  assert.deepEqual(validateStep(4, form({ name: 'Ada', email: 'nope', consent: 'yes' })), { field: 'email', message: 'invalidEmail' });
  assert.equal(validateStep(4, form({ name: 'Ada', email: 'ada@example.com' }))?.field, 'consent');
  assert.equal(validateStep(4, form({ name: 'Ada', email: 'ada@example.com', consent: 'yes' })), null);
});

test('email check', () => {
  for (const ok of ['a@b.co', ' x.y@sub.example.org ']) assert.ok(isEmail(ok), ok);
  for (const bad of ['', 'a@b', 'a b@c.de', '@c.de', 'a@.c']) assert.ok(!isEmail(bad), bad);
});

test('bot heuristics', () => {
  assert.ok(looksAutomated(form({ 'bot-field': 'x' }), 60_000));
  assert.ok(looksAutomated(form({}), 800));
  assert.ok(!looksAutomated(form({}), 60_000));
});
