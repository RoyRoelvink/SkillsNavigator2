# Fase 9 - Medewerker toevoegen

## 1. Doel

Deze fase voegt de eerste volledige CRUD-flow in de UI toe:

- een gebruiker opent het medewerkersoverzicht;
- klikt op medewerker toevoegen;
- vult een formulier in;
- kiest bestaande functie en afdeling;
- slaat op;
- keert terug naar het overzicht.

## 2. Toegevoegd

### Nieuwe frontend API-functies

Toegevoegd aan `apps/web/lib/api.ts`:

- `getDepartments()`
- `getJobRoles()`
- `createEmployee()`

### Nieuwe server action

Toegevoegd:

- `apps/web/app/medewerkers/actions.ts`

Deze action:

- leest formulierdata;
- parseert optionele velden;
- valideert minimaal dat naam aanwezig is;
- roept de API aan;
- redirect daarna naar `/medewerkers`.

### Nieuw formulier

Nieuwe route:

- `/medewerkers/nieuw`

Velden:

- naam;
- e-mail;
- functie;
- afdeling;
- FTE;
- uren per week.

### Overzicht aangepast

De knop "Medewerker toevoegen" op `/medewerkers` verwijst nu naar het nieuwe formulier.

## 3. Verificatie

Uitgevoerd:

```bash
npm run build -w apps/api
npm run build -w apps/web
```

Resultaat:

- API-build geslaagd.
- Web-build geslaagd.
- Nieuwe route `/medewerkers/nieuw` wordt dynamisch gebouwd.

## 4. Bewuste beperkingen

Nog niet toegevoegd:

- uitgebreide validatie;
- nette foutmeldingen in de UI;
- medewerkerdetailpagina;
- medewerker bewerken;
- deactiveren vanuit UI;
- runtime-browsertest.

## 5. Volgende stap

De volgende logische stap is:

1. medewerkerdetailpagina maken;
2. rijen in overzicht klikbaar maken;
3. basisprofiel tonen;
4. daarna bewerken en deactiveren toevoegen.
