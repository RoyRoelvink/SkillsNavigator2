import Link from "next/link";
import { AppShell } from "../../../components/app-shell";
import { getSkillAssessments } from "../../../lib/api";

export const dynamic = "force-dynamic";

type GroupBy = "total" | "job_role" | "department" | "team" | "employee";

type MatrixEntry = {
  assessmentId: string;
  assessmentDate: string;
  employeeId: string;
  employeeName: string;
  jobRole: string;
  department: string;
  current: number | null;
  required: number | null;
};

type MatrixCell = {
  average: number | null;
  requiredAverage: number | null;
  count: number;
  delta: number | null;
  entries: MatrixEntry[];
};

function searchValue(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}

function groupLabel(groupBy: GroupBy) {
  switch (groupBy) {
    case "total":
      return "Totaal";
    case "job_role":
      return "Functie";
    case "department":
      return "Afdeling";
    case "team":
      return "Team";
    case "employee":
      return "Medewerker";
  }
}

function getGroupKey(groupBy: GroupBy, assessment: Awaited<ReturnType<typeof getSkillAssessments>>[number]) {
  if (groupBy === "total") {
    return { id: "total", label: "Totaal organisatie" };
  }

  if (groupBy === "job_role") {
    return {
      id: assessment.employee.jobRole?.id ?? "no-job-role",
      label: assessment.employee.jobRole?.name ?? "Geen functie",
    };
  }

  if (groupBy === "team") {
    return {
      id: assessment.employee.team?.id ?? "no-team",
      label: assessment.employee.team?.name ?? "Geen team",
    };
  }

  if (groupBy === "employee") {
    return {
      id: assessment.employee.id,
      label: assessment.employee.displayName,
    };
  }

  return {
    id: assessment.employee.department?.id ?? "no-department",
    label: assessment.employee.department?.name ?? "Geen afdeling",
  };
}

function radarPoints(values: Array<{ value: number | null }>, max = 5) {
  const center = 210;
  const radius = 118;
  return values
    .map((item, index) => {
      const angle = (Math.PI * 2 * index) / values.length - Math.PI / 2;
      const distance = ((item.value ?? 0) / max) * radius;
      return `${center + Math.cos(angle) * distance},${center + Math.sin(angle) * distance}`;
    })
    .join(" ");
}

function averageCell(entries: MatrixEntry[]): MatrixCell {
  if (entries.length === 0) {
    return {
      average: null,
      requiredAverage: null,
      count: 0,
      delta: null,
      entries,
    };
  }

  const currentEntries = entries.filter((entry) => entry.current !== null);
  const requiredEntries = entries.filter((entry) => entry.required !== null);
  const average =
    currentEntries.length === 0
      ? null
      : currentEntries.reduce((sum, entry) => sum + (entry.current ?? 0), 0) / currentEntries.length;
  const requiredAverage =
    requiredEntries.length === 0
      ? null
      : requiredEntries.reduce((sum, entry) => sum + (entry.required ?? 0), 0) / requiredEntries.length;

  return {
    average,
    requiredAverage,
    count: entries.length,
    delta: average === null || requiredAverage === null ? null : Math.round((average - requiredAverage) * 10) / 10,
    entries,
  };
}

function cellClass(cell: MatrixCell | undefined) {
  if (!cell || cell.average === null || cell.requiredAverage === null || cell.delta === null) {
    return "matrixEmpty";
  }

  if (cell.delta < 0) {
    return "matrixLow";
  }

  if (cell.delta === 0) {
    return "matrixOnLevel";
  }

  return "matrixAbove";
}

function gapClass(entry: MatrixEntry) {
  if (entry.current === null || entry.required === null) {
    return "gapNeutral";
  }

  const delta = entry.current - entry.required;

  if (delta < 0) {
    return "gapRisk";
  }

  if (delta === 0) {
    return "gapGood";
  }

  return "gapStrong";
}

function formatScore(value: number | null) {
  if (value === null) {
    return "-";
  }

  return value.toFixed(1).replace(".", ",");
}

function formatDelta(value: number | null) {
  if (value === null) {
    return "-";
  }

  if (value === 0) {
    return "0";
  }

  return `${value > 0 ? "+" : ""}${value.toFixed(1).replace(".", ",")}`;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("nl-NL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));
}

function compactRadarLabel(name: string) {
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length <= 2 && name.length <= 20) {
    return name;
  }

  return `${words.slice(0, 2).join(" ")}${words.length > 2 ? "..." : ""}`;
}

