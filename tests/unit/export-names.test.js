import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugifyFilename, slugifyTitle } from '../../lib/utils.js';

test('imported names lose the extension but keep Unicode letters, marks and numbers', () => {
  assert.equal(slugifyFilename('实验记录.md'), '实验记录');
  assert.equal(slugifyFilename('Déjà vu.markdown'), 'déjà-vu');
  assert.equal(slugifyFilename('नोट २.md'), 'नोट-२');
  assert.equal(slugifyFilename('A/B: C.md'), 'ab-c');
  assert.equal(slugifyFilename('!!!.md'), 'export');
});

test('headings keep words after a dot and truncate at a whole code point', () => {
  assert.equal(slugifyTitle('Version 2.1 记录'), 'version-21-记录');
  const prefix = 'a'.repeat(49);
  assert.equal(slugifyTitle(prefix + '𠮷野'), prefix + '𠮷');
});

test('marks need a letter or number to attach to', () => {
  assert.equal(slugifyTitle('❤️'), 'export');
  assert.equal(slugifyFilename('🏳️‍🌈.md'), 'export');
  assert.equal(slugifyTitle('爱❤️心'), '爱心');
  assert.equal(slugifyTitle('Cafe\u0301 7️⃣'), 'cafe\u0301-7️⃣');
});
