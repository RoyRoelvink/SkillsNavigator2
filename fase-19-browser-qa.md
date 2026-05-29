# Fase 19 - Browser-QA

## 1. Doel

Deze fase controleert de applicatie niet alleen via builds, maar ook als echt draaiende webapp in de browser.

## 2. Uitgevoerd

De app is lokaal gestart en browsermatig gecontroleerd op:

- dashboard;
- medewerkers;
- skills;
- skillkaarten;
- skillscans;
- vlootschouw;
- matching.

## 3. Bevestigd werkend

### Dashboard

Toont live gegevens uit de database:

- 3 actieve medewerkers;
- 3 skills;
- 1 actieve skillkaart;
- 0 open scans.

### Medewerkers

Toont de drie demo-medewerkers met functie, afdeling, FTE en status.

### Skills

Toont de drie demo-skills en hun gebruik in skillkaarten en scans.

### Skillkaarten

Toont de actieve kaart `Skillkaart Adviseur`.

### Skillscans

Toont drie definitieve skillscans.

### Vlootschouw

Toont drie definitieve resultaten.

### Matching

Toont kandidaten, matchscore en uitlegbare skilldetails.

## 4. Gevonden en herstelde issues

### Taalfout in vlootschouw

Oud:

- `3 resultaaten`

Nieuw:

- `3 resultaten`

### Misleidende matchinglabeling

Oud:

- alleen volledig ontbrekende verplichte skills werden geteld;
- gedeeltelijk behaalde verplichte skills bleven buiten beeld.

Nieuw:

- label aangepast naar `Verplicht nog niet op niveau`;
- gedeeltelijk behaalde verplichte skills tellen nu ook mee.

Voorbeeld:

- David de Vries toont nu `1`;
- Lina Bakker toont nu `2`.

## 5. Lokale ontwikkelobservatie

Tijdens QA bleek dat gelijktijdig bouwen en een bestaande Next.js-devserver laten draaien de `.next`-artefacten kon laten vastlopen.

Voor een schone QA-run is daarom getest met:

- actuele API op poort `4001`;
- actuele webapp op poort `3002`.

## 6. Huidige test-URL

De actuele browser-QA-versie draait op:

- `http://localhost:3002`

## 7. Volgende stap

De volgende zinvolle stap is nu:

1. auditlogscherm toevoegen;
2. foutmeldingen in formulieren zichtbaar maken;
3. daarna dashboard/rapportages uitbreiden.
