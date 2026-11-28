function parseMd(raw) {
  if (!raw.trimStart().startsWith('---')) return { fm: {}, body: raw };
  const parts = raw.split('---');
  if (parts.length < 3) return { fm: {}, body: raw };
  const fm   = jsyaml.load(parts[1]) || {};
  const body = parts.slice(2).join('---').trim();
  return { fm, body };
}

async function load(file) {
  const r = await fetch('content/' + file + '?v=20261128-posters-page', { cache: 'no-store' });
  if (!r.ok) throw new Error('Cannot load ' + file);
  return file.endsWith('.json') ? r.json() : parseMd(await r.text());
}

function e(s) {
  return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
