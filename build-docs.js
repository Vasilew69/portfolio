// Copies the plugin documentation into docs/content and writes docs/content/manifest.json.
// Run from the portfolio folder:  node build-docs.js
// Sources are read from the sibling project folders; edit SOURCES if they move.
const fs = require('fs');
const path = require('path');

const ME = path.resolve(__dirname, '..');
const SOURCES = [
  {
    id: 'mde', name: 'MDEconomy', blurb: 'Economy, auction house, stalls, trading and jobs',
    dir: path.join(ME, 'Plugins-For-Selling', 'MDEconomy', 'docs'),
    pages: ['installation', 'configuration', 'economy', 'auctions', 'currencies', 'stalls', 'trading', 'jobs',
      'economy-health', 'staff', 'network', 'bedrock', 'discord', 'performance', 'faq']
  },
  {
    id: 'mdac', name: 'MDAntiCheat', blurb: 'Physics-based anti-cheat for Paper and Spigot',
    dir: path.join(ME, 'AntiCheat', 'docs'),
    pages: ['README', 'installation', 'checks', 'commands-and-permissions', 'configuration', 'punishments',
      'worlds-and-regions', 'alerts-logs-discord', 'dashboard', 'bedrock', 'packetevents', 'simulation',
      'statistics', 'troubleshooting']
  }
];

const out = path.join(__dirname, 'docs', 'content');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const manifest = [];
for (const s of SOURCES) {
  fs.mkdirSync(path.join(out, s.id), { recursive: true });
  const pages = [];
  for (const p of s.pages) {
    const file = path.join(s.dir, p + '.md');
    if (!fs.existsSync(file)) { console.warn('missing', file); continue; }
    const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
    const title = (text.match(/^#\s+(.+)$/m) || [, p])[1].trim();
    const slug = p === 'README' ? 'overview' : p;
    fs.writeFileSync(path.join(out, s.id, slug + '.md'), text);
    pages.push({ slug, title: slug === 'overview' ? 'Overview' : title });
  }
  manifest.push({ id: s.id, name: s.name, blurb: s.blurb, pages });
}
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 1));
console.log('docs built:', manifest.map(m => m.name + ' ' + m.pages.length).join(', '));
