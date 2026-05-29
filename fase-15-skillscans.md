# Fase 15 - Skillscans

## 1. Doel

Deze fase voegt de eerste echte beoordelingsflow toe aan SkillsNavigator:

- medewerker kiezen;
- actieve skillkaart kiezen;
- skills van die kaart scoren;
- scan opslaan.

## 2. Backend

Beschikbaar:

- `GET /skill-assessments`
- `POST /skill-assessments`

De huidige MVP-implementatie slaat een skillscan direct als definitief op.

## 3. Frontend

Nieuwe routes:

- `/skillscans`
- `/skillscans/nieuw`

Het overzicht toont:

- medewerker;
- skillkaart;
- datum;
- aantal scores;
- status.

De aanmaakflow ondersteunt:

- medewerker kiezen;
- actieve skillkaart laden;
- scores per skill invullen;
- huidig niveau;
- ontwikkelpotentieel;
- gewenste score als snapshot opslaan.

## 4. Correctie tijdens deze fase

De eerste basis toonde eerst altijd de skills van de eerste actieve skillkaart, ongeacht de dropdownkeuze.

Dat is gecorrigeerd:

- gebruiker kiest eerst een skillkaart;
- de pagina laadt opnieuw voor die kaart;
- precies de skills van die kaart worden daarna beoordeeld.

## 5. Verificatie

Uitgevoerd:

```bash
npm run build -w apps/api
npm run build -w apps/web
```

Resultaat:

- API-build geslaagd.
- Web-build geslaagd.
- Nieuwe routes `/skillscans` en `/skillscans/nieuw` worden dynamisch gebouwd.

## 6. Volgende stap

Er zijn nu twee goede richtingen:

### Route A - Vlootschouw

- presteren/potentieel vastleggen;
- medewerkerhistorie;
- eerste 9-grid-achtige basis.

### Route B - Skillscan verdiepen

- detailpagina per scan;
- concept/definitief onderscheid;
- toelichting per skill;
- analyse per medewerker.

Advies:

Pak nu **Vlootschouw**. Dan hebben we de twee hoofdbeoordelingslijnen uit je oorspronkelijke app allebei in de nieuwe basis zitten.
