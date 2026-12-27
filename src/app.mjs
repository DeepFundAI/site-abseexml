// ABSEEXML Local v1.0.1 — Main Browser Workbench Controller (Single Source of Truth, Strict Export Lock, Zero Pageerror).
import { getSchema, SCHEMA_ORDER, SCHEMAS } from './absee-spec-data.mjs';
import { safeFilenameTag } from './absee-pii-math.mjs';
import { collectPoolPreserves, redactPiiInText } from './absee-pii-redact.mjs';
import { buildRedactedAuditCsv, importPoolFromCsv, serializePoolToRegulatoryCsv } from './absee-csv-codec.mjs';
import { importPoolFromXml, serializePoolToXml } from './absee-xml-codec.mjs';
import { runAutoRescue, validatePool } from './absee-validator.mjs';
import { buildBlankTemplateCsv, buildPreset, createBlankRow } from './absee-presets.mjs';
import { buildAbseeAuditPdf } from './pdf-absee.mjs';
import { downloadBlob, renderPricingModalHtml } from './ui-helpers.mjs';
import { renderAssetEditor } from './ui-editor.mjs';
import { renderExportTab, renderPoolTab } from './ui-export-tab.mjs';

export function bootApp() {
  if (typeof document === 'undefined') return;
  const $ = (id) => document.getElementById(id);

  const state = {
    schemaId: 'AutoLoan',
    rows: [],
    activeRowIdx: 0,
    activeTab: 'pool',
    validation: null,
    rescueLog: [],
    maskPreview: true,
    fieldFilter: ''
  };

  const els = {
    statusPill: $('statusPill'),
    schemaSelect: $('schemaSelect'),
    chkMaskPreview: $('chkMaskPreview'),
    globalNotice: $('globalNotice'),
    presetSelect: $('presetSelect'),
    kpiGrid: $('kpiGrid'),
    poolTableBody: $('poolTableBody'),
    activeRowSelect: $('activeRowSelect'),
    fieldFilterInput: $('fieldFilterInput'),
    editorHeading: $('editorHeading'),
    editorFormContainer: $('editorFormContainer'),
    exportSummaryBox: $('exportSummaryBox'),
    findingsCount: $('findingsCount'),
    findingsTableBody: $('findingsTableBody'),
    rescueCount: $('rescueCount'),
    rescueTableBody: $('rescueTableBody'),
    xmlPreview: $('xmlPreview'),
    btnXml: $('btnDownloadXml'),
    btnCsv: $('btnDownloadCsv'),
    btnAuditCsv: $('btnDownloadAuditCsv'),
    btnAuditPdf: $('btnDownloadAuditPdf'),
    pricingModal: $('pricingModal'),
    pricingModalBody: $('pricingModalBody')
  };

  const showNotice = (msg, kind = '') => {
    els.globalNotice.textContent = msg;
    els.globalNotice.className = kind ? `notice notice-${kind}` : 'notice';
    els.globalNotice.hidden = !msg;
  };

  const invalidate = () => {
    state.validation = null;
  };

  const syncStatusPill = () => {
    if (!state.validation) {
      els.statusPill.textContent = 'UNVALIDATED';
      els.statusPill.className = 'pill pill-warn';
    } else if (state.validation.ready) {
      els.statusPill.textContent = 'READY';
      els.statusPill.className = 'pill pill-ok';
    } else {
      els.statusPill.textContent = `BLOCKED (${state.validation.fatalCount})`;
      els.statusPill.className = 'pill pill-err';
    }
  };

  const renderAll = () => {
    const schema = getSchema(state.schemaId) || SCHEMAS.AutoLoan;
    if (state.activeRowIdx >= state.rows.length) state.activeRowIdx = Math.max(0, state.rows.length - 1);
    els.schemaSelect.value = schema.id;
    syncStatusPill();

    renderPoolTab({
      kpiGrid: els.kpiGrid, tbody: els.poolTableBody, schema,
      rows: state.rows, activeRowIdx: state.activeRowIdx,
      validation: state.validation, maskPreview: state.maskPreview
    });

    const preserves = state.validation?.redactOpts || collectPoolPreserves(state.rows);
    const rowOpts = [];
    if (state.rows.length === 0) {
      const opt = document.createElement('option');
      opt.value = '0';
      opt.textContent = 'No rows';
      rowOpts.push(opt);
    } else {
      for (let i = 0; i < state.rows.length; i += 1) {
        const rawAsset = state.rows[i]?.assetNumber || '(blank)';
        const safeLabel = state.maskPreview ? redactPiiInText(rawAsset, preserves) : String(rawAsset);
        const opt = document.createElement('option');
        opt.value = String(i);
        opt.selected = (i === state.activeRowIdx);
        opt.textContent = `Row ${i + 1}: ${safeLabel}`;
        rowOpts.push(opt);
      }
    }
    els.activeRowSelect.replaceChildren(...rowOpts);
    els.editorHeading.textContent = `Guided Schedule AL Editor — ${schema.shortLabel} (${schema.fieldCount} XSD Elements)`;
    renderAssetEditor({
      container: els.editorFormContainer, schema,
      row: state.rows[state.activeRowIdx] || null, rowIndex: state.activeRowIdx,
      filterText: state.fieldFilter, findings: state.validation?.findings || []
    });

    renderExportTab({
      summaryBox: els.exportSummaryBox, findingsCountEl: els.findingsCount,
      findingsBody: els.findingsTableBody, rescueCountEl: els.rescueCount,
      rescueBody: els.rescueTableBody, xmlPreviewEl: els.xmlPreview,
      btnXml: els.btnXml, btnCsv: els.btnCsv, btnAuditCsv: els.btnAuditCsv,
      btnAuditPdf: els.btnAuditPdf, schema, rows: state.rows,
      validation: state.validation, rescueLog: state.rescueLog, maskPreview: state.maskPreview
    });

    for (const [tab, panelId, btnId] of [
      ['pool', 'panelPool', 'tabBtnPool'],
      ['editor', 'panelEditor', 'tabBtnEditor'],
      ['export', 'panelExport', 'tabBtnExport']
    ]) {
      $(panelId).hidden = state.activeTab !== tab;
      $(btnId).classList.toggle('active', state.activeTab === tab);
    }
  };

  const switchTab = (tab) => { state.activeTab = tab; renderAll(); };

  els.schemaSelect.innerHTML = SCHEMA_ORDER.map((k) => `<option value="${k}">${SCHEMAS[k].label}</option>`).join('');

  const safeRun = (fn) => {
    try {
      const res = fn();
      if (res && typeof res.then === 'function') {
        res.catch((err) => showNotice(`Operation failed safely: ${err?.message || String(err)}`, 'err'));
      }
    } catch (err) {
      showNotice(`Operation failed safely: ${err?.message || String(err)}`, 'err');
    }
  };

  els.schemaSelect.addEventListener('change', () => safeRun(() => {
    state.schemaId = els.schemaSelect.value;
    state.rows = [createBlankRow(state.schemaId)];
    state.activeRowIdx = 0;
    state.rescueLog = [];
    invalidate();
    showNotice(`Switched schema to ${state.schemaId}. Validation reset and export locked.`, 'warn');
    renderAll();
  }));

  els.chkMaskPreview.addEventListener('change', () => safeRun(() => {
    state.maskPreview = els.chkMaskPreview.checked;
    renderAll();
  }));

  for (const id of ['tabBtnPool', 'tabBtnEditor', 'tabBtnExport']) {
    $(id).addEventListener('click', (e) => switchTab(e.currentTarget.dataset.tab));
  }

  $('btnLoadPreset').addEventListener('click', () => safeRun(() => {
    const p = buildPreset(els.presetSelect.value);
    state.schemaId = p.schemaId;
    state.rows = p.rows;
    state.activeRowIdx = 0;
    state.rescueLog = [];
    invalidate();
    showNotice(`Loaded preset "${p.label}". Click Validate 3-XSD Pool to inspect.`, '');
    renderAll();
  }));

  $('btnDownloadTemplate').addEventListener('click', () => safeRun(() => {
    const csv = buildBlankTemplateCsv(state.schemaId);
    downloadBlob(`absee_${safeFilenameTag(state.schemaId)}_template.csv`, csv, 'text/csv;charset=utf-8');
  }));

  $('btnAddRow').addEventListener('click', () => safeRun(() => {
    state.rows.push(createBlankRow(state.schemaId));
    state.activeRowIdx = state.rows.length - 1;
    invalidate();
    showNotice(`Added blank asset row #${state.rows.length}.`, '');
    renderAll();
  }));

  els.poolTableBody.addEventListener('click', (e) => safeRun(() => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    if (btn.dataset.act === 'edit') {
      state.activeRowIdx = idx;
      switchTab('editor');
    } else if (btn.dataset.act === 'del') {
      state.rows.splice(idx, 1);
      invalidate();
      showNotice(`Deleted asset row #${idx + 1}. Re-validate before export.`, 'warn');
      renderAll();
    }
  }));

  els.activeRowSelect.addEventListener('change', () => { state.activeRowIdx = Number(els.activeRowSelect.value) || 0; renderAll(); });
  els.fieldFilterInput.addEventListener('input', () => { state.fieldFilter = els.fieldFilterInput.value; renderAll(); });

  const onFieldEdit = (e) => safeRun(() => {
    const field = e.target?.dataset?.field;
    if (!field || !state.rows[state.activeRowIdx]) return;
    state.rows[state.activeRowIdx][field] = e.target.value;
    invalidate();
    syncStatusPill();
    els.btnXml.disabled = true;
    els.btnCsv.disabled = true;
  });
  els.editorFormContainer.addEventListener('input', onFieldEdit);
  els.editorFormContainer.addEventListener('change', onFieldEdit);

  $('fileImportCsv').addEventListener('change', (e) => safeRun(async () => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const text = await file.text();
    const res = importPoolFromCsv(text, state.schemaId);
    if (!res.ok) { showNotice(`CSV Import Rejected [${res.errorCode}]: ${res.message}`, 'err'); return; }
    state.rows = res.rows;
    state.activeRowIdx = 0;
    state.rescueLog = [];
    invalidate();
    showNotice(`Imported ${res.rows.length} asset row(s) from CSV (${res.headerCount} XSD columns). Click Validate 3-XSD Pool.`, 'ok');
    renderAll();
  }));

  $('fileImportXml').addEventListener('change', (e) => safeRun(async () => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const text = await file.text();
    const res = importPoolFromXml(text);
    if (!res.ok) { showNotice(`XML Inspector Rejected [${res.errorCode}]: ${res.message}`, 'err'); return; }
    state.schemaId = res.schemaId;
    state.rows = res.rows;
    state.activeRowIdx = 0;
    state.rescueLog = [];
    invalidate();
    showNotice(`Inspected EX-102 XML: auto-detected ${res.schemaId} (${res.rowCount} asset row(s)). Click Validate 3-XSD Pool or export Round-Trip CSV.`, 'ok');
    renderAll();
  }));

  $('btnValidate').addEventListener('click', () => safeRun(() => {
    state.validation = validatePool(state.rows, state.schemaId);
    showNotice(
      state.validation.ready
        ? `3-XSD Preflight READY: ${state.validation.rowCount} row(s), 0 FATAL, ${state.validation.warnCount} WARN.`
        : `3-XSD Preflight BLOCKED: ${state.validation.fatalCount} FATAL, ${state.validation.warnCount} WARN.`,
      state.validation.ready ? 'ok' : 'err'
    );
    switchTab('export');
  }));

  $('btnAutoRescue').addEventListener('click', () => safeRun(() => {
    const rescued = runAutoRescue(state.rows, state.schemaId);
    state.rows = rescued.rows;
    state.rescueLog = [...state.rescueLog, ...rescued.rescueLog];
    invalidate();
    showNotice(`Auto-Rescue applied ${rescued.rescueLog.length} change(s). Click Validate 3-XSD Pool to re-check.`, 'warn');
    renderAll();
  }));

  els.btnXml.addEventListener('click', () => safeRun(() => {
    if (!state.validation?.ready) return;
    const out = serializePoolToXml(state.rows, state.schemaId, { maskForPreview: false });
    downloadBlob(`absee_${safeFilenameTag(state.schemaId)}_ex102.xml`, out.xml, 'application/xml;charset=utf-8');
  }));

  els.btnCsv.addEventListener('click', () => safeRun(() => {
    if (!state.validation?.ready) return;
    const out = serializePoolToRegulatoryCsv(state.rows, state.schemaId);
    downloadBlob(`absee_${safeFilenameTag(state.schemaId)}_roundtrip.csv`, out.fullText, 'text/csv;charset=utf-8');
  }));

  els.btnAuditCsv.addEventListener('click', () => safeRun(() => {
    if (!state.validation) return;
    const csv = buildRedactedAuditCsv(state.validation, state.rescueLog);
    downloadBlob(`absee_${safeFilenameTag(state.schemaId)}_audit_redacted.csv`, csv, 'text/csv;charset=utf-8');
  }));

  els.btnAuditPdf.addEventListener('click', () => safeRun(() => {
    if (!state.validation) return;
    const pdf = buildAbseeAuditPdf({
      schemaId: state.schemaId, rows: state.rows,
      validation: state.validation, rescueLog: state.rescueLog
    });
    downloadBlob(`absee_${safeFilenameTag(state.schemaId)}_audit_redacted.pdf`, pdf, 'application/pdf');
  }));

  $('btnClearRam').addEventListener('click', () => safeRun(() => {
    state.rows = [];
    state.activeRowIdx = 0;
    state.validation = null;
    state.rescueLog = [];
    state.fieldFilter = '';
    els.fieldFilterInput.value = '';
    showNotice('RAM cleared: all asset rows, findings, and rescue logs purged. Export locked.', 'warn');
    renderAll();
  }));

  const closeModal = () => { els.pricingModal.hidden = true; };
  $('btnPricing').addEventListener('click', () => {
    els.pricingModalBody.innerHTML = renderPricingModalHtml(globalThis.ABSEEXML_CHECKOUT_CONFIG);
    els.pricingModal.hidden = false;
  });
  $('btnCloseModal').addEventListener('click', closeModal);
  els.pricingModal.addEventListener('click', (e) => { if (e.target === els.pricingModal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !els.pricingModal.hidden) closeModal(); });

  const init = buildPreset('autoloan_clean');
  state.schemaId = init.schemaId;
  state.rows = init.rows;
  renderAll();
}

bootApp();
