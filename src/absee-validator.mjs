// ABSEEXML Local v1.0.1 — Strictly Idempotent 3-XSD Structural Validator & Explicit Auto-Rescue Engine.
import { getSchema } from './absee-spec-data.mjs';
import {
  hasDirtyWhitespace, hasNonAsciiOrControl, parseCikStrict, parseDateMdyStrict,
  parseDateMyStrict, parseDecimal20_8Strict, parseFileNumberStrict, parseInt8Strict,
  rescueAsciiText, tryRescueBool, tryRescueDateMdy, tryRescueDateMy
} from './absee-pii-math.mjs';
import { collectPoolPreserves } from './absee-pii-redact.mjs';

export function validatePool(rows, schemaId) {
  const schema = getSchema(schemaId);
  const findings = [];
  const add = (severity, code, row, field, message) => {
    findings.push({ severity, code, row, field, message });
  };

  if (!schema) {
    add('FATAL', 'INVALID_SCHEMA', 0, 'schema', `Unsupported schema "${String(schemaId)}". Supported: AutoLoan, AutoLease, DebtSecurities.`);
    return {
      ready: false, status: 'BLOCKED', schemaId, rowCount: 0, fatalCount: 1, warnCount: 0,
      totalOrigBalance8: 0n, totalEndBalance8: 0n, findings, redactOpts: {}
    };
  }

  const list = Array.isArray(rows) ? rows : [];
  const redactOpts = collectPoolPreserves(list);

  if (list.length === 0) {
    add('FATAL', 'EMPTY_POOL', 0, 'assets', 'Asset pool has 0 rows. Import CSV/XML or load a preset before exporting EX-102 XML.');
  }

  let totalOrigBalance8 = 0n;
  let totalEndBalance8 = 0n;
  const seenAssetKeys = new Map();

  for (let i = 0; i < list.length; i += 1) {
    const rNum = i + 1;
    const row = list[i] || {};
    let beginOrd = null;
    let endOrd = null;

    const aType = String(row.assetTypeNumber ?? '');
    const aNum = String(row.assetNumber ?? '');
    if (aType.trim() && aNum.trim()) {
      const k = `${aType.trim()}::${aNum.trim()}`;
      if (seenAssetKeys.has(k)) {
        add('WARN', 'DUPLICATE_ASSET_NUMBER', rNum, 'assetNumber', `Duplicate (assetTypeNumber, assetNumber) pair matches row ${seenAssetKeys.get(k)}.`);
      } else {
        seenAssetKeys.set(k, rNum);
      }
    }

    for (const f of schema.fields) {
      const raw = row[f.name] === undefined || row[f.name] === null ? '' : String(row[f.name]);

      if (raw === '') {
        if (f.required) {
          add('FATAL', 'REQUIRED_FIELD_MISSING', rNum, f.name, `Mandatory XSD element <${f.name}> (minOccurs=1) is empty.`);
        }
        continue;
      }

      if (raw.trim() === '') {
        add('FATAL', 'WHITESPACE_ONLY_VALUE', rNum, f.name, `Field <${f.name}> contains only whitespace; omit empty tags or run Auto-Rescue.`);
        continue;
      }

      if (hasDirtyWhitespace(raw)) {
        add('FATAL', 'DIRTY_WHITESPACE', rNum, f.name, `Field <${f.name}> has leading/trailing spaces or line breaks; run Auto-Rescue (never silently trimmed).`);
      }

      if (hasNonAsciiOrControl(raw)) {
        add('FATAL', 'NON_ASCII_OR_CONTROL_CHAR', rNum, f.name, `Field <${f.name}> contains non-ASCII or control characters rejected by EDGAR XML.`);
      }

      if (f.kind === 'string' || f.kind === 'cik' || f.kind === 'file_number') {
        if (f.maxLength && raw.length > f.maxLength) {
          add('FATAL', 'MAX_LENGTH_EXCEEDED', rNum, f.name, `Length ${raw.length} exceeds XSD maxLength=${f.maxLength} for <${f.name}> (no silent truncation).`);
        }
        if (f.kind === 'cik') {
          const chk = parseCikStrict(raw);
          if (!chk.ok) add('FATAL', 'INVALID_CIK', rNum, f.name, chk.message);
        } else if (f.kind === 'file_number') {
          const chk = parseFileNumberStrict(raw);
          if (!chk.ok) add('FATAL', 'INVALID_SEC_FILE_NUMBER', rNum, f.name, chk.message);
        }
      } else if (f.kind === 'date_mdy') {
        const chk = parseDateMdyStrict(raw);
        if (!chk.ok) add('FATAL', 'INVALID_DATE_MDY', rNum, f.name, chk.message);
        else {
          if (f.name === schema.beginDateField) beginOrd = chk.ordinal;
          if (f.name === schema.endDateField) endOrd = chk.ordinal;
        }
      } else if (f.kind === 'date_my') {
        const chk = parseDateMyStrict(raw);
        if (!chk.ok) add('FATAL', 'INVALID_DATE_MY', rNum, f.name, chk.message);
      } else if (f.kind === 'decimal') {
        const chk = parseDecimal20_8Strict(raw);
        if (!chk.ok) add('FATAL', 'INVALID_DECIMAL_20_8', rNum, f.name, chk.message);
        else {
          if (f.name === schema.origAmountField) totalOrigBalance8 += chk.scaled;
          if (f.name === schema.balanceField) totalEndBalance8 += chk.scaled;
        }
      } else if (f.kind === 'integer') {
        const chk = parseInt8Strict(raw);
        if (!chk.ok) add('FATAL', 'INVALID_INTEGER_8', rNum, f.name, chk.message);
      } else if (f.kind === 'boolean') {
        if (raw !== 'true' && raw !== 'false') {
          add('FATAL', 'INVALID_BOOLEAN', rNum, f.name, `XSD TRUE_FALSE_TYPE requires exact lowercase "true" or "false" (got "${raw}").`);
        }
      } else if (f.kind === 'enum') {
        const allowed = new Set(f.enumValues || []);
        if (f.repeatable) {
          const tokens = raw.split(';');
          const seenTok = new Set();
          for (const tok of tokens) {
            if (tok === '') {
              add('FATAL', 'EMPTY_REPEATABLE_TOKEN', rNum, f.name, `Repeatable <${f.name}> contains an empty semicolon-separated token ("${raw}").`);
            } else if (!allowed.has(tok)) {
              add('FATAL', 'INVALID_ENUM_CODE', rNum, f.name, `Token "${tok}" in <${f.name}> not in XSD enum [${f.enumValues.join(', ')}].`);
            } else if (seenTok.has(tok)) {
              add('FATAL', 'DUPLICATE_REPEATABLE_ENUM', rNum, f.name, `Duplicate repeatable token "${tok}" in <${f.name}>.`);
            } else {
              seenTok.add(tok);
            }
          }
        } else if (!allowed.has(raw)) {
          add('FATAL', 'INVALID_ENUM_CODE', rNum, f.name, `Value "${raw}" for <${f.name}> not in XSD enum [${f.enumValues.join(', ')}].`);
        }
      }
    }

    if (beginOrd !== null && endOrd !== null && beginOrd > endOrd) {
      add('FATAL', 'REPORTING_PERIOD_ORDER', rNum, schema.endDateField, `Reporting period end (${row[schema.endDateField]}) precedes beginning (${row[schema.beginDateField]}).`);
    }
    if (String(row.zeroBalanceCode ?? '').trim() && !String(row.zeroBalanceEffectiveDate ?? '').trim()) {
      add('WARN', 'ZERO_BAL_DATE_RECOMMENDED', rNum, 'zeroBalanceEffectiveDate', 'zeroBalanceCode is populated while zeroBalanceEffectiveDate is blank.');
    }
  }

  const fatalCount = findings.filter((x) => x.severity === 'FATAL').length;
  const warnCount = findings.filter((x) => x.severity === 'WARN').length;
  const ready = fatalCount === 0 && list.length > 0;
  return {
    ready, status: ready ? 'READY' : 'BLOCKED', schemaId: schema.id,
    rowCount: list.length, fatalCount, warnCount,
    totalOrigBalance8, totalEndBalance8, findings, redactOpts
  };
}

