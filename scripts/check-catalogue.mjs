import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { parseCatalogue } from '../catalog/schema.mjs';
const catalogue = parseCatalogue(JSON.parse(readFileSync('catalog/experiences.json','utf8')));
for (const row of catalogue.experiences) {
  assert(existsSync(row.directory), `Missing experience directory: ${row.directory}`);
  assert(existsSync(`public/${row.cover}`), `Missing cover: ${row.cover}`);
}
// Every public download must agree with its own immutable release record.
for (const row of catalogue.experiences.filter(item => item.install_url || item.release_url)) {
  assert(row.candidate && row.download, `Missing candidate or download metadata: ${row.id}`);
  const record = `releases/${row.id}-${row.candidate.version}.json`;
  assert(existsSync(record), `Missing release record: ${record}`);
  const release = JSON.parse(readFileSync(record, 'utf8'));
  assert.equal(release.schema_version, 1, `${row.id} release record schema disagrees`);
  assert.equal(release.experience, row.id, `${row.id} release record identity disagrees`);
  assert.equal(row.candidate.source_commit, release.source_commit, `${row.id} source revision disagrees`);
  assert.equal(row.candidate.version, release.version, `${row.id} version disagrees`);
  assert.equal(row.install_url, release.asset.url, `${row.id} download URL disagrees`);
  assert.equal(row.release_url, release.release_url, `${row.id} release URL disagrees`);
  assert.deepEqual(row.download, {file: release.asset.file, bytes: release.asset.bytes, sha256: release.asset.sha256}, `${row.id} download file disagrees`);
}
console.log(`PASS: ${catalogue.experiences.length} catalogue entries; availability and device validation separated.`);
