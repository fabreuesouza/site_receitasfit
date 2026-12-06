// Cloudflare Pages Function (rascunho): recebe o formulário de /fale-conosco/.
// AINDA NÃO ENVIA E-MAIL. Conecte um provedor (ex.: Cloudflare Email Routing/Workers, MailChannels,
// Resend) e guarde as chaves em variáveis de ambiente no painel do Cloudflare, nunca no repositório.
export async function onRequestPost({ request }) {
  const form = await request.formData();
  if (form.get('site')) return new Response(null, { status: 204 }); // honeypot anti-spam

  // TODO: validar campos e enviar a mensagem ao provedor escolhido.
  const html = `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex">
<title>Envio indisponível</title>
<p style="font-family:system-ui;max-width:40rem;margin:3rem auto">
O envio por formulário ainda não está configurado. Por favor, <a href="/fale-conosco/">volte</a> e use o e-mail de contato.</p>`;
  return new Response(html, { status: 501, headers: { 'content-type': 'text/html; charset=utf-8' } });
}
