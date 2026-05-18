/* KAIA Proposta — template partilhado (builder + export) */

function splitParagraphs(text) {
  if (!text || !String(text).trim()) return [];
  return String(text)
    .split(/\n\s*\n|\r\n\s*\r\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function splitLines(text) {
  if (!text || !String(text).trim()) return [];
  return String(text)
    .split(/\n/)
    .map((l) => l.trim())
    .filter(Boolean);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Tamanhos do nome na capa (chave → CSS font-size) */
const CAPA_CLIENTE_TAMANHOS = {
  auto: '',
  md: 'clamp(52px, 9.5vw, 96px)',
  sm: 'clamp(44px, 8vw, 80px)',
  xs: 'clamp(36px, 6.5vw, 64px)',
  xxs: 'clamp(28px, 5.5vw, 52px)',
};

function getCapaClienteTituloAttrs(capa) {
  const key = capa?.clienteTamanho || 'auto';
  const fontSize = CAPA_CLIENTE_TAMANHOS[key] ?? '';
  if (!fontSize) return '';
  return ` style="font-size:${fontSize}" data-cliente-tamanho="${escapeHtml(key)}"`;
}

function inferCapaClienteTamanho(tituloEl) {
  if (!tituloEl) return 'auto';
  const dataKey = tituloEl.getAttribute('data-cliente-tamanho');
  if (dataKey && CAPA_CLIENTE_TAMANHOS[dataKey] !== undefined) return dataKey;
  const inline = tituloEl.getAttribute('style') || '';
  const m = inline.match(/font-size\s*:\s*([^;]+)/i);
  if (!m) return 'auto';
  const size = m[1].trim();
  for (const [key, css] of Object.entries(CAPA_CLIENTE_TAMANHOS)) {
    if (css && css === size) return key;
  }
  return 'auto';
}

/** Paletas de cor do layout (substituem variáveis :root) */
const PROPOSTA_TEMAS = {
  kaia: {
    label: 'KAIA — Sage & Dourado',
    preview: ['#C4A96A', '#8A9B80', '#FDFCFA'],
    vars: {
      '--branco': '#FDFCFA',
      '--branco-escuro': '#F2EFE8',
      '--creme': '#EDE8DE',
      '--sage': '#8A9B80',
      '--sage-escuro': '#4A5E42',
      '--dourado': '#C4A96A',
      '--dourado-suave': '#E8D9B0',
      '--texto': '#1E2019',
      '--texto-suave': '#7A7D70',
    },
  },
  blush: {
    label: 'Blush — Rosa suave',
    preview: ['#C9897A', '#B08E8E', '#FDF9F8'],
    vars: {
      '--branco': '#FDF9F8',
      '--branco-escuro': '#F5EDEA',
      '--creme': '#EDD8D2',
      '--sage': '#B08E8E',
      '--sage-escuro': '#7A5555',
      '--dourado': '#C9897A',
      '--dourado-suave': '#E8C4B8',
      '--texto': '#2A1F1D',
      '--texto-suave': '#8A7570',
    },
  },
  oceano: {
    label: 'Oceano — Azul sereno',
    preview: ['#8BA4B4', '#7A9BAB', '#FAFCFD'],
    vars: {
      '--branco': '#FAFCFD',
      '--branco-escuro': '#EEF3F6',
      '--creme': '#D9E4EC',
      '--sage': '#7A9BAB',
      '--sage-escuro': '#3D5A68',
      '--dourado': '#8BA4B4',
      '--dourado-suave': '#C5D6DE',
      '--texto': '#1A2328',
      '--texto-suave': '#6E7E85',
    },
  },
  oliva: {
    label: 'Oliva — Verde natural',
    preview: ['#A8A070', '#6B7F56', '#FBFCF8'],
    vars: {
      '--branco': '#FBFCF8',
      '--branco-escuro': '#EFF2E8',
      '--creme': '#E2E8D4',
      '--sage': '#6B7F56',
      '--sage-escuro': '#3D4A32',
      '--dourado': '#A8A070',
      '--dourado-suave': '#D4CCAA',
      '--texto': '#1C1F18',
      '--texto-suave': '#6B7062',
    },
  },
  lavanda: {
    label: 'Lavanda — Roxo suave',
    preview: ['#B39AC4', '#9B8FAF', '#FCFAFD'],
    vars: {
      '--branco': '#FCFAFD',
      '--branco-escuro': '#F0ECF4',
      '--creme': '#E4DCEC',
      '--sage': '#9B8FAF',
      '--sage-escuro': '#5E4F72',
      '--dourado': '#B39AC4',
      '--dourado-suave': '#D8C8E4',
      '--texto': '#221C28',
      '--texto-suave': '#7A6E85',
    },
  },
  noir: {
    label: 'Noir — Escuro elegante',
    preview: ['#C4A96A', '#9A9A8E', '#1A1A18'],
    vars: {
      '--branco': '#1A1A18',
      '--branco-escuro': '#242422',
      '--creme': '#2E2E2A',
      '--sage': '#9A9A8E',
      '--sage-escuro': '#C8C8BE',
      '--dourado': '#C4A96A',
      '--dourado-suave': '#8A7348',
      '--texto': '#F5F3EE',
      '--texto-suave': '#A8A69E',
    },
  },
  personalizado: {
    label: 'Personalizado',
    custom: true,
    preview: ['#C4A96A', '#8A9B80', '#FDFCFA'],
  },
};

const TEMA_VAR_FIELDS = [
  { key: '--branco', label: 'Fundo principal' },
  { key: '--branco-escuro', label: 'Fundo das secções' },
  { key: '--creme', label: 'Creme / divisórias' },
  { key: '--dourado', label: 'Destaque (botões, linhas)' },
  { key: '--dourado-suave', label: 'Destaque suave' },
  { key: '--sage', label: 'Subtítulos / acento 2' },
  { key: '--sage-escuro', label: 'Acento 2 escuro' },
  { key: '--texto', label: 'Texto principal' },
  { key: '--texto-suave', label: 'Texto secundário' },
];

function getDefaultTemaCustomVars() {
  return { ...PROPOSTA_TEMAS.kaia.vars };
}

function normalizeHexColor(value) {
  if (!value) return '';
  const v = String(value).trim();
  if (/^#[0-9A-Fa-f]{6}$/.test(v)) return v.toUpperCase();
  if (/^#[0-9A-Fa-f]{3}$/.test(v)) {
    const r = v[1];
    const g = v[2];
    const b = v[3];
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return v;
}

const PROPOSTA_TIPOGRAFIAS = {
  kaia: {
    label: 'Cormorant Garamond',
    fontsUrl:
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap',
    vars: {
      '--serif': "'Cormorant Garamond', Georgia, serif",
      '--sans': "'Jost', sans-serif",
    },
  },
  baskervville: {
    label: 'Baskervville',
    fontsUrl:
      'https://fonts.googleapis.com/css2?family=Baskervville:ital,wght@0,400;0,500;0,600;1,400&family=Jost:wght@200;300;400;500&display=swap',
    vars: {
      '--serif': "'Baskervville', Georgia, serif",
      '--sans': "'Jost', sans-serif",
    },
  },
};

function resolvePropostaTipografiaVars(data) {
  const id = data?.tipografia || 'kaia';
  return { ...(PROPOSTA_TIPOGRAFIAS[id] || PROPOSTA_TIPOGRAFIAS.kaia).vars };
}

function getPropostaFontsUrl(data) {
  const id = data?.tipografia || 'kaia';
  const base = (PROPOSTA_TIPOGRAFIAS[id] || PROPOSTA_TIPOGRAFIAS.kaia).fontsUrl;
  if (base.includes('Raleway')) return base;
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}family=Raleway:ital,wght@0,300;0,400;0,500;1,300`;
}

function resolvePropostaTemaVars(data) {
  const id = data?.tema || 'kaia';
  if (id === 'personalizado') {
    return { ...getDefaultTemaCustomVars(), ...(data?.temaCustom?.vars || {}) };
  }
  return { ...(PROPOSTA_TEMAS[id] || PROPOSTA_TEMAS.kaia).vars };
}

function resolvePropostaRootVars(data) {
  return { ...resolvePropostaTemaVars(data), ...resolvePropostaTipografiaVars(data) };
}

function getTemaPreviewColors(vars) {
  const v = vars || getDefaultTemaCustomVars();
  return [v['--dourado'], v['--sage'], v['--branco']];
}

function parseRootVarsFromCss(cssText) {
  const m = cssText.match(/:root\s*\{([^}]*)\}/);
  if (!m) return null;
  const vars = {};
  m[1].split(';').forEach((part) => {
    const idx = part.indexOf(':');
    if (idx < 0) return;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key.startsWith('--')) vars[key] = val;
  });
  return vars;
}

function matchPresetTemaFromVars(vars) {
  if (!vars) return null;
  for (const [id, tema] of Object.entries(PROPOSTA_TEMAS)) {
    if (tema.custom) continue;
    const preset = tema.vars;
    const matches = Object.keys(preset).every((k) => normalizeHexColor(preset[k]) === normalizeHexColor(vars[k]));
    if (matches) return id;
  }
  return null;
}

function applyPropostaTema(cssText, data) {
  const vars = resolvePropostaRootVars(data);
  const varsBlock = Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join('\n');
  const newRoot = `:root {\n${varsBlock}\n}`;
  if (/:root\s*\{/.test(cssText)) {
    return cssText.replace(/:root\s*\{[^}]*\}/, newRoot);
  }
  return `${newRoot}\n${cssText}`;
}

function normalizeInstagramUrl(handleOrUrl) {
  const raw = (handleOrUrl || '').trim();
  if (!raw) return 'https://www.instagram.com/kaiaeventsdesign/';
  if (/^https?:\/\//i.test(raw)) return raw;
  const handle = raw.replace(/^@/, '').replace(/\/$/, '');
  return `https://www.instagram.com/${handle}/`;
}

function getInstagramDisplay(handleOrUrl) {
  const raw = (handleOrUrl || '').trim();
  if (!raw) return '@kaiaeventsdesign';
  if (raw.includes('instagram.com')) {
    const m = raw.match(/instagram\.com\/([^/?#]+)/i);
    return m ? `@${m[1]}` : '@kaiaeventsdesign';
  }
  return raw.startsWith('@') ? raw : `@${raw.replace(/^@/, '')}`;
}

function buildKaiaBrandMastheadHtml(marca) {
  const m = marca || {};
  if (m.headerShow === false) return '';
  const line1 = m.headerLine1 || 'Luxury Floral Styling';
  const line2 = m.headerLine2 || 'Weddings & Flower Bar Experiences';
  return `<header class="kaia-brand-masthead" role="banner">
  <div class="kaia-brand-masthead-inner">
    <p class="kaia-brand-masthead-name">KAIA</p>
    <p class="kaia-brand-masthead-line1">${escapeHtml(line1)}</p>
    <p class="kaia-brand-masthead-line2">${escapeHtml(line2)}</p>
  </div>
</header>`;
}

function buildKaiaFooterHtml(marca) {
  const m = marca || {};
  const tagline = m.footerTagline || 'KAIA · Reserved';
  const instaRaw = m.instagram || 'kaiaeventsdesign';
  const instaUrl = normalizeInstagramUrl(instaRaw);
  const instaLabel = getInstagramDisplay(instaRaw);
  return `<footer class="kaia-footer-premium" aria-label="KAIA Events Design">
  <div class="kaia-footer-inner">
    <span class="kaia-footer-tagline">${escapeHtml(tagline)}</span>
    <span class="kaia-footer-divider" aria-hidden="true"></span>
    <a class="kaia-footer-insta" href="${escapeHtml(instaUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(instaLabel)}</a>
  </div>
</footer>`;
}

function getDefaultPropostaData() {
  return {
    tema: 'kaia',
    tipografia: 'kaia',
    temaCustom: { vars: getDefaultTemaCustomVars() },
    marca: {
      instagram: 'kaiaeventsdesign',
      footerTagline: 'KAIA · Reserved',
      headerShow: true,
      headerLine1: 'Luxury Floral Styling',
      headerLine2: 'Weddings & Flower Bar Experiences',
    },
    capa: {
      cliente: 'Sandra',
      clienteTamanho: 'auto',
      subtitulo: 'Elegância Natural em Branco & Verde',
      data: '19 de Março · 2027 · Quinta do Coração, Vila Franca de Xira',
      langPrompt: 'Escolhe a tua língua · Choose your language',
    },
    imagens: {
      conceitos: [[], [], []],
      flowerBar: [],
    },
    conteudo: {
      pt: {
        selecaoTitulo: 'Sugestão de Flores',
        selecaoSubtitulo:
          'Escolhe a opção que mais te inspira. Podes alterar a seleção a qualquer momento.',
        selecaoConfirmacao:
          'Obrigada — escolheste «{nome}». Partilha connosco quando estiveres pronta.',
        intro: {
          label: 'Abertura',
          titulo: 'O início de tudo',
          textos:
            'Há lugares que guardam uma qualidade de luz diferente. A Quinta do Coração, em Março, tem essa luz.\n\nO que se segue é um percurso. Três mundos diferentes, três formas de sentir o mesmo dia. Cada conceito tem a sua quietude, o seu ritmo, a sua forma de habitar o espaço.\n\nPercorra cada um com calma. Deixe que algo fique.',
        },
        conceitos: [
          {
            tag: 'Conceito A',
            nome: 'Still Morning',
            para: 'Para uma noiva que quer que o dia se sinta sereno e intemporal.',
            descricao:
              'Branco puro. Verde suave. Silêncio entre as flores. A pérgula respira, os arranjos crescem ao nível do chão, e as estruturas douradas pontuam o espaço com discrição.',
            coerencia: 'Da entrada ao altar, o mesmo silêncio elegante.',
            pecas: ['Pérgula', 'Passagem da Noiva', 'Welcome Area', 'Seating Plan'],
          },
          {
            tag: 'Conceito B',
            nome: 'Wild Softness',
            para: 'Para uma noiva que quer romantismo sem artifício.',
            descricao:
              'Movimento orgânico, assimétrico, delicado. Rosas brancas, lisianthus e ramos de oliveira que crescem para fora, sem pressa.',
            coerencia: 'Uma única linguagem orgânica, do bouquet ao seating plan.',
            pecas: ['Pérgula', 'Passagem da Noiva', 'Welcome Area', 'Seating Plan'],
          },
          {
            tag: 'Conceito C',
            nome: 'Golden Ceremony',
            para: 'Para uma noiva que quer elegância com alma.',
            descricao:
              'Estruturas douradas discretas, vidro transparente, linho. As flores brancas emergem de entre a folhagem verde como pontos de luz.',
            coerencia: 'O dourado conecta cada elemento, do espelho de boas-vindas ao último arranjo.',
            pecas: ['Pérgula', 'Passagem da Noiva', 'Welcome Area', 'Seating Plan'],
          },
        ],
        flowerBar: {
          tag: 'Serviço Adicional',
          titulo: 'Flower Bar',
          subtitulo: 'Uma experiência. Não uma lembrança.',
          texto:
            'Mais do que decoração, o Flower Bar é um momento. Um espaço sensorial onde cada convidado escolhe, compõe e leva consigo uma pequena criação floral — viva, pessoal e inesquecível.',
          items:
            'Mini bouquets personalizados\nFlores avulsas selecionadas\nCones florais\nFitas em seda\nTags personalizadas\nEstação decorativa integrada',
          fecho: 'Um elemento emocional que transforma convidados em participantes.',
        },
        agradecimentos:
          'Sandra,\n\nObrigada por me deixares fazer parte deste dia.\n\nCada conceito que viste nasce de ti. Não há uma escolha certa — há apenas aquela que te faz parar, ainda que por um instante.\n\nQuando estiveres pronta, partilha comigo o que ficou.',
      },
      en: {
        selecaoTitulo: 'Floral Suggestions',
        selecaoSubtitulo:
          'Choose the option that inspires you most. You can change your selection at any time.',
        selecaoConfirmacao:
          'Thank you — you chose «{nome}». Share with us when you are ready.',
        intro: {
          label: 'Opening',
          titulo: 'The beginning of everything',
          textos:
            'Some places hold a different quality of light. Quinta do Coração, in March, has that light.\n\nWhat follows is a journey. Three different worlds, three ways of feeling the same day.\n\nMove through each one slowly. Let something stay with you.',
        },
        conceitos: [
          {
            tag: 'Concept A',
            nome: 'Still Morning',
            para: 'For a bride who wants the day to feel serene and timeless.',
            descricao:
              'Pure white. Soft green. Silence between the flowers. The pergola breathes, arrangements grow at ground level.',
            coerencia: 'From the entrance to the altar, the same elegant stillness.',
            pecas: ['Pergola', 'Bridal Aisle', 'Welcome Area', 'Seating Plan'],
          },
          {
            tag: 'Concept B',
            nome: 'Wild Softness',
            para: 'For a bride who wants romance without artifice.',
            descricao:
              'Organic, asymmetric, delicate movement. White roses, lisianthus and olive branches growing outward, unhurried.',
            coerencia: 'One organic language, from the bouquet to the seating plan.',
            pecas: ['Pergola', 'Bridal Aisle', 'Welcome Area', 'Seating Plan'],
          },
          {
            tag: 'Concept C',
            nome: 'Golden Ceremony',
            para: 'For a bride who wants elegance with soul.',
            descricao:
              'Discreet golden structures, transparent glass, linen. White flowers emerge from green foliage like points of light.',
            coerencia: 'Gold connects every element, from the welcome mirror to the last arrangement.',
            pecas: ['Pergola', 'Bridal Aisle', 'Welcome Area', 'Seating Plan'],
          },
        ],
        flowerBar: {
          tag: 'Additional Service',
          titulo: 'Flower Bar',
          subtitulo: 'An experience. Not a favour.',
          texto:
            'More than decoration, the Flower Bar is a moment. A sensory space where each guest chooses and takes home a small floral creation.',
          items:
            'Personalised mini bouquets\nSelected single stems\nPetal cones\nSilk ribbons\nPersonalised tags\nDecorative station integrated into the event space',
          fecho: 'An emotional element that turns guests into participants.',
        },
        agradecimentos:
          'Sandra,\n\nThank you for letting me be part of this day.\n\nEvery concept was born from you. There is no right choice — only the one that makes you pause.\n\nWhen you are ready, share with me what stayed.',
      },
    },
  };
}

function normalizeLangContent(langData) {
  const introParas = splitParagraphs(langData.intro?.textos || '');
  const fbItems =
    typeof langData.flowerBar?.items === 'string'
      ? splitLines(langData.flowerBar.items)
      : langData.flowerBar?.items || [];
  const agradParas = splitParagraphs(langData.agradecimentos || '');

  return {
    selecaoTitulo: langData.selecaoTitulo || 'Sugestão de Flores',
    selecaoSubtitulo: langData.selecaoSubtitulo || '',
    selecaoConfirmacao: langData.selecaoConfirmacao || 'Obrigada pela tua escolha.',
    intro: {
      label: langData.intro?.label || '',
      titulo: langData.intro?.titulo || '',
      textos: introParas,
    },
    conceitos: (langData.conceitos || []).map((c) => ({
      tag: c.tag || '',
      nome: c.nome || '',
      para: c.para || '',
      descricao: c.descricao || '',
      coerencia: c.coerencia || '',
      pecas: c.pecas || ['Peça 1', 'Peça 2', 'Peça 3', 'Peça 4'],
    })),
    flowerBar: {
      tag: langData.flowerBar?.tag || '',
      titulo: langData.flowerBar?.titulo || '',
      subtitulo: langData.flowerBar?.subtitulo || '',
      texto: langData.flowerBar?.texto || '',
      items: fbItems,
      fecho: langData.flowerBar?.fecho || '',
    },
    agradecimentos: agradParas,
  };
}


function buildPropostaHtml(data, cssText) {
  const temaId = data.tema || 'kaia';
  const themedCss = applyPropostaTema(cssText, data);
  const metaPayload = {
    tema: temaId,
    tipografia: data.tipografia || 'kaia',
  };
  if (temaId === 'personalizado' && data.temaCustom) {
    metaPayload.temaCustom = data.temaCustom;
  }
  const metaJson = JSON.stringify(metaPayload).replace(/</g, '\\u003c');
  const capa = data.capa || {};
  const imagens = data.imagens || { conceitos: [[], [], []], flowerBar: [] };
  const conteudo = {
    pt: normalizeLangContent(data.conteudo?.pt || {}),
    en: normalizeLangContent(data.conteudo?.en || {}),
  };

  const title = `${capa.cliente || 'Proposta'} — KAIA Events Design`;
  const conteudoJson = JSON.stringify(conteudo).replace(/</g, '\\u003c');
  const imagensJson = JSON.stringify(imagens).replace(/</g, '\\u003c');
  const fbArr = imagens.flowerBar || [];
  const fbSlots = fbArr.length > 0 ? fbArr.length : 12;

  const runtimeJs = `const CONTEUDO = ${conteudoJson};
const IMAGENS = ${imagensJson};
const FB_SLOTS = ${fbSlots};
let lingua = null;
function escolherLingua(lang) {
  if (lingua === lang) return;
  lingua = lang;
  document.getElementById('capa').style.display = 'none';
  document.getElementById('historia').classList.add('visivel');
  renderHistoria(lang);
  window.scrollTo(0, 0);
}
function voltarCapa() {
  lingua = null;
  document.getElementById('historia').classList.remove('visivel');
  document.getElementById('capa').style.display = 'flex';
  document.getElementById('conteudo-historia').innerHTML = '';
  window.scrollTo(0, 0);
}
function placeholder(label) {
  return '<div class="placeholder-img"><svg class="ph-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" style="color:var(--dourado)"><path d="M12 2C8 2 4 6 4 10c0 6 8 12 8 12s8-6 8-12c0-4-4-8-8-8z"/><circle cx="12" cy="10" r="2"/></svg><span class="ph-label">' + label + '</span></div>';
}
function fbPlaceholder(i) {
  return '<div class="fb-placeholder"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.8" style="color:var(--dourado);opacity:0.3"><path d="M12 2C8 2 4 6 4 10c0 6 8 12 8 12s8-6 8-12c0-4-4-8-8-8z"/></svg><span>Imagem ' + (i + 1) + '</span></div>';
}
function getPecaImg(ci, pi, label) {
  var src = (IMAGENS.conceitos[ci] || [])[pi];
  if (src) return '<img src="' + src + '" alt="' + label + '" style="width:100%;aspect-ratio:3/4;object-fit:cover;object-position:center;">';
  return placeholder(label);
}
function getFbImg(i) {
  var src = (IMAGENS.flowerBar || [])[i];
  if (src) return '<img src="' + src + '" alt="Flower Bar" style="width:100%;aspect-ratio:4/5;object-fit:cover;object-position:center;display:block;">';
  return fbPlaceholder(i);
}
function renderHistoria(lang) {
  var d = CONTEUDO[lang];
  var intro = d.intro;
  var fb = d.flowerBar;
  var html = '<div class="intro-section"><span class="intro-label">' + intro.label + '</span><h2 class="intro-titulo">' + intro.titulo + '</h2>' +
    intro.textos.map(function(t){ return '<p class="intro-texto">' + t + '</p>'; }).join('') + '</div>' +
    '<div class="selecao-section"><h2 class="selecao-titulo">' + d.selecaoTitulo + '</h2><p class="selecao-subtitulo">' + d.selecaoSubtitulo + '</p></div>' +
    '<div class="conceitos-wrapper">';
  d.conceitos.forEach(function(c, idx) {
    html += '<div class="conceito" data-idx="' + idx + '"><div class="conceito-header"><span class="conceito-tag">' + c.tag + '</span><h2 class="conceito-nome">' + c.nome + '</h2>' +
      '<p class="conceito-para">' + c.para + '</p><p class="conceito-descricao">' + c.descricao + '</p><p class="conceito-coerencia">' + c.coerencia + '</p></div>' +
      '<div class="conceito-galeria">' + c.pecas.map(function(p, pi) {
        return '<div class="galeria-item"><p class="galeria-label">' + p + '</p>' + getPecaImg(idx, pi, p) + '</div>';
      }).join('') + '</div></div>';
  });
  html += '</div><div class="flower-bar-section" id="flower-bar"><span class="fb-tag">' + fb.tag + '</span><h2 class="fb-titulo">' + fb.titulo + '</h2>' +
    '<p class="fb-subtitulo">' + fb.subtitulo + '</p><p class="fb-texto">' + fb.texto + '</p>' +
    '<div class="fb-items">' + fb.items.map(function(item){ return '<span class="fb-item">' + item + '</span>'; }).join('') + '</div>' +
    '<div class="fb-galeria" style="grid-template-columns:repeat(4,minmax(0,1fr));max-width:960px;">';
  for (var i = 0; i < FB_SLOTS; i++) html += getFbImg(i);
  html += '</div><p class="fb-fecho">' + fb.fecho + '</p></div>' +
    '<div class="agradecimentos" id="agradecimentos"><div class="agradec-texto">' +
    d.agradecimentos.map(function(p){ return '<p>' + p + '</p>'; }).join('') +
    '</div><p class="agradec-assinatura">KAIA Events Design</p></div>';
  document.getElementById('conteudo-historia').innerHTML = html;
  setTimeout(function() {
    document.querySelectorAll('.conceito, .flower-bar-section, .agradecimentos').forEach(function(el, i) {
      setTimeout(function(){ el.classList.add('visivel'); }, i * 120);
    });
  }, 100);
}`;


  return `<!DOCTYPE html>
<html lang="pt">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(title)}</title>
<link href="${getPropostaFontsUrl(data)}" rel="stylesheet">
<style>
${themedCss}
</style>
<script type="application/json" id="proposta-meta">${metaJson}</script>
</head>
<body data-tema="${escapeHtml(temaId)}" data-tipografia="${escapeHtml(data.tipografia || 'kaia')}">

<section id="capa">
  <p class="kaia-brand">KAIA Events Design</p>
  <div class="capa-divider-h"></div>
  <h1 class="capa-titulo"${getCapaClienteTituloAttrs(capa)}>${escapeHtml(capa.cliente || '')}</h1>
  <p class="capa-subtitulo">${escapeHtml(capa.subtitulo || '')}</p>
  <p class="capa-data">${escapeHtml(capa.data || '')}</p>
  <p class="lang-prompt">${escapeHtml(capa.langPrompt || 'Escolhe a tua língua · Choose your language')}</p>
  <div class="lang-buttons">
    <button class="lang-btn" type="button" onclick="escolherLingua('pt')"><span>Português →</span></button>
    <button class="lang-btn" type="button" onclick="escolherLingua('en')"><span>English →</span></button>
  </div>
</section>

<section id="historia">
  <button class="btn-voltar" type="button" onclick="voltarCapa()">← Voltar · Back</button>
  <div id="conteudo-historia"></div>
</section>

<script>
${runtimeJs}
</script>
</body>
</html>`;
}

/* ─── Importar HTML existente ─── */

function htmlToPlainParagraphs(html) {
  if (!html) return '';
  const doc = new DOMParser().parseFromString('<div>' + html + '</div>', 'text/html');
  const ps = doc.querySelectorAll('p');
  if (ps.length) {
    return [...ps]
      .map((p) => p.textContent.trim())
      .filter(Boolean)
      .join('\n\n');
  }
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .trim();
}

function extractDataImageUrls(html) {
  const urls = [];
  const re = /src=["'](data:image\/[^"']+)["']/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    if (!urls.includes(m[1])) urls.push(m[1]);
  }
  return urls;
}

function extractScriptVars(html) {
  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map((x) => x[1]);
  const combined = scripts.join('\n');
  if (!combined.includes('CONTEUDO')) return null;
  try {
    const fn = new Function(
      `${combined}\nreturn {\n  CONTEUDO: typeof CONTEUDO !== "undefined" ? CONTEUDO : null,\n  IMAGENS: typeof IMAGENS !== "undefined" ? IMAGENS : null,\n  SM_IMGS: typeof SM_IMGS !== "undefined" ? SM_IMGS : null\n};`
    );
    return fn();
  } catch (err) {
    console.error('extractScriptVars:', err);
    return null;
  }
}

function importLangFromHtml(lang) {
  const defaults = getDefaultPropostaData().conteudo.pt;
  if (!lang) return { ...defaults };

  const intro = lang.intro || {};
  let textos = '';
  if (typeof intro.textos === 'string') textos = intro.textos;
  else if (Array.isArray(intro.textos)) textos = intro.textos.join('\n\n');
  else {
    textos = [intro.texto1, intro.texto2, intro.texto3].filter(Boolean).join('\n\n');
  }

  let agradecimentos = lang.agradecimentos;
  if (agradecimentos && typeof agradecimentos === 'object' && agradecimentos.texto) {
    agradecimentos = htmlToPlainParagraphs(agradecimentos.texto);
  } else if (Array.isArray(agradecimentos)) {
    agradecimentos = agradecimentos.join('\n\n');
  } else if (typeof agradecimentos !== 'string') {
    agradecimentos = '';
  }

  const fb = lang.flowerBar || {};
  const items = Array.isArray(fb.items) ? fb.items.join('\n') : fb.items || '';

  const conceitos = [];
  for (let i = 0; i < 3; i++) {
    const c = (lang.conceitos || [])[i] || {};
    conceitos.push({
      tag: c.tag || `Conceito ${String.fromCharCode(65 + i)}`,
      nome: c.nome || '',
      para: c.para || '',
      descricao: c.descricao || '',
      coerencia: c.coerencia || '',
      pecas: c.pecas?.length
        ? c.pecas.slice(0, 4)
        : ['Pérgula', 'Passagem da Noiva', 'Welcome Area', 'Seating Plan'],
    });
  }

  return {
    selecaoTitulo: lang.selecaoTitulo || defaults.selecaoTitulo,
    selecaoSubtitulo: lang.selecaoSubtitulo || defaults.selecaoSubtitulo,
    selecaoConfirmacao: lang.selecaoConfirmacao || defaults.selecaoConfirmacao,
    intro: {
      label: intro.label || '',
      titulo: intro.titulo || '',
      textos,
    },
    conceitos,
    flowerBar: {
      tag: fb.tag || '',
      titulo: fb.titulo || '',
      subtitulo: fb.subtitulo || '',
      texto: fb.texto || '',
      items,
      fecho: fb.fecho || '',
    },
    agradecimentos,
  };
}

function importImagesFromHtml(html, vars) {
  const imagens = { conceitos: [[], [], []], flowerBar: [] };

  if (vars?.IMAGENS) {
    for (let i = 0; i < 3; i++) {
      const row = [...(vars.IMAGENS.conceitos?.[i] || [])];
      while (row.length < 4) row.push('');
      imagens.conceitos[i] = row.slice(0, 4);
    }
    imagens.flowerBar = [...(vars.IMAGENS.flowerBar || [])];
    return imagens;
  }

  const sm = vars?.SM_IMGS || {};
  const smUrls = new Set(
    Object.values(sm).filter((v) => typeof v === 'string' && v.startsWith('data:'))
  );

  imagens.conceitos[0] = [
    sm.pergula || '',
    sm.bouquet || '',
    '',
    sm.seating || '',
  ];
  for (let i = 1; i < 3; i++) {
    imagens.conceitos[i] = ['', '', '', ''];
  }

  const allUrls = extractDataImageUrls(html);
  imagens.flowerBar = allUrls.filter((u) => !smUrls.has(u));

  return imagens;
}

function importPropostaFromHtml(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const vars = extractScriptVars(html);

  if (!vars?.CONTEUDO) {
    throw new Error(
      'Não encontrei CONTEUDO no HTML. Usa um ficheiro exportado pelo builder ou proposta.html da KAIA.'
    );
  }

  const tituloEl = doc.querySelector('.capa-titulo');
  let cliente = tituloEl?.textContent?.trim() || '';
  const title = doc.querySelector('title')?.textContent || '';
  if (!cliente && title) {
    cliente = title.split('—')[0].split('-')[0].trim();
  }

  const capa = {
    cliente,
    clienteTamanho: inferCapaClienteTamanho(tituloEl),
    subtitulo: doc.querySelector('.capa-subtitulo')?.textContent?.trim() || '',
    data: doc.querySelector('.capa-data')?.textContent?.trim() || '',
    langPrompt:
      doc.querySelector('.lang-prompt')?.textContent?.trim() ||
      'Escolhe a tua língua · Choose your language',
  };

  const imagens = importImagesFromHtml(html, vars);
  const conteudo = {
    pt: importLangFromHtml(vars.CONTEUDO.pt),
    en: importLangFromHtml(vars.CONTEUDO.en),
  };

  let tema = doc.body?.getAttribute('data-tema') || 'kaia';
  let tipografia = doc.body?.getAttribute('data-tipografia') || 'kaia';
  let temaCustom = null;
  let marcaFromMeta = null;
  const metaEl = doc.getElementById('proposta-meta');
  if (metaEl?.textContent) {
    try {
      const meta = JSON.parse(metaEl.textContent);
      if (meta.tema) tema = meta.tema;
      if (meta.tipografia) tipografia = meta.tipografia;
      if (meta.temaCustom) temaCustom = meta.temaCustom;
      if (meta.marca) marcaFromMeta = meta.marca;
    } catch {
      /* ignore */
    }
  }
  if (tema === 'personalizado' && !temaCustom?.vars) {
    const styleText = doc.querySelector('style')?.textContent || html;
    const parsed = parseRootVarsFromCss(styleText);
    if (parsed && Object.keys(parsed).length) {
      temaCustom = { vars: parsed };
    }
  }
  if (tema !== 'personalizado') {
    const preset = matchPresetTemaFromVars(
      parseRootVarsFromCss(doc.querySelector('style')?.textContent || html)
    );
    if (preset) tema = preset;
  }

  let marca = {
    instagram: 'kaiaeventsdesign',
    footerTagline: 'KAIA · Reserved',
  };
  const footerTagline = doc.querySelector('.kaia-footer-tagline')?.textContent?.trim();
  const footerInsta = doc.querySelector('.kaia-footer-insta');
  if (footerTagline) marca.footerTagline = footerTagline;
  if (footerInsta?.getAttribute('href')) {
    marca.instagram = footerInsta.getAttribute('href');
  }
  const h1 = doc.querySelector('.kaia-brand-masthead-line1')?.textContent?.trim();
  const h2 = doc.querySelector('.kaia-brand-masthead-line2')?.textContent?.trim();
  if (h1) marca.headerLine1 = h1;
  if (h2) marca.headerLine2 = h2;
  marca.headerShow = !!doc.querySelector('.kaia-brand-masthead');
  if (marcaFromMeta) marca = { ...marca, ...marcaFromMeta };

  const result = { tema, tipografia, marca, capa, imagens, conteudo };
  if (temaCustom) result.temaCustom = temaCustom;
  return result;
}
