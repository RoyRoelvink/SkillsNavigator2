"use client";

import { useMemo, useState } from "react";
import type { DepartmentSummary, JobRoleSummary } from "../../../lib/api";
import type { SkillCandidate } from "../../../lib/skill-sources";

type CandidateWithIndex = SkillCandidate & { index: number };

type BuilderInitialState = {
  context: string;
  desiredCount: number;
  includeAi: boolean;
  includeEsco: boolean;
  manualSkills: string;
  newDepartmentName: string;
  newJobRoleDescription: string;
  newJobRoleName: string;
  selectedDescription: string;
  targetDisplay: string;
  targetId: string;
  targetType: string;
  workItemName: string;
};

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  candidates: CandidateWithIndex[];
  departments: DepartmentSummary[];
  initial: BuilderInitialState;
  jobRoles: JobRoleSummary[];
};

function sourceLabel(source: "manual" | "esco" | "ai") {
  switch (source) {
    case "manual":
      return "Zelf";
    case "esco":
      return "ESCO";
    case "ai":
      return "AI";
  }
}

function requirementLabel(type: "required" | "desired") {
  return type === "required" ? "Verplicht" : "Wenselijk";
}

function profileName(targetDisplay: string) {
  return targetDisplay ? `Skillkaart - ${targetDisplay}` : "Skillkaart";
}

