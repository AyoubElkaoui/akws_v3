// Dienst × plaats landingspagina's: /maatwerk-software/[stad] en /lokale-seo/[stad].
// Alleen plaatsen met een eigen lokale alinea krijgen een pagina (geen doorway-pagina's
// waarin alleen de plaatsnaam wisselt). Geen verzonnen klanten of cijfers.

import { STEDEN, type Stad } from '@/lib/steden';
import { SOFTWARE_EXTRA } from '@/lib/steden-extra';
import { SEO_EXTRA } from './steden-extra/seo';

export type DienstKey = 'maatwerk-software' | 'lokale-seo';

export type DienstLocatie = {
  key: DienstKey;
  /** URL-basis, bv. /maatwerk-software */
  base: string;
  naam: string;
  /** Hoofdpagina van de dienst */
  dienstHref: string;
  chip: string;
  h1: (stad: string) => string;
  subtitel: (stad: string) => string;
  metaTitle: (stad: string) => string;
  metaDescription: (stad: string) => string;
  /** Per stad een eigen alinea over deze dienst in die plaats (optioneel). */
  lokaal: Record<string, string>;
  /** Tekst voor plaatsen zonder eigen alinea: gebouwd uit de plaatsgegevens. */
  fallback: (s: Stad) => string;
  blokken: { titel: string; tekst: string }[];
  /** Hoe een traject verloopt (zonder bedragen) */
  stappen: { titel: string; tekst: string }[];
  /** Filter voor cases die bij deze dienst passen (op CASES.meta). */
  caseMeta: string[];
  faq: (stad: string) => { q: string; a: string }[];
  /**
   * Eigen titel, omschrijving, H1 en linktekst voor plaatsen die al op een specifieke
   * zoekterm ranken (uit Search Console). Linktekst wordt gebruikt op pagina's die hierheen linken.
   */
  perStad?: Record<string, { title: string; description: string; h1?: string; link?: string }>;
};

