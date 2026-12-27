// ABSEEXML Local v1.0.1 — Full-Surface PII Redaction & Safe CSV Escaping.
// Masks SSN, EIN, DOB, trailing-_ emails, unseparated/delimited/parenthesized E.164 & UK/DE/US phones
// while explicitly exempting valid 10-digit CIKs, SEC File Numbers, Asset Numbers, numeric amounts & MM-DD-YYYY/MM/YYYY dates.

export function collectPoolPreserves(rows = []) {
  const ciks = new Set();
  const fileNumbers = new Set();
  const assetNumbers = new Set();
  const dates = new Set();
  for (const row of rows) {
    if (!row || typeof row !== 'object') continue;
    for (const [k, raw] of Object.entries(row)) {
      const v = String(raw ?? '').trim();
      if (!v) continue;
      if (k === 'cik' && /^\d{10}$/.test(v)) ciks.add(v);
      else if (k === 'secFileNumber' && /^\d{1,3}-\d{4,8}(?:-\d{2})?$/.test(v)) fileNumbers.add(v);
      else if (
        k === 'assetNumber'
        && /^[A-Za-z0-9_.-]{1,25}$/.test(v)
        && !/^\d{3}-\d{2}-\d{4}$/.test(v)
        && !/^\d{9}$/.test(v)
        && !/^07\d{3}\.\d{6}$/.test(v)
        && !/^01[567]\d\.\d{6,8}$/.test(v)
        && !/^\d{3}\.\d{3}\.\d{4}$/.test(v)
      ) {
        assetNumbers.add(v);
      } else if (/^\d{2}-\d{2}-\d{4}$/.test(v) || /^\d{2}\/\d{4}$/.test(v)) {
        dates.add(v);
      }
    }
  }
  return {
    preserveCiks: Array.from(ciks),
    preserveFileNumbers: Array.from(fileNumbers),
    preserveAssetNumbers: Array.from(assetNumbers),
    preserveDates: Array.from(dates)
  };
}