export function SkillProfileBuilderClient({
  action,
  candidates,
  departments,
  initial,
  jobRoles,
}: Props) {
  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);
  const [targetType, setTargetType] = useState(initial.targetType);
  const [createNewTarget, setCreateNewTarget] = useState(
    Boolean(initial.newJobRoleName || initial.newDepartmentName || initial.workItemName),
  );
  const [candidateSettings, setCandidateSettings] = useState<
    Record<number, { requiredLevel: number; requirementType: "required" | "desired" }>
  >({});
  const [targetId, setTargetId] = useState(initial.targetId);
  const [newJobRoleName, setNewJobRoleName] = useState(initial.newJobRoleName);
  const [newDepartmentName, setNewDepartmentName] = useState(initial.newDepartmentName);
  const [workItemName, setWorkItemName] = useState(initial.workItemName);
  const selectedJobRole = targetType === "job_role" ? jobRoles.find((jobRole) => jobRole.id === targetId) : undefined;
  const selectedDepartment =
    targetType === "department" ? departments.find((department) => department.id === targetId) : undefined;
  const targetOptions = targetType === "job_role" ? jobRoles : targetType === "department" ? departments : [];
  const targetTypeLabel =
    targetType === "job_role" ? "functie" : targetType === "department" ? "afdeling" : "project/opgave";
  const targetDisplay =
    targetType === "job_role"
      ? selectedJobRole?.name || newJobRoleName
      : targetType === "department"
        ? selectedDepartment?.name || newDepartmentName
        : workItemName || initial.targetDisplay;
  const description =
    targetType === "job_role"
      ? selectedJobRole?.description || initial.newJobRoleDescription || initial.context || initial.selectedDescription
      : targetType === "department"
        ? selectedDepartment?.description || initial.context || initial.selectedDescription
        : initial.context || initial.selectedDescription;
  const selectedCandidates = useMemo(
    () => candidates.filter((candidate) => selectedIndexes.includes(candidate.index)),
    [candidates, selectedIndexes],
  );
  const availableCandidates = candidates.filter(
    (candidate) => !selectedIndexes.includes(candidate.index),
  );

  function addCandidate(index: number) {
    setSelectedIndexes((current) => (current.includes(index) ? current : [...current, index]));
    const candidate = candidates.find((item) => item.index === index);

    if (candidate) {
      setCandidateSettings((current) => ({
        ...current,
        [index]: current[index] ?? {
          requiredLevel: candidate.requiredLevel,
          requirementType: candidate.requirementType,
        },
      }));
    }
  }

  function removeCandidate(index: number) {
    setSelectedIndexes((current) => current.filter((selectedIndex) => selectedIndex !== index));
  }

  function updateCandidateSetting(
    index: number,
    setting: Partial<{ requiredLevel: number; requirementType: "required" | "desired" }>,
  ) {
    const candidate = candidates.find((item) => item.index === index);

    if (!candidate) {
      return;
    }

    setCandidateSettings((current) => ({
      ...current,
      [index]: {
        requiredLevel: current[index]?.requiredLevel ?? candidate.requiredLevel,
        requirementType: current[index]?.requirementType ?? candidate.requirementType,
        ...setting,
      },
    }));
  }

  return (
    <>
      <section className="builderIntro compactBuilderIntro">
        <div>
          <h2>Bepaal benodigde skills per functie, afdeling, project of opgave</h2>
          <p>
            Links maak je voorstellen via eigen invoer, ESCO en AI. Rechts groeit direct de skillkaart
            die je opslaat.
          </p>
        </div>
        <div className="builderCount">
          <span>Doel</span>
          <strong>{initial.desiredCount}</strong>
          <small>skills</small>
        </div>
      </section>

      <section className="builderWorkbench">
        <section className="builderPanel compactBuilderPanel">
          <form action="/skillkaarten/bouwer" className="compactBuilderForm">
            <div className="compactBuilderGrid">
              <label>
                <span>Type</span>
                <select
                  name="targetType"
                  value={targetType}
                  onChange={(event) => {
                    setTargetType(event.target.value);
                    setTargetId("");
                    setCreateNewTarget(false);
                  }}
                >
                  <option value="job_role">Functie</option>
                  <option value="department">Afdeling</option>
                  <option value="work_item">Project/opgave</option>
                </select>
              </label>

              <label>
                <span>Aantal</span>
                <select defaultValue={String(initial.desiredCount)} name="desiredCount">
                  <option value="10">10</option>
                  <option value="15">15</option>
                  <option value="20">20</option>
                  <option value="25">25</option>
                </select>
              </label>
            </div>

            {targetType !== "work_item" ? (
              <div className="targetChoicePanel">
                <label className="toggleLine">
                  <input
                    checked={createNewTarget}
                    type="checkbox"
                    onChange={(event) => {
                      setCreateNewTarget(event.target.checked);
                      setTargetId("");
                    }}
                  />
                  <span>Ik wil een nieuwe {targetTypeLabel} toevoegen</span>
                </label>

                {!createNewTarget ? (
                  <label>
                    <span>Bestaande {targetTypeLabel}</span>
                    <select
                      name="targetId"
                      onChange={(event) => setTargetId(event.target.value)}
                      value={targetId}
                    >
                      <option value="">Kies een bestaande {targetTypeLabel}</option>
                      {targetOptions.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}

                {createNewTarget && targetType === "job_role" ? (
                  <label>
                    <span>Nieuwe functie</span>
                    <input
                      name="newJobRoleName"
                      onChange={(event) => setNewJobRoleName(event.target.value)}
                      placeholder="Bijv. Sr adviseur"
                      type="text"
                      value={newJobRoleName}
                    />
                  </label>
                ) : null}

                {createNewTarget && targetType === "department" ? (
                  <label>
                    <span>Nieuwe afdeling</span>
                    <input
                      name="newDepartmentName"
                      onChange={(event) => setNewDepartmentName(event.target.value)}
                      placeholder="Bijv. Wonen en Zorg"
                      type="text"
                      value={newDepartmentName}
                    />
                  </label>
                ) : null}
              </div>
            ) : null}

            {selectedJobRole?.description ? (
              <div className="selectedTargetDescription">
                <strong>Omschrijving functie</strong>
                <p>{selectedJobRole.description}</p>
              </div>
            ) : null}

            {targetType === "work_item" ? (
              <label>
                <span>Project/opgave</span>
                <input
                  name="workItemName"
                  onChange={(event) => setWorkItemName(event.target.value)}
                  placeholder="Naam project"
                  type="text"
                  value={workItemName}
                />
              </label>
            ) : null}

            <label>
              <span>
                {createNewTarget || targetType === "work_item"
                  ? `Omschrijving nieuwe ${targetTypeLabel}/context`
                  : `Context voor ${targetTypeLabel}`}
              </span>
              <textarea
                defaultValue={initial.newJobRoleDescription || initial.context}
                name="context"
                placeholder="Korte omschrijving van werk, taken en verantwoordelijkheden."
                rows={3}
              />
            </label>

            <label>
              <span>Zelf skills invullen, een per regel</span>
              <textarea
                defaultValue={initial.manualSkills}
                name="manualSkills"
                placeholder="Bijv. bestuurlijke sensitiviteit"
                rows={3}
              />
            </label>

            <div className="sourceToggleGrid compactSourceGrid" aria-label="Bronnen">
              <label>
                <input name="includeEsco" type="hidden" value="off" />
                <input defaultChecked={initial.includeEsco} name="includeEsco" type="checkbox" value="on" />
                <span>ESCO</span>
              </label>
              <label>
                <input name="includeAi" type="hidden" value="off" />
                <input defaultChecked={initial.includeAi} name="includeAi" type="checkbox" value="on" />
                <span>AI</span>
              </label>
              <button type="submit">Voorstellen maken</button>
            </div>
          </form>

          <div className="candidateColumn">
            <div className="compactSectionHeader">
              <h2>Voorstellen</h2>
              <span>{availableCandidates.length} beschikbaar</span>
            </div>
            {availableCandidates.length === 0 ? (
              <div className="emptyState compactEmptyState">
                <h2>Geen voorstellen links</h2>
                <p>Maak voorstellen of haal gekozen skills rechts weer terug.</p>
              </div>
            ) : (
              <div className="compactCandidateList">
                {availableCandidates.map((candidate) => (
                  <article className="compactCandidateCard" key={`${candidate.source}-${candidate.name}`}>
                    <div>
                      <strong>{candidate.name}</strong>
                      <span>
                        {sourceLabel(candidate.source)} · niveau {candidate.requiredLevel} ·{" "}
                        {requirementLabel(candidate.requirementType)}
                      </span>
                    </div>
                    <button type="button" onClick={() => addCandidate(candidate.index)}>
                      Toevoegen
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="skillcardPreview">
          <form action={action}>
            <input name="targetType" type="hidden" value={targetType} />
            <input name="targetId" type="hidden" value={targetId} />
            <input name="newJobRoleName" type="hidden" value={newJobRoleName} />
            <input name="newDepartmentName" type="hidden" value={newDepartmentName} />
            <input name="newJobRoleDescription" type="hidden" value={description} />
            <input name="workItemName" type="hidden" value={workItemName} />
            <input name="name" type="hidden" value={profileName(targetDisplay)} />
            <input name="description" type="hidden" value={description} />

            <div className="skillcardPreviewHeader">
              <div>
                <p className="eyebrow">Concept skillkaart</p>
                <h2>{profileName(targetDisplay)}</h2>
                <p>{description || "Kies links een functie, afdeling of opgave."}</p>
              </div>
              <span>{selectedCandidates.length} skills</span>
            </div>

            {selectedCandidates.length === 0 ? (
              <div className="emptySkillcard">
                <h3>Nog geen skills gekozen</h3>
                <p>Klik links op Toevoegen om skills op deze skillkaart te plaatsen.</p>
              </div>
            ) : (
              <div className="selectedSkillList">
                {selectedCandidates.map((candidate) => (
                  <article className="selectedSkillCard" key={`${candidate.source}-${candidate.name}`}>
                    {(() => {
                      const setting = candidateSettings[candidate.index] ?? {
                        requiredLevel: candidate.requiredLevel,
                        requirementType: candidate.requirementType,
                      };

                      return (
                        <>
                    <button
                      aria-label={`${candidate.name} verwijderen`}
                      type="button"
                      onClick={() => removeCandidate(candidate.index)}
                    >
                      x
                    </button>
                    <strong>{candidate.name}</strong>
                    <span>
                      {sourceLabel(candidate.source)}
                    </span>
                    <div className="selectedSkillControls">
                      <label>
                        <span>Niveau</span>
                        <select
                          value={String(setting.requiredLevel)}
                          onChange={(event) =>
                            updateCandidateSetting(candidate.index, {
                              requiredLevel: Number(event.target.value),
                            })
                          }
                        >
                          <option value="1">1</option>
                          <option value="2">2</option>
                          <option value="3">3</option>
                          <option value="4">4</option>
                          <option value="5">5</option>
                        </select>
                      </label>
                      <label>
                        <span>Type</span>
                        <select
                          value={setting.requirementType}
                          onChange={(event) =>
                            updateCandidateSetting(candidate.index, {
                              requirementType:
                                event.target.value === "desired" ? "desired" : "required",
                            })
                          }
                        >
                          <option value="required">Verplicht</option>
                          <option value="desired">Wenselijk</option>
                        </select>
                      </label>
                    </div>
                    <input name="selectedCandidate" type="hidden" value={candidate.index} />
                    <input name={`candidateName-${candidate.index}`} type="hidden" value={candidate.name} />
                    <input
                      name={`candidateDescription-${candidate.index}`}
                      type="hidden"
                      value={candidate.description}
                    />
                    <input name={`candidateSource-${candidate.index}`} type="hidden" value={candidate.source} />
                    <input
                      name={`candidateLevel-${candidate.index}`}
                      type="hidden"
                      value={setting.requiredLevel}
                    />
                    <input
                      name={`candidateRequirementType-${candidate.index}`}
                      type="hidden"
                      value={setting.requirementType}
                    />
                        </>
                      );
                    })()}
                  </article>
                ))}
              </div>
            )}

            <div className="formActions">
              <button disabled={selectedCandidates.length === 0 || !targetDisplay} type="submit">
                Skillkaart opslaan
              </button>
            </div>
          </form>
        </section>
      </section>
    </>
  );
}
