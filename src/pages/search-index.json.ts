import type { APIRoute } from 'astro';
import { receitas } from '../data/receitas';
import { sucos } from '../data/sucos';
import { suplementosItens, suplementosPerguntas } from '../data/suplementos';
import { AVISO_SAUDE, NAV } from '../config';

// Índice estático usado pela busca (/busca/) e pelas ferramentas WebMCP (public/webmcp.js).
export const GET: APIRoute = () => {
  const map = (tipo: 'receita' | 'suco', base: string) => (r: (typeof receitas)[number]) => ({
    tipo,
    slug: r.slug,
    url: `/${base}/${r.slug}/`,
    titulo: r.titulo,
    descricao: r.descricao,
    categoria: r.categoria,
    tags: r.tags,
    tempoTotalMin: r.prepMin + r.cozimentoMin,
    rendimento: r.rendimento,
    dificuldade: r.dificuldade,
    nutricaoPorPorcao: r.nutricao,
    ingredientes: r.ingredientes,
    modoDePreparo: r.modoDePreparo,
    dicas: r.dicas,
  });

  const body = {
    aviso: AVISO_SAUDE,
    paginas: NAV.map((n) => ({ path: n.href, nome: n.label })),
    itens: [...receitas.map(map('receita', 'receitas')), ...sucos.map(map('suco', 'sucos'))],
    suplementos: { tipos: suplementosItens, perguntasFrequentes: suplementosPerguntas.map((p) => ({ pergunta: p.q, resposta: p.a })) },
  };

  return new Response(JSON.stringify(body), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
