# Fase 2 - Functioneel ontwerp MVP

## 1. Doel van deze fase

Dit document vertaalt de productdefinitie uit fase 1 naar een concreet functioneel ontwerp voor de MVP van SkillsNavigator.

Het doel is om vast te leggen:

- welke modules de MVP bevat;
- welke schermen nodig zijn;
- welke hoofdprocessen ondersteund worden;
- welke rollen wat mogen doen;
- welke user stories prioriteit hebben;
- welke acceptatiecriteria gelden voor de eerste bouwversie.

Dit is nog geen technisch datamodel en nog geen visueel UI-ontwerp. Het is de functionele kapstok voor fase 3 en de eerste ontwikkelbacklog.

## 2. Functionele uitgangspunten

De MVP richt zich op Nederlandse organisaties en ondersteunt de volgende kernprocessen:

1. Klantomgeving en gebruikers beheren.
2. Medewerkers beheren en importeren.
3. Functies, afdelingen en opgaven beheren.
4. Skills beheren.
5. Skillkaarten maken.
6. Skillscans invullen.
7. Vlootschouw invullen.
8. Analyses bekijken.
9. Medewerkers matchen op een project of opgave.

Belangrijke ontwerpkeuzes:

- De applicatie gebruikt vaste objecten en IDs, geen tekstmatches als koppeling.
- Microsoft-login is optioneel.
- Medewerker-selfservice valt buiten de MVP.
- AI is alleen ondersteunend bij skillvoorstellen.
- Capaciteitsmanagement wordt voorbereid, maar niet volledig gebouwd.
- Rapportages zijn eerst ingebouwd in de app, met export naar Excel/CSV.

## 3. Hoofdnavigatie

De MVP krijgt een eenvoudige hoofdnavigatie:

1. Dashboard
2. Medewerkers
3. Organisatie
4. Skills
5. Skillkaarten
6. Skillscans
7. Vlootschouw
8. Matching
9. Rapportages
10. Beheer

Niet elke rol ziet alle onderdelen.

## 4. Rollen en rechten

### 4.1 Beheerder

Mag:

- klantinstellingen beheren;
- gebruikers beheren;
- rollen toekennen;
- imports uitvoeren;
- alle data bekijken en wijzigen;
- auditlog bekijken.

### 4.2 HR-gebruiker

Mag:

- medewerkers beheren;
- functies en afdelingen beheren;
- skillbibliotheek beheren;
- skillkaarten beheren;
- skillscans bekijken en invullen;
- vlootschouw bekijken en invullen;
- rapportages bekijken;
- matching gebruiken.

### 4.3 Leidinggevende

Mag:

- eigen medewerkers bekijken;
- skillscans voor eigen medewerkers invullen;
- vlootschouw voor eigen medewerkers invullen;
- team- en afdelingsrapportages bekijken;
- matching bekijken indien toegestaan.

### 4.4 Project-/opgavegebruiker

Mag:

- projecten/opgaven bekijken en beheren;
- benodigde skills voor project/opgave vastleggen;
- matching uitvoeren;
- kandidaatmedewerkers bekijken volgens rechten.

### 4.5 Kijker

Mag:

- dashboards en rapportages bekijken;
- geen gegevens wijzigen.

## 5. Modules en schermen

## 5.1 Dashboard

### Doel

Snel overzicht geven van de status van medewerkers, skills, scans, vlootschouw en matching.

### Scherm: Dashboard

Toont:

- aantal actieve medewerkers;
- aantal functies;
- aantal afdelingen;
- aantal skills;
- aantal skillkaarten;
- aantal medewerkers zonder recente skillscan;
- aantal medewerkers zonder recente vlootschouw;
- recente wijzigingen;
- snelle acties.

Snelle acties:

- medewerker toevoegen;
- skillkaart maken;
- skillscan starten;
- vlootschouw invullen;
- matching starten.

### Acceptatiecriteria

- Gebruiker ziet alleen data waarvoor die rechten heeft.
- Dashboard laadt zonder handmatige filters.
- Dashboard toont waarschuwingen voor ontbrekende scans of ontbrekende skillkaarten.

