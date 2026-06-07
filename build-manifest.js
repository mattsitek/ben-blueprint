/*
 * Scans the /pages folder and writes tabs.json — the list of tabs the
 * viewer renders. Runs automatically on every Vercel deploy.
 *
 * To add a new tab: drop a new .html file in /pages and push. Done.
 *   - the URL slug = the filename (e.g. pages/q3-update.html -> /q3-update)
 *   - the tab label = the filename, prettified ("q3-update" -> "Q3 Update")
 *
 * Optional: tabs.config.json lets you control order and override labels.
 */
const fs = require('fs');
const path = require('path');

const root = __dirname;
const pagesDir = path.join(root, 'pages');

let cfg = { order: [], labels: {} };
try {
  cfg = Object.assign(cfg, JSON.parse(fs.readFileSync(path.join(root, 'tabs.config.json'), 'utf8')));
} catch (e) { /* no config file — use defaults */ }

function titleize(slug) {
  return slug.replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

const files = fs.readdirSync(pagesDir).filter(f => /\.html?$/i.test(f));

const bySlug = {};
files.forEach(f => {
  const slug = f.replace(/\.html?$/i, '');
  bySlug[slug] = {
    slug,
    label: (cfg.labels && cfg.labels[slug]) || titleize(slug),
    file: 'pages/' + f,
  };
});

// Honor the configured order first, then append any leftovers alphabetically.
const ordered = [];
(cfg.order || []).forEach(slug => {
  if (bySlug[slug]) { ordered.push(bySlug[slug]); delete bySlug[slug]; }
});
Object.keys(bySlug).sort().forEach(slug => ordered.push(bySlug[slug]));

fs.writeFileSync(path.join(root, 'tabs.json'), JSON.stringify(ordered, null, 2) + '\n');
console.log('Wrote tabs.json with ' + ordered.length + ' tab(s): ' + ordered.map(t => t.slug).join(', '));
