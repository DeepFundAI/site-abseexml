// ABSEEXML Local v1.0.1 — EX-102 XML Serializer & Bidirectional XML-to-Pool Parser (DOMParser + Pure-JS Parity).
import {
  COPYRIGHT_GUARD_TOKENS, EXCLUDED_NAMESPACES, getSchema, NAMESPACE_TO_SCHEMA
} from './absee-spec-data.mjs';
import { redactPiiInText } from './absee-pii-redact.mjs';

const XML_NS_BUILTIN = 'http://www.w3.org/XML/1998/namespace';

export function escapeXmlText(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isValidXml10CodePoint(cp) {
  return (
    cp === 0x09 || cp === 0x0A || cp === 0x0D ||
    (cp >= 0x20 && cp <= 0xD7FF) ||
    (cp >= 0xE000 && cp <= 0xFFFD) ||
    (cp >= 0x10000 && cp <= 0x10FFFF)
  );
}

// Single-pass safe entity decoder (no double-decoding like &amp;#65; -> A; guards >0x10FFFF & XML 1.0 ranges)
export function unescapeXmlText(val) {
  return String(val ?? '').replace(
    /&(?:(amp|lt|gt|quot|apos)|#x([0-9a-fA-F]+)|#(\d+));/g,
    (match, named, hex, dec) => {
      if (named) {
        if (named === 'amp') return '&';
        if (named === 'lt') return '<';
        if (named === 'gt') return '>';
        if (named === 'quot') return '"';
        if (named === 'apos') return "'";
      }
      const cp = hex !== undefined ? Number.parseInt(hex, 16) : Number.parseInt(dec, 10);
      if (!Number.isFinite(cp) || !isValidXml10CodePoint(cp)) return match;
      return String.fromCodePoint(cp);
    }
  );
}

export function serializePoolToXml(rows, schemaId, opts = {}) {
  const schema = getSchema(schemaId);
  if (!schema) throw new Error(`Invalid schema: ${schemaId}`);
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<assetData xmlns="${schema.targetNamespace}">`
  ];
  for (const row of (Array.isArray(rows) ? rows : [])) {
    lines.push('  <assets>');
    for (const f of schema.fields) {
      const raw = String(row?.[f.name] ?? '');
      if (raw === '') continue; // Omit empty tags (all XSD strings have minLength="1")
      if (f.repeatable) {
        const tokens = raw.split(';');
        for (const tok of tokens) {
          if (tok === '') continue;
          lines.push(`    <${f.name}>${escapeXmlText(tok)}</${f.name}>`);
        }
      } else {
        lines.push(`    <${f.name}>${escapeXmlText(raw)}</${f.name}>`);
      }
    }
    lines.push('  </assets>');
  }
  lines.push('</assetData>');
  const rawXml = `${lines.join('\n')}\n`;
  const lower = rawXml.toLowerCase();
  const pollutionHits = COPYRIGHT_GUARD_TOKENS.filter((tok) => lower.includes(tok.toLowerCase()));
  const xml = opts.maskForPreview ? redactPiiInText(rawXml, opts.redactOpts || {}) : rawXml;
  return {
    xml,
    byteLength: new TextEncoder().encode(xml).length,
    pollutionHits
  };
}

function parseXmlViaDomParser(cleanXml) {
  const parser = new globalThis.DOMParser();
  const doc = parser.parseFromString(cleanXml, 'application/xml');
  const errEl = doc.getElementsByTagName('parsererror')[0];
  if (errEl) {
    return { ok: false, errorCode: 'XML_SYNTAX_ERROR', message: `Malformed XML: ${String(errEl.textContent || '').slice(0, 140)}` };
  }
  const root = doc.documentElement;
  if (!root) return { ok: false, errorCode: 'XML_EMPTY', message: 'XML document has no root element.' };
  const rootName = root.localName || root.nodeName;
  const rootNs = root.namespaceURI || '';
  let rootHasUnexpectedText = false;
  const rootChildren = [];

  for (let i = 0; i < root.childNodes.length; i += 1) {
    const node = root.childNodes[i];
    if (node.nodeType === 3 || node.nodeType === 4) {
      if (String(node.nodeValue || '').trim() !== '') rootHasUnexpectedText = true;
      continue;
    }
    if (node.nodeType !== 1) continue;
    let hasUnexpectedText = false;
    const leaves = [];
    for (let j = 0; j < node.childNodes.length; j += 1) {
      const leaf = node.childNodes[j];
      if (leaf.nodeType === 3 || leaf.nodeType === 4) {
        if (String(leaf.nodeValue || '').trim() !== '') hasUnexpectedText = true;
        continue;
      }
      if (leaf.nodeType !== 1) continue;
      let hasChildElement = false;
      const textParts = [];
      for (let k = 0; k < leaf.childNodes.length; k += 1) {
        const sub = leaf.childNodes[k];
        if (sub.nodeType === 1) hasChildElement = true;
        else if (sub.nodeType === 3 || sub.nodeType === 4) textParts.push(sub.nodeValue || '');
      }
      const text = textParts.join('');
      leaves.push({
        localName: leaf.localName || leaf.nodeName,
        ns: leaf.namespaceURI || '',
        hasChildElement,
        isEmpty: text === '',
        text
      });
    }
    rootChildren.push({
      localName: node.localName || node.nodeName,
      ns: node.namespaceURI || '',
      hasUnexpectedText,
      isEmpty: leaves.length === 0,
      leaves
    });
  }
  return { ok: true, rootName, rootNs, rootHasUnexpectedText, rootChildren };
}

class XmlParseErr extends Error {
  constructor(code, msg) { super(msg); this.code = code; }
}

function parseXmlPureJs(cleanXml) {
  const src = cleanXml.replace(/^\uFEFF/, '');
  const len = src.length;
  let pos = 0;

  const fail = (msg) => { throw new XmlParseErr('XML_SYNTAX_ERROR', msg); };
  const skipWs = () => { while (pos < len && /\s/.test(src[pos])) pos += 1; };
  const readName = () => {
    const m = /^[A-Za-z_][\w:.-]*/.exec(src.slice(pos));
    if (!m) fail(`Expected XML name near offset ${pos}.`);
    pos += m[0].length;
    return m[0];
  };
  const skipComment = () => {
    const end = src.indexOf('-->', pos + 4);
    if (end === -1) fail('Unclosed XML comment.');
    pos = end + 3;
  };
  const skipPi = () => {
    const end = src.indexOf('?>', pos + 2);
    if (end === -1) fail('Unclosed XML processing instruction.');
    pos = end + 2;
  };
  const skipMisc = () => {
    while (pos < len) {
      skipWs();
      if (src.startsWith('<!--', pos)) skipComment();
      else if (src.startsWith('<?', pos)) skipPi();
      else break;
    }
  };

  const parseElement = (parentNs, depth) => {
    if (depth > 32) fail('XML nesting depth limit exceeded.');
    if (src[pos] !== '<') fail(`Expected "<" at offset ${pos}.`);
    pos += 1;
    const qName = readName();
    const parts = qName.split(':');
    if (parts.length > 2 || parts.some((p) => !p)) fail(`Invalid XML qualified name <${qName}>.`);

    const nsScope = { ...parentNs };
    const seenAttrs = new Set();
    let selfClosing = false;
    while (pos < len) {
      const wsStart = pos;
      skipWs();
      if (src.startsWith('/>', pos)) { selfClosing = true; pos += 2; break; }
      if (src[pos] === '>') { pos += 1; break; }
      if (pos === wsStart) fail(`Expected whitespace before attribute in <${qName}>.`);
      const aName = readName();
      if (seenAttrs.has(aName)) fail(`Duplicate attribute "${aName}" in <${qName}>.`);
      seenAttrs.add(aName);
      skipWs();
      if (src[pos] !== '=') fail(`Expected "=" after attribute "${aName}".`);
      pos += 1;
      skipWs();
      const q = src[pos];
      if (q !== '"' && q !== "'") fail(`Expected quoted attribute value for "${aName}".`);
      pos += 1;
      const closeQ = src.indexOf(q, pos);
      if (closeQ === -1) fail(`Unclosed quote for attribute "${aName}".`);
      const rawVal = src.slice(pos, closeQ);
      if (rawVal.includes('<')) fail(`Unescaped "<" in attribute "${aName}".`);
      const aVal = unescapeXmlText(rawVal);
      pos = closeQ + 1;
      if (aName === 'xmlns') nsScope[''] = aVal;
      else if (aName.startsWith('xmlns:')) {
        const pfx = aName.slice(6);
        if (!pfx || pfx.includes(':')) fail(`Invalid namespace prefix declaration "${aName}".`);
        nsScope[pfx] = aVal;
      }
    }

    let localName = qName;
    let ns = '';
    if (parts.length === 2) {
      const [pfx, loc] = parts;
      if (!(pfx in nsScope)) fail(`Undeclared XML namespace prefix "${pfx}" on <${qName}>.`);
      ns = nsScope[pfx];
      localName = loc;
    } else {
      ns = nsScope[''] || '';
    }

    if (selfClosing) return { qName, localName, ns, selfClosing: true, children: [], text: '' };

    const children = [];
    const textParts = [];
    while (pos < len) {
      if (src.startsWith('</', pos)) {
        pos += 2;
        const closeName = readName();
        skipWs();
        if (src[pos] !== '>') fail(`Unclosed closing tag </${closeName}.`);
        pos += 1;
        if (closeName !== qName) fail(`Mismatched closing tag </${closeName}>, expected </${qName}>.`);
        return { qName, localName, ns, selfClosing: false, children, text: textParts.join('') };
      }
      if (src.startsWith('<!--', pos)) { skipComment(); continue; }
      if (src.startsWith('<![CDATA[', pos)) {
        const end = src.indexOf(']]>', pos + 9);
        if (end === -1) fail('Unclosed CDATA section.');
        textParts.push(src.slice(pos + 9, end));
        pos = end + 3;
        continue;
      }
      if (src.startsWith('<?', pos)) { skipPi(); continue; }
      if (src.startsWith('<!', pos)) fail('Unsupported XML markup declaration.');
      if (src[pos] === '<') { children.push(parseElement(nsScope, depth + 1)); continue; }
      const nextLt = src.indexOf('<', pos);
      const chunk = nextLt === -1 ? src.slice(pos) : src.slice(pos, nextLt);
      if (chunk.includes(']]>')) fail('Illegal "]]>" sequence in XML text.');
      textParts.push(unescapeXmlText(chunk));
      pos = nextLt === -1 ? len : nextLt;
    }
    fail(`Unclosed XML element <${qName}> reaching EOF.`);
  };

  try {
    skipMisc();
    if (pos >= len) return { ok: false, errorCode: 'XML_EMPTY', message: 'XML document has no root element.' };
    const root = parseElement({ xml: XML_NS_BUILTIN }, 0);
    skipMisc();
    if (pos < len) fail('Malformed trailing XML content after root element.');
    const rootChildren = root.children.map((node) => ({
      localName: node.localName,
      ns: node.ns,
      hasUnexpectedText: node.text.trim() !== '',
      isEmpty: node.selfClosing || node.children.length === 0,
      leaves: node.children.map((leaf) => ({
        localName: leaf.localName,
        ns: leaf.ns,
        hasChildElement: leaf.children.length > 0,
        isEmpty: leaf.selfClosing || leaf.text === '',
        text: leaf.text
      }))
    }));
    return {
      ok: true,
      rootName: root.localName,
      rootNs: root.ns,
      rootHasUnexpectedText: root.text.trim() !== '',
      rootChildren
    };
  } catch (err) {
    return { ok: false, errorCode: err?.code || 'XML_SYNTAX_ERROR', message: err?.message || String(err) };
  }
}

export function importPoolFromXml(xmlText, opts = {}) {
  const raw = String(xmlText ?? '').replace(/^\uFEFF/, '');
  if (!raw.trim()) return { ok: false, errorCode: 'EMPTY_FILE', message: 'XML file is empty.' };
  if (/<!(?:DOCTYPE|ENTITY)\b/i.test(raw)) {
    return { ok: false, errorCode: 'XML_XXE_FORBIDDEN', message: 'Security block: <!DOCTYPE> and <!ENTITY> declarations are prohibited (XXE guard).' };
  }
  if (/<\?xml-stylesheet\b/i.test(raw)) {
    return { ok: false, errorCode: 'XML_STYLESHEET_FORBIDDEN', message: 'EDGAR rejects EX-102 XML containing <?xml-stylesheet?> processing instructions.' };
  }

  const useDom = !opts.forcePureJs && typeof globalThis.DOMParser === 'function';
  const parsed = useDom ? parseXmlViaDomParser(raw) : parseXmlPureJs(raw);
  if (!parsed.ok) return parsed;

  if (EXCLUDED_NAMESPACES[parsed.rootNs]) {
    return {
      ok: false, errorCode: 'EXCLUDED_SCHEMA_OUT_OF_MVP', namespace: parsed.rootNs,
      message: `Out-of-MVP schema rejected: ${EXCLUDED_NAMESPACES[parsed.rootNs]}. Supported: AutoLoan, AutoLease, DebtSecurities.`
    };
  }
  if (!parsed.rootNs && parsed.rootName === 'assetdata') {
    return {
      ok: false, errorCode: 'EXCLUDED_SCHEMA_OUT_OF_MVP', namespace: '',
      message: 'Out-of-MVP schema rejected: EX-103 Additional Explanatory Attachment (<assetdata> without EX-102 namespace) is excluded from this 3-schema MVP.'
    };
  }
  const schemaId = NAMESPACE_TO_SCHEMA[parsed.rootNs];
  if (!schemaId) {
    return {
      ok: false, errorCode: 'UNSUPPORTED_XML_NAMESPACE', namespace: parsed.rootNs,
      message: `Unsupported or missing SEC ABS-EE namespace "${parsed.rootNs || '(none)'}". Expected AutoLoan, AutoLease, or DebtSecurities assetdata namespace.`
    };
  }
  if (parsed.rootName !== 'assetData') {
    return { ok: false, errorCode: 'INVALID_ROOT_ELEMENT', message: `Root element must be <assetData>, got <${parsed.rootName}>.` };
  }
  if (parsed.rootHasUnexpectedText) {
    return { ok: false, errorCode: 'XML_SYNTAX_ERROR', message: 'Unexpected text content directly inside <assetData>.' };
  }
  if (parsed.rootChildren.length === 0) {
    return { ok: false, errorCode: 'NO_ASSETS', message: 'XML contains zero <assets> records.' };
  }

  const schema = getSchema(schemaId);
  const fieldMap = new Map(schema.fields.map((f) => [f.name, f]));
  const fieldIndexMap = new Map(schema.fields.map((f, idx) => [f.name, idx]));
  const rows = [];

  for (let rIdx = 0; rIdx < parsed.rootChildren.length; rIdx += 1) {
    const assetNode = parsed.rootChildren[rIdx];
    if (assetNode.localName !== 'assets') {
      return {
        ok: false, errorCode: 'UNEXPECTED_CHILD_ELEMENT', row: rIdx + 1, element: assetNode.localName,
        message: `Unexpected child <${assetNode.localName}> under <assetData>; expected lowercase <assets>.`
      };
    }
    if (assetNode.ns !== parsed.rootNs) {
      return {
        ok: false, errorCode: 'XML_NAMESPACE_MISMATCH', row: rIdx + 1, element: 'assets',
        message: `Asset row ${rIdx + 1}: <assets> namespace "${assetNode.ns || '(none)'}" must match root namespace "${parsed.rootNs}".`
      };
    }
    if (assetNode.hasUnexpectedText) {
      return { ok: false, errorCode: 'XML_SYNTAX_ERROR', row: rIdx + 1, message: `Asset row ${rIdx + 1}: unexpected character data directly inside <assets>.` };
    }
    if (assetNode.isEmpty || assetNode.leaves.length === 0) {
      return { ok: false, errorCode: 'XML_EMPTY_ELEMENT', row: rIdx + 1, element: 'assets', message: `Asset row ${rIdx + 1}: empty <assets> element is prohibited.` };
    }

    const rec = {};
    for (const f of schema.fields) rec[f.name] = '';
    let lastFieldIdx = -1;

    for (const leaf of assetNode.leaves) {
      if (leaf.ns !== parsed.rootNs) {
        return {
          ok: false, errorCode: 'XML_NAMESPACE_MISMATCH', row: rIdx + 1, element: leaf.localName,
          message: `Asset row ${rIdx + 1}: element <${leaf.localName}> namespace "${leaf.ns || '(none)'}" must match root namespace "${parsed.rootNs}".`
        };
      }
      if (leaf.hasChildElement) {
        return {
          ok: false, errorCode: 'XML_NESTED_LEAF_ELEMENT', row: rIdx + 1, element: leaf.localName,
          message: `Asset row ${rIdx + 1}: leaf element <${leaf.localName}> must not contain nested child elements.`
        };
      }
      if (leaf.isEmpty || leaf.text === '') {
        return {
          ok: false, errorCode: 'XML_EMPTY_ELEMENT', row: rIdx + 1, element: leaf.localName,
          message: `Asset row ${rIdx + 1}: empty element <${leaf.localName}/> is prohibited by XSD (omit blank elements).`
        };
      }
      const f = fieldMap.get(leaf.localName);
      if (!f) {
        return {
          ok: false, errorCode: 'UNKNOWN_XML_ELEMENT', row: rIdx + 1, element: leaf.localName,
          message: `Asset row ${rIdx + 1}: unknown element <${leaf.localName}> for ${schema.id} XSD.`
        };
      }
      const curIdx = fieldIndexMap.get(leaf.localName);
      if (curIdx < lastFieldIdx) {
        return {
          ok: false, errorCode: 'XML_ELEMENT_OUT_OF_ORDER', row: rIdx + 1, element: leaf.localName,
          message: `Asset row ${rIdx + 1}: element <${leaf.localName}> violates XSD <xs:sequence> order (cannot follow <${schema.fields[lastFieldIdx].name}>).`
        };
      }
      if (curIdx === lastFieldIdx && !f.repeatable) {
        return {
          ok: false, errorCode: 'DUPLICATE_NON_REPEATABLE_ELEMENT', row: rIdx + 1, element: leaf.localName,
          message: `Asset row ${rIdx + 1}: non-repeatable element <${leaf.localName}> appeared multiple times.`
        };
      }
      lastFieldIdx = curIdx;
      if (f.repeatable) {
        rec[leaf.localName] = rec[leaf.localName] ? `${rec[leaf.localName]};${leaf.text}` : leaf.text;
      } else {
        rec[leaf.localName] = leaf.text;
      }
    }
    rows.push(rec);
  }
  return { ok: true, schemaId, namespace: parsed.rootNs, rowCount: rows.length, rows };
}
