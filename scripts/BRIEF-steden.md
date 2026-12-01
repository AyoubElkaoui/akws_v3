# Opdracht: plaatspagina's voor akwebsolutions.nl

Project: `C:\Users\elkao\Desktop\Projecten\akws_v3` (Next.js). Het bedrijf is AK Web Solutions (AKWS), een webbureau uit Baarn. Het maakt websites en webshops, doet hosting en onderhoud, online marketing (SEO, Google Ads, Google Bedrijfsprofiel) en software op maat (urenregistratie, voorraad, dashboards, koppelingen, klantportalen, apps) voor het MKB.

## Wat je maakt
Een bestand `lib/steden-extra/deel-N.ts` (N staat in je opdracht) met twee exports:

```ts
import type { Stad } from '../steden';

export const STEDEN_N: Stad[] = [ /* één object per plaats */ ];

/** Eigen alinea per plaats voor de pagina "Software laten maken in <plaats>". */
export const SOFTWARE_N: Record<string, string> = { slug: '...', ... };
```

Lees eerst het type `Stad` en minstens 3 bestaande steden in `lib/steden.ts` (bijvoorbeeld soest, nieuwegein en veenendaal). Volg precies die opbouw, toon en lengte:
- metaTitle (± 60 tekens, eindigt op `| AKWS`)
- metaDescription (140-160 tekens)
- subtitel
- lead (3-4 zinnen)
- lokaal (2-3 alinea's van 60-110 woorden)
- gebieden (wijken, kernen en bedrijventerreinen)
- afstand (in woorden vanaf Baarn, bijvoorbeeld "Ongeveer 25 minuten rijden vanaf Baarn". Een schatting mag, maar wees realistisch)
- buurt (3-4 slugs)
- faq (5 vragen)

Lees voor de software-alinea de `lokaal`-teksten in `MAATWERK_SOFTWARE` in `lib/dienst-steden.ts`. Elke alinea is 60-100 woorden en gaat over welke bedrijven in die plaats zitten en wat voor software zij nodig hebben (planning, uren, voorraad, werkbonnen, koppelingen, portalen).

## Regels (streng)
- **Wij-vorm.** De site praat als bureau: "wij", "we". Vragen van bezoekers mogen in ik-vorm.
- **Geen prijzen of bedragen**, nergens. Over de prijs zeg je steeds iets als: "na een gratis kennismaking van 30 minuten krijg je binnen drie werkdagen een vaste prijs op papier".
- **Alleen ware claims.** Verzin geen klanten, aantallen, jaren, teamgrootte, reviews, garanties of posities in Google. Zeg niet "we hebben al veel klanten in X".
  - Echte cases met plaats (zie `lib/data.ts`, CASES): azro-finance (Ede), avisi (Amersfoort), probandenservice en banden-webshop (Culemborg), ad-loodgietersbedrijf (Maarssen, werkt in de regio Utrecht), mkh-bouw (Amsterdam), zando-transport (Soest), rin-logistiek en itfin-website (Amersfoort).
  - Gebruik `caseSlug` en `caseTekst` alleen als de case echt in die plaats zit, of als je eerlijk zegt dat hij in de buurt zit. Lees de case in data.ts voordat je erover schrijft.
  - Heb je geen klant in die plaats, zeg dat dan eerlijk in een FAQ, zoals bestaande steden doen ("Klanten in X zelf hebben we nog niet").
- **Doorlooptijd:** een website staat in 3-4 weken live. Software gaat in fases.
- **Concreet over de plaats.** Gebruik algemeen bekende feiten: de economie, het soort bedrijven, bedrijventerreinen, kernen en wijken, de ligging en het winkelgebied. Ben je niet zeker van een naam (zoals een bedrijventerrein), laat hem dan weg. Liever algemeen dan fout.
- **Elke plaats echt anders.** Andere opening, andere invalshoek en andere FAQ-vragen. Niet alleen de plaatsnaam wisselen. Zinnen uit bestaande steden of andere delen niet kopiëren.
- **Buurt-slugs** moeten bestaan: een slug uit `lib/steden.ts` of een slug uit de lijst "alle nieuwe plaatsen" hieronder.
- **Stijl:** gewone, heldere taal, korte zinnen. Geen gedachtestreepjes (—). Gebruik een gewone apostrof en escape hem in strings met `\'`, of gebruik ’.

## Alle nieuwe plaatsen (verdeeld over 7 delen)
bunnik, odijk, wijk-bij-duurstede, doorn, maarn, leersum, rhenen, amerongen, vianen, lopik, montfoort, oudewater, mijdrecht, vinkeveen, abcoude, breukelen, harmelen, woudenberg, renswoude, hoogland, soesterberg, den-dolder, scherpenzeel, hoevelaken, ede, wageningen, bennekom, lunteren, voorthuizen, putten, ermelo, harderwijk, culemborg, tiel, geldermalsen, zaltbommel, arnhem, apeldoorn, lelystad, zeewolde, almere, weesp, muiden, naarden, amstelveen, uithoorn, aalsmeer, diemen, gouda, bodegraven, alphen-aan-den-rijn, nieuwkoop, schoonhoven, kortenhoef, nederhorst-den-berg, amsterdam

## Controle (verplicht, herhalen tot het klopt)
1. `node --experimental-strip-types --no-warnings scripts/overlap.mts deel-N`: elke regel moet onder **30%** zitten, en er mogen geen DUBBELE SLUGS zijn.
2. `npx tsc --noEmit -p .`: geen fouten in jouw bestand.

## Wat je niet doet
Andere bestanden wijzigen, committen, deployen, prijzen noemen.

Rapporteer kort:
- hoogste overlap
- welke feiten je niet zeker wist
- of je een caseSlug hebt gebruikt
