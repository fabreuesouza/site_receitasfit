// WebMCP (origin trial no Chrome): expõe ferramentas do site para agentes de IA do navegador.
// API documentada: document.modelContext.registerTool({ name, description, inputSchema, execute }).
// Navegadores sem suporte ignoram este arquivo; o site continua funcionando normalmente.
// Todas as ferramentas são somente leitura (ou apenas navegam) e não coletam dados pessoais.
(() => {
  const ctx = document.modelContext || navigator.modelContext;
  if (!ctx || typeof ctx.registerTool !== 'function' || !window.RF) return;

  const { load, search, resumo } = window.RF;
  const json = (v) => JSON.stringify(v, null, 2);
  // Na página /busca/ o formulário declarativo já é a ferramenta de busca; evita ferramentas sobrepostas.
  const hasDeclarativeSearch = !!document.querySelector('form[toolname]');

  const tools = [
    {
      name: 'get-recipe',
      description:
        'Retorna uma receita ou suco completo do Receitas Fit: ingredientes, modo de preparo, tempos, rendimento, dicas e informação nutricional estimada por porção.',
      inputSchema: {
        type: 'object',
        properties: {
          slug: { type: 'string', description: 'Identificador da receita, obtido em search-recipes (ex.: suco-verde-refrescante).' },
        },
        required: ['slug'],
      },
      annotations: { readOnlyHint: true },
      async execute({ slug }) {
        const data = await load();
        const item = data.itens.find((i) => i.slug === String(slug));
        if (!item) throw new Error('Receita não encontrada. Use search-recipes para listar os slugs disponíveis.');
        return json({ ...item, url: new URL(item.url, location.origin).href, aviso: data.aviso });
      },
    },
    {
      name: 'get-supplements-guide',
      description:
        'Retorna o guia informativo de suplementos do Receitas Fit: tipos mais comuns, perguntas frequentes e o aviso de saúde. Não contém recomendações de dose nem de tratamento.',
      inputSchema: { type: 'object', properties: {} },
      annotations: { readOnlyHint: true },
      async execute() {
        const data = await load();
        return json({ ...data.suplementos, aviso: data.aviso, url: new URL('/suplementos/', location.origin).href });
      },
    },
    {
      name: 'open-page',
      description: 'Abre uma página do Receitas Fit no navegador (início, listagens, uma receita ou um suco).',
      inputSchema: {
        type: 'object',
        properties: {
          path: { type: 'string', description: 'Caminho interno, como /receitas/ ou /sucos/suco-verde-refrescante/.' },
        },
        required: ['path'],
      },
      async execute({ path }) {
        const data = await load();
        const allowed = new Set([...data.paginas.map((p) => p.path), ...data.itens.map((i) => i.url)]);
        if (!allowed.has(String(path))) throw new Error('Caminho inválido. Use um caminho de página do site.');
        location.assign(String(path));
        return `Abrindo ${path}`;
      },
    },
  ];

  if (!hasDeclarativeSearch) {
    tools.unshift({
      name: 'search-recipes',
      description:
        'Busca receitas fit e sucos naturais do Receitas Fit por palavra-chave e filtros. Retorna uma lista resumida; use get-recipe para os detalhes.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Palavras-chave, como ingrediente ou refeição (ex.: frango, banana, café da manhã). Opcional.' },
          type: { type: 'string', enum: ['todos', 'receita', 'suco'], description: 'Restringe a receitas ou a sucos.' },
          maxCalories: { type: 'number', description: 'Máximo de calorias por porção.' },
          maxMinutes: { type: 'number', description: 'Tempo total máximo de preparo, em minutos.' },
        },
      },
      annotations: { readOnlyHint: true },
      async execute({ query, type, maxCalories, maxMinutes } = {}) {
        const data = await load();
        const found = search(data, { q: query, tipo: type, kcal: maxCalories, minutos: maxMinutes });
        return json({ total: found.length, resultados: found.map(resumo) });
      },
    });
  }

  for (const tool of tools) {
    try {
      Promise.resolve(ctx.registerTool(tool)).catch(() => {});
    } catch {
      /* ferramenta já registrada ou API indisponível */
    }
  }
})();
