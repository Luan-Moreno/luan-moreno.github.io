const LOGO = {
  "pg": "logos/postgresql.svg",
  "pbi": "logos/powerbi.png",
  "fabric": "logos/fabric.svg",
  "py": "logos/python.png",
  "xl": "logos/excel.png",
  "cc": "logos/claude-code.svg",
  "selo": "pl-300-insignia.png"
};

const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
function suave(a, b, v) {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
}
const easeOutBack = (t) => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2);

// Logos (cada imagem existe uma única vez no arquivo)
$$('[data-logo]').forEach((el) => { el.src = LOGO[el.dataset.logo]; });

/* ------------------------------------------------------------------ */
/* Idioma (PT é o texto que já está no HTML; EN fica aqui)             */
/* ------------------------------------------------------------------ */
const EN = {
  titulo: 'Luan Moreno | AI Data Analyst',
  meta_desc: 'AI Data Analyst with a Computer Science degree, focused on data modeling, ETL/ELT and semantic models in Power BI and Microsoft Fabric.',
  menu_aria: 'Sections',
  menu_sobre: 'About',
  menu_hab: 'Skills',
  menu_proj: 'Projects',
  menu_exp: 'Experience',
  menu_contato: 'Contact',
  foto_alt: 'Portrait of Luan Moreno',
  cargo: 'AI Data Analyst',
  hero_p1: 'Computer Science graduate from FEI. I work with data modeling, transformation (ETL/ELT) and semantic models in Power BI and Microsoft Fabric.',
  hero_p2: 'I worked in data consulting for clients across different industries, from requirements gathering to keeping dashboards running in production, and I use AI day to day to speed up development.',
  hab_titulo: 'Technical skills',
  sql_p: 'Queries, modeling and ETL/ELT in PostgreSQL, SQL Server and MySQL.',
  pbi_t: 'Power BI and Fabric',
  pbi_p: 'Semantic models, DAX and support of reports in production. In Fabric, workspace organization and governance practices.',
  selo_txt: 'Microsoft PL-300 certification, Power BI Data Analyst Associate',
  py_p: 'Extraction, cleaning and consolidation of data in many formats, and report automation.',
  xl_p: 'Data cleaning and consolidation, and analysis for consulting projects.',
  cc_t: 'AI with Claude Code',
  cc_p: 'Generative AI day to day to speed up the development and maintenance of BI projects.',
  guia_aria: 'Jump to a technology',
  proj_titulo: 'Projects',
  p1_t: 'Emotion analysis on social media',
  p1_d: "Dashboard analyzing sentiment and emotions in social media posts, with classification by the users' demographic profile. Uses an emotion classification model applied to real data.",
  p2_t: 'Sales dashboard for a bookstore',
  p2_d: "View of a bookstore's operation, with sales, catalog, customers and website visits in a single panel. Includes the full funnel analysis, from website visit to sale.",
  p3_t: 'Fuel price history in Brazil',
  p3_d: 'Analysis of fuel prices between 2013 and 2020, comparing distribution price, resale price and average margin, with variation by product and period.',
  ver_github: 'View on GitHub',
  exp_titulo: 'Professional experience',
  dr_data: 'Jul 2026 to Dec 2026',
  dr_cargo: 'AI Data Analyst, data consulting',
  dr1: 'I worked directly with clients on requirements gathering, turning business demands into analytical solutions.',
  dr2: 'I built Power BI solutions for different clients, using AI to speed up the development and maintenance of the projects.',
  dr3: 'I modeled and optimized semantic models, improving organization, performance and integration of data from different sources.',
  dr4: 'I supported reports in production: updates, access control, investigating inconsistencies and solving problems.',
  dr5: 'I worked in Microsoft Fabric, helping organize workspaces and governance practices.',
  ab_data: 'Present',
  ab_t: 'Your company could be here!',
  ab_cargo: 'Open to new data opportunities, remote or in Ribeirão Preto, Brazil.',
  ab_link: "Let's talk",
  mini2_aria: 'Manual work on freight control: over 60 hours per month before, close to zero after',
  mini2_leg: 'Monthly hours of manual work on freight control',
  dr6: 'I automated a client\'s freight control in Power BI, eliminating <span class="contador" data-alvo="60" data-prefixo="+" data-sufixo="">+60</span> hours of manual work per month.',
  am_data: 'Dec 2024 to Jul 2025',
  am_cargo: 'Data and AI Intern',
  am1: 'I extracted, cleaned and consolidated datasets in several formats (contracts, structured files and JSON) with Python and Excel, using GCP resources, on consulting projects for retail and industry in Latin America.',
  am2: 'I built interactive dashboards in Power BI and executive presentations in PowerPoint for stakeholders and clients.',
  am3: "I ran SEO and CRO analyses that increased a retail website's purchase conversion by <span class=\"contador\" data-alvo=\"21\">21%</span> in 1 month.",
  edu_titulo: 'Education',
  aba_fei_data: '2022 to 2025',
  aba_alura_data: 'Complementary',
  aba_ing_data: 'Languages',
  fei_curso: "Bachelor's degree in Computer Science",
  alura_sub: 'Hands-on Data Science training',
  alura_cursos: 'courses',
  alura_horas: 'hours',
  chip_modelagem: 'Data modeling',
  chip_estatistica: 'Statistics',
  ing_t: 'English B2',
  ing_sub: 'TOEFL certificate',
  contato_titulo: 'Contact',
  contato_txt: 'For job proposals, ideas or a conversation about data projects, just get in touch.',
  copiar: 'Copy email',
  rotulo_cv: 'Resume',
  ct_linkedin: 'Professional background',
  ct_github: 'Power BI and data science projects',
  ct_cv: 'Full version in PDF',
  mini_aria: 'Purchase conversion: index 100 before and 121 after',
  mini_antes: 'Before',
  mini_depois: 'After',
  mini_leg: 'Purchase conversion of the retail website, base 100 index',
  cefr_leg: 'CEFR level B2, independent user'
};
const EXTRA = { pt: { copiado: 'Copiado' }, en: { copiado: 'Copied' } };

