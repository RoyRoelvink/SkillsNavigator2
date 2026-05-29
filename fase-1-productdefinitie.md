# Fase 1 - Productdefinitie

## 1. Werknaam

Voorlopige werknaam: **SkillsNavigator**

De naam sluit aan op de bestaande Power Apps-oplossing en dekt beter de toekomstige breedte dan alleen "vlootschouw". Het product gaat uiteindelijk niet alleen over beoordelen, maar over inzicht in mensen, skills, teams, opgaven en capaciteit.

## 2. Productvisie

SkillsNavigator wordt een SaaS-app voor Nederlandse organisaties die beter willen sturen op talent, skills, inzetbaarheid en teamvorming.

De applicatie helpt organisaties om:

- medewerkers overzichtelijk vast te leggen;
- vlootschouwresultaten gestructureerd bij te houden;
- benodigde skills per functie, afdeling, project of opgave te bepalen;
- aanwezige skills van medewerkers te scoren;
- verschillen tussen benodigde en beschikbare skills zichtbaar te maken;
- passende medewerkers of teams voor projecten en opgaven te vinden;
- later ook capaciteit en beschikbaarheid mee te nemen.

De eerste versie richt zich op praktische bruikbaarheid voor Nederlandse klanten. Europese hosting, Europese AI-opties en datasoevereiniteit zijn waardevolle pluspunten, maar mogen de eerste productontwikkeling niet onnodig ingewikkeld of duur maken.

## 3. Positionering

### Kernpositie

SkillsNavigator is een privacybewuste HR- en workforce-planning applicatie voor organisaties die strategisch willen werken met skills, potentieel en inzetbaarheid.

### Niet positioneren als

- generiek HRM-systeem;
- volledig personeelsinformatiesysteem;
- klassiek performance-managementsysteem;
- zware enterprise workforce-suite;
- alleen een vlootschouwtool.

### Wel positioneren als

- aanvulling op bestaande HR-systemen;
- praktisch instrument voor strategische personeelsplanning;
- skills- en teammatchinglaag bovenop bestaande medewerkerdata;
- hulpmiddel voor leidinggevenden, HR en project-/programmamanagers.

## 4. Eerste markt

De eerste markt is Nederland.

Waarschijnlijke eerste klanttypen:

- gemeenten;
- adviesbureaus;
- zorgorganisaties;
- onderwijsinstellingen;
- grotere MKB-organisaties;
- uitvoeringsorganisaties;
- project- en programmaorganisaties.

Deze organisaties hebben vaak behoefte aan inzicht in talent en capaciteit, maar beschikken niet altijd over een flexibel systeem waarin functies, opgaven, skills, vlootschouw en teamvorming samenkomen.

## 5. Primaire gebruikers

### HR-adviseur

Wil inzicht in talent, skills, ontwikkelbehoefte, bezetting en organisatiebrede patronen.

Belangrijkste taken:

- medewerkers beheren of importeren;
- skillkaarten beheren;
- analyses bekijken;
- vlootschouwprocessen ondersteunen;
- rapportages maken.

### Leidinggevende

Wil medewerkers beoordelen, ontwikkelen en inzetten.

Belangrijkste taken:

- vlootschouw invullen;
- skillscan invullen of controleren;
- ontwikkeling per medewerker bekijken;
- team- of afdelingsbeeld bekijken.

### Projectleider / programmamanager

Wil weten welke mensen passen bij een project, opgave of team.

Belangrijkste taken:

- benodigde skills voor project/opgave vastleggen;
- kandidaatmedewerkers bekijken;
- teamvoorstellen vergelijken;
- ontbrekende skills herkennen.

### Beheerder klantomgeving

Wil de klantomgeving betrouwbaar inrichten en beheren.

Belangrijkste taken:

- gebruikers beheren;
- rollen toekennen;
- instellingen beheren;
- imports uitvoeren;
- datakwaliteit bewaken.

### Medewerker

Niet noodzakelijk in de MVP. Later kan de medewerker zelf skills controleren, self-assessments invullen of ontwikkelwensen vastleggen.

Advies: medewerkerportaal voorbereiden in het datamodel, maar niet bouwen in de eerste MVP.

