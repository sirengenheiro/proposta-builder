# KAIA Proposta Builder

Editor visual para criar propostas de casamento KAIA Events Design.

## Uso local

Abre `proposta-builder.html` no browser (ou serve a pasta com qualquer servidor estático).

## Deploy

### Pelo builder (recomendado)

1. Abre `proposta-builder.html` → **GitHub / Netlify**
2. Preenche:
   - **GitHub:** Personal Access Token ([criar com scope `repo`](https://github.com/settings/tokens)), utilizador, nome do repositório, branch `main`, pasta `propostas`
   - **Netlify:** URL do site + [Build Hook](https://docs.netlify.com/configure-builds/build-hooks/) (Site settings → Build & deploy → Build hooks)
3. **Guardar configuração** (fica no browser)
4. Em cada proposta: **Publicar** → envia `propostas/{nome-cliente}/index.html` + `dados.json` para o GitHub e dispara o deploy na Netlify

URL da proposta no ar: `https://teu-site.netlify.app/propostas/nome-cliente/`

### Manual

Publicado via [Netlify](https://www.netlify.com/) ligado ao repositório GitHub. Pasta de publicação: raiz do projeto.

## Ficheiros

| Ficheiro | Descrição |
|----------|-----------|
| `proposta-builder.html` | Editor principal |
| `proposta-template.js` | Geração da proposta |
| `proposta-styles.css` | Estilos da proposta exportada |
| `proposta.html` | Exemplo de referência (Sandra) |
