import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { Cta } from "@/components/Cta";
import { BRAND, CASES, CASE_DETAILS } from "@/lib/data";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { stadBySlug } from "@/lib/steden";
import { SOFTWARE_SOORTEN, SOFTWARE_VAKKEN } from "@/lib/software";
import { HeroCta } from '@/components/HeroCta';

export const metadata = buildMetadata({
  title: "Software laten maken op maat voor het MKB | AK Web Solutions",
  description:
    "Software laten maken die past op hoe je bedrijf werkt: urenregistratie, werkbonnen, voorraad, dashboards en koppelingen met je administratie. Eerst een klikbaar prototype, dan een vaste prijs per fase.",
  path: "/",
});

const HOME_FAQ = [
  {
    q: "Voor wat voor bedrijven bouw je software?",
    a: "Voor het MKB met 5 tot ongeveer 100 medewerkers: installatiebedrijven, aannemers, transport, IT-dienstverleners, administratiekantoren en productiebedrijven. Vooral in Midden-Nederland, op afstand in heel Nederland.",
  },
  {
    q: "Wat kost software op maat?",
    a: "Dat hangt af van wat het moet doen, dus we noemen geen bedrag uit de lucht. Na een gratis kennismaking van 30 minuten en een korte analyse van je werkwijze krijg je een vaste prijs per fase op papier. Wat we afspreken is wat je betaalt, geen uurtje-factuurtje.",
  },
  {
    q: "Hoe snel staat er iets?",
    a: "Binnen één tot twee weken heb je een klikbaar prototype met alle schermen en voorbeelddata. Een eerste werkende fase met login en database staat meestal in vier tot acht weken live. Elke week zie je een demo en stuur je bij.",
  },
  {
    q: "Maatwerk of een bestaand pakket?",
    a: "Past een bestaand pakket, dan raden we dat aan. Maatwerk loont als je werkwijze niet in een standaardpakket past en je daardoor elke week handwerk hebt: overtypen, exports, losse Excel-lijsten.",
  },
  {
    q: "Maak je ook websites?",
    a: "Ja, voor bedrijven die een site willen die bij hun software past of die we al als klant hebben. Het zwaartepunt ligt bij software op maat.",
  },
  {
    q: "Wat als ik al een administratiepakket heb?",
    a: "Dan koppelen we ermee: Snelstart, Exact, Moneybird of een ERP-pakket zoals Syntess. Liever houden wat werkt dan opnieuw beginnen.",
  },
];

const BAARN = stadBySlug("baarn");
const BAARN_BLOKKEN = [
  {
    titel: "Zo loopt een website laten maken in Baarn",
    alineas: [
      "We beginnen met een gesprek van een half uur, bij jou op de zaak in Baarn of bij ons. Je vertelt wie je klanten zijn, waar je werk nu vandaan komt en wat de site daaraan moet veranderen. Daarna krijg je een voorstel met een vaste prijs, een planning en een lijst van wat er wel en niet bij hoort.",
      "Na je akkoord zie je eerst een voorbeeld van de homepage, met jouw naam, kleuren en teksten. Pas als dat klopt bouwen we de rest. Elke week laten we zien hoe ver we zijn. In de laatste week zetten we de site live, richten we je Google Bedrijfsprofiel in en lopen we alles samen na op telefoon en laptop.",
    ],
  },
  {
    titel: "Webdesign in Baarn dat ook gevonden wordt",
    alineas: [
      "Een mooie site waar niemand op komt, levert niets op. Daarom bouwen we elke site zo dat Google hem begrijpt: een eigen pagina per dienst, de plaatsen waar je werkt in de tekst, snelle laadtijd en een belknop die op elke telefoon bovenaan staat. Wie in Baarn zoekt op jouw vak, moet je naam, je reviews en je nummer in één oogopslag zien.",
      "Omdat we zelf in Baarn zitten, kennen we de zoekvragen uit het dorp en de plaatsen eromheen. Dat scheelt uitleg en het helpt bij de keuze welke pagina's je echt nodig hebt en welke niet.",
    ],
  },
  {
    titel: "Na de oplevering blijf je niet alleen",
    alineas: [
      "Na de livegang regelen we hosting, updates en back-ups, zodat de site veilig en snel blijft. Een tekst of foto aanpassen doe je zelf, of je stuurt een bericht en wij doen het. Wil je later een webshop, een klantportaal of een koppeling met je administratie, dan bouwen we dat erbij zonder dat de site opnieuw moet.",
    ],
  },
];

