# Fase 10 - Medewerkerdetail

## 1. Doel

Deze fase voegt de eerste dossierpagina toe aan de applicatie.

## 2. Toegevoegd

### Nieuwe API-helper

Toegevoegd aan `apps/web/lib/api.ts`:

- `getEmployee(id)`
- type `EmployeeDetail`

### Nieuwe route

Nieuwe pagina:

- `/medewerkers/[id]`

De detailpagina toont:

- profielgegevens;
- administratieve gegevens;
- recente skillscans;
- recente vlootschouwresultaten.

### Overzicht doorklikbaar

De naam van een medewerker in `/medewerkers` linkt nu naar de detailpagina.

## 3. Verificatie

Uitgevoerd:

```bash
npm run build -w apps/api
npm run build -w apps/web
```

Resultaat:

- API-build geslaagd.
- Web-build geslaagd.
- Nieuwe route `/medewerkers/[id]` wordt dynamisch gebouwd.

## 4. Volgende stap

De volgende logische stap is de detailpagina uitbreiden met acties:

1. medewerker bewerken;
2. medewerker deactiveren;
3. status visueel netter tonen;
4. daarna skillscan en vlootschouw vanuit dossier starten.
