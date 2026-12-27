// ABSEEXML Local v1.0.1 — Guided Schedule AL Full-Field DOM Editor (All XSD Elements Visible & Editable, [INVALID] Select Guard).
import { escHtml } from './ui-helpers.mjs';

function buildSelectOptions(items, currentVal) {
  const cur = String(currentVal ?? '');
  const allowed = new Set(items.map((x) => x.value));
  const opts = ['<option value="">(Omit — blank)</option>'];
  if (cur !== '' && !allowed.has(cur)) {
    opts.push(`<option value="${escHtml(cur)}" selected>[INVALID: ${escHtml(cur)}]</option>`);
  }
  for (const it of items) {
    const sel = cur === it.value ? ' selected' : '';
    opts.push(`<option value="${escHtml(it.value)}"${sel}>${escHtml(it.label)}</option>`);
  }
  return opts.join('');
}

export function renderAssetEditor({ container, schema, row, rowIndex, filterText, findings = [] }) {
  if (!schema || !row) {
    container.innerHTML = '<div class="notice notice-warn">No active asset row. Load a preset or click Add Asset Row in Tab 1.</div>';
    return;
  }

  const q = String(filterText || '').trim().toLowerCase();
  const rowFindings = new Map();
  for (const f of findings) {
    if (f.row === rowIndex + 1 && f.severity === 'FATAL') {
      if (!rowFindings.has(f.field)) rowFindings.set(f.field, []);
      rowFindings.get(f.field).push(f.code);
    }
  }

  const sections = [];
  for (const grp of schema.groups) {
    const fields = schema.fields.filter((f) => {
      if (f.group !== grp) return false;
      if (!q) return true;
      return f.name.toLowerCase().includes(q) || f.kind.toLowerCase().includes(q);
    });
    if (fields.length === 0) continue;

    const fieldHtml = fields.map((f) => {
      const val = String(row[f.name] ?? '');
      const errs = rowFindings.get(f.name) || [];
      const invalidCls = errs.length > 0 ? ' field-invalid' : '';
      const id = `fld_${f.name}`;
      const badges = [
        f.required ? '<span class="req-tag">*REQ</span>' : '',
        f.repeatable ? '<span class="rep-tag">[; repeatable]</span>' : ''
      ].filter(Boolean).join(' ');

      let control = '';
      let hint = `${f.xsdType}`;
      if (f.kind === 'boolean') {
        const items = [{ value: 'true', label: 'true' }, { value: 'false', label: 'false' }];
        control = `<select id="${escHtml(id)}" data-field="${escHtml(f.name)}">${buildSelectOptions(items, val)}</select>`;
      } else if (f.kind === 'enum' && !f.repeatable) {
        const items = (f.enumValues || []).map((v) => ({
          value: v,
          label: f.enumLabels?.[v] ? `${v} — ${f.enumLabels[v]}` : v
        }));
        control = `<select id="${escHtml(id)}" data-field="${escHtml(f.name)}">${buildSelectOptions(items, val)}</select>`;
      } else {
        const ph = f.kind === 'date_mdy' ? 'MM-DD-YYYY'
          : f.kind === 'date_my' ? 'MM/YYYY'
          : f.kind === 'cik' ? '10 digits (0000350001)'
          : f.kind === 'file_number' ? 'e.g., 333-284120'
          : f.repeatable ? `Semicolon codes: ${(f.enumValues || []).join(';')}`
          : '';
        control = `<input id="${escHtml(id)}" type="text" data-field="${escHtml(f.name)}" value="${escHtml(val)}" placeholder="${escHtml(ph)}">`;
        if (f.repeatable && f.enumValues) {
          hint = `Repeatable enum (join via ";"): ${f.enumValues.map((v) => `${v}:${f.enumLabels?.[v] || v}`).join(', ')}`;
        } else if (f.maxLength) {
          hint = `${f.xsdType} (1..${f.maxLength} chars)`;
        }
      }

      const errHint = errs.length > 0 ? `<span class="sev-err">${escHtml(errs.join(', '))}</span>` : '';
      return `
        <div class="field${invalidCls}">
          <label for="${escHtml(id)}">${escHtml(f.name)} ${badges}</label>
          ${control}
          <span class="field-hint">${escHtml(hint)} ${errHint}</span>
        </div>`;
    }).join('');

    sections.push(`
      <div class="subcard">
        <h3 class="group-title">${escHtml(grp)} (${fields.length})</h3>
        <div class="form-grid">${fieldHtml}</div>
      </div>`);
  }

  container.innerHTML = sections.length > 0
    ? sections.join('')
    : '<div class="notice notice-warn">No XSD elements matched your filter query.</div>';
}