const PT = {};
const PTA = {};
const paresAttr = (el) => el.dataset.i18nAttrs.split(';').map((s) => s.split('='));
$$('[data-i18n]').forEach((el) => { PT[el.dataset.i18n] = el.innerHTML; });
$$('[data-i18n-attrs]').forEach((el) => paresAttr(el).forEach(([a, k]) => { PTA[k] = el.getAttribute(a); }));

const botoesIdioma = $$('.idioma button');
let idioma = 'pt';

function aplicarIdioma(l) {
  idioma = l;
  const en = l === 'en';
  $$('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    el.innerHTML = en && EN[k] !== undefined ? EN[k] : PT[k];
  });
  $$('[data-i18n-attrs]').forEach((el) => paresAttr(el).forEach(([a, k]) => {
    el.setAttribute(a, en && EN[k] !== undefined ? EN[k] : PTA[k]);
  }));
  $$('[data-href-en]').forEach((a) => {
    if (!a.dataset.hrefPt) a.dataset.hrefPt = a.getAttribute('href');
    a.setAttribute('href', en ? a.dataset.hrefEn : a.dataset.hrefPt);
  });
  document.documentElement.lang = en ? 'en' : 'pt-BR';
  botoesIdioma.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  try { localStorage.setItem('lang', l); } catch (e) { /* sem armazenamento */ }
  medir();
}

botoesIdioma.forEach((b) => b.addEventListener('click', () => aplicarIdioma(b.dataset.lang)));

/* ------------------------------------------------------------------ */
/* Elementos                                                           */
/* ------------------------------------------------------------------ */
const progresso = $('.progresso');
const links = $$('.menu a');
const secoes = ['sobre', 'habilidades', 'projetos', 'experiencia', 'formacao', 'contato'].map((id) => document.getElementById(id));
const heroFoto = $('.hero-foto img');

