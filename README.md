# SIENTO – Hem & Inredning

## Projektbeskrivning

SIENTO är en responsiv webbshop för möbler och heminredning. Projektet har utvecklats som en del av kursen Grundläggande JavaScript på Teknikhögskolan i Lund.

Syftet med projektet är att skapa en användarvänlig shoppingupplevelse där besökare kan utforska produkter, filtrera och sortera produktutbudet, hantera en varukorg och genomföra en simulerad beställning.

Produktinformationen hämtas dynamiskt från DummyJSON Products API.

## Funktioner

Webbshoppen innehåller följande funktioner:

- Dynamisk hämtning och visning av produkter från ett externt API.
- Filtrering av produkter efter kategori.
- Sortering efter pris, från lägst till högst och högst till lägst.
- Alfabetisk sortering av produkter efter namn.
- Möjlighet att lägga till produkter i varukorgen.
- Möjlighet att öka och minska antalet produkter.
- Möjlighet att ta bort enskilda produkter från varukorgen.
- Automatisk beräkning och uppdatering av totalsumman.
- Beställningsbekräftelse när en beställning genomförs.
- Automatisk hero-slider med möjlighet att navigera mellan bilder.
- Responsiv design för mobiltelefoner, surfplattor och datorer.
- Laddningsindikator och felmeddelanden vid problem med API-anrop.

## Tekniker

Projektet är utvecklat med följande tekniker:

- HTML5 – Webbplatsens struktur och innehåll.
- CSS3 – Design, layout, responsivitet och animationer.
- Vanilla JavaScript – Funktionalitet, interaktioner och hantering av produktdata.
- DummyJSON Products API – Extern datakälla för produktinformationen.
- Font Awesome – Ikoner för navigering och varukorg.
- Git och GitHub – Versionshantering.

## Projektstruktur

Projektet består av följande filer:

SIENTO/
│
├── index.html
├── style.css
├── app.js
├── README.md
│
└── images/
    ├── about-us.jpeg
    ├── hero-1.png
    ├── hero-2.png
    └── hero-3.png

### Filernas ansvar

- index.html: Innehåller webbplatsens HTML-struktur och olika sektioner.
- style.css: Hanterar webbplatsens utseende, färger, layout och responsiva anpassning.
- app.js: Hanterar API-anrop, produktvisning, filtrering, sortering, varukorg och användarinteraktioner.
- README.md: Innehåller projektbeskrivning, instruktioner och dokumentation.

## Kom igång

För att köra projektet lokalt:

1. Klona projektets GitHub-repository.
2. Öppna projektmappen i Visual Studio Code.
3. Starta projektet med exempelvis tillägget Live Server.
4. Öppna webbplatsen i webbläsaren.

Projektet kräver ingen installation av externa JavaScript-paket eller någon backend för att köras.

## API och datahantering

Projektet använder DummyJSON Products API för att hämta produktinformation.

API-adress:
https://dummyjson.com/products

Produktinformationen hämtas med fetch() och async/await. API-svaret omvandlas till JavaScript-data med response.json().

Produkterna lagras i en array och används för att visa, filtrera och sortera produktutbudet.

## Tekniska val och motiveringar

### Vanilla JavaScript

Vanilla JavaScript har valts för att utveckla projektet utan externa JavaScript-ramverk. Det ger möjlighet att arbeta direkt med JavaScripts grundläggande funktioner, DOM-manipulation, arrayer, objekt och händelsehantering.

### Async/await och felhantering

Async/await används för att hantera det asynkrona API-anropet på ett tydligt och lättläst sätt.

Try/catch används för att fånga upp eventuella fel, medan response.ok kontrollerar om HTTP-förfrågan lyckades.

En laddningsindikator och begripliga felmeddelanden ger användaren återkoppling under processen.

### Array-metoder

JavaScripts inbyggda array-metoder används för att hantera produktinformationen:

- find(): Hittar en specifik produkt genom dess ID.
- filter(): Filtrerar produkter efter kategori och används även för att ta bort produkter från varukorgen.
- forEach(): Går igenom produkter för att rendera produktkort och beräkna information i varukorgen.
- sort(): Sorterar produkter efter pris eller produktnamn.

### Hantering av originaldata

Spread operator (...) används för att skapa en kopia av produktarrayen innan sortering.

Detta gör att den ursprungliga produktdatan från API:et inte förändras när användaren sorterar produkterna.

### Event delegation

Event delegation används för dynamiskt skapade produkt- och varukorgsknappar. Genom att placera en event listener på ett gemensamt förälderelement kan flera knappar hanteras utan att varje knapp behöver en egen event listener.

## Avgränsningar

Projektet är en frontendbaserad webbshop. Beställningsfunktionen är simulerad och innebär inte någon faktisk betalning eller orderhantering via en server.

Produktinformationen hämtas från ett externt API och varukorgen hanteras i webbläsaren under den aktuella sessionen.

## Framtida utvecklingsmöjligheter

Projektet kan vidareutvecklas med exempelvis:

- Backend och databas för produkter och beställningar.
- Användarkonton och inloggning.
- Möjlighet att spara favoriter.
- Faktisk orderhantering och betalningslösning.
- Lagring av varukorgen mellan besök.

## Användning av AI

AI-verktyg har använts som stöd under utvecklingsprocessen för att få hjälp med felsökning, förståelse av JavaScript och förbättring av kodens struktur.

Förslag från AI har granskats, testats och anpassats utifrån projektets krav. All kod har gåtts igenom för att säkerställa att funktionerna fungerar som förväntat och att jag själv kan förklara de tekniska lösningarna.

AI har fungerat som ett hjälpmedel i lärandet och inte som en ersättning för eget arbete.

## Författare

Utvecklat individuellt som en del av kursen Grundläggande JavaScript vid Teknikhögskolan i Lund.

Projekt: SIENTO – Hem & Inredning
År: 2026–2027