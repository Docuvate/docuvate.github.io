// Uptime check for status.docuvate.de: runs in GitHub Actions every 5 minutes, outside the Docuvate cluster.
// Writes data/status.json and data/days.json (kept on the orphan branch "data"), opens a GitHub issue when a
// check fails twice in a row and closes it when the check recovers. No dependencies (Node 20+).
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const cfg = JSON.parse(await readFile('.github/status/checks.json', 'utf8'));
const dataDir = process.env.DATA_DIR ?? 'data';
const repo = process.env.GITHUB_REPOSITORY;
const token = process.env.GITHUB_TOKEN;

async function readJson(path, fallback) {
  try {
    return JSON.parse(await readFile(path, 'utf8'));
  } catch {
    return fallback;
  }
}

async function probe(check) {
  const started = Date.now();
  try {
    const res = await fetch(check.url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(15000),
      headers: { 'user-agent': 'docuvate-status (+https://docuvate.de/status/)', 'cache-control': 'no-cache' },
    });
    const body = await res.text();
    const ms = Date.now() - started;
    if (res.status !== check.expect) return { ok: false, ms, reason: `HTTP ${res.status}` };
    if (check.downIfBody && new RegExp(check.downIfBody).test(body)) return { ok: false, ms, reason: 'Teilsystem gestört' };
    return { ok: true, ms };
  } catch (err) {
    return { ok: false, ms: Date.now() - started, reason: err.name === 'TimeoutError' ? 'Zeitüberschreitung' : 'nicht erreichbar' };
  }
}

async function gh(path, init = {}) {
  if (!token || !repo) return null;
  const res = await fetch(`https://api.github.com/repos/${repo}${path}`, {
    ...init,
    headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'content-type': 'application/json' },
  });
  if (!res.ok) throw new Error(`${init.method ?? 'GET'} ${path}: HTTP ${res.status} ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}

const now = new Date();
const day = now.toISOString().slice(0, 10);
const previous = await readJson(`${dataDir}/status.json`, { checks: {} });
const days = await readJson(`${dataDir}/days.json`, {});
const results = {};

for (const check of cfg.checks.filter((c) => c.enabled !== false)) {
  const r = await probe(check);
  const prev = previous.checks?.[check.id] ?? {};
  const failures = r.ok ? 0 : (prev.failures ?? 0) + 1;
  const down = failures >= cfg.confirmAfterFailures;
  let issue = prev.issue ?? null;
  try {
    if (down && !issue) {
      const created = await gh('/issues', {
        method: 'POST',
        body: JSON.stringify({
          title: `Störung: ${check.name}`,
          body: `**${check.name}** antwortet seit ${new Date(prev.since ?? now).toISOString()} nicht wie erwartet: ${r.reason}.\n\nGeprüft: ${check.url}\n\nDieses Issue schließt sich, sobald die Prüfung wieder erfolgreich ist.`,
          labels: ['störung'],
          assignees: cfg.assignee ? [cfg.assignee] : [],
        }),
      });
      issue = created?.number ?? null;
    } else if (r.ok && issue) {
      await gh(`/issues/${issue}/comments`, { method: 'POST', body: JSON.stringify({ body: `Wieder erreichbar seit ${now.toISOString()}.` }) });
      await gh(`/issues/${issue}`, { method: 'PATCH', body: JSON.stringify({ state: 'closed', state_reason: 'completed' }) });
      issue = null;
    }
  } catch (err) {
    console.error(`issue handling for ${check.id}: ${err.message}`);
  }
  const state = r.ok ? 'up' : down ? 'down' : 'degraded';
  results[check.id] = {
    name: check.name,
    state,
    ms: r.ms,
    reason: r.reason ?? null,
    failures,
    issue,
    since: state === (prev.state ?? 'up') ? (prev.since ?? now.toISOString()) : now.toISOString(),
  };
  const bucket = ((days[day] ??= {})[check.id] ??= { ok: 0, total: 0, ms: 0 });
  bucket.total += 1;
  if (r.ok) {
    bucket.ok += 1;
    bucket.ms += r.ms;
  }
  console.log(`${check.id}: ${state} ${r.ms}ms ${r.reason ?? ''}`);
}

for (const d of Object.keys(days).sort().slice(0, -cfg.keepDays)) delete days[d];
await mkdir(dataDir, { recursive: true });
await writeFile(`${dataDir}/status.json`, JSON.stringify({ updated: now.toISOString(), checks: results }, null, 1));
await writeFile(`${dataDir}/days.json`, JSON.stringify(days));
