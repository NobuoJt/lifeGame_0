const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');

test('OSS ライセンス一覧が pnpm licenses の生成物として存在する', () => {
  const file = path.join(root, 'src/generated/licenses.json');
  assert.ok(fs.existsSync(file), 'src/generated/licenses.json が存在する');

  const licenses = JSON.parse(fs.readFileSync(file, 'utf8'));
  const entries = Object.values(licenses).flat();
  assert.ok(entries.length > 0, 'ライセンス項目が 1 件以上ある');

  for (const entry of entries) {
    assert.equal(typeof entry.name, 'string', 'name を持つ');
    assert.ok(Array.isArray(entry.versions) && entry.versions.length > 0, `${entry.name} の versions を持つ`);
    assert.equal(typeof entry.license, 'string', `${entry.name} の license を持つ`);
  }
});

test('package.json のバージョンが semver 形式', () => {
  const packageJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.match(packageJson.version, /^\d+\.\d+\.\d+$/);
});