## 6. Productprincipes

1. **Praktisch boven theoretisch**
   De applicatie moet snel bruikbaar zijn voor HR en leidinggevenden. Geen zware implementatietrajecten als uitgangspunt.

2. **IDs boven tekstmatches**
   Medewerkers, functies, afdelingen, projecten, opgaven en skills krijgen vaste IDs. Namen mogen wijzigen zonder historische data te breken.

3. **Uitlegbare matching**
   Team- en kandidaatsuggesties moeten uitlegbaar zijn. Een gebruiker moet kunnen zien waarom iemand wel of niet past.

4. **AI ondersteunt, beslist niet**
   AI mag suggesties doen voor skills, beschrijvingen en projectprofielen. De gebruiker kiest en bevestigt.

5. **Klantdata gescheiden per tenant**
   Elke klant heeft gescheiden data. Multi-tenancy is vanaf de start onderdeel van het ontwerp.

6. **Microsoft-vriendelijk, niet Microsoft-afhankelijk**
   Microsoft-login moet mogelijk zijn, maar niet verplicht. De applicatie moet ook met e-mail/wachtwoord of een andere identity provider kunnen werken.

7. **Europees/privacybewust waar zinvol**
   Europese hosting en Europese AI-aanbieders zijn sterke opties, maar kwaliteit, beheerbaarheid, kosten en ontwikkelsnelheid blijven leidend.

8. **Configuratie zonder maatwerk-chaos**
   Klanten mogen instellingen aanpassen, maar de kernprocessen blijven productgestuurd. Geen aparte codebase per klant.

## 7. MVP-doel

Het doel van de MVP is bewijzen dat klanten waarde halen uit de combinatie van:

- medewerkers;
- functies en afdelingen;
- skills;
- skillkaarten;
- skillscans;
- vlootschouw;
- eenvoudige matching.

De MVP hoeft nog geen complete capaciteitsplanning of volwassen AI-engine te bevatten.

## 8. MVP-functionaliteit

### 8.1 Klantomgeving

Elke klant krijgt een eigen omgeving.

Minimaal nodig:

- klantnaam;
- actieve/inactieve status;
- gebruikers;
- rollen;
- basisinstellingen;
- eigen data.

### 8.2 Gebruikers en rollen

Minimaal:

- beheerder;
- HR/gebruiker met brede rechten;
- leidinggevende;
- project-/opgavegebruiker;
- kijker/rapportagegebruiker.

Microsoft-login wordt ondersteund als optie, maar niet als enige loginmethode.

### 8.3 Medewerkers

Medewerkers kunnen worden:

- toegevoegd;
- gewijzigd;
- gedeactiveerd;
- geïmporteerd via Excel/CSV;
- gekoppeld aan functie, afdeling en leidinggevende.

MVP-velden:

- naam;
- e-mailadres;
- functie;
- afdeling;
- leidinggevende;
- actief/inactief;
- FTE of contracturen;
- startdatum optioneel;
- externe sleutel voor import optioneel.

### 8.4 Organisatiestructuur

Minimaal:

- afdelingen;
- functies;
- leidinggevende-relaties.

Projecten en opgaven worden in de MVP ondersteund als objecten waarvoor een skillkaart kan worden gemaakt, maar capaciteitsplanning blijft beperkt.

### 8.5 Skillbibliotheek

Skills kunnen komen uit:

- handmatige invoer;
- import;
- ESCO of vergelijkbare bron;
- AI-suggestie.

Elke skill heeft minimaal:

- naam;
- omschrijving optioneel;
- categorie optioneel;
- bron;
- status actief/inactief;
- tenant-specifiek of algemeen;
- eventuele synoniemen.

Belangrijk: een skill is een eigen entiteit met `skill_id`. Skillnamen zijn niet de koppelsleutel.

### 8.6 Skillkaarten

Een skillkaart beschrijft welke skills nodig zijn voor:

- functie;
- afdeling;
- project;
- opgave.

Per skill op een skillkaart:

- gewenste score/niveau;
- belang of weging;
- verplicht of wenselijk;
- toelichting optioneel.

