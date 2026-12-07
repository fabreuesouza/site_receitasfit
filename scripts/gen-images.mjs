// Gera ilustrações originais (JPG/PNG) para receitas, sucos, logo e Open Graph.
// Uso: node scripts/gen-images.mjs
// Substitua por fotos reais quando tiver (mantenha os mesmos nomes de arquivo).
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function wrap(text, max = 28) {
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > max) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

function foodSvg(title, [c1, c2], kind) {
  const lines = wrap(title);
  const text = lines
    .map((l, i) => `<text x="600" y="${690 + i * 44}" text-anchor="middle" font-family="Arial, sans-serif" font-size="38" font-weight="700" fill="#ffffff">${esc(l)}</text>`)
    .join('');
  const centre =
    kind === 'suco'
      ? `<path d="M470 230 h260 l-30 330 q-4 40 -44 40 h-112 q-40 0 -44 -40 z" fill="#ffffff" opacity=".92"/>
         <path d="M486 330 h228 l-20 220 q-3 28 -32 28 h-124 q-29 0 -32 -28 z" fill="${c2}"/>
         <rect x="590" y="140" width="14" height="190" rx="7" fill="#ffffff" transform="rotate(12 597 235)"/>
         <circle cx="720" cy="240" r="38" fill="${c1}" stroke="#ffffff" stroke-width="8"/>`
      : `<circle cx="600" cy="380" r="230" fill="#ffffff" opacity=".95"/>
         <circle cx="600" cy="380" r="180" fill="${c1}"/>
         <circle cx="540" cy="350" r="62" fill="${c2}"/>
         <circle cx="660" cy="330" r="48" fill="#ffffff" opacity=".75"/>
         <circle cx="650" cy="440" r="56" fill="${c2}" opacity=".85"/>
         <ellipse cx="520" cy="450" rx="46" ry="22" fill="#4f9a5b" transform="rotate(-25 520 450)"/>
         <ellipse cx="700" cy="390" rx="38" ry="18" fill="#4f9a5b" transform="rotate(30 700 390)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <rect width="1200" height="800" fill="url(#g)"/>
    <rect y="610" width="1200" height="190" fill="#0b5a2b" opacity=".92"/>
    <rect y="604" width="1200" height="8" fill="#ffc928"/>
    ${centre}${text}
  </svg>`;
}

async function loadItems(file, exportName) {
  const src = fs.readFileSync(path.join(root, 'src/data', file), 'utf8');
  const items = [];
  const re = /slug: '([^']+)',\s+titulo: '([^']+)'[\s\S]*?cor: \['(#[0-9a-f]+)', '(#[0-9a-f]+)'\]/gi;
  let m;
  while ((m = re.exec(src))) items.push({ slug: m[1], titulo: m[2], cor: [m[3], m[4]] });
  return items;
}

async function main() {
  for (const [file, dir, kind] of [['receitas.ts', 'receitas', 'prato'], ['sucos.ts', 'sucos', 'suco']]) {
    const out = path.join(root, 'public/img', dir);
    fs.mkdirSync(out, { recursive: true });
    for (const it of await loadItems(file)) {
      // Não sobrescreve imagens existentes (podem ser fotos reais). Use --force para regenerar tudo.
      if (fs.existsSync(path.join(out, it.slug + '.jpg')) && !process.argv.includes('--force')) {
        console.log('mantido', dir, it.slug);
        continue;
      }
      // Cores mais vivas: aumenta a saturação das ilustrações.
      await sharp(Buffer.from(foodSvg(it.titulo, it.cor, kind))).modulate({ saturation: 1.45, brightness: 1.02 }).jpeg({ quality: 82 }).toFile(path.join(out, it.slug + '.jpg'));
      console.log('ok', dir, it.slug);
    }
  }
  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#138040"/><stop offset=".6" stop-color="#4cc24a"/><stop offset="1" stop-color="#9be22f"/></linearGradient></defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <circle cx="1010" cy="300" r="210" fill="#ff7a1a" opacity=".9"/><circle cx="1010" cy="300" r="140" fill="#ffc928"/><circle cx="1010" cy="300" r="70" fill="#fff" opacity=".55"/>
    <circle cx="860" cy="520" r="60" fill="#a8347f" opacity=".9"/><circle cx="1130" cy="540" r="44" fill="#e8433d"/>
    <text x="80" y="290" font-family="Arial, sans-serif" font-size="92" font-weight="800" fill="#fff">Receitas Fit</text>
    <text x="84" y="360" font-family="Arial, sans-serif" font-size="38" fill="#fff">Receitas, sucos e suplementos para o dia a dia</text>
  </svg>`;
  fs.mkdirSync(path.join(root, 'public/img'), { recursive: true });
  await sharp(Buffer.from(og)).png().toFile(path.join(root, 'public/img/og-default.png'));
  const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <rect width="512" height="512" rx="112" fill="#138040"/>
    <circle cx="380" cy="136" r="52" fill="#ff7a1a"/>
    <path d="M256 96c-70 48-110 112-110 176 0 62 48 112 110 112s110-50 110-112c0-64-40-128-110-176z" fill="#9be22f"/>
    <path d="M256 150v220M256 230c-30-10-52-30-62-56M256 280c30-10 52-30 62-56" stroke="#ffffff" stroke-width="16" stroke-linecap="round" fill="none"/>
  </svg>`;
  await sharp(Buffer.from(logo)).png().toFile(path.join(root, 'public/img/logo.png'));
  fs.writeFileSync(path.join(root, 'public/favicon.svg'), logo);
  console.log('done');
}
main();
