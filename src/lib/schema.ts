import { SITE } from '../config';

export const abs = (path: string) => new URL(path, SITE.url).href;

/** Minutos -> duração ISO 8601 (ex.: 75 -> PT1H15M) */
export function iso(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `PT${h ? h + 'H' : ''}${m || !h ? m + 'M' : ''}`;
}

export const organization = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': abs('/#organization'),
  name: SITE.name,
  url: abs('/'),
  logo: { '@type': 'ImageObject', url: abs(SITE.logo), width: 512, height: 512 },
  email: SITE.email,
});

export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': abs('/#website'),
  url: abs('/'),
  name: SITE.name,
  description: SITE.description,
  inLanguage: SITE.lang,
  publisher: { '@id': abs('/#organization') },
});

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

export const itemList = (name: string, items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    url: abs(it.path),
  })),
});

export interface RecipeLike {
  slug: string;
  titulo: string;
  descricao: string;
  imagem: string;
  categoria: string;
  tags: string[];
  prepMin: number;
  cozimentoMin: number;
  porcoes: number;
  rendimento: string;
  publicado: string;
  nutricao: { calorias: number; proteina: number; carboidrato: number; gordura: number; fibra: number };
  ingredientes: string[];
  modoDePreparo: string[];
}

export const recipe = (r: RecipeLike, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Recipe',
  name: r.titulo,
  description: r.descricao,
  image: [abs(r.imagem)],
  author: { '@type': 'Organization', name: SITE.name, url: abs('/') },
  publisher: { '@id': abs('/#organization') },
  datePublished: r.publicado,
  inLanguage: SITE.lang,
  mainEntityOfPage: abs(path),
  prepTime: iso(r.prepMin),
  cookTime: iso(r.cozimentoMin),
  totalTime: iso(r.prepMin + r.cozimentoMin),
  recipeYield: r.rendimento,
  recipeCategory: r.categoria,
  recipeCuisine: 'Brasileira',
  keywords: r.tags.join(', '),
  recipeIngredient: r.ingredientes,
  recipeInstructions: r.modoDePreparo.map((text, i) => ({
    '@type': 'HowToStep',
    position: i + 1,
    text,
  })),
  nutrition: {
    '@type': 'NutritionInformation',
    servingSize: '1 porção',
    calories: `${r.nutricao.calorias} kcal`,
    proteinContent: `${r.nutricao.proteina} g`,
    carbohydrateContent: `${r.nutricao.carboidrato} g`,
    fatContent: `${r.nutricao.gordura} g`,
    fiberContent: `${r.nutricao.fibra} g`,
  },
});

export const webPage = (
  type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage',
  name: string,
  description: string,
  path: string,
) => ({
  '@context': 'https://schema.org',
  '@type': type,
  '@id': abs(path) + '#webpage',
  url: abs(path),
  name,
  description,
  inLanguage: SITE.lang,
  isPartOf: { '@id': abs('/#website') },
  about: { '@id': abs('/#organization') },
});

export const article = (o: {
  headline: string;
  description: string;
  path: string;
  image: string;
  published: string;
  modified: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: o.headline,
  description: o.description,
  image: [abs(o.image)],
  datePublished: o.published,
  dateModified: o.modified,
  inLanguage: SITE.lang,
  mainEntityOfPage: abs(o.path),
  author: { '@type': 'Organization', name: SITE.name, url: abs('/') },
  publisher: { '@id': abs('/#organization') },
});

export const faq = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
});
