import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteNav } from '@/components/SiteNav';
import { SiteFooter } from '@/components/SiteFooter';
import { Cta } from '@/components/Cta';
import { PageHead } from '@/components/PageHead';
import { buildMetadata, breadcrumbSchema, serviceSchema, faqSchema } from '@/lib/seo';

const FAQ_WEBSHOP = [
  { q: 'Wat kost een webshop laten maken?', a: 'Dat hangt af van het aantal producten, de betaal- en verzendopties en de koppelingen die je nodig hebt. We noemen daarom geen bedrag uit de lucht. Na een gratis kennismaking van 30 minuten krijg je binnen drie werkdagen een vaste prijs op papier. Wat we afspreken is wat je betaalt.' },
  { q: 'Hoe lang duurt het voordat mijn webshop live is?', a: 'Een webshop met een overzichtelijk assortiment staat meestal binnen vier tot zes weken live. Komen er koppelingen met voorraad, boekhouding of een leverancier bij, dan plannen we dat als aparte fase. Je ziet elke week wat er gebouwd is en kunt bijsturen.' },
  { q: 'Kan ik producten en prijzen zelf aanpassen?', a: 'Ja. Je krijgt een beheeromgeving waarin je zelf producten, prijzen, foto’s, voorraad en acties bijhoudt, zonder code. We lopen het na de oplevering samen door, zodat je er de eerste dag al mee kunt werken.' },
  { q: 'Welke betaalmethoden kan ik aanbieden?', a: 'iDEAL is in Nederland de basis. Daarnaast kunnen creditcard, Bancontact, achteraf betalen en betalen op rekening voor zakelijke klanten. De betalingen lopen via een erkende betaalprovider; het geld komt rechtstreeks op jouw rekening.' },
  { q: 'Moet het maatwerk zijn, of kan het ook met Shopify of WooCommerce?', a: 'Allebei kan goed zijn. Verkoop je standaardproducten zonder bijzondere wensen, dan is een bestaand platform vaak de verstandigste keuze en zeggen we dat ook. Maatwerk loont als je shop iets moet kunnen wat een standaardpakket niet doet, zoals zoeken op kenteken, prijzen per klant of een koppeling met je eigen voorraad.' },
  { q: 'Ik heb al een webshop. Kunnen jullie die overnemen of verbeteren?', a: 'Ja. We kijken eerst waar het nu misgaat: laadtijd, vindbaarheid, afgebroken bestellingen of een beheer dat te veel tijd kost. Soms is bijsturen genoeg, soms is opnieuw bouwen goedkoper dan blijven repareren. Je krijgt daar een eerlijk advies over.' },
  { q: 'Zorgen jullie ook dat de webshop gevonden wordt in Google?', a: 'De basis zit er standaard in: snelle pagina’s, nette titels, productgegevens die Google kan lezen en een eigen pagina per categorie. Wil je daarnaast adverteren of actief aan je vindbaarheid werken, dan kan dat als aparte dienst.' },
  { q: 'Komen jullie langs voor een webshop in Baarn?', a: 'Ja. We zitten zelf in Baarn, dus het eerste gesprek voeren we gewoon bij jou in de winkel of op kantoor. Zo zien we hoe je nu verkoopt en welke producten het eerst online moeten. Daarna krijg je binnen drie werkdagen een vaste prijs op papier.' },
  { q: 'Kan mijn winkel in Baarn online verkopen met afhalen in de zaak?', a: 'Ja. De klant bestelt en betaalt online en kiest bij het afrekenen voor afhalen. Jij krijgt een melding, zet de bestelling klaar en de klant krijgt een mail als hij kan komen. Bezorgen in Baarn en de dorpen eromheen kan ook, met een eigen tarief of een vaste bezorgdag.' },
  { q: 'Voor welke regio werken jullie?', a: 'We zitten in Baarn en komen langs bij ondernemers in onder meer Eemnes, Soest, Hilversum, Bussum, Naarden, Huizen, Blaricum, Laren en Amersfoort. Voor de rest van Nederland werken we op afstand, met een videogesprek en een wekelijkse demo.' },
];

