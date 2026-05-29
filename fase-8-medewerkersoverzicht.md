# Fase 8 - Medewerkersoverzicht

## 1. Doel

Deze fase voegt het eerste echte beheer- en overzichtsscherm toe aan de frontend.

## 2. Toegevoegd

### Gedeelde app-shell

Nieuw:

- `components/app-shell.tsx`

Hierin zitten:

- vaste sidebar;
- merknaam;
- hoofdnavigatie.

Het dashboard gebruikt nu dezelfde shell als toekomstige schermen.

### API-helper medewerkers

Toegevoegd aan:

- `apps/web/lib/api.ts`

Nieuwe functie:

- `getEmployees()`

Nieuwe type-definitie:

- `EmployeeSummary`

### Nieuw scherm

Nieuwe route:

- `/medewerkers`

Het scherm toont:

- naam;
- e-mail;
- functie;
- afdeling;
- leidinggevende;
- FTE;
- uren;
- status.

Ook toegevoegd:

- overzichtskop;
- lege staat;
- statuslabels;
- responsieve tabelcontainer.

## 3. Verificatie

Uitgevoerd:

```bash
npm run build -w apps/api
npm run build -w apps/web
```

Resultaat:

- API-build geslaagd.
- Web-build geslaagd.
- `/medewerkers` wordt als dynamische route gebouwd.

## 4. Volgende stap

De volgende logische stap is het medewerkersoverzicht uitbreiden met de eerste echte interactie:

1. medewerker toevoegen;
2. functie en afdeling kiezen;
3. formulier opslaan via API;
4. tabel automatisch verversen.

Daarmee hebben we de eerste volledige CRUD-flow in de UI.
