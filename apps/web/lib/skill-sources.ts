export type SkillSourceKind = "manual" | "esco" | "ai";

export type SkillCandidate = {
  name: string;
  description: string;
  cluster: string;
  source: SkillSourceKind;
  reason: string;
  requiredLevel: number;
  requirementType: "required" | "desired";
  keywords: string[];
};

export const escoSkillCatalog: SkillCandidate[] = [
  {
    name: "Projectmanagement",
    description: "Projecten plannen, uitvoeren, monitoren en opleveren binnen afgesproken kaders.",
    cluster: "ESCO - Management",
    source: "esco",
    reason: "Veelvoorkomende ESCO-achtige basisvaardigheid voor project- en opgaverollen.",
    requiredLevel: 4,
    requirementType: "required",
    keywords: ["project", "programma", "opgave", "planning", "realisatie"],
  },
  {
    name: "Communicatie",
    description: "Informatie helder overbrengen aan verschillende doelgroepen en betrokkenen.",
    cluster: "ESCO - Communicatie",
    source: "esco",
    reason: "Generieke basisvaardigheid voor vrijwel alle advies-, project- en teamrollen.",
    requiredLevel: 3,
    requirementType: "required",
    keywords: ["communicatie", "stakeholder", "belanghebb", "afstemming", "presentatie"],
  },
  {
    name: "Samenwerken",
    description: "Effectief bijdragen aan gezamenlijke resultaten binnen en tussen teams.",
    cluster: "ESCO - Sociaal",
    source: "esco",
    reason: "Basisvaardigheid voor functies waarbij multidisciplinair werken centraal staat.",
    requiredLevel: 3,
    requirementType: "required",
    keywords: ["team", "samenwerking", "keten", "netwerk", "organisatie"],
  },
  {
    name: "Probleemoplossend vermogen",
    description: "Problemen analyseren, oorzaken vinden en passende oplossingen ontwikkelen.",
    cluster: "ESCO - Denken",
    source: "esco",
    reason: "Brede basisvaardigheid voor verander-, beleids- en uitvoeringsvraagstukken.",
    requiredLevel: 3,
    requirementType: "required",
    keywords: ["probleem", "analyse", "vraagstuk", "knelpunt", "oplossen"],
  },
  {
    name: "Digitale vaardigheden",
    description: "Digitale middelen effectief gebruiken voor werkprocessen, informatie en samenwerking.",
    cluster: "ESCO - Digitaal",
    source: "esco",
    reason: "Basisskill voor functies met digitalisering, systemen of datagedreven werken.",
    requiredLevel: 3,
    requirementType: "required",
    keywords: ["digitaal", "digitalisering", "systeem", "applicatie", "platform"],
  },
  {
    name: "Gegevens verwerken",
    description: "Data verzamelen, controleren, ordenen en bruikbaar maken voor analyse.",
    cluster: "ESCO - Data",
    source: "esco",
    reason: "Past bij rollen waar rapportage, dashboards of analyse onderdeel van het werk zijn.",
    requiredLevel: 3,
    requirementType: "desired",
    keywords: ["data", "gegevens", "dashboard", "rapportage", "indicator"],
  },
  {
    name: "Plannen en organiseren",
    description: "Werk structureren, prioriteren en voortgang bewaken.",
    cluster: "ESCO - Organisatie",
    source: "esco",
    reason: "Nodig voor functies met verantwoordelijkheid voor uitvoering, capaciteit of voortgang.",
    requiredLevel: 3,
    requirementType: "required",
    keywords: ["planning", "capaciteit", "beschikbaarheid", "prioriteit", "voortgang"],
  },
  {
    name: "Klantgericht werken",
    description: "Behoeften van interne of externe klanten begrijpen en vertalen naar passende dienstverlening.",
    cluster: "ESCO - Dienstverlening",
    source: "esco",
    reason: "Relevant voor publieke en zakelijke dienstverlening met veel gebruikerscontact.",
    requiredLevel: 3,
    requirementType: "desired",
    keywords: ["klant", "dienstverlening", "gebruiker", "inwoner", "service"],
  },
  {
    name: "Brood- en banketbereiding",
    description: "Brood, banket en deegproducten bereiden volgens receptuur en kwaliteitsnormen.",
    cluster: "ESCO - Voedselbereiding",
    source: "esco",
    reason: "Essentiele vakvaardigheid voor bakkerijfuncties.",
    requiredLevel: 4,
    requirementType: "required",
    keywords: ["bakker", "bakkerij", "brood", "banket", "deeg", "gebak"],
  },
  {
    name: "Voedselveilig werken",
    description: "Hygienisch en veilig werken volgens voedselveiligheidsregels en procedures.",
    cluster: "ESCO - Veiligheid",
    source: "esco",
    reason: "Basisvoorwaarde voor functies in voedselproductie en horeca.",
    requiredLevel: 4,
    requirementType: "required",
    keywords: ["bakker", "bakkerij", "voedsel", "hygiene", "haccp", "productie"],
  },
  {
    name: "Receptuur volgen",
    description: "Recepten nauwkeurig lezen, afwegen, uitvoeren en waar nodig bijstellen.",
    cluster: "ESCO - Productie",
    source: "esco",
    reason: "Nodig voor consistente kwaliteit in ambachtelijke en productiematige bereiding.",
    requiredLevel: 3,
    requirementType: "required",
    keywords: ["recept", "receptuur", "deeg", "bakker", "grondstoffen", "afwegen"],
  },
  {
    name: "Productkwaliteit controleren",
    description: "Producten beoordelen op smaak, uiterlijk, gaarheid, consistentie en normafwijkingen.",
    cluster: "ESCO - Kwaliteit",
    source: "esco",
    reason: "Belangrijk om constante productkwaliteit te waarborgen.",
    requiredLevel: 3,
    requirementType: "required",
    keywords: ["kwaliteit", "controle", "bakker", "product", "vers", "gaarheid"],
  },
  {
    name: "Fietsen onderhouden en repareren",
    description: "Fietsen inspecteren, onderhouden en repareren volgens technische richtlijnen.",
    cluster: "ESCO - Techniek",
    source: "esco",
    reason: "Essentiele vakvaardigheid voor fietsenmakers en werkplaatsmedewerkers.",
    requiredLevel: 4,
    requirementType: "required",
    keywords: ["fiets", "fietsen", "fietsenmaker", "reparatie", "onderhoud", "werkplaats"],
  },
  {
    name: "Fietsdiagnose uitvoeren",
    description: "Storingen, slijtage en technische gebreken aan fietsen herkennen en beoordelen.",
    cluster: "ESCO - Techniek",
    source: "esco",
    reason: "Nodig om klantvragen te vertalen naar de juiste reparatie of onderhoudsactie.",
    requiredLevel: 4,
    requirementType: "required",
    keywords: ["fiets", "fietsenmaker", "diagnose", "storing", "slijtage", "gebrek"],
  },
  {
    name: "Remmen en versnellingen afstellen",
    description: "Remsystemen en versnellingen controleren, afstellen en onderdelen vervangen.",
    cluster: "ESCO - Techniek",
    source: "esco",
    reason: "Veelvoorkomende kernactiviteit in fietsreparatie en onderhoud.",
    requiredLevel: 4,
    requirementType: "required",
    keywords: ["rem", "remmen", "versnelling", "versnellingen", "fiets", "afstellen"],
  },
  {
    name: "Elektrische fietsen onderhouden",
    description: "E-bikes controleren, onderhouden en basisproblemen met elektrische componenten herkennen.",
    cluster: "ESCO - Mobiliteitstechniek",
    source: "esco",
    reason: "Belangrijk omdat elektrische fietsen een groot deel van het moderne werk vormen.",
    requiredLevel: 3,
    requirementType: "desired",
    keywords: ["e-bike", "ebike", "elektrische fiets", "accu", "motor", "fiets"],
  },
  {
    name: "Veilig werken met gereedschap",
    description: "Handgereedschap en werkplaatsmiddelen veilig, zorgvuldig en doelgericht gebruiken.",
    cluster: "ESCO - Veiligheid",
    source: "esco",
    reason: "Basisvoorwaarde voor technisch werk in een werkplaats.",
    requiredLevel: 3,
    requirementType: "required",
    keywords: ["gereedschap", "veilig", "werkplaats", "techniek", "reparatie"],
  },
];