const BAARN_FAQ = (BAARN?.faq ?? []).filter((f) => /webshop|persoonlijk|SEO|alleen voor/i.test(f.q));

const WEBSITE_CASES = ["probandenservice", "ad-loodgietersbedrijf", "mkh-bouw"];
const SOFTWARE_CASES = ["facturatie-app", "voorraad-app", "financieel-dashboard", "itflow"];

const DIENSTEN_KORT = [
  {
    href: "/diensten/maatwerk-software",
    t: "Software op maat",
    d: "Urenregistratie, werkbonnen, voorraad, dashboards of een klantportaal. Eerst een prototype, dan een vaste prijs per fase.",
    icon: <><path d="M8 7l-5 5 5 5" /><path d="M16 7l5 5-5 5" /></>,
  },
  {
    href: "/software-laten-maken/koppeling",
    t: "Koppelingen",
    d: "Je ERP, boekhouding en planning aan elkaar, zodat niemand meer gegevens overtypt.",
    icon: <><path d="M9 15l6-6" /><path d="M11 6l1-1a4 4 0 0 1 6 6l-1 1" /><path d="M13 18l-1 1a4 4 0 0 1-6-6l1-1" /></>,
  },
  {
    href: "/diensten/websites",
    t: "Websites",
    d: "Snel, mobiel-first en gebouwd rond één doel: dat een klant belt of een offerte aanvraagt.",
    icon: <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18" /><path d="M8 21h8" /></>,
  },
  {
    href: "/diensten/onderhoud",
    t: "Hosting & onderhoud",
    d: "Servers, back-ups, updates en kleine aanpassingen. Eén vast aanspreekpunt, reactie binnen één werkdag.",
    icon: <><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" /><path d="M9 12l2 2 4-4" /></>,
  },
];

const STAPPEN = [
  { n: "01 · 30 minuten", t: "Kennismaking", d: "Vrijblijvend. Waar gaat nu tijd verloren en wat moet de software daaraan veranderen?" },
  { n: "02 · 1–2 weken", t: "Klikbaar prototype", d: "Alle schermen om te proberen met voorbeelddata, plus een vaste prijs per fase op papier." },
  { n: "03 · 4–8 weken", t: "Eerste fase live", d: "Eén module met login en database. Elke week een demo, zodat je bijstuurt." },
  { n: "04 · doorlopend", t: "Onderhoud & uitbreiden", d: "Hosting, back-ups en updates. Uitbreidingen schatten we altijd vooraf." },
];