export function runAutoRescue(rows, schemaId) {
  const schema = getSchema(schemaId);
  if (!schema) return { rows: [], rescueLog: [] };
  const rescueLog = [];
  const nextRows = (Array.isArray(rows) ? rows : []).map((row, idx) => {
    const rNum = idx + 1;
    const copy = {};
    for (const f of schema.fields) {
      const before = row?.[f.name] === undefined || row?.[f.name] === null ? '' : String(row[f.name]);
      let after = before;
      let code = '';
      if (before !== '') {
        if (f.kind === 'date_mdy') {
          const r = tryRescueDateMdy(before);
          if (r.after !== before) { after = r.after; code = 'DATE_MDY_RESCUE'; }
        } else if (f.kind === 'date_my') {
          const r = tryRescueDateMy(before);
          if (r.after !== before) { after = r.after; code = 'DATE_MY_RESCUE'; }
        } else if (f.kind === 'boolean') {
          const r = tryRescueBool(before);
          if (r.after !== before) { after = r.after; code = 'BOOL_RESCUE'; }
        } else if (f.kind === 'enum' && f.repeatable) {
          const cleaned = rescueAsciiText(before).after;
          const uniq = Array.from(new Set(cleaned.split(';').map((t) => t.trim()).filter(Boolean))).join(';');
          if (uniq !== before) { after = uniq; code = 'REPEATABLE_ENUM_RESCUE'; }
        } else {
          const r = rescueAsciiText(before);
          if (r.changed) { after = r.after; code = 'UNICODE_WHITESPACE_RESCUE'; }
        }
      }
      if (after !== before) {
        rescueLog.push({ row: rNum, field: f.name, code: code || 'RESCUE', before, after });
      }
      copy[f.name] = after;
    }
    return copy;
  });
  return { rows: nextRows, rescueLog };
}