export const aiSkillCatalog: SkillCandidate[] = [
  {
    name: "Digitale transformatie",
    description: "Technologische verandering vertalen naar processen, gedrag en waarde.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Herkent digitalisering als veranderopgave, niet alleen als technische vaardigheid.",
    requiredLevel: 4,
    requirementType: "required",
    keywords: ["digitalisering", "transformatie", "digitaal", "automatisering", "platform"],
  },
  {
    name: "Datagedreven besluitvorming",
    description: "Data gebruiken om keuzes te onderbouwen, te prioriteren en te evalueren.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Verbindt analyse, dashboards en sturing aan concrete besluitvorming.",
    requiredLevel: 4,
    requirementType: "required",
    keywords: ["data", "dashboard", "kpi", "analyse", "rapportage"],
  },
  {
    name: "Stakeholdermanagement",
    description: "Belangen, verwachtingen en betrokkenen actief managen rond een doel of verandering.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Past bij opgaven met bestuurlijke, interne of externe afhankelijkheden.",
    requiredLevel: 4,
    requirementType: "required",
    keywords: ["stakeholder", "belanghebb", "bestuur", "omgeving", "participatie"],
  },
  {
    name: "Procesoptimalisatie",
    description: "Werkprocessen analyseren en verbeteren met oog voor waarde en uitvoerbaarheid.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Maakt verbetering van processen expliciet als benodigde vaardigheid.",
    requiredLevel: 3,
    requirementType: "desired",
    keywords: ["proces", "workflow", "optimalisatie", "verbeter", "lean"],
  },
  {
    name: "Capaciteitsmanagement",
    description: "Beschikbare inzet afzetten tegen gevraagde inzet, prioriteiten en planning.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Bereidt de skillkaart voor op capaciteitsplanning en teammatching.",
    requiredLevel: 3,
    requirementType: "desired",
    keywords: ["capaciteit", "beschikbaarheid", "formatie", "inzet", "uren"],
  },
  {
    name: "Risicomanagement",
    description: "Risico's identificeren, wegen en vertalen naar beheersmaatregelen.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Voegt beheersing toe bij projecten, opgaven en verandertrajecten.",
    requiredLevel: 3,
    requirementType: "desired",
    keywords: ["risico", "afhankelijk", "privacy", "compliance", "veiligheid"],
  },
  {
    name: "Verandermanagement",
    description: "Mensen, teams en organisaties begeleiden bij verandering.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Essentieel wanneer nieuwe processen, systemen of werkwijzen worden ingevoerd.",
    requiredLevel: 4,
    requirementType: "required",
    keywords: ["verandering", "implementatie", "adoptie", "transitie", "gedrag"],
  },
  {
    name: "AI-geletterdheid",
    description: "AI-toepassingen verantwoord begrijpen, beoordelen en gebruiken in het werk.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Past bij organisaties die AI onderdeel maken van werkprocessen en besluitvorming.",
    requiredLevel: 2,
    requirementType: "desired",
    keywords: ["ai", "kunstmatige", "algoritme", "copilot", "intelligent"],
  },
  {
    name: "Ambachtelijke productontwikkeling",
    description: "Nieuwe of verbeterde bakkerijproducten ontwikkelen vanuit smaak, kwaliteit en klantvraag.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Voegt innovatie en onderscheidend vermogen toe aan de bakkerijfunctie.",
    requiredLevel: 3,
    requirementType: "desired",
    keywords: ["bakker", "bakkerij", "productontwikkeling", "assortiment", "recept", "klantvraag"],
  },
  {
    name: "Voorraad en grondstoffen beheren",
    description: "Grondstoffen plannen, controleren en verspilling beperken.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Maakt de operationele kant van de bakkerijrol expliciet.",
    requiredLevel: 3,
    requirementType: "desired",
    keywords: ["bakker", "bakkerij", "voorraad", "grondstoffen", "verspilling", "inkoop"],
  },
  {
    name: "Werken met bakkerijapparatuur",
    description: "Ovens, mengers, rijskasten en andere bakkerijapparatuur veilig en effectief gebruiken.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Nodig voor praktische uitvoerbaarheid in een bakkerijomgeving.",
    requiredLevel: 4,
    requirementType: "required",
    keywords: ["bakker", "bakkerij", "oven", "menger", "rijskast", "apparatuur"],
  },
  {
    name: "Vroeg en planmatig produceren",
    description: "Productie voorbereiden en uitvoeren binnen tijdsvensters, volumes en dagplanning.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Past bij het ritme en de planning van bakkerijproductie.",
    requiredLevel: 3,
    requirementType: "required",
    keywords: ["bakker", "bakkerij", "productie", "planning", "vroeg", "volume"],
  },
  {
    name: "Klantgerichte probleemdiagnose",
    description: "Klantvragen uitvragen en vertalen naar een heldere technische diagnose en oplossing.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Verbindt techniek met klantcontact, belangrijk voor fietsenmakers aan de balie.",
    requiredLevel: 4,
    requirementType: "required",
    keywords: ["fiets", "fietsenmaker", "klant", "probleem", "diagnose", "advies"],
  },
  {
    name: "Onderdelen en voorraad beheren",
    description: "Onderdelen herkennen, bestellen, beheren en inzetten bij reparaties.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Maakt de operationele werkplaatskant van de functie expliciet.",
    requiredLevel: 3,
    requirementType: "desired",
    keywords: ["fiets", "onderdelen", "voorraad", "bestellen", "werkplaats", "reparatie"],
  },
  {
    name: "Serviceplanning",
    description: "Reparaties en onderhoudswerk plannen op basis van urgentie, capaciteit en klantafspraak.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Nodig voor een betrouwbare doorlooptijd en goede klantverwachtingen.",
    requiredLevel: 3,
    requirementType: "desired",
    keywords: ["service", "planning", "afspraak", "capaciteit", "onderhoud", "klant"],
  },
  {
    name: "Werkplaatskwaliteit controleren",
    description: "Uitgevoerde reparaties controleren op veiligheid, werking en afwerkingskwaliteit.",
    cluster: "AI-voorstel",
    source: "ai",
    reason: "Helpt om vakwerk en veiligheid consequent te borgen.",
    requiredLevel: 3,
    requirementType: "required",
    keywords: ["werkplaats", "kwaliteit", "controle", "veiligheid", "reparatie", "fiets"],
  },
];