function Check({ color = "var(--ok)" }: { color?: string }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

function detail(slug: string) {
  return CASE_DETAILS.find((d) => d.slug === slug);
}

export default function HomePage() {
  const websites = WEBSITE_CASES.map((s) => CASES.find((c) => c.slug === s)!).filter(Boolean);
  const software = SOFTWARE_CASES.map((s) => CASES.find((c) => c.slug === s)!).filter(Boolean);

  return (
    <>
      <SiteNav />

      {/* Hero */}
      <section className="v4-hero">
        <div className="wrap v4-hero-grid">
          <div className="v4-hero-copy">
            <span className="v4-pill">
              <span className="dot" /> Software op maat voor het MKB · Midden-Nederland
            </span>
            <h1>
              <small style={{ display: 'block', fontSize: '0.36em', lineHeight: 1.2, letterSpacing: '0', color: 'var(--p1)', marginBottom: '0.5em' }}>Software laten maken op maat</small>
              Software die het overtypen <span>overbodig</span> maakt.
            </h1>
            <p className="v4-hero-sub">
              AK Web Solutions bouwt software op maat voor het MKB: uren,
              werkbonnen, voorraad en cijfers in één systeem, gekoppeld aan de
              administratie die je al hebt.
            </p>
            <HeroCta secundair={{ href: '/cases', label: 'Bekijk ons werk →' }} />
            <div className="v4-checks">
              <span><Check />Eerst een klikbaar prototype</span>
              <span><Check />Vaste prijs per fase</span>
              <span><Check />Koppelt met je administratie</span>
            </div>
          </div>

          <div className="v4-hero-visual" aria-label="Software die we bouwden">
            <div className="v4-browser v4-b1">
              <div className="v4-browser-bar"><i /><i /><i /><span>Voorraadbeheer</span></div>
              <Image src="/voorraad-app/dashboard.jpg" alt="Scherm van een voorraadapp op maat" width={1440} height={900} sizes="(max-width: 900px) 70vw, 420px" />
            </div>
            <div className="v4-browser v4-b2">
              <div className="v4-browser-bar"><i /><i /><i /><span>Financieel dashboard</span></div>
              <Image src="/financieel-dashboard/dashboard.jpg" alt="Scherm van een financieel dashboard op een ERP" width={1440} height={900} sizes="(max-width: 900px) 70vw, 420px" />
            </div>
            <div className="v4-browser v4-b3">
              <div className="v4-browser-bar"><i /><i /><i /><span>Tickets, voorraad en assets</span></div>
              <Image src="/itflow/itflow-1.png" alt="Scherm van een ticketsysteem op maat" width={1440} height={900} sizes="(max-width: 900px) 70vw, 420px" priority />
            </div>
            <div className="v4-stat-float">
              <span className="k">ITflow · IT-dienstverlener</span>
              <span className="v">
                1 systeem
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
              </span>
              <span className="d">verving het bestaande ticketpakket</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bewijs */}
      <section className="v4-proof" aria-label="Resultaten">
        <div className="wrap v4-proof-grid">
          <div className="v4-proof-item">
            <span className="k">4 lagen</span>
            <span className="t">van omzet tot factuurregel</span>
            <span className="s">Financieel dashboard · live uit het ERP</span>
          </div>
          <div className="v4-proof-item">
            <span className="k">Live</span>
            <span className="t">uren direct in het ERP</span>
            <span className="s">Clockd · vervangt de Excel-export</span>
          </div>
          <div className="v4-proof-item">
            <span className="k">1</span>
            <span className="t">systeem voor tickets, voorraad en assets</span>
            <span className="s">ITflow · verving Zoho Desk</span>
          </div>
          <div className="v4-proof-item">
            <span className="k">{CASES.length}</span>
            <span className="t">systemen, apps en sites gebouwd</span>
            <span className="s">Van installatiebedrijf tot IT-dienstverlener</span>
          </div>
        </div>
      </section>

      {/* Klanten */}
      <section className="v4-clients" aria-label="Klanten">
        <div className="wrap v4-clients-row">
          <span className="lbl">Gebouwd voor onder andere</span>
          <div className="names">
            <span>AD Loodgieters</span>
            <span>MKH Bouw</span>
            <span>Zando Transport</span>
            <span>R.I.N. B.V.</span>
            <span>MBA-installaties</span>
            <span>ITFIN</span>
          </div>
        </div>
      </section>

      {/* Software */}
      <section className="v4-sec">
        <div className="wrap">
          <div className="v4-sec-head">
            <div className="l">
              <span className="v4-kicker">Maatwerk software</span>
              <h2 className="v4-h2">Gebouwd op hoe een bedrijf echt werkt.</h2>
              <p className="v4-lead">
                Geen pakket waar je je werkwijze op moet aanpassen. Wel uren,
                voorraad, tickets en cijfers in één systeem, gekoppeld aan wat er
                al is.
              </p>
            </div>
            <Link href="/diensten/maatwerk-software" className="v4-more">Meer over maatwerk →</Link>
          </div>
          <div className="v4-sw">
            {software.map((c) => {
              const d = detail(c.slug);
              return (
                <Link href={`/cases/${c.slug}`} className="v4-sw-card" key={c.slug}>
                  {d?.images?.cover && (
                    <Image src={d.images.cover} alt={`Scherm van ${c.naam}`} width={1440} height={900} sizes="(max-width: 900px) 100vw, 300px" />
                  )}
                  <div className="v4-sw-body">
                    <span className="t">{c.naam}</span>
                    <span className="d">{c.excerpt}</span>
                    {d?.demoNote && <span className="demo">Voorbeelddata</span>}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Wat we bouwen */}
      <section className="v4-sec alt">
        <div className="wrap">
          <div className="v4-sec-head">
            <div className="l">
              <span className="v4-kicker">Wat we bouwen</span>
              <h2 className="v4-h2">Van één koppeling tot een compleet systeem.</h2>
              <p className="v4-lead">
                Je begint klein, met het onderdeel waar nu de meeste tijd in
                gaat zitten. Daarna bouw je uit als het werkt.
              </p>
            </div>
            <Link href="/diensten/maatwerk-software" className="v4-more">Zo werkt maatwerk →</Link>
          </div>
          <div className="v4-cards4">
            {SOFTWARE_SOORTEN.map((x) => (
              <Link href={`/software-laten-maken/${x.slug}`} className="v4-card" key={x.slug}>
                <span className="t">{x.naam}</span>
                <span className="d">{x.subtitel}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Websites */}
      <section className="v4-sec">
        <div className="wrap">
          <div className="v4-sec-head">
            <div className="l">
              <span className="v4-kicker">Ook: websites</span>
              <h2 className="v4-h2">Een site die bij je software past.</h2>
            </div>
            <Link href="/cases" className="v4-more">Alle cases →</Link>
          </div>
          <div className="v4-work">
            {websites.map((c) => {
              const d = detail(c.slug);
              return (
                <Link href={`/cases/${c.slug}`} className="v4-work-card" key={c.slug}>
                  <div className="v4-work-img">
                    {d?.images?.cover && (
                      <Image src={d.images.cover} alt={`Website van ${c.naam}`} width={1440} height={1080} sizes="(max-width: 900px) 100vw, 400px" />
                    )}
                  </div>
                  <span className="v4-work-meta">{d?.sector ?? c.branche} · {c.locatie} · {c.meta}</span>
                  <span className="v4-work-title">{c.naam}</span>
                  <span className="v4-work-res">{c.excerpt}</span>
                  <span className="v4-work-link">Bekijk case →</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Weekrapport */}
      <section className="v4-sec">
        <div className="wrap v4-portal">
          <div className="v4-portal-copy">
            <span className="v4-kicker">Klantportaal · binnenkort</span>
            <h2 className="v4-h2">Elke week zwart-op-wit wat je website opleverde.</h2>
            <p className="v4-lead">
              Geen grafieken vol bouncepercentages. Gewoon hoeveel mensen belden,
              appten of een offerte vroegen, en wat je kunt doen om er volgende
              week meer te krijgen.
            </p>
            <ul className="v4-list">
              <li><Check color="var(--p1)" />Telefoontjes, WhatsApp-klikken en offerteaanvragen</li>
              <li><Check color="var(--p1)" />Op welke zoektermen je gevonden wordt, en op welke plek</li>
              <li><Check color="var(--p1)" />Snelheid, uptime en SSL in één oogopslag</li>
              <li><Check color="var(--p1)" />Elke week één concrete tip voor meer aanvragen</li>
            </ul>
          </div>
          <div className="v4-report" aria-label="Voorbeeld van een weekrapport">
            <div className="v4-report-head">
              <div>
                <div className="s">Weekrapport · week 47</div>
                <div className="t">Loodgietersbedrijf Voorbeeld</div>
              </div>
              <span className="v4-tag-demo">Voorbeeld · fictieve cijfers</span>
            </div>
            <div className="v4-kpis">
              <div className="v4-kpi"><span className="l">Telefoontjes</span><span className="n">14</span><span className="d">↑ 3 t.o.v. vorige week</span></div>
              <div className="v4-kpi"><span className="l">Offertes</span><span className="n">5</span><span className="d">↑ 2 t.o.v. vorige week</span></div>
              <div className="v4-kpi"><span className="l">Uit Google</span><span className="n">412</span><span className="d">↑ 18% bezoekers</span></div>
            </div>
            <div className="v4-rank">
              <span className="h">Positie in Google</span>
              <div><span>loodgieter maarssen</span><b>#3</b></div>
              <div><span>lekkage utrecht</span><b>#7</b></div>
              <div><span>wc verstopt maarssen</span><b>#5</b></div>
            </div>
            <div className="v4-status">
              <span><i />Site online 100%</span>
              <span><i />SSL geldig</span>
              <span><i />Snelheid 96/100</span>
            </div>
            <div className="v4-tip">
              <b>Tip van de week:</b> &ldquo;cv-ketel vervangen&rdquo; wordt veel gezocht in je regio en je staat op plek 14. Met een eigen pagina kun je hier naar pagina 1.
            </div>
          </div>
        </div>
      </section>

      {/* Diensten */}
      <section className="v4-sec alt">
        <div className="wrap">
          <div className="v4-sec-head">
            <div className="l">
              <span className="v4-kicker">Diensten</span>
              <h2 className="v4-h2">Bouwen, koppelen en onderhouden onder één dak.</h2>
            </div>
            <Link href="/diensten" className="v4-more">Alle diensten →</Link>
          </div>
          <div className="v4-cards4">
            {DIENSTEN_KORT.map((d) => (
              <Link href={d.href} className="v4-card" key={d.href}>
                <span className="v4-ico">
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{d.icon}</svg>
                </span>
                <span className="t">{d.t}</span>
                <span className="d">{d.d}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Voor wie */}
      <section className="v4-sec">
        <div className="wrap">
          <div className="v4-sec-head">
            <div className="l">
              <span className="v4-kicker">Voor wie</span>
              <h2 className="v4-h2">Software per vak.</h2>
              <p className="v4-lead">
                Een installatiebedrijf loopt vast op werkbonnen en uren, een
                transportbedrijf op planning, een administratiekantoor op
                aanleveren. Per vak staat hier wat we daarvoor bouwen.
              </p>
            </div>
          </div>
          <div className="v4-branches">
            {Object.entries(SOFTWARE_VAKKEN).map(([slug, v]) => (
              <Link href={`/software-voor/${slug}`} key={slug}>{v.meervoud.charAt(0).toUpperCase() + v.meervoud.slice(1)}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* Offerte */}
      <section className="v4-sec alt">
        <div className="wrap">
          <div className="v4-sec-head">
            <div className="l">
              <span className="v4-kicker">Offerte</span>
              <h2 className="v4-h2">Duidelijke afspraken. Geen uurtje-factuurtje.</h2>
              <p className="v4-lead">
                Elk bedrijf is anders. Na een gratis kennismaking van 30 minuten
                en een korte analyse krijg je een vaste prijs per fase op papier.
                Dat is wat je betaalt, zonder verrassingen achteraf.
              </p>
            </div>
          </div>
          <Link href="/contact" className="btn btn-primary">
            Vraag een vrijblijvende offerte <span className="arrow">→</span>
          </Link>
        </div>
      </section>

      {/* Werkwijze */}
      <section className="v4-sec">
        <div className="wrap">
          <div className="v4-sec-head">
            <div className="l">
              <span className="v4-kicker">Werkwijze</span>
              <h2 className="v4-h2">Van eerste gesprek tot software die draait.</h2>
            </div>
            <Link href="/werkwijze" className="v4-more">Hoe we werken →</Link>
          </div>
          <div className="v4-steps">
            {STAPPEN.map((s) => (
              <div className="v4-step" key={s.t}>
                <span className="n">{s.n}</span>
                <span className="t">{s.t}</span>
                <span className="d">{s.d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Over */}
      <section className="v4-sec alt">
        <div className="wrap v4-about">
          <div className="v4-about-photo" aria-hidden="true">
            <span className="mono">AE</span>
          </div>
          <div className="v4-about-copy">
            <span className="v4-kicker">Over</span>
            <h2 className="v4-h2">Je praat met degene die je software bouwt.</h2>
            <p className="v4-lead">
              AK Web Solutions is een softwarebouwer uit {BRAND.location}. We
              kijken eerst hoe het werk bij jou loopt en bouwen daarna. Geen
              accountmanager ertussen, niets uitbesteed: je spreekt direct met
              wie de software bouwt.
            </p>
            <div className="v4-contacts">
              <a href={`tel:${BRAND.phoneRaw}`}>{BRAND.phone.replace(/ — /g, " ")}</a>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              <a href={BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <Link href="/over">Over ons →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Baarn: sinds 30-11-2026 is de homepage dé pagina voor "website laten maken baarn" (/website-laten-maken/baarn → /). */}
      {BAARN && (
        <section className="v4-sec">
          <div className="wrap">
            <div className="v4-sec-head">
              <div className="l">
                <span className="v4-kicker">Baarn</span>
                <h2 className="v4-h2">Website of webshop laten maken in Baarn.</h2>
              </div>
            </div>
            <p className="v4-lead">{BAARN.lead}</p>
            {BAARN.lokaal.map((t) => (
              <p className="v4-lead" key={t.slice(0, 30)}>{t}</p>
            ))}
            {BAARN_BLOKKEN.map((b) => (
              <div key={b.titel} style={{ marginTop: 28 }}>
                <h3 style={{ fontFamily: 'var(--cond)', fontWeight: 800, fontSize: 'clamp(22px, 2.6vw, 28px)', lineHeight: 1.2, margin: '0 0 10px' }}>{b.titel}</h3>
                {b.alineas.map((a) => (
                  <p className="v4-lead" key={a.slice(0, 30)}>{a}</p>
                ))}
              </div>
            ))}
            <p className="v4-lead">
              Ook in de buurt:{" "}
              <Link href="/website-laten-maken/eemnes">website laten maken in Eemnes</Link>,{" "}
              <Link href="/website-laten-maken/soest">Soest</Link>,{" "}
              <Link href="/website-laten-maken/hilversum">Hilversum</Link> en{" "}
              <Link href="/website-laten-maken/amersfoort">Amersfoort</Link>. Of bekijk{" "}
              <Link href="/webshop-laten-maken">webshop laten maken in Baarn</Link>,{" "}
              <Link href="/lokale-seo/baarn">SEO in Baarn</Link> en{" "}
              <Link href="/maatwerk-software/baarn">software laten maken in Baarn</Link>.
            </p>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="v4-sec alt">
        <div className="wrap">
          <div className="v4-sec-head">
            <div className="l">
              <span className="v4-kicker">Veelgestelde vragen</span>
              <h2 className="v4-h2">Misschien staat je vraag er al tussen.</h2>
            </div>
          </div>
          <div className="v4-faq">
            {[...HOME_FAQ, ...BAARN_FAQ].map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema([...HOME_FAQ, ...BAARN_FAQ])) }}
        />
      </section>

      <Cta title="Benieuwd wat software op maat jou oplevert?" subtitle="30 minuten, vrijblijvend" variant="form" />

      <SiteFooter />
    </>
  );
}
