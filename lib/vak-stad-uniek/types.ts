// Eigen, handgeschreven tekst voor een vak × plaats-pagina (/website-laten-maken/[stad]/[branche]).
// Een pagina mét eigen tekst mag in Google en staat in de sitemap; zonder eigen tekst blijft hij noindex.

export type Sectie = { h: string; p: string[] };
export type Vraag = { q: string; a: string };

export type VakStadUniek = {
  /** <title> zonder merknaam, max ~55 tekens; " | AKWS" komt er automatisch achter. */
  title: string;
  /** meta description, 140-160 tekens. */
  description: string;
  /** Vervangt de standaardintro: 2-4 zinnen. */
  intro: string;
  /** 3 secties van 2-3 alinea's, specifiek voor dit vak in deze plaats. */
  secties: Sectie[];
  /** 3 vragen, specifiek voor dit vak in deze plaats. */
  faq: Vraag[];
};