export function normalizeSkillName(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function getCatalogSuggestions(
  context: string,
  source: "esco" | "ai",
  existingNames: Set<string>,
) {
  const catalog = source === "esco" ? escoSkillCatalog : aiSkillCatalog;
  const normalizedContext = context.toLowerCase();

  return catalog
    .map((candidate) => {
      const matchedKeywords = candidate.keywords.filter((keyword) =>
        normalizedContext.includes(keyword),
      );
      const score = matchedKeywords.length + (normalizedContext.trim() ? 0 : 1);

      return {
        ...candidate,
        matchedKeywords,
        score,
      };
    })
    .filter((candidate) => candidate.score > 0 && !existingNames.has(normalizeSkillName(candidate.name)))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}

function cleanRoleName(roleName: string) {
  return roleName
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getDomainCandidates(context: string, roleName: string): SkillCandidate[] {
  const text = `${context} ${roleName}`.toLowerCase();

  if (/(verpleeg|zorg|patient|patiënt|arts|medisch|ggz|ziekenhuis)/.test(text)) {
    return [
      {
        name: "Patientgericht werken",
        description: "Zorg en ondersteuning afstemmen op de behoefte, veiligheid en situatie van de patient.",
        cluster: "AI-voorstel - Zorg",
        source: "ai",
        reason: "De functie lijkt zorggerelateerd; patientgerichtheid is dan een kernskill.",
        requiredLevel: 4,
        requirementType: "required",
        keywords: [],
      },
      {
        name: "Klinisch redeneren",
        description: "Observaties, signalen en gegevens vertalen naar passende zorgacties.",
        cluster: "AI-voorstel - Zorg",
        source: "ai",
        reason: "Zorgrollen vragen om professioneel oordeel op basis van signalen en gegevens.",
        requiredLevel: 4,
        requirementType: "required",
        keywords: [],
      },
      {
        name: "Zorgvuldig rapporteren",
        description: "Zorginformatie helder, volledig en tijdig vastleggen en overdragen.",
        cluster: "AI-voorstel - Zorg",
        source: "ai",
        reason: "Goede overdracht en dossiervorming zijn essentieel in zorgprocessen.",
        requiredLevel: 3,
        requirementType: "required",
        keywords: [],
      },
    ];
  }

  if (/(monteur|installateur|techniek|zonnepanelen|elektro|machine|onderhoud|reparatie)/.test(text)) {
    return [
      {
        name: "Technische diagnose",
        description: "Storingen, defecten en technische oorzaken systematisch onderzoeken.",
        cluster: "AI-voorstel - Techniek",
        source: "ai",
        reason: "Technische functies vragen om goede probleemanalyse en diagnose.",
        requiredLevel: 4,
        requirementType: "required",
        keywords: [],
      },
      {
        name: "Veilig installeren en onderhouden",
        description: "Werkzaamheden veilig uitvoeren volgens voorschriften, risico's en werkinstructies.",
        cluster: "AI-voorstel - Techniek",
        source: "ai",
        reason: "Veiligheid is een basisvoorwaarde bij installatie, onderhoud en reparatie.",
        requiredLevel: 4,
        requirementType: "required",
        keywords: [],
      },
      {
        name: "Gereedschap en materiaal toepassen",
        description: "Passende gereedschappen, materialen en onderdelen kiezen en correct gebruiken.",
        cluster: "AI-voorstel - Techniek",
        source: "ai",
        reason: "Praktische technische uitvoering vraagt om goed middelengebruik.",
        requiredLevel: 3,
        requirementType: "required",
        keywords: [],
      },
    ];
  }

  if (/(docent|leerkracht|onderwijs|trainer|opleider|coach)/.test(text)) {
    return [
      {
        name: "Didactisch handelen",
        description: "Leerdoelen vertalen naar passende instructie, begeleiding en werkvormen.",
        cluster: "AI-voorstel - Onderwijs",
        source: "ai",
        reason: "Onderwijs- en leerrollen vragen om didactische vaardigheid.",
        requiredLevel: 4,
        requirementType: "required",
        keywords: [],
      },
      {
        name: "Leerontwikkeling begeleiden",
        description: "Voortgang volgen, feedback geven en ontwikkeling gericht stimuleren.",
        cluster: "AI-voorstel - Onderwijs",
        source: "ai",
        reason: "Begeleiding van ontwikkeling staat centraal in onderwijs en coaching.",
        requiredLevel: 4,
        requirementType: "required",
        keywords: [],
      },
      {
        name: "Groepsdynamiek hanteren",
        description: "Samenwerking, gedrag en veiligheid binnen een groep positief beinvloeden.",
        cluster: "AI-voorstel - Onderwijs",
        source: "ai",
        reason: "Leren vindt vaak plaats in groepen waar dynamiek en veiligheid tellen.",
        requiredLevel: 3,
        requirementType: "desired",
        keywords: [],
      },
    ];
  }

  if (/(bouw|stratenmaker|timmer|metsel|schilder|uitvoerder|infra)/.test(text)) {
    return [
      {
        name: "Werktekeningen en instructies lezen",
        description: "Tekeningen, werkinstructies en specificaties vertalen naar uitvoering.",
        cluster: "AI-voorstel - Bouw en infra",
        source: "ai",
        reason: "Uitvoerend bouw- en infrawerk vraagt om nauwkeurige interpretatie van opdrachten.",
        requiredLevel: 3,
        requirementType: "required",
        keywords: [],
      },
      {
        name: "Veilig werken op locatie",
        description: "Werkzaamheden uitvoeren met aandacht voor persoonlijke veiligheid en omgevingsrisico's.",
        cluster: "AI-voorstel - Bouw en infra",
        source: "ai",
        reason: "Veilig werken is een basisvoorwaarde op bouw- en werklocaties.",
        requiredLevel: 4,
        requirementType: "required",
        keywords: [],
      },
      {
        name: "Materiaal en materieel gebruiken",
        description: "Materialen, machines en hulpmiddelen passend inzetten voor de klus.",
        cluster: "AI-voorstel - Bouw en infra",
        source: "ai",
        reason: "Vakwerk vraagt om goed gebruik van materiaal en materieel.",
        requiredLevel: 3,
        requirementType: "required",
        keywords: [],
      },
    ];
  }

  return [];
}

function getGenericAiCandidates(roleName: string): SkillCandidate[] {
  const role = cleanRoleName(roleName) || "deze functie";
  const roleLower = role.toLowerCase();

  return [
    {
      name: `Vakinhoudelijke kennis ${role}`,
      description: `Kennis van de belangrijkste werkzaamheden, normen en praktijksituaties binnen ${roleLower}.`,
      cluster: "AI-voorstel - Algemeen",
      source: "ai",
      reason: "Elke functie vraagt om een expliciete vakinhoudelijke basis.",
      requiredLevel: 4,
      requirementType: "required",
      keywords: [],
    },
    {
      name: "Klant- en gebruikersgericht werken",
      description: "Behoeften van klanten, gebruikers of interne opdrachtgevers begrijpen en vertalen naar passend handelen.",
      cluster: "AI-voorstel - Algemeen",
      source: "ai",
      reason: "Voor vrijwel elke rol is waarde leveren aan een gebruiker, klant of opdrachtgever belangrijk.",
      requiredLevel: 3,
      requirementType: "required",
      keywords: [],
    },
    {
      name: "Probleemanalyse",
      description: "Situaties onderzoeken, oorzaken herkennen en passende oplossingen kiezen.",
      cluster: "AI-voorstel - Algemeen",
      source: "ai",
      reason: "De app vult onbekende functies aan met breed toepasbare analytische skills.",
      requiredLevel: 3,
      requirementType: "required",
      keywords: [],
    },
    {
      name: "Kwaliteitsgericht werken",
      description: "Werk uitvoeren, controleren en verbeteren met oog voor kwaliteit en afspraken.",
      cluster: "AI-voorstel - Algemeen",
      source: "ai",
      reason: "Kwaliteit borgen is relevant in uitvoerende, adviserende en leidinggevende rollen.",
      requiredLevel: 3,
      requirementType: "required",
      keywords: [],
    },
    {
      name: "Planning en prioritering",
      description: "Werkzaamheden plannen, volgorde bepalen en voortgang bewaken.",
      cluster: "AI-voorstel - Algemeen",
      source: "ai",
      reason: "Nodig om werk voorspelbaar en betrouwbaar uit te voeren.",
      requiredLevel: 3,
      requirementType: "desired",
      keywords: [],
    },
    {
      name: "Professionele communicatie",
      description: "Helder communiceren met collega's, klanten, opdrachtgevers en andere betrokkenen.",
      cluster: "AI-voorstel - Algemeen",
      source: "ai",
      reason: "Communicatie verbindt vakwerk met samenwerking en klantwaarde.",
      requiredLevel: 3,
      requirementType: "required",
      keywords: [],
    },
    {
      name: "Samenwerken",
      description: "Effectief bijdragen aan gezamenlijk resultaat en afstemmen met anderen.",
      cluster: "AI-voorstel - Algemeen",
      source: "ai",
      reason: "De meeste functies vragen om afstemming binnen een team of keten.",
      requiredLevel: 3,
      requirementType: "required",
      keywords: [],
    },
    {
      name: "Documenteren en rapporteren",
      description: "Relevante informatie vastleggen, overdragen en terugvindbaar maken.",
      cluster: "AI-voorstel - Algemeen",
      source: "ai",
      reason: "Vastlegging helpt bij overdracht, kwaliteit en verantwoording.",
      requiredLevel: 2,
      requirementType: "desired",
      keywords: [],
    },
    {
      name: "Middelen en informatie beheren",
      description: "Benodigde materialen, informatie of hulpmiddelen zorgvuldig beheren en inzetten.",
      cluster: "AI-voorstel - Algemeen",
      source: "ai",
      reason: "Veel rollen vragen om verantwoord omgaan met middelen of informatie.",
      requiredLevel: 3,
      requirementType: "desired",
      keywords: [],
    },
    {
      name: "Continu verbeteren",
      description: "Kansen voor verbetering signaleren en vertalen naar praktische aanpassingen.",
      cluster: "AI-voorstel - Algemeen",
      source: "ai",
      reason: "Maakt groei en professionalisering onderdeel van de skillkaart.",
      requiredLevel: 2,
      requirementType: "desired",
      keywords: [],
    },
    {
      name: "Digitale hulpmiddelen gebruiken",
      description: "Relevante digitale systemen, apps of informatiebronnen effectief gebruiken.",
      cluster: "AI-voorstel - Algemeen",
      source: "ai",
      reason: "Vrijwel elke moderne functie bevat een digitale component.",
      requiredLevel: 2,
      requirementType: "desired",
      keywords: [],
    },
    {
      name: "Risico's signaleren",
      description: "Risico's, afwijkingen en onveilige of ongewenste situaties tijdig herkennen.",
      cluster: "AI-voorstel - Algemeen",
      source: "ai",
      reason: "Risicobewustzijn helpt om fouten, schade of vertraging te voorkomen.",
      requiredLevel: 3,
      requirementType: "desired",
      keywords: [],
    },
  ];
}

export function getAiSuggestions(
  context: string,
  roleName: string,
  existingNames: Set<string>,
  desiredCount: number,
) {
  const normalizedSeen = new Set(existingNames);
  const role = cleanRoleName(roleName) || "deze rol";
  const suggestions = [
    ...getCatalogSuggestions(context, "ai", existingNames),
    ...getDomainCandidates(context, roleName).map((candidate) => ({
      ...candidate,
      matchedKeywords: [],
      score: 2,
    })),
    ...getGenericAiCandidates(roleName).map((candidate) => ({
      ...candidate,
      matchedKeywords: [],
      score: 1,
    })),
    ...getGenericAiCandidates(roleName).map((candidate) => ({
      ...candidate,
      name:
        candidate.name.toLowerCase().includes(role.toLowerCase()) || role === "deze rol"
          ? candidate.name
          : `${candidate.name} (${role})`,
      description: `${candidate.description} Toegepast op de context van ${role.toLowerCase()}.`,
      matchedKeywords: [],
      score: 0.8,
    })),
  ];

  return suggestions
    .filter((candidate) => {
      const normalized = normalizeSkillName(candidate.name);

      if (normalizedSeen.has(normalized)) {
        return false;
      }

      normalizedSeen.add(normalized);
      return true;
    })
    .slice(0, desiredCount);
}

export function parseManualSkillLines(input: string, existingNames: Set<string>) {
  return input
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((name) => ({
      name,
      description: `Handmatig opgevoerde skill voor deze skillkaart: ${name}.`,
      cluster: "Zelf ingevuld",
      source: "manual" as const,
      reason: "Door de gebruiker opgevoerd als benodigde skill.",
      requiredLevel: 3,
      requirementType: "required" as const,
      keywords: [],
      matchedKeywords: [],
      score: 1,
    }))
    .filter((candidate) => !existingNames.has(normalizeSkillName(candidate.name)));
}
