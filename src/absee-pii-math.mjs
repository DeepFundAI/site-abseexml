// ABSEEXML Local v1.0.1 — Strict XSD Math/Date/CIK/FileNumber Parsers, Auto-Rescue & Full-Surface PII Redaction.
import { SCHEMAS } from './absee-spec-data.mjs';

export const MAX_DEC20_8_SCALED = 99999999999999999999n; // 999999999999.99999999 * 10^8
export const ASCII_ALLOWED_RE = /^[\x09\x0A\x0D\x20-\x7E]*$/;
export const CONTROL_CHAR_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;

export function hasDirtyWhitespace(raw) {
  const s = String(raw ?? '');
  if (!s) return false;
  return /^\s|\s$|[\r\n\t]/.test(s);
}

export function hasNonAsciiOrControl(raw) {
  const s = String(raw ?? '');
  return !ASCII_ALLOWED_RE.test(s) || CONTROL_CHAR_RE.test(s);
}

export function isRealCalendarDate(y, m, d) {
  if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d)) return false;
  if (y < 1900 || y > 2150 || m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function parseDateMdyStrict(raw) {
  const s = String(raw ?? '');
  if (!s) return { ok: false, reason: 'EMPTY' };
  const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(s);
  if (!m) return { ok: false, reason: 'FORMAT', message: 'Must match exact MM-DD-YYYY (e.g., 12-31-2025).' };
  const mo = Number(m[1]), da = Number(m[2]), yr = Number(m[3]);
  if (!isRealCalendarDate(yr, mo, da)) {
    return { ok: false, reason: 'CALENDAR', message: `Invalid calendar date "${s}".` };
  }
  return { ok: true, canonical: s, y: yr, m: mo, d: da, ordinal: yr * 10000 + mo * 100 + da };
}

export function parseDateMyStrict(raw) {
  const s = String(raw ?? '');
  if (!s) return { ok: false, reason: 'EMPTY' };
  const m = /^(\d{2})\/(\d{4})$/.exec(s);
  if (!m) return { ok: false, reason: 'FORMAT', message: 'Must match exact MM/YYYY (e.g., 11/2025).' };
  const mo = Number(m[1]), yr = Number(m[2]);
  if (mo < 1 || mo > 12 || yr < 1900 || yr > 2150) {
    return { ok: false, reason: 'RANGE', message: `Month must be 01-12 and year 1900-2150 (got "${s}").` };
  }
  return { ok: true, canonical: s, m: mo, y: yr };
}

export function parseDecimal20_8Strict(raw) {
  const s = String(raw ?? '');
  if (!s) return { ok: false, reason: 'EMPTY' };
  if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)) {
    return { ok: false, reason: 'FORMAT', message: 'Must be a valid XSD decimal (optional +/- sign, digits, optional decimal point; no commas or $).' };
  }
  const neg = s.startsWith('-');
  const unsigned = (s.startsWith('-') || s.startsWith('+')) ? s.slice(1) : s;
  const parts = unsigned.split('.');
  const wholeRaw = parts[0] || '0';
  const fracRaw = parts[1] || '';
  if (fracRaw.length > 8) {
    return { ok: false, reason: 'FRACTION_DIGITS', message: `Exceeds XSD fractionDigits=8 (${fracRaw.length} decimals).` };
  }
  const wholeNorm = wholeRaw.replace(/^0+(?=\d)/, '');
  const fracTrim = fracRaw.replace(/0+$/, '');
  const sigDigits = (wholeNorm === '0' && fracTrim ? 0 : wholeNorm.length) + fracTrim.length;
  if (wholeNorm.length > 12 || sigDigits > 20) {
    return { ok: false, reason: 'TOTAL_DIGITS', message: 'Exceeds XSD DECIMAL_TYPE20_8 bounds (max 12 whole digits, 8 decimals, totalDigits<=20).' };
  }
  const scaled = BigInt(wholeNorm || '0') * 100000000n + BigInt(fracRaw.padEnd(8, '0'));
  if (scaled > MAX_DEC20_8_SCALED) {
    return { ok: false, reason: 'BOUNDS', message: 'Exceeds [-999999999999.99999999, 999999999999.99999999].' };
  }
  return { ok: true, scaled: neg ? -scaled : scaled };
}