## 5.2 Medewerkers

### Doel

Medewerkers beheren als centrale basis voor skills, vlootschouw en matching.

### Scherm: Medewerkersoverzicht

Toont tabel met:

- naam;
- e-mailadres;
- functie;
- afdeling;
- leidinggevende;
- FTE/contracturen;
- status;
- laatste skillscan;
- laatste vlootschouw.

Filters:

- zoeken op naam/e-mail;
- functie;
- afdeling;
- leidinggevende;
- status actief/inactief;
- ontbrekende skillscan;
- ontbrekende vlootschouw.

Acties:

- medewerker toevoegen;
- medewerker openen;
- importeren;
- exporteren;
- deactiveren.

### Scherm: Medewerkerdetail

Tabs:

- Profiel
- Skills
- Skillscans
- Vlootschouw
- Matching
- Historie

Profiel toont:

- basisgegevens;
- functie;
- afdeling;
- leidinggevende;
- FTE/contracturen;
- status.

Skills toont:

- huidige bekende skillbeoordelingen;
- datum laatste beoordeling;
- scores;
- bron.

Skillscans toont:

- eerdere scanmomenten;
- scores per skill;
- toelichtingen.

Vlootschouw toont:

- presteren/potentieel per datum;
- toelichtingen;
- trend.

Matching toont:

- projecten/opgaven waar medewerker goed op past;
- ontbrekende skills per project/opgave.

Historie toont:

- belangrijke wijzigingen;
- wie heeft gewijzigd;
- wanneer.

### Scherm: Medewerker toevoegen/bewerken

Velden:

- naam;
- e-mailadres;
- functie;
- afdeling;
- leidinggevende;
- FTE/contracturen;
- status;
- externe sleutel optioneel.

Gedrag:

- functie en afdeling worden gekozen uit bestaande lijsten;
- nieuwe functie/afdeling toevoegen kan via apart beheerproces of snelle toevoeging met bevestiging;
- dubbele e-mailadressen worden voorkomen;
- deactiveren heeft voorkeur boven verwijderen.

### Scherm: Medewerkers importeren

Ondersteunt:

- Excel/CSV upload;
- kolommen mappen;
- preview;
- validatie;
- foutmeldingen;
- import uitvoeren;
- importlog downloaden.

### User stories

- Als HR-gebruiker wil ik medewerkers kunnen importeren, zodat ik niet alles handmatig hoef in te voeren.
- Als leidinggevende wil ik mijn eigen medewerkers kunnen zien, zodat ik scans en vlootschouw kan invullen.
- Als beheerder wil ik medewerkers kunnen deactiveren, zodat historische data behouden blijft.

### Acceptatiecriteria

- Een medewerker kan niet zonder naam worden opgeslagen.
- E-mailadres moet uniek zijn binnen een klantomgeving indien ingevuld.
- Deactiveren verwijdert geen skillscans of vlootschouwresultaten.
- Import toont fouten voordat gegevens definitief worden opgeslagen.

## 5.3 Organisatie

### Doel

Functies, afdelingen en projecten/opgaven beheren als objecten waaraan skillkaarten gekoppeld kunnen worden.

### Scherm: Functies

Toont:

- functienaam;
- omschrijving;
- aantal medewerkers;
- wel/geen skillkaart;
- status.

Acties:

- functie toevoegen;
- functie bewerken;
- skillkaart openen;
- functie deactiveren.

### Scherm: Afdelingen

Toont:

- afdelingsnaam;
- omschrijving;
- aantal medewerkers;
- leidinggevende optioneel;
- wel/geen skillkaart;
- status.

### Scherm: Projecten en opgaven

In de MVP behandelen we project en opgave als één generiek object: **opgave/project**.

Velden:

- naam;
- type: project of opgave;
- omschrijving;
- eigenaar;
- startdatum optioneel;
- einddatum optioneel;
- status;
- skillkaartstatus.

Acties:

- project/opgave toevoegen;
- skillkaart maken;
- matching starten.

### User stories