const trilho = $('#foco-trilho');
const cenaEl = $('.foco-cena');
const paineis = $$('.foco-painel');
const guia = $$('.foco-guia button');
const reserva = $$('.foco-reserva img:not(.reserva-selo)');
const reservaSelo = $('.reserva-selo');
const N = paineis.length;
const IDX_PBI = 2; // posição do bloco Power BI e Fabric (recebe a insígnia da PL-300)

const hTrilho = $('#h-trilho');
const hPista = $('#h-pista');
const hBarra = $('.h-barra span');
const projetos = $$('.projeto');

const lt = $('#lt');
const empregosLt = $$('.lt .emprego');

/* ------------------------------------------------------------------ */
/* Estado e laço de animação                                           */
/* ------------------------------------------------------------------ */
const FIM_PALCO = 0.9; // fração da rolagem em que a última tecnologia chega ao centro
const estado = { ps: 0, f: 0, lin: 0, b: 0, primeira: true };
let cena3d = null;
let pendente = false;
let ultimoT = 0;
let hExtra = 0;
let fAnterior = -1;

function agendar() {
  if (!pendente) {
    pendente = true;
    requestAnimationFrame(frame);
  }
}

// Cada tecnologia fica parada no centro antes de passar para a próxima
function calcularFoco(p) {
  const lin = clamp(p / FIM_PALCO) * (N - 1);
  const i = Math.min(Math.floor(lin), N - 2);
  const fr = lin - i;
  return { lin, f: i + suave(0.2, 0.8, fr) };
}

function frame(t) {
  pendente = false;
  const dt = Math.min((t - ultimoT) / 1000 || 0.016, 0.05);
  ultimoT = t;
  const y = window.scrollY;
  const vh = window.innerHeight;
  const doc = document.documentElement;

  progresso.style.setProperty('--prog', clamp(y / Math.max(1, doc.scrollHeight - vh)).toFixed(4));

  if (!reduzir && heroFoto && y < vh) heroFoto.style.transform = `translateY(${(y * 0.08).toFixed(1)}px)`;

  // Palco de habilidades
  const r = trilho.getBoundingClientRect();
  const p = clamp(-r.top / Math.max(1, r.height - vh));
  if (reduzir || estado.primeira) estado.ps = p;
  else estado.ps += (p - estado.ps) * (1 - Math.exp(-dt * 8));
  if (Math.abs(p - estado.ps) < 0.0005) estado.ps = p;
  estado.primeira = false;

  const { lin, f } = calcularFoco(estado.ps);
  estado.f = f;
  estado.lin = lin;
  // Certificação: aparece no bloco do Power BI e Fabric depois de rolar um pouco com ele no centro
  estado.b = suave(IDX_PBI - 0.03, IDX_PBI + 0.17, lin);

  const focoVisivel = r.bottom > 0 && r.top < vh;
  if (focoVisivel) {
    paineis.forEach((el, j) => {
      const d = j - f;
      el.style.setProperty('--o', clamp(1 - Math.abs(d) * 2.2).toFixed(3));
      el.style.setProperty('--d', d.toFixed(3));
    });
    paineis[IDX_PBI].style.setProperty('--b', estado.b.toFixed(3));

    const ativo = clamp(Math.round(f), 0, N - 1);
    if (ativo !== fAnterior) {
      fAnterior = ativo;
      guia.forEach((b, j) => b.setAttribute('aria-current', String(j === ativo)));
    }

    if (cena3d) {
      cena3d.render(estado, t);
    } else {
      reserva.forEach((img, j) => {
        const d = j - f;
        const ad = Math.abs(d);
        const esc = lerp(1, 0.62, suave(0, 1, ad));
        const op = 1 - 0.65 * suave(0, 1, ad);
        const tr = `translate(-50%, -50%) translateX(${(d * 62).toFixed(1)}%)`;
        img.style.transform = `${tr} scale(${esc.toFixed(3)})`;
        img.style.opacity = String(op);
        img.style.visibility = ad > 2.4 ? 'hidden' : 'visible';
        if (j === IDX_PBI) {
          img.style.filter = `brightness(${(1 - 0.55 * estado.b).toFixed(3)})`;
          reservaSelo.style.transform = `${tr} scale(${(esc * (1.25 - 0.25 * estado.b)).toFixed(3)})`;
          reservaSelo.style.opacity = String(estado.b * op);
          reservaSelo.style.visibility = ad > 2.4 ? 'hidden' : 'visible';
        }
      });
    }
  }

  // Projetos: rolagem horizontal guiada pela vertical
  if (!reduzir) {
    const hr = hTrilho.getBoundingClientRect();
    const tot = hr.height - vh;
    const hp = tot > 0 ? clamp(-hr.top / tot) : 0;
    hPista.style.transform = `translate3d(${(-hp * hExtra).toFixed(1)}px, 0, 0)`;
    hBarra.style.transform = `scaleX(${hp.toFixed(4)})`;
    if (hr.bottom > 0 && hr.top < vh) {
      const w = window.innerWidth;
      projetos.forEach((c) => {
        const esq = c.getBoundingClientRect().left;
        c.style.setProperty('--draw', suave(w * 0.95, w * 0.45, esq).toFixed(3));
      });
    }
  }

  // Linha do tempo da experiência
  const lr = lt.getBoundingClientRect();
  lt.style.setProperty('--lt', clamp((vh * 0.6 - lr.top) / lr.height).toFixed(4));
  empregosLt.forEach((el) => el.classList.toggle('passou', el.getBoundingClientRect().top < vh * 0.6));

  // Menu ativo
  let atual = secoes[0].id;
  secoes.forEach((s) => { if (s.getBoundingClientRect().top <= 160) atual = s.id; });
  if (vh + y >= doc.scrollHeight - 4) atual = 'contato';
  if (atual === 'formacao') atual = 'experiencia';
  links.forEach((l) => l.classList.toggle('ativo', l.getAttribute('href') === `#${atual}`));

  const suavizando = Math.abs(p - estado.ps) > 0.0005;
  if (suavizando || (focoVisivel && cena3d && !reduzir)) agendar();
}

