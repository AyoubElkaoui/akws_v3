import type { VakStadUniek } from './types';
// Deel 4: drie vakken in Barneveld (zakelijk/Harselaar, ondernemer of particulier, de dorpskernen),
// makelaars in Blaricum (oud dorp tegenover Bijvanck en Meent) en tandartsen in Hilversum.
export const DEEL_4: Record<string, VakStadUniek> = {
  'barneveld/administratiekantoren': {
    title: 'Website voor je administratiekantoor in Barneveld',
    description:
      'Boekhouder in Barneveld met klanten in bouw, transport of op Harselaar? Een site met een pagina per soort ondernemer, salarisadministratie en veilig aanleveren.',
    intro:
      'Een groot deel van de bedrijven in Barneveld is een familiebedrijf in bouw, techniek, transport of agrarische dienstverlening. Die ondernemers zoeken geen boekhouder voor zzp’ers, maar iemand die snapt hoe een bedrijf met personeel en materieel draait. Je site moet dat in de eerste seconden laten zien.',
    secties: [
      {
        h: 'Schrijf voor de ondernemer die je echt wilt',
        p: [
          'Op een gemiddelde boekhoudsite staat een lijst diensten: boekhouding, aangifte, jaarrekening. Een aannemer of transporteur uit Barneveld leest daar niet uit of je zijn soort bedrijf kent. Daarom krijgt elke groep klanten waar je goed in bent een eigen pagina. Denk aan een pagina voor bv’s met personeel, een voor bedrijven in bouw en techniek en een voor agrarische ondernemers, als je die bedient.',
          'Op zo’n pagina staat wat er bij dat soort bedrijf speelt en wat jij overneemt. Bij een bedrijf met personeel is dat bijvoorbeeld de salarisadministratie elke maand. Je hoeft geen lange lijst te maken. Twee of drie herkenbare situaties zeggen meer dan tien diensten op een rij.',
        ],
      },
      {
        h: 'Harselaar zoekt op vak, niet op plaats',
        p: [
          'Bedrijven op terreinen als Harselaar werken vooral zakelijk. Wie daar een nieuw administratiekantoor zoekt, typt vaak geen plaatsnaam, maar een taak: salarisadministratie uitbesteden, boekhouder voor een bv. Een pagina die precies die vraag beantwoordt, maakt meer kans dan een algemene homepage met Barneveld in de kop.',
          'De particuliere kant laat je niet liggen. Mensen in Voorthuizen, Kootwijkerbroek of Garderen zoeken iemand voor hun belastingaangifte en noemen hun eigen dorp. Doe je dat werk, dan krijgt het een eigen, korte pagina. Zo bedien je beide groepen zonder dat ze door elkaar lopen.',
        ],
      },
      {
        h: 'Wat een drukke ondernemer op je site wil kunnen doen',
        p: [
          'Iemand die de hele dag op de bouw of in de vrachtwagen zit, belt liever niet tijdens kantoortijd. Een kort formulier voor een kennismaking, waarin hij aangeeft wat voor bedrijf hij heeft en hoeveel mensen er werken, komt dan beter binnen. Jij weet daarna waar het gesprek over gaat.',
          'Voor bestaande klanten zetten we een duidelijke knop om stukken veilig aan te leveren. Dat scheelt bonnetjes in de mail en foto’s via WhatsApp. Wil je verder, dan kan dat met een klantportaal of urenregistratie per klant. Die software bouwen we ook, zoals Uurly voor een administratiekantoor.',
        ],
      },
    ],
    faq: [
      {
        q: 'Moet ik op mijn site laten zien voor welke sectoren ik werk?',
        a: 'Ja, als je in een paar sectoren sterk bent. Een ondernemer in bouw of transport kiest sneller voor een kantoor dat zijn branche noemt en weet wat er speelt. Je hoeft geen klantnamen te noemen, een beschrijving van het soort bedrijven is genoeg.',
      },
      {
        q: 'Heeft een vacaturepagina zin voor een administratiekantoor?',
        a: 'Als je groeit wel. Een eigen pagina per vacature, met wat het werk inhoudt en hoe het team eruitziet, is beter vindbaar dan een pdf. Het laat klanten ook zien dat er een team achter het kantoor staat.',
      },
      {
        q: 'Ik heb ook klanten in Ede en Nijkerk. Hoe zet ik dat op de site?',
        a: 'Werk je daar echt voor meerdere klanten, dan krijgt die plaats een korte eigen pagina. Kom je er af en toe, dan is een vermelding in je werkgebied genoeg. Liever een paar sterke pagina’s dan veel dunne.',
      },
    ],
  },

  'barneveld/advocaten': {
    title: 'Website voor advocaten en juristen in Barneveld',
    description:
      'Advocaat of jurist in Barneveld? Een site met een aparte ingang voor ondernemers en particulieren, een pagina per rechtsgebied en een rustige eerste stap.',
    intro:
      'Wie in Barneveld een advocaat nodig heeft, vergelijkt je niet alleen met kantoren in het dorp, maar ook met grotere kantoren in Amersfoort en Veenendaal. Dat hoeft geen nadeel te zijn. Een site die in gewone taal uitlegt waarmee je helpt en hoe het eerste contact gaat, laat zien dat je dichtbij zit en bereikbaar bent.',
    secties: [
      {
        h: 'Twee soorten cliënten, twee ingangen',
        p: [
          'Barneveld is een ondernemersgemeente. Een deel van je cliënten is een ondernemer met een conflict over een opdracht, een onbetaalde factuur of een werknemer. Een ander deel is een particulier met een probleem thuis of op het werk. Die twee lezen anders en zoeken anders. Daarom splitsen we de site direct op de homepage: voor ondernemers en voor particulieren.',
          'Achter elke ingang staan alleen de rechtsgebieden die bij die groep horen. Een ondernemer hoeft niet langs een pagina over scheiden, een particulier niet langs algemene voorwaarden. Zo vindt iedereen in twee klikken de pagina die over zijn situatie gaat.',
        ],
      },
      {
        h: 'Gevonden worden op het probleem',
        p: [
          'Bijna niemand zoekt alleen op advocaat met een plaatsnaam. Mensen typen wat er aan de hand is: ontslag, een conflict met een klant, wat er gebeurt bij een scheiding. Een pagina per rechtsgebied met de vragen die je in de praktijk het vaakst hoort, brengt die zoekers bij jou in plaats van bij een landelijk vraag-en-antwoordplatform.',
          'Die pagina’s schrijven we in gewone taal. Wat is de eerste stap, wat neemt iemand mee naar het gesprek, wat kost het ongeveer en hoe werkt een toevoeging als je die doet. Kennisartikelen kun je daarna zelf toevoegen in een eenvoudig beheer.',
        ],
      },
      {
        h: 'Een eerste contact dat niet afschrikt',
        p: [
          'Iemand die je mailt, zit vaak al een tijd met zijn probleem. Een kort formulier waarin hij in een paar zinnen zijn situatie omschrijft en aangeeft wanneer hij gebeld wil worden, is een kleinere stap dan direct bellen. Geef erbij aan wanneer hij antwoord kan verwachten.',
          'Vraag in dat formulier niet meer dan nodig. Naam, telefoonnummer, het rechtsgebied en een korte omschrijving zijn genoeg. Stukken en details volgen pas na het eerste gesprek, via het kanaal dat jullie daarvoor gebruiken. De verbinding is versleuteld en de privacyverklaring staat er direct bij.',
        ],
      },
    ],
    faq: [
      {
        q: 'Moeten ondernemers en particulieren echt een eigen deel van de site krijgen?',
        a: 'Als je voor allebei werkt, wel. Ze zoeken op andere woorden en willen andere dingen weten. Twee duidelijke ingangen voorkomen dat iemand eerst door pagina’s moet die niet over hem gaan.',
      },
      {
        q: 'Hoe laat ik zien dat ik ook in Voorthuizen of Kootwijkerbroek help?',
        a: 'Door je werkgebied duidelijk te noemen en in je Google Bedrijfsprofiel dezelfde plaatsen op te nemen. Een aparte pagina per dorp is voor een advocaat meestal niet nodig, omdat mensen vooral op hun probleem zoeken.',
      },
      {
        q: 'Kan ik op de site aangeven dat ik ook op locatie afspreek?',
        a: 'Ja. Zet het bij de werkwijze en in het contactformulier, bijvoorbeeld met een keuze tussen een gesprek op kantoor, telefonisch of via video. Dan weet iemand vooraf wat de mogelijkheden zijn.',
      },
    ],
  },

  'barneveld/makelaars': {
    title: 'Website voor makelaars in Barneveld en de dorpen',
    description:
      'Makelaar in Barneveld, Voorthuizen of Kootwijkerbroek? Een site met een pagina per kern, verkochte woningen per dorp en een gratis waardebepaling overal.',
    intro:
      'In de gemeente Barneveld zoekt een verkoper op zijn eigen dorp. Wie in Garderen of Stroe woont, typt die naam en wil een makelaar die daar eerder verkocht heeft. Een site die de kernen los van elkaar laat zien, wint die opdrachten van een kantoor dat alleen Barneveld noemt.',
    secties: [
      {
        h: 'Een pagina per kern, met eigen verkopen',
        p: [
          'Barneveld, Voorthuizen, Kootwijkerbroek, Garderen en Stroe zijn elk een eigen dorp met een eigen woningmarkt. Een verkoper in Kootwijkerbroek is niet overtuigd door een verkochte woning in de kern Barneveld. Daarom krijgt elke kern waar je actief bent een eigen pagina, met de woningen die je daar verkocht hebt.',
          'Die verkopen hoeven geen grote lijst te zijn. Een paar recente woningen met foto, straat of buurt en een korte zin over hoe de verkoop liep, zeggen genoeg. We bouwen het zo dat je een verkochte woning in het beheer aan een of meer kernen koppelt. Dan staat hij vanzelf op de goede pagina’s.',
        ],
      },
      {
        h: 'De waardebepaling als vaste knop',
        p: [
          'De belangrijkste aanvraag op een makelaarssite is de gratis waardebepaling. Die knop staat op elke pagina, met een kort formulier: adres, soort woning en wanneer iemand bereikbaar is. Zit iemand op de pagina over Voorthuizen, dan staat die plaats al ingevuld.',
          'Na verzenden krijgt de verkoper een duidelijke bevestiging met wat er daarna gebeurt. Jij krijgt de aanvraag met de kern erbij. Zo zie je ook welke dorpen de meeste aanvragen opleveren, en waar je extra verkopen of reviews nodig hebt.',
        ],
      },
      {
        h: 'Meer dan alleen woningen',
        p: [
          'Barneveld heeft veel familiebedrijven en agrarische ondernemers. Doe je ook bedrijfsmatig of agrarisch vastgoed, taxaties of aankoopbegeleiding, dan krijgt dat een eigen ingang. Iemand die een bedrijfspand zoekt, heeft niets aan een pagina vol eengezinswoningen.',
          'Je actuele aanbod staat al op Funda. Op je eigen site laten we het waar mogelijk automatisch meelopen via een koppeling met je aanbodsysteem. Zo hoef je niets dubbel in te voeren en blijft je site actueel, ook als een woning binnen een paar dagen verkocht is.',
        ],
      },
    ],
    faq: [
      {
        q: 'Heeft een pagina per dorp zin als ik maar een paar woningen per jaar in Stroe verkoop?',
        a: 'Ja, als je er echt actief bent. In een kleine kern zijn er weinig makelaars met een eigen pagina, dus een paar verkopen en een review uit dat dorp maken al verschil. Ben je er nooit, dan laten we die pagina weg.',
      },
      {
        q: 'Kunnen verkopers een review achterlaten die op mijn site komt?',
        a: 'Reviews uit je Google Bedrijfsprofiel of een reviewplatform dat je al gebruikt, kunnen op de site worden getoond. Vraag elke verkoper na de overdracht om een review en noem daarin het dorp. Dat helpt de pagina per kern.',
      },
      {
        q: 'Kan ik zelf verkochte woningen toevoegen?',
        a: 'Ja. In het beheer voeg je een woning toe met foto’s, een korte tekst en de kern waar hij staat. De opmaak staat vast, dus het ziet er altijd netjes uit.',
      },
    ],
  },

  'blaricum/makelaars': {
    title: 'Website voor makelaars in Blaricum en de Meent',
    description:
      'Makelaar in Blaricum? Een site die het oude dorp en de Blaricummermeent apart laat zien, met verkochte woningen per buurt en een gratis waardebepaling.',
    intro:
      'In Blaricum verkoop je in twee werelden. In het oude dorp gaat het om oudere, vaak vrijstaande huizen die een eigen verhaal hebben. In de Bijvanck en de Blaricummermeent wonen veel jonge gezinnen in nieuwere woningen. Een verkoper uit het ene deel wil andere dingen zien dan een verkoper uit het andere.',
    secties: [
      {
        h: 'Het oude dorp: laten zien hoe je presenteert',
        p: [
          'Wie in Blaricum-Dorp een ouder, groter huis verkoopt, kiest een makelaar niet op een snelle klik. Hij bekijkt eerst hoe je eerdere woningen hebt gepresenteerd: de foto’s, de tekst, de aandacht voor details van een ouder pand. Een pagina met een paar uitgewerkte verkopen uit het dorp zegt hem meer dan een lijst met kenmerken.',
          'Zet daarom per woning een korte beschrijving van de aanpak: hoe je het huis in beeld bracht en hoe de bezichtigingen liepen. Bij deze verkopers past een rustig ontwerp met veel ruimte voor beeld. De knop voor een kennismaking of waardebepaling staat duidelijk, zonder schreeuwerig te worden.',
        ],
      },
      {
        h: 'Bijvanck en Meent: snel en duidelijk',
        p: [
          'In de Blaricummermeent en de Bijvanck zijn de vragen praktischer. Wat is mijn woning waard, hoe lang duurt het en wat kost het? Vaak gaat het om gezinnen die doorstromen, of die juist een woning in de buurt zoeken. Voor hen werkt een korte pagina met de stappen van het verkooptraject en een aanvraag voor een waardebepaling die je op een telefoon in een minuut invult.',
          'Doe je ook aankoopbegeleiding, dan krijgt dat een eigen pagina. Wie in Blaricum wil kopen, komt niet altijd uit Blaricum zelf. Leg uit hoe je helpt bij bezichtigen en bieden, zodat iemand van buiten weet waarom hij een lokale makelaar inschakelt.',
        ],
      },
      {
        h: 'Klein dorp, groter werkgebied',
        p: [
          'Blaricum is klein, en op de plaatsnaam zijn weinig makelaars goed vindbaar. Dat is je kans. Een pagina over verkopen in Blaricum, met echte woningen uit de buurten en een compleet Google Bedrijfsprofiel, valt hier sneller op dan in een grote stad.',
          'Je werkt waarschijnlijk ook in Laren en Huizen. Verkoop je daar echt woningen, dan krijgen die plaatsen een eigen pagina met eigen verkopen. Een lijst plaatsnamen onderaan de homepage doet dat werk niet.',
        ],
      },
    ],
    faq: [
      {
        q: 'Moet ik verkochte woningen per buurt laten zien?',
        a: 'In Blaricum wel. Een verkoper in het oude dorp vergelijkt zich niet met een nieuwbouwwoning in de Meent, en andersom. In het beheer koppel je elke verkochte woning aan een buurt, zodat hij op de goede pagina verschijnt.',
      },
      {
        q: 'Past een strak, rustig ontwerp beter dan een opvallende site?',
        a: 'Voor deze omgeving meestal wel. Veel ruimte, grote foto’s van echte woningen en een leesbaar lettertype laten je werk spreken. Opvallen doe je met de kwaliteit van je presentatie, niet met drukke kleuren.',
      },
      {
        q: 'Kan ik bepaalde woningen alleen op mijn eigen site tonen?',
        a: 'Technisch kan dat, met een aparte aanbodpagina die je zelf beheert. Of en hoe je een woning buiten Funda om aanbiedt, bepaal je zelf met de verkoper. Wij zorgen dat de site het netjes toont.',
      },
    ],
  },

  'hilversum/tandartsen': {
    title: 'Website voor tandartspraktijken in Hilversum',
    description:
      'Tandartspraktijk in Hilversum? Een site met online inschrijven, een melding of je nieuwe patiënten aanneemt, spoedinformatie en een werken-bij-pagina.',
    intro:
      'Hilversum is een grote plaats met veel huishoudens. Wie er net is komen wonen, zoekt een tandarts die nog patiënten aanneemt, het liefst in zijn eigen wijk. Je site moet die vraag direct beantwoorden, zodat je assistentes er niet de hele dag over gebeld worden.',
    secties: [
      {
        h: 'Neem je nieuwe patiënten aan? Zeg het bovenaan',
        p: [
          'De meest gestelde vraag aan een praktijk is of er plek is. Die beantwoorden we op de homepage, in één regel. Neem je aan, dan staat daaronder de knop om je online in te schrijven. Zit je vol, dan zet je met één schakelaar in het beheer een melding over de wachtlijst neer. Zo klopt de site altijd met de situatie aan de balie.',
          'Het inschrijfformulier vraagt alleen wat je nodig hebt: gegevens van het gezin, de vorige tandarts en de zorgverzekeraar. Het komt netjes per mail binnen, of in je praktijksysteem als dat een import toelaat. Dat scheelt overtypen van briefjes en telefoontjes.',
        ],
      },
      {
        h: 'Gevonden in je eigen deel van Hilversum',
        p: [
          'Mensen zoeken een tandarts dichtbij huis. Iemand in de Hilversumse Meent of Kerkelanden typt "tandarts in de buurt" en kijkt naar de kaart. Dan tellen een compleet Google Bedrijfsprofiel, actuele openingstijden en foto’s van de praktijk. Op de site zet je adres, parkeren en bereikbaarheid met openbaar vervoer duidelijk bij elkaar.',
          'Bied je behandelingen aan waar mensen gericht op zoeken, zoals mondhygiëne, implantaten of orthodontie, dan krijgen die een eigen pagina. Daarop staat in gewone taal wat de behandeling inhoudt, hoe een afspraak gaat en waar je meer informatie over vergoedingen vindt. Medische beloftes laten we weg.',
        ],
      },
      {
        h: 'Spoed en vacatures: twee pagina’s die vaak ontbreken',
        p: [
          'Bij kiespijn op zaterdag zoekt iemand meteen. Een spoedpagina die op de telefoon direct laadt, vertelt wat een eigen patiënt moet doen tijdens openingstijden en waar hij daarbuiten terechtkan. Je noemt de regeling die voor jouw praktijk geldt, met het nummer als belknop. Voor mensen die nog geen patiënt zijn, staat erbij wat ze kunnen doen.',
          'De tweede pagina is werken bij. Praktijken zoeken tandartsassistenten, mondhygiënisten en tandartsen. Een eigen pagina per vacature, met hoe een werkdag eruitziet, wie je collega’s worden en een korte sollicitatieknop, wordt beter gevonden dan een vacature die alleen op een vacaturesite staat.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kunnen patiënten online een afspraak maken?',
        a: 'Als je praktijksysteem een online agenda heeft, zetten we die knop op de site. Heeft het dat niet, dan werkt een kort afspraakverzoek dat de assistente later inplant. Bestaande patiënten bellen daardoor minder voor gewone controles.',
      },
      {
        q: 'Hoe zorg ik dat de spoedinformatie klopt?',
        a: 'Je past de spoedpagina zelf aan in het beheer, of je stuurt een wijziging door en wij zetten hem erop. Rond feestdagen en vakanties is het handig om een tijdelijke melding bovenaan de site te zetten.',
      },
      {
        q: 'Kunnen sollicitanten hun cv via de site sturen?',
        a: 'Ja, met een sollicitatieformulier waarin ze een cv uploaden. De sollicitatie komt bij jou binnen per mail. Gaat een vacature dicht, dan zet je hem in het beheer offline.',
      },
    ],
  },
};
