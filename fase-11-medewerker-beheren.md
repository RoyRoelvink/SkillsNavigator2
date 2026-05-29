# Fase 11 - Medewerker beheren

## 1. Doel

Deze fase maakt het medewerkerdossier bewerkbaar.

## 2. Toegevoegd

### Nieuwe API-functies frontend

Toegevoegd aan `apps/web/lib/api.ts`:

- `updateEmployee()`
- `deactivateEmployee()`

### Nieuwe server actions

Toegevoegd aan `apps/web/app/medewerkers/actions.ts`:

- `updateEmployeeAction()`
- `deactivateEmployeeAction()`

### Nieuwe route

Nieuwe pagina:

- `/medewerkers/[id]/bewerken`

Hier kan de gebruiker wijzigen:

- naam;
- e-mail;
- functie;
- afdeling;
- FTE;
- uren per week.

### Detailpagina uitgebreid

Nieuw:

- knop `Bewerken`;
- paneel `Medewerker deactiveren`;
- deactiveren behoudt historie maar zet status op inactief.

## 3. Verificatie

Uitgevoerd:

```bash
npm run build -w apps/api
npm run build -w apps/web
```

Resultaat:

- API-build geslaagd.
- Web-build geslaagd.
- Nieuwe route `/medewerkers/[id]/bewerken` wordt dynamisch gebouwd.

## 4. Volgende stap

Er zijn nu twee goede richtingen:

### Route A - Kwaliteit verdiepen

- veldvalidatie verbeteren;
- nette foutmeldingen tonen;
- 404-pagina voor ontbrekende medewerker;
- statuslabels mooier maken;
- auditlog toevoegen.

### Route B - Volgende domeinmodule

- skillbibliotheek tonen;
- skill toevoegen;
- skilldetail;
- daarna skillkaarten bouwen.

Advies:

Pak nu **Route B**. De medewerkerbasis is goed genoeg om verder te bouwen, en skills zijn de volgende dragende laag van het product.