function medir() {
  if (reduzir) return;
  hExtra = Math.max(0, hPista.offsetWidth - window.innerWidth);
  hTrilho.style.height = `${window.innerHeight + hExtra * 1.6}px`;
  agendar();
}

window.addEventListener('scroll', agendar, { passive: true });
window.addEventListener('resize', medir);
window.addEventListener('load', medir);
new ResizeObserver(medir).observe(hPista);
medir();
agendar();

/* ------------------------------------------------------------------ */
/* Guia: ir direto para uma tecnologia                                 */
/* ------------------------------------------------------------------ */
guia.forEach((b, i) => {
  b.addEventListener('click', () => {
    const r = trilho.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    const p = FIM_PALCO * (i / (N - 1));
    window.scrollTo({ top: window.scrollY + r.top + p * total + 1, behavior: reduzir ? 'auto' : 'smooth' });
  });
});

/* ------------------------------------------------------------------ */
/* Menu: vai direto para a seção, sem passar pelas animações do caminho */
/* ------------------------------------------------------------------ */
$$('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const alvo = document.getElementById(a.getAttribute('href').slice(1));
    if (!alvo) return;
    e.preventDefault();
    window.scrollTo({ top: alvo.getBoundingClientRect().top + window.scrollY, behavior: 'auto' });
    estado.primeira = true; // o palco 3D assume a nova posição sem animar o caminho
    try { history.replaceState(null, '', a.getAttribute('href')); } catch (err) { /* ignora */ }
    agendar();
  });
});

/* ------------------------------------------------------------------ */
/* Revelar ao rolar e contadores                                       */
/* ------------------------------------------------------------------ */
const grupos = new Map();
$$('.revelar').forEach((el) => {
  const pai = el.parentElement;
  const n = grupos.get(pai) || 0;
  grupos.set(pai, n + 1);
  el.style.transitionDelay = `${Math.min(n, 5) * 70}ms`;
});

