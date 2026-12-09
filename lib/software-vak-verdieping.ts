// Verdieping voor de vakpagina's software (/software-voor/<vak>) waar we echt werk voor hebben gedaan.
// Regel: geen prijzen, geen verzonnen klanten of cijfers. Cases alleen zoals ze in lib/data.ts staan.

export type VakVerdieping = {
  blokken: { titel: string; alineas: string[] }[];
  faq: { q: string; a: string }[];
};

export const SOFTWARE_VAK_VERDIEPING: Record<string, VakVerdieping> = {
  installatiebedrijven: {
    blokken: [
      {
        titel: 'Software naast je ERP, niet in plaats van',
        alineas: [
          'Bijna elk installatiebedrijf heeft al een ERP, vaak Syntess Atrium. Dat pakket doet de calculatie, de projecten en de facturen goed. Wat ontbreekt zit eromheen: de monteur die zijn uren nog op papier schrijft, de werkvoorbereider die een export overtypt en de directeur die de marge per project pas weken later ziet.',
          'Daarom vervangen we het ERP niet. We bouwen de stukken die missen en laten ze rechtstreeks met het ERP praten. Zo houdt de administratie haar vertrouwde pakket en verdwijnt het overtypen.',
        ],
      },
      {
        titel: 'Wat we voor installatiebedrijven hebben gebouwd',
        alineas: [
          'Een urenregistratie waarin monteurs per project en per dag hun uren boeken, een leidinggevende de week goedkeurt en de goedgekeurde uren in Syntess Atrium terechtkomen. Een financieel dashboard dat live uit dezelfde database leest en omzet, kosten en marge per project laat zien. Een storingsformulier dat een melding direct bij de juiste monteur zet.',
          'Op dit moment bouwen we een rapportage-app waarmee monteurs onderhouds-, F-gassen- en CO-rapporten op hun telefoon invullen. De gegevens van de vorige beurt staan al klaar en de klant krijgt het rapport als PDF.',
        ],
      },
      {
        titel: 'Waar je bij een installatiebedrijf mee begint',
        alineas: [
          'Begin bij het handwerk dat elke week terugkomt. Meestal zijn dat de uren: ze worden laat ingeleverd, zijn onvolledig en moeten met de hand het ERP in. Een urenmodule met goedkeuring is binnen een paar weken in gebruik en levert direct tijd op bij de administratie.',
          'Daarna volgen vaak de werkbonnen en de rapporten van de buitendienst, en als laatste het overzicht voor de directie. Elke stap is een eigen fase met een eigen vaste prijs, zodat je niet in één keer alles hoeft te beslissen.',
        ],
      },
    ],
    faq: [
      { q: 'Kunnen jullie koppelen met Syntess Atrium?', a: 'Ja. We hebben een urenregistratie en een dashboard gebouwd die rechtstreeks met de database van Syntess Atrium werken. Welke gegevens we mogen lezen en schrijven, stemmen we vooraf af met jou en zo nodig met je ERP-leverancier.' },
      { q: 'Werkt de app ook in een kelder of meterkast zonder bereik?', a: 'Dat kan. Een app voor de buitendienst bouwen we zo dat de monteur kan doorwerken zonder verbinding. Zodra de telefoon weer bereik heeft, worden de gegevens verstuurd.' },
    ],
  },
  aannemers: {
    blokken: [
      {
        titel: 'Bouwsoftware op maat of een bestaand pakket?',
        alineas: [
          'Voor calculatie en bouwadministratie zijn er goede pakketten. Die hoef je niet opnieuw te laten bouwen. Maatwerk loont bij de dingen die in jouw bedrijf anders gaan dan het pakket bedacht heeft: hoe uren van de bouwplaats binnenkomen, hoe meerwerk wordt vastgelegd en hoe je tijdens de bouw ziet of een project nog binnen de begroting loopt.',
          'In het eerste gesprek kijken we daarom eerst wat je al hebt. Is een instelling of een extra module van je huidige pakket genoeg, dan zeggen we dat.',
        ],
      },
      {
        titel: 'Urenregistratie op de bouwplaats',
        alineas: [
          'Een uren-app voor de bouw moet met handschoenen aan en in dertig seconden te gebruiken zijn. De vakman kiest het project, vult zijn uren in en is klaar. De uitvoerder ziet wie er op welk project stond en keurt de week goed.',
          'Omdat het bereik op een bouwplaats niet altijd goed is, werkt de app ook zonder verbinding. De uren gaan per project naar je administratie, zodat de nacalculatie geen zoekwerk meer is.',
        ],
      },
      {
        titel: 'Meerwerk en marge zien terwijl het project loopt',
        alineas: [
          'Meerwerk dat mondeling wordt afgesproken, wordt vaak niet gefactureerd. Met een eenvoudig scherm waarin de uitvoerder het meerwerk met een foto en een korte omschrijving vastlegt en de opdrachtgever akkoord geeft, staat het zwart op wit.',
          'Een dashboard met uren, materiaal en meerwerk per project laat tijdens de bouw zien waar een project heen gaat. Zo’n dashboard bouwden we eerder voor een installatiebedrijf, gevoed uit de bestaande administratie.',
        ],
      },
    ],
    faq: [
      { q: 'Hebben jullie al software voor een aannemer gebouwd?', a: 'Nog niet voor een aannemer zelf. Wel voor installatiebedrijven die op dezelfde bouwprojecten werken: urenregistratie per project, een koppeling met het ERP en een dashboard met marge per project. De opbouw voor een bouwbedrijf is vergelijkbaar.' },
      { q: 'Moet iedereen op de bouw een account en een eigen telefoon hebben?', a: 'Dat hoeft niet. Een ploegbaas kan de uren voor de hele ploeg invullen, of er hangt een tablet in de keet. We richten het in op hoe jullie nu werken.' },
    ],
  },
  'it-bedrijven': {
    blokken: [
      {
        titel: 'Eén systeem voor tickets, uren en voorraad',
        alineas: [
          'Veel IT-dienstverleners werken met een ticketsysteem, een aparte urenregistratie, een spreadsheet voor de voorraad en nog een lijst met wat er bij welke klant staat. Elke maand kost het tijd om daar facturen uit op te bouwen, en een klant die belt over een laptop vraagt drie schermen zoekwerk.',
          'Voor een IT-dienstverlener bouwden we ITflow: tickets, uren, voorraad, assets per klant en een klantportaal in één systeem. Het verving Zoho Desk. Een ticket weet bij welke klant en welk apparaat het hoort, en de bestede tijd staat klaar voor de factuur.',
        ],
      },
      {
        titel: 'Kleine tools die een beheerder elke dag tijd schelen',
        alineas: [
          'Niet alles hoeft een groot platform te zijn. We maakten ook een programma dat vanaf een USB-stick een nieuwe laptop inricht: de pc-naam volgens vaste regels, de accounts, de standaardsoftware en de tekst voor het ticket op het klembord.',
          'Dat soort tools maakt het werk van een beheerder voorspelbaar en zorgt dat elke collega een werkplek op dezelfde manier oplevert.',
        ],
      },
      {
        titel: 'Wanneer een eigen platform loont',
        alineas: [
          'Een bestaande PSA-tool is vaak prima als je werkwijze erin past. Een eigen platform wordt interessant als je per gebruiker betaalt voor functies die je niet gebruikt, als je koppelingen mist of als je klanten een portaal wilt geven dat er uitziet als jouw bedrijf.',
          'We beginnen dan met één onderdeel, meestal tickets met uren, en breiden uit zodra het team ermee werkt. Bestaande tickets en klantgegevens kunnen mee uit het oude systeem, als dat een export heeft.',
        ],
      },
    ],
    faq: [
      { q: 'Kunnen onze klanten zelf tickets aanmaken en volgen?', a: 'Ja. In het klantportaal maakt een klant een melding aan, ziet hij de status en kan hij reageren. Dat scheelt telefoontjes en mailverkeer over lopende tickets.' },
      { q: 'Kan het koppelen met Microsoft 365 of onze monitoring?', a: 'Als het pakket een API heeft, meestal wel. In de intake kijken we welke koppelingen het meeste handwerk wegnemen en beginnen we daar.' },
    ],
  },
  administratiekantoren: {
    blokken: [
      {
        titel: 'Uren per klant zonder Excel',
        alineas: [
          'Een administratiekantoor verdient zijn geld met uren, maar die uren staan vaak in een spreadsheet die aan het eind van de maand wordt bijgewerkt. Dan klopt het niet meer met wat er echt gedaan is, en kost factureren een halve dag.',
          'Voor een kantoor bouwden we Uurly: medewerkers boeken hun uren per klant en per soort werk, de manager keurt de week goed en er is een overzicht per team. Een kleine app in de taakbalk van Windows laat zien wanneer er echt gewerkt is, zodat het invullen aan het eind van de dag geen gokwerk is.',
        ],
      },
      {
        titel: 'Documenten van klanten op één plek',
        alineas: [
          'Bonnetjes via WhatsApp, een jaaropgave per mail en een bankafschrift op papier: bij de aangifte moet alles bij elkaar gezocht worden. Met een klantportaal levert de klant zijn stukken aan op één plek, ziet hij wat er nog ontbreekt en krijgt hij een herinnering voor de deadline.',
          'Jij ziet per klant in één overzicht wat binnen is en wat niet. Dat scheelt navragen en voorkomt dat een aangifte op het laatste moment moet.',
        ],
      },
      {
        titel: 'Koppelen met je boekhoudpakket',
        alineas: [
          'Je boekhoudpakket blijft het hart van het kantoor. Wij bouwen eromheen en koppelen waar dat kan, bijvoorbeeld met Exact, Moneybird of Snelstart. Goedgekeurde uren kunnen zo als factuurregels klaarstaan, zonder dat iemand ze overtypt.',
          'Welke koppeling haalbaar is, hangt af van wat jouw pakket toelaat. Dat zoeken we uit voordat we een prijs afgeven.',
        ],
      },
    ],
    faq: [
      { q: 'Is klantinformatie veilig in zo’n portaal?', a: 'Elke klant ziet alleen zijn eigen dossier en wie binnen het kantoor wat mag zien, stel je zelf in. Inloggen met een extra code kan erbij. Waar de gegevens staan en hoe lang ze bewaard blijven, leggen we vooraf samen vast.' },
      { q: 'Kunnen we met een klein kantoor ook beginnen?', a: 'Juist dan. Een urenregistratie voor een handvol mensen is snel in gebruik. Groeit het kantoor, dan komen er gebruikers en onderdelen bij zonder dat je opnieuw hoeft te beginnen.' },
    ],
  },
  'transport-logistiek': {
    blokken: [
      {
        titel: 'Van aanvraag naar rit zonder overtypen',
        alineas: [
          'Een transportbedrijf krijgt aanvragen via telefoon, mail, WhatsApp en de site. Wie ze verzamelt, typt ze over in een planning en later nog een keer in een factuur. Elke overtypronde kost tijd en levert fouten op.',
          'Een aanvraagformulier dat de gegevens al goed uitvraagt, zoals ophaaladres, afleveradres, afmetingen en datum, en ze direct in een overzicht zet, haalt de eerste ronde weg. Voor twee transportbedrijven bouwden we een site met zo’n offerteflow en een eigen beheeromgeving.',
        ],
      },
      {
        titel: 'Een portaal voor vaste opdrachtgevers',
        alineas: [
          'Vaste opdrachtgevers willen niet bellen om een rit in te plannen of te vragen waar hun zending is. In een klantportaal boeken ze zelf een rit, zien ze de status en vinden ze hun facturen terug.',
          'Voor de planner betekent dat minder telefoon en een aanvraag die meteen compleet is.',
        ],
      },
      {
        titel: 'Chauffeurs werven via je eigen site',
        alineas: [
          'Chauffeurs vinden is voor veel vervoerders lastiger dan werk vinden. Vacatures op je eigen site, met een sollicitatieformulier dat in een beheeromgeving uitkomt in plaats van in een mailbox, zorgen dat geen reactie blijft liggen.',
          'Je ziet per vacature wie er gereageerd heeft en wat de status is. Dat bouwden we voor twee vervoerders in de regio.',
        ],
      },
    ],
    faq: [
      { q: 'Kan een portaal koppelen met ons TMS of onze boordcomputers?', a: 'Als het systeem een API of een exportmogelijkheid heeft, kan dat meestal. We zoeken in de intake uit wat jouw pakket toelaat en zeggen eerlijk als een koppeling niet haalbaar is.' },
      { q: 'Hebben jullie een volledig planningssysteem voor transport gebouwd?', a: 'Nee, nog niet. We hebben voor vervoerders sites met een offerteflow en vacatures met een beheeromgeving gebouwd. Een planning of ritregistratie is een logische volgende stap en bouwen we in fases.' },
    ],
  },
};