export const MAATWERK_SOFTWARE: DienstLocatie = {
  key: 'maatwerk-software',
  base: '/maatwerk-software',
  naam: 'Maatwerk software',
  dienstHref: '/diensten/maatwerk-software',
  chip: 'Maatwerk software',
  h1: (s) => `Software laten maken in ${s}`,
  subtitel: () => 'Software die past bij hoe jouw bedrijf werkt.',
  metaTitle: (s) => `Software of app laten maken in ${s} | Maatwerk software | AKWS`,
  metaDescription: (s) =>
    `App of software laten maken in ${s}? We bouwen urenregistratie, werkbon-apps, voorraadbeheer en koppelingen voor het MKB. Je ziet eerst een klikbaar prototype en krijgt daarna een vaste prijs per fase.`,
  lokaal: {
    ...SOFTWARE_EXTRA,
    baarn:
      'We zitten zelf in Baarn, dus een procesanalyse doen we gewoon bij jou op de zaak. Juist bij kleinere bedrijven in het dorp zien we hetzelfde patroon: uren op briefjes of in Excel, een planning op het whiteboard en een boekhouder die elke maand alles moet overtypen. Daar is vaak geen groot systeem voor nodig, wel een paar slimme schermen die precies doen wat jij nodig hebt.',
    soest:
      'In Soest en Soesterberg zitten veel bedrijven in transport, installatie en bouw, met mensen die de hele dag onderweg zijn. Voor hen moet software werken op een telefoon, met een paar tikken: uren boeken, een werkbon afronden, een foto toevoegen. Dat is precies het soort tool dat wij bouwen, en Soest ligt op tien minuten van Baarn, waar we zitten.',
    amersfoort:
      'Amersfoort heeft veel groeiende MKB-bedrijven die tegen de grenzen van Excel en losse pakketten aanlopen. Vaak is er al een boekhoudpakket of ERP, maar sluit het niet aan op hoe het team werkt. Dan bouwen we er iets naast dat er rechtstreeks mee praat, zoals een dashboard dat cijfers live uit de database haalt of een urenmodule die direct in het ERP boekt.',
    hilversum:
      'In Hilversum en het Gooi werken we vooral voor bedrijven die meer willen dan een website: een klantportaal waar klanten zelf meldingen doen, een planning die het hele team ziet of een koppeling tussen twee pakketten die niet met elkaar praten. Je praat direct met wie het bouwt én onderhoudt, zonder accountmanager ertussen.',
    utrecht:
      'In de regio Utrecht zitten veel IT-dienstverleners, installateurs en zakelijke dienstverleners met processen die niet in een standaardpakket passen. Voor een IT-dienstverlener bouwden we een ticket- en urenplatform dat Zoho Desk verving, met voorraad, assets en een klantportaal in één systeem. Dat soort maatwerk werkt ook voor andere bedrijven in en rond Utrecht.',
    nijkerk:
      'Nijkerk heeft veel familiebedrijven in bouw, techniek en productie. Daar zien we vaak dat de kennis in een paar hoofden en een paar Excel-bestanden zit. Software die vastlegt wat er per project, kast of klus gebeurt, met een QR-code of barcode op de werkvloer, maakt dat overdraagbaar en scheelt zoekwerk.',
    zeist:
      'In Zeist en omgeving werken we voor bedrijven die hun administratie, planning of klantcontact slimmer willen regelen zonder een duur softwarepakket met tien modules die ze niet gebruiken. We beginnen met een klikbaar prototype, zodat je eerst ziet hoe het werkt voordat er gebouwd wordt.',
  },
  blokken: [
    { titel: 'Urenregistratie & planning', tekst: 'Uren per klant of project, op telefoon of pc, met goedkeuring door de manager en export naar je ERP of facturatie.' },
    { titel: 'Voorraad & werkbonnen', tekst: 'Materiaal scannen met een barcode of QR-code, werkbonnen met foto\'s en handtekening, minimumvoorraad met een seintje als iets bijna op is.' },
    { titel: 'Dashboards', tekst: 'Omzet, marge en openstaande facturen live uit je bestaande database, met doorklikken tot op factuurregel.' },
    { titel: 'Koppelingen', tekst: 'Met boekhoud- en ERP-pakketten zoals Exact, Snelstart, Moneybird of Syntess, zodat niemand meer hoeft over te typen.' },
    { titel: 'Apps en webapplicaties', tekst: 'Een app bouwen voor je team of je klanten: als web-app op het beginscherm van de telefoon, ook offline te gebruiken en zonder App Store. Updates gaan voor iedereen tegelijk.' },
  ],
  stappen: [
    { titel: 'Klikbaar prototype', tekst: 'Alle schermen om te proberen, voordat er gebouwd wordt.' },
    { titel: 'Eerste fase web-app', tekst: 'Een werkende module met login en database, in 4 tot 8 weken. Vaste prijs vooraf.' },
    { titel: 'Hosting & onderhoud', tekst: 'Database, back-ups, updates en monitoring. Uitbreidingen schatten we altijd vooraf.' },
  ],
  caseMeta: ['Maatwerk software'],
  perStad: {
    uithoorn: {
      title: 'Webapplicatie of app bouwen in Uithoorn | Maatwerk | AKWS',
      description: 'Webapplicatie of app laten bouwen in Uithoorn of De Kwakel? Wij maken web-apps voor tuinbouw, installatie en MKB. Eerst een prototype, dan een vaste prijs.',
      h1: 'Webapplicatie of app laten maken in Uithoorn',
      link: 'Webapplicatie laten maken in Uithoorn',
    },
    mijdrecht: {
      title: 'App bouwen in Mijdrecht | Webapplicatie op maat | AKWS',
      description: 'App of webapplicatie laten bouwen in Mijdrecht? Voor maakbedrijven en groothandels in De Ronde Venen: voorraad scannen, planning en dashboards.',
      h1: 'App of webapplicatie laten maken in Mijdrecht',
      link: 'App bouwen in Mijdrecht',
    },
  },
  fallback: (s) =>
    `Ook voor bedrijven in ${s.naam} bouwen we software die past bij hoe je werkt: urenregistratie, voorraad, werkbonnen, dashboards en koppelingen met je boekhouding of ERP. ${s.afstand} Voor een procesanalyse komen we langs en kijken we mee op de plek waar het werk gebeurt. Daarna beginnen we met een klikbaar prototype, zodat je eerst ziet hoe het werkt voordat er gebouwd wordt.`,
  faq: (s) => [
    { q: `Komen jullie voor een procesanalyse langs in ${s}?`, a: 'Ja. We kijken het liefst mee op de plek waar het werk gebeurt, want daar zie je waar het vastloopt. Het eerste gesprek is gratis en duurt ongeveer een half uur.' },
    { q: 'Wat kost maatwerk software?', a: 'Elk bedrijf werkt anders, dus we noemen geen bedrag uit de lucht. Na een gratis kennismaking van 30 minuten en een korte procesanalyse krijg je een vaste prijs per fase op papier. Grotere systemen bouwen we in fases, zodat je na elke fase kunt kiezen of je doorgaat.' },
    { q: 'Is een bestaand pakket niet goedkoper?', a: 'Soms wel, en dan zeggen we dat. Maatwerk loont als je maand na maand tijd verliest aan dubbel invoeren of aan een pakket dat niet past bij hoe je werkt.' },
    { q: 'Ben ik eigenaar van de software?', a: 'Ja. Je krijgt de code en de data. Stop je met ons, dan kan een andere developer verder.' },
  ],
};