function contarPct(el) {
  const alvo = Number(el.dataset.alvo);
  const pre = el.dataset.prefixo ?? '';
  const suf = el.dataset.sufixo ?? '%';
  const ini = performance.now();
  const passo = (agora) => {
    const t = clamp((agora - ini) / 1100);
    el.textContent = `${pre}${Math.round(alvo * (1 - Math.pow(1 - t, 3)))}${suf}`;
    if (t < 1) requestAnimationFrame(passo);
  };
  el.textContent = `${pre}0${suf}`;
  requestAnimationFrame(passo);
}

const io = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visivel');
    io.unobserve(e.target);
    const c = e.target.querySelector('.contador');
    if (c && !reduzir) contarPct(c);
    if (e.target.classList.contains('formacao-bloco')) contarNumeros(e.target);
  });
}, { threshold: 0.2, rootMargin: '0px 0px -6% 0px' });
$$('.revelar').forEach((el) => io.observe(el));

/* ------------------------------------------------------------------ */
/* Formação: números que contam ao aparecer                            */
/* ------------------------------------------------------------------ */
function contarNumeros(bloco) {
  $$('.num', bloco).forEach((el) => {
    const alvo = Number(el.dataset.alvo);
    if (reduzir) { el.textContent = `${alvo}+`; return; }
    const ini = performance.now();
    const passo = (agora) => {
      const t = clamp((agora - ini) / 1200);
      el.textContent = `${Math.round(alvo * (1 - Math.pow(1 - t, 3)))}+`;
      if (t < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  });
}

/* ------------------------------------------------------------------ */
/* Contato: copiar e-mail                                              */
/* ------------------------------------------------------------------ */
const btnCopiar = $('.copiar');
btnCopiar.addEventListener('click', async () => {
  const texto = btnCopiar.dataset.copiar;
  let ok = false;
  try {
    await navigator.clipboard.writeText(texto);
    ok = true;
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = texto;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
    ta.remove();
  }
  if (!ok) return;
  const rotulo = btnCopiar.firstElementChild;
  rotulo.removeAttribute('data-i18n');
  rotulo.textContent = EXTRA[idioma].copiado;
  btnCopiar.classList.add('feito');
  setTimeout(() => {
    rotulo.dataset.i18n = 'copiar';
    rotulo.innerHTML = idioma === 'en' ? EN.copiar : PT.copiar;
    btnCopiar.classList.remove('feito');
  }, 1800);
});

/* ------------------------------------------------------------------ */
/* Cena 3D                                                             */
/* ------------------------------------------------------------------ */
async function carregarThree() {
  const fontes = [
    'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js',
    'https://unpkg.com/three@0.160.0/build/three.module.js'
  ];
  for (const url of fontes) {
    try { return await import(url); } catch (e) { /* tenta a próxima */ }
  }
  return null;
}

function carregarImg(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function criarCena(THREE) {
  const cont = $('.foco-canvas');
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  cont.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);

  const grupos3d = [['pg'], ['py'], ['pbi', 'fabric'], ['xl'], ['cc']];
  const imgs = await Promise.all(grupos3d.map((g) => Promise.all(g.map((k) => carregarImg(LOGO[k])))));
  const imgSelo = await carregarImg(LOGO.selo);

  // Cartão com cantos arredondados e espessura
  const W = 2.4, R = 0.3, D = 0.16;
  const x0 = -W / 2, y0 = -W / 2, x1 = W / 2, y1 = W / 2;
  const forma = new THREE.Shape();
  forma.moveTo(x0 + R, y0);
  forma.lineTo(x1 - R, y0);
  forma.quadraticCurveTo(x1, y0, x1, y0 + R);
  forma.lineTo(x1, y1 - R);
  forma.quadraticCurveTo(x1, y1, x1 - R, y1);
  forma.lineTo(x0 + R, y1);
  forma.quadraticCurveTo(x0, y1, x0, y1 - R);
  forma.lineTo(x0, y0 + R);
  forma.quadraticCurveTo(x0, y0, x0 + R, y0);
  const geo = new THREE.ExtrudeGeometry(forma, { depth: D, bevelEnabled: false, curveSegments: 10 });
  geo.translate(0, 0, -D / 2);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let k = 0; k < pos.count; k++) uv.setXY(k, pos.getX(k) / W + 0.5, pos.getY(k) / W + 0.5);
  uv.needsUpdate = true;

  const lateral = new THREE.MeshBasicMaterial({ color: 0x3a3d40 });
  const aniso = renderer.capabilities.getMaxAnisotropy();

  function comTextura(tela) {
    // Abrindo o arquivo direto do disco, o navegador pode bloquear as imagens locais no WebGL.
    // Nesse caso a cena é descartada e a versão simples continua valendo.
    try { tela.getContext('2d').getImageData(0, 0, 1, 1); } catch (e) { throw new Error('imagens bloqueadas neste modo'); }
    const tx = new THREE.CanvasTexture(tela);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.anisotropy = aniso;
    return tx;
  }

  function texturaCartao(lista) {
    const tela = document.createElement('canvas');
    tela.width = tela.height = 512;
    const g = tela.getContext('2d');
    g.fillStyle = '#f1f1ee';
    g.fillRect(0, 0, 512, 512);
    const caixa = lista.length === 1 ? 300 : 196;
    const total = lista.length * caixa + (lista.length - 1) * 28;
    lista.forEach((img, k) => {
      if (!img) return;
      const w0 = img.naturalWidth || 1, h0 = img.naturalHeight || 1;
      const esc = caixa / Math.max(w0, h0);
      const w = w0 * esc, h = h0 * esc;
      const cx = (512 - total) / 2 + caixa / 2 + k * (caixa + 28);
      g.drawImage(img, cx - w / 2, 256 - h / 2, w, h);
    });
    return comTextura(tela);
  }

  const tiles = grupos3d.map((g, i) => {
    const mat = new THREE.MeshBasicMaterial({ map: texturaCartao(imgs[i]) });
    const malha = new THREE.Mesh(geo, [mat, lateral]);
    scene.add(malha);
    return { malha, mat };
  });

  // Insígnia da certificação por cima do bloco do Power BI e Fabric
  const telaSelo = document.createElement('canvas');
  telaSelo.width = telaSelo.height = 512;
  if (imgSelo) telaSelo.getContext('2d').drawImage(imgSelo, 0, 0, 512, 512);
  const matSelo = new THREE.MeshBasicMaterial({ map: comTextura(telaSelo), transparent: true, depthWrite: false });
  const malhaSelo = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 1.75), matSelo);
  malhaSelo.position.set(0, 0.02, D / 2 + 0.03);
  malhaSelo.visible = false;
  tiles[IDX_PBI].malha.add(malhaSelo);

  // Marca de check no canto da insígnia
  const telaCheck = document.createElement('canvas');
  telaCheck.width = telaCheck.height = 256;
  const gc = telaCheck.getContext('2d');
  gc.beginPath();
  gc.arc(128, 128, 118, 0, Math.PI * 2);
  gc.fillStyle = '#2ea043';
  gc.fill();
  gc.lineWidth = 12;
  gc.strokeStyle = '#f1f1ee';
  gc.stroke();
  gc.beginPath();
  gc.moveTo(72, 134);
  gc.lineTo(113, 175);
  gc.lineTo(188, 88);
  gc.lineWidth = 26;
  gc.lineCap = 'round';
  gc.lineJoin = 'round';
  gc.strokeStyle = '#ffffff';
  gc.stroke();
  const matCheck = new THREE.MeshBasicMaterial({ map: comTextura(telaCheck), transparent: true, depthWrite: false });
  const malhaCheck = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.4), matCheck);
  malhaCheck.position.set(0.6, -0.62, D / 2 + 0.06);
  malhaCheck.visible = false;
  tiles[IDX_PBI].malha.add(malhaCheck);

  let SP = 3;
  function ajustar() {
    const w = cont.clientWidth, h = cont.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const visH = Math.max(4.7, 4.5 / camera.aspect);
    camera.position.set(0, 0, visH / (2 * tan));
    camera.updateProjectionMatrix();
    SP = clamp(visH * camera.aspect * 0.42, 2.2, 3.1);
    agendar();
  }
  new ResizeObserver(ajustar).observe(cont);
  ajustar();

  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  const palco = cenaEl.parentElement;
  palco.addEventListener('pointermove', (e) => {
    const r = cenaEl.getBoundingClientRect();
    ptr.tx = clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
    ptr.ty = clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
  });
  palco.addEventListener('pointerleave', () => { ptr.tx = 0; ptr.ty = 0; });

  function render(est, t) {
    const s = t / 1000;
    ptr.x += (ptr.tx - ptr.x) * 0.08;
    ptr.y += (ptr.ty - ptr.y) * 0.08;

    tiles.forEach(({ malha, mat }, i) => {
      const d = i - est.f;
      const ad = Math.abs(d);
      const frente = 1 - clamp(ad);
      const afast = suave(0, 1, ad);
      const brilho = 1 - 0.62 * afast;

      malha.position.set(
        d * SP,
        -0.16 * clamp(ad, 0, 1.5) + (reduzir ? 0 : Math.sin(s * 1.1 + i * 1.7) * 0.07 * (0.4 + frente)),
        -clamp(ad, 0, 2) * 1.3
      );
      malha.rotation.set(
        ptr.y * 0.3 * frente,
        -clamp(d, -1.6, 1.6) * 0.55 + ptr.x * 0.45 * frente,
        d * 0.05
      );
      malha.scale.setScalar(lerp(1, 0.6, afast));
      malha.visible = ad < 2.7;

      // O bloco do Power BI e Fabric escurece quando a certificação aparece
      mat.color.setScalar(i === IDX_PBI ? brilho * (1 - 0.6 * est.b) : brilho);
    });

    const b = est.b;
    malhaSelo.visible = b > 0.001;
    malhaCheck.visible = b > 0.35;
    if (malhaSelo.visible) {
      matSelo.opacity = b;
      matSelo.color.setScalar(1 - 0.62 * suave(0, 1, Math.abs(IDX_PBI - est.f)));
      malhaSelo.scale.setScalar(reduzir ? 1 : 1 + (1 - b) * 0.9);
      malhaSelo.rotation.z = reduzir ? 0 : (1 - b) * 0.45;
    }
    if (malhaCheck.visible) {
      const c = clamp((b - 0.35) / 0.65);
      matCheck.opacity = c;
      matCheck.color.setScalar(1 - 0.62 * suave(0, 1, Math.abs(IDX_PBI - est.f)));
      malhaCheck.scale.setScalar(Math.max(0.001, reduzir ? 1 : easeOutBack(c)));
    }

    renderer.render(scene, camera);
  }

  return { render };
}

carregarThree()
  .then((THREE) => (THREE ? criarCena(THREE) : null))
  .then((c) => {
    if (!c) return;
    cena3d = c;
    cenaEl.classList.remove('sem3d');
    agendar();
  })
  .catch(() => { /* a versão sem 3D continua funcionando */ });

/* ------------------------------------------------------------------ */
/* Idioma inicial                                                      */
/* ------------------------------------------------------------------ */
(function iniciarIdioma() {
  let l = 'pt';
  try {
    const url = new URLSearchParams(window.location.search).get('lang');
    const salvo = localStorage.getItem('lang');
    if (url === 'en' || url === 'pt') l = url;
    else if (salvo === 'en' || salvo === 'pt') l = salvo;
  } catch (e) { /* mantém PT */ }
  aplicarIdioma(l);
})();