export const metadata: Metadata = buildMetadata({
  title: 'Webshop laten maken in Baarn | iDEAL en eigen beheer | AKWS',
  description:
    'Webshop laten maken in Baarn? Wij zitten zelf in Baarn en bouwen webshops met iDEAL, voorraad en verzending, die je zelf bijhoudt. Gratis kennismaking.',
  path: '/webshop-laten-maken',
});

const kaart = { background: '#fff', borderRadius: 16, padding: '28px 30px', border: '1px solid var(--rule)' } as const;
const h3 = { fontFamily: 'var(--cond)', fontWeight: 800, fontSize: 20, margin: '0 0 10px' } as const;
const tekst = { fontSize: 18, lineHeight: 1.65, color: 'var(--ink-soft)', margin: 0 } as const;
const klein = { fontSize: 15, lineHeight: 1.6, color: 'var(--ink-soft)', margin: 0 } as const;

const ONDERDELEN = [
  { t: 'Producten en categorieën', d: 'Een indeling die je klant snapt, met filters op wat ertoe doet: maat, kleur, merk of toepassing. Varianten van hetzelfde product staan op één pagina.' },
  { t: 'Afrekenen zonder omwegen', d: 'Winkelwagen en afrekenen in zo min mogelijk stappen, ook als gast. Betalen met iDEAL en de methoden die jouw klanten gebruiken.' },
  { t: 'Voorraad die klopt', d: 'De voorraad loopt mee met elke bestelling. Is iets bijna op, dan krijg je een seintje. Wat op is, kan niet meer besteld worden.' },
  { t: 'Verzenden en afhalen', d: 'Verzendkosten per gewicht of bedrag, gratis verzending vanaf een drempel, afhalen in de winkel of bezorgen in de eigen regio.' },
  { t: 'Mails en facturen', d: 'Bevestiging, factuur en verzendbericht gaan vanzelf de deur uit, in je eigen huisstijl. Retouren hebben een vaste, duidelijke route.' },
  { t: 'Beheer dat je zelf doet', d: 'Producten toevoegen, prijzen wijzigen, een actie aanzetten of een bestelling opzoeken: je doet het zelf, zonder ons te bellen.' },
];

const STAPPEN = [
  { t: 'Kennismaking', d: 'Dertig minuten over wat je verkoopt, aan wie en hoe het nu loopt. Daarna weet je of een standaardplatform volstaat of dat maatwerk loont.' },
  { t: 'Vaste prijs op papier', d: 'Binnen drie werkdagen een offerte met wat erin zit, wat niet en wanneer het live staat.' },
  { t: 'Ontwerp en bouw', d: 'Eerst de belangrijkste pagina’s als ontwerp, daarna de bouw. Elke week een demo, zodat je op tijd kunt bijsturen.' },
  { t: 'Vullen en testen', d: 'Producten erin, testbestellingen met echte betalingen, mails nalopen en controleren op telefoon en computer.' },
  { t: 'Live en verder', d: 'Livegang, aanmelden bij Google en uitleg over het beheer. Hosting, back-ups en updates regelen wij als je dat wilt.' },
];

const REGIO = [
  { href: '/', naam: 'Baarn' },
  { href: '/website-laten-maken/eemnes', naam: 'Eemnes' },
  { href: '/website-laten-maken/soest', naam: 'Soest' },
  { href: '/website-laten-maken/hilversum', naam: 'Hilversum' },
  { href: '/website-laten-maken/bussum', naam: 'Bussum en Naarden' },
  { href: '/website-laten-maken/huizen', naam: 'Huizen' },
  { href: '/website-laten-maken/blaricum', naam: 'Blaricum' },
  { href: '/website-laten-maken/laren', naam: 'Laren' },
  { href: '/website-laten-maken/amersfoort', naam: 'Amersfoort' },
  { href: '/website-laten-maken/nijkerk', naam: 'Nijkerk' },
];

