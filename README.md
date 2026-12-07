# Receitas Fit

Site de conteúdo em [Astro](https://astro.build) (estático) com receitas fit, sucos, suplementos e sobre. SEO completo e dados estruturados (JSON-LD).

## Comandos

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # gera ./dist
npm run preview   # serve o build
node scripts/gen-images.mjs   # gera só as imagens que faltam (--force regenera todas, inclusive fotos reais)
```

## Antes de publicar

- Se adotar um domínio próprio, troque a URL `https://receitasfit-362.pages.dev` em `astro.config.mjs`, `src/config.ts` e `public/robots.txt`.
- Substitua as imagens ilustrativas em `public/img/` por fotos reais (mesmos nomes de arquivo).

## WebMCP (agentes de IA no navegador)

O site expõe ferramentas para agentes via [WebMCP](https://developer.chrome.com/docs/ai/webmcp), hoje em origin trial no Chrome (API sujeita a mudanças). Navegadores sem suporte ignoram tudo isso.

- `public/webmcp.js`: registra com `document.modelContext.registerTool` as ferramentas somente leitura `search-recipes`, `get-recipe` e `get-supplements-guide`, mais `open-page` (só navega, e só para caminhos do próprio site).
- `src/pages/busca.astro`: formulário de busca com a API declarativa (`toolname`, `tooldescription`, `toolparamdescription`, `toolautosubmit`). Na página `/busca/` a ferramenta `search-recipes` vem do formulário, para não haver ferramentas sobrepostas.
- `src/pages/search-index.json.ts`: índice estático (gerado no build) usado pela busca e pelas ferramentas.
- Para testar no Chrome: ative `chrome://flags/#enable-webmcp-testing` e reinicie.
- A busca é `noindex` e fica fora do sitemap.

## Cloudflare Pages

- Framework preset: **Astro**
- Build command: `npm run build`
- Output directory: `dist`
- Node: definido em `.node-version`

## Conteúdo

Receitas em `src/data/receitas.ts` e sucos em `src/data/sucos.ts`. Cada item gera automaticamente a página, o schema `Recipe` e a entrada no sitemap.
