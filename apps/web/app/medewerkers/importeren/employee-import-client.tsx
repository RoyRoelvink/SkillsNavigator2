"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { EmployeeImportField, EmployeeImportPreview, EmployeeImportRow, EmployeeImportResult } from "../../../lib/api";
import { commitEmployeeImportAction, previewEmployeeImportAction } from "../actions";

const fields: Array<{ field: EmployeeImportField; label: string; required?: boolean }> = [
  { field: "employeeNumber", label: "Personeelsnummer" },
  { field: "displayName", label: "Naam", required: true },
  { field: "email", label: "E-mail" },
  { field: "jobRole", label: "Functie", required: true },
  { field: "department", label: "Afdeling", required: true },
  { field: "team", label: "Team", required: true },
  { field: "manager", label: "Leidinggevende" },
  { field: "fte", label: "FTE" },
  { field: "weeklyHours", label: "Uren" },
];

function textFromXml(xml: Document, selector: string) {
  return Array.from(xml.querySelectorAll(selector)).map((node) => node.textContent ?? "");
}

async function inflate(bytes: Uint8Array) {
  const copy = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(copy).set(bytes);
  const stream = new Blob([copy]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function unzipXlsx(buffer: ArrayBuffer) {
  const bytes = new Uint8Array(buffer);
  const files = new Map<string, Uint8Array>();
  let offset = 0;

  while (offset < bytes.length - 30) {
    const signature = bytes[offset] | (bytes[offset + 1] << 8) | (bytes[offset + 2] << 16) | (bytes[offset + 3] << 24);
    if (signature !== 0x04034b50) {
      offset += 1;
      continue;
    }

    const compression = bytes[offset + 8] | (bytes[offset + 9] << 8);
    const compressedSize =
      bytes[offset + 18] | (bytes[offset + 19] << 8) | (bytes[offset + 20] << 16) | (bytes[offset + 21] << 24);
    const fileNameLength = bytes[offset + 26] | (bytes[offset + 27] << 8);
    const extraLength = bytes[offset + 28] | (bytes[offset + 29] << 8);
    const nameStart = offset + 30;
    const dataStart = nameStart + fileNameLength + extraLength;
    const name = new TextDecoder().decode(bytes.slice(nameStart, nameStart + fileNameLength));
    const compressed = bytes.slice(dataStart, dataStart + compressedSize);

    if (compression === 0) {
      files.set(name, compressed);
    } else if (compression === 8) {
      files.set(name, await inflate(compressed));
    }

    offset = dataStart + compressedSize;
  }

  return files;
}

function columnName(index: number) {
  let name = "";
  let current = index + 1;
  while (current > 0) {
    const remainder = (current - 1) % 26;
    name = String.fromCharCode(65 + remainder) + name;
    current = Math.floor((current - 1) / 26);
  }
  return name;
}

function columnIndex(reference: string) {
  const letters = reference.replace(/[0-9]/g, "");
  return letters.split("").reduce((sum, letter) => sum * 26 + letter.charCodeAt(0) - 64, 0) - 1;
}

function rowsFromSheetXml(sheetText: string, sharedStrings: string[]) {
  const xml = new DOMParser().parseFromString(sheetText, "application/xml");
  const parsedRows = Array.from(xml.querySelectorAll("sheetData row")).map((row) => {
    const cells: string[] = [];
    for (const cell of Array.from(row.querySelectorAll("c"))) {
      const ref = cell.getAttribute("r") ?? "";
      const index = ref ? columnIndex(ref) : cells.length;
      const type = cell.getAttribute("t");
      const rawValue = cell.querySelector("v")?.textContent ?? "";
      const inline = cell.querySelector("is t")?.textContent ?? "";
      cells[index] = type === "s" ? sharedStrings[Number(rawValue)] ?? "" : inline || rawValue;
    }
    return cells;
  });

  const headers = parsedRows[0] ?? [];
  return parsedRows.slice(1).map((row) =>
    Object.fromEntries(headers.map((header, index) => [header || columnName(index), row[index] ?? ""])),
  );
}

function parseCsv(text: string) {
  const rows = text
    .split(/\r?\n/)
    .map((line) => line.split(/;|,/).map((cell) => cell.trim()))
    .filter((row) => row.some(Boolean));
  const headers = rows[0] ?? [];
  return rows.slice(1).map((row) => Object.fromEntries(headers.map((header, index) => [header, row[index] ?? ""])));
}

async function parseFile(file: File): Promise<EmployeeImportRow[]> {
  if (file.name.toLowerCase().endsWith(".csv")) {
    return parseCsv(await file.text());
  }

  const files = await unzipXlsx(await file.arrayBuffer());
  const sharedXml = files.get("xl/sharedStrings.xml");
  const sheetXml = files.get("xl/worksheets/sheet1.xml");

  if (!sheetXml) {
    throw new Error("Geen eerste werkblad gevonden in dit Excelbestand.");
  }

  const sharedStrings = sharedXml
    ? textFromXml(new DOMParser().parseFromString(new TextDecoder().decode(sharedXml), "application/xml"), "si t")
    : [];

  return rowsFromSheetXml(new TextDecoder().decode(sheetXml), sharedStrings);
}

export function EmployeeImportClient() {
  const router = useRouter();
  const [rows, setRows] = useState<EmployeeImportRow[]>([]);
  const [preview, setPreview] = useState<EmployeeImportPreview | null>(null);
  const [mapping, setMapping] = useState<Partial<Record<EmployeeImportField, string>>>({});
  const [result, setResult] = useState<EmployeeImportResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const columns = useMemo(() => preview?.columns ?? [], [preview]);

  async function handleFile(file: File | null) {
    if (!file) return;
    setError(null);
    setResult(null);

    try {
      const parsedRows = await parseFile(file);
      setRows(parsedRows);
      startTransition(async () => {
        try {
          const nextPreview = await previewEmployeeImportAction(parsedRows);
          setPreview(nextPreview);
          setMapping(Object.fromEntries(nextPreview.suggestions.map((suggestion) => [suggestion.field, suggestion.column ?? ""])));
        } catch (previewError) {
          setError(previewError instanceof Error ? previewError.message : "Importvoorbeeld kon niet worden gemaakt.");
        }
      });
    } catch (parseError) {
      setError(parseError instanceof Error ? parseError.message : "Bestand kon niet worden gelezen.");
    }
  }

  function commit() {
    setError(null);
    startTransition(async () => {
      try {
        const nextResult = await commitEmployeeImportAction(rows, mapping);
        setResult(nextResult);
        router.refresh();
        router.push(`/medewerkers?imported=${nextResult.imported}&skipped=${nextResult.skipped}`);
      } catch (commitError) {
        setError(commitError instanceof Error ? commitError.message : "Importeren is mislukt.");
      }
    });
  }

  return (
    <div className="importWorkbench">
      <section className="importUploadPanel">
        <label className="fileDrop">
          <span>Excelbestand kiezen</span>
          <strong>.xlsx of .csv</strong>
          <input accept=".xlsx,.csv" onChange={(event) => handleFile(event.target.files?.[0] ?? null)} type="file" />
        </label>
        {error ? <p className="formError">{error}</p> : null}
        {preview ? (
          <div className="importSummary">
            <div>
              <span>Regels gevonden</span>
              <strong>{preview.rowCount}</strong>
            </div>
            <div>
              <span>Kolommen</span>
              <strong>{preview.columns.length}</strong>
            </div>
          </div>
        ) : null}
      </section>

      {preview ? (
        <>
          <section className="mappingPanel">
            <div className="panelHeader">
              <div>
                <h2>Kolommen koppelen</h2>
                <p>Controleer de herkenning. Lage zekerheid kun je handmatig aanpassen.</p>
              </div>
            </div>
            <div className="mappingGrid">
              {fields.map((field) => {
                const suggestion = preview.suggestions.find((item) => item.field === field.field);
                return (
                  <label key={field.field}>
                    <span>
                      {field.label}
                      {field.required ? " *" : ""}{" "}
                      <small>{suggestion ? `${suggestion.confidence}% zeker` : "0% zeker"}</small>
                    </span>
                    <select
                      onChange={(event) => setMapping((current) => ({ ...current, [field.field]: event.target.value }))}
                      value={mapping[field.field] ?? ""}
                    >
                      <option value="">Niet koppelen</option>
                      {columns.map((column) => (
                        <option key={column} value={column}>
                          {column}
                        </option>
                      ))}
                    </select>
                  </label>
                );
              })}
            </div>
          </section>

          <section className="tablePanel importPreviewPanel">
            <div className="panelHeader">
              <div>
                <h2>Preview en waarschuwingen</h2>
                <p>Ontbrekende verplichte velden worden gemeld, maar blokkeren de import niet.</p>
              </div>
              <button disabled={isPending} onClick={commit} type="button">
                Importeren
              </button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Regel</th>
                  <th>Naam</th>
                  <th>Functie</th>
                  <th>Afdeling</th>
                  <th>Team</th>
                  <th>Waarschuwingen</th>
                </tr>
              </thead>
              <tbody>
                {preview.previewRows.map((row) => (
                  <tr key={row.rowNumber}>
                    <td>{row.rowNumber}</td>
                    <td>{String(row.values.displayName ?? "-")}</td>
                    <td>{String(row.values.jobRole ?? "-")}</td>
                    <td>{String(row.values.department ?? "-")}</td>
                    <td>{String(row.values.team ?? "-")}</td>
                    <td>{row.warnings.length ? row.warnings.join(" ") : "Geen"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      ) : null}

      {result ? (
        <section className="successPanel">
          <h2>Import afgerond</h2>
          <p>
            {result.imported} medewerkers verwerkt. {result.skipped} regels overgeslagen.
          </p>
          {result.warnings.length ? <p>{result.warnings.length} regels bevatten waarschuwingen.</p> : null}
        </section>
      ) : null}
    </div>
  );
}
