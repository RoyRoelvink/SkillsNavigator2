# Fase 16 - Vlootschouw

## 1. Doel

Deze fase voegt de tweede hoofdbeoordelingslijn toe:

- presteren;
- potentieel;
- toelichting;
- vastlegging per medewerker en datum.

## 2. Backend

Nieuwe module:

- `TalentReviewsController`
- `TalentReviewsService`

Nieuwe endpoints:

- `GET /talent-reviews`
- `POST /talent-reviews`

De huidige MVP-versie slaat vlootschouwresultaten direct als definitief op.

## 3. Frontend

Nieuwe routes:

- `/vlootschouw`
- `/vlootschouw/nieuw`

Het overzicht toont:

- medewerker;
- datum;
- cyclus;
- presteren;
- potentieel;
- status.

Het formulier ondersteunt:

- medewerker;
- datum;
- cyclus;
- score presteren;
- score potentieel;
- toelichting.

## 4. Verificatie

Uitgevoerd:

```bash
npm run build -w apps/api
npm run build -w apps/web
```

Resultaat:

- API-build geslaagd.
- Web-build geslaagd.
- Nieuwe routes `/vlootschouw` en `/vlootschouw/nieuw` worden dynamisch gebouwd.

## 5. Volgende stap

De volgende logische stap is:

**matching bouwen.**

De benodigde bouwstenen zijn nu aanwezig:

- medewerkers;
- skillkaarten;
- skillscans;
- benodigde skillniveaus;
- huidige skillniveaus.
