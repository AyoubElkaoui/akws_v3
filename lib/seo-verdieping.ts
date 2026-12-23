// Verdieping voor de lokale-SEO-pagina's die het dichtst bij pagina 1 staan (/lokale-seo/<plaats>).
// Regel: geen prijzen, geen verzonnen klanten, posities of aantallen. Cases alleen zoals ze in lib/data.ts staan.
export type SeoVerdieping = { blokken: { titel: string; alineas: string[] }[]; faq: { q: string; a: string }[] };

export const SEO_VERDIEPING: Record<string, SeoVerdieping> = {
  baarn: {
    blokken: [
      {
        titel: 'Hoe zoeken in Baarn werkt',
        alineas: [
          'Typ je een beroep met Baarn erachter in, dan laat Google meestal eerst een kaart zien met drie bedrijven en daaronder de gewone resultaten. Dat zijn twee aparte lijsten. De kaart komt uit je Google Bedrijfsprofiel, de lijst eronder uit je website. In een dorp als Baarn kun je in allebei staan, en dat is de moeite waard: wie haast heeft belt vanaf de kaart, wie wil vergelijken klikt door naar een site.',
          'Niet iedereen typt de plaatsnaam erbij. Wie in het Eemdal op zijn telefoon "fietsenmaker" of "kapper" intikt, krijgt vanzelf bedrijven in de buurt te zien, omdat Google weet waar die persoon is. Daarom telt je vestigingsadres mee, en daarom is het lastig om vanuit Baarn op de kaart te verschijnen in een plaats waar je geen adres hebt. Voor Soest of Hilversum heb je dus vooral goede pagina’s op je site nodig.',
        ],
      },
      {
        titel: 'SEO in Baarn begint bij je bedrijfsprofiel',
        alineas: [
          'Een Google Bedrijfsprofiel is gratis en het meeste kun je zelf. Kies als hoofdcategorie wat je echt bent, dus "schildersbedrijf" en niet het bredere "aannemer". Vul je diensten in met een korte omschrijving, zet je openingstijden goed (ook rond feestdagen) en geef aan in welke plaatsen je werkt. Kom je bij klanten thuis en ontvang je niemand op je eigen adres, dan kun je het adres verbergen en alleen een werkgebied tonen.',
          'Foto’s doen meer dan je denkt. Geen stockbeelden, maar je bus voor de deur, je werkplaats en afgerond werk bij een klant in Baarn. Voeg er af en toe een paar toe, zodat het profiel laat zien dat je bedrijf leeft. Wij richten het profiel in, controleren of naam, adres en telefoonnummer overal op internet hetzelfde geschreven staan en leggen uit hoe je het daarna zelf bijhoudt.',
        ],
      },
      {
        titel: 'Reviews vragen zonder dat het gek voelt',
        alineas: [
          'In een dorp waar veel via via gaat, zijn reviews de online versie van mond-tot-mondreclame. De meeste tevreden klanten willen best iets schrijven, maar doen het alleen als je het vraagt en als het weinig moeite kost. Stuur daarom na de klus een berichtje met de directe reviewlink uit je profiel. Het beste moment is vlak na oplevering, als de klant nog blij is met het resultaat.',
          'Twee dingen raden we af. Geef geen korting of cadeau in ruil voor een review, want dat mag niet volgens de regels van Google. En vraag niet in één week je hele klantenbestand: een gestage stroom van af en toe een nieuwe beoordeling oogt geloofwaardiger dan twintig tegelijk. Reageer wel op elke review, ook op een kritische. Een rustig antwoord zegt een nieuwe klant vaak meer dan vijf sterren.',
        ],
      },
      {
        titel: 'Wat je zelf kunt doen en waar wij bij helpen',
        alineas: [
          'Zelf kun je veel: je profiel bijhouden, reviews vragen, foto’s van klussen maken en opschrijven welke vragen klanten je aan de telefoon stellen. Die vragen zijn goud waard, want het zijn dezelfde dingen die mensen in Google typen. Wij maken er pagina’s van: per dienst een eigen pagina met een heldere titel, tekst in jouw woorden en antwoorden op die vragen.',
          'Het technische deel is meestal ons werk. Denk aan een site die op mobiel snel laadt, structured data waarmee Google je bedrijfsgegevens en diensten kan uitlezen, een sitemap en een koppeling met Search Console. Omdat we zelf in Baarn zitten, lopen we dat gewoon samen aan tafel door. Je ziet dan per zoekopdracht hoe vaak je in beeld kwam en hoe vaak iemand doorklikte.',
        ],
      },
    ],
    faq: [
      {
        q: 'Wat doet een SEO-bureau in Baarn precies?',
        a: 'We zorgen dat Google begrijpt wat je doet en waar. Dat betekent: je bedrijfsprofiel compleet maken, per dienst een pagina met eigen tekst schrijven, de techniek van je site nalopen en meten welke zoekopdrachten bezoekers en telefoontjes opleveren. Geen trucs, wel werk dat stap voor stap optelt.',
      },
      {
        q: 'Ik werk ook in Eemnes en Lage Vuursche. Moet dat apart?',
        a: 'Als je daar echt klussen doet, loont een eigen pagina per plaats, met tekst die over die plek gaat. Voor de kaart in Google hangt veel af van je vestigingsadres. Zet die plaatsen daarom ook in het werkgebied van je bedrijfsprofiel, zodat site en profiel hetzelfde verhaal vertellen.',
      },
      {
        q: 'Heb ik als kleine zzp’er in Baarn wel iets aan SEO?',
        a: 'Juist dan. Je hoeft niet op honderd zoektermen te scoren. Een handvol zoekopdrachten, zoals jouw vak met Baarn of een buurdorp erachter, is vaak al genoeg voor een gevulde agenda. Welke dat zijn en hoeveel er op gezocht wordt, zoeken we vooraf voor je uit.',
      },
      {
        q: 'Hoe weet ik of het werkt?',
        a: 'Aan drie dingen. In Search Console zie je op welke zoekopdrachten je vertoond wordt. In je bedrijfsprofiel zie je hoe vaak mensen belden of een route opvroegen. En op je site tellen we kliks op de belknop en ingestuurde formulieren. Samen laat dat zien of er echt meer aanvragen komen.',
      },
    ],
  },

  houten: {
    blokken: [
      {
        titel: 'Wat een SEO specialist in Houten als eerste doet',
        alineas: [
          'De eerste stap is bijna altijd dezelfde: nagaan of Google je bedrijf goed begrijpt. Staat Houten in de titel en de kop van je belangrijkste pagina’s? Kloppen je bedrijfsnaam, adres en telefoonnummer overal? Heeft elke dienst een eigen pagina, of staat alles op één lijst? Bij veel sites in Houten zit hier al de grootste winst, omdat concurrenten uit Utrecht en Nieuwegein Houten vaak alleen in een rijtje plaatsnamen noemen.',
          'Pas daarna kijken we naar uitbreiden: een pagina voor Schalkwijk of ’t Goy als je daar werkt, projecten met foto’s en antwoorden op de vragen die klanten aan de telefoon stellen. Een SEO specialist die eerst twintig nieuwe pagina’s wil maken, slaat die volgorde over. Wij voeren het werk zelf uit, dus je hoeft het advies niet zelf in je site te verwerken. Een kennismaking kan in Houten of via een videogesprek.',
        ],
      },
      {
        titel: 'Zoeken in Houten: Noord, Zuid en de dorpen',
        alineas: [
          'Bewoners van Houten-Noord en Houten-Zuid typen meestal gewoon "Houten" achter wat ze zoeken. Een aparte pagina voor Noord en een voor Zuid heeft daarom weinig zin en levert al snel twee bijna dezelfde teksten op. In Schalkwijk, ’t Goy en Tull en ’t Waal ligt dat anders. Daar gebruiken mensen de naam van hun eigen dorp, en een pagina die over dat dorp gaat, heeft er weinig concurrentie.',
          'Daarnaast kijkt Google naar afstand. Houten ligt dicht tegen Utrecht en Nieuwegein aan, dus zonder plaatsnaam in de zoekopdracht krijg je vaak ook bedrijven uit die steden te zien, en andersom. Dat maakt het belangrijk dat je site en je Google Bedrijfsprofiel duidelijk zeggen dat je in Houten zit en welke plaatsen eromheen je bedient. Vaag blijven kost hier zichtbaarheid.',
        ],
      },
      {
        titel: 'SEO voor zakelijke bedrijven op De Meerpaal en Doornkade',
        alineas: [
          'Technische en logistieke bedrijven denken vaak dat SEO niets voor hen is, omdat hun klanten geen "bedrijf in de buurt" zoeken. Toch wordt er zakelijk volop gezocht, alleen specifieker: op een bewerking, een type machine, een certificering of een soort transport. Het aantal zoekers is klein, maar één goede aanvraag kan een vaste klant worden. Dat vraagt om pagina’s die precies beschrijven wat je kunt.',
          'Voor dit soort bedrijven schrijven we dus geen wervende praatjes, maar concrete pagina’s: wat je maakt of vervoert, voor welke sectoren, met welke middelen en binnen welke regio. Ook vacatures horen erbij. Mensen uit Houten en omgeving zoeken vaak op functie met plaatsnaam, en een vacature met gewone, leesbare tekst op je eigen site kan daarop gevonden worden. Zo werkt dezelfde site voor klanten en voor sollicitanten.',
        ],
      },
      {
        titel: 'Titels, koppen en structured data',
        alineas: [
          'De paginatitel is de blauwe regel die mensen in Google zien, en een van de duidelijkste signalen waar een pagina over gaat. Toch heet de homepage van veel bedrijven nog gewoon "Home". Wij geven elke pagina een eigen titel met de dienst en waar het past de plaats, een korte omschrijving die uitnodigt om te klikken en één hoofdkop die hetzelfde onderwerp noemt.',
          'Structured data is een stukje code dat bezoekers niet zien. Het vertelt zoekmachines in een vast formaat wie je bent: bedrijfsnaam, adres, openingstijden, diensten en veelgestelde vragen. Het is geen wondermiddel, maar het voorkomt misverstanden en kan zorgen voor een uitgebreidere vermelding in de zoekresultaten. We testen de code met de hulpmiddelen van Google zelf voordat een pagina live gaat.',
        ],
      },
      {
        titel: 'Meten met Search Console',
        alineas: [
          'Search Console is het gratis meetinstrument van Google en staat op naam van jouw bedrijf. Je ziet er per zoekopdracht hoe vaak je pagina getoond is, hoe vaak erop geklikt is en op welke gemiddelde positie je stond. Zo ontdek je bijvoorbeeld dat je wel gevonden wordt op een dienst in Houten, maar dat bijna niemand klikt. Dan ligt het aan de titel of de omschrijving, niet aan de vindbaarheid.',
          'Vertoningen en kliks zijn alleen het begin. Uiteindelijk gaat het om telefoontjes, offerteaanvragen en sollicitaties. Daarom meten we ook hoe vaak iemand op het telefoonnummer tikt of een formulier verstuurt, en via welke pagina dat ging. Je krijgt van ons een overzicht in gewone taal, zodat je zonder vakjargon kunt beoordelen of het werk iets oplevert en waar we moeten bijsturen.',
        ],
      },
    ],
    faq: [
      {
        q: 'Hebben jullie al klanten in Houten?',
        a: 'Nee, in Houten zelf nog niet. We werken wel voor bedrijven elders in de regio, zoals een loodgieter uit Maarssen en een bandenservice uit Culemborg. De aanpak is dezelfde: eerst uitzoeken waar jouw klanten op zoeken, daarna pagina’s en een bedrijfsprofiel die daarbij passen.',
      },
      {
        q: 'Is SEO in Houten moeilijker door Utrecht in de buurt?',
        a: 'Op brede zoektermen merk je dat bedrijven uit Utrecht en Nieuwegein meedoen. Op een dienst met Houten of een van de dorpen erbij is het rustiger. Daar beginnen we, omdat je daar het eerst iets van merkt. Bredere termen kunnen later volgen als de basis staat.',
      },
      {
        q: 'Moet ik een aparte pagina maken voor Schalkwijk?',
        a: 'Alleen als je er werkt en er iets eigens over te vertellen hebt, bijvoorbeeld het soort woningen of bedrijven waar je komt. Een pagina waarin alleen de dorpsnaam is gewisseld, voegt niets toe en kan je site zelfs zwakker maken. Liever drie goede pagina’s dan tien dunne.',
      },
      {
        q: 'Wat heeft een SEO-specialist van mij nodig?',
        a: 'Vooral kennis die alleen jij hebt: welke klussen je het liefst doet, welke vragen klanten stellen en in welke plaatsen je komt. Verder toegang tot je website en je Google Bedrijfsprofiel, en foto’s van echt werk. De rest, van techniek tot tekst, nemen wij uit handen.',
      },
    ],
  },

  woerden: {
    blokken: [
      {
        titel: 'SEO bureau in Woerden: hoe een traject verloopt',
        alineas: [
          'Een traject begint met kijken, niet met schrijven. We zoeken uit waar je nu al in Google verschijnt, op welke zoekopdrachten je net buiten beeld valt en welke diensten je het meeste werk opleveren. Search Console laat dat per zoekopdracht zien, ook voor een kleine site. Daaruit volgt een korte lijst: welke pagina’s eerst beter moeten, welke erbij komen en wat er aan je bedrijfsprofiel ontbreekt.',
          'Daarna voeren we het zelf uit: titels en koppen herschrijven, pagina’s voor Woerden en de kernen eromheen schrijven, structured data toevoegen en je profiel bijwerken. Na een paar weken kijken we samen naar de cijfers. Een SEO bureau dat belooft dat je binnen een maand bovenaan staat in Woerden, kan dat niet waarmaken. Wat wel kan: elke maand zien welke zoekopdrachten erbij komen en of er meer gebeld wordt.',
        ],
      },
      {
        titel: 'Vier kernen, vier keer ander zoekgedrag',
        alineas: [
          'Niemand zoekt op "gemeente Woerden". Mensen typen Woerden, Harmelen, Kamerik of Zegveld. In de stad zelf doen meer bedrijven mee en moet je pagina echt goed zijn om op te vallen. In de drie kleinere kernen zijn er vaak maar weinig bedrijven die een pagina over dat dorp hebben. Een eerlijke, eigen pagina voor Kamerik of Zegveld kan daardoor verrassend veel opleveren voor een klein dorp.',
          'Voor AD Loodgietersbedrijf uit Maarssen bouwden we zo’n opzet: een eigen pagina per dienst en per plaats in het werkgebied, met structured data voor het bedrijf, de diensten en de veelgestelde vragen. Die opbouw past ook bij de gemeente Woerden, juist omdat de kernen zo verschillend zijn. Een monumentaal pand in de binnenstad vraagt om een ander verhaal dan een gezinswoning in Molenvliet of in Snel en Polanen.',
        ],
      },
      {
        titel: 'De fout die we het vaakst zien: kopiepagina’s',
        alineas: [
          'Veel sites hebben twintig plaatspagina’s met exact dezelfde tekst, waarin alleen de plaatsnaam is vervangen. Dat lijkt slim, maar Google herkent het patroon en toont zulke pagina’s vaak nauwelijks. Erger: een bezoeker uit Harmelen merkt direct dat er niets over Harmelen in staat. Een plaatspagina moet iets bevatten wat alleen voor die plaats klopt, anders kun je hem beter niet maken.',
          'Wat is dan wel eigen tekst? Welke klussen je daar doet, welk soort woningen er staat, hoe snel je er bent, een foto van werk in die kern en vragen die klanten daar stellen. Dat kost meer tijd per pagina, dus maken we er minder. Vier sterke pagina’s voor de vier kernen doen meer dan een lange lijst plaatsnamen waar je zelden komt.',
        ],
      },
      {
        titel: 'SEO-bureau, SEO-specialist of zelf doen',
        alineas: [
          'Zelf doen kan, zeker het bijhouden van je bedrijfsprofiel en het vragen van reviews. Teksten schrijven lukt ook, als je er tijd voor hebt. Lastiger zijn de techniek en de volgorde: waar begin je, en wat kun je laten liggen? Een losse SEO-specialist geeft daar meestal advies over, maar de uitvoering in je website ligt dan nog bij jou of bij je webbouwer.',
          'Een groot bureau heeft voor elk onderdeel een afdeling, wat past bij bedrijven met een marketingteam. Wij zitten daartussenin. We zijn een klein webbureau, dus wie je spreekt, bouwt ook de pagina’s, schrijft de titels en richt de meting in. Voor een schilder, installateur of winkel in Woerden is dat meestal de kortste route van advies naar iets wat echt live staat.',
        ],
      },
      {
        titel: 'Wanneer Google Ads zin heeft naast SEO',
        alineas: [
          'SEO bouwt langzaam op: nieuwe pagina’s moeten eerst gevonden en beoordeeld worden, en dat duurt meestal weken tot maanden. Google Ads werkt vanaf de dag dat de campagne aanstaat, maar stopt ook zodra je stopt met betalen. Advertenties zijn daarom handig voor de eerste periode, voor seizoenswerk en voor diensten waar veel bedrijven op mikken en de gewone resultaten vol staan.',
          'Voor een bedrijf in Woerden stellen we een campagne zo in dat hij alleen draait in de plaatsen waar je werkt, op zoekwoorden die op een aanvraag wijzen. Zoektermen van mensen die een vacature of een doe-het-zelftip zoeken, sluiten we uit. Elke advertentie leidt naar de pagina over die ene dienst. Het advertentiebudget bepaal je zelf, en je ziet hoeveel telefoontjes en formulieren het opleverde.',
        ],
      },
    ],
    faq: [
      {
        q: 'Wat doet een SEO-bureau in Woerden voor mijn bedrijf?',
        a: 'We zoeken uit waar klanten in Woerden, Harmelen, Kamerik en Zegveld op zoeken, bouwen daar pagina’s met eigen tekst voor, richten je Google Bedrijfsprofiel in en zorgen dat de techniek klopt. Daarna meten we wat het doet en sturen we bij op de pagina’s die achterblijven.',
      },
      {
        q: 'Komen jullie langs in Woerden?',
        a: 'Ja, als dat handig is. Het is ongeveer drie kwartier rijden vanaf Baarn. Voor een eerste kennismaking van een half uur is een videogesprek vaak praktischer, maar voor foto’s van je werk of een rondje door het bedrijf komen we graag naar je toe.',
      },
      {
        q: 'Helpen gekochte links om hoger te komen?',
        a: 'We raden het af. Betaalde links van sites die niets met jouw vak of regio te maken hebben, gaan tegen de richtlijnen van Google in en kunnen averechts werken. Een vermelding bij je brancheorganisatie, een leverancier of een lokale vereniging die je sponsort is wel waardevol, omdat die link klopt.',
      },
      {
        q: 'Kan ik na het traject zelf verder?',
        a: 'Ja. Je bedrijfsprofiel en Search Console staan op jouw naam. We laten zien hoe je foto’s toevoegt, op reviews reageert en de cijfers leest. Nieuwe pagina’s of technische aanpassingen kun je daarna los bij ons aanvragen, op het moment dat jij er behoefte aan hebt.',
      },
    ],
  },

  leusden: {
    blokken: [
      {
        titel: 'Een SEO specialist voor Leusden: wat je ervan merkt',
        alineas: [
          'Het meeste SEO-werk zie je niet: titels, structured data, laadtijd. Wat je wel merkt, zijn de gevolgen. In Search Console staat per zoekopdracht hoe vaak je bedrijf in beeld kwam en hoe vaak iemand doorklikte. Wij laten je dat in gewone taal zien, met Leusden en de kernen eromheen apart, zodat je weet of je op je eigen plaats beter gevonden wordt of alleen op je bedrijfsnaam.',
          'Daarnaast tellen we wat ertoe doet: tikken op de belknop, WhatsApp-berichten en formulieren, per pagina. Een SEO specialist die alleen bezoekersaantallen rapporteert, vertelt je weinig. Een handvol aanvragen uit Leusden en Achterveld zegt meer dan veel bezoekers uit het hele land. Een positie kan niemand garanderen, maar je ziet wel elke maand waar je staat en wat er veranderd is.',
        ],
      },
      {
        titel: 'Leusden is geen wijk van Amersfoort',
        alineas: [
          'Veel bedrijven uit de regio schrijven hun site voor Amersfoort en noemen Leusden hooguit in een rijtje onderaan. Inwoners van Leusden zoeken echter op hun eigen plaats. Dat geeft een bedrijf dat hier echt gevestigd is een voorsprong: jouw adres ligt dichterbij, en afstand is een van de dingen waar Google bij kaartresultaten naar kijkt, naast hoe goed je bij de zoekopdracht past en hoe bekend je bent.',
          'Die voorsprong moet je wel benutten. Staat op je homepage "regio Amersfoort" en komt Leusden nergens in een titel of kop voor, dan laat je hem liggen. Andersom werkt ook: wil je vanuit Leusden klanten in Amersfoort bereiken, dan heb je daar een aparte, goede pagina voor nodig. Eerst thuis sterk staan en daarna uitbreiden is hier bijna altijd de verstandigste volgorde.',
        ],
      },
      {
        titel: 'Een pagina per dienst, geschreven voor Leusden',
        alineas: [
          'Eén pagina met al je diensten onder elkaar is voor Google te algemeen. Iemand die een dakgoot wil laten vervangen, zoekt daarop en niet op "alle werkzaamheden". Daarom krijgt elke dienst waar je aanvragen voor wilt een eigen pagina: wat het inhoudt, hoe je te werk gaat, wat de klant moet voorbereiden en hoe hij je bereikt. Hoe concreter, hoe beter het aansluit op wat mensen typen.',
          'Leusden komt in die tekst op een natuurlijke manier terug. Niet door de plaatsnaam tien keer te herhalen, maar door te beschrijven wat hier speelt: het soort woningen in Leusden-Zuid en Princenhof, de boerderijen en bedrijven rond Achterveld en Stoutenburg. Een bezoeker moet merken dat je de omgeving kent. Dat leest prettiger, en zoekmachines pikken de samenhang tussen dienst en plaats er vanzelf uit op.',
        ],
      },
      {
        titel: 'Je Google Bedrijfsprofiel in Leusden goed zetten',
        alineas: [
          'Controleer eerst het simpele: staat je bedrijf op het juiste adres in Leusden, klopt het telefoonnummer en zijn er geen dubbele profielen van een oud adres of een vorige eigenaar? Dubbele vermeldingen verdelen je reviews en verwarren Google. Daarna volgen de categorie, een lijst met diensten in gewone woorden en het werkgebied, bijvoorbeeld Leusden, Achterveld, Stoutenburg en de delen van Amersfoort waar je komt.',
          'Gebruik in de bedrijfsnaam alleen je echte naam. Er zoekwoorden of plaatsnamen achter plakken is tegen de regels en kan tot een geblokkeerd profiel leiden. Wat wel helpt: af en toe een bericht met een afgeronde klus, antwoord geven op reacties van klanten en nieuwe foto’s. We zetten dit voor je op en spreken af wie het daarna bijhoudt, jij of wij.',
        ],
      },
      {
        titel: 'Zakelijk werk in het buitengebied',
        alineas: [
          'Agrarische en technische bedrijven rond Achterveld en Stoutenburg hebben zelden haastige klanten die via de kaart bellen. Hun opdrachtgevers zoeken gericht, vaak op bedrijfsnaam of op een specialisme, en willen dan snel zien of je betrouwbaar bent. De site moet daarom antwoord geven op drie vragen: wat doen jullie precies, voor wie hebben jullie gewerkt en met wie krijg ik te maken?',
          'Ook hier is SEO nuttig, maar met andere doelen. We zorgen dat je op je eigen naam een nette, volledige vermelding hebt, dat specialismen een eigen pagina krijgen en dat vacatures vindbaar zijn voor mensen uit de omgeving. Succes meet je dan niet in bezoekersaantallen, maar in het aantal serieuze aanvragen en sollicitaties dat via de site binnenkomt. Dat tellen we voor je.',
        ],
      },
    ],
    faq: [
      {
        q: 'Wat doet een SEO-specialist in Leusden anders dan mijn webbouwer?',
        a: 'Een webbouwer zorgt dat de site er staat en werkt. Een SEO-specialist kijkt of mensen hem ook vinden: op welke woorden wordt gezocht, welke pagina’s ontbreken en wat technisch in de weg zit. Bij ons is dat één partij, zodat adviezen niet in een rapport blijven liggen maar meteen worden doorgevoerd.',
      },
      {
        q: 'Moet ik me op Leusden of op Amersfoort richten?',
        a: 'Begin met Leusden als je daar gevestigd bent. Daar is minder concurrentie en telt je adres in je voordeel. Amersfoort kan erbij met een eigen pagina, maar reken daar op meer geduld, omdat veel meer bedrijven op die stad mikken.',
      },
      {
        q: 'Hoe snel merk ik iets van SEO in Leusden?',
        a: 'Dat verschilt per branche. Aanpassingen aan je bedrijfsprofiel zijn vaak snel zichtbaar, nieuwe pagina’s hebben meestal weken tot maanden nodig voordat Google ze goed heeft beoordeeld. We beloven geen posities, maar laten in Search Console zien welke kant het op gaat.',
      },
      {
        q: 'Ik heb weinig tijd. Wat moet ik zelf doen?',
        a: 'Een uur aan het begin om je diensten en werkgebied door te nemen, en daarna af en toe foto’s van werk doorsturen en klanten om een review vragen. Dat is het. Teksten leggen we ter controle aan je voor, zodat er niets op je site komt te staan wat niet klopt.',
      },
    ],
  },

  bussum: {
    blokken: [
      {
        titel: 'Bussum, Naarden en Muiden op de kaart van Google',
        alineas: [
          'Voor Google zijn Bussum, Naarden en Muiden gewoon drie plaatsen. Dat ze bestuurlijk samen Gooise Meren heten, speelt in zoekopdrachten geen rol. Zit je in Bussum, dan maak je op de kaart de meeste kans bij zoekers in Bussum zelf en neemt dat af naarmate iemand verder weg zit. Voor Muiden, dat een stuk verderop ligt, moet je het daarom vooral van je website hebben.',
          'In je bedrijfsprofiel vul je de kernen wel alle drie in als werkgebied, plus de plaatsen eromheen waar je echt komt. Op je site doen we hetzelfde, met per kern een pagina die ergens over gaat. Naarden-Vesting met zijn oude panden is een ander verhaal dan een ruime, oudere woning in Het Spiegel of het Brediuskwartier. Juist dat verschil maakt zo’n pagina geloofwaardig voor de lezer.',
        ],
      },
      {
        titel: 'Projectfoto’s als onderdeel van SEO in Bussum',
        alineas: [
          'Bij een verbouwing, schilderklus of nieuwe tuin kiest een klant zelden de eerste die hij vindt. Hij opent drie of vier sites naast elkaar en kijkt wie het meest laat zien. Een projectpagina met foto’s van voor en na, een paar zinnen over de opdracht en de plaats waar het was, werkt dan dubbel. De bezoeker ziet bewijs, en Google krijgt tekst waarin dienst en plaats samen voorkomen.',
          'Geef foto’s een bestandsnaam en een beschrijving die zeggen wat erop staat, in plaats van IMG_4032. Dat helpt mensen die een schermlezer gebruiken, en afbeeldingen kunnen zo ook in de afbeeldingsresultaten terechtkomen. Zet dezelfde foto’s in je bedrijfsprofiel. We maken een eenvoudige opzet waarin je een nieuw project in een paar minuten toevoegt, zodat het bijhouden geen klus op zich wordt.',
        ],
      },
      {
        titel: 'Echte reviews en waarom nepreviews terugslaan',
        alineas: [
          'Het is verleidelijk om familie een paar sterren te laten geven of een pakket beoordelingen te kopen. Doe het niet. Google verwijdert verdachte reviews en kan een profiel beperken, en nepreviews plaatsen is misleiding van consumenten, wat niet is toegestaan. Bovendien ruiken klanten het: tien juichende teksten zonder één detail over de klus overtuigen niemand die serieus aan het vergelijken is tussen een paar bedrijven.',
          'Wat wel werkt, is klein en eerlijk. Vraag elke klant na oplevering om een reactie en maak het makkelijk met een directe link of een QR-code op de factuur. Vraag of ze noemen wat je gedaan hebt en waar, in hun eigen woorden. Een review als "badkamer verbouwd in Naarden, netjes binnen de afspraak" zegt een volgende klant veel meer dan alleen vijf sterren.',
        ],
      },
      {
        titel: 'Snel op mobiel, ook met veel beeld',
        alineas: [
          'Veel foto’s maken een site zwaar, en de meeste mensen zoeken op hun telefoon. Laadt een pagina traag, dan zijn ze weg voordat ze iets gezien hebben. Google meet die ervaring ook en weegt hem mee. Daarom leveren we afbeeldingen uit in het juiste formaat en op de juiste grootte, laden we beeld onderaan de pagina pas in als iemand ernaartoe scrolt en houden we de code licht.',
          'Snelheid is niet het enige. Op een telefoon moet het nummer aan te tikken zijn, moet de knop voor een offerte in beeld blijven en moet een formulier weinig velden hebben. We testen dat op echte toestellen en met de meetinstrumenten van Google. Een mooie site die op de bank met één duim niet te bedienen is, levert in de praktijk weinig aanvragen op.',
        ],
      },
    ],
    faq: [
      {
        q: 'Waarom vind ik mijn bedrijf wel in Bussum maar niet in Naarden?',
        a: 'Meestal omdat je site Naarden nergens serieus noemt en je adres in Bussum ligt. Voor de kaart weegt afstand zwaar, daar verander je weinig aan. Met een eigen pagina over je werk in Naarden en het juiste werkgebied in je profiel kun je in de gewone resultaten wel meedoen.',
      },
      {
        q: 'Doet een SEO-bureau in Bussum ook de teksten en foto’s?',
        a: 'De teksten schrijven wij, op basis van wat jij vertelt over je werk. Foto’s zijn het sterkst als ze van echte klussen komen, dus die maak je meestal zelf met je telefoon. We geven een paar tips voor licht en uitsnede en zetten ze daarna goed op de site en in je profiel.',
      },
      {
        q: 'Mag ik klanten iets geven voor een review?',
        a: 'Nee. Een beloning in ruil voor een beoordeling is in strijd met de regels van Google en geeft een vertekend beeld. Vragen mag altijd, en dat is genoeg. Wie netjes werk levert en er op het goede moment om vraagt, krijgt vanzelf reacties die echt klinken.',
      },
      {
        q: 'Mijn site is een paar jaar oud. Moet alles opnieuw?',
        a: 'Niet per se. We kijken eerst naar laadtijd, opbouw en inhoud. Is de basis goed, dan vullen we aan met dienstpagina’s, projecten en pagina’s per kern. Is de techniek verouderd of traag, dan zeggen we dat eerlijk en leggen we beide opties naast elkaar.',
      },
    ],
  },

  huizen: {
    blokken: [
      {
        titel: 'Mensen zoeken op hun probleem, niet op jouw beroep',
        alineas: [
          'Iemand met water op de zoldervloer typt niet altijd "dakdekker Huizen", maar ook "lekkage dak" of "dakpan verschoven wat nu". Zulke zoekopdrachten zijn er veel in een plaats waar woningen toe zijn aan onderhoud en vervanging. Een site die alleen beroepen en diensten opsomt, sluit daar niet op aan. Een pagina die het probleem benoemt, uitlegt wat de oorzaak kan zijn en zegt wat jij eraan doet, wel.',
          'We verzamelen daarom eerst de vragen die jouw klanten stellen: aan de telefoon, per app of bij de voordeur. Daar komen uitlegpagina’s uit, elk met een duidelijke stap naar contact. Wie zo’n pagina leest, heeft het probleem nu, en is dus een waardevolle bezoeker. Vaak tonen zoekmachines bij dit soort vragen ook lokale bedrijven, zelfs zonder dat iemand Huizen erbij heeft getypt.',
        ],
      },
      {
        titel: 'Wat een SEO-bureau voor Huizen concreet oplevert',
        alineas: [
          'Ons werk voor een bedrijf in Huizen bestaat uit vier vaste onderdelen. Een zoekwoordonderzoek dat laat zien waar mensen in Huizen en het Gooi op zoeken. Een opbouw van de site met pagina’s per dienst, per probleem en per plaats waar je werkt. Een compleet Google Bedrijfsprofiel. En meting, zodat je ziet welke pagina aanvragen oplevert. Je krijgt dus geen dik rapport, maar aanpassingen die live staan.',
          'Vanuit Huizen zijn Blaricum, Laren, Eemnes en Naarden dichtbij. Die plaatsen krijgen een eigen pagina als je er regelmatig werkt. Kom je er twee keer per jaar, dan is een vermelding in je werkgebied genoeg. We zijn daar streng in, omdat een site met een paar sterke pagina’s het bijna altijd beter doet dan een site vol dunne teksten over plaatsen waar je weinig mee hebt.',
        ],
      },
      {
        titel: 'Links: liever weinig en echt dan veel en gekocht',
        alineas: [
          'Een link van een andere website naar de jouwe is voor Google een aanbeveling. Daarom worden links ook te koop aangeboden, vaak in pakketten van tientallen tegelijk. Dat zijn bijna altijd sites zonder echte bezoekers, en het kopen ervan gaat in tegen de richtlijnen van Google. In het beste geval doen ze niets, in het slechtste geval moet je ze later met moeite laten weghalen.',
          'Goede links zijn dichterbij dan je denkt. Je brancheorganisatie of keurmerk, de leverancier die een lijst met dealers of installateurs heeft, de sportclub in Huizen die je sponsort, een ondernemersvereniging, een collega met wie je samenwerkt. Dat zijn er misschien tien, maar ze kloppen en ze zeggen iets over waar je zit en wat je doet. We helpen je om dat lijstje af te werken.',
        ],
      },
      {
        titel: 'Google Ads voor spoed, SEO voor de lange adem',
        alineas: [
          'Bij spoedklussen beslist iemand in een paar minuten. Dan telt wie er op dat moment in beeld is. Advertenties staan boven de gewone resultaten en kun je precies laten draaien op de uren dat je bereikbaar bent en in de plaatsen waar je snel ter plekke kunt zijn. Voor een lekkage, een kapotte ketel of een buitengesloten bewoner is dat vaak de snelste weg naar een telefoontje.',
          'Voor geplande klussen, zoals nieuwe kozijnen of een badkamer, nemen mensen meer tijd en lezen ze zich in. Daar verdient SEO zich terug, omdat een goede pagina maandenlang bezoekers kan blijven trekken zonder dat je per klik betaalt. De combinatie werkt het best: we gebruiken de zoektermen uit je advertenties die aanvragen opleveren om te bepalen welke pagina’s we als eerste schrijven.',
        ],
      },
    ],
    faq: [
      {
        q: 'Waarom een SEO-bureau voor Huizen en niet een groot landelijk bureau?',
        a: 'Het gaat er vooral om wie het werk doet. Wij zijn een klein bureau uit Baarn, op ongeveer twintig minuten van Huizen. Je spreekt met de persoon die je pagina’s ook bouwt. Voor een lokaal bedrijf met een paar diensten is die korte lijn meestal waardevoller dan een uitgebreid team.',
      },
      {
        q: 'Helpt een blog bij lokale SEO?',
        a: 'Alleen als de artikelen antwoord geven op vragen die klanten echt hebben. Een stuk over hoe je een lekkage herkent of wanneer een ketel aan vervanging toe is, kan goed werken. Algemene nieuwsberichtjes die niemand zoekt, doen weinig. We kiezen onderwerpen op basis van zoekgedrag, niet op gevoel.',
      },
      {
        q: 'Ik heb al Google Ads. Heb ik dan nog SEO nodig?',
        a: 'Advertenties stoppen zodra het budget op is. SEO zorgt dat je daarnaast zonder klikkosten gevonden wordt, en een goede dienstpagina maakt je advertenties ook effectiever, omdat bezoekers vinden wat ze zochten. Groeit de gewone vindbaarheid, dan kun je bekijken of het advertentiebudget omlaag kan.',
      },
      {
        q: 'Hoe zie ik welke aanvragen uit Google komen?',
        a: 'We meten tikken op je telefoonnummer, WhatsApp-knop en formulieren, en houden bij via welke pagina iemand binnenkwam. Zo zie je het verschil tussen bezoekers uit advertenties en uit de gewone resultaten. Vraag daarnaast aan nieuwe klanten hoe ze je vonden, dat blijft een nuttige controle.',
      },
    ],
  },

  zeist: {
    blokken: [
      {
        titel: 'Hoe klanten in Zeist zoeken en vergelijken',
        alineas: [
          'Bij een grote klus, zoals een uitbouw, een nieuw dak of een complete tuin, zoekt iemand zelden één keer. Eerst oriënterend, met vragen als wat er mogelijk is en hoe lang het duurt. Weken later gerichter, met een dienst en Zeist of Den Dolder erachter. Wie in beide fases te vinden is, komt twee keer voorbij en voelt bij het opvragen van offertes al vertrouwd.',
          'Dat vraagt om twee soorten pagina’s. Uitlegpagina’s die een vraag eerlijk beantwoorden, zonder meteen te verkopen. En dienstpagina’s die laten zien wat jij levert, in welke plaatsen en hoe het traject verloopt. We verbinden ze met links naar elkaar, zodat een lezer van een uitlegartikel vanzelf bij je aanbod uitkomt. Die interne links helpen zoekmachines ook om te begrijpen welke pagina’s bij elkaar horen.',
        ],
      },
      {
        titel: 'Zoekwoorden kiezen voor Zeist en de kernen eromheen',
        alineas: [
          'We beginnen niet met schrijven, maar met uitzoeken. Hoeveel wordt er gezocht op jouw dienst met Zeist erbij, en hoeveel met Den Dolder, Huis ter Heide, Austerlitz of Bosch en Duin? Welke bedrijven staan daar nu, en hoe goed zijn hun pagina’s? Soms blijkt een kleine kern nauwelijks bediend te worden. Soms is een zoekterm zo druk bezet dat het verstandiger is om smaller te beginnen.',
          'Uit dat onderzoek komt een korte lijst: de pagina’s die we maken, in volgorde van kans en waarde. Een hovenier heeft bijvoorbeeld meer aan een sterke pagina over tuinaanleg bij grotere percelen dan aan tien losse stukjes over elke plant. Je krijgt de lijst vooraf te zien en kunt aangeven welke klussen je het liefst wilt. Vindbaar zijn op werk dat je niet wilt, heeft geen zin.',
        ],
      },
      {
        titel: 'Van bezoeker naar offerteaanvraag',
        alineas: [
          'Gevonden worden is het halve werk. Als tien mensen je pagina openen en niemand iets van zich laat horen, ligt het probleem op de pagina zelf. Vaak ontbreekt bewijs: geen foto’s van vergelijkbaar werk, geen namen, geen uitleg van wat er na een aanvraag gebeurt. Of het formulier vraagt te veel, of juist zo weinig dat je alsnog drie keer moet bellen voor een eerste inschatting.',
          'We bouwen daarom formulieren die de goede vragen stellen: wat voor klus, in welke plaats, wanneer ongeveer, en met de optie om foto’s mee te sturen. Elke verzonden aanvraag en elke tik op het telefoonnummer tellen we. Zo zie je niet alleen hoeveel bezoekers een pagina trekt, maar ook welk deel contact opneemt. Dat getal vertelt meer over je site dan welke positie ook.',
        ],
      },
      {
        titel: 'SEO-bureau, freelancer of zelf: wat past bij jou',
        alineas: [
          'Heb je tijd en vind je het leuk, dan kom je zelf een eind met je bedrijfsprofiel, reviews en af en toe een projectbeschrijving. Loop je vast op techniek of weet je niet welke pagina’s ontbreken, dan heb je iemand nodig die dat dagelijks doet. Een freelance SEO-specialist is sterk in analyse en advies. Vraag wel vooraf wie de wijzigingen in je website gaat doorvoeren.',
          'Bij ons zitten advies en uitvoering bij elkaar, omdat we ook websites bouwen en hosten. Dat scheelt overdracht en misverstanden. Waar je bij elke partij op kunt letten: krijg je inzage in je eigen cijfers, staat Search Console op jouw naam, en wordt er uitgelegd wat er is gedaan? Wie vaag blijft over het werk of posities toezegt, kun je beter laten gaan.',
        ],
      },
    ],
    faq: [
      {
        q: 'Wat mag ik verwachten van een SEO-bureau in Zeist?',
        a: 'Een plan dat begint bij zoekgedrag in Zeist en de omliggende kernen, pagina’s met eigen tekst, een bedrijfsprofiel dat klopt en regelmatig een overzicht van vertoningen, kliks en aanvragen. En eerlijkheid over wat niet te voorspellen is: hoe snel Google reageert en wat concurrenten in de tussentijd doen.',
      },
      {
        q: 'Hebben jullie ervaring met bedrijven rond Zeist?',
        a: 'In Zeist zelf hebben we nog geen klant. Wel in de regio: voor een loodgieter uit Maarssen bouwden we een site met pagina’s per dienst en per plaats in zijn werkgebied. Die manier van werken passen we ook toe voor bedrijven in Zeist en de dorpen eromheen.',
      },
      {
        q: 'Helpt het om veel tekst op een pagina te zetten?',
        a: 'Lengte op zich doet niets. Een pagina moet de vraag van de zoeker volledig beantwoorden, en bij een dure klus zijn dat meer vragen dan bij een kleine reparatie. We schrijven dus zo veel als nodig is en delen het op met koppen, foto’s en veelgestelde vragen, zodat het leesbaar blijft.',
      },
      {
        q: 'Ik werk vooral in Bosch en Duin en Huis ter Heide. Is dat te klein voor SEO?',
        a: 'Het aantal zoekopdrachten is er lager, maar er zijn meestal ook minder bedrijven die er een eigen pagina voor hebben. Bij klussen met een hoge opdrachtwaarde kunnen een paar aanvragen per maand al het verschil maken. We kijken eerst naar de zoekvolumes voordat we iets adviseren.',
      },
    ],
  },

  nijkerk: {
    blokken: [
      {
        titel: 'Twee richtingen op vanuit Nijkerk',
        alineas: [
          'Een bedrijf uit Nijkerk rijdt net zo makkelijk naar Putten als naar Amersfoort. In Google zijn dat twee verschillende werelden. Richting de Veluwe zijn de plaatsen kleiner en doen er minder bedrijven mee per zoekopdracht. Richting Amersfoort is er meer vraag, maar ook veel meer aanbod. Welke kant voor jou het meest oplevert, hangt af van je vak en van waar je het liefst werkt.',
          'We leggen dat samen vast in een eenvoudige kaart van je werkgebied: de plaatsen waar je vaak komt, waar je meer wilt doen en waar je liever niet naartoe rijdt. Voor de eerste twee groepen maken we pagina’s, te beginnen met Nijkerk zelf en kernen als Hoevelaken en Nijkerkerveen. Zo groeit de site in een logische volgorde in plaats van in één keer met dertig plaatsnamen.',
        ],
      },
      {
        titel: 'Gevonden worden op je naam en op je vak',
        alineas: [
          'Familiebedrijven in bouw, techniek en productie hebben vaak een naam die in de regio bekend is. Mensen zoeken dan op die naam. Dat lijkt vanzelf goed te gaan, maar kijk eens wat er verschijnt: een verouderd adres, een telefoonnummer van jaren terug, een vermelding op een bedrijvengids die niet meer klopt. Dat opruimen is het eerste en meest dankbare stuk SEO.',
          'Daarna komt het vak. Wie jouw naam nog niet kent, zoekt op wat je maakt of doet. Voor bedrijven op Arkerpoort of De Flier is dat vaak specialistisch, en dat is een voordeel: hoe preciezer de zoekopdracht, hoe minder aanbieders en hoe serieuzer de zoeker. We schrijven per specialisme een pagina met de details waar een inkoper of werkvoorbereider naar zoekt, zoals materialen, maten en capaciteit.',
        ],
      },
      {
        titel: 'Vacatures die in Google te vinden zijn',
        alineas: [
          'Personeel vinden is voor veel bedrijven hier minstens zo belangrijk als klanten vinden. Mensen zoeken op functie met plaats, bijvoorbeeld een monteur of werkvoorbereider in Nijkerk of Barneveld. Staat je vacature alleen in een pdf of op een externe vacaturesite, dan profiteer je daar zelf nauwelijks van. Een eigen pagina per vacature, met gewone tekst over het werk en het team, is beter vindbaar.',
          'We voegen structured data voor vacatures toe, zodat Google de functie, de standplaats en het soort dienstverband kan uitlezen en de vacature kan opnemen in zijn vacatureoverzicht. Het sollicitatieformulier houden we kort: naam, telefoonnummer en eventueel een cv. Vervulde vacatures halen we netjes weg of zetten we op gesloten, zodat er geen dode pagina’s in de zoekresultaten blijven hangen.',
        ],
      },
      {
        titel: 'Een nieuwe site zonder vindbaarheid te verliezen',
        alineas: [
          'Bij een nieuwe website gaat het vaak mis op een onzichtbaar punt. De oude pagina’s hadden adressen die Google kende, en die adressen veranderen. Wordt er niets doorgestuurd, dan komen bezoekers op een foutpagina en kan verloren gaan wat de site in jaren heeft opgebouwd. We maken daarom vooraf een lijst van alle oude adressen en leiden elk daarvan door naar de pagina die het best past.',
          'Na de livegang dienen we de nieuwe sitemap in bij Search Console en houden we de eerste weken in de gaten of er fouten opduiken. Schommelingen in die periode zijn normaal. Belangrijk is dat de pagina’s die al bezoekers trokken dat blijven doen. Pas als dat stabiel is, breiden we uit met nieuwe pagina’s voor diensten en plaatsen. Eerst behouden, dan bouwen.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is SEO in Nijkerk iets voor een bedrijf dat alleen zakelijk werkt?',
        a: 'Ja, maar met een ander doel dan bij een vakman voor particulieren. Het gaat om vindbaar zijn op je naam, op je specialismen en op je vacatures. De aantallen zijn kleiner, de waarde per aanvraag of sollicitant is groter. We stemmen de meting daarop af.',
      },
      {
        q: 'Nijkerk ligt in Gelderland. Maakt dat uit voor Google?',
        a: 'Nee. Zoekmachines kijken naar plaatsnamen en afstand, niet naar provinciegrenzen. Je kunt dus prima vanuit Nijkerk zichtbaar zijn in Bunschoten of Amersfoort, zolang je site daar goede pagina’s voor heeft. Voor de kaartresultaten blijft je vestigingsadres zwaar wegen, aan welke kant van de grens dat ook ligt.',
      },
      {
        q: 'Wat doet een SEO-specialist met mijn Google Bedrijfsprofiel?',
        a: 'Controleren of je de eigenaar bent, dubbele vermeldingen opruimen, de juiste categorie kiezen, diensten en werkgebied invullen en foto’s toevoegen. Daarna krijg je een reviewlink die je naar klanten kunt sturen. Het profiel blijft van jou; wij krijgen alleen beheerrechten zolang dat nodig is.',
      },
      {
        q: 'Werken jullie al voor bedrijven in Nijkerk?',
        a: 'In Nijkerk zelf nog niet. Onze klanten zitten onder meer in Amersfoort en Soest, dus dicht in de buurt. Vanuit Baarn zijn we in ongeveer vijfentwintig minuten bij je, en we komen graag langs om te zien hoe je bedrijf werkt voordat we iets voorstellen.',
      },
    ],
  },

  hilversum: {
    blokken: [
      {
        titel: 'SEO in Hilversum: waar je begint',
        alineas: [
          'In Hilversum kun je niet alles tegelijk. Wij beginnen bij de pagina’s die al bijna gevonden worden. Search Console laat zien op welke zoekopdrachten je op de tweede pagina van Google staat. Daar levert een betere titel, een duidelijkere kop en een paar antwoorden op vragen van klanten vaak sneller iets op dan een nieuwe pagina vanaf nul.',
          'Daarna komt het bedrijfsprofiel aan de beurt en pas dan nieuwe pagina’s voor diensten of buurplaatsen als Loosdrecht en Laren. Zo groeit je zichtbaarheid stap voor stap, en zie je na elke stap terug wat het deed. Wij zitten in Baarn, een kwartier van Hilversum, en spreken je gewoon op de zaak als je dat prettig vindt.',
        ],
      },
      {
        titel: 'Drie plekken op de kaart, veel gegadigden',
        alineas: [
          'In Hilversum zijn er voor bijna elk vak veel bedrijven, en de kaart in Google toont er in eerste instantie drie. Welke drie, dat verschilt per zoeker. Google weegt hoe goed een profiel bij de zoekopdracht past, hoe ver het bedrijf van de zoeker af zit en hoe bekend het is. Iemand in Kerkelanden kan daardoor andere bedrijven zien dan iemand in de Hilversumse Meent.',
          'Aan afstand doe je niets, aan de andere twee wel. Hoe goed je past, bepaal je met je categorie, je diensten en de tekst op je site. Bekendheid bouw je op met reviews, vermeldingen op andere sites en een website die zelf ook goed gevonden wordt. Het is dus geen los kunstje: profiel en site versterken elkaar, en wie alleen aan één van de twee werkt, blijft achter.',
        ],
      },
      {
        titel: 'Het bedrijfsprofiel tot in de details',
        alineas: [
          'In een drukke markt zit het verschil in de details. Naast je hoofdcategorie kun je extra categorieën kiezen voor je andere werk, maar alleen als je dat echt doet. Bij diensten kun je per onderdeel een omschrijving invullen. Er zijn kenmerken voor zaken als toegankelijkheid en betaalwijzen. En je kunt een link naar je offerte- of afsprakenpagina toevoegen, zodat iemand vanaf het profiel direct bij het goede formulier komt.',
          'Houd het daarna actueel. Een profiel waar de laatste foto van jaren geleden is en de laatste review van vorig voorjaar, oogt minder betrouwbaar dan dat van een collega die elke maand iets toevoegt. We maken er een vaste gewoonte van: na elke klus een foto, na elke tevreden klant een verzoek om een beoordeling, bij elke wijziging in openingstijden meteen een aanpassing. Kleine moeite, en over een jaar zie je het verschil.',
        ],
      },
      {
        titel: 'SEO in Hilversum: dienst plus buurplaats',
        alineas: [
          'Op een breed zoekwoord met alleen Hilversum erachter is het dringen. Realistischer is het om te beginnen waar minder bedrijven moeite voor doen: een specifieke dienst, of een dienst in een plaats om Hilversum heen. Loosdrecht, Laren en Blaricum hebben eigen zoekers en een ander soort woningen en klanten. Een pagina die daarop ingaat, heeft meer kans dan de zoveelste algemene tekst over het Gooi.',
          'Binnen Hilversum zelf zoeken mensen minder vaak op wijknaam, dus een pagina per wijk maken we alleen als daar reden voor is. Wel kun je wijken laten terugkomen in projectbeschrijvingen: een gerenoveerde badkamer in Trompenberg, een dakreparatie bij het Havenkwartier. Zo laat je zien waar je werkt zonder kunstmatige pagina’s te bouwen, en ziet een bezoeker uit die buurt herkenbaar werk.',
        ],
      },
      {
        titel: 'Google Ads in een drukke markt',
        alineas: [
          'Waar veel bedrijven adverteren, zijn klikken duurder en is verspilling snel gemaakt. Een campagne die op brede woorden draait, trekt ook mensen die een opleiding, een vacature of een doe-het-zelfvideo zoeken. Daarom werken we met nauwe zoekwoorden, een lijst met uitsluitingen en een gebied dat precies jouw werkgebied dekt. Liever minder klikken van de juiste mensen dan veel bezoekers die nooit bellen.',
          'Advertenties zijn vooral zinvol als de gewone vindbaarheid nog moet groeien, als je agenda gaten heeft of als je een nieuwe dienst wilt testen. Je ziet binnen korte tijd of er vraag naar is en welke woorden aanvragen opleveren. Die kennis gebruiken we voor de SEO-pagina’s. Loopt het via de gewone resultaten goed genoeg, dan kan het advertentiebudget omlaag of uit.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is SEO in Hilversum nog haalbaar voor een klein bedrijf?',
        a: 'Ja, als je slim kiest. Je hoeft het niet van de breedste zoektermen te hebben. Een eenmanszaak die goed zichtbaar is op drie of vier specifieke diensten in Hilversum en twee buurplaatsen, heeft daar vaak meer aan dan aan een vage vermelding op alles. We bepalen samen waar je kans het grootst is.',
      },
      {
        q: 'Waarom staat mijn concurrent wel in de kaart en ik niet?',
        a: 'Dat kan aan afstand liggen: zijn adres ligt dichter bij de zoeker. Vaak spelen ook een beter passende categorie, meer en recentere reviews of een sterkere website mee. We leggen jouw profiel naast dat van de bedrijven die er wel staan en laten zien waar de verschillen zitten.',
      },
      {
        q: 'Kies ik een SEO-bureau of een SEO-specialist in Hilversum?',
        a: 'Kijk minder naar het etiket en meer naar wat je krijgt. Wordt het werk ook uitgevoerd of alleen geadviseerd? Krijg je toegang tot je eigen cijfers? Wordt er eerlijk gezegd wat onzeker is? Wij zijn een klein bureau uit Baarn, een kwartier verderop, en doen advies en uitvoering zelf.',
      },
      {
        q: 'Moet mijn bedrijf een adres in Hilversum hebben?',
        a: 'Voor de kaartresultaten helpt een echt vestigingsadres in of bij Hilversum. Een nepadres of een postbus opgeven is tegen de regels van Google en kan je profiel kosten. Zit je in een buurplaats, dan richt je je op de gewone zoekresultaten met een goede pagina over je werk in Hilversum.',
      },
    ],
  },
};

// Verdieping voor /maatwerk-software/<plaats> waar al op "webapplicatie" of "app bouwen" gerankt wordt.
export const SOFTWARE_STAD_VERDIEPING: Record<string, SeoVerdieping> = {
  uithoorn: {
    blokken: [
      {
        titel: 'Webapplicaties voor bedrijven in Uithoorn',
        alineas: [
          'Een webapplicatie is software die in de browser draait. Je opent hem op de pc op kantoor, op een tablet in de kas of loods en op de telefoon onderweg, zonder iets te installeren. Voor bedrijven in Uithoorn en De Kwakel is dat handig, omdat het werk vaak op meerdere plekken gebeurt: op kantoor, in de kas, op de bouwplaats of bij een klant aan de andere kant van de Amstel.',
          'Wat zo’n webapplicatie doet, hangt af van waar het nu knelt. Bij een kweker gaat het vaak om partijen, teelt en leveringen. Bij een installateur om werkbonnen, uren en materiaal. Bij een dienstverlener om dossiers en afspraken. Wij beginnen met een klikbaar prototype van de schermen, zodat je met je team kunt proberen of het klopt voordat er gebouwd wordt.',
        ],
      },
      {
        titel: 'App bouwen of webapplicatie: wat past bij jou?',
        alineas: [
          'Voor je eigen team is een app uit de App Store meestal niet nodig. Een webapplicatie kan ook als app op het beginscherm van de telefoon staan, werkt ook offline en krijgt updates zonder dat iemand iets hoeft te installeren. Dat scheelt gedoe, zeker als je medewerkers verschillende telefoons hebben.',
          'Een app in de App Store of Google Play is wel zinvol als je hem aanbiedt aan klanten die hem zelf moeten vinden, of als je functies van de telefoon nodig hebt die een web-app niet kan gebruiken. In het eerste gesprek kijken we wat jij nodig hebt. Vaak is de uitkomst: begin met een webapplicatie en maak er later een app van als daar echt reden voor is.',
        ],
      },
      {
        titel: 'Zo bouwen we een webapplicatie in fases',
        alineas: [
          'We bouwen niet alles in één keer. Eerst het klikbare prototype, dan een eerste werkende module met login en database, bijvoorbeeld alleen de urenregistratie of alleen het overzicht van partijen. Die gebruik je in de praktijk, en op basis daarvan beslis je wat de volgende stap wordt. Per fase krijg je vooraf een vaste prijs.',
          'De software en de data zijn van jou. Wij regelen hosting, back-ups en updates, en wil je ooit met een andere developer verder, dan kan dat. Uithoorn ligt op ongeveer drie kwartier van Baarn. Voor de procesanalyse komen we langs, daarna loopt veel via een wekelijkse demo op afstand.',
        ],
      },
    ],
    faq: [
      { q: 'Kan een webapplicatie koppelen met ons bestaande pakket?', a: 'Vaak wel. Als je boekhoud-, loon- of ERP-pakket een koppeling toelaat, laten we de webapplicatie er rechtstreeks mee praten, zodat niemand gegevens hoeft over te typen. Dat zoeken we uit in de procesanalyse, voordat je ergens aan vastzit.' },
      { q: 'Werkt een webapplicatie ook op een tablet in de kas of loods?', a: 'Ja. We ontwerpen de schermen voor het apparaat waarop ze gebruikt worden: grote knoppen voor een tablet of telefoon op de werkvloer, meer overzicht op de pc op kantoor. Is het bereik ergens slecht, dan kan de app gegevens bewaren en versturen zodra er weer verbinding is.' },
    ],
  },
  mijdrecht: {
    blokken: [
      {
        titel: 'App bouwen in Mijdrecht: voor de werkvloer',
        alineas: [
          'Als bedrijven in Mijdrecht om een app vragen, bedoelen ze meestal iets voor hun eigen mensen: een scherm om voorraad te scannen, een order af te melden of uren te boeken. Daarvoor bouwen we een web-app die op het beginscherm van een telefoon of tablet staat. Geen App Store, geen installatie, en een update staat voor iedereen tegelijk klaar.',
          'Op de werkvloer moet zo’n app vooral snel zijn. Een orderpicker of monteur wil met een paar tikken klaar zijn, ook met een telefoon in één hand. We testen de schermen daarom op de plek waar ze gebruikt worden, met de mensen die ermee werken. Pas als het daar werkt, bouwen we het af.',
        ],
      },
      {
        titel: 'Een webapplicatie naast je ERP',
        alineas: [
          'Veel maakbedrijven en groothandels in De Ronde Venen hebben al een ERP of boekhoudpakket dat ze niet willen vervangen. Dat hoeft ook niet. Een webapplicatie kan ernaast draaien en er gegevens mee uitwisselen: orders ophalen, voorraad bijwerken of uren terugboeken. Zo houd je het pakket dat je kent en los je op wat er tussen kantoor en werkvloer misgaat.',
          'Welke koppeling kan, hangt af van je pakket. Sommige hebben een moderne koppeling, bij andere werken we met een export of lezen we de database mee. Dat zoeken we uit in de procesanalyse, voordat je een prijs krijgt. Mijdrecht ligt op ongeveer veertig minuten van Baarn; voor die analyse komen we langs.',
        ],
      },
      {
        titel: 'Van prototype tot werkende app',
        alineas: [
          'Je ziet altijd eerst een klikbaar prototype: alle schermen om te proberen met voorbeeldgegevens. Dat laat je aan je team zien, en wat niet klopt, passen we aan voordat er gebouwd wordt. Daarna volgt een eerste werkende module met login en een echte database, met een vaste prijs per fase.',
          'Na de livegang regelen wij hosting, back-ups en updates. De code en de data zijn van jou. Wil je later uitbreiden, bijvoorbeeld van voorraad naar planning, dan bouwen we dat erbij in dezelfde applicatie, zodat je team niet nog een systeem hoeft te leren.',
        ],
      },
    ],
    faq: [
      { q: 'Kunnen jullie een app bouwen die barcodes scant?', a: 'Ja. Een web-app kan de camera van een telefoon of tablet gebruiken om barcodes en QR-codes te scannen. Gebruik je al handscanners, dan kijken we of die met de app samenwerken; bij veel modellen kan dat zonder extra software.' },
      { q: 'Wie kan er in de webapplicatie?', a: 'Alleen wie een account heeft. Elke medewerker logt in met een eigen account en per rol stel je in wat iemand mag zien en doen. Een monteur ziet zijn eigen werkbonnen, kantoor ziet alles. Verbindingen zijn versleuteld en er worden back-ups gemaakt.' },
    ],
  },
};
