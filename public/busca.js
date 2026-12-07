// Página /busca/: filtra o índice estático e responde a envios feitos por agentes (WebMCP declarativo).
// Scripts "defer" rodam em ordem de documento e este vem antes de rf-search.js; por isso espera o DOMContentLoaded.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('busca');
  const out = document.getElementById('resultados');
  const status = document.getElementById('status');
  if (!form || !window.RF) return;
  const { load, search, resumo } = window.RF;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  function readParams(src) {
    return {
      q: src.get('q') || '',
      tipo: src.get('tipo') || 'todos',
      kcal: src.get('kcal') || '',
      minutos: src.get('minutos') || '',
    };
  }

  function render(items) {
    out.replaceChildren();
    for (const i of items) {
      const card = el('article', 'card');
      card.dataset.cat = i.categoria;
      const a = el('a');
      a.href = i.url;
      const img = el('img');
      img.src = i.url.replace(/^\/(receitas|sucos)\/(.+)\/$/, '/img/$1/$2.jpg');
      img.alt = i.titulo;
      img.width = 600;
      img.height = 400;
      img.loading = 'lazy';
      const body = el('div', 'card-body');
      const tag = el('span', 'tag', i.categoria);
      tag.dataset.cat = i.categoria;
      body.append(
        tag,
        el('h3', null, i.titulo),
        el('p', null, i.descricao),
        el('p', 'meta', `${i.tempoTotalMin} min · ${i.nutricaoPorPorcao.calorias} kcal/porção`),
      );
      a.append(img, body);
      card.append(a);
      out.append(card);
    }
    status.textContent = items.length
      ? `${items.length} resultado(s) encontrado(s).`
      : 'Nenhum resultado. Tente outras palavras ou remova os filtros.';
  }

  async function run(params) {
    const data = await load();
    const found = search(data, params);
    render(found);
    return found;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const params = readParams(fd);
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v && v !== 'todos') qs.set(k, v);
    history.replaceState(null, '', qs.toString() ? `?${qs}` : location.pathname);
    const done = run(params);
    // Envio feito por um agente: devolve os resultados ao modelo (a página também é atualizada).
    if (e.agentInvoked && typeof e.respondWith === 'function') {
      e.respondWith(
        done.then((found) => JSON.stringify({ total: found.length, resultados: found.map(resumo) }, null, 2)),
      );
    }
  });

  const initial = readParams(new URLSearchParams(location.search));
  form.elements.q.value = initial.q;
  form.elements.tipo.value = initial.tipo;
  form.elements.kcal.value = initial.kcal;
  form.elements.minutos.value = initial.minutos;
  run(initial);
});
