/* GitHub + Netlify — configuração e publicação (browser) */

const DEPLOY_SETTINGS_KEY = 'kaia-deploy-settings';

const DEFAULT_DEPLOY_SETTINGS = {
  github: {
    token: '',
    owner: '',
    repo: '',
    branch: 'main',
    pathPrefix: 'propostas',
  },
  netlify: {
    siteUrl: '',
    buildHookUrl: '',
  },
};

function loadDeploySettings() {
  try {
    const raw = localStorage.getItem(DEPLOY_SETTINGS_KEY);
    if (!raw) return structuredClone(DEFAULT_DEPLOY_SETTINGS);
    return deepMergeDeploy(DEFAULT_DEPLOY_SETTINGS, JSON.parse(raw));
  } catch {
    return structuredClone(DEFAULT_DEPLOY_SETTINGS);
  }
}

function saveDeploySettings(settings) {
  localStorage.setItem(DEPLOY_SETTINGS_KEY, JSON.stringify(settings));
}

function deepMergeDeploy(base, patch) {
  const out = structuredClone(base);
  if (patch.github) Object.assign(out.github, patch.github);
  if (patch.netlify) Object.assign(out.netlify, patch.netlify);
  return out;
}

function slugify(str) {
  return (
    String(str || 'proposta')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'proposta'
  );
}

function utf8ToBase64(str) {
  return btoa(unescape(encodeURIComponent(str)));
}

async function githubRequest(settings, path, options = {}) {
  const { token, owner, repo } = settings.github;
  if (!token || !owner || !repo) {
    throw new Error('Configura GitHub: token, owner e repositório.');
  }
  const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...(options.headers || {}),
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `GitHub ${res.status}: ${res.statusText}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

async function testGitHubConnection(settings) {
  const data = await githubRequest(settings, '');
  return { ok: true, fullName: data.full_name, defaultBranch: data.default_branch };
}

function githubContentsPath(filePath) {
  return filePath.split('/').map(encodeURIComponent).join('/');
}

async function getFileSha(settings, filePath) {
  const { branch } = settings.github;
  try {
    const data = await githubRequest(
      settings,
      `/contents/${githubContentsPath(filePath)}?ref=${encodeURIComponent(branch)}`
    );
    return data.sha;
  } catch (e) {
    if (String(e.message).includes('Not Found') || String(e.message).includes('404')) return null;
    throw e;
  }
}

async function pushFileToGitHub(settings, filePath, content, message) {
  const { branch } = settings.github;
  const sha = await getFileSha(settings, filePath);
  const body = {
    message,
    content: utf8ToBase64(content),
    branch,
  };
  if (sha) body.sha = sha;
  await githubRequest(settings, `/contents/${githubContentsPath(filePath)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

function getProposalPaths(settings, cliente) {
  const slug = slugify(cliente);
  const prefix = (settings.github.pathPrefix || 'propostas').replace(/^\/|\/$/g, '');
  return {
    slug,
    htmlPath: `${prefix}/${slug}/index.html`,
    jsonPath: `${prefix}/${slug}/dados.json`,
    publicPath: prefix ? `${prefix}/${slug}/` : `${slug}/`,
  };
}

async function publishToGitHub(settings, cliente, html, json) {
  const paths = getProposalPaths(settings, cliente);
  const msg = `Proposta KAIA: ${cliente || paths.slug}`;
  await pushFileToGitHub(settings, paths.htmlPath, html, msg);
  if (json) {
    await pushFileToGitHub(settings, paths.jsonPath, json, `${msg} (dados)`);
  }
  return paths;
}

async function triggerNetlifyBuild(settings) {
  const hook = settings.netlify?.buildHookUrl?.trim();
  if (!hook) {
    throw new Error('Configura o URL do Build Hook da Netlify.');
  }
  await fetch(hook, { method: 'POST', mode: 'no-cors' });
  return true;
}

function getNetlifyProposalUrl(settings, paths) {
  const base = settings.netlify?.siteUrl?.trim().replace(/\/$/, '');
  if (!base) return null;
  return `${base}/${paths.publicPath}`;
}

function isDeployConfigured(settings) {
  const g = settings.github;
  return !!(g.token && g.owner && g.repo);
}

function isNetlifyConfigured(settings) {
  return !!settings.netlify?.buildHookUrl?.trim();
}
