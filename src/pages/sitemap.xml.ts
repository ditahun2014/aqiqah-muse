import { getCollection } from 'astro:content';
import { baseUrl } from '../data/site';

export async function GET() {
  const artikel = await getCollection('blog');
  const halaman: { path: string; lastmod?: string; priority: string }[] = [
    { path: '/', priority: '1.0' },
    { path: '/tentang/', priority: '0.7' },
    { path: '/kontak/', priority: '0.8' },
    { path: '/blog/', priority: '0.7' },
    ...artikel.map((a) => ({
      path: `/blog/${a.id}/`,
      lastmod: a.data.tanggal.toISOString().slice(0, 10),
      priority: '0.6',
    })),
  ];
  const isi = halaman
    .map(
      (h) =>
        `  <url><loc>${baseUrl}${h.path}</loc>${h.lastmod ? `<lastmod>${h.lastmod}</lastmod>` : ''}<priority>${h.priority}</priority></url>`,
    )
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${isi}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
