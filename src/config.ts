export const SITE = {
  name: 'Receitas Fit',
  // Mantenha igual ao `site` em astro.config.mjs
  url: 'https://receitasfit-362.pages.dev',
  locale: 'pt_BR',
  lang: 'pt-BR',
  description:
    'Receitas fit práticas e saborosas, sucos naturais e guias de suplementação para uma alimentação equilibrada no dia a dia.',
  // E-mail de exemplo: substitua pelo e-mail real do projeto.
  email: 'contato@receitasfit.com.br',
  themeColor: '#2f7d4f',
  defaultImage: '/img/og-default.png',
  logo: '/img/logo.png',
};

export const NAV = [
  { href: '/', label: 'Início' },
  { href: '/receitas/', label: 'Receitas' },
  { href: '/sucos/', label: 'Sucos' },
  { href: '/suplementos/', label: 'Suplementos' },
  { href: '/sobre/', label: 'Sobre' },
  { href: '/fale-conosco/', label: 'Fale Conosco' },
];

export const AVISO_SAUDE =
  'O conteúdo deste site é informativo e não substitui a orientação de um médico ou nutricionista. Consulte um profissional de saúde antes de mudar sua alimentação ou iniciar o uso de suplementos.';
