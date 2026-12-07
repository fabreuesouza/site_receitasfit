// Busca compartilhada entre a página /busca/ e as ferramentas WebMCP.
(() => {
  const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  let cache;
  const load = () => (cache ??= fetch('/search-index.json').then((r) => r.json()));

  /** Filtra receitas e sucos. Todos os filtros são opcionais. */
  function search(data, { q = '', tipo = 'todos', kcal, minutos } = {}) {
    const tokens = norm(q).split(/\s+/).filter(Boolean);
    const maxKcal = Number(kcal) > 0 ? Number(kcal) : Infinity;
    const maxMin = Number(minutos) > 0 ? Number(minutos) : Infinity;
    return data.itens
      .filter((i) => tipo === 'todos' || !tipo || i.tipo === tipo)
      .filter((i) => i.nutricaoPorPorcao.calorias <= maxKcal && i.tempoTotalMin <= maxMin)
      .map((i) => {
        const titulo = norm(i.titulo);
        const resto = norm([i.descricao, i.categoria, i.tags.join(' '), i.ingredientes.join(' ')].join(' '));
        let score = 0;
        for (const t of tokens) {
          if (titulo.includes(t)) score += 2;
          else if (resto.includes(t)) score += 1;
          else return null;
        }
        return { i, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .map(({ i }) => i);
  }

  /** Versão resumida de um item, para listagens. */
  const resumo = (i) => ({
    tipo: i.tipo,
    slug: i.slug,
    titulo: i.titulo,
    categoria: i.categoria,
    descricao: i.descricao,
    tempoTotalMin: i.tempoTotalMin,
    calorias: i.nutricaoPorPorcao.calorias,
    proteinaG: i.nutricaoPorPorcao.proteina,
    url: new URL(i.url, location.origin).href,
  });

  window.RF = { norm, load, search, resumo };
})();
