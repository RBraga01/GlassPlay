import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const script = path.join(root, 'scripts/check-catalogue.mjs');

test('each public download requires a matching release record', t => {
  const tmp = mkdtempSync(path.join(os.tmpdir(), 'glassplay-release-record-'));
  t.after(() => rmSync(tmp, { recursive: true, force: true }));
  const catalogue = JSON.parse(readFileSync(path.join(root, 'catalog/experiences.json'), 'utf8'));
  const row = catalogue.experiences.find(item => item.id === 'christmas');
  Object.assign(row, {
    status: 'Release candidate',
    candidate: { version: 'rc3', availability: 'public', source_commit: '1'.repeat(40) },
    install_url: 'https://example.com/DoNotPress.zip', release_url: 'https://example.com/christmas-release',
    download: { file: 'DoNotPress.zip', bytes: 42, sha256: 'b'.repeat(64) }, license_status: 'cleared',
  });
  const put = (name, data) => { const file=path.join(tmp,name); mkdirSync(path.dirname(file),{recursive:true}); writeFileSync(file,data); };
  put('catalog/experiences.json', JSON.stringify(catalogue));
  put('releases/nevermore-1.1.0.json', readFileSync(path.join(root, 'releases/nevermore-1.1.0.json')));
  for (const experience of catalogue.experiences) {
    mkdirSync(path.join(tmp, experience.directory), { recursive: true });
    put(`public/${experience.cover}`, 'cover');
  }
  const run = () => spawnSync(process.execPath, [script], { cwd: tmp, encoding: 'utf8' });
  assert.notEqual(run().status, 0, 'missing Christmas release record must be rejected');
  const release = { schema_version: 1, experience: 'christmas', version: 'rc3', source_commit: '1'.repeat(40), release_url: row.release_url,
    asset: { ...row.download, url: row.install_url } };
  put('releases/christmas-rc3.json', JSON.stringify(release));
  assert.equal(run().status, 0, 'matching release records should be accepted');
  release.experience = 'nevermore';
  put('releases/christmas-rc3.json', JSON.stringify(release));
  assert.notEqual(run().status, 0, 'another experience identity must be rejected');
  release.experience = 'christmas';
  delete release.schema_version;
  put('releases/christmas-rc3.json', JSON.stringify(release));
  assert.notEqual(run().status, 0, 'missing record schema must be rejected');
  release.schema_version = 1;
  release.asset.sha256 = 'c'.repeat(64);
  put('releases/christmas-rc3.json', JSON.stringify(release));
  assert.notEqual(run().status, 0, 'mismatched artifact hash must be rejected');
});
