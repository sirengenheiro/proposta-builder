/* Conversão conteúdo PT/EN ↔ texto estruturado (estilo markdown) */

const TEXT_EDIT_MODE_KEY = 'kaia-text-edit-mode';

function loadTextEditModes() {
  try {
    const raw = localStorage.getItem(TEXT_EDIT_MODE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return { pt: 'fields', en: 'fields' };
}

function saveTextEditModes(modes) {
  localStorage.setItem(TEXT_EDIT_MODE_KEY, JSON.stringify(modes));
}

function parseBlockValue(lines, key) {
  const prefix = `${key}:`;
  const idx = lines.findIndex((l) => l.toUpperCase().startsWith(prefix.toUpperCase()));
  if (idx < 0) return { value: '', rest: lines };
  const first = lines[idx].slice(prefix.length).trim();
  const before = lines.slice(0, idx);
  const after = lines.slice(idx + 1);
  if (first) return { value: first, rest: [...before, ...after] };
  return { value: after.join('\n').trim(), rest: before };
}

function parseSectionBody(text) {
  return text.split('\n').map((l) => l.trimEnd());
}

function parsePecasLine(value) {
  if (!value) return ['Pérgula', 'Passagem da Noiva', 'Welcome Area', 'Seating Plan'];
  return value
    .split('|')
    .map((p) => p.trim())
    .filter(Boolean)
    .slice(0, 4);
}

function parseLangMarkdown(source) {
  const blocks = source.split(/^===\s*(.+?)\s*===$/gm).filter(Boolean);
  const sections = {};
  for (let i = 0; i < blocks.length; i += 2) {
    const name = blocks[i].trim().toUpperCase();
    const body = (blocks[i + 1] || '').trim();
    sections[name] = body;
  }

  const emptyConceito = () => ({
    tag: '',
    nome: '',
    para: '',
    descricao: '',
    coerencia: '',
    pecas: ['', '', '', ''],
  });

  const result = {
    selecaoTitulo: '',
    selecaoSubtitulo: '',
    selecaoConfirmacao: '',
    intro: { label: '', titulo: '', textos: '' },
    conceitos: [emptyConceito(), emptyConceito(), emptyConceito()],
    flowerBar: { tag: '', titulo: '', subtitulo: '', texto: '', items: '', fecho: '' },
    agradecimentos: '',
  };

  const sel = sections.SELEÇÃO || sections.SELECAO || '';
  if (sel) {
    let lines = parseSectionBody(sel);
    let r = parseBlockValue(lines, 'TITULO');
    result.selecaoTitulo = r.value;
    lines = r.rest;
    r = parseBlockValue(lines, 'SUBTITULO');
    result.selecaoSubtitulo = r.value;
    lines = r.rest;
    r = parseBlockValue(lines, 'CONFIRMACAO');
    result.selecaoConfirmacao = r.value;
  }

  const intro = sections.INTRO || '';
  if (intro) {
    let lines = parseSectionBody(intro);
    let r = parseBlockValue(lines, 'LABEL');
    result.intro.label = r.value;
    lines = r.rest;
    r = parseBlockValue(lines, 'TITULO');
    result.intro.titulo = r.value;
    lines = r.rest;
    r = parseBlockValue(lines, 'TEXTOS');
    result.intro.textos = r.value || lines.join('\n').trim();
  }

  for (let n = 1; n <= 3; n++) {
    const key = `CONCEITO ${n}`;
    const block = sections[key] || sections[`CONCEPT ${n}`] || '';
    if (!block) continue;
    let lines = parseSectionBody(block);
    const c = emptyConceito();
    let r = parseBlockValue(lines, 'TAG');
    c.tag = r.value;
    lines = r.rest;
    r = parseBlockValue(lines, 'NOME');
    c.nome = r.value;
    lines = r.rest;
    r = parseBlockValue(lines, 'PARA');
    c.para = r.value;
    lines = r.rest;
    r = parseBlockValue(lines, 'PEÇAS');
    if (!lines.some((l) => l.toUpperCase().startsWith('PEÇAS:'))) {
      r = parseBlockValue(lines, 'PECAS');
    }
    c.pecas = parsePecasLine(r.value);
    lines = r.rest;
    r = parseBlockValue(lines, 'COERENCIA');
    c.coerencia = r.value;
    lines = r.rest;
    r = parseBlockValue(lines, 'DESCRICAO');
    if (!lines.some((l) => l.toUpperCase().startsWith('DESCRICAO:'))) {
      r = parseBlockValue(lines, 'DESCRIÇÃO');
    }
    c.descricao = r.value || lines.join('\n').trim();
    result.conceitos[n - 1] = c;
  }

  const fb = sections['FLOWER BAR'] || '';
  if (fb) {
    let lines = parseSectionBody(fb);
    let r = parseBlockValue(lines, 'TAG');
    result.flowerBar.tag = r.value;
    lines = r.rest;
    r = parseBlockValue(lines, 'TITULO');
    result.flowerBar.titulo = r.value;
    lines = r.rest;
    r = parseBlockValue(lines, 'SUBTITULO');
    result.flowerBar.subtitulo = r.value;
    lines = r.rest;
    r = parseBlockValue(lines, 'FECHO');
    result.flowerBar.fecho = r.value;
    lines = r.rest;
    r = parseBlockValue(lines, 'TEXTO');
    result.flowerBar.texto = r.value;
    lines = r.rest;
    r = parseBlockValue(lines, 'ITENS');
    if (!lines.some((l) => l.toUpperCase().startsWith('ITENS:'))) {
      r = parseBlockValue(lines, 'ITEMS');
    }
    result.flowerBar.items = r.value || lines.join('\n').trim();
  }

  const agrad = sections.AGRADECIMENTOS || sections.THANKS || '';
  if (agrad) result.agradecimentos = agrad.trim();

  return result;
}

function langContentToMarkdown(langData) {
  const c = langData || {};
  const conceitos = c.conceitos || [];
  const fb = c.flowerBar || {};

  let md = `=== SELEÇÃO ===
TITULO: ${c.selecaoTitulo || ''}
SUBTITULO:
${c.selecaoSubtitulo || ''}

CONFIRMACAO: ${c.selecaoConfirmacao || ''}

=== INTRO ===
LABEL: ${c.intro?.label || ''}
TITULO: ${c.intro?.titulo || ''}

TEXTOS:
${c.intro?.textos || ''}
`;

  for (let i = 0; i < 3; i++) {
    const co = conceitos[i] || {};
    const pecas = (co.pecas || []).join(' | ');
    md += `
=== CONCEITO ${i + 1} ===
TAG: ${co.tag || ''}
NOME: ${co.nome || ''}
PARA: ${co.para || ''}
PEÇAS: ${pecas}

COERENCIA: ${co.coerencia || ''}

DESCRIÇÃO:
${co.descricao || ''}
`;
  }

  const items =
    typeof fb.items === 'string' ? fb.items : (fb.items || []).join('\n');

  md += `
=== FLOWER BAR ===
TAG: ${fb.tag || ''}
TITULO: ${fb.titulo || ''}
SUBTITULO: ${fb.subtitulo || ''}
FECHO: ${fb.fecho || ''}

TEXTO:
${fb.texto || ''}

ITENS:
${items}

=== AGRADECIMENTOS ===
${c.agradecimentos || ''}
`;

  return md.trim() + '\n';
}

function getMarkdownTemplate() {
  return langContentToMarkdown(getDefaultPropostaData().conteudo.pt);
}