- Als HR-gebruiker wil ik functies beheren, zodat skillkaarten aan functies gekoppeld kunnen worden.
- Als projectleider wil ik een opgave kunnen vastleggen, zodat ik benodigde skills kan bepalen.
- Als gebruiker wil ik zien welke functies nog geen skillkaart hebben, zodat ik gericht kan aanvullen.

### Acceptatiecriteria

- Functies, afdelingen en projecten/opgaven hebben eigen IDs.
- Namen mogen gewijzigd worden zonder gekoppelde data te verliezen.
- Een object kan gedeactiveerd worden zonder historische data te verwijderen.

## 5.4 Skills

### Doel

Een centrale skillbibliotheek beheren die gebruikt wordt in skillkaarten, skillscans en matching.

### Scherm: Skillbibliotheek

Toont:

- skillnaam;
- categorie;
- bron;
- status;
- aantal skillkaarten waarin gebruikt;
- aantal medewerkers met score.

Filters:

- zoeken;
- categorie;
- bron;
- status;
- ongebruikte skills;
- mogelijke duplicaten.

Acties:

- skill toevoegen;
- skill bewerken;
- skill samenvoegen;
- synoniem toevoegen;
- skill deactiveren.

### Scherm: Skilldetail

Toont:

- naam;
- omschrijving;
- categorie;
- bron;
- synoniemen;
- gekoppelde skillkaarten;
- medewerkers met score;
- wijzigingshistorie.

### Scherm: Skill toevoegen/bewerken

Velden:

- naam;
- omschrijving;
- categorie;
- bron;
- synoniemen;
- status.

Gedrag:

- bij invoer wordt gecontroleerd op mogelijke duplicaten;
- skill verwijderen is niet toegestaan als er historische koppelingen zijn;
- samenvoegen kan later als beheeractie.

### User stories

- Als HR-gebruiker wil ik skills centraal beheren, zodat dezelfde skill niet meerdere keren ontstaat.
- Als beheerder wil ik mogelijke duplicaten kunnen zien, zodat de skillbibliotheek schoon blijft.
- Als gebruiker wil ik synoniemen kunnen vastleggen, zodat verschillende termen naar dezelfde skill kunnen verwijzen.

### Acceptatiecriteria

- Een skillnaam moet uniek zijn binnen de actieve skillbibliotheek van een klant, tenzij bewust als synoniem vastgelegd.
- De app gebruikt `skill_id` voor koppelingen.
- Een gebruikte skill kan niet hard verwijderd worden.

## 5.5 Skillkaarten

### Doel

Benodigde skills vastleggen voor functie, afdeling, project of opgave.

### Scherm: Skillkaartenoverzicht

Toont:

- naam object;
- type: functie, afdeling, project/opgave;
- aantal gekoppelde skills;
- laatst gewijzigd;
- eigenaar;
- status.

Filters:

- type;
- status;
- ontbrekende skills;
- laatst gewijzigd;

Acties:

- skillkaart openen;
- nieuwe skillkaart maken;
- kopiëren;
- exporteren.

### Scherm: Skillkaartdetail

Toont:

- gekoppeld object;
- omschrijving;
- lijst met benodigde skills;
- gewenste score;
- belang/weging;
- verplicht/wenselijk;
- toelichting;
- bron van toevoeging.

Acties:

- skill toevoegen uit bibliotheek;
- nieuwe skill toevoegen;
- AI-suggesties ophalen;
- skill verwijderen van kaart;
- gewenste score aanpassen;
- weging aanpassen;
- kaart publiceren/activeren.

### AI-suggestieflow

Stappen:

1. Gebruiker opent skillkaart.
2. Gebruiker klikt op AI-suggestie.
3. App stuurt naam, type en omschrijving naar backend.
4. AI geeft lijst met voorgestelde skills.
5. Gebruiker selecteert gewenste skills.
6. App controleert op bestaande skills en duplicaten.
7. Geselecteerde skills worden toegevoegd aan skillkaart.

### User stories