export const LOKALE_SEO: DienstLocatie = {
  key: 'lokale-seo',
  base: '/lokale-seo',
  naam: 'Lokale SEO & Google Ads',
  dienstHref: '/diensten/seo-en-google-ads',
  chip: 'Lokale SEO',
  h1: (s) => `Lokale SEO in ${s}`,
  subtitel: (s) => `Gevonden worden door mensen die in ${s} zoeken.`,
  metaTitle: (s) => `SEO in ${s} | Lokaal beter gevonden worden in Google | AKWS`,
  metaDescription: (s) =>
    `Beter gevonden worden in Google in ${s}? Lokale SEO, Google Bedrijfsprofiel en Google Ads voor vakmensen en MKB. Vaste prijs vooraf en meting van wat het oplevert.`,
  lokaal: {
    ...SEO_EXTRA,
    baarn:
      'In Baarn is de concurrentie in Google te overzien. Voor veel zoekopdrachten, zoals een beroep met Baarn erachter, staan er maar een paar bedrijven met een goede site en een compleet bedrijfsprofiel. Met een pagina per dienst, nette structured data en een handvol echte reviews kom je hier relatief snel in beeld. En omdat we zelf in Baarn zitten, kennen we ook de kernen eromheen, zoals Lage Vuursche en Eemnes.',
    soest:
      'Soest is langgerekt en Soesterberg is een aparte kern. Wie daar zoekt, typt vaak Soesterberg in en niet Soest. Een site die alleen Soest noemt, mist die zoekers. We zetten per kern waar je werkt een eigen pagina op en richten je bedrijfsprofiel in met het juiste werkgebied, zodat je in beide plaatsen meedoet.',
    amersfoort:
      'In Amersfoort is het druk op brede zoektermen, maar op een dienst met een wijk erbij, zoals Vathorst, Nieuwland of Hoogland, veel minder. Daar beginnen we: de zoektermen waar je op korte termijn kans maakt. Wil je sneller aanvragen, dan zetten we daarnaast een Google Ads-campagne op die alleen in jouw werkgebied draait.',
    hilversum:
      'Wie in Hilversum een vakman zoekt, kijkt eerst naar de kaart in Google en belt een van de eerste drie. Wie daar staat, heeft meestal een compleet bedrijfsprofiel, recente reviews en een site die op mobiel snel laadt. Dat zijn precies de dingen die wij inrichten, voor Hilversum en voor de plaatsen in het Gooi waar je werkt.',
    bussum:
      'Bussum, Naarden en Muiden vallen onder Gooise Meren, maar niemand zoekt op die gemeentenaam. We maken per kern een eigen pagina en zorgen dat je bedrijfsprofiel en site hetzelfde werkgebied noemen. Omdat klanten hier vaak vergelijken, krijgen je dienstpagina\'s ook projectfoto\'s en een duidelijke uitleg, zodat ze na het zoeken ook bellen.',
    utrecht:
      'In Utrecht win je niet op de stadsnaam maar op dienst en wijk. Voor AD Loodgietersbedrijf bouwden we pagina\'s per dienst en per plaats in de regio Utrecht. Na livegang in oktober 2026 gingen de vertoningen in Google van zo’n 100 naar ruim 1.300 per dag, en de site staat op pagina 1 voor meerdere plaatsen. Diezelfde opbouw gebruiken we voor andere vakmensen in en rond Utrecht.',
    nijkerk:
      'Bedrijven in Nijkerk werken vaak twee kanten op: richting Amersfoort en Hoevelaken, en richting Putten en Barneveld. Een site die alleen Nijkerk noemt, laat de helft liggen. We brengen in kaart in welke plaatsen je werkt en waar mensen op zoeken, en bouwen daar pagina\'s voor met eigen tekst.',
    zeist:
      'Rond Zeist hebben Den Dolder, Huis ter Heide en Austerlitz elk hun eigen zoekers. Voor dure klussen als renovatie of tuinaanleg vergelijken mensen hier meerdere bedrijven. Goede lokale SEO zorgt dat je in die vergelijking zit; projectfoto\'s en reviews op je site zorgen dat ze daarna voor jou kiezen.',
    maarssen:
      'Maarssen is waar onze bekendste SEO-case vandaan komt: AD Loodgietersbedrijf. Met pagina\'s per dienst en plaats, structured data en een opgeschoond bedrijfsprofiel staat de site nu op pagina 1 voor onder meer "loodgieter Maarssen". Voor andere bedrijven in Stichtse Vecht, van Breukelen tot Maarssenbroek, werkt dezelfde aanpak.',
  },
  blokken: [
    { titel: 'Pagina per dienst en plaats', tekst: 'Een eigen pagina voor elke combinatie die ertoe doet, met eigen tekst. Geen kopie waarin alleen de plaatsnaam wisselt.' },
    { titel: 'Google Bedrijfsprofiel', tekst: 'Categorieën, diensten, werkgebied, foto\'s van echt werk en een simpele manier om reviews te vragen.' },
    { titel: 'Techniek op orde', tekst: 'Snelle laadtijd, structured data, nette titels, een sitemap en doorverwijzingen van oude pagina\'s, zodat Google snapt wat je doet en waar.' },
    { titel: 'Google Ads als het sneller moet', tekst: 'Advertenties alleen in jouw werkgebied, met een landingspagina per dienst en meting van telefoontjes en aanvragen.' },
  ],
  stappen: [
    { titel: 'Extra dienst- of plaatspagina', tekst: 'Eigen tekst, structured data en interne links.' },
    { titel: 'Google Bedrijfsprofiel inrichten', tekst: 'Compleet ingericht, met reviewlink en werkgebied.' },
    { titel: 'Google Ads beheer', tekst: 'Opzet, beheer en maandrapport. Het advertentiebudget bepaal je zelf.' },
  ],
  caseMeta: ['Website + lokale SEO'],
  perStad: {
    baarn: {
      title: 'SEO expert Baarn | Lokale SEO, gevestigd in Baarn | AKWS',
      description: 'SEO expert in Baarn gezocht? Wij zitten zelf in Baarn en zorgen dat je bedrijf in de kaart en de zoekresultaten verschijnt. Met eerlijke meting.',
      link: 'SEO expert Baarn',
    },
    hilversum: {
      title: 'SEO in Hilversum | Lokale SEO voor het Gooi | AKWS',
      description: 'SEO in Hilversum laten doen? Wij zorgen dat je in de kaart en de zoekresultaten staat: bedrijfsprofiel, een pagina per dienst en meten wat het oplevert.',
      link: 'SEO in Hilversum',
    },
    woerden: {
      title: 'SEO bureau Woerden | SEO specialist voor het MKB | AKWS',
      description: 'Op zoek naar een SEO bureau in Woerden? Lokale SEO voor Woerden, Harmelen, Kamerik en Zegveld: bedrijfsprofiel, eigen pagina per dienst en eerlijke meting.',
      link: 'SEO bureau Woerden',
    },
    houten: {
      title: 'SEO specialist Houten | Lokale SEO voor het MKB | AKWS',
      description: 'SEO specialist in Houten nodig? Wij zorgen dat je gevonden wordt in Houten, Schalkwijk en ’t Goy: bedrijfsprofiel, een pagina per dienst en eerlijke meting.',
      link: 'SEO specialist Houten',
    },
    leusden: {
      title: 'SEO Leusden | SEO specialist voor lokaal MKB | AKWS',
      description: 'SEO specialist in Leusden? Wij zorgen dat bedrijven in Leusden en Achterveld op hun eigen plaats gevonden worden, los van Amersfoort. Gratis kennismaking.',
      link: 'SEO specialist Leusden',
    },
    huizen: {
      title: 'SEO bureau Huizen | Lokale SEO in het Gooi | AKWS',
      description: 'SEO bureau voor Huizen nodig? Wij zorgen dat je gevonden wordt op wat mensen in Huizen, Blaricum en Laren zoeken. Bedrijfsprofiel, pagina per dienst en meting.',
      link: 'SEO bureau Huizen',
    },
  },
  fallback: (s) => s.lokaal[0],
  faq: (s) => [
    { q: `Kunnen jullie garanderen dat ik bovenaan kom in ${s}?`, a: 'Nee, en wie dat wel belooft, kan het niet waarmaken. Wat we wel doen: de dingen die daar aantoonbaar voor nodig zijn, en meten wat het oplevert in Search Console.' },
    { q: 'Hoe lang duurt het voordat ik resultaat zie?', a: 'De eerste verbeteringen zie je meestal binnen een paar weken tot maanden. Bij AD Loodgieters (live in oktober) waren de vertoningen in november ruim 13 keer zo hoog, maar dat verschilt per branche en concurrentie. Google Ads werkt direct.' },
    { q: 'Wat kost lokale SEO?', a: 'Dat hangt af van hoeveel pagina\'s en plaatsen je nodig hebt en of er Google Ads bij komt. Na een gratis kennismaking van 30 minuten krijg je een vaste prijs op papier. Bij een nieuwe website zit een lokale SEO-basis er al in. Het advertentiebudget voor Google Ads staat daar los van en bepaal je zelf.' },
    { q: 'Kunnen jullie ook op mijn bestaande site werken?', a: 'Vaak wel. We beginnen met een audit van snelheid, techniek en inhoud. Soms is aanvullen genoeg, soms is een nieuwe site goedkoper dan blijven repareren. Dat hoor je vooraf.' },
  ],
};

