'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const pkg = require('../package.json');

test('package.json is private and named', () => {
  assert.equal(pkg.private, true);
  assert.equal(typeof pkg.name, 'string');
  assert.ok(pkg.name.length > 0);
});

test('lint and test scripts run real tools, not placeholders', () => {
  assert.equal(pkg.scripts.lint, 'eslint .');
  assert.equal(pkg.scripts.test, 'node --test');
  assert.doesNotMatch(pkg.scripts.test, /exit 0|\|\| true/);
});