function matrixUrl(
  detailBy: GroupBy,
  groupId: string,
  skillId: string,
  scopeType: GroupBy,
  scopeId: string,
) {
  const params = new URLSearchParams({
    scopeType,
    scopeId,
    detailBy,
    selectedGroupId: groupId,
    selectedSkillId: skillId,
  });

  return `/rapportages/skills-matrix?${params.toString()}`;
}

export default async function SkillsMatrixPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = searchParams ? await searchParams : {};
  const legacyGroupBy = searchValue(params.groupBy);
  const scopeType = (searchValue(params.scopeType) || legacyGroupBy || "job_role") as GroupBy;
  const scopeId = searchValue(params.scopeId) || "all";
  const detailBy = (searchValue(params.detailBy) || "total") as GroupBy;
  const selectedGroupId = searchValue(params.selectedGroupId);
  const selectedSkillId = searchValue(params.selectedSkillId);
  const assessments = await getSkillAssessments();

  const latestAssessmentByEmployee = new Map<string, (typeof assessments)[number]>();
  for (const assessment of assessments) {
    const current = latestAssessmentByEmployee.get(assessment.employee.id);
    if (!current || new Date(assessment.assessmentDate) > new Date(current.assessmentDate)) {
      latestAssessmentByEmployee.set(assessment.employee.id, assessment);
    }
  }

  const latestAssessments = Array.from(latestAssessmentByEmployee.values());
  const scopeOptions = Array.from(
    latestAssessments
      .reduce((options, assessment) => {
        const option = getGroupKey(scopeType, assessment);
        options.set(option.id, option.label);
        return options;
      }, new Map<string, string>())
      .entries(),
  )
    .map(([id, label]) => ({ id, label }))
    .sort((a, b) => a.label.localeCompare(b.label));
  const scopedAssessments =
    scopeType === "total" || scopeId === "all"
      ? latestAssessments
      : latestAssessments.filter((assessment) => getGroupKey(scopeType, assessment).id === scopeId);
  const selectedScopeLabel =
    scopeType === "total"
      ? "Totaal organisatie"
      : scopeId === "all"
        ? `Alle ${groupLabel(scopeType).toLowerCase()}en`
        : scopeOptions.find((option) => option.id === scopeId)?.label ?? "Selectie";
  const skillMap = new Map<string, string>();
  const groupMap = new Map<
    string,
    {
      label: string;
      employeeIds: Set<string>;
      scores: Map<string, MatrixEntry[]>;
      allEntries: MatrixEntry[];
    }
  >();
  const entriesBySkill = new Map<string, MatrixEntry[]>();

  for (const assessment of scopedAssessments) {
    const group = getGroupKey(detailBy, assessment);

    if (!groupMap.has(group.id)) {
      groupMap.set(group.id, {
        label: group.label,
        employeeIds: new Set(),
        scores: new Map(),
        allEntries: [],
      });
    }

    const groupEntry = groupMap.get(group.id);
    if (!groupEntry) {
      continue;
    }

    groupEntry.employeeIds.add(assessment.employee.id);

    for (const score of assessment.scores) {
      if (
        !score.skill ||
        (score.currentLevel === null &&
          (score.requiredLevelSnapshot === null || score.requiredLevelSnapshot === undefined))
      ) {
        continue;
      }

      const entry: MatrixEntry = {
        assessmentId: assessment.id,
        assessmentDate: assessment.assessmentDate,
        employeeId: assessment.employee.id,
        employeeName: assessment.employee.displayName,
        jobRole: assessment.employee.jobRole?.name ?? "Geen functie",
        department: assessment.employee.department?.name ?? "Geen afdeling",
        current: score.currentLevel,
        required: score.requiredLevelSnapshot ?? null,
      };

      skillMap.set(score.skill.id, score.skill.name);

      if (!groupEntry.scores.has(score.skill.id)) {
        groupEntry.scores.set(score.skill.id, []);
      }

      if (!entriesBySkill.has(score.skill.id)) {
        entriesBySkill.set(score.skill.id, []);
      }

      groupEntry.scores.get(score.skill.id)?.push(entry);
      groupEntry.allEntries.push(entry);
      entriesBySkill.get(score.skill.id)?.push(entry);
    }
  }

  const skills = Array.from(skillMap.entries())
    .map(([id, name]) => ({ id, name }))
    .sort((a, b) => a.name.localeCompare(b.name));
  const groups = Array.from(groupMap.entries())
    .map(([id, group]) => {
      const cells = new Map<string, MatrixCell>();

      for (const skill of skills) {
        cells.set(skill.id, averageCell(group.scores.get(skill.id) ?? []));
      }

      return {
        id,
        label: group.label,
        employees: group.employeeIds.size,
        cells,
        totalCell: averageCell(group.allEntries),
      };
    })
    .sort((a, b) => a.label.localeCompare(b.label));
  const visibleGroups = groups;
  const visibleEntriesBySkill = new Map<string, MatrixEntry[]>();
  for (const group of visibleGroups) {
    for (const skill of skills) {
      const entries = group.cells.get(skill.id)?.entries ?? [];
      if (!visibleEntriesBySkill.has(skill.id)) {
        visibleEntriesBySkill.set(skill.id, []);
      }
      visibleEntriesBySkill.get(skill.id)?.push(...entries);
    }
  }
  const columnTotals = new Map(skills.map((skill) => [skill.id, averageCell(visibleEntriesBySkill.get(skill.id) ?? [])]));
  const visibleSkills = skills.filter((skill) => (columnTotals.get(skill.id)?.count ?? 0) > 0);
  const grandTotal = averageCell(Array.from(visibleEntriesBySkill.values()).flat());
  const measuredCells = visibleGroups.flatMap((group) =>
    visibleSkills
      .map((skill) => group.cells.get(skill.id))
      .filter((cell): cell is MatrixCell => Boolean(cell && cell.count > 0)),
  );
  const belowCount = measuredCells.filter((cell) => (cell.delta ?? 0) < 0).length;
  const onOrAboveCount = measuredCells.filter((cell) => (cell.delta ?? -1) >= 0).length;
  const selectedGroup = visibleGroups.find((group) => group.id === selectedGroupId) ?? groups.find((group) => group.id === selectedGroupId);
  const selectedSkill = visibleSkills.find((skill) => skill.id === selectedSkillId);
  const selectedCell = selectedGroup?.cells.get(selectedSkillId);
  const radarCells = new Map(visibleSkills.map((skill) => [skill.id, columnTotals.get(skill.id) ?? averageCell([])]));
  const radarSkills = visibleSkills.filter((skill) => {
    const cell = radarCells.get(skill.id);
    return cell?.average !== null || cell?.requiredAverage !== null;
  }).slice(0, 24);
  const radarScopeLabel = `${selectedScopeLabel} - ${groupLabel(detailBy).toLowerCase()}`;

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Rapportages</p>
          <h1>Skills Matrix</h1>
        </div>
        <Link className="secondaryButton" href="/skillscans">
          Naar skillscans
        </Link>
      </header>

      <section className="matrixHero">
        <div>
          <div className="matrixFilter" aria-label="Selectie voor matrix">
            <span>Selectie op</span>
            <div className="matrixGroupSwitch">
              {[
                { value: "total", label: "Totaal" },
                { value: "job_role", label: "Functie" },
                { value: "department", label: "Afdeling" },
                { value: "team", label: "Team" },
                { value: "employee", label: "Medewerker" },
              ].map((option) => (
                <Link
                  aria-current={scopeType === option.value ? "page" : undefined}
                  className={scopeType === option.value ? "active" : ""}
                  href={`/rapportages/skills-matrix?scopeType=${option.value}&scopeId=all&detailBy=total`}
                  key={option.value}
                >
                  {option.label}
                </Link>
              ))}
            </div>
          </div>
          <form className="matrixScopeForm" action="/rapportages/skills-matrix">
            <input name="scopeType" type="hidden" value={scopeType} />
            <input name="detailBy" type="hidden" value={detailBy} />
            <label>
              <span>Specifieke selectie</span>
              <select defaultValue={scopeId} name="scopeId">
                <option value="all">Alles tonen</option>
                {scopeOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit">Toepassen</button>
          </form>
          <h2>Groepsbeeld van skillscans</h2>
          <p>
            Kies eerst de selectie voor je analyse. Daarbinnen kies je hieronder het detailniveau van het inzicht.
          </p>
        </div>
      </section>

      <section className="metricGrid" aria-label="Matrix kerncijfers">
        <div>
          <span>Medewerkers met scan</span>
          <strong>{new Set(scopedAssessments.map((assessment) => assessment.employee.id)).size}</strong>
        </div>
        <div>
          <span>Selectie</span>
          <strong>{selectedScopeLabel}</strong>
        </div>
        <div>
          <span>Onder gewenst</span>
          <strong>{belowCount}</strong>
        </div>
        <div>
          <span>Op/boven niveau</span>
          <strong>{onOrAboveCount}</strong>
        </div>
      </section>

      <section className="matrixDrilldownPanel" aria-label="Detailniveau matrix">
        <div>
          <p className="eyebrow">Inzicht tonen als</p>
          <h2>Detailniveau binnen selectie</h2>
          <p>{selectedScopeLabel}: kies of je dit als totaal, per medewerker, functie of team wilt bekijken.</p>
        </div>
        <div className="matrixGroupSwitch">
          {[
            { value: "total", label: "Totaal" },
            { value: "employee", label: "Medewerker" },
            { value: "job_role", label: "Functie" },
            { value: "team", label: "Team" },
            { value: "department", label: "Afdeling" },
          ].map((option) => (
            <Link
              aria-current={detailBy === option.value ? "page" : undefined}
              className={detailBy === option.value ? "active" : ""}
              href={`/rapportages/skills-matrix?scopeType=${scopeType}&scopeId=${scopeId}&detailBy=${option.value}`}
              key={option.value}
            >
              {option.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="matrixLegend" aria-label="Legenda">
        <span className="matrixLow">Onder gewenst</span>
        <span className="matrixOnLevel">Op niveau</span>
        <span className="matrixAbove">Boven niveau</span>
        <span className="matrixTotalCell">Totaal gemiddelde</span>
        <span className="matrixEmpty">Geen data</span>
      </section>

      {visibleGroups.length > 0 && radarSkills.length > 0 ? (
        <details className="radarPanel" open>
          <summary>
            <div>
              <p className="eyebrow">Visualisatie</p>
              <h2>Radarbeeld huidige versus gewenste skills</h2>
              <p>
                Getoond voor {radarScopeLabel}. Alleen skills met ingevulde norm en score worden meegenomen.
              </p>
            </div>
            <span>Open/sluit detailanalyse</span>
          </summary>
          <div className="radarLayout">
            <svg className="radarChart" viewBox="0 0 420 420" role="img" aria-label="Radar skill scores">
              {[1, 2, 3, 4, 5].map((level) => (
                <circle cx="210" cy="210" fill="none" key={level} r={(118 / 5) * level} stroke="#d9e0e5" />
              ))}
              {radarSkills.map((skill, index, visibleSkills) => {
                const angle = (Math.PI * 2 * index) / visibleSkills.length - Math.PI / 2;
                return (
                  <g key={skill.id}>
                    <line
                      x1="210"
                      y1="210"
                      x2={210 + Math.cos(angle) * 128}
                      y2={210 + Math.sin(angle) * 128}
                      stroke="#e5eaee"
                    />
                    <circle
                      className="radarAxisMarker"
                      cx={210 + Math.cos(angle) * 146}
                      cy={210 + Math.sin(angle) * 146}
                      r="12"
                    />
                    <text
                      className="radarAxisLabel"
                      textAnchor="middle"
                      x={210 + Math.cos(angle) * 146}
                      y={214 + Math.sin(angle) * 146}
                    >
                      {index + 1}
                    </text>
                  </g>
                );
              })}
              <polygon
                fill="rgba(15, 118, 110, 0.18)"
                points={radarPoints(radarSkills.map((skill) => ({ value: radarCells.get(skill.id)?.requiredAverage ?? null })))}
                stroke="#0f766e"
                strokeWidth="2"
              />
              <polygon
                fill="rgba(47, 95, 184, 0.22)"
                points={radarPoints(radarSkills.map((skill) => ({ value: radarCells.get(skill.id)?.average ?? null })))}
                stroke="#2f5fb8"
                strokeWidth="2"
              />
            </svg>
            <div className="radarLegend">
              <span>
                <b className="legendCurrent" /> Huidige gemiddelde score
              </span>
              <span>
                <b className="legendRequired" /> Gewenst niveau
              </span>
              <p>
                {radarSkills.length} van {visibleSkills.length} relevante skills worden getoond.
                {visibleSkills.length > radarSkills.length ? " De rest blijft zichtbaar in de matrix." : ""}
              </p>
              <ol className="radarSkillList">
                {radarSkills.map((skill, index) => (
                  <li key={skill.id}>
                    <strong>{index + 1}</strong>
                    <span title={skill.name}>{compactRadarLabel(skill.name)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </details>
      ) : null}

      <section className="matrixPanel" aria-label="Skills matrix">
        {visibleGroups.length === 0 || visibleSkills.length === 0 ? (
          <div className="emptyState">
            <h2>Nog geen matrixdata</h2>
            <p>Er zijn nog geen normen of scores voor deze selectie.</p>
          </div>
        ) : (
          <table className="matrixTable">
            <thead>
              <tr>
                <th>{groupLabel(detailBy)}</th>
                <th>Medewerkers</th>
                {visibleSkills.map((skill) => (
                  <th className="matrixSkillHeader" key={skill.id}>
                    <span>{skill.name}</span>
                  </th>
                ))}
                <th>Totaal</th>
              </tr>
            </thead>
            <tbody>
              {visibleGroups.map((group) => (
                <tr key={group.id}>
                  <th>{group.label}</th>
                  <td>{group.employees}</td>
                  {visibleSkills.map((skill) => {
                    const cell = group.cells.get(skill.id);

                    return (
                      <td className={cellClass(cell)} key={skill.id}>
                        {cell && cell.count > 0 ? (
                          <Link
                            className="matrixCellLink"
                            href={matrixUrl(detailBy, group.id, skill.id, scopeType, scopeId)}
                          >
                            <strong>{formatScore(cell.average)}</strong>
                            <span>
                              gewenst {formatScore(cell.requiredAverage)} - n={cell.count}
                            </span>
                          </Link>
                        ) : (
                          <>
                            <strong>-</strong>
                            <span>geen scores</span>
                          </>
                        )}
                      </td>
                    );
                  })}
                  <td className={`matrixTotalCell ${cellClass(group.totalCell)}`}>
                    <strong>{formatScore(group.totalCell.average)}</strong>
                    <span>
                      gewenst {formatScore(group.totalCell.requiredAverage)} - n={group.totalCell.count}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th>Totaal per skill</th>
                <td>{visibleGroups.reduce((sum, group) => sum + group.employees, 0)}</td>
                {visibleSkills.map((skill) => {
                  const cell = columnTotals.get(skill.id);

                  return (
                    <td className={`matrixTotalCell ${cellClass(cell)}`} key={skill.id}>
                      <strong>{formatScore(cell?.average ?? null)}</strong>
                      <span>
                        gewenst {formatScore(cell?.requiredAverage ?? null)} - n={cell?.count ?? 0}
                      </span>
                    </td>
                  );
                })}
                <td className={`matrixTotalCell ${cellClass(grandTotal)}`}>
                  <strong>{formatScore(grandTotal.average)}</strong>
                  <span>
                    gewenst {formatScore(grandTotal.requiredAverage)} - n={grandTotal.count}
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
        )}
      </section>

      {selectedGroup && selectedSkill && selectedCell && selectedCell.count > 0 ? (
        <section className="matrixDetailPanel" aria-label="Onderliggende scores">
          <div className="matrixDetailHeader">
            <div>
              <p className="eyebrow">Onderliggende scores</p>
              <h2>
                {selectedGroup.label} - {selectedSkill.name}
              </h2>
              <p>
                Gemiddelde score {formatScore(selectedCell.average)} tegenover gewenst niveau{" "}
                {formatScore(selectedCell.requiredAverage)}.
              </p>
            </div>
            <Link
              className="secondaryButton"
              href={`/rapportages/skills-matrix?scopeType=${scopeType}&scopeId=${scopeId}&detailBy=${detailBy}`}
            >
              Selectie wissen
            </Link>
          </div>

          <table className="detailTable">
            <thead>
              <tr>
                <th>Medewerker</th>
                <th>Functie</th>
                <th>Afdeling</th>
                <th>Huidig</th>
                <th>Gewenst</th>
                <th>Verschil</th>
                <th>Scan</th>
              </tr>
            </thead>
            <tbody>
              {selectedCell.entries
                .slice()
                .sort((a, b) => a.employeeName.localeCompare(b.employeeName))
                .map((entry) => (
                  <tr key={`${entry.assessmentId}-${entry.employeeId}`}>
                    <td>{entry.employeeName}</td>
                    <td>{entry.jobRole}</td>
                    <td>{entry.department}</td>
                    <td>{entry.current ?? "-"}</td>
                    <td>{entry.required ?? "-"}</td>
                    <td>
                      <span className={`gapPill ${gapClass(entry)}`}>
                        {formatDelta(entry.current === null || entry.required === null ? null : entry.current - entry.required)}
                      </span>
                    </td>
                    <td>
                      <Link href={`/skillscans/${entry.assessmentId}`}>{formatDate(entry.assessmentDate)}</Link>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </section>
      ) : null}
    </AppShell>
  );
}