export const DIENST_LOCATIES = [MAATWERK_SOFTWARE, LOKALE_SEO];

/** Alle plaatsen krijgen elke dienst; plaatsen met een eigen alinea eerst. */
export function dienstSteden(d: DienstLocatie): string[] {
  const eigen = Object.keys(d.lokaal);
  return [...eigen, ...STEDEN.map((s) => s.slug).filter((x) => !eigen.includes(x))];
}

/** Alleen plaatsen met een eigen alinea mogen in Google; de rest is noindex. */
export function heeftEigenTekst(d: DienstLocatie, slug: string): boolean {
  return slug in d.lokaal;
}

export function dienstTekst(d: DienstLocatie, s: Stad): string {
  return d.lokaal[s.slug] ?? d.fallback(s);
}

export function dienstTitel(d: DienstLocatie, s: Stad): string {
  return d.perStad?.[s.slug]?.title ?? d.metaTitle(s.naam);
}

export function dienstOmschrijving(d: DienstLocatie, s: Stad): string {
  return d.perStad?.[s.slug]?.description ?? d.metaDescription(s.naam);
}

export function dienstH1(d: DienstLocatie, s: Stad): string {
  return d.perStad?.[s.slug]?.h1 ?? d.h1(s.naam);
}

/** Linktekst voor links naar deze dienst in deze plaats: de zoekterm waarop de pagina rankt, anders de H1. */
export function dienstLinkTekst(d: DienstLocatie, s: Stad): string {
  return d.perStad?.[s.slug]?.link ?? d.h1(s.naam);
}
