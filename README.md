# Receitas Fit

Site de conteúdo em [Astro](https://astro.build) (estático) com receitas fit, sucos, suplementos, sobre e contato. SEO completo e dados estruturados (JSON-LD).

## Comandos

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # gera ./dist
npm run preview   # serve o build
node scripts/gen-images.mjs   # regenera as imagens ilustrativas
```

## Antes de publicar

- Troque a URL `https://receitasfit.pages.dev` em `astro.config.mjs`, `src/config.ts` e `public/robots.txt` pelo endereço definitivo.
- Troque o e-mail de exemplo `contato@receitasfit.com.br` em `src/config.ts`.
- Substitua as imagens ilustrativas em `public/img/` por fotos reais (mesmos nomes de arquivo).
- Configure o envio do formulário em `functions/api/contato.js` (hoje é um rascunho que não envia e-mail).

## Cloudflare Pages

- Framework preset: **Astro**
- Build command: `npm run build`
- Output directory: `dist`
- Node: definido em `.node-version`

## Conteúdo

Receitas em `src/data/receitas.ts` e sucos em `src/data/sucos.ts`. Cada item gera automaticamente a página, o schema `Recipe` e a entrada no sitemap.
