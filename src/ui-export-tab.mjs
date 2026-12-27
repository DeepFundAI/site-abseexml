// ABSEEXML Local v1.0.1 — Tab 1 Pool Table & Tab 3 Preflight Findings, Rescue Ledger & Redacted XML Preview Renderer.
import { formatScaled8AsUsd } from './absee-pii-math.mjs';
import { collectPoolPreserves, redactPiiInText } from './absee-pii-redact.mjs';
import { serializePoolToXml } from './absee-xml-codec.mjs';
import { escHtml } from './ui-helpers.mjs';

export function renderPoolTab({ kpiGrid, tbody, schema, rows, activeRowIdx, validation, maskPreview }) {
  const ro = validation?.redactOpts || collectPoolPreserves(rows);
  const rd = (v) => (maskPreview ? redactPiiInText(String(v ?? ''), ro) : String(v ?? ''));
  const st = validation ? validation.status : 'UNVALIDATED';
  const origStr = validation ? formatScaled8AsUsd(validation.totalOrigBalance8) : 'Validate to sum';
  const endStr = validation ? formatScaled8AsUsd(validation.totalEndBalance8) : 'Validate to sum';

  kpiGrid.innerHTML = [
    ['Active Schema', `${schema.code} (${schema.fieldCount}f)`],
    ['Asset Rows', String(rows.length)],
    ['Preflight Gate', st],
    ['Orig Amount Sum', origStr],
    ['End Balance Sum', endStr]
  ].map(([k, v]) => `<div class="kpi"><div class="kpi-label">${escHtml(k)}</div><div class="kpi-val">${escHtml(v)}</div></div>`).join('');

  if (rows.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7">Asset pool is empty. Import CSV/XML, load a preset, or add a row.</td></tr>';
    return;
  }

  tbody.innerHTML = rows.map((r, idx) => {
    const activeCls = idx === activeRowIdx ? ' class="active-row"' : '';
    const ent = r[schema.entityField] || '-';
    const pEnd = r[schema.endDateField] || '-';
    const bal = r[schema.balanceField] || '-';
    const extra = (r.cik && r.secFileNumber)
      ? `${r.cik} | ${r.secFileNumber}`
      : (r.cik || r.secFileNumber || r.obligorGeographicLocation || r.lesseeGeographicLocation || '-');
    return `
      <tr${activeCls}>
        <td data-label="Row" class="mono">${idx + 1}</td>
        <td data-label="Asset Number" class="mono">${escHtml(rd(r.assetNumber || '(blank)'))}</td>
        <td data-label="Originator / Issuer">${escHtml(rd(ent))}</td>
        <td data-label="Period End" class="mono">${escHtml(rd(pEnd))}</td>
        <td data-label="End Balance" class="mono">${escHtml(rd(bal))}</td>
        <td data-label="Extra / CIK" class="mono">${escHtml(rd(extra))}</td>
        <td data-label="Actions">
          <button type="button" class="btn-sm btn-secondary" data-act="edit" data-idx="${idx}">Edit</button>
          <button type="button" class="btn-sm btn-danger" data-act="del" data-idx="${idx}">Delete</button>
        </td>
      </tr>`;
  }).join('');
}

export function renderExportTab({
  summaryBox, findingsCountEl, findingsBody, rescueCountEl, rescueBody, xmlPreviewEl,
  btnXml, btnCsv, btnAuditCsv, btnAuditPdf, schema, rows, validation, rescueLog, maskPreview
}) {
  const ro = validation?.redactOpts || collectPoolPreserves(rows);
  const rd = (v) => redactPiiInText(String(v ?? ''), ro);
  const ready = Boolean(validation && validation.ready);

  btnXml.disabled = !ready;
  btnCsv.disabled = !ready;
  btnAuditCsv.disabled = !validation;
  btnAuditPdf.disabled = !validation;

  if (!validation) {
    summaryBox.className = 'notice';
    summaryBox.textContent = 'Validation state cleared. Click "Validate 3-XSD Pool" to evaluate and unlock EX-102 XML & Round-Trip CSV exports.';
  } else if (ready) {
    summaryBox.className = 'notice notice-ok';
    summaryBox.textContent = `READY (${schema.code} · ${validation.rowCount} asset row(s) · 0 FATAL · ${validation.warnCount} WARN). EX-102 XML and clean Round-Trip CSV exports unlocked.`;
  } else {
    summaryBox.className = 'notice notice-err';
    summaryBox.textContent = `BLOCKED (${validation.fatalCount} FATAL · ${validation.warnCount} WARN). Resolve all FATAL items or run Auto-Rescue, then re-validate to unlock EX-102 XML export.`;
  }

  const findings = validation?.findings || [];
  findingsCountEl.textContent = String(findings.length);
  findingsBody.innerHTML = findings.length === 0
    ? '<tr><td colspan="5">No findings recorded.</td></tr>'
    : findings.slice(0, 120).map((f) => `
      <tr>
        <td data-label="Severity" class="${f.severity === 'FATAL' ? 'sev-err' : 'sev-warn'}">${escHtml(f.severity)}</td>
        <td data-label="Code">${escHtml(f.code)}</td>
        <td data-label="Row" class="mono">${escHtml(f.row)}</td>
        <td data-label="Element" class="mono">${escHtml(f.field)}</td>
        <td data-label="Details">${escHtml(rd(f.message))}</td>
      </tr>`).join('');

  rescueCountEl.textContent = String(rescueLog.length);
  rescueBody.innerHTML = rescueLog.length === 0
    ? '<tr><td colspan="4">No Auto-Rescue mutations in this session.</td></tr>'
    : rescueLog.slice(0, 120).map((r) => `
      <tr>
        <td data-label="Row" class="mono">${escHtml(r.row)}</td>
        <td data-label="Element" class="mono">${escHtml(r.field)}</td>
        <td data-label="Before" class="mono">${escHtml(rd(r.before))}</td>
        <td data-label="After" class="mono">${escHtml(rd(r.after))}</td>
      </tr>`).join('');

  if (rows.length === 0) {
    xmlPreviewEl.textContent = '<!-- Pool is empty. -->';
  } else {
    const out = serializePoolToXml(rows.slice(0, 5), schema.id, { maskForPreview: maskPreview, redactOpts: ro });
    const lines = out.xml.split('\n');
    xmlPreviewEl.textContent = lines.slice(0, 40).join('\n') + (lines.length > 40 ? `\n... (${lines.length - 40} more lines in preview)` : '');
  }
}
