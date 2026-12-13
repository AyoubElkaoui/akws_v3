import type { VakStadUniek } from './types';
// Deel 3: winkels in Bussum (webshop naast de zaak, ophalen) en Soest (gevonden op winkel + plaats),
// hoveniers in Nijkerk, loodgieters in Woerden en IT-bedrijven in Veenendaal.
export const DEEL_3: Record<string, VakStadUniek> = {
  'bussum/winkels': {
    title: 'Winkel in Bussum met webshop en ophalen in de zaak',
    description:
      'Winkel in Bussum of Naarden? Een webshop naast je zaak: klanten kiezen online, betalen met iDEAL en halen op in de winkel. Eén voorraad, zonder dubbel werk.',
    intro:
      'Klanten in Bussum en Naarden kijken thuis wat je hebt en willen zeker weten dat het er ligt voordat ze langskomen. Een webshop naast je winkel lost dat op: online kiezen en betalen, en ophalen in de zaak. Zo verkoop je ook als je dicht bent, zonder dat je een verzendbedrijf hoeft te worden.',
    secties: [
      {
        h: 'Online kopen, ophalen in de winkel',
        p: [
          'Voor een speciaalzaak hoeft lang niet elke online bestelling op de post. Verzenden kost inpakwerk en verzendkosten, en juist daar haken kopers in de kassa vaak af. Je klanten wonen in Bussum, Naarden en Muiden op korte afstand. Bij het afrekenen kiezen ze dus "ophalen in de winkel", betalen met iDEAL en jij krijgt een melding met wat er klaargezet moet worden.',
          'Ligt de bestelling klaar, dan krijgt de klant een mail met je adres en openingstijden. Bij het ophalen staat hij alsnog in je zaak, en dat is je kans op advies of een tweede aankoop. Verzenden kun je later toevoegen voor wie verder weg woont, of alleen voor producten die makkelijk te versturen zijn.',
        ],
      },
      {
        h: 'Niet alles online, wel wat mensen zoeken',
        p: [
          'Je hoeft niet je hele winkel online te zetten. Begin met wat mensen gericht zoeken of waar vaak naar gebeld wordt: vaste merken, populaire artikelen en cadeaubonnen. Elk product krijgt een eigen pagina met je eigen foto, de prijs en of het nu in de winkel ligt.',
          'Het belangrijkste is dat niemand voor niets komt. Wat in de winkel over de toonbank gaat, moet ook online verdwijnen. Dat kan via een koppeling met je kassa als die dat toelaat, of met een beheerscherm waarin je met telefoon of scanner afboekt. Een handige regel: toon van drukke artikelen online iets minder voorraad dan er echt ligt, zodat je altijd een kleine buffer hebt.',
        ],
      },
      {
        h: 'Winnen van de grote webshops op je productpagina',
        p: [
          'In Bussum vergelijken klanten voordat ze kopen, ook met de grote webshops. Op prijs win je daar zelden. Wel op wat een platform niet heeft: vandaag ophalen in plaats van wachten, ruilen aan de toonbank en advies van iemand die het product kent. Zet dat op elke productpagina, in een paar korte regels in je eigen woorden.',
          'Groepeer je producten in categorieën die mensen ook echt intypen, zoals de soort winkel of het merk. Een categoriepagina met een korte tekst over je zaak in Bussum en een duidelijke ophaalknop maakt meer kans in Google dan een lange lijst losse producten zonder uitleg.',
        ],
      },
    ],
    faq: [
      {
        q: 'Moet ik met een webshop ook gaan verzenden?',
        a: 'Nee. Veel winkels beginnen met alleen ophalen in de zaak. Dat is minder werk, er zijn geen verzendkosten en de klant komt toch in je winkel. Merk je dat er vraag is van buiten Bussum en Naarden, dan zetten we verzenden er later bij, eventueel alleen voor een deel van je producten.',
      },
      {
        q: 'Wie verwerkt de online bestellingen als het druk is in de winkel?',
        a: 'Je krijgt elke bestelling als melding binnen, op je telefoon of per mail, en ziet hem in een overzichtelijk beheerscherm. Je zet hem klaar wanneer het jou uitkomt binnen je openingstijden. Zet op de site wanneer een bestelling meestal klaarligt, zodat de klant niet voor niets komt.',
      },
      {
        q: 'Kan ik cadeaubonnen online verkopen?',
        a: 'Ja. Een cadeaubon is in de webshop een gewoon product. De koper betaalt online en ontvangt de bon met een code per mail, die in je winkel wordt ingewisseld. Het is vaak een goede eerste stap, omdat er geen voorraad bij komt kijken.',
      },
    ],
  },

  'soest/winkels': {
    title: 'Je winkel in Soest vindbaar in Google en Maps',
    description:
      'Winkel in Soest of Soesterberg? Verschijn als mensen zoeken op winkel plus plaats: kloppende openingstijden, je aanbod online en een sterk Bedrijfsprofiel.',
    intro:
      'Wie in Soest iets nodig heeft, zoekt op de telefoon wat er in de buurt is en kijkt of de zaak open is. Google laat dan eerst de kaart zien, met openingstijden, foto’s en reviews. Een site die je aanbod laat zien en precies klopt met je Bedrijfsprofiel, zorgt dat je in dat rijtje staat en dat mensen daarna echt binnenlopen.',
    secties: [
      {
        h: 'Soest is lang, en dat merk je in Google',
        p: [
          'Soest loopt van Soest-Zuid tot Soestdijk, met Soesterberg als aparte kern. Bij een zoekopdracht als "in de buurt" telt afstand mee. Een winkel in Soest-Zuid is voor iemand in Soestdijk dus niet vanzelf de eerste keus van Google. Dat win je terug met wat je wel in de hand hebt: een volledig ingevuld profiel, de juiste categorie en een site die duidelijk zegt waar je zit en wat je verkoopt.',
          'Niemand zoekt op het woord "winkel" alleen. Mensen typen het soort zaak, het product of het merk, met Soest of Soesterberg erachter. Geef daarom elke hoofdgroep in je assortiment een eigen pagina met die woorden erin. Komen er veel klanten uit Soesterberg, zeg dat dan ook op je site, want wie daar woont zoekt met die plaatsnaam.',
        ],
      },
      {
        h: 'Openingstijden: één bron, overal gelijk',
        p: [
          'De snelste manier om een klant kwijt te raken, is een site die zegt dat je open bent terwijl de deur op slot zit. Dat gebeurt vooral bij afwijkende dagen: een feestdag, een vakantieweek, een middag dicht voor inventaris. We bouwen een blok met openingstijden dat je zelf aanpast, en dat bovenaan de site laat zien of je nu open bent en tot hoe laat.',
          'Pas je die tijden aan, zet ze dan op hetzelfde moment als bijzondere openingstijden in je Google Bedrijfsprofiel. Daaronder komt wat iemand nodig heeft om te komen: het adres, een routeknop, waar je kunt parkeren en of de winkel goed toegankelijk is. En een belknop voor de klassieke vraag: ligt het er nog?',
        ],
      },
      {
        h: 'Laat zien wat er in de winkel ligt',
        p: [
          'Je hebt geen webshop nodig om gevonden te worden. Een overzicht van je aanbod werkt al: per productgroep een paar goede foto’s, de merken die je voert en een blok "nieuw binnen" dat je zelf bijwerkt. Wie twijfelt of hij moet komen, ziet zo dat de reis niet voor niets is. Een knop om te bellen of te appen over een specifiek product maakt de stap nog kleiner.',
          'Doe hetzelfde in je Bedrijfsprofiel. Daar kun je producten met foto toevoegen en korte berichten plaatsen, bijvoorbeeld over een nieuwe collectie of een actie. Vraag tevreden klanten aan de kassa om een review, met een kaartje met QR-code naar je profiel. Reviews en foto’s die er regelmatig bij komen, laten Google en je klanten zien dat de zaak leeft.',
        ],
      },
    ],
    faq: [
      {
        q: 'Heb ik een webshop nodig om in Soest gevonden te worden?',
        a: 'Nee. Voor zoekopdrachten als "fietsenwinkel Soest" tellen vooral je Bedrijfsprofiel, je reviews en een site die laat zien wat je verkoopt. Een etalage-site zonder bestellen is vaak een prima begin. Wil je later online verkopen, dan kan dat er alsnog bij.',
      },
      {
        q: 'Mijn winkel zit in Soest, maar veel klanten komen uit Soesterberg. Wat kan ik doen?',
        a: 'Je adres in Google ligt vast, dus op de kaart blijft afstand meetellen. Wel kun je op je site en in je profiel laten zien dat je ook voor Soesterberg de winkel bent, bijvoorbeeld als je daar bezorgt of veel vaste klanten hebt. Een positie kan niemand beloven, maar zo geef je Google en de zoeker de juiste informatie.',
      },
      {
        q: 'Hoe vaak moet ik mijn aanbod op de site bijwerken?',
        a: 'Zo vaak als er iets verandert dat een klant wil weten. Een nieuwe collectie, een merk dat erbij komt of een seizoensartikel: een paar foto’s en een regel tekst zijn genoeg. We richten het zo in dat je dat zelf doet, zonder dat de opmaak verschuift.',
      },
    ],
  },

  'nijkerk/hoveniers': {
    title: 'Hovenier in Nijkerk: tuinen én zakelijk groen online',
    description:
      'Hovenier in Nijkerk of Hoevelaken? Een site met eigen projectfoto’s, een ingang voor bedrijven met groen rond het pand en een vacaturepagina voor het seizoen.',
    intro:
      'Als hovenier in Nijkerk werk je twee kanten op: richting Hoevelaken en Amersfoort, en richting Putten en Barneveld. Je klanten zijn particulieren met een tuin en bedrijven met groen rond het pand. Een site die die twee groepen uit elkaar houdt en je werk laat zien, levert aanvragen op die bij je passen.',
    secties: [
      {
        h: 'Particulier en zakelijk: twee ingangen',
        p: [
          'Een particulier kiest zijn hovenier op foto’s en op gevoel. Een bedrijf op een terrein als Arkerpoort of De Flier kijkt anders. Het wil weten dat het groen het hele jaar netjes blijft, wie het aanspreekpunt is en wat een vaste onderhoudsronde inhoudt. Geef bedrijven daarom een eigen pagina over groenonderhoud, met wat er per bezoek gebeurt en hoe vaak je komt.',
          'Het formulier op die pagina vraagt naar het adres, de ongeveer oppervlakte en hoe vaak er onderhoud moet zijn. Voor particulieren werkt een ander formulier beter: aanleg, bestrating of onderhoud, en een paar foto’s van de huidige tuin. Zo weet je vóór het eerste telefoontje al of het een klus is die je wilt.',
        ],
      },
      {
        h: 'Een werkgebied over de provinciegrens',
        p: [
          'Nijkerk ligt op de grens van Gelderland en Utrecht, en je werkgebied houdt daar niet op. Hoevelaken en Nijkerkerveen zijn eigen kernen waar mensen met die naam zoeken, en Bunschoten-Spakenburg ligt om de hoek. Maak alleen een pagina voor een plaats waar je echt werkt, en laat er werk zien dat je daar maakte.',
          'Dat begint bij een gewoonte: noteer bij elke klus de plaats en maak een paar foto’s voor en na. Na een seizoen heb je per kern genoeg om een pagina te vullen met eigen beeld. Dat zegt een bezoeker uit Hoevelaken meer dan welke tekst ook, en het maakt elke pagina vanzelf anders.',
        ],
      },
      {
        h: 'Het seizoen begint op je vacaturepagina',
        p: [
          'In het voorjaar wil iedereen tegelijk een nieuwe tuin, en dan heb je handen nodig. In deze regio levert een goede vacaturepagina vaak meer op dan nog een dienstenpagina. Zet per functie op wat iemand op een dag doet, of je opleidt en wat je vraagt, zoals een rijbewijs of ervaring met bestraten. Een kort formulier met naam, telefoonnummer en een paar vragen werkt beter dan een verplicht cv.',
          'Het rustige deel van het jaar verdient ook een plek. Schrijf op wat je in de wintermaanden doet, zoals snoeiwerk, onderhoud en het ontwerpen van tuinen voor het voorjaar. Klanten die nu al plannen, melden zich dan op tijd, en je agenda loopt niet leeg zodra de bladeren vallen.',
        ],
      },
    ],
    faq: [
      {
        q: 'Ik werk vooral voor bedrijven. Heeft een website dan zin?',
        a: 'Ja, maar met een ander doel. Een facilitair manager of eigenaar bekijkt je site voordat hij je vraagt om een offerte. Hij wil zien welk soort terreinen je onderhoudt, hoe je werkt en wie hij kan bellen. Projecten met foto’s, en met toestemming de naam van de opdrachtgever, geven dat vertrouwen.',
      },
      {
        q: 'Moet ik een aparte pagina voor Hoevelaken of Nijkerkerveen hebben?',
        a: 'Alleen als je daar regelmatig werkt. Een pagina met eigen tekst en eigen foto’s uit die plaats heeft zin. Een kopie met alleen een andere plaatsnaam niet, daar heeft een bezoeker niets aan en Google ook niet.',
      },
      {
        q: 'Kunnen sollicitanten reageren zonder cv?',
        a: 'Ja. Veel vakmensen hebben geen actueel cv liggen. Een formulier met naam, telefoonnummer en een paar vragen over ervaring is genoeg om te bellen. Een cv uploaden kan er als extra bij, maar maak het niet verplicht.',
      },
    ],
  },

  'woerden/loodgieters': {
    title: 'Loodgieter in Woerden: gevonden in alle vier de kernen',
    description:
      'Loodgieter in Woerden, Harmelen, Kamerik of Zegveld? Een site met klachtenkiezer, pagina per kern en belknop, opgebouwd zoals we dat voor AD Loodgieters deden.',
    intro:
      'In de gemeente Woerden zoekt niemand op de gemeentenaam. Mensen typen Woerden, Harmelen, Kamerik of Zegveld, en kiezen uit wie daar bovenaan staat. Daar concurreer je niet alleen met collega’s uit Woerden, maar ook met loodgieters uit Utrecht en Maarssen die hun werkgebied tot hier hebben uitgebreid.',
    secties: [
      {
        h: 'Wat in Harmelen lukte, kan ook vanuit Woerden',
        p: [
          'AD Loodgieters zit in Maarssen, maar staat met een eigen pagina voor Harmelen gemiddeld op positie 2 voor "loodgieter Harmelen". Voor een loodgieter die in Woerden zelf zit, is dat een waarschuwing en een kans tegelijk. Laat je de dorpen liggen, dan pakt een collega van buiten ze op.',
          'Een goede pagina per kern vertelt welke klussen je daar vaak doet, hoe je bereikbaar bent en laat reviews zien van klanten uit die plaats. Zet in je Google Bedrijfsprofiel de vier kernen als werkgebied. Beloof alleen een aanrijtijd als je die ook in Zegveld of Kamerik kunt waarmaken.',
        ],
      },
      {
        h: 'Begin met de vraag: wat is er aan de hand?',
        p: [
          'Bij AD begint de homepage met die vraag. De bezoeker kiest zijn klacht en krijgt meteen een bel- of offerteknop, en het formulier is alvast ingevuld met wat hij koos. Dat werkt omdat iemand met een probleem niet wil lezen over je bedrijf, maar wil weten of jij dit oplost.',
          'Voor een loodgieter in Woerden splitst die keuze twee soorten klanten. Een lekkage of verstopte afvoer is spoed, dus die bezoeker ziet direct je telefoonnummer en WhatsApp. Een nieuwe badkamer of het verleggen van leidingen is planwerk, en daar past een offerteformulier met ruimte voor foto’s beter bij.',
        ],
      },
      {
        h: 'Oude binnenstad en gezinswijken: andere klussen',
        p: [
          'In het centrum van Woerden staan oude, monumentale panden. Een eigenaar daar wil weten dat je gewend bent aan werk in oudere huizen en zorgvuldig omgaat met wat er al zit. In Snel en Polanen en Molenvliet gaat het eerder om een badkamer die aan vervanging toe is, een verstopping of het onderhoud van de cv. Laat van beide soorten werk foto’s zien, op de dienstpagina waar ze bij horen.',
          'Meet daarna wat er gebeurt. Bij AD worden de bel-, WhatsApp- en offerteknoppen gemeten, zodat zichtbaar is welke pagina’s klanten opleveren. Zie je dat de pagina voor Harmelen belletjes geeft en die voor Kamerik nog niet, dan weet je waar je eerst verder bouwt.',
        ],
      },
    ],
    faq: [
      {
        q: 'Mijn bedrijf zit in Woerden. Heb ik dan nog pagina’s voor de dorpen nodig?',
        a: 'Als je daar werkt, wel. Iemand in Harmelen of Zegveld zoekt met de naam van zijn dorp, en Google laat dan vooral pagina’s zien die over die plaats gaan. Een eigen pagina per kern, met eigen tekst, is de manier om daar mee te doen.',
      },
      {
        q: 'Hoe werkt een klachtenkiezer op de homepage?',
        a: 'De bezoeker ziet een korte lijst klachten, zoals lekkage, verstopping of cv. Na zijn keuze krijgt hij de juiste knop: bellen bij spoed, een offerte bij planwerk. Het formulier neemt de gekozen klacht al over, zodat hij minder hoeft te typen en jij meteen weet waar het om gaat.',
      },
      {
        q: 'Moet ik dag en nacht bereikbaar zijn om gevonden te worden?',
        a: 'Nee. Zet duidelijk op je site en in je profiel wanneer je bereikbaar bent en wat je bij spoed wel en niet doet. Een eerlijke belofte die je nakomt, levert betere reviews op dan een spoedlijn die niemand opneemt.',
      },
    ],
  },

  'veenendaal/it-bedrijven': {
    title: 'IT-bedrijf in Veenendaal: een site die vertrouwen wint',
    description:
      'IT-bedrijf in Veenendaal? Een zakelijke site met cases, een herkenbaar team, een security quickscan als eerste stap en vacatures voor nieuwe collega’s.',
    intro:
      'Een ondernemer in Veenendaal die een IT-partner kiest, geeft je toegang tot zijn systemen, zijn gegevens en zijn werkdag. Die keuze maakt hij niet op een lijst met diensten, maar op vertrouwen. Je site moet laten zien wie je bent, voor wie je al werkt en wat er gebeurt als er iets misgaat.',
    secties: [
      {
        h: 'Vertrouwen laat je zien, je belooft het niet',
        p: [
          'Grotere IT-partijen uit de steden eromheen hebben vaak mooie sites vol termen als cloud, security en managed services. Een ondernemer in Veenendaal, Rhenen of Scherpenzeel ziet daar het verschil niet in. Wat wel opvalt: echte foto’s van je team met namen, wie de telefoon opneemt als hij belt en hoe snel je reageert.',
          'Zet die reactietijden op je site zoals ze in je afspraken staan, en niet ruimer. Noem de certificeringen en partnerschappen die je echt hebt. En laat zien dat je in de buurt zit: een IT-partner die bij een storing kan langskomen, is voor veel bedrijven in de Gelderse Vallei een reden om voor jou te kiezen.',
        ],
      },
      {
        h: 'Cases en een eerste stap die een ondernemer snapt',
        p: [
          'Een case overtuigt meer dan een dienstenpagina, als hij in gewone taal is geschreven: hoe was het, wat heb je gedaan en wat merkt de klant ervan. Noem de klant alleen met toestemming, anders volstaan branche en regio. Veenendaal heeft veel bedrijven in installatie, bouw, techniek en handel. Een case uit dezelfde hoek zegt zo’n bezoeker meer dan een lijst logo’s.',
          'Voor ITFIN uit Amersfoort bouwden we een site met een security quickscan: acht korte vragen, en de bezoeker ziet meteen waar de grootste risico’s zitten. Dat is een kleine stap richting een gesprek, kleiner dan "neem contact op". Bestaande klanten krijgen daar een eigen supportpagina, zodat ze niet door de verkooppagina’s hoeven te zoeken.',
        ],
      },
      {
        h: 'Je volgende systeembeheerder leest ook mee',
        p: [
          'Personeel vinden is in Veenendaal net zo lastig als overal, en in IT nog wat lastiger. Een vacature op een algemeen platform zegt weinig over hoe het bij jou is. Een eigen vacaturepagina per functie wel: welke klanten je bedient, met welke systemen iemand werkt, of er ruimte is voor certificeringen en hoe een gewone werkdag eruitziet.',
          'Een kandidaat uit Ede of Rhenen bekijkt je site net zo kritisch als een klant. Dezelfde cases en teamfoto’s die een ondernemer overtuigen, laten hem zien dat je een serieus bedrijf bent. Houd het reageren kort: naam, telefoonnummer, een paar vragen en eventueel een cv.',
        ],
      },
    ],
    faq: [
      {
        q: 'Mogen we klantnamen in onze cases noemen?',
        a: 'Alleen met toestemming van de klant, en die vraag je het beste vooraf. Zegt een klant nee, dan beschrijf je de case met branche en regio, bijvoorbeeld een installatiebedrijf in de Gelderse Vallei. Het verhaal blijft dan net zo bruikbaar.',
      },
      {
        q: 'Heeft een security quickscan zin op onze site?',
        a: 'Voor veel IT-bedrijven wel. Het geeft een bezoeker iets te doen dat hem direct iets oplevert, zonder dat hij meteen een gesprek hoeft aan te vragen. Bij ITFIN zijn het acht korte vragen met direct een uitslag. De vragen en de uitleg schrijf je in je eigen woorden, passend bij hoe jij werkt.',
      },
      {
        q: 'Kan de supportknop op de site naar ons ticketsysteem verwijzen?',
        a: 'Ja. De knop kan naar je bestaande klantportaal of meldformulier gaan. Wil je meer, dan bouwen we ook het systeem zelf: voor een IT-dienstverlener maakten we ITflow, met tickets, uren, voorraad en een klantportaal in één.',
      },
    ],
  },
};