export default function WebshopPage() {
  return (
    <>
      <SiteNav active="/diensten" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
          { name: 'Home', href: '/' },
          { name: 'Diensten', href: '/diensten' },
          { name: 'Webshop laten maken', href: '/webshop-laten-maken' },
        ])) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema('Webshop laten maken')) }}
      />

      <PageHead
        crumbs={[{ href: '/', label: 'Home' }, { href: '/diensten', label: 'Diensten' }, { label: 'Webshop laten maken' }]}
        chip="iDEAL · Voorraad · Verzending · Eigen beheer"
        title="Webshop laten maken in Baarn."
        subtitle="En omgeving. Die verkoopt, ook als de winkel dicht is."
      />

      <section className="section over">
        <div className="wrap">
          <div style={{ display: 'grid', gap: 20, maxWidth: 820 }}>
            <p style={{ ...tekst, fontSize: 19 }}>
              Een webshop laten maken is meer dan producten op een pagina zetten. Een klant moet in een
              paar tikken vinden wat hij zoekt, zien wat het kost en wanneer het er is, en zonder gedoe
              kunnen betalen. Lukt dat niet, dan is hij weg en bestelt hij bij een ander.
            </p>
            <p style={tekst}>
              Wij zijn een webbureau uit Baarn en bouwen webshops voor winkels, groothandels en
              dienstverleners in het MKB. Van een kleine shop met twintig producten tot een shop die
              gekoppeld is aan je voorraad en je boekhouding. Je krijgt vooraf een vaste prijs en je
              praat rechtstreeks met wie de shop bouwt en onderhoudt.
            </p>
          </div>
        </div>
      </section>

      <section className="section diensten">
        <div className="wrap">
          <span className="eyebrow">
            <span className="num">01</span>
            <span className="rule" /> Wat erin zit
          </span>
          <div className="section-head" style={{ marginTop: 24, marginBottom: 32 }}>
            <h2>
              Alles wat een webshop nodig heeft.<em>en niets wat je niet gebruikt.</em>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {ONDERDELEN.map((o) => (
              <div key={o.t} style={kaart}>
                <h3 style={h3}>{o.t}</h3>
                <p style={klein}>{o.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section over">
        <div className="wrap">
          <span className="eyebrow">
            <span className="num">02</span>
            <span className="rule" /> Standaard of maatwerk
          </span>
          <div className="section-head" style={{ marginTop: 24, marginBottom: 32 }}>
            <h2>
              Niet elke webshop hoeft maatwerk te zijn.<em>soms wel.</em>
            </h2>
          </div>
          <div style={{ display: 'grid', gap: 20, maxWidth: 820 }}>
            <p style={tekst}>
              Verkoop je producten die in een gewone catalogus passen, dan is een bestaand platform
              zoals Shopify of WooCommerce vaak de verstandigste keuze. Het is snel ingericht en
              iemand anders onderhoudt de techniek. Als dat bij je past, zeggen we dat eerlijk, ook
              als het betekent dat je ons daar niet voor nodig hebt.
            </p>
            <p style={tekst}>
              Maatwerk wordt interessant als je shop iets moet kunnen wat een standaardpakket niet
              doet. Denk aan zoeken op kenteken of afmeting, prijzen die per klant verschillen,
              bestellen op rekening voor vaste afnemers, een afspraak inplannen bij de bestelling of
              een voorraad die rechtstreeks uit je eigen administratie komt. Dan bouwen we de shop
              op maat, met dezelfde techniek als onze <Link href="/diensten/maatwerk-software">software op maat</Link>.
            </p>
          </div>

          <Link href="/cases/banden-webshop" style={{ ...kaart, display: 'block', marginTop: 40, maxWidth: 820, textDecoration: 'none', color: 'inherit' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--p1)', fontWeight: 600 }}>
              Voorbeeld · demo-webshop
            </div>
            <h3 style={{ fontFamily: 'var(--cond)', fontWeight: 800, fontSize: 24, margin: '8px 0 10px', color: 'var(--ink)' }}>
              Bandenwebshop met zoeken op kenteken
            </h3>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--mute)', margin: 0 }}>
              Voor een bandenservice bouwden we een demo-webshop waarin een klant zijn band vindt op
              kenteken of maat, een montage-afspraak aanvraagt en de werkplaats de voorraad bijhoudt.
              Het is een demo met voorbeeldprijzen, gebouwd om te laten zien hoe het werkt voordat er
              geïnvesteerd wordt.
            </p>
            <div style={{ marginTop: 14, fontWeight: 600, color: 'var(--p1)' }}>Bekijk het voorbeeld →</div>
          </Link>
        </div>
      </section>

      <section className="section diensten">
        <div className="wrap">
          <span className="eyebrow">
            <span className="num">03</span>
            <span className="rule" /> Zo gaat het
          </span>
          <div className="section-head" style={{ marginTop: 24, marginBottom: 32 }}>
            <h2>
              Van eerste gesprek tot eerste bestelling.<em>in vijf stappen.</em>
            </h2>
          </div>
          <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 14, maxWidth: 820 }}>
            {STAPPEN.map((s, i) => (
              <li key={s.t} style={{ ...kaart, display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 14, color: 'var(--p1)', fontWeight: 700, flexShrink: 0, paddingTop: 3 }}>0{i + 1}</span>
                <div>
                  <h3 style={h3}>{s.t}</h3>
                  <p style={klein}>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section over">
        <div className="wrap">
          <span className="eyebrow">
            <span className="num">04</span>
            <span className="rule" /> Waar het vaak misgaat
          </span>
          <div className="section-head" style={{ marginTop: 24, marginBottom: 32 }}>
            <h2>
              Waar je op moet letten.<em>voordat je begint.</em>
            </h2>
          </div>
          <div style={{ display: 'grid', gap: 20, maxWidth: 820 }}>
            <p style={tekst}>
              <strong style={{ color: 'var(--ink)' }}>Snelheid op de telefoon.</strong> De meeste bestellingen
              beginnen op een telefoon, vaak met matig bereik. Een shop die drie seconden nodig heeft om
              een productpagina te tonen, verliest klanten voordat ze iets gezien hebben. Wij bouwen
              zo dat pagina’s vrijwel direct laden.
            </p>
            <p style={tekst}>
              <strong style={{ color: 'var(--ink)' }}>Vindbaarheid per categorie.</strong> Mensen zoeken zelden op
              je winkelnaam. Ze zoeken op wat ze nodig hebben. Elke categorie en elk belangrijk product
              krijgt daarom een eigen pagina met een duidelijke titel, eigen tekst en gegevens die
              Google kan lezen, zoals prijs en voorraad.
            </p>
            <p style={tekst}>
              <strong style={{ color: 'var(--ink)' }}>Kosten die pas bij het afrekenen verschijnen.</strong> Verzendkosten
              die een klant pas in de laatste stap ziet, zijn een van de bekendste redenen om af te
              haken. Wij tonen ze vroeg, bij het product of in de winkelwagen.
            </p>
            <p style={tekst}>
              <strong style={{ color: 'var(--ink)' }}>De regels voor verkopen op afstand.</strong> Een webshop heeft
              algemene voorwaarden, een retourregeling, een privacyverklaring en duidelijke
              bedrijfsgegevens nodig. Wij zorgen dat ze een vaste plek hebben en dat het afrekenen
              eraan voldoet. De teksten zelf laat je nakijken door je jurist of brancheorganisatie.
            </p>
            <p style={tekst}>
              <strong style={{ color: 'var(--ink)' }}>Wat er na de livegang gebeurt.</strong> Een webshop is nooit af.
              Er komen producten bij, een betaalmethode verandert, er is een actie. Spreek vooraf af wie
              de updates en back-ups doet. Bij ons kan dat met{' '}
              <Link href="/diensten/onderhoud">hosting en onderhoud</Link>, maandelijks opzegbaar.
            </p>
          </div>
        </div>
      </section>

      <section className="section diensten">
        <div className="wrap">
          <span className="eyebrow">
            <span className="num">05</span>
            <span className="rule" /> Werkgebied
          </span>
          <div className="section-head" style={{ marginTop: 24, marginBottom: 32 }}>
            <h2>
              Webshop laten maken in Baarn en omgeving.<em>of op afstand.</em>
            </h2>
          </div>
          <p style={{ ...tekst, maxWidth: 820 }}>
            We zitten in Baarn en komen graag langs bij winkels en bedrijven in het Gooi, het Eemland
            en de regio Utrecht. Een winkel in de Laanstraat, een groothandel op een bedrijventerrein
            in Eemnes of een speciaalzaak in Naarden-Vesting: we kijken eerst hoe je nu verkoopt en
            bouwen de webshop daaromheen. Zit je verder weg, dan werkt het net zo goed op afstand.
          </p>
          <p style={{ ...tekst, maxWidth: 820, marginTop: 18 }}>
            In Baarn zelf zien we vooral twee soorten vragen. Winkeliers in het centrum die naast de
            winkel ook online willen verkopen, met afhalen in de zaak en bezorgen in het dorp. En
            bedrijven op bedrijventerrein Noordschil die aan andere bedrijven leveren en hun vaste
            klanten zelf willen laten bestellen, met eigen prijzen per klant. Het eerste gesprek
            voeren we gewoon bij jou in de winkel of op kantoor. Meer over{' '}
            <Link href="/" style={{ color: 'var(--p1)' }}>een website laten maken in Baarn</Link>{' '}
            lees je op onze homepage.
          </p>
          <p style={{ ...tekst, maxWidth: 820, marginTop: 18 }}>
            Wat er per plaats speelt, lees je op de pagina’s over{' '}
            <Link href="/website-laten-maken/eemnes" style={{ color: 'var(--p1)' }}>webshop laten maken in Eemnes</Link>,{' '}
            <Link href="/website-laten-maken/huizen" style={{ color: 'var(--p1)' }}>webshop laten maken in Huizen</Link> en{' '}
            <Link href="/website-laten-maken/nijkerk" style={{ color: 'var(--p1)' }}>webshop laten maken in Nijkerk</Link>.
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 28 }}>
            {REGIO.map((r) => (
              <Link key={r.naam} href={r.href} className="chip" style={{ textDecoration: 'none' }}>
                {r.naam}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section over" style={{ paddingTop: 60, paddingBottom: 80 }}>
        <div className="wrap">
          <span className="eyebrow">
            <span className="num">→</span>
            <span className="rule" /> Veelgestelde vragen over een webshop laten maken
          </span>
          <div style={{ marginTop: 40, display: 'grid', gap: 14, maxWidth: 920 }}>
            {FAQ_WEBSHOP.map((f) => (
              <details key={f.q} style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--rule)', overflow: 'hidden' }}>
                <summary style={{ padding: '24px 28px', cursor: 'pointer', fontFamily: 'var(--cond)', fontWeight: 700, fontSize: 19, letterSpacing: '.005em', display: 'flex', justifyContent: 'space-between', alignItems: 'center', listStyle: 'none' }}>
                  {f.q}
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 14, color: 'var(--p1)', flexShrink: 0, marginLeft: 16 }}>+</span>
                </summary>
                <div style={{ padding: '0 28px 24px', fontSize: 16, lineHeight: 1.6, color: 'var(--ink-soft)' }}>{f.a}</div>
              </details>
            ))}
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQ_WEBSHOP)) }}
        />
      </section>

      <Cta
        eyebrow="Een webshop laten maken?"
        title="Plan een gesprek."
        subtitle="30 minuten · vrijblijvend"
      />

      <SiteFooter />
    </>
  );
}
