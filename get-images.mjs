// Downloads the images used in your Stitch export into public/images.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
const html = await readFile(process.argv[2] ?? 'home.html', 'utf8')
const urls = [...html.matchAll(/<img[^>]*src="(https[^"]+)"/g)].map(m => m[1])
await mkdir('public/images', { recursive: true })
for (const [i, url] of urls.entries()) {
  const res = await fetch(url)
  if (!res.ok) { console.log(`Image ${i + 1} failed: ${res.status}`); continue }
  await writeFile(`public/images/${i + 1}.jpg`, Buffer.from(await res.arrayBuffer()))
  console.log(`Saved ${i + 1}.jpg`)
}
