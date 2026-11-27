#!/usr/bin/env node
/**
 * blacklist-guard.mjs — gives discovery-config.json actual teeth.
 *
 * Until now nothing read discovery-config.json, so blacklisted_sources /
 * blacklisted_keywords were decorative. This guard scans the live prompt set
 * and the staging queue for entries that violate the blacklist.
 *
 * Usage:
 *   node scripts/blacklist-guard.mjs            # exit 1 on violations (CI gate)
 *   node scripts/blacklist-guard.mjs --warn     # report only, always exit 0
 *
 * Intentionally standalone: it is NOT wired into deploy.mjs, so a violation
 * can never block a release on its own. Promote it into the pipeline once the
 * current violations are cleared.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const warnOnly = process.argv.includes('--warn');

const readJson = (p) => {
  try {
    return JSON.parse(readFileSync(resolve(root, p), 'utf8'));
  } catch (e) {
    console.error(`⚠️  cannot read ${p}: ${e.message}`);
    return null;
  }
};

const config = readJson('src/data/staging/discovery-config.json');
if (!config) process.exit(warnOnly ? 0 : 1);

const sources = (config.blacklisted_sources || []).map((s) => s.toLowerCase().trim()).filter(Boolean);
const keywords = (config.blacklisted_keywords || []).map((s) => s.toLowerCase().trim()).filter(Boolean);

const normalize = (list) => {
  if (!list) return [];
  if (Array.isArray(list)) return list;
  if (Array.isArray(list.prompts)) return list.prompts;
  if (Array.isArray(list.items)) return list.items;
  return [];
};

const targets = [
  { file: 'src/data/prompts.json', rows: normalize(readJson('src/data/prompts.json')) },
  { file: 'src/data/staging/pending_prompts.json', rows: normalize(readJson('src/data/staging/pending_prompts.json')) },
];

const hostOf = (url) => {
  if (typeof url !== 'string' || !url) return '';
  try {
    return new URL(url.startsWith('http') ? url : `https://placeholder.invalid${url}`).hostname.toLowerCase();
  } catch {
    return '';
  }
};

const violations = [];

for (const { file, rows } of targets) {
  for (const row of rows) {
    const id = String(row.id ?? row.ID ?? '?');
    const title = String(row.title ?? '');
    const prompt = String(row.full_prompt ?? row.prompt ?? '');
    const haystack = `${title}\n${prompt}`.toLowerCase();

    const imageHost = hostOf(row.image);
    const hitSources = sources.filter((s) => imageHost.includes(s) || String(row._source ?? '').toLowerCase().includes(s));
    const hitKeywords = keywords.filter((k) => haystack.includes(k) || imageHost.includes(k));

    if (hitSources.length || hitKeywords.length) {
      violations.push({
        file,
        id,
        title: title.slice(0, 70) || '(untitled)',
        image: String(row.image ?? '').slice(0, 80),
        sources: hitSources,
        keywords: hitKeywords,
      });
    }
  }
}

const counts = targets.map((t) => `${t.file}: ${t.rows.length}`).join(' | ');
console.log(`blacklist-guard — scanned ${counts}`);
console.log(`blocked sources: [${sources.join(', ')}]  keywords: [${keywords.join(', ')}]`);

if (!violations.length) {
  console.log('✅ 0 violations — no blacklisted source or keyword present.');
  process.exit(0);
}

console.log(`\n❌ ${violations.length} violation(s):`);
for (const v of violations) {
  const why = [...v.sources.map((s) => `source:${s}`), ...v.keywords.map((k) => `keyword:${k}`)].join(', ');
  console.log(`  · ${v.file}  id=${v.id}  "${v.title}"\n      ${v.image}   ← ${why}`);
}
process.exit(warnOnly ? 0 : 1);
