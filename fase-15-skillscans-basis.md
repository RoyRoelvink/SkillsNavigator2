# Fase 15 - Skillscans basis

## 1. Doel

Deze fase voegt de eerste beoordelingsflow toe:

- skillscans bekijken;
- skillscan toevoegen;
- scores per skill opslaan.

## 2. Backend toegevoegd

Nieuwe module:

- `SkillAssessmentsController`
- `SkillAssessmentsService`

Nieuwe endpoints:

- `GET /skill-assessments`
- `POST /skill-assessments`

Bij opslaan:

- wordt een skillscan aangemaakt;
- worden de scores per skill opgeslagen;
- wordt de scan direct definitief gemaakt in deze eerste MVP-versie.

## 3. Frontend toegevoegd

Nieuwe navigatieroute:

- `Skillscans` -> `/skillscans`

Nieuwe routes:

- `/skillscans`
- `/skillscans/nieuw`

Het overzicht toont:

- medewerker;
- skillkaart;
- datum;
- aantal skills;
- status.

Het formulier ondersteunt:

- medewerker kiezen;
- actieve skillkaart kiezen;
- datum kiezen;
- huidig niveau invullen;
- ontwikkelpotentieel invullen.

## 4. Verificatie

Uitgevoerd:

```bash
npm run build -w apps/api
npm run build -w apps/web
```

Resultaat:

- API-build geslaagd.
- Web-build geslaagd.
- Nieuwe routes worden dynamisch gebouwd.

## 5. Bewuste beperking

In deze eerste MVP-versie toont het formulier de skillregels van de **eerste actieve skillkaart**.

Dat betekent:

- de gebruiker kan wel een actieve skillkaart selecteren;
- maar de zichtbare invoerregels veranderen nog niet mee met die selectie.

Dit is de belangrijkste UX/functionaliteitsverbetering voor de volgende stap.

## 6. Volgende stap

De volgende logische stap is:

1. skillkaartselectie reactief maken;
2. alleen skills van de gekozen kaart tonen;
3. eventueel conceptstatus toevoegen;
4. daarna vlootschouw bouwen.