export function formatScaled8AsUsd(scaled8) {
  const neg = scaled8 < 0n;
  const abs = neg ? -scaled8 : scaled8;
  const cents = (abs + 500000n) / 1000000n;
  const whole = (cents / 100n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const frac = (cents % 100n).toString().padStart(2, '0');
  return `${neg ? '-' : ''}$${whole}.${frac}`;
}

export function parseInt8Strict(raw) {
  const s = String(raw ?? '');
  if (!s) return { ok: false, reason: 'EMPTY' };
  if (!/^[+-]?\d{1,8}$/.test(s)) {
    return { ok: false, reason: 'FORMAT', message: 'Must match INTEGER_TYPE_8_A (signed integer up to 8 digits, -99999999..99999999).' };
  }
  const n = Number(s);
  if (!Number.isSafeInteger(n) || n < -99999999 || n > 99999999) {
    return { ok: false, reason: 'BOUNDS', message: 'Integer out of [-99999999, 99999999] bounds.' };
  }
  return { ok: true, value: n };
}

export function parseCikStrict(raw) {
  const s = String(raw ?? '');
  if (!s) return { ok: false, reason: 'EMPTY' };
  if (!/^\d{10}$/.test(s)) {
    return { ok: false, reason: 'FORMAT', message: 'SEC CIK must be exactly 10 zero-padded numeric digits (e.g., 0000350001).' };
  }
  return { ok: true, value: s };
}

export function parseFileNumberStrict(raw) {
  const s = String(raw ?? '');
  if (!s) return { ok: false, reason: 'EMPTY' };
  if (s.length > 15 || !/^\d{1,3}-\d{4,8}(?:-\d{2})?$/.test(s)) {
    return { ok: false, reason: 'FORMAT', message: 'SEC File Number must match pattern like 333-284120 or 811-21081 (<=15 chars).' };
  }
  return { ok: true, value: s };
}

export function rescueAsciiText(raw) {
  const before = String(raw ?? '');
  const after = before
    .replace(/\uFEFF/g, '')
    .replace(/[\u200B-\u200D\u2060]/g, '')
    .replace(/\u00A0/g, ' ')
    .replace(/[\u2018\u2019\u201A\u2032]/g, "'")
    .replace(/[\u201C\u201D\u201E\u2033]/g, '"')
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u00A7/g, 'Sec. ')
    .replace(/[\r\n\t]+/g, ' ')
    .trim();
  return { before, after, changed: after !== before, hasResidualNonAscii: hasNonAsciiOrControl(after) };
}

export function tryRescueDateMdy(raw) {
  const cleaned = rescueAsciiText(raw).after;
  if (!cleaned) return { ok: false, after: cleaned };
  if (parseDateMdyStrict(cleaned).ok) return { ok: true, after: cleaned };
  const iso = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/.exec(cleaned);
  if (iso) {
    const yr = Number(iso[1]), mo = Number(iso[2]), da = Number(iso[3]);
    if (isRealCalendarDate(yr, mo, da)) {
      return { ok: true, after: `${String(mo).padStart(2, '0')}-${String(da).padStart(2, '0')}-${String(yr).padStart(4, '0')}` };
    }
  }
  const mdy = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/.exec(cleaned);
  if (mdy) {
    const mo = Number(mdy[1]), da = Number(mdy[2]), yr = Number(mdy[3]);
    if (isRealCalendarDate(yr, mo, da)) {
      return { ok: true, after: `${String(mo).padStart(2, '0')}-${String(da).padStart(2, '0')}-${String(yr).padStart(4, '0')}` };
    }
  }
  return { ok: false, after: cleaned };
}

export function tryRescueDateMy(raw) {
  const cleaned = rescueAsciiText(raw).after;
  if (!cleaned) return { ok: false, after: cleaned };
  if (parseDateMyStrict(cleaned).ok) return { ok: true, after: cleaned };
  const my = /^(\d{1,2})[-/.](\d{4})$/.exec(cleaned);
  if (my) {
    const mo = Number(my[1]), yr = Number(my[2]);
    if (mo >= 1 && mo <= 12 && yr >= 1900 && yr <= 2150) {
      return { ok: true, after: `${String(mo).padStart(2, '0')}/${String(yr).padStart(4, '0')}` };
    }
  }
  const ym = /^(\d{4})[-/.](\d{1,2})$/.exec(cleaned);
  if (ym) {
    const yr = Number(ym[1]), mo = Number(ym[2]);
    if (mo >= 1 && mo <= 12 && yr >= 1900 && yr <= 2150) {
      return { ok: true, after: `${String(mo).padStart(2, '0')}/${String(yr).padStart(4, '0')}` };
    }
  }
  return { ok: false, after: cleaned };
}

export function tryRescueBool(raw) {
  const cleaned = rescueAsciiText(raw).after;
  const low = cleaned.toLowerCase();
  if (low === 'true' || low === 'yes' || low === 'y') return { ok: true, after: 'true' };
  if (low === 'false' || low === 'no' || low === 'n') return { ok: true, after: 'false' };
  return { ok: false, after: cleaned };
}

export function safeSchemaDisplay(id) { return SCHEMAS[id] ? id : 'INVALID'; }
export function safeFilenameTag(v, fallback = 'absee') {
  return String(v ?? '').trim().replace(/[^A-Za-z0-9_-]/g, '') || fallback;
}
