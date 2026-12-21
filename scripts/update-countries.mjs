import fs from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const info = await fetch('https://api.github.com/repos/mledoze/countries/commits/master');
if (!info.ok) throw new Error(`Source metadata: HTTP ${info.status}`);
const { sha } = await info.json();
const base = `https://raw.githubusercontent.com/mledoze/countries/${sha}/`;
const response = await fetch(base + 'countries.json');
if (!response.ok) throw new Error(`Countries: HTTP ${response.status}`);
const source = await response.json();
if (!Array.isArray(source) || source.length < 200) throw new Error('Unexpected country collection');
const countries = source.map((c) => ({
  code: c.cca3,
  name: c.translations?.por?.common || c.name.common,
  official: c.translations?.por?.official || c.name.official,
  capital: c.capital || [],
  region: c.region || '',
  subregion: c.subregion || '',
  flag: c.flag || '',
  area: c.area || 0,
  languages: Object.values(c.languages || {}),
  currencies: Array.isArray(c.currencies) ? c.currencies : Object.keys(c.currencies || {}),
}));
await fs.mkdir(new URL('public/', root), { recursive: true });
await fs.mkdir(new URL('data/', root), { recursive: true });
const license = await fetch(base + 'LICENSE');
if (!license.ok) throw new Error('Source license unavailable');
await fs.writeFile(new URL('data/LICENSE.countries.txt', root), await license.text());
await fs.writeFile(
  new URL('public/countries.json', root),
  JSON.stringify(countries, null, 2) + '\n',
);
await fs.writeFile(
  new URL('data/source.json', root),
  JSON.stringify(
    {
      source: 'https://github.com/mledoze/countries',
      commit: sha,
      license: 'ODbL-1.0',
      retrieved_at: new Date().toISOString(),
      count: countries.length,
    },
    null,
    2,
  ) + '\n',
);
console.log(`${countries.length} countries saved from ${sha}`);
