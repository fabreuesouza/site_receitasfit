# Receitas Fit

Site de conteúdo em [Astro](https://astro.build) (estático) com receitas fit, sucos, suplementos e sobre. SEO completo e dados estruturados (JSON-LD).

## Comandos

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # gera ./dist
npm run preview   # serve o build
node scripts/gen-images.mjs   # regenera as imagens ilustrativas
```

## Antes de publicar

- Se adotar um domínio próprio, troque a URL `https://receitasfit-362.pages.dev` em `astro.config.mjs`, `src/config.ts` e `public/robots.txt`.
- Substitua as imagens ilustrativas em `public/img/` por fotos reais (mesmos nomes de arquivo).

## Cloudflare Pages

- Framework preset: **Astro**
- Build command: `npm run build`
- Output directory: `dist`
- Node: definido em `.node-version`

## Conteúdo

Receitas em `src/data/receitas.ts` e sucos em `src/data/sucos.ts`. Cada item gera automaticamente a página, o schema `Recipe` e a entrada no sitemap.
