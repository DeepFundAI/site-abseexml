// ABSEEXML Local v1.0.1 Free Preview configuration.
// Hard-locked to free_preview: checkoutEnabled/salesEnabled/paymentsEnabled/waitlistEnabled = false, zero external network calls.
window.ABSEEXML_CHECKOUT_CONFIG = Object.freeze({
  productSlug: 'abseexml-local',
  productName: 'ABSEEXML Local',
  version: '1.0.1',
  specVersion: 'EDGAR ABS XML Tech Spec v3.2 (March 2025 · absxml-31.zip)',
  mode: 'free_preview',
  launchPhase: 'free_preview',
  checkoutEnabled: false,
  salesEnabled: false,
  paymentsEnabled: false,
  waitlistEnabled: false,
  checkoutUrl: '',
  domain: 'https://abseexml.deepfundai.com',
  supportEmail: 'support@deepfundai.com',
  copyrightNotice:
    '© 2026 DeepFundAI · Original Work. All Rights Reserved. Unauthorized mirroring, scraping, redistribution, or republication is prohibited.',
  relatedUtilities: Object.freeze([
    Object.freeze({
      slug: 'edgar24f2-local',
      name: 'EDGAR 24F-2 Local',
      url: 'https://edgar24f2.deepfundai.com/',
      summary: 'Offline US SEC Form 24F-2NT XML fee calculation, EDGAR preflight validation & redacted audit workpaper.'
    }),
    Object.freeze({
      slug: 'npxsheet-local',
      name: 'NPXSheet Local',
      url: 'https://npxsheet.deepfundai.com/',
      summary: 'Offline US SEC Form N-PX proxy voting CSV-to-XML table generator, schema checker & redacted audit PDF.'
    })
  ]),
  plans: Object.freeze([
    Object.freeze({
      id: 'single-shelf',
      name: 'Single Shelf / Issuer',
      priceUsd: 29,
      billing: 'one-time',
      checkoutUrl: '',
      anchorNote: 'One-time browser-local license vs. $3,000-$25,000+/yr Reg AB II filing vendors.',
      summary: 'One-time offline license for one ABS issuer, sponsor, or depositor preparing monthly Form ABS-EE Schedule AL EX-102 XML filings in browser RAM.',
      includes: Object.freeze([
        'CSV-to-EX-102 XML compilation for AutoLoan (72 fields), AutoLease (66 fields) & DebtSecurities (60 fields)',
        'Bidirectional EX-102 XML-to-CSV inspector with XXE/DOCTYPE blocking and repeatable-element handling',
        'Strict EDGAR ABS XML v3.2 (absxml-31.zip) element order, date, enum, decimal & non-ASCII gating',
        'Zero-upload browser RAM execution (CSP connect-src none) + PII-redacted A4 Vector Audit PDF'
      ])
    }),
    Object.freeze({
      id: 'servicer-multi-deal',
      name: 'Servicer Multi-Deal',
      priceUsd: 49,
      billing: 'one-time',
      seats: 'unlimited-shelves',
      checkoutUrl: '',
      anchorNote: 'Flat one-time license for auto finance servicers, trustees & securitization counsel.',
      summary: 'Unlimited securitization trusts and monthly distribution cycles for servicers, trustees, and structured-finance ops teams managing recurring ABS-EE schedules.',
      includes: Object.freeze([
        'Unlimited AutoLoan, AutoLease & DebtSecurities Schedule AL shelves with reusable blank CSV templates',
        'Auditable Unicode Auto-Rescue ledger plus pure EX-102 XML output with zero injected comments or banners',
        'Full-surface PII, SSN, email & international phone redaction across UI findings, Audit CSV & A4 PDF',
        'Explicit MVP scope transparency (excludes RMBS 273-field, CMBS 155-field & EX-103 narratives)'
      ])
    })
  ]),
  tiers: Object.freeze([
    Object.freeze({ id: 'single-shelf', name: 'Single Shelf / Issuer', price: '$29', priceUsd: 29, billing: 'one-time' }),
    Object.freeze({ id: 'servicer-multi-deal', name: 'Servicer Multi-Deal', price: '$49', priceUsd: 49, billing: 'one-time' })
  ]),
  inquiryTemplate:
    'Subject: ABSEEXML Local v1.0.1 License Inquiry\n\nPlan Interest: [Single Shelf / Issuer ($29 one-time) / Servicer Multi-Deal ($49 one-time)]\nTeam Role: [Auto Finance Servicer / Depositor / Trustee / Securitization Counsel]\nSchemas Used: [AutoLoan (72f) / AutoLease (66f) / DebtSecurities (60f)]\nNotes: ',
  legalDisclaimer:
    'Independent offline utility — not affiliated with, endorsed by, or operated by the U.S. Securities and Exchange Commission (SEC) or EDGAR. Covers Schedule AL EX-102 AutoLoan (72 fields), AutoLease (66 fields), and DebtSecurities (60 fields) only; excludes RMBS, CMBS, and EX-103. Offline preflight validation is not legal or filing advice; always run SEC EDGAR test filing before live submission.'
});
