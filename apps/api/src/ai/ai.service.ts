import { Injectable, Logger } from "@nestjs/common";

export type SkillSuggestion = {
  name: string;
  description: string;
  cluster: string;
  reason: string;
};

const fallbackSkills: SkillSuggestion[] = [
  { name: "Stakeholdermanagement", description: "Belangen en verwachtingen van betrokkenen actief managen.", cluster: "Samenwerking", reason: "Vaak nodig bij projecten en opgaven met meerdere belangen." },
  { name: "Procesanalyse", description: "Werkprocessen ontleden, knelpunten vinden en verbeteringen ontwerpen.", cluster: "Organisatieontwikkeling", reason: "Past bij optimalisatie en digitalisering." },
  { name: "Datagedreven besluitvorming", description: "Data gebruiken om keuzes te onderbouwen en effecten te volgen.", cluster: "Datagedreven werken", reason: "Relevant bij dashboards, KPI's en sturing." },
  { name: "Verandermanagement", description: "Mensen en teams begeleiden bij organisatorische verandering.", cluster: "Verandering", reason: "Nodig om nieuwe werkwijzen te laten landen." },
  { name: "Projectsturing", description: "Planning, voortgang, risico's en resultaten van projecten bewaken.", cluster: "Projecten", reason: "Basisvaardigheid voor project- en opgavewerk." },
  { name: "Omgevingsbewustzijn", description: "Externe ontwikkelingen herkennen en vertalen naar handelen.", cluster: "Professioneel handelen", reason: "Belangrijk voor publieke en bestuurlijke context." },
  { name: "Bestuurlijke sensitiviteit", description: "Aanvoelen hoe besluitvorming, belangen en verhoudingen werken.", cluster: "Besturing", reason: "Relevant in Nederlandse organisaties met bestuurlijke besluitvorming." },
  { name: "Communicatieve vaardigheid", description: "Helder, doelgroepgericht en overtuigend communiceren.", cluster: "Communicatie", reason: "Breed inzetbaar in vrijwel alle rollen." },
  { name: "Capaciteitsplanning", description: "Benodigde en beschikbare inzet vertalen naar planning en keuzes.", cluster: "Workforce planning", reason: "Sluit aan op capaciteitsmanagement." },
  { name: "Kwaliteitsgericht werken", description: "Werk leveren en verbeteren volgens afgesproken kwaliteitsnormen.", cluster: "Uitvoering", reason: "Helpt bij betrouwbare dienstverlening." },
  { name: "Probleemanalyse", description: "Oorzaken, verbanden en oplossingsrichtingen scherp krijgen.", cluster: "Analyse", reason: "Nodig voor complexe vraagstukken." },
  { name: "Samenwerken", description: "Effectief bijdragen aan gezamenlijke resultaten met anderen.", cluster: "Samenwerking", reason: "Essentieel in teams en ketens." },
  { name: "Klantgerichtheid", description: "Behoeften van interne of externe klanten vertalen naar goede dienstverlening.", cluster: "Dienstverlening", reason: "Past bij servicegerichte functies." },
  { name: "Digitale vaardigheid", description: "Digitale middelen effectief en veilig gebruiken in het werk.", cluster: "Digitaal", reason: "Breed nodig in moderne organisaties." },
  { name: "AI-geletterdheid", description: "AI verantwoord begrijpen, beoordelen en toepassen.", cluster: "AI", reason: "Belangrijk voor toekomstbestendige teams." },
];

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);

  async suggestSkills(context: string, desiredCount = 15): Promise<{ provider: "openai" | "fallback"; suggestions: SkillSuggestion[] }> {
    const apiKey = process.env.OPENAI_API_KEY;
    const trimmedContext = context.trim();

    if (!apiKey || !trimmedContext) {
      return { provider: "fallback", suggestions: this.fallback(trimmedContext, desiredCount) };
    }

    try {
      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: process.env.OPENAI_SKILL_MODEL ?? "gpt-4.1-mini",
          input: [
            {
              role: "system",
              content:
                "Je genereert Nederlandse skillvoorstellen voor HR skillmanagement. Antwoord uitsluitend met geldige JSON.",
            },
            {
              role: "user",
              content: `Maak ongeveer ${desiredCount} skills voor deze context. Geef JSON met key suggestions, elk item heeft name, description, cluster, reason. Context: ${trimmedContext}`,
            },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI gaf status ${response.status}`);
      }

      const json = (await response.json()) as { output_text?: string; output?: Array<{ content?: Array<{ text?: string }> }> };
      const text = json.output_text ?? json.output?.flatMap((item) => item.content ?? []).map((item) => item.text ?? "").join("") ?? "";
      const parsed = JSON.parse(text) as { suggestions?: SkillSuggestion[] };
      const suggestions = (parsed.suggestions ?? []).filter((item) => item.name && item.description).slice(0, desiredCount);

      return { provider: "openai", suggestions: suggestions.length ? suggestions : this.fallback(trimmedContext, desiredCount) };
    } catch (error) {
      this.logger.warn(`AI skill suggestions fell back locally: ${error instanceof Error ? error.message : "unknown error"}`);
      return { provider: "fallback", suggestions: this.fallback(trimmedContext, desiredCount) };
    }
  }

  private fallback(context: string, desiredCount: number) {
    const normalized = context.toLowerCase();
    return fallbackSkills
      .map((skill) => ({
        ...skill,
        score:
          Number(normalized.includes(skill.name.toLowerCase())) +
          Number(skill.reason.toLowerCase().split(" ").some((token) => token.length > 5 && normalized.includes(token))),
      }))
      .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
      .slice(0, desiredCount)
      .map(({ score: _score, ...skill }) => skill);
  }
}