AI mag suggesties doen, maar de gebruiker kiest wat wordt toegevoegd.

### 8.7 Skillscan

Een skillscan legt vast hoe een medewerker scoort op skills.

MVP:

- medewerker kiezen;
- basis kiezen: functie, afdeling, project of opgave;
- relevante skills tonen;
- score 1 invullen, bijvoorbeeld huidig niveau;
- score 2 invullen, bijvoorbeeld ontwikkelpotentieel;
- toelichting toevoegen;
- datum vastleggen.

Meerdere scans in de tijd moeten direct ondersteund worden in het datamodel.

### 8.8 Vlootschouw

Per medewerker kunnen meerdere vlootschouwmomenten worden vastgelegd.

MVP:

- datum;
- presteren;
- potentieel;
- toelichting;
- beoordelaar;
- weergave per medewerker;
- overzicht per afdeling/functie.

### 8.9 Analyse

MVP-analyses:

- medewerkersoverzicht;
- skills per functie/afdeling/project/opgave;
- skillscore per medewerker;
- gemiddelde scores per skill;
- ontbrekende scores;
- vlootschouwmatrix;
- eenvoudige ontwikkeling in de tijd.

### 8.10 Eerste matching

Eerste versie van matching:

- kies project of opgave;
- lees benodigde skills uit skillkaart;
- vergelijk met beschikbare medewerkerskills;
- bereken eenvoudige matchscore;
- toon ontbrekende skills per medewerker;
- toon beste kandidaten.

Nog niet in MVP:

- optimale teamsamenstelling met constraints;
- beschikbaarheid per periode;
- scenario-optimalisatie;
- automatische AI-besluiten.

## 9. Buiten Scope Voor MVP

Bewust later:

- volledige capaciteitsplanning;
- verlof- en beschikbaarheidsintegraties;
- self-assessment door medewerkers;
- certificaten en bewijslast;
- complexe HR-integraties;
- volledige projectplanning;
- facturatie/licentiebeheer;
- white-labeling per klant;
- mobiele app;
- geavanceerde AI-agenten;
- automatische teamoptimalisatie met meerdere constraints.

## 10. Technische Randvoorwaarden Uit Fase 1

Deze productkeuzes leiden tot technische eisen:

- multi-tenant datamodel vanaf dag een;
- vaste IDs voor alle kernobjecten;
- auditlog voor wijzigingen in scores, skillkaarten en medewerkerdata;
- import/export via Excel/CSV;
- optionele Microsoft-login;
- alternatieve loginmethode naast Microsoft;
- backend-API als centrale plek voor logica;
- AI-aanroepen alleen via backend;
- rapportages gebaseerd op databasequeries, niet op frontend-berekeningen;
- database geschikt voor relationele data en analyses: PostgreSQL is voorkeurskeuze.

## 11. Europese Aanbieders En Praktische Keuze

Europees is wenselijk, maar geen harde eis. Daarom hanteren we drie niveaus:

### Niveau A - Europees waar mogelijk

Gebruik een Europese cloudprovider zoals Scaleway, OVHcloud, Exoscale, IONOS of STACKIT voor hosting, PostgreSQL en object storage.

Voordeel:

- sterk privacy- en datasoevereiniteitsverhaal;
- aantrekkelijk voor Nederlandse publieke en semi-publieke klanten;
- minder afhankelijkheid van Amerikaanse hyperscalers.

Nadeel:

- soms minder volwassen platformdiensten;
- minder standaardkennis in de markt;
- minder directe integratie met Microsoft-klanten.

### Niveau B - Microsoft-vriendelijk

Gebruik Azure voor hosting en database, met EU-regio en EU Data Boundary waar relevant.

Voordeel:

- sluit goed aan bij Nederlandse organisaties;
- Microsoft-login eenvoudig;
- veel kennis beschikbaar;
- Power BI-integratie sterk.

Nadeel:

- Microsoft is geen Europese aanbieder;
- mogelijk duurder;
- grotere vendor lock-in.

### Niveau C - Cloud-portable product

Bouw de applicatie zo dat deze op meerdere omgevingen kan draaien:

