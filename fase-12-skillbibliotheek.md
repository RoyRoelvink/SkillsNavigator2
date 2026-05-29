# Fase 12 - Skillbibliotheek

## 1. Doel

Deze fase voegt de tweede kernmodule van de applicatie toe:

- skills bekijken;
- skills toevoegen;
- navigeren naar de skillbibliotheek.

## 2. Toegevoegd

### Navigatie

De knop `Skills` in de hoofdnavigatie verwijst nu naar:

- `/skills`

### Nieuwe frontend API-functies

Toegevoegd aan `apps/web/lib/api.ts`:

- `getSkills()`
- `createSkill()`

Nieuwe types:

- `SkillSummary`
- `CreateSkillInput`

### Nieuwe server action

Toegevoegd:

- `apps/web/app/skills/actions.ts`

### Nieuwe schermen

Nieuwe routes:

- `/skills`
- `/skills/nieuw`

Het overzicht toont:

- skillnaam;
- categorie;
- bron;
- aantal skillkaarten;
- aantal scores;
- status.

Het formulier ondersteunt:

- naam;
- omschrijving.

## 3. Verificatie

Uitgevoerd:

```bash
npm run build -w apps/api
npm run build -w apps/web
```

Resultaat:

- API-build geslaagd.
- Web-build geslaagd.
- Nieuwe skillroutes worden dynamisch gebouwd.

## 4. Volgende stap

De meest waardevolle volgende stap is nu:

**skillkaarten bouwen.**

Daarmee verbinden we:

- functie/afdeling/opgave;
- benodigde skills;
- later skillscan en matching.
