// ABSEEXML Local v1.0.1 — Pure-JS A4 Vector Preflight Audit PDF (maxX1 <= 571 pt, 0 Overlaps, Full-Surface PII Redaction).
import { getSchema } from './absee-spec-data.mjs';
import { formatScaled8AsUsd, safeSchemaDisplay } from './absee-pii-math.mjs';
import { collectPoolPreserves, redactPiiInText } from './absee-pii-redact.mjs';
import {
  assemblePdf, clipTextToWidth, diagonalWatermarkCmd, lineCmd, PAGE_W, rectCmd,
  rightTxtCmd, txtCmd, wrapTextToWidth
} from './pdf-primitives.mjs';

const MARGIN_L = 28;
const MARGIN_R = 567;
const CONTENT_W = MARGIN_R - MARGIN_L; // 539 pt (strictly <= 571 pt)
const MAX_BODY_Y = 768;
const FOOTER_Y = 812;
const MAX_FINDINGS_ROWS = 50;
const MAX_RESCUE_ROWS = 50;

export function buildAbseeAuditPdf({ schemaId, rows, validation, rescueLog = [] }) {
  const sDisp = safeSchemaDisplay(schemaId);
  const schema = getSchema(schemaId);
  const ro = validation?.redactOpts || collectPoolPreserves(rows);
  const rd = (v) => redactPiiInText(String(v ?? ''), ro);
  const status = validation?.ready ? 'READY' : 'BLOCKED';
  const pages = [];
  let cmds = [];
  let y = 30;

  const startPage = (isFirst = false) => {
    cmds = [];
    cmds.push(diagonalWatermarkCmd(
      isFirst ? 95 : 105, 560, validation?.ready ? 34 : 42,
      validation?.ready ? 'OFFLINE ABS-EE AUDIT' : 'BLOCKED - DO NOT FILE'
    ));
    cmds.push('0.06 0.14 0.27 rg', rectCmd(0, 0, PAGE_W, isFirst ? 64 : 40, true));
    cmds.push('1 1 1 rg', txtCmd('F2', isFirst ? 13.5 : 11, MARGIN_L, isFirst ? 27 : 24, 'ABSEEXML Local v1.0.1 - SEC Form ABS-EE EX-102 Preflight Audit'));
    if (isFirst) {
      const sub = `EDGAR ABS XML Tech Spec v3.2 (March 2025) | Schema: ${sDisp} (${schema ? schema.fieldCount : 0}f) | Offline Browser RAM`;
      cmds.push('0.73 0.87 0.98 rg', txtCmd('F1', 8.3, MARGIN_L, 44, clipTextToWidth('F1', 8.3, sub, 430)));
    }
    const badgeColor = status === 'READY' ? '0.06 0.65 0.48 rg' : '0.85 0.15 0.25 rg';
    cmds.push(badgeColor, rectCmd(478, isFirst ? 16 : 9, 89, 22, true));
    cmds.push('1 1 1 rg', txtCmd('F2', 9.5, 494, isFirst ? 31 : 24, status));
    cmds.push('0.10 0.14 0.20 rg');
    y = isFirst ? 82 : 58;
  };

  const ensureSpace = (needed) => {
    if (y + needed <= MAX_BODY_Y) return;
    pages.push(cmds.join('\n'));
    startPage(false);
  };

  const sectionHeader = (title) => {
    ensureSpace(34);
    cmds.push('0.92 0.95 0.98 rg', rectCmd(MARGIN_L, y, CONTENT_W, 18, true));
    cmds.push('0.06 0.24 0.43 rg', txtCmd('F2', 9.5, MARGIN_L + 6, y + 13, clipTextToWidth('F2', 9.5, title, CONTENT_W - 12)));
    cmds.push('0.10 0.14 0.20 rg');
    y += 26;
  };

  const drawWrappedLines = (font, size, x, lines, step, colorCmd) => {
    for (let li = 0; li < lines.length; li += 1) {
      ensureSpace(step + 2);
      cmds.push(colorCmd, txtCmd(font, size, x, y, lines[li]));
      y += step;
    }
  };

  startPage(true);

  const kpis = [
    ['Schema (XSD)', schema ? `${schema.code} (${schema.fieldCount}f)` : 'INVALID'],
    ['Asset Rows', String(validation?.rowCount ?? 0)],
    ['Fatal / Warn', `${validation?.fatalCount ?? 0} / ${validation?.warnCount ?? 0}`],
    ['Orig Principal/Cost', formatScaled8AsUsd(validation?.totalOrigBalance8 ?? 0n)],
    ['Ending Actual Bal', formatScaled8AsUsd(validation?.totalEndBalance8 ?? 0n)],
    ['Auto-Rescue Ops', String(rescueLog.length)]
  ];
  const kw = CONTENT_W / 3;
  for (let idx = 0; idx < kpis.length; idx += 1) {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const bx = MARGIN_L + col * kw;
    const by = y + row * 34;
    cmds.push('0.96 0.97 0.99 rg', rectCmd(bx, by, kw - 6, 28, true));
    cmds.push('0.80 0.85 0.90 RG 0.5 w', rectCmd(bx, by, kw - 6, 28, false));
    cmds.push('0.36 0.43 0.52 rg', txtCmd('F1', 7.5, bx + 6, by + 11, kpis[idx][0]));
    cmds.push('0.07 0.12 0.20 rg', txtCmd('F2', 9.2, bx + 6, by + 23, clipTextToWidth('F2', 9.2, kpis[idx][1], kw - 18)));
  }
  y += 76;

  // Section 1: Redacted Asset Pool Summary
  sectionHeader('1. Redacted Asset Pool Summary (Schedule AL EX-102)');
  const cols = [
    { x: MARGIN_L, w: 26, label: 'Row' },
    { x: MARGIN_L + 28, w: 96, label: 'Asset Number' },
    { x: MARGIN_L + 128, w: 124, label: 'Originator / Issuer (Redacted)' },
    { x: MARGIN_L + 256, w: 62, label: 'Period End' },
    { x: MARGIN_L + 322, w: 72, label: 'End Balance' },
    { x: MARGIN_L + 398, w: 141, label: 'CIK / File# / Loc' }
  ];
  cmds.push('0.18 0.25 0.35 rg');
  for (const c of cols) cmds.push(txtCmd('F2', 7.8, c.x, y, c.label));
  y += 5;
  cmds.push('0.70 0.76 0.84 RG 0.6 w', lineCmd(MARGIN_L, y, MARGIN_R, y));
  y += 12;

  const list = Array.isArray(rows) ? rows : [];
  const capRows = list.slice(0, 50);
  for (let i = 0; i < capRows.length; i += 1) {
    ensureSpace(15);
    const r = capRows[i] || {};
    const ent = schema ? r[schema.entityField] : '';
    const pEnd = schema ? r[schema.endDateField] : '';
    const bal = schema ? r[schema.balanceField] : '';
    const extra = (r.cik && r.secFileNumber)
      ? `${r.cik} | ${r.secFileNumber}`
      : (r.cik || r.secFileNumber || r.obligorGeographicLocation || r.lesseeGeographicLocation || '-');
    const cells = [String(i + 1), rd(r.assetNumber || '-'), rd(ent || '-'), rd(pEnd || '-'), rd(bal || '-'), rd(extra)];
    cmds.push('0.10 0.14 0.20 rg');
    for (let c = 0; c < cols.length; c += 1) {
      cmds.push(txtCmd('F1', 7.6, cols[c].x, y, clipTextToWidth('F1', 7.6, cells[c], cols[c].w - 4)));
    }
    y += 14;
  }
  if (list.length > 50) {
    ensureSpace(16);
    cmds.push('0.55 0.28 0.04 rg', txtCmd('F2', 7.8, MARGIN_L, y, `... +${list.length - 50} additional asset rows omitted from summary table (present in EX-102 XML / CSV).`));
    y += 14;
  }
  y += 6;

  // Section 2: Preflight Validation Findings
  const fList = validation?.findings || [];
  sectionHeader(`2. 3-XSD Structural Preflight Findings (${fList.length} total)`);
  if (fList.length === 0) {
    ensureSpace(16);
    cmds.push('0.05 0.50 0.35 rg', txtCmd('F2', 8.3, MARGIN_L, y, 'Zero FATAL or WARN findings. Pool passes offline EDGAR ABS XML v3.2 3-XSD structural gates.'));
    y += 16;
  } else {
    for (const f of fList.slice(0, MAX_FINDINGS_ROWS)) {
      const msgLines = wrapTextToWidth('F1', 7.6, rd(f.message), 328);
      const colRgb = f.severity === 'FATAL' ? '0.78 0.10 0.20 rg' : '0.68 0.44 0.02 rg';
      for (let li = 0; li < msgLines.length; li += 1) {
        ensureSpace(12);
        if (li === 0) {
          cmds.push(colRgb, txtCmd('F2', 7.4, MARGIN_L, y, clipTextToWidth('F2', 7.4, `${f.severity} ${f.code}`, 104)));
          cmds.push('0.20 0.28 0.38 rg', txtCmd('F3', 7.0, MARGIN_L + 108, y, clipTextToWidth('F3', 7.0, `R${f.row} ${f.field}`, 98)));
        }
        cmds.push('0.10 0.14 0.20 rg', txtCmd('F1', 7.6, MARGIN_L + 210, y, msgLines[li]));
        y += 10.5;
      }
      y += 2.5;
    }
    if (fList.length > MAX_FINDINGS_ROWS) {
      ensureSpace(22);
      cmds.push('0.99 0.95 0.88 rg', rectCmd(MARGIN_L, y - 8, CONTENT_W, 18, true));
      cmds.push('0.80 0.45 0.06 RG 0.6 w', rectCmd(MARGIN_L, y - 8, CONTENT_W, 18, false));
      cmds.push('0.55 0.25 0.02 rg', txtCmd('F2', 7.8, MARGIN_L + 6, y + 4, `TRUNCATION NOTICE: +${fList.length - MAX_FINDINGS_ROWS} additional findings omitted (>50 cap). Download Redacted Audit CSV for full log.`));
      y += 18;
    }
  }
  y += 6;

  // Section 3: Auto-Rescue Ledger
  sectionHeader(`3. Unicode & Format Auto-Rescue Ledger (${rescueLog.length} change(s))`);
  if (rescueLog.length === 0) {
    ensureSpace(15);
    cmds.push('0.25 0.32 0.42 rg', txtCmd('F1', 7.8, MARGIN_L, y, 'No Auto-Rescue mutations recorded in this session.'));
    y += 15;
  } else {
    for (const item of rescueLog.slice(0, MAX_RESCUE_ROWS)) {
      const lineTxt = rd(`R${item.row} ${item.field} [${item.code}]: "${item.before}" -> "${item.after}"`);
      const wrapped = wrapTextToWidth('F1', 7.4, lineTxt, CONTENT_W - 6);
      drawWrappedLines('F1', 7.4, MARGIN_L, wrapped, 10, '0.15 0.20 0.28 rg');
      y += 2;
    }
    if (rescueLog.length > MAX_RESCUE_ROWS) {
      ensureSpace(22);
      cmds.push('0.99 0.95 0.88 rg', rectCmd(MARGIN_L, y - 8, CONTENT_W, 18, true));
      cmds.push('0.80 0.45 0.06 RG 0.6 w', rectCmd(MARGIN_L, y - 8, CONTENT_W, 18, false));
      cmds.push('0.55 0.25 0.02 rg', txtCmd('F2', 7.8, MARGIN_L + 6, y + 4, `TRUNCATION NOTICE: +${rescueLog.length - MAX_RESCUE_ROWS} additional rescue entries omitted (>50 cap). See Redacted Audit CSV.`));
      y += 18;
    }
  }

  y += 6;
  const scopeNote = 'Honest Scope Boundary: Offline preflight strictly covers Schedule AL EX-102 AutoLoan (72f), AutoLease (66f), and DebtSecurities (60f) per EDGAR ABS XML Tech Spec v3.2 (March 2025). RMBS (273f), CMBS (155f), and EX-103 narrative files are excluded. Not legal advice; validate on SEC EDGAR Filer Management before live submission.';
  drawWrappedLines('F1', 7.4, MARGIN_L, wrapTextToWidth('F1', 7.4, scopeNote, CONTENT_W - 6), 10, '0.30 0.36 0.44 rg');

  pages.push(cmds.join('\n'));
  const total = pages.length;
  return assemblePdf(pages.map((body, p) => {
    const foot = [
      '0.78 0.83 0.89 RG 0.6 w', lineCmd(MARGIN_L, 792, MARGIN_R, 792),
      '0.35 0.42 0.50 rg',
      txtCmd('F1', 7.3, MARGIN_L, FOOTER_Y, 'Independent offline utility - not affiliated with U.S. SEC or EDGAR. Verify via EDGAR Test Filing before submission.'),
      rightTxtCmd('F1', 7.3, MARGIN_R, FOOTER_Y, `Page ${p + 1} of ${total}`),
      txtCmd('F1', 7.0, MARGIN_L, FOOTER_Y + 12, '(c) 2026 DeepFundAI - Original Work. All Rights Reserved. PII redacted in audit output; EX-102 XML remains clean.')
    ].join('\n');
    return `${body}\n${foot}`;
  }));
}
