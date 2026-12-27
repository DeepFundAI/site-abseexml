// ABSEEXML Local v1.0.1 — Safe HTML Escaping, RFC 6068 Mailto Builder, File Download & Pricing Modal Renderer.

export function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildInquiryMailtoHref(email = 'support@deepfundai.com', subject = 'ABSEEXML Local v1.0.1 License Inquiry') {
  const cleanEmail = String(email || 'support@deepfundai.com').trim();
  return `mailto:${cleanEmail}?subject=${encodeURIComponent(subject)}`;
}

export function downloadBlob(filename, data, mime) {
  const blob = data instanceof Uint8Array
    ? new Blob([data], { type: mime })
    : new Blob([String(data ?? '')], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function renderPricingModalHtml(cfgInput) {
  const cfg = cfgInput || {
    productName: 'ABSEEXML Local',
    version: '1.0.1',
    specVersion: 'EDGAR ABS XML Tech Spec v3.2 (March 2025 · absxml-31.zip)',
    launchPhase: 'free_preview',
    checkoutEnabled: false,
    supportEmail: 'support@deepfundai.com',
    plans: [
      { id: 'single-shelf', name: 'Single Shelf / Issuer', priceUsd: 29, billing: 'one-time' },
      { id: 'servicer-multi-deal', name: 'Servicer Multi-Deal', priceUsd: 49, billing: 'one-time' }
    ]
  };
  const mailHref = buildInquiryMailtoHref(cfg.supportEmail, `${cfg.productName} v${cfg.version} Inquiry`);
  const plansHtml = (cfg.plans || []).map((p) => (
    `<div class="price-tier">
      <h4>${escHtml(p.name)}</h4>
      <div class="price-num">$${escHtml(p.priceUsd)} <span class="price-billing">${escHtml(p.billing)}</span></div>
      <ul>
        <li>100% browser-local execution (zero file uploads)</li>
        <li>AutoLoan (72f), AutoLease (66f) &amp; DebtSecurities (60f)</li>
        <li>Bidirectional CSV ↔ EX-102 XML &amp; Redacted A4 Audit PDF</li>
      </ul>
    </div>`
  )).join('');

  return `
    <div class="notice notice-ok">
      <strong>Current Phase: Free Preview (<code>launchPhase: ${escHtml(cfg.launchPhase)}</code> · Checkout Disabled)</strong><br>
      All offline features — CSV→EX-102 XML, XML→CSV Inspector, 3-XSD validation, Auto-Rescue, and Redacted A4 PDF — run locally in your browser at $0 with zero accounts or network requests.
    </div>
    <p class="field-hint">Specification Baseline: <strong>${escHtml(cfg.specVersion)}</strong>. Strictly excludes RMBS (273f), CMBS (155f), and EX-103. Independent offline utility — not legal advice.</p>
    <div class="pricing-grid">${plansHtml}</div>
    <p>Questions or enterprise licensing inquiries: <a href="${escHtml(mailHref)}">${escHtml(cfg.supportEmail)}</a></p>
  `;
}
