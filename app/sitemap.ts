import type { MetadataRoute } from 'next';
import { BLOG_POSTS, CASE_DETAILS, BRANCHE_DETAILS } from '@/lib/data';
import { STEDEN } from '@/lib/steden';
import { DIENST_LOCATIES, dienstSteden, heeftEigenTekst } from '@/lib/dienst-steden';
import { isoDatum } from '@/lib/seo';
import { SOFTWARE_SOORTEN, SOFTWARE_VAKKEN } from '@/lib/software';
import DATUMS from '@/lib/sitemap-datums.json';
import { VAK_STAD_UNIEK } from '@/lib/vak-stad-uniek';

const BASE = 'https://akwebsolutions.nl';
const now = new Date();

// lastmod = de dag waarop de inhoud van de pagina echt is gewijzigd (lib/sitemap-datums.json).
// Niet de builddatum: als elke pagina bij elke deploy 'vandaag' meldt, negeert Google de datum
// en ziet het niet welke pagina's nieuw of vernieuwd zijn.
// Pagina inhoudelijk gewijzigd of nieuw? Zet de datum in lib/sitemap-datums.json. Blog gebruikt de eigen artikeldatum.
const datums = DATUMS as Record<string, string>;
const metDatum = (r: MetadataRoute.Sitemap[number]) => {
  const d = datums[new URL(r.url).pathname];
  return d ? { ...r, lastModified: new Date(`${d}T12:00:00Z`) } : r;
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE,                                    lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE}/voor-wie`,                      lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/website-laten-maken`,           lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/diensten`,                      lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/diensten/websites`,             lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/webshop-laten-maken`,           lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/diensten/seo-en-google-ads`,    lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/diensten/maatwerk-software`,    lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/diensten/onderhoud`,            lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/cases`,                         lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/werkwijze`,                     lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/over`,                          lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/contact`,                       lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/blog`,                          lastModified: now, changeFrequency: 'weekly',  priority: 0.6 },
  ];

  const brancheRoutes: MetadataRoute.Sitemap = BRANCHE_DETAILS.map((b) => ({
    url: `${BASE}/voor-wie/${b.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const stadRoutes: MetadataRoute.Sitemap = STEDEN.filter((s) => s.slug !== 'baarn').map((s) => ({
    url: `${BASE}/website-laten-maken/${s.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const dienstStadRoutes: MetadataRoute.Sitemap = DIENST_LOCATIES.flatMap((d) =>
    dienstSteden(d).filter((slug) => heeftEigenTekst(d, slug)).map((slug) => ({
      url: `${BASE}${d.base}/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  );

  // vak x plaats (/website-laten-maken/[stad]/[branche]) staat alleen in de sitemap als er eigen tekst is
  // (lib/vak-stad-uniek); de rest is noindex.
  const vakStadRoutes: MetadataRoute.Sitemap = Object.keys(VAK_STAD_UNIEK).map((k) => ({
    url: `${BASE}/website-laten-maken/${k}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const softwareRoutes: MetadataRoute.Sitemap = [
    ...SOFTWARE_SOORTEN.map((s) => `/software-laten-maken/${s.slug}`),
    ...Object.keys(SOFTWARE_VAKKEN).map((b) => `/software-voor/${b}`),
  ].map((p) => ({ url: `${BASE}${p}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 }));

  const caseRoutes: MetadataRoute.Sitemap = CASE_DETAILS.map((c) => ({
    url: `${BASE}/cases/${c.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(isoDatum(p.date)),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...[...staticRoutes, ...stadRoutes, ...dienstStadRoutes, ...vakStadRoutes, ...brancheRoutes, ...softwareRoutes, ...caseRoutes].map(metDatum), ...blogRoutes];
}
