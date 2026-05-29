# Fase 17 - Matching

## 1. Doel

Deze fase voegt de eerste versie van skill-based matching toe:

- actieve skillkaart kiezen;
- medewerkers vergelijken met benodigde skills;
- matchscore berekenen;
- uitleg per skill tonen.

## 2. Backend

Nieuwe module:

- `MatchingController`
- `MatchingService`

Nieuw endpoint:

- `POST /matching/run`

De huidige MVP-logica:

- gebruikt actieve medewerkers;
- gebruikt definitieve skillscans;
- gebruikt per medewerker de meest recente bekende score per skill;
- geeft verplichte skills meer gewicht dan wenselijke skills;
- berekent een percentage-matchscore;
- retourneert uitlegbare skilldetails.

## 3. Frontend

Nieuwe route:

- `/matching`

De pagina ondersteunt:

- actieve skillkaart kiezen;
- matching uitvoeren;
- kandidaten tonen;
- matchscore tonen;
- ontbrekende verplichte skills tonen;
- gemiddelde huidige score tonen;
- per skill uitleg tonen.

## 4. Verificatie

Uitgevoerd:

```bash
npm run build -w apps/api
npm run build -w apps/web
```

Resultaat:

- API-build geslaagd.
- Web-build geslaagd.
- Route `/matching` wordt dynamisch gebouwd.

## 5. Volgende stap

De functionele basis van de MVP staat nu voor een groot deel:

- medewerkers;
- skills;
- skillkaarten;
- skillscans;
- vlootschouw;
- matching.

De volgende logische stap is nu **verstevigen en afronden**:

1. echte runtime-tests in de browser;
2. requestvalidatie en foutmeldingen;
3. auditlog;
4. rapportages/dashboard verder vullen;
5. seeddata uitbreiden zodat de app overtuigender te demonstreren is.
