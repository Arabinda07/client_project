// Checks for rules that AGENTS.md used to state only in prose.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const files = (dir: string) =>
  readdirSync(dir, { recursive: true, encoding: 'utf8' }).map((f) => join(dir, f).replaceAll('\\', '/'));

// Hex literals already present on the day this check was added. Lower these, never raise them.
const hexBaseline: Record<string, number> = {
  'src/components/ui/Logo.tsx': 50,
  'src/components/ui/Media.tsx': 29,
  'src/pages/admin/AdminProductEditor.tsx': 1,
};
// Product colour swatches are catalogue data, not design tokens.
const catalogueData = /^src\/lib\/(data\/|catalogData\.ts)/;

test('no new un-tokenized hex colours in TypeScript sources', () => {
  for (const file of files('src')) {
    if (!/\.tsx?$/.test(file) || file.endsWith('.test.ts') || catalogueData.test(file)) continue;
    const count = readFileSync(file, 'utf8').match(/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b/gi)?.length ?? 0;
    assert.ok(count <= (hexBaseline[file] ?? 0), `${file}: ${count} hex colours, use a token from src/index.css`);
  }
});

test('brand name stays lowercase', () => {
  for (const file of [...files('src'), 'index.html']) {
    if (!/\.(tsx?|html|css)$/.test(file) || file.endsWith('agentRules.test.ts')) continue;
    assert.doesNotMatch(readFileSync(file, 'utf8'), /Goonjaa|GOONJAA/, file);
  }
});

test('every migrated table enables row level security', () => {
  const sql = files('supabase/migrations').map((f) => readFileSync(f, 'utf8')).join('\n').toLowerCase();
  const created = [...sql.matchAll(/create table (?:if not exists )?([\w."]+)/g)].map((m) => m[1]);
  assert.ok(created.length > 0);
  for (const table of created) {
    assert.ok(sql.includes(`alter table ${table} enable row level security`), `${table} has no RLS`);
  }
});
