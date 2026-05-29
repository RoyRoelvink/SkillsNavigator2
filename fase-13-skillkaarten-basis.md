# Fase 13 - Skillkaarten basis

## 1. Doel

Deze fase voegt de eerste versie van skillkaarten toe:

- backend-API voor skillkaarten;
- skillkaartenoverzicht;
- eerste aanmaakflow;
- eerste skill direct aan kaart koppelen.

## 2. Backend toegevoegd

Nieuwe module:

- `SkillProfilesController`
- `SkillProfilesService`

Nieuwe endpoints:

- `GET /skill-profiles`
- `GET /skill-profiles/:id`
- `POST /skill-profiles`
- `POST /skill-profiles/:id/requirements`
- `POST /skill-profiles/:id/activate`

## 3. Frontend toegevoegd

Nieuwe navigatieroute:

- `Skillkaarten` -> `/skillkaarten`

Nieuwe routes:

- `/skillkaarten`
- `/skillkaarten/nieuw`

Het overzicht toont:

- naam;
- type;
- aantal gekoppelde skills;
- status.

Het aanmaakformulier ondersteunt:

- type functie/afdeling;
- doelobject;
- naam;
- omschrijving;
- eerste skill;
- gewenst niveau;
- verplicht/wenselijk.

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

## 5. Bewuste vereenvoudiging

De eerste versie controleert nog niet slim dat:

- bij type `functie` ook echt een functie is gekozen;
- bij type `afdeling` ook echt een afdeling is gekozen.

Dat scherpen we aan zodra het detailbeheer erbij komt.

## 6. Volgende stap

De volgende logische stap is:

1. skillkaartdetailpagina maken;
2. meerdere skills toevoegen;
3. kaart activeren;
4. daarna skillscan op basis van een actieve skillkaart bouwen.
