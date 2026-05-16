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

function getDefaultPropostaData() {
  return {
    capa: {
      cliente: 'Sandra',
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
  const capa = data.capa || {};
  const imagens = data.imagens || { conceitos: [[], [], []], flowerBar: [] };
  const conteudo = {
    pt: normalizeLangContent(data.conteudo?.pt || {}),
    en: normalizeLangContent(data.conteudo?.en || {}),
  };

  const title = `${capa.cliente || 'Proposta'} — KAIA Events Design`;
  const conteudoJson = JSON.stringify(conteudo).replace(/</g, '\\u003c');
  const imagensJson = JSON.stringify(imagens).replace(/</g, '\\u003c');
  const fbSlots = Math.max(12, imagens.flowerBar?.length || 0);

  const runtimeJs = `const CONTEUDO = ${conteudoJson};
const IMAGENS = ${imagensJson};
const FB_SLOTS = ${fbSlots};
let lingua = null;
let conceitoSelecionado = null;
function escolherLingua(lang) {
  if (lingua === lang) return;
  lingua = lang;
  conceitoSelecionado = null;
  document.getElementById('capa').style.display = 'none';
  document.getElementById('historia').classList.add('visivel');
  renderHistoria(lang);
  window.scrollTo(0, 0);
}
function voltarCapa() {
  lingua = null;
  conceitoSelecionado = null;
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
function selecionarConceito(idx) {
  conceitoSelecionado = idx;
  document.querySelectorAll('.conceito').forEach(function(el, i) {
    el.classList.toggle('selecionado', i === idx);
  });
  var conf = document.getElementById('selecao-confirmacao');
  if (conf) {
    conf.classList.add('visivel');
    var nome = CONTEUDO[lingua].conceitos[idx].nome;
    conf.textContent = CONTEUDO[lingua].selecaoConfirmacao.replace('{nome}', nome);
  }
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
    html += '<div class="conceito" data-idx="' + idx + '"><div class="conceito-selecao-bar"><button type="button" class="btn-selecionar-conceito" onclick="selecionarConceito(' + idx + ')">Selecionar esta opção</button></div>' +
      '<div class="conceito-header"><span class="conceito-tag">' + c.tag + '</span><h2 class="conceito-nome">' + c.nome + '</h2>' +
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
  html += '</div><p class="fb-fecho">' + fb.fecho + '</p><div id="selecao-confirmacao" class="selecao-confirmacao"></div></div>' +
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
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap" rel="stylesheet">
<style>
${cssText}
</style>
</head>
<body>

<section id="capa">
  <p class="kaia-brand">KAIA Events Design</p>
  <div class="capa-divider-h"></div>
  <h1 class="capa-titulo">${escapeHtml(capa.cliente || '')}</h1>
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

  let cliente = doc.querySelector('.capa-titulo')?.textContent?.trim() || '';
  const title = doc.querySelector('title')?.textContent || '';
  if (!cliente && title) {
    cliente = title.split('—')[0].split('-')[0].trim();
  }

  const capa = {
    cliente,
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

  return { capa, imagens, conteudo };
}
