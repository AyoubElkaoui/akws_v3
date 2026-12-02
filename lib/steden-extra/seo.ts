import { SEO_1 } from './seo-1';
import { SEO_2 } from './seo-2';
import { SEO_3 } from './seo-3';

/** Eigen alinea per plaats voor "Lokale SEO in <plaats>"; een plaats met eigen tekst mag in Google. */
export const SEO_EXTRA: Record<string, string> = { ...SEO_1, ...SEO_2, ...SEO_3 };
