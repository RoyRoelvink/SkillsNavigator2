"use client";

import { useMemo, useState, useTransition } from "react";
import type { SkillSummary, SkillSuggestion } from "../../lib/api";
import { createSkillInlineAction, deleteSkillAction, suggestSkillsAction, updateSkillAction } from "./actions";

function sourceLabel(source: SkillSummary["source"]) {
  switch (source) {
    case "manual":
      return "Handmatig";
    case "import":
      return "Import";
    case "esco":
      return "ESCO";
    case "ai":
      return "AI";
    case "system":
      return "Systeem";
  }
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function SkillsClient({ initialSkills }: Readonly<{ initialSkills: SkillSummary[] }>) {
  const [skills, setSkills] = useState(initialSkills);
  const [context, setContext] = useState("");
  const [suggestions, setSuggestions] = useState<SkillSuggestion[]>([]);
  const [provider, setProvider] = useState<"openai" | "fallback" | null>(null);
  const [selectedSuggestion, setSelectedSuggestion] = useState<SkillSuggestion | null>(null);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [documents, setDocuments] = useState<Array<{ name: string; status: string; text: string }>>([]);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const existingNames = useMemo(() => new Set(skills.map((skill) => normalize(skill.name))), [skills]);
  const visibleSuggestions = suggestions.filter((suggestion) => !existingNames.has(normalize(suggestion.name)));
  const selectedSkill = selectedSkillId ? skills.find((skill) => skill.id === selectedSkillId) ?? null : null;

  async function readDocument(file: File) {
    if (file.name.toLowerCase().endsWith(".txt")) {
      return file.text();
    }

    if (file.name.toLowerCase().endsWith(".docx") || file.name.toLowerCase().endsWith(".xlsx")) {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const decoded = new TextDecoder("utf-8", { fatal: false }).decode(bytes);
      return decoded.replace(/[^\w\s.,;:!?()/-]+/g, " ").replace(/\s+/g, " ").slice(0, 12000);
    }

    if (file.name.toLowerCase().endsWith(".pdf")) {
      return `PDF-bestand: ${file.name}. Tekstextractie uit PDF vraagt in productie om een server-side parser; gebruik deze bestandsnaam en context als bronindicatie.`;
    }

    throw new Error("Bestandstype wordt niet ondersteund.");
  }

  async function handleDocuments(files: FileList | null) {
    if (!files) return;
    const nextDocuments: Array<{ name: string; status: string; text: string }> = [];

    for (const file of Array.from(files)) {
      try {
        const text = await readDocument(file);
        nextDocuments.push({ name: file.name, status: "Verwerkt", text });
      } catch (documentError) {
        nextDocuments.push({
          name: file.name,
          status: documentError instanceof Error ? documentError.message : "Kon niet worden verwerkt",
          text: "",
        });
      }
    }

    setDocuments(nextDocuments);
    setContext((current) => [current, ...nextDocuments.map((document) => document.text)].filter(Boolean).join("\n\n"));
  }

  function generateSuggestions() {
    setError(null);
    startTransition(async () => {
      try {
        const result = await suggestSkillsAction(context, 15);
        setProvider(result.provider);
        setSuggestions(result.suggestions);
        setSelectedSuggestion(result.suggestions[0] ?? null);
      } catch (suggestionError) {
        setError(suggestionError instanceof Error ? suggestionError.message : "AI-voorstellen konden niet worden gemaakt.");
      }
    });
  }

  function addSuggestion(suggestion: SkillSuggestion) {
    setError(null);
    startTransition(async () => {
      try {
        const skill = await createSkillInlineAction({
          name: suggestion.name,
          description: suggestion.description,
          source: "ai",
        });
        setSkills((current) => [...current, skill].sort((a, b) => a.name.localeCompare(b.name)));
      } catch (createError) {
        setError(createError instanceof Error ? createError.message : "Skill kon niet worden toegevoegd.");
      }
    });
  }

  return (
    <>
      <section className="contextPanel">
        <div>
          <p className="eyebrow">AI-analyse</p>
          <h2>Genereer ongeveer 15 skillvoorstellen</h2>
          <p>
            Plak een functietekst, projectbeschrijving of opgave. De AI-service maakt voorstellen met definities.
            Als er geen API-sleutel beschikbaar is, gebruikt de app een lokale fallback.
          </p>
        </div>

        <div className="contextForm">
          <label className="documentDrop">
            <span>Documenten als bron</span>
            <strong>PDF, DOCX, TXT of XLSX uploaden</strong>
            <input accept=".pdf,.docx,.txt,.xlsx" multiple onChange={(event) => handleDocuments(event.target.files)} type="file" />
          </label>
          {documents.length > 0 ? (
            <div className="documentList">
              {documents.map((document) => (
                <span key={document.name}>
                  {document.name} · {document.status}
                </span>
              ))}
            </div>
          ) : null}
          <label>
            <span>Functie, project of opgave</span>
            <textarea
              onChange={(event) => setContext(event.target.value)}
              placeholder="Bijvoorbeeld: projectleider digitalisering, procesoptimalisatie, dashboards, stakeholdercommunicatie en capaciteitsplanning."
              rows={5}
              value={context}
            />
          </label>
          <div className="formActions">
            <button disabled={isPending || !context.trim()} onClick={generateSuggestions} type="button">
              AI-voorstellen maken
            </button>
          </div>
          {provider ? (
            <p className="mutedText">
              Bron: {provider === "openai" ? "OpenAI" : "lokale fallback zolang er geen AI-sleutel beschikbaar is"}.
            </p>
          ) : null}
          {error ? <p className="formError">{error}</p> : null}
        </div>

        {suggestions.length > 0 ? (
          <div className="skillSuggestionWorkbench">
            <section>
              <div className="compactSectionHeader">
                <h2>Voorstellen</h2>
                <span>{visibleSuggestions.length} beschikbaar</span>
              </div>
              <div className="compactCandidateList">
                {visibleSuggestions.map((suggestion) => (
                  <article className="compactCandidateCard" key={suggestion.name}>
                    <button className="textButton" onClick={() => setSelectedSuggestion(suggestion)} type="button">
                      <strong>{suggestion.name}</strong>
                      <span>{suggestion.cluster}</span>
                      <p>{suggestion.description}</p>
                    </button>
                    <button disabled={isPending} onClick={() => addSuggestion(suggestion)} type="button">
                      Toevoegen
                    </button>
                  </article>
                ))}
              </div>
            </section>
            <aside className="skillDetailPanel">
              {selectedSuggestion ? (
                <>
                  <p className="eyebrow">Voorstel</p>
                  <h2>{selectedSuggestion.name}</h2>
                  <p>{selectedSuggestion.description}</p>
                  <dl>
                    <div>
                      <dt>Cluster</dt>
                      <dd>{selectedSuggestion.cluster}</dd>
                    </div>
                    <div>
                      <dt>Waarom voorgesteld</dt>
                      <dd>{selectedSuggestion.reason}</dd>
                    </div>
                  </dl>
                </>
              ) : (
                <p className="mutedText">Klik links op een voorstel om de definitie te bekijken.</p>
              )}
            </aside>
          </div>
        ) : null}
      </section>

      <section className="panel panelHeader skillLibraryHeader">
        <div>
          <h2>Skillbibliotheek</h2>
          <p>{skills.length} skills per organisatie</p>
        </div>
      </section>

      <section className="skillLibraryLayout">
        <div className="tablePanel" aria-label="Skillbibliotheek">
          {skills.length === 0 ? (
            <div className="emptyState">
              <h2>Nog geen skills</h2>
              <p>Voeg een skill toe om de bibliotheek op te bouwen.</p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Naam</th>
                  <th>Bron</th>
                  <th>Skillkaarten</th>
                  <th>Scores</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {skills.map((skill) => (
                  <tr key={skill.id}>
                    <td>
                      <button className="tableTextButton" onClick={() => setSelectedSkillId(skill.id)} type="button">
                        <strong>{skill.name}</strong>
                      </button>
                    </td>
                    <td>{sourceLabel(skill.source)}</td>
                    <td>{skill._count.profileRequirements}</td>
                    <td>{skill._count.assessmentScores}</td>
                    <td>
                      <span className={`statusPill status-${skill.status}`}>
                        {skill.status === "active" ? "Actief" : skill.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <aside className="skillDetailPanel">
          {selectedSkill ? (
            <form action={updateSkillAction.bind(null, selectedSkill.id)} key={selectedSkill.id}>
              <p className="eyebrow">Skilldetails</p>
              <label>
                <span>Naam</span>
                <input defaultValue={selectedSkill.name} name="name" required />
              </label>
              <label>
                <span>Definitie</span>
                <textarea defaultValue={selectedSkill.description ?? ""} name="description" rows={6} />
              </label>
              <dl>
                <div>
                  <dt>Bron</dt>
                  <dd>{sourceLabel(selectedSkill.source)}</dd>
                </div>
                <div>
                  <dt>Gebruik</dt>
                  <dd>
                    {selectedSkill._count.profileRequirements} skillkaarten, {selectedSkill._count.assessmentScores} scores
                  </dd>
                </div>
              </dl>
              <div className="formActions">
                <button type="submit">Wijzigingen opslaan</button>
              </div>
              <div className="formActions">
                <button
                  className="smallDangerButton"
                  formAction={deleteSkillAction.bind(null, selectedSkill.id)}
                  type="submit"
                >
                  Verwijderen
                </button>
              </div>
            </form>
          ) : (
            <p className="mutedText">Klik op een skill om definitie, metadata en beheeropties te bekijken.</p>
          )}
        </aside>
      </section>
    </>
  );
}
