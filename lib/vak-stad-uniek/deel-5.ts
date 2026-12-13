import type { VakStadUniek } from './types';
// Deel 5: schoonmaak Soest (zakelijk) en Hilversum (particulier, glazenwassen, personeel),
// sportscholen Laren (personal training, kleine studio) en Driebergen (rooster, proefles, online inschrijven),
// kappers Hilversum (online afspraak, wachttijd, team, prijslijst).
export const DEEL_5: Record<string, VakStadUniek> = {
  'soest/schoonmaakbedrijven': {
    title: 'Website voor zakelijke schoonmaak in Soest',
    description:
      'Schoonmaakbedrijf in Soest of Soesterberg? Een site voor kantoren, bedrijfspanden en VvE\'s, met een offerteformulier dat vraagt naar m², pand en frequentie.',
    intro:
      'Een kantoor of bedrijfspand in Soest kiest een schoonmaakbedrijf niet op een mooie foto, maar op betrouwbaarheid en een offerte die klopt. Die offerte kun je alleen maken als je weet hoe groot het pand is, wat er moet gebeuren en hoe vaak. Je site moet dat vragen voordat je de auto in stapt voor een opname.',
    secties: [
      {
        h: 'Voor de bedrijven langs de Koningsweg en in Soesterberg',
        p: [
          'In Soest zit veel bedrijvigheid op de terreinen langs de Koningsweg en in Soesterberg: transport, installatie, bouw. Dat zijn panden met een kantoordeel, een kantine, sanitair en soms een werkplaats of magazijn. Wie daar de schoonmaak regelt, is vaak de eigenaar zelf of iemand van kantoor, geen facilitair manager met een inkoopafdeling.',
          'Zo iemand wil in een paar minuten zien of je dit soort panden doet, of je buiten werktijd kunt komen en hoe het met sleutels en alarm geregeld wordt. Zet dat op een eigen pagina voor bedrijfsschoonmaak, los van wat je voor particulieren doet. Dan hoeft niemand te zoeken.',
          'Soesterberg is een aparte kern en wordt ook zo gezocht. Werk je daar, geef het dan een eigen pagina met eigen tekst, en niet alleen een plaatsnaam in een lijstje onderaan.',
        ],
      },
      {
        h: 'Een offerteformulier dat werkt als een opname op afstand',
        p: [
          'Het formulier is het belangrijkste onderdeel van je site. Laat de bezoeker kiezen wat voor pand het is (kantoor, praktijk, bedrijfshal, trappenhuis van een VvE), hoeveel vierkante meter ongeveer, hoe vaak er schoongemaakt moet worden en op welke dagdelen. Voeg een veld toe voor bijzonderheden, zoals glas aan de buitenkant of een vloer die periodiek onderhoud nodig heeft.',
          'Met die antwoorden kun je meteen inschatten of het past en wat je moet vragen bij de opname. Dat scheelt heen en weer bellen, en de aanvrager merkt dat je weet waar je het over hebt.',
          'Voor VvE\'s werkt een aparte pagina goed. Daar beslist een bestuur of een beheerder, en die wil weten hoe je trappenhuizen, entrees en bergingen aanpakt en hoe bewoners een klacht of wens doorgeven.',
        ],
      },
      {
        h: 'Wat je achter de schermen terugwint',
        p: [
          'Bij vaste contracten op meerdere adressen gaat het mis bij de uren. Medewerkers werken op verschillende locaties, de uren komen op papier of in een app binnen, en aan het eind van de maand moet jij per klant uitzoeken wat je factureert.',
          'Naast websites bouwen we urenregistratie op maat, zoals Uurly, waar uren per klant worden geboekt en per week worden goedgekeurd. Voor een schoonmaakbedrijf werkt hetzelfde idee per locatie. Dat hoeft niet tegelijk met de site; het is een stap voor als je merkt dat de administratie je meer tijd kost dan de planning.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kunnen kantoren en VvE\'s een eigen ingang op de site krijgen?',
        a: 'Ja. We maken aparte pagina\'s voor bedrijfsschoonmaak en voor VvE\'s, elk met eigen uitleg en een offerteformulier met de vragen die voor dat type klant tellen.',
      },
      {
        q: 'Wat vraagt het offerteformulier precies?',
        a: 'Dat bepalen we samen. Meestal type pand, globale vierkante meters, frequentie, dagdelen en bijzonderheden zoals glas of vloeronderhoud. Zo kun je de opname gericht voorbereiden.',
      },
      {
        q: 'Moet ik ook een pagina voor Soesterberg hebben?',
        a: 'Als je daar klanten hebt of wilt hebben, wel. Mensen zoeken met Soesterberg erbij en niet met Soest. Een eigen pagina met eigen tekst sluit daarop aan.',
      },
    ],
  },

  'hilversum/schoonmaakbedrijven': {
    title: 'Website voor glazenwassers en schoonmaak Hilversum',
    description:
      'Glazenwasser of schoonmaakbedrijf voor particulieren in Hilversum? Een site met vaste rondes per wijk, abonnement aanvragen en een vacaturepagina die werkt.',
    intro:
      'In Hilversum staan veel huizen met veel glas, en bewoners die hun ramen of hun huis niet zelf willen doen. Zij zoeken een glazenwasser of schoonmaker die vast komt, op tijd is en die ze kunnen vertrouwen met een sleutel. Je site moet laten zien wie er langskomt, wanneer, en hoe je je aanmeldt.',
    secties: [
      {
        h: 'Particulieren kiezen een gezicht, geen bedrijf',
        p: [
          'Wie iemand in huis laat, wil weten wie dat is. Zet je team op de site met naam en foto, en vertel hoe het werkt met sleutels, afwezigheid en vaste dagen. Dat neemt de grootste twijfel weg, ook bij mensen die nu via een platform een hulp zoeken.',
          'Maak aparte pagina\'s voor wat je doet: glazenwassen, huishoudelijke schoonmaak, een eenmalige grote beurt, schoonmaak bij een verhuizing of oplevering. Iemand die net een huis heeft gekocht zoekt iets anders dan iemand die elke twee weken hulp wil.',
        ],
      },
      {
        h: 'Glazenwassen in vaste rondes per wijk',
        p: [
          'Een glazenwasser verdient het meest als de route vol zit. Laat op de site zien in welke delen van Hilversum je vaste rondes rijdt, bijvoorbeeld Trompenberg, Kerkelanden of de Hilversumse Meent, en ook of je in Loosdrecht, Laren of Blaricum komt. Wie in een straat woont waar je al komt, meldt zich sneller aan.',
          'Een aanmeldformulier voor een abonnement werkt beter dan alleen een telefoonnummer. Vraag naar het adres, het soort woning, binnen en buiten of alleen buiten, en hoe vaak. Dan kun je iemand meteen in de juiste ronde zetten.',
          'Ook zakelijk glas kan een eigen pagina krijgen, voor winkels en kantoren in het centrum. Houd die apart van de particuliere pagina\'s, zodat elke bezoeker alleen leest wat voor hem bedoeld is.',
        ],
      },
      {
        h: 'Je site als wervingskanaal',
        p: [
          'Bij veel schoonmaakbedrijven is niet de klant het probleem, maar het personeel. Een vacaturepagina die op de telefoon werkt, met een kort sollicitatieformulier zonder verplicht cv, levert meer reacties op dan een vacature die alleen op een groot platform staat.',
          'Schrijf erbij waar je werkt, welke uren en hoe het werk eruitziet. Wie in Hilversum of in het Gooi woont en dichtbij werk zoekt, vindt je dan ook via Google.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kunnen klanten zich online aanmelden voor een glazenwasabonnement?',
        a: 'Ja. We maken een formulier dat vraagt naar adres, soort woning, binnen of buiten en frequentie. De aanvraag komt bij jou binnen en jij plant hem in je ronde.',
      },
      {
        q: 'Kan ik op de site personeel werven?',
        a: 'Ja. Een vacaturepagina met een kort sollicitatieformulier dat op de telefoon werkt. Een cv kan als optie, niet als verplichting, zodat er minder mensen afhaken.',
      },
      {
        q: 'Moet ik particulier en zakelijk scheiden op de site?',
        a: 'Dat raden we aan. Een bewoner wil weten wie er langskomt en wanneer, een winkel of kantoor wil weten hoe vaak en wanneer buiten openingstijd. Aparte pagina\'s houden het voor beide overzichtelijk.',
      },
    ],
  },

  'laren/sportscholen': {
    title: 'Website voor personal trainers en studio\'s in Laren',
    description:
      'Personal trainer of kleine studio in Laren? Een rustige site met je trainers, je aanpak en een intakegesprek als eerste stap, voor klanten in Laren en het Gooi.',
    intro:
      'In Laren kiezen mensen een trainer zoals ze een vakman kiezen: op vertrouwen, niet op de laagste prijs. Een kleine studio of personal trainer wint het hier niet met een groot rooster vol lessen, maar met aandacht. Je site moet laten zien wie er traint, hoe je werkt en wat de eerste stap is.',
    secties: [
      {
        h: 'Niet concurreren met de ketens, maar ernaast staan',
        p: [
          'Grote sportscholen bieden veel apparaten en lange openingstijden. Een studio in Laren biedt iets anders: een vaste trainer, kleine groepen of één-op-één, en iemand die weet wat je vorige week deed. Zet dat bovenaan je site, in gewone woorden.',
          'Een pagina per aanpak helpt, bijvoorbeeld personal training, duotraining, kleine groepslessen of begeleiding voor wie na lange tijd weer wil beginnen. Wie zoekt op "personal trainer Laren" komt dan direct op de juiste pagina terecht.',
        ],
      },
      {
        h: 'De trainer is het product',
        p: [
          'Bij personal training koop je een persoon. Geef elke trainer een eigen stukje op de site met foto, achtergrond, opleidingen en waar hij of zij goed in is. Een korte tekst in de eigen woorden van de trainer zegt meer dan een opsomming van diploma\'s.',
          'Laat ook zien hoe de studio eruitziet. Echte foto\'s van de ruimte, zonder stockbeelden van sporters die er niet trainen. Wie nog nooit in een kleine studio is geweest, wil weten waar hij binnenstapt.',
        ],
      },
      {
        h: 'Een intakegesprek in plaats van een proefles',
        p: [
          'Voor personal training is een intake vaak een betere eerste stap dan een losse proefles. Maak een kort formulier waarin iemand zijn doel, zijn ervaring en zijn voorkeursmomenten invult. Dan begint het gesprek al goed voorbereid.',
          'Je klanten komen niet alleen uit Laren. Blaricum en Eemnes liggen ernaast, en ook daar zoeken mensen op hun eigen plaatsnaam. Een eigen pagina voor die plaatsen, met uitleg hoe je bereikbaar bent, zorgt dat ze je vinden.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kan ik per trainer laten zien wanneer hij beschikbaar is?',
        a: 'Ja. Dat kan met een koppeling naar je planningssysteem, of eenvoudiger met per trainer een vaste tekst over dagen en tijden die je zelf bijwerkt.',
      },
      {
        q: 'Moet ik mijn tarieven op de site zetten?',
        a: 'Dat kies je zelf. Sommige studio\'s zetten er een indicatie op, andere bespreken het in de intake. Belangrijk is dat de bezoeker weet wat de eerste stap is en wat hij kan verwachten.',
      },
      {
        q: 'Ik heb al Instagram, waarom nog een site?',
        a: 'Instagram is goed voor wie je al volgt. Wie in Laren of Blaricum een personal trainer zoekt, begint in Google. Daar telt een site met je aanpak, je trainers en je adres.',
      },
    ],
  },

  'driebergen/sportscholen': {
    title: 'Website voor sportscholen in Driebergen',
    description:
      'Sportschool in Driebergen-Rijsenburg of op de Heuvelrug? Een site met actueel rooster, proefles boeken en online inschrijven, ook voor leden uit Doorn en Maarn.',
    intro:
      'Wie in Driebergen-Rijsenburg wil gaan sporten, wil drie dingen weten: welke lessen er zijn, wanneer, en hoe je een keer meedoet. Staat het rooster alleen in een app waar je pas na inschrijving in komt, dan kan een nieuw iemand dat niet zien. Je site moet het rooster laten zien en de stap naar een proefles of inschrijving zo kort mogelijk maken.',
    secties: [
      {
        h: 'Het rooster als hart van de site',
        p: [
          'Een rooster op de site doet twee dingen. Het helpt iemand kiezen of een les in zijn week past, en Google kan lezen welke lessen je geeft. Een rooster dat alleen als afbeelding of in een app staat, levert in zoekresultaten niets op.',
          'Geef elk lestype ook een eigen pagina: wat je doet, voor wie het geschikt is en wie de les geeft. Wie zoekt op een specifieke les met Driebergen erachter, komt dan op die pagina binnen in plaats van op je homepage.',
        ],
      },
      {
        h: 'Van proefles naar inschrijving in één route',
        p: [
          'De proefles is je belangrijkste knop. Zet hem op elke pagina en laat iemand direct een tijdslot uit het rooster kiezen. Na de proefles moet de volgende stap net zo makkelijk zijn: online inschrijven, met de abonnementen overzichtelijk naast elkaar.',
          'Veel ledensystemen hebben een widget of link waarmee dit kan. Die verwerken we in je site, zodat leden niet naar een andere omgeving met een andere stijl springen.',
          'Veel mensen beginnen in januari of na de zomer. Zorg dat je site op die momenten klaar is, met een duidelijke actie op de homepage die je zelf kunt aanpassen.',
        ],
      },
      {
        h: 'Leden uit de hele Heuvelrug',
        p: [
          'Je leden komen niet alleen uit Driebergen-Rijsenburg, maar ook uit Doorn, Maarn of Leersum. Die zoeken op hun eigen plaatsnaam. Een pagina die uitlegt hoe ver je bent, waar je kunt parkeren en welke lessen in de avond vallen, maakt de afstand kleiner.',
          'Geef je ook lessen buiten, zoals bootcamp, dan verdient dat een eigen pagina met de plek waar je verzamelt en wat je meeneemt. Dat is iets wat een sportschool in een bedrijfshal niet kan bieden.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kan het rooster automatisch uit ons ledensysteem komen?',
        a: 'Vaak wel, via een widget of koppeling. Kan dat niet, dan zetten we het rooster in een eenvoudig beheer dat je zelf bijwerkt, als tekst die Google kan lezen.',
      },
      {
        q: 'Kunnen mensen direct een tijdslot voor een proefles kiezen?',
        a: 'Ja, als je ledensysteem dat ondersteunt koppelen we het. Anders maken we een kort formulier waarin iemand een les uit het rooster kiest en jij bevestigt.',
      },
      {
        q: 'Heeft het zin om pagina\'s voor Doorn of Maarn te maken?',
        a: 'Als daar leden vandaan komen, wel. Mensen zoeken op hun eigen kern. Elke pagina krijgt eigen tekst, bijvoorbeeld over bereikbaarheid en de lessen die voor die groep goed uitkomen.',
      },
    ],
  },

  'hilversum/kappers': {
    title: 'Website voor kappers en barbers in Hilversum',
    description:
      'Kapper of barbershop in Hilversum? Een site met online afspraak per stylist, eerlijke wachttijd voor inloop, je team en een prijslijst die je zelf bijhoudt.',
    intro:
      'Hilversum heeft veel kappers en barbershops, en wie er een zoekt ziet op de kaart in Google meteen een hele rij. De klant kiest de zaak waar hij in een paar tikken een tijd heeft bij de stylist die hij wil. Je site moet je team laten zien, je prijslijst en de snelste weg naar een afspraak.',
    secties: [
      {
        h: 'Boeken bij een persoon, niet bij een zaak',
        p: [
          'Vaste klanten komen voor een stylist of barber, niet voor de zaak. Laat op de site per teamlid zien waar hij of zij goed in is, met foto\'s van eigen werk, en zet de boekknop direct bij die persoon. Wie zijn kapper volgt, boekt dan zonder te zoeken.',
          'Voor nieuwe klanten werkt hetzelfde de andere kant op. Iemand die een balayage of een strakke fade wil, kiest iemand die dat laat zien. Een teampagina met specialiteiten doet meer dan een algemene galerij.',
        ],
      },
      {
        h: 'Inloop en wachttijd eerlijk op de site',
        p: [
          'Veel barbershops werken met inloop. Dat is een kracht, maar alleen als mensen weten wat ze kunnen verwachten. Zet op de site op welke dagen en tijden inloop kan, en geef aan wanneer het meestal rustig is. Wie op dinsdagochtend kan komen, hoeft dan niet op zaterdag te wachten.',
          'Wil je verder gaan, dan kan er een melding op de homepage die je zelf aanpast, bijvoorbeeld als het die dag erg druk is of als je eerder sluit. Dat voorkomt een klant die voor niets binnenloopt en de volgende keer ergens anders heen gaat.',
        ],
      },
      {
        h: 'Gevonden in de wijk, niet alleen in het centrum',
        p: [
          'Niet elke kapper zit in het Centrum. Een zaak in Kerkelanden of de Hilversumse Meent heeft klanten uit de eigen wijk, en die zoeken vaak gewoon "kapper in de buurt". Zet je adres, parkeren en openingstijden duidelijk op de site en zorg dat je Google Bedrijfsprofiel hetzelfde zegt.',
          'De prijslijst hoort op de site, per behandeling en per lengte waar dat uitmaakt. Het belangrijkste is dat je hem zelf kunt bijwerken, zodat er nooit een oude prijs blijft staan. Een klant die bij de kassa iets anders hoort dan online stond, vergeet dat niet.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kan elke stylist een eigen boekknop krijgen?',
        a: 'Als je boekingssysteem boeken per medewerker ondersteunt, wel. We zetten de knop bij elk teamlid, zodat de klant meteen in de agenda van die persoon terechtkomt.',
      },
      {
        q: 'Kan ik zelf aangeven dat het vandaag druk is?',
        a: 'Ja. We maken een korte melding op de homepage die je zelf aan- en uitzet, bijvoorbeeld voor drukte, inlooptijden of een dag dat je eerder dicht bent.',
      },
      {
        q: 'Kan ik de prijslijst zelf bijhouden?',
        a: 'Ja. De prijslijst staat in een eenvoudig beheer. Je past een bedrag of behandeling aan en het staat direct goed op de site, zonder dat je ons nodig hebt.',
      },
    ],
  },
};
