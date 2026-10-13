/**
 * Helper (development only): queries Wikimedia Commons for per-topic images.
 * Run: node scripts/fetch-images.mjs
 * Skips topics already present in scripts/image-candidates.json (merge mode).
 * Prints JSON candidates with author + license so they can be reviewed and
 * hard-coded into src/data/images.ts with proper attribution.
 */
import { writeFile, readFile } from 'node:fs/promises';

const queries = [
  ['germany', 'food', 'German bread bakery'],
  ['germany', 'festivals', 'Weihnachtsmarkt Germany Christmas market stall'],
  ['germany', 'family', 'Familienfeier Tisch'],
  ['germany', 'education', 'cat:Category:Classrooms in Germany'],
  ['germany', 'work', 'cat:Category:Open plan offices'],
  ['germany', 'etiquette', 'cat:Category:Handshakes'],
  ['germany', 'everyday', 'German supermarket Einkaufswagen'],
  ['india', 'food', 'Indian thali meal'],
  ['india', 'festivals', 'Diwali celebration lamps'],
  ['india', 'family', 'Indian family portrait India photo'],
  ['india', 'education', 'government school India students classroom'],
  ['india', 'work', 'cat:Category:Offices in India'],
  ['india', 'etiquette', 'cat:Category:Namaste'],
  ['india', 'everyday', 'Chandni Chowk street market Delhi'],
];

const api = 'https://commons.wikimedia.org/w/api.php';
const strip = (html) =>
  String(html ?? '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();

let results = [];
try {
  results = JSON.parse(await readFile('scripts/image-candidates.json', 'utf8'));
} catch {
  results = [];
}

for (const [country, category, q] of queries) {
  if (results.some((r) => r.country === country && r.category === category && r.candidates?.length)) {
    console.log(`${country}/${category}: already present, skipping`);
    continue;
  }
  const isCat = q.startsWith('cat:');
  const url = isCat
    ? `${api}?action=query&format=json&origin=*&generator=categorymembers` +
      `&gcmtitle=${encodeURIComponent(q.slice(4))}&gcmtype=file&gcmlimit=20` +
      `&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=1200`
    : `${api}?action=query&format=json&origin=*&generator=search` +
      `&gsrsearch=${encodeURIComponent('filetype:bitmap ' + q)}` +
      `&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=1200`;

  let done = false;
  for (let attempt = 0; attempt < 4 && !done; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Kulturbruecke/1.0 (university project)' },
      });
      const data = await res.json();
      const pages = Object.values(data?.query?.pages ?? {});
      const candidates = pages
        .map((p) => {
          const info = p.imageinfo?.[0];
          const meta = info?.extmetadata ?? {};
          return {
            title: p.title,
            thumb: info?.thumburl,
            page: `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title)}`,
            mime: info?.mime,
            artist: strip(meta.Artist?.value).slice(0, 120),
            license: strip(meta.LicenseShortName?.value),
          };
        })
        .filter((c) => c.thumb && c.mime?.startsWith('image/') && c.license)
        .slice(0, isCat ? 14 : 5);
      results = results.filter((r) => !(r.country === country && r.category === category));
      results.push({ country, category, query: q, candidates });
      console.log(`${country}/${category}: ${candidates.length} candidates`);
      done = true;
    } catch (err) {
      console.error(`${country}/${category}: attempt ${attempt + 1} failed: ${err}`);
      await new Promise((r) => setTimeout(r, 2500));
    }
  }
  if (!done) console.error(`${country}/${category}: GIVING UP`);
  await new Promise((r) => setTimeout(r, 4000));
}

await writeFile('scripts/image-candidates.json', JSON.stringify(results, null, 2));
console.log(`Wrote scripts/image-candidates.json (${results.length} topics)`);