- Als HR-gebruiker wil ik een skillkaart voor een functie maken, zodat duidelijk is welke skills nodig zijn.
- Als projectleider wil ik een skillkaart voor een opgave maken, zodat matching mogelijk wordt.
- Als gebruiker wil ik AI-suggesties kunnen controleren voordat ze worden opgeslagen, zodat ik regie houd.

### Acceptatiecriteria

- Een skillkaart hoort altijd bij precies één object.
- Een skill kan maar één keer op dezelfde skillkaart staan.
- AI-suggesties worden nooit automatisch opgeslagen.
- Een skillkaart kan worden gebruikt voor skillscan en matching zodra deze actief is.

## 5.6 Skillscans

### Doel

Vastleggen hoe medewerkers scoren op relevante skills.

### Scherm: Skillscan starten

Gebruiker kiest:

- medewerker;
- basis: functie, afdeling, project/opgave;
- peildatum.

De app toont alleen actieve skillkaarten die bij de gekozen basis passen.

### Scherm: Skillscan invullen

Toont:

- medewerker;
- basis van scan;
- peildatum;
- lijst met skills;
- gewenste score;
- score huidig niveau;
- score ontwikkelpotentieel;
- toelichting.

Gedrag:

- bestaande scan van dezelfde datum kan worden bijgewerkt;
- nieuwe datum maakt nieuw scanmoment;
- onvolledige scans kunnen als concept worden opgeslagen;
- definitief maken bevriest het scanmoment voor rapportage.

### Scherm: Skillscanoverzicht

Toont:

- medewerker;
- basis;
- datum;
- status: concept/definitief;
- aantal gescoorde skills;
- beoordelaar.

Filters:

- medewerker;
- afdeling;
- functie;
- datum;
- status;
- ontbrekende scans.

### User stories

- Als leidinggevende wil ik een skillscan per medewerker kunnen invullen, zodat skillontwikkeling zichtbaar wordt.
- Als HR-gebruiker wil ik zien wie nog geen skillscan heeft, zodat ik opvolging kan organiseren.
- Als gebruiker wil ik scans op meerdere momenten kunnen bewaren, zodat ontwikkeling in de tijd zichtbaar wordt.

### Acceptatiecriteria

- Een skillscan verwijst naar medewerker, skillkaart en peildatum.
- Scores liggen standaard op schaal 1 tot 5.
- Toelichting is optioneel.
- Historische scans blijven behouden als een skillkaart later wijzigt.

## 5.7 Vlootschouw

### Doel

Presteren en potentieel per medewerker gestructureerd vastleggen.

### Scherm: Vlootschouw starten

Gebruiker kiest:

- medewerker;
- peildatum;
- eventueel cyclus/ronde.

### Scherm: Vlootschouw invullen

Velden:

- presteren;
- potentieel;
- toelichting;
- datum;
- beoordelaar;
- status concept/definitief.

### Scherm: Vlootschouwoverzicht

Weergaven:

- per medewerker;
- per afdeling;
- per functie;
- matrix presteren x potentieel;
- ontwikkeling in de tijd.

### User stories

- Als leidinggevende wil ik presteren en potentieel kunnen vastleggen, zodat talentbespreking gestructureerd gebeurt.
- Als HR-gebruiker wil ik een vlootschouwmatrix kunnen bekijken, zodat ik patronen per afdeling zie.
- Als gebruiker wil ik eerdere vlootschouwmomenten kunnen terugzien, zodat ontwikkeling zichtbaar wordt.

### Acceptatiecriteria

- Een medewerker kan meerdere vlootschouwmomenten hebben.
- Presteren en potentieel gebruiken standaard schaal 1 tot 5.
- Definitieve vlootschouwresultaten zijn alleen wijzigbaar door bevoegde rollen.
- Matrixfilters werken op afdeling, functie en datumperiode.

## 5.8 Matching

### Doel

Medewerkers vinden die passen bij de benodigde skills van een project of opgave.

### Scherm: Matching starten

Gebruiker kiest:

- project/opgave;
- eventueel afdeling/functie als filter;
- minimale matchscore optioneel.

### Scherm: Matchingresultaten

Toont per medewerker:

- matchscore;
- aantal benodigde skills aanwezig;
- ontbrekende verplichte skills;
- ontbrekende wenselijke skills;
- gemiddelde huidige score;
- gemiddelde ontwikkelpotentieel-score;
- toelichting waarom match wel/niet sterk is.

Acties:

- medewerkerdetail openen;
- kandidaat markeren;
- resultaten exporteren.

### Matchlogica MVP

Eenvoudige uitlegbare score:

- verplichte skills tellen zwaar;
- wenselijke skills tellen lichter;
- score huidig niveau wordt vergeleken met gewenste score;
- ontbrekende verplichte skill geeft forse aftrek;
- ontwikkelpotentieel kan als positief signaal worden getoond, maar niet automatisch zwaarder wegen dan huidig niveau.

### User stories

- Als projectleider wil ik kandidaten zien voor een opgave, zodat ik sneller een passend team kan samenstellen.
- Als HR-gebruiker wil ik ontbrekende skills zien, zodat ontwikkelbehoefte duidelijk wordt.
- Als gebruiker wil ik de matchscore kunnen verklaren, zodat ik de uitkomst vertrouw.

### Acceptatiecriteria

- Matching gebruikt alleen actieve medewerkers.
- Matching gebruikt de meest recente definitieve skillscan per medewerker en skill.
- De gebruiker ziet waarom een matchscore tot stand komt.
- Matching doet geen automatische plaatsing of besluitvorming.

## 5.9 Rapportages

### Doel

Inzicht geven in medewerkers, skills, scans, vlootschouw en matching.

### Schermen

Rapportages MVP:

- Medewerkers per functie/afdeling
- Skilldekking per functie/afdeling
- Ontbrekende skillscans
- Gemiddelde skillscore per skill
- Vlootschouwmatrix
- Vlootschouwontwikkeling per medewerker
- Matchingexport per project/opgave

Filters:

- afdeling;
- functie;
- periode;
- status;
- project/opgave.

Acties:

- export naar Excel/CSV;
- doorklikken naar detail.

### Acceptatiecriteria

- Rapportages respecteren rolrechten.
- Export bevat alleen data die de gebruiker mag zien.
- Cijfers worden berekend op definitieve records, tenzij expliciet anders gekozen.

## 5.10 Beheer

### Doel

Klantomgeving, gebruikers en instellingen beheren.

### Scherm: Gebruikersbeheer

Toont:

- naam;
- e-mail;
- loginmethode;
- rol;
- status;
- laatste login.

Acties:

- gebruiker uitnodigen;
- rol wijzigen;
- gebruiker deactiveren;
- Microsoft-login koppelen indien beschikbaar.

### Scherm: Rollen en rechten

MVP heeft vaste rollen. Fijnmazige rechten kunnen later.

### Scherm: Instellingen

Instellingen:

- klantnaam;
- scorelabels skillscan;
- scorelabels vlootschouw;
- standaard schaal 1 tot 5;
- Microsoft-login aan/uit;
- AI-suggesties aan/uit;
- export aan/uit.

### Scherm: Auditlog

Toont:

- wijziging;
- objecttype;
- gebruiker;
- datum/tijd;
- oude waarde waar relevant;
- nieuwe waarde waar relevant.

### Acceptatiecriteria

- Alleen beheerders kunnen gebruikers beheren.
- Belangrijke wijzigingen worden gelogd.
- Microsoft-login kan optioneel worden geactiveerd.

## 6. Hoofdprocessen

## 6.1 Medewerker toevoegen

Stappen:

1. Gebruiker opent Medewerkers.
2. Gebruiker kiest "Medewerker toevoegen".
3. Gebruiker vult basisgegevens in.
4. Gebruiker kiest bestaande functie en afdeling.
5. Gebruiker slaat op.
6. App valideert verplichte velden en uniek e-mailadres.
7. Medewerker verschijnt in overzicht.

## 6.2 Medewerkers importeren

Stappen:

1. Gebruiker opent import.
2. Gebruiker uploadt Excel/CSV.
3. App toont kolomherkenning.
4. Gebruiker corrigeert mapping.
5. App valideert rijen.
6. Gebruiker ziet fouten en waarschuwingen.
7. Gebruiker bevestigt import.
8. App maakt of wijzigt medewerkers.
9. Importlog wordt opgeslagen.

## 6.3 Skillkaart maken

Stappen:

1. Gebruiker kiest functie, afdeling of project/opgave.
2. Gebruiker opent of maakt skillkaart.
3. Gebruiker voegt skills toe uit bibliotheek.
4. Optioneel: gebruiker vraagt AI-suggesties.
5. Gebruiker selecteert voorgestelde skills.
6. Gebruiker stelt gewenste score en weging in.
7. Gebruiker activeert skillkaart.

## 6.4 Skillscan invullen

Stappen:

1. Gebruiker kiest medewerker.
2. Gebruiker kiest basis: functie, afdeling of project/opgave.
3. App haalt actieve skillkaart op.
4. App toont relevante skills.
5. Gebruiker vult scores en toelichting in.
6. Gebruiker slaat concept op of maakt definitief.
7. Scores worden beschikbaar voor analyse en matching.

## 6.5 Vlootschouw invullen

Stappen:

1. Gebruiker kiest medewerker.
2. Gebruiker kiest datum of cyclus.
3. Gebruiker vult presteren, potentieel en toelichting in.
4. Gebruiker slaat concept op of maakt definitief.
5. Resultaat verschijnt in medewerkerdetail en matrix.

## 6.6 Matching uitvoeren

Stappen:

1. Gebruiker kiest project/opgave.
2. App haalt bijbehorende skillkaart op.
3. App selecteert actieve medewerkers.
4. App haalt meest recente definitieve skillscans op.
5. App berekent matchscore.
6. App toont kandidaten met uitleg.
7. Gebruiker exporteert of opent kandidaatdetails.

## 7. MVP User Stories

## 7.1 Must Have

### US-01 Klantomgeving

Als beheerder wil ik een klantomgeving kunnen gebruiken waarin alle data van mijn organisatie gescheiden is van andere klanten.

Acceptatiecriteria:

- Gebruiker ziet alleen data van eigen klant.
- Alle kernrecords horen bij een klantomgeving.

### US-02 Gebruikers en rollen

Als beheerder wil ik gebruikers rollen kunnen geven, zodat zij alleen passende acties kunnen uitvoeren.

Acceptatiecriteria:

- Minimaal vijf rollen zijn beschikbaar.
- Niet-bevoegde gebruikers zien geen beheeracties.

### US-03 Medewerkers beheren

Als HR-gebruiker wil ik medewerkers kunnen toevoegen, wijzigen, importeren en deactiveren.

Acceptatiecriteria:

- Medewerker heeft naam en status.
- Deactiveren behoudt historie.
- Import valideert gegevens vooraf.

### US-04 Functies en afdelingen beheren

Als HR-gebruiker wil ik functies en afdelingen beheren, zodat medewerkers en skillkaarten hieraan gekoppeld kunnen worden.

Acceptatiecriteria:

- Functies en afdelingen hebben vaste IDs.
- Naamwijzigingen breken bestaande koppelingen niet.

### US-05 Skills beheren

Als HR-gebruiker wil ik skills centraal beheren, zodat skillkaarten en scans dezelfde skilldefinities gebruiken.

Acceptatiecriteria:

- Skills hebben vaste IDs.
- Mogelijke duplicaten worden gesignaleerd.

### US-06 Skillkaart maken

Als HR-gebruiker wil ik een skillkaart maken voor een functie, afdeling of opgave.

Acceptatiecriteria:

- Skillkaart bevat gekoppelde skills.
- Per skill kan gewenste score en belang worden ingesteld.

### US-07 AI-suggesties controleren

Als gebruiker wil ik AI-skillvoorstellen kunnen controleren voordat ze worden toegevoegd.

Acceptatiecriteria:

- AI-output wordt als conceptlijst getoond.
- Alleen geselecteerde skills worden opgeslagen.

### US-08 Skillscan invullen

Als leidinggevende wil ik een skillscan invullen voor een medewerker.