export function redactPiiInText(input, opts = {}) {
  let s = String(input ?? '');
  if (!s) return s;

  const preserveExact = new Set([
    ...(opts.preserveCiks || []),
    ...(opts.preserveFileNumbers || []),
    ...(opts.preserveAssetNumbers || []),
    ...(opts.preserveDates || [])
  ].map((x) => String(x ?? '').trim()).filter(Boolean));
  const preserveDigits = new Set(Array.from(preserveExact).map((x) => x.replace(/\D/g, '')).filter((d) => d.length >= 7));

  const stashed = [];
  const stash = (m) => { const k = `\u0001ABKEEP_${stashed.length}_\u0002`; stashed.push(m); return k; };

  // Stash explicit whitelisted CIKs, SEC file numbers, asset numbers & reporting dates (guarded against +CC-/00CC- phone hijack)
  for (const tok of Array.from(preserveExact).sort((a, b) => b.length - a.length)) {
    if (tok.length >= 6) {
      const esc = tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      s = s.replace(new RegExp(`(?<!(?:\\+|00)\\d{1,3}[-./_\\s])(?<![\\d)-])${esc}(?![\\d-])`, 'g'), stash);
    }
  }
  // Stash explicit SEC XML <cik>0000350001</cik> & <secFileNumber>333-284120</secFileNumber>
  s = s.replace(/<cik>\d{10}<\/cik>/g, stash);
  s = s.replace(/<secFileNumber>\d{1,3}-\d{4,8}(?:-\d{2})?<\/secFileNumber>/g, stash);

  // Emails BEFORE decimal stash so numeric dot-local emails (e.g., 123.456@example.com) are never hijacked
  s = s.replace(/(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}(?:_[A-Za-z0-9-]+)?(?![A-Za-z])/g, '[EMAIL-REDACTED]');

  // Tight decimal stash: only true decimals (0.x or [1-9]*.x, never 07700.900123 / 0171.1234567) and never dot-phones after area codes
  s = s.replace(
    /(?<!(?:\+|00)\d{1,3}[-./_\s])(?<!\(\d{1,5}\)[\s./_-]?)(?<![A-Za-z\d.-])-?(?:0|[1-9]\d{0,11})\.\d{1,8}(?![A-Za-z\d.@-])/g,
    (m, offset, full) => {
      if (/^[2-9]\d{2}\.\d{4}$/.test(m)) {
        const prefix = full.slice(Math.max(0, offset - 20), offset);
        if (/(?:^|[^\d])(?:\+?1[\s./_-]?)?(?:\([2-9]\d{2}\)|[2-9]\d{2})[\s./_-]+$/.test(prefix)) {
          return m;
        }
      }
      return stash(m);
    }
  );
  // SSN (XXX-XX-XXXX or XXX XX XXXX)
  s = s.replace(/(?<!\d)\d{3}[-\s]\d{2}[-\s]\d{4}(?![A-Za-z\d]|\.\d)/g, '***-**-****');
  // EIN (XX-XXXXXXX) unless stashed as SEC file number
  s = s.replace(/(?<!\d)\d{2}-\d{7}(?![A-Za-z\d]|\.\d)/g, (m) => (preserveExact.has(m) ? m : '**-*******'));
  // Explicit DOB labels
  s = s.replace(/\b(?:DOB|Date of Birth)\s*[:=-]?\s*(?:\d{1,2}[-/]\d{1,2}[-/]\d{2,4}|\d{4}[-/]\d{1,2}[-/]\d{1,2})(?![A-Za-z\d]|\.\d)/gi, 'DOB: [DOB-REDACTED]');

  // International phones Pass A: Unseparated E.164 (+ / 00) & parenthesized +CC(area)num / 00CC(area)num
  s = s.replace(/(?<![A-Za-z\d.])\+[1-9]\d{8,15}(?![A-Za-z\d]|\.\d)/g, (m) => {
    const d = m.replace(/\D/g, '');
    return (preserveExact.has(m) || preserveDigits.has(d)) ? m : '[PHONE-REDACTED]';
  });
  s = s.replace(/(?<![A-Za-z\d.])00[1-9]\d{8,15}(?![A-Za-z\d]|\.\d)/g, (m) => {
    const d = m.replace(/\D/g, '');
    return (preserveExact.has(m) || preserveDigits.has(d)) ? m : '[PHONE-REDACTED]';
  });
  s = s.replace(/(?<![A-Za-z\d.])(?:\+|00)[1-9]\d{0,2}[\s./_-]*\(\d{1,5}\)[\s./_-]*\d{2,10}(?:[-./_]\d{2,6}){0,3}(?![A-Za-z\d]|\.\d)/g, (m) => {
    const d = m.replace(/\D/g, '');
    const minLen = m.startsWith('00') ? 10 : 9;
    const maxLen = m.startsWith('00') ? 17 : 16;
    return (d.length < minLen || d.length > maxLen || preserveExact.has(m) || preserveDigits.has(d)) ? m : '[PHONE-REDACTED]';
  });

  // Pass B: Non-space delimited ([-./_]) single/double-sep international phones (+, 00, and non-+ country codes)
  s = s.replace(/(?<![A-Za-z\d.])\+[1-9]\d{0,2}(?:[-./_]{1,2}\(?\d{1,12}\)?){1,5}(?![A-Za-z\d]|\.\d)/g, (m) => {
    const d = m.replace(/\D/g, '');
    return (d.length < 9 || d.length > 16 || preserveExact.has(m) || preserveDigits.has(d)) ? m : '[PHONE-REDACTED]';
  });
  s = s.replace(/(?<![A-Za-z\d.])00[1-9]\d{0,2}(?:[-./_]{1,2}\(?\d{1,12}\)?){1,5}(?![A-Za-z\d]|\.\d)/g, (m) => {
    const d = m.replace(/\D/g, '');
    return (d.length < 10 || d.length > 17 || preserveExact.has(m) || preserveDigits.has(d)) ? m : '[PHONE-REDACTED]';
  });
  s = s.replace(/(?<![A-Za-z\d.])(?:44|49|33|41|31|32|34|39|43|45|46|47|48|52|55|61|64|65|81|82|86|91|351|353|358|852|886|971)(?:[-./_]*\(\d{1,5}\)[-./_]*\d{2,10}(?:[-./_]{1,2}\d{2,6}){0,3}|(?:[-./_]{1,2}\d{1,12}){2,5})(?![A-Za-z\d]|\.\d)/g, (m) => {
    const d = m.replace(/\D/g, '');
    return (d.length < 10 || d.length > 15 || preserveExact.has(m) || preserveDigits.has(d)) ? m : '[PHONE-REDACTED]';
  });

  // Pass C: Space-delimited international phones (stop only if the next token starts a complete standalone phone number)
  const nextPhoneGuard = '(?!'
    + '00[1-9]\\d{7,}(?![A-Za-z\\d]|\\.\\d)'
    + '|00[1-9]\\d{0,2}[\\s./_-]+\\(?\\d{1,5}\\)?[\\s./_-]+\\d{3,10}'
    + '|07\\d{3}(?:[\\s./_-]?\\d{3}){2}(?![A-Za-z\\d]|\\.\\d)'
    + '|01[567]\\d[\\s./_-]?\\d{6,8}(?![A-Za-z\\d]|\\.\\d)'
    + '|01[567]\\d[\\s./_-]\\d{2,5}[\\s./_-]\\d{2,5}'
    + ')';
  const passCPlusRe = new RegExp(`(?<![A-Za-z\\d.])\\+[1-9]\\d{0,2}(?:[\\s./_-]{1,2}${nextPhoneGuard}\\(?\\d{1,12}\\)?){1,5}(?![A-Za-z\\d]|\\.\\d)`, 'g');
  const passCZeroRe = new RegExp(`(?<![A-Za-z\\d.])00[1-9]\\d{0,2}(?:[\\s./_-]{1,2}${nextPhoneGuard}\\(?\\d{1,12}\\)?){1,5}(?![A-Za-z\\d]|\\.\\d)`, 'g');
  const passCNoPlusRe = new RegExp(`(?<![A-Za-z\\d.])(?:44|49|33|41|31|32|34|39|43|45|46|47|48|52|55|61|64|65|81|82|86|91|351|353|358|852|886|971)(?:[\\s./_-]{1,2}${nextPhoneGuard}\\(?\\d{1,12}\\)?){2,5}(?![A-Za-z\\d]|\\.\\d)`, 'g');

  s = s.replace(passCPlusRe, (m) => {
    const d = m.replace(/\D/g, '');
    return (d.length < 9 || d.length > 16 || preserveExact.has(m) || preserveDigits.has(d)) ? m : '[PHONE-REDACTED]';
  });
  s = s.replace(passCZeroRe, (m) => {
    const d = m.replace(/\D/g, '');
    return (d.length < 10 || d.length > 17 || preserveExact.has(m) || preserveDigits.has(d)) ? m : '[PHONE-REDACTED]';
  });
  s = s.replace(passCNoPlusRe, (m) => {
    const d = m.replace(/\D/g, '');
    return (d.length < 10 || d.length > 15 || preserveExact.has(m) || preserveDigits.has(d)) ? m : '[PHONE-REDACTED]';
  });

  // UK local mobile (07xxx xxx xxx) & DE local mobile (015x/016x/017x xxxxxxxx)
  s = s.replace(/(?<![A-Za-z\d.])07\d{3}(?:[\s./_-]?\d{3}){2}(?![A-Za-z\d]|\.\d)/g, (m) => {
    const d = m.replace(/\D/g, '');
    return (preserveExact.has(m) || preserveDigits.has(d)) ? m : '[PHONE-REDACTED]';
  });
  s = s.replace(/(?<![A-Za-z\d.])01[567]\d(?:[\s./_-]?\d{2,8}){1,4}(?![A-Za-z\d]|\.\d)/g, (m) => {
    const d = m.replace(/\D/g, '');
    return (d.length < 10 || d.length > 12 || preserveExact.has(m) || preserveDigits.has(d)) ? m : '[PHONE-REDACTED]';
  });

  // US/NANP phones
  s = s.replace(/(?<![A-Za-z\d.])(?:\+?1[\s./_-]?)?\(?[2-9]\d{2}\)?[\s./_-]?[2-9]\d{2}[\s./_-]?\d{4}(?![A-Za-z\d]|\.\d)/g, (m) => {
    const d = m.replace(/\D/g, '');
    return (preserveExact.has(m) || preserveDigits.has(d)) ? m : '[PHONE-REDACTED]';
  });

  // Bare 9-digit SSN/TIN
  s = s.replace(/(?<![A-Za-z\d.])\d{9}(?![A-Za-z\d]|\.\d)/g, (m) => (preserveExact.has(m) || preserveDigits.has(m) ? m : '***-**-****'));

  for (let i = 0; i < stashed.length; i += 1) s = s.replace(`\u0001ABKEEP_${i}_\u0002`, () => stashed[i]);
  return s;
}

export function csvCellAudit(value) {
  let s = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function csvCellRaw(value) {
  const s = String(value ?? '');
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}
