# Fase 14 - Skillkaartdetail

## 1. Doel

Deze fase maakt skillkaarten volledig beheerbaar in de UI.

## 2. Toegevoegd

### Frontend API-functies

Toegevoegd:

- `getSkillProfile()`
- `activateSkillProfile()`

### Nieuwe server actions

Toegevoegd:

- `addSkillRequirementAction()`
- `activateSkillProfileAction()`

### Nieuwe route

Nieuwe pagina:

- `/skillkaarten/[id]`

De detailpagina toont:

- kaartinformatie;
- omschrijving;
- gekoppelde skills;
- gewenst niveau;
- verplicht/wenselijk;
- formulier om extra skills toe te voegen;
- knop om de kaart te activeren.

### Overzicht verbeterd

In `/skillkaarten` is de naam nu klikbaar en opent de detailpagina.

## 3. Verificatie

Uitgevoerd:

```bash
npm run build -w apps/api
npm run build -w apps/web
```

Resultaat:

- API-build geslaagd.
- Web-build geslaagd.
- Nieuwe route `/skillkaarten/[id]` wordt dynamisch gebouwd.

## 4. Volgende stap

De volgende logische stap is:

**skillscans bouwen op basis van actieve skillkaarten.**

Daarmee kunnen we:

- medewerker kiezen;
- actieve skillkaart kiezen;
- scores per skill invullen;
- eerste echte beoordelingsdata opslaan.
