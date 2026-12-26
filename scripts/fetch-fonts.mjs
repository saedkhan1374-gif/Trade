// Downloads Vazirmatn + Lalezar from Google Fonts into www/fonts so the app works offline.
import { mkdir, writeFile } from 'node:fs/promises';
const UA = 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36';
const SRC = [
  'https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600;800&display=swap',
  'https://fonts.googleapis.com/css2?family=Lalezar&display=swap',
];
await mkdir('www/fonts', { recursive: true });
let out = '';
let n = 0;
for (const u of SRC) {
  let css = await (await fetch(u, { headers: { 'User-Agent': UA } })).text();
  const urls = [...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]);
  for (const f of new Set(urls)) {
    const name = `f${++n}.woff2`;
    const buf = Buffer.from(await (await fetch(f)).arrayBuffer());
    await writeFile(`www/fonts/${name}`, buf);
    css = css.split(f).join(name);
  }
  out += css + '\n';
}
await writeFile('www/fonts/fonts.css', out);
console.log('fonts ok:', n, 'files');
