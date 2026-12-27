// ABSEEXML Local v1.0.1 — Strict RFC-4180 CSV Parser, XSD Header Whitelist, Round-Trip CSV & Redacted Audit CSV.
import { COPYRIGHT_GUARD_TOKENS, getSchema } from './absee-spec-data.mjs';
import { csvCellAudit, csvCellRaw, redactPiiInText } from './absee-pii-redact.mjs';

export function parseCsvStrict(text) {
  const src = String(text ?? '').replace(/^\uFEFF/, '');
  if (!src.trim()) return { ok: false, errorCode: 'EMPTY_FILE', message: 'CSV file is empty.' };
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  let atStart = true;
  let line = 1;

  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') { field += '"'; i += 1; continue; }
        inQuotes = false;
        const next = src[i + 1];
        if (next !== undefined && next !== ',' && next !== '\r' && next !== '\n') {
          return {
            ok: false, errorCode: 'RFC4180_TRAILING_AFTER_QUOTE', line,
            message: `RFC-4180 error at line ${line}: unexpected character "${next}" immediately after closing quote.`
          };
        }
      } else {
        if (ch === '\n') line += 1;
        field += ch;
      }
      continue;
    }

    if (atStart && ch === '"') { inQuotes = true; atStart = false; continue; }
    if (!atStart && ch === '"') {
      return {
        ok: false, errorCode: 'RFC4180_BARE_QUOTE_UNQUOTED', line,
        message: `RFC-4180 error at line ${line}: bare quote character inside an unquoted field.`
      };
    }
    if (ch === ',') { row.push(field); field = ''; atStart = true; continue; }
    if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && src[i + 1] === '\n') i += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      atStart = true;
      line += 1;
      continue;
    }
    field += ch;
    atStart = false;
  }

  if (inQuotes) {
    return {
      ok: false, errorCode: 'RFC4180_UNCLOSED_QUOTE', line,
      message: `RFC-4180 error: unclosed double-quote reaching EOF (last line ${line}).`
    };
  }
  if (!atStart || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  const nonEmpty = rows.filter((r) => !(r.length === 1 && r[0].trim() === ''));
  return { ok: true, rows: nonEmpty };
}

export function importPoolFromCsv(text, schemaId, opts = {}) {
  const schema = getSchema(schemaId);
  if (!schema) return { ok: false, errorCode: 'INVALID_SCHEMA', message: `Unsupported schema: ${schemaId}` };
  const parsed = parseCsvStrict(text);
  if (!parsed.ok) return parsed;
  if (parsed.rows.length < 2) {
    return { ok: false, errorCode: 'NO_DATA_ROWS', message: 'CSV must contain a header row and at least 1 asset row.' };
  }

  const exactMap = new Map(schema.fields.map((f) => [f.name, f.name]));
  const lowerMap = new Map(schema.fields.map((f) => [f.name.toLowerCase(), f.name]));
  const allowCaseInsensitive = opts.caseInsensitiveHeaders !== false;

  const rawHeaders = parsed.rows[0].map((h) => String(h ?? '').trim());
  const resolvedHeaders = [];
  const unknownHeaders = [];
  const duplicateHeaders = [];
  const aliasMapped = [];
  const seen = new Set();

  for (const h of rawHeaders) {
    let target = exactMap.get(h);
    if (!target && allowCaseInsensitive) {
      const ci = lowerMap.get(h.toLowerCase());
      if (ci) {
        target = ci;
        aliasMapped.push({ from: h, to: ci });
      }
    }
    if (!target) {
      unknownHeaders.push(h || '(blank)');
    } else if (seen.has(target)) {
      duplicateHeaders.push(target);
    } else {
      seen.add(target);
      resolvedHeaders.push(target);
    }
  }

  if (unknownHeaders.length > 0) {
    return {
      ok: false, errorCode: 'UNKNOWN_HEADER', unknownHeaders,
      message: `Strict XSD header whitelist rejected ${unknownHeaders.length} unknown column(s) for ${schema.id}: ${unknownHeaders.slice(0, 5).join(', ')}`
    };
  }
  if (duplicateHeaders.length > 0) {
    return {
      ok: false, errorCode: 'DUPLICATE_HEADER', duplicateHeaders,
      message: `Duplicate XSD column header(s) detected: ${duplicateHeaders.slice(0, 5).join(', ')}`
    };
  }

  const rows = [];
  const badRows = [];
  for (let i = 1; i < parsed.rows.length; i += 1) {
    const cells = parsed.rows[i];
    if (cells.length !== rawHeaders.length) {
      badRows.push({ rowNumber: i + 1, expected: rawHeaders.length, actual: cells.length });
      continue;
    }
    const rec = {};
    for (const f of schema.fields) rec[f.name] = '';
    for (let c = 0; c < resolvedHeaders.length; c += 1) rec[resolvedHeaders[c]] = cells[c];
    rows.push(rec);
  }
  if (badRows.length > 0) {
    const first = badRows[0];
    return {
      ok: false, errorCode: 'COLUMN_COUNT_MISMATCH', badRows,
      message: `CSV row ${first.rowNumber} has ${first.actual} column(s) but header defines ${first.expected}.`
    };
  }
  return { ok: true, schemaId: schema.id, headerCount: resolvedHeaders.length, aliasMapped, rows };
}

export function serializePoolToRegulatoryCsv(rows, schemaId) {
  const schema = getSchema(schemaId);
  if (!schema) throw new Error(`Invalid schema: ${schemaId}`);
  const header = schema.fields.map((f) => f.name).join(',');
  const lines = (Array.isArray(rows) ? rows : []).map(
    (rec) => schema.fields.map((f) => csvCellRaw(rec?.[f.name] ?? '')).join(',')
  );
  const fullText = `${header}\n${lines.join('\n')}\n`;
  const lower = fullText.toLowerCase();
  const pollutionHits = COPYRIGHT_GUARD_TOKENS.filter((tok) => lower.includes(tok.toLowerCase()));
  return { fullText, byteLength: new TextEncoder().encode(fullText).length, pollutionHits };
}

export function buildRedactedAuditCsv(validation, rescueLog = []) {
  const ro = validation?.redactOpts || {};
  const rd = (v) => redactPiiInText(String(v ?? ''), ro);
  const lines = ['Section,Severity,Code,Row,Field,Before,AfterOrMessage'];
  for (const f of (validation?.findings || [])) {
    lines.push([
      'FINDING', f.severity, f.code, String(f.row ?? 0), f.field || '', '', rd(f.message)
    ].map(csvCellAudit).join(','));
  }
  for (const r of (rescueLog || [])) {
    lines.push([
      'AUTO_RESCUE', 'INFO', r.code || 'RESCUE', String(r.row ?? 0), r.field || '', rd(r.before), rd(r.after)
    ].map(csvCellAudit).join(','));
  }
  return `${lines.join('\n')}\n`;
}
