import type { VakStadUniek } from './types';
// Deel 1: autobedrijven Barneveld (occasions) en IJsselstein (werkplaats), schilders Barneveld (dorpen), elektriciens Zeist, dakdekkers Bunschoten-Spakenburg.
export const DEEL_1: Record<string, VakStadUniek> = {
  'barneveld/autobedrijven': {
    title: 'Autobedrijf in Barneveld: occasions op je eigen site',
    description:
      'Autobedrijf in Barneveld? Zet je occasions op je eigen site naast de grote autoplatforms, met proefrit- en inruilknop en een aparte route voor bedrijfswagens.',
    intro:
      'Een autobedrijf in Barneveld verkoopt zijn occasions vaak via de grote landelijke autosites. Daar sta je naast heel veel andere aanbieders, en de koper vergelijkt vooral op prijs. Je eigen site is de plek waar hij ziet wie je bent, wat er nog meer staat en waarom hij naar Barneveld moet rijden.',
    secties: [
      {
        h: 'Je voorraad op je eigen site, niet alleen op de platforms',
        p: [
          'Op een groot autoplatform is jouw auto één advertentie tussen veel andere. De koper klikt op foto en prijs, en weet daarna vaak niet meer bij wie hij keek. Op je eigen site staat je hele aanbod bij elkaar, met je naam, je bedrijf en je werkplaats erbij.',
          'We bouwen een occasionpagina met filters op merk, brandstof en bouwjaar. Elke auto krijgt een eigen pagina met foto\'s, kenmerken en twee knoppen: proefrit plannen en inruil aanvragen. Werk je al met een voorraadprogramma dat ook de platforms vult, dan kijken we eerst of we daarop kunnen aansluiten. Dan voer je een auto maar één keer in.',
          'Is een auto verkocht, dan komt de bezoeker niet op een foutpagina. De auto krijgt het label verkocht en eronder staan vergelijkbare auto\'s uit je voorraad. Zo blijft iemand die via Google binnenkomt toch even rondkijken.',
        ],
      },
      {
        h: 'Waarom een koper uit de regio voor jou kiest',
        p: [
          'Voor een occasion rijden mensen best een stuk. Een koper uit Voorthuizen, Kootwijkerbroek of Nijkerk legt jouw aanbod naast dat van dealers verderop. Wat de doorslag geeft, is vaak niet de prijs maar vertrouwen: hoe lang bestaat het bedrijf, wat doe je vóór de aflevering, en kan hij voor onderhoud ook bij je terecht.',
          'Dat zet je op één pagina over je werkwijze. Hoe je auto\'s inkoopt en nakijkt, wat er bij aflevering gebeurt en welke garantie je zelf geeft. Gewoon de stappen, zonder grote woorden. Met je Google-reviews ernaast ziet de koper wat een platform hem niet laat zien.',
        ],
      },
      {
        h: 'De kern Barneveld en de zakelijke rijder',
        p: [
          'In de kern Barneveld is het in Google druk; veel bedrijven willen gevonden worden op dezelfde woorden. Alleen inzetten op "occasions Barneveld" is dan te mager. Het wordt rustiger als je preciezer bent: het merk waarin je bent gespecialiseerd, een soort auto, of de dorpen in de gemeente waar je kopers vandaan komen.',
          'De gemeente heeft veel familiebedrijven in bouw, techniek en transport, en op Harselaar zitten bedrijven die vooral zakelijk werken. Verkoop of onderhoud je ook bestelauto\'s, dan krijgt dat een eigen pagina met een eigen formulier: kenteken, aantal voertuigen en of het om verkoop, onderhoud of vervanging gaat. Zo raakt een zakelijke vraag niet tussen de proefritaanvragen kwijt.',
        ],
      },
    ],
    faq: [
      {
        q: 'Moet ik stoppen met adverteren op de grote autoplatforms?',
        a: 'Nee. Die platforms brengen kopers die je zelf moeilijk bereikt. Je eigen site is waar die kopers terechtkomen als ze meer over je willen weten. Zorg dat je bedrijfsnaam overal hetzelfde is, dan vindt iemand die je op een platform zag, je in Google terug.',
      },
      {
        q: 'Kan ik zelf auto\'s toevoegen en op verkocht zetten?',
        a: 'Ja. Je krijgt een eenvoudig beheer waarin je een auto met foto\'s toevoegt, aanpast of op verkocht zet. Heb je een voorraadprogramma, dan bekijken we bij de kennismaking of het automatisch kan.',
      },
      {
        q: 'Kan een koper online een inruilvoorstel aanvragen?',
        a: 'Ja. Bij elke auto staat een knop voor inruil. Het formulier vraagt naar kenteken, kilometerstand en een paar foto\'s van de huidige auto. Zo kun je al een eerste inschatting maken voordat de klant langskomt.',
      },
    ],
  },

  'ijsselstein/autobedrijven': {
    title: 'Garage in IJsselstein: APK en onderhoud online plannen',
    description:
      'Garage in IJsselstein? Een site waarop klanten met hun kenteken een APK of beurt plannen, een APK-herinnering krijgen en elk jaar weer bij jou binnenrijden.',
    intro:
      'Een garage in IJsselstein draait op vaste klanten: elk jaar de APK, een onderhoudsbeurt, in het najaar de winterbanden. Zo\'n klant win je één keer en daarna wil je hem houden. Een site waarop hij in een paar tikken een afspraak plant, en die hem volgend jaar weer naar jou stuurt, doet meer voor je werkplaats dan een mooie folder.',
    secties: [
      {
        h: 'Een afspraak plannen zonder te bellen',
        p: [
          'Veel mensen regelen hun APK of beurt \'s avonds, als de garage dicht is. Een afspraakformulier waarin ze hun kenteken invullen, de klus kiezen en een voorkeursdag opgeven, vangt die aanvragen op. Jij bevestigt de volgende ochtend en de telefoon staat stiller.',
          'Elke klus krijgt een eigen pagina: APK, kleine en grote beurt, banden wisselen, airco en reparatie. Op elke pagina staat kort wat je doet, en onderaan dezelfde afspraakknop. Gebruik je in de werkplaats al een planningsprogramma, dan kijken we of de aanvragen daar direct in kunnen.',
        ],
      },
      {
        h: 'Klanten die elk jaar terugkomen',
        p: [
          'In Zenderpark en Westpoort wonen veel gezinnen. Dat zijn klanten die niet elk jaar opnieuw een garage willen zoeken: als het goed bevalt, blijven ze. De vraag is of ze je volgend jaar nog weten te vinden, of dat ze dan "apk IJsselstein" intypen en bij een ander uitkomen.',
          'Daarom kan er een APK-herinnering op de site. De klant laat zijn kenteken en mailadres achter en krijgt een seintje als zijn keuring eraan komt, met een link naar je afspraakformulier. Die lijst met klanten is van jou, niet van een platform.',
          'Na elke beurt gaat er een korte mail uit met de vraag om een review in Google. Klanten die al jaren komen, doen dat vaak graag. Zo staat je bedrijfsprofiel er sterk voor bij de volgende die zoekt.',
        ],
      },
      {
        h: 'Gevonden in IJsselstein, niet in Nieuwegein',
        p: [
          'IJsselstein ligt tussen Utrecht en Nieuwegein, en veel bedrijven richten hun site op die grotere plaatsen. Voor een garage in IJsselstein zelf is dat ruimte. Op een concrete zoekopdracht met de plaatsnaam erachter, zoals banden wisselen of airco bijvullen in IJsselstein, zijn minder bedrijven actief.',
          'We zetten je adres, openingstijden en route goed op de site en in je Google Bedrijfsprofiel, met foto\'s van je werkplaats en je monteurs. Komen er ook klanten uit Lopik, Montfoort of Benschop, dan krijgen die plaatsen een eigen pagina. Wie van buiten naar IJsselstein rijdt voor zijn auto, wil weten of hij kan wachten of hoe hij thuiskomt. Heb je een leenauto of haal je auto\'s op, zet dat er dan duidelijk bij.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kan een klant online een APK-afspraak maken?',
        a: 'Ja. Hij vult zijn kenteken in, kiest de klus en een voorkeursdag. Jij krijgt de aanvraag per mail en bevestigt zelf. Wil je dat klanten direct een vrij tijdstip kiezen, dan is een koppeling met je planning nodig. Dat bekijken we per werkplaats.',
      },
      {
        q: 'Hoe werkt een APK-herinnering via de site?',
        a: 'De klant geeft zelf toestemming en laat zijn kenteken en mailadres achter. De vervaldatum van de APK staat in de openbare gegevens van de RDW. Als die datum dichtbij komt, krijgt hij een mail met een link naar je afspraakformulier. Afmelden kan met één klik.',
      },
      {
        q: 'Ik heb weinig reviews. Maakt dat uit voor een garage?',
        a: 'Ja, want mensen laten hun auto alleen achter bij iemand die ze vertrouwen. Begin bij je vaste klanten: na elke beurt een korte mail of een kaartje met een link naar je Google-review. Op de site zetten we die reviews naast je afspraakknop.',
      },
    ],
  },

  'barneveld/schilders': {
    title: 'Schilder in Barneveld, Voorthuizen en de dorpen',
    description:
      'Schilder in de gemeente Barneveld? Een site met een pagina per dorp, een route voor vakantieparken en bedrijfspanden en een offerteformulier met foto\'s.',
    intro:
      'Een schilder uit de gemeente Barneveld werkt zelden alleen in de kern. De klussen liggen ook in Voorthuizen, Kootwijkerbroek, Garderen en Stroe, en daar zoekt men op de eigen dorpsnaam. Een site met een pagina per dorp waar je echt werkt, foto\'s van werk uit de buurt en een offerteformulier dat de juiste vragen stelt, maakt dat je daar gevonden wordt.',
    secties: [
      {
        h: 'Per dorp gevonden, niet alleen op Barneveld',
        p: [
          'Wie in Kootwijkerbroek zijn kozijnen wil laten schilderen, typt "schilder Kootwijkerbroek" en niet Barneveld. In de kern Barneveld is het in Google druk. In de dorpen eromheen is het een stuk rustiger, en daar maak je met een goede pagina meer kans.',
          'Elke dorpspagina gaat over het werk dat je daar doet: een paar projectfoto\'s uit dat dorp en, als je die hebt, reviews van klanten daar. Geen kopie waarin alleen de naam verandert. Dezelfde dorpen zetten we in je Google Bedrijfsprofiel als werkgebied, zodat site en profiel hetzelfde zeggen.',
        ],
      },
      {
        h: 'Vakantieparken en bedrijfspanden',
        p: [
          'Voorthuizen leeft voor een flink deel van toerisme, met campings, vakantieparken en horeca. Die hebben verblijven en gebouwen die geregeld een verfbeurt nodig hebben, liefst buiten het drukke seizoen.',
          'Zo\'n opdrachtgever zoekt anders dan een huiseigenaar. Hij wil weten of je veel objecten achter elkaar aankunt, of je planning meebeweegt met zijn gasten en of je een onderhoudsplan voor meerdere jaren maakt. Doe je dat werk, dan krijgt het een eigen pagina met projectfoto\'s en een formulier voor het aantal objecten en de gewenste periode.',
          'Voor bedrijfspanden op Harselaar geldt hetzelfde. Een zakelijke pagina met je werkwijze, je certificaten als je die hebt en een paar referentieprojecten laat zien dat je meer doet dan de voordeur van een woonhuis.',
        ],
      },
      {
        h: 'Een offerteaanvraag waar je mee verder kunt',
        p: [
          'In een gemeente met zoveel kernen rijd je voor een opname al snel een eind. Dan wil je vooraf weten waar het is en wat het is. Het offerteformulier vraagt daarom naar het dorp, binnen of buiten, het soort werk (kozijnen, gevel, houtrot, wanden en plafonds) en een paar foto\'s.',
          'Met die foto\'s zie je vaak al of een bezoek nodig is of dat je eerst een inschatting kunt geven. Een snelle, duidelijke reactie valt op bij iemand die drie schilders heeft aangeschreven.',
          'Op een aparte pagina laat je zien hoe je planning werkt: wanneer je buitenwerk inplant en wanneer binnenwerk. Zo weet een klant in het voorjaar al dat hij voor zijn gevel niet tot de zomer moet wachten met aanvragen.',
        ],
      },
    ],
    faq: [
      {
        q: 'Ik zit in Voorthuizen maar werk in de hele gemeente. Welke plaats zet ik voorop?',
        a: 'De plaats waar je gevestigd bent, want daar staat je Google Bedrijfsprofiel. De andere dorpen en de kern Barneveld krijgen elk een eigen pagina. Zo sta je het sterkst in je eigen dorp en word je in de rest van de gemeente ook gevonden.',
      },
      {
        q: 'Kan ik werk voor vakantieparken apart laten zien?',
        a: 'Ja. Dat krijgt een eigen pagina, los van het werk voor particulieren. Een parkbeheerder ziet dan meteen dat je gewend bent aan veel objecten en een planning rond het seizoen. Noem alleen parken die het goed vinden dat hun naam erop staat.',
      },
      {
        q: 'Zijn foto\'s van mijn telefoon goed genoeg?',
        a: 'Ja, als ze scherp zijn en bij daglicht zijn gemaakt. Maak bij elke klus een foto voor en na, van dezelfde plek. Wij verkleinen ze, zodat de site op een telefoon snel blijft laden.',
      },
    ],
  },

  'zeist/elektriciens': {
    title: 'Elektricien in Zeist: site voor oudere en grote huizen',
    description:
      'Elektricien in Zeist? Een site voor groepenkast vervangen, elektra bij verbouwing en verduurzaming, met een formulier waarin de klant de meterkast fotografeert.',
    intro:
      'In Zeist staan veel grotere en oudere woningen. Daar komt een elektricien voor een verouderde groepenkast, voor nieuwe elektra bij een verbouwing of voor een laadpaal op eigen terrein. Klanten hier kijken eerst rond en vergelijken. Je site moet laten zien dat je zulke huizen kent, en een aanvraag zo makkelijk maken dat er niet drie keer heen en weer gebeld hoeft te worden.',
    secties: [
      {
        h: 'Oude huizen, oude installaties',
        p: [
          'Wie een ouder huis in Zeist koopt of verbouwt, vindt vaak een meterkast uit een andere tijd. Te weinig groepen, niet overal een aardlekschakelaar, soms nog oude bedrading. Die klant zoekt op "groepenkast vervangen" of "elektra vernieuwen" en wil weten of het in één keer goed kan.',
          'Een pagina per klus helpt hier: groepenkast vervangen, elektra bij een verbouwing, de installatie laten nakijken. Leg uit wat je eerst bekijkt, wat de klant ervan merkt en hoe lang hij zonder stroom zit. Dat laatste is voor veel mensen de vraag die ze eigenlijk willen stellen.',
        ],
      },
      {
        h: 'Verduurzaming vraagt meer van de meterkast',
        p: [
          'Veel opdrachten in Zeist gaan over renovatie en verduurzaming. Een warmtepomp, inductiekoken en een laadpaal samen vragen vaak meer dan de bestaande installatie aankan. Dan gaat het over extra groepen of een zwaardere aansluiting.',
          'Die klant zoekt niet zomaar een elektricien, hij zoekt een antwoord. Een pagina die uitlegt wanneer de meterkast moet worden aangepast voor een warmtepomp of laadpaal, en hoe je dat afstemt met de installateur van de warmtepomp, trekt precies die zoekers. Onderaan kiest hij in het formulier wat er in huis komt.',
          'Rond Den Dolder komen er de komende jaren woningen bij. Nieuwe bewoners hebben nog geen vaste elektricien en zoeken op wat ze nodig hebben, zoals een laadpaal of extra groepen. Werk je daar, dan krijgt Den Dolder een eigen pagina.',
        ],
      },
      {
        h: 'Een aanvraag met een foto van de meterkast',
        p: [
          'Klanten in Zeist vragen vaak meer dan één offerte op. Wie het eerst een duidelijk antwoord geeft, heeft een voorsprong. Dat begint bij het formulier: bouwjaar van het huis, wat er moet gebeuren en een foto van de meterkast. Op die foto zie je vaak al hoeveel groepen er zijn en wat voor kast het is.',
          'Daarnaast laten we je erkenningen zien, en foto\'s van kasten die je zelf hebt opgeleverd. Een strak afgewerkte meterkast zegt meer dan een lijst met diensten. Kom je veel in Huis ter Heide, Austerlitz of Bosch en Duin, dan krijgen die kernen een eigen pagina, want daar zoekt men op de eigen naam.',
        ],
      },
    ],
    faq: [
      {
        q: 'Waarom vraagt het formulier om een foto van de meterkast?',
        a: 'Omdat je daarmee veel ziet zonder langs te gaan: het aantal groepen, het soort kast en of er aardlekschakelaars zijn. Zo kun je sneller een eerste antwoord geven, en weet je bij een bezoek al wat je meeneemt. De foto is niet verplicht; een klant die hem niet kan maken, vult de rest in.',
      },
      {
        q: 'Hoe laat ik zien dat ik ervaring heb met oudere huizen?',
        a: 'Met projecten. Per klus een korte beschrijving: het soort woning, wat je aantrof en wat je deed, met een foto ervoor en erna. Zonder adres; de wijk of kern is genoeg. Een paar van zulke projecten overtuigen meer dan een algemene tekst.',
      },
      {
        q: 'Kan ik laten zien dat ik samenwerk met een warmtepompinstallateur of aannemer?',
        a: 'Ja. Bij verbouwingen en verduurzaming werk je vaak met anderen samen, en dat mag een klant zien. Het past op je projectpagina\'s of op de pagina over verduurzaming. Noem alleen partijen die het goed vinden dat hun naam erop staat.',
      },
    ],
  },

  'bunschoten-spakenburg/dakdekkers': {
    title: 'Dakdekker in Bunschoten-Spakenburg: meer dan via via',
    description:
      'Dakdekker in Bunschoten-Spakenburg? Een site die je naam bevestigt, platte daken van bedrijfspanden apart laat zien en na een storm direct een belknop toont.',
    intro:
      'In Bunschoten-Spakenburg komt een dakdekker vaak via familie, buren of de kerk aan zijn werk. Dat netwerk is sterk, maar het heeft een grens. Nieuwe bewoners, bedrijven met een plat dak en klanten in Amersfoort-Noord kennen je naam niet. Zij zoeken in Google, en daar moet je site vertellen wat je netwerk al weet.',
    secties: [
      {
        h: 'Je naam is bekend, je site moet hem bevestigen',
        p: [
          'Wie je naam van een buurman hoort, zoekt je daarna toch even op. Hij wil zien wat je doet, of je ook platte daken doet en hoe hij je bereikt. Vindt hij een site van jaren oud, of alleen een telefoonnummer, dan belt hij misschien de tweede naam die hij hoorde.',
          'Een nieuwe site hoeft niet groot te zijn. Een pagina per soort werk: pannendak, plat dak, dakgoten, isolatie en dakkapellen als je die doet. Foto\'s van daken die je zelf hebt gedaan, en je telefoonnummer bovenaan. Zet beide plaatsnamen in je teksten, dan vindt men je ook als iemand op Spakenburg zoekt terwijl jij in Bunschoten zit.',
        ],
      },
      {
        h: 'Platte daken op bedrijfspanden',
        p: [
          'Er zitten hier veel bedrijven in bouw, installatie, transport en handel. Hun hallen en loodsen hebben vaak een plat dak, en dat vraagt onderhoud, reparatie en op den duur vervanging. Een bedrijfseigenaar zoekt anders dan een particulier. Hij wil weten met welke dakbedekking je werkt, of je een onderhoudscontract aanbiedt en of je kunt werken zonder dat zijn bedrijf stilligt.',
          'Daarom krijgt zakelijk werk een eigen pagina, met een formulier waarin hij het soort pand, de grootte van het dak en de gewenste periode invult. Projectfoto\'s van bedrijfsdaken laten zien dat je dat werk aankunt. Zo\'n aanvraag komt dan niet tussen de vragen over een losse dakpan terecht.',
        ],
      },
      {
        h: 'Na een storm, en in de maanden erna',
        p: [
          'Na een storm wil iedereen tegelijk een dakdekker. Dan helpt een spoedknop bovenaan de site, plus een WhatsApp-knop waarmee iemand meteen foto\'s van de schade stuurt. Een korte pagina met wat iemand zelf kan doen tot je er bent, neemt een deel van de paniek weg en geeft jou tijd om te plannen.',
          'Na zo\'n piek komt het rustige werk: dakgoten, renovatie, isolatie. Een bericht op je Google Bedrijfsprofiel met foto\'s van recent werk houdt je in beeld bij wie zijn dak dit jaar wil laten doen, in Bunschoten, Spakenburg en Eemdijk.',
          'Zoek je zelf een dakdekker of leerling erbij, dan komt er een vacaturepagina met een kort sollicitatieformulier. Ook daar geldt: wie je bedrijf nog niet kent, kijkt eerst op je site.',
        ],
      },
    ],
    faq: [
      {
        q: 'Ik krijg genoeg werk via via. Waarom een nieuwe site?',
        a: 'Omdat ook wie via via komt, je eerst opzoekt. Een verzorgde site bevestigt wat hij over je hoorde. En als het netwerk een keer minder oplevert, of je meer zakelijk werk wilt, heb je een tweede bron die al klaarstaat.',
      },
      {
        q: 'Zet ik Bunschoten of Spakenburg op mijn site?',
        a: 'Allebei. Mensen zoeken op beide namen, en op Eemdijk. Je Google Bedrijfsprofiel staat op je echte adres, dat kies je niet. Op de site gebruiken we beide namen op een natuurlijke manier in titels en teksten, zodat je op allebei gevonden kunt worden.',
      },
      {
        q: 'Kunnen klanten foto\'s van hun dak meesturen?',
        a: 'Ja. Het aanvraagformulier heeft een veld voor foto\'s, en via de WhatsApp-knop kan het ook. Met een paar foto\'s van de schade of de dakgoot zie je vaak al wat je mee moet nemen, of dat het eerst een opname wordt.',
      },
    ],
  },
};
