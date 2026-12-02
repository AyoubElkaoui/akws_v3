// Verdieping voor de belangrijkste plaatspagina's (/website-laten-maken/<plaats>): extra blokken en vragen.
// Regel: geen prijzen, geen verzonnen klanten, posities of aantallen. Cases alleen zoals ze in lib/data.ts staan.
import { STAD_VERDIEPING_1 } from './stad-verdieping-1';
import { STAD_VERDIEPING_2 } from './stad-verdieping-2';

export type StadVerdieping = { blokken: { titel: string; alineas: string[] }[]; faq: { q: string; a: string }[] };

export const STAD_VERDIEPING: Record<string, StadVerdieping> = { ...STAD_VERDIEPING_1, ...STAD_VERDIEPING_2 };