- containerized backend;
- PostgreSQL;
- object storage met S3-compatibele interface;
- identity via OpenID Connect;
- AI-provider via abstractielaag.

Advies: **Niveau C als architectuurprincipe**, met bij de eerste deployment keuze tussen Azure of een Europese provider.

## 12. Advies Voor Eerste Bouwkeuze

Aanbevolen start:

- Next.js frontend;
- backend API in .NET of NestJS;
- PostgreSQL;
- object storage via S3-compatible interface;
- authentication via OpenID Connect;
- Microsoft-login optioneel via Entra ID;
- gewone login of externe identity provider daarnaast mogelijk;
- AI-provider verwisselbaar maken.

De applicatie blijft daardoor verkoopbaar aan Microsoft-georiënteerde klanten, maar kan ook Europees/soeverein worden uitgerold.

## 13. Belangrijkste Risico's

### Productrisico

De scope kan snel te breed worden. Vlootschouw, skills, matching en capaciteit zijn ieder op zichzelf al grote thema's.

Mitigatie: MVP beperken tot medewerkerbeheer, skillkaarten, skillscan, vlootschouw, analyse en eenvoudige matching.

### Datakwaliteitsrisico

Skills, functies en afdelingen kunnen vervuilen door dubbele namen of vrije invoer.

Mitigatie: centrale entiteiten, synoniemen, validatie en beheerflows.

### Adoptierisico

Leidinggevenden willen niet te veel administratie.

Mitigatie: invoerschermen moeten snel, overzichtelijk en herbruikbaar zijn.

### AI-risico

AI-output kan inconsistent, onvolledig of onjuist zijn.

Mitigatie: AI alleen als suggestielaag, nooit als automatische waarheid.

### Technisch risico

Te vroeg kiezen voor zware infrastructuur kan vertragen.

Mitigatie: cloud-portable ontwerp, maar eenvoudige eerste deployment.

### Commercieel risico

Klanten kunnen dit vergelijken met bestaande HR-systemen.

Mitigatie: positioneren als aanvullende skills- en matchinglaag, niet als HRM-vervanger.

## 14. Open Beslissingen

Deze beslissingen moeten in of direct na fase 1 worden genomen:

1. Definitieve productnaam: SkillsNavigator houden of nieuwe naam kiezen?
2. Wordt self-assessment onderdeel van MVP of versie 2?
3. Welke twee scores gebruikt de skillscan standaard?
4. Welke vlootschouwschaal wordt standaard gebruikt?
5. Moeten klanten eigen scorelabels kunnen configureren?
6. Wordt project/opgave in MVP één generiek object of twee aparte objecten?
7. Moet de eerste versie al Power BI-export ondersteunen?
8. Startdeployment: Azure of Europese provider?
9. Welke AI-provider gebruiken we eerst voor skillvoorstellen?

## 15. Aanbevolen Beslissingen

Voor de eerste versie:

- productnaam voorlopig SkillsNavigator;
- self-assessment uit MVP;
- skillscan met twee standaard scores: huidig niveau en ontwikkelpotentieel;
- vlootschouw met presteren en potentieel, schaal 1 tot 5;
- scorelabels beperkt configureerbaar per klant;
- project en opgave als generiek object: `work_item` of `assignment`;
- Power BI-export niet in MVP, wel CSV/Excel-export;
- startdeployment afhankelijk van klantgesprek: Azure voor snelheid bij Microsoft-klanten, Europese provider als privacypositionering belangrijker is;
- AI-provider via abstractielaag, eerste implementatie met de provider die beste balans geeft tussen kwaliteit, kosten en data-afspraken.

## 16. Fase 1 Resultaat

Na fase 1 ligt vast:

- voor wie het product is;
- welke waarde het levert;
- wat wel en niet in de MVP zit;
- welke gebruikersrollen nodig zijn;
- welke technische randvoorwaarden uit de productkeuzes volgen;
- hoe Europees/privacybewust wordt meegenomen zonder harde beperking;
- welke beslissingen nog openstaan.

Volgende fase: **functioneel ontwerp**.

Daarin werken we de hoofdprocessen uit in concrete schermen, user stories en acceptatiecriteria.
