import { getCollection } from 'astro:content';
import { site, baseUrl } from '../data/site';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  const artikel = (await getCollection('blog')).sort(
    (a, b) => b.data.tanggal.valueOf() - a.data.tanggal.valueOf(),
  );
  const item = artikel
    .map(
      (a) => `    <item>
      <title>${esc(a.data.judul)}</title>
      <link>${baseUrl}/blog/${a.id}/</link>
      <guid isPermaLink="true">${baseUrl}/blog/${a.id}/</guid>
      <description>${esc(a.data.ringkasan)}</description>
      <pubDate>${a.data.tanggal.toUTCString()}</pubDate>
      <category>${esc(a.data.kategori)}</category>
    </item>`,
    )
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Panduan aqiqah ${esc(site.nama)}</title>
    <link>${baseUrl}/blog/</link>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Panduan singkat aqiqah: harga paket, syarat hewan, dan cara menghitung nasi box.</description>
    <language>id-ID</language>
${item}
  </channel>
</rss>
`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  );
}
