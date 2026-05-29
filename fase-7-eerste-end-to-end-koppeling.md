# Fase 7 - Eerste end-to-end koppeling

## 1. Doel

Deze fase verbindt voor het eerst:

- database;
- backend API;
- frontend.

## 2. Toegevoegd

### Dashboard API

Nieuwe backendmodule:

- `DashboardController`
- `DashboardService`

Nieuw endpoint:

- `GET /dashboard/summary`

Het endpoint levert:

- aantal actieve medewerkers;
- aantal skills;
- aantal actieve skillkaarten;
- aantal open skillscans.

### Frontend API-client

Nieuw:

- `apps/web/lib/api.ts`

De frontend haalt dashboardgegevens op via:

- `getDashboardSummary()`

### Dashboard gekoppeld aan live data

De voorheen vaste dashboardgetallen zijn vervangen door waarden uit de API.

De homepage is expliciet dynamisch gemaakt:

```ts
export const dynamic = "force-dynamic";
```

Daardoor probeert Next.js de dashboarddata niet al tijdens de build op te halen.

## 3. Verificatie

Uitgevoerd:

```bash
npm run build -w apps/api
npm run build -w apps/web
```

Resultaat:

- API-build geslaagd.
- Web-build geslaagd.
- Homepage wordt nu als dynamische route gebouwd.

## 4. Wat nog niet volledig runtime-getest is

Een echte HTTP-test van:

- `GET /health`
- `GET /dashboard/summary`

kon in deze sessie niet worden uitgevoerd, omdat de sandbox geen los achtergrondproces liet starten.

Functioneel is wel voorbereid:

- database draait;
- migratie is toegepast;
- seeddata is geladen;
- dashboardservice gebruikt echte databasequeries;
- frontend is gekoppeld aan de API.

## 5. Volgende stap

De volgende logische stap is het eerste echte beheerscherm:

**Medewerkersoverzicht koppelen aan live API-data.**

Daarbij bouwen we:

- route `/medewerkers`;
- lijstweergave;
- lege staat;
- doorklik naar detail later;
- herbruikbare API-call voor medewerkers.