Acceptatiecriteria:

- Skillscan toont skills uit gekozen skillkaart.
- Scores kunnen als concept of definitief worden opgeslagen.

### US-09 Vlootschouw invullen

Als leidinggevende wil ik presteren en potentieel kunnen vastleggen.

Acceptatiecriteria:

- Meerdere meetmomenten per medewerker zijn mogelijk.
- Matrixweergave gebruikt definitieve resultaten.

### US-10 Matching uitvoeren

Als projectleider wil ik medewerkers kunnen matchen op benodigde skills.

Acceptatiecriteria:

- Matchscore is zichtbaar.
- Ontbrekende skills zijn zichtbaar.
- De uitkomst is uitlegbaar.

## 7.2 Should Have

- Excel/CSV-export van overzichten.
- Auditlog voor kernwijzigingen.
- Dashboard met ontbrekende scans.
- Kopiëren van skillkaarten.
- Skillkaart op basis van bestaande functie dupliceren naar project/opgave.
- Filteren op afdeling, functie en status.

## 7.3 Could Have

- Power BI-export.
- Self-assessment medewerker.
- Certificaten/bewijsstukken.
- Geavanceerde teammatching.
- Capaciteitsplanning.
- Integratie met HR-bronsysteem.

## 8. Globale Schermlijst MVP

1. Login
2. Klant kiezen, indien gebruiker toegang heeft tot meerdere klanten
3. Dashboard
4. Medewerkersoverzicht
5. Medewerkerdetail
6. Medewerker toevoegen/bewerken
7. Medewerkers importeren
8. Functiesoverzicht
9. Afdelingenoverzicht
10. Projecten/opgavenoverzicht
11. Project/opgave detail
12. Skillbibliotheek
13. Skilldetail
14. Skill toevoegen/bewerken
15. Skillkaartenoverzicht
16. Skillkaartdetail
17. AI-skillvoorstellen
18. Skillscan starten
19. Skillscan invullen
20. Skillscanoverzicht
21. Vlootschouw starten
22. Vlootschouw invullen
23. Vlootschouwoverzicht
24. Matching starten
25. Matchingresultaten
26. Rapportages
27. Gebruikersbeheer
28. Instellingen
29. Auditlog

## 9. Belangrijke UX-richtlijnen

De MVP moet vooral rustig, zakelijk en snel aanvoelen.

Richtlijnen:

- tabellen met goede filters voor beheerwerk;
- detailpagina's met tabs voor medewerker, skill en opgave;
- duidelijke primaire acties;
- weinig tekstuele uitleg in schermen;
- inline validatie;
- concept/definitief status duidelijk zichtbaar;
- uitleg bij matchscore direct naast de score;
- waarschuwingen bij ontbrekende skillkaarten of scans;
- geen marketingachtige startpagina binnen de app.

## 10. Functionele Open Punten

Nog te bepalen voor fase 3:

1. Definitieve Nederlandse labels voor score 1 en score 2.
2. Exacte betekenis van score 1 tot 5 per scoretype.
3. Of project en opgave in de UI één lijst blijven of aparte tabs krijgen.
4. Of leidinggevenden alleen eigen medewerkers zien of ook afdelingsbreed.
5. Of definitieve scans alleen met beheerdersrecht gewijzigd mogen worden.
6. Welke importtemplate als eerste wordt ondersteund.
7. Welke velden verplicht zijn bij medewerkerimport.
8. Hoe uitgebreid de eerste auditlog moet zijn.
9. Welke AI-provider als eerste wordt aangesloten.

## 11. Fase 2 Resultaat

Na fase 2 ligt vast:

- de MVP-modules;
- de schermen;
- de hoofdprocessen;
- de rollen en rechten;
- de belangrijkste user stories;
- de acceptatiecriteria;
- de UX-richting.

Volgende fase: **technisch ontwerp en datamodel**.

Daarin werken we uit:

- database-entiteiten;
- relaties;
- API-structuur;
- autorisatie;
- tenantisolatie;
- matchinglogica;
- AI-integratie;
- deploymentkeuze.
