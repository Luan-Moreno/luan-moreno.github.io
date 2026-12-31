const LOGO = {
  "pg": "logos/postgresql.svg",
  "pbi": "logos/powerbi.svg",
  "fabric": "logos/fabric.svg",
  "py": "logos/python.svg",
  "xl": "logos/excel.svg",
  "cc": "logos/claude-code.svg",
  "selo": "pl-300-insignia.png",
  "selo2": "dp-600-insignia.png"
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

// Logos (cada imagem existe uma única vez no arquivo)
$$('[data-logo]').forEach((el) => { el.src = LOGO[el.dataset.logo]; });

/* ------------------------------------------------------------------ */
/* Idioma (PT é o texto que já está no HTML; EN e ES ficam aqui)       */
/* ------------------------------------------------------------------ */
const EN = {
  titulo: 'Luan Moreno | Data Analyst',
  nome_cargo: 'Luan Moreno, Data Analyst',
  meta_desc: 'Data Analyst with a Computer Science degree, focused on data modeling, ETL/ELT and semantic models in Power BI and Microsoft Fabric.',
  menu_aria: 'Sections',
  menu_sobre: 'About',
  menu_hab: 'Skills',
  menu_proj: 'Projects',
  menu_exp: 'Experience',
  menu_contato: 'Contact',
  foto_alt: 'Portrait of Luan Moreno',
  frase_a: 'Data in.',
  frase_b: 'Answers out.',
  ver_projetos: 'View projects',
  hero_p1: 'Computer Science graduate from FEI. I work with data modeling, transformation (ETL/ELT) and semantic models in Power BI and Microsoft Fabric.',
  hero_p2: 'I worked in data consulting for clients across different industries, from requirements gathering to keeping dashboards running in production, and I use AI day to day to speed up development.',
  hab_titulo: 'Technical skills',
  sql_p: 'Queries, modeling and ETL/ELT in PostgreSQL, SQL Server and MySQL.',
  pbi_t: 'Power BI and Fabric',
  pbi_p: 'Semantic models, DAX and support of reports in production. In Fabric, workspace organization and governance practices.',
  selo_txt: 'Microsoft PL-300 certification, Power BI Data Analyst Associate',
  selo2_txt: 'Microsoft DP-600 certification, Fabric Analytics Engineer Associate',
  py_p: 'Extraction, cleaning and consolidation of data in many formats, and report automation.',
  xl_p: 'Data cleaning and consolidation, and analysis for consulting projects.',
  cc_t: 'AI with Claude Code',
  cc_p: 'Generative AI day to day to speed up the development and maintenance of BI projects.',
  guia_aria: 'Jump to a technology',
  proj_sub: "Three new projects under construction. Code, documentation and videos go to GitHub as each stage is done.",
  em_dev: "In progress",
  proj_titulo: 'Projects',
  p1_t: "Peak season at the airports",
  p1_d: "Data warehouse in Fabric with public data from ANAC, Brazil's civil aviation agency: SQL procedures, history with SCD type 2 and layered security (RLS, CLS, OLS and dynamic data masking). In Power BI, a 3D globe with the busiest peak-season routes.",
  p2_t: "From the field to the mill",
  p2_d: "Simulated telemetry from sugarcane harvesters and the mill streaming in real time through Eventstream, KQL queries in the Eventhouse, a live dashboard and automatic alerts with Activator.",
  p3_t: "Carnival on the highways",
  p3_d: "Lakehouse in Databricks with a medallion architecture (Bronze, Silver and Gold) on accident data from PRF, Brazil's federal highway police: PySpark, Delta Lake, Unity Catalog and Jobs, ending in a 3D map.",
  ver_github: "Follow on GitHub",
  exp_titulo: 'Professional experience',
  dr_data: 'Jul 2026 to Dec 2026',
  dr_cargo: 'Data Analyst, data consulting',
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
  am1: 'I extracted, cleaned and consolidated datasets in several formats (contracts, structured files and JSON) with SQL, Python and Excel, using GCP resources, on consulting projects for retail and industry in Latin America.',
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
const ES = {
  titulo: 'Luan Moreno | Analista de Datos',
  nome_cargo: 'Luan Moreno, Analista de Datos',
  meta_desc: 'Analista de Datos graduado en Ciencias de la Computación, enfocado en modelado de datos, ETL/ELT y modelos semánticos en Power BI y Microsoft Fabric.',
  menu_aria: 'Secciones',
  menu_sobre: 'Sobre mí',
  menu_hab: 'Habilidades',
  menu_proj: 'Proyectos',
  menu_exp: 'Experiencia',
  menu_contato: 'Contacto',
  foto_alt: 'Retrato de Luan Moreno',
  frase_a: 'Entran datos.',
  frase_b: 'Salen respuestas.',
  ver_projetos: 'Ver proyectos',
  hero_p1: 'Graduado en Ciencias de la Computación por la FEI, trabajo con modelado de datos, transformación (ETL/ELT) y modelos semánticos en Power BI y Microsoft Fabric.',
  hero_p2: 'Trabajé en consultoría de datos para clientes de distintos sectores, desde el levantamiento de requisitos hasta el soporte de dashboards en producción, y uso IA en el día a día para acelerar el desarrollo.',
  hab_titulo: 'Habilidades técnicas',
  sql_p: 'Consultas, modelado y ETL/ELT en PostgreSQL, SQL Server y MySQL.',
  pbi_t: 'Power BI y Fabric',
  pbi_p: 'Modelos semánticos, DAX y soporte de informes en producción. En Fabric, organización de workspaces y prácticas de gobernanza.',
  selo_txt: 'Certificación Microsoft PL-300, Power BI Data Analyst Associate',
  selo2_txt: 'Certificación Microsoft DP-600, Fabric Analytics Engineer Associate',
  py_p: 'Extracción, limpieza y consolidación de datos en varios formatos, y automatización de informes.',
  xl_p: 'Limpieza y consolidación de datos y análisis para proyectos de consultoría.',
  cc_t: 'IA con Claude Code',
  cc_p: 'IA generativa en el día a día para agilizar el desarrollo y el mantenimiento de los proyectos de BI.',
  guia_aria: 'Ir a una tecnología',
  proj_sub: "Tres proyectos nuevos en construcción. El código, la documentación y los videos se publican en GitHub a medida que cada etapa está lista.",
  em_dev: "En desarrollo",
  proj_titulo: 'Proyectos',
  p1_t: "Temporada alta en los aeropuertos",
  p1_d: "Data warehouse en Fabric con datos públicos de la ANAC, la agencia de aviación civil de Brasil: procedures en SQL, histórico con SCD tipo 2 y seguridad por capas (RLS, CLS, OLS y enmascaramiento dinámico). En Power BI, un globo 3D con las rutas más concurridas de la temporada alta.",
  p2_t: "Del campo al ingenio",
  p2_d: "Telemetría simulada de cosechadoras de caña y del ingenio llegando en tiempo real por Eventstream, consultas en KQL en el Eventhouse, panel en vivo y alertas automáticas con Activator.",
  p3_t: "Carnaval en las carreteras",
  p3_d: "Lakehouse en Databricks con arquitectura medallón (Bronze, Silver y Gold) sobre los accidentes de la PRF, la policía federal de carreteras de Brasil: PySpark, Delta Lake, Unity Catalog y Jobs, con un mapa 3D al final.",
  ver_github: "Seguir en GitHub",
  exp_titulo: 'Experiencia profesional',
  ab_data: 'Presente',
  ab_t: '¡Tu empresa puede estar aquí!',
  ab_cargo: 'Disponible para nuevas oportunidades en datos, en remoto o en Ribeirão Preto, Brasil.',
  ab_link: 'Hablemos',
  dr_data: 'Jul 2026 a dic 2026',
  dr_cargo: 'Analista de Datos, consultoría de datos',
  dr1: 'Trabajé directamente con clientes en el levantamiento de requisitos, traduciendo necesidades de negocio en soluciones analíticas.',
  dr2: 'Desarrollé soluciones en Power BI para distintos clientes, usando IA para agilizar el desarrollo y el mantenimiento de los proyectos.',
  dr3: 'Realicé el modelado y la optimización de modelos semánticos, mejorando la organización, el rendimiento y la integración de datos de distintas fuentes.',
  dr4: 'Me encargué del soporte de informes en producción: actualizaciones, control de accesos, investigación de inconsistencias y resolución de problemas.',
  dr5: 'Trabajé en Microsoft Fabric, contribuyendo a la organización de los workspaces y a las prácticas de gobernanza.',
  dr6: 'Automaticé el control de fletes de un cliente en Power BI, eliminando <span class="contador" data-alvo="60" data-prefixo="+" data-sufixo="">+60</span> horas mensuales de trabajo manual.',
  mini2_aria: 'Trabajo manual en el control de fletes: más de 60 horas al mes antes, casi cero después',
  mini2_leg: 'Horas mensuales de trabajo manual en el control de fletes',
  am_data: 'Dic 2024 a jul 2025',
  am_cargo: 'Becario en Datos e IA',
  am1: 'Extraje, limpié y consolidé datos en diversos formatos (contratos, archivos estructurados y JSON) con SQL, Python y Excel, con apoyo de recursos de GCP, en proyectos de consultoría para retail e industria en América Latina.',
  am2: 'Desarrollé dashboards interactivos en Power BI y presentaciones ejecutivas en PowerPoint para stakeholders y clientes.',
  am3: 'Realicé análisis de SEO y CRO que aumentaron un <span class="contador" data-alvo="21">21%</span> la conversión de compra de un sitio de retail en 1 mes.',
  mini_aria: 'Conversión de compra: índice 100 antes y 121 después',
  mini_antes: 'Antes',
  mini_depois: 'Después',
  mini_leg: 'Conversión de compra del sitio de retail, índice base 100',
  edu_titulo: 'Formación',
  aba_fei_data: '2022 a 2025',
  fei_curso: 'Grado en Ciencias de la Computación',
  aba_alura_data: 'Complementaria',
  alura_sub: 'Formación práctica en Data Science',
  alura_cursos: 'cursos',
  alura_horas: 'horas',
  chip_modelagem: 'Modelado de datos',
  chip_estatistica: 'Estadística',
  aba_ing_data: 'Idiomas',
  ing_t: 'Inglés B2',
  ing_sub: 'Certificado TOEFL',
  cefr_leg: 'Nivel B2 del MCER, usuario independiente',
  contato_titulo: 'Contacto',
  contato_txt: 'Para propuestas de trabajo, ideas o una conversación sobre proyectos de datos, escríbeme.',
  copiar: 'Copiar e-mail',
  rotulo_cv: 'Currículum',
  ct_linkedin: 'Trayectoria profesional',
  ct_github: 'Proyectos de Power BI y ciencia de datos',
  ct_cv: 'Versión completa en PDF'
};
const TRAD = { en: EN, es: ES };

const EXTRA = {
  pt: { copiado: 'Copiado', claro: 'Mudar para o tema claro', escuro: 'Mudar para o tema escuro' },
  en: { copiado: 'Copied', claro: 'Switch to light theme', escuro: 'Switch to dark theme' },
  es: { copiado: 'Copiado', claro: 'Cambiar al tema claro', escuro: 'Cambiar al tema oscuro' }
};

const PT = {};
const PTA = {};
const paresAttr = (el) => el.dataset.i18nAttrs.split(';').map((s) => s.split('='));
$$('[data-i18n]').forEach((el) => { PT[el.dataset.i18n] = el.innerHTML; });
$$('[data-i18n-attrs]').forEach((el) => paresAttr(el).forEach(([a, k]) => { PTA[k] = el.getAttribute(a); }));

const botoesIdioma = $$('.idioma button');
let idioma = 'pt';

function aplicarIdioma(l) {
  idioma = l;
  const dic = TRAD[l] || {};
  $$('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    el.innerHTML = dic[k] !== undefined ? dic[k] : PT[k];
  });
  $$('[data-i18n-attrs]').forEach((el) => paresAttr(el).forEach(([a, k]) => {
    el.setAttribute(a, dic[k] !== undefined ? dic[k] : PTA[k]);
  }));
  // Currículo: cada idioma abre o PDF na própria língua (data-href-en / data-href-es)
  $$('[data-href-en]').forEach((a) => {
    if (!a.dataset.hrefPt) a.dataset.hrefPt = a.getAttribute('href');
    const alvo = l === 'pt' ? a.dataset.hrefPt : (a.dataset[l === 'es' ? 'hrefEs' : 'hrefEn'] || a.dataset.hrefEn);
    a.setAttribute('href', alvo);
  });
  document.documentElement.lang = { pt: 'pt-BR', en: 'en', es: 'es' }[l];
  botoesIdioma.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  try { localStorage.setItem('lang', l); } catch (e) { /* sem armazenamento */ }
  rotularTema();
  medir();
}

/* ------------------------------------------------------------------ */
/* Tema: escuro é o padrão; o claro fica salvo no navegador            */
/* ------------------------------------------------------------------ */
const raiz = document.documentElement;
const btnTema = $('.tema');
const corTema = $('meta[name="theme-color"]');

function rotularTema() {
  const claro = raiz.dataset.tema === 'claro';
  const texto = EXTRA[idioma][claro ? 'escuro' : 'claro'];
  btnTema.setAttribute('aria-label', texto);
  btnTema.title = texto;
  corTema.content = claro ? '#ffffff' : '#000000';
}

btnTema.addEventListener('click', () => {
  const claro = raiz.dataset.tema !== 'claro';
  if (claro) raiz.dataset.tema = 'claro';
  else delete raiz.dataset.tema;
  try { localStorage.setItem('tema', claro ? 'claro' : 'escuro'); } catch (e) { /* sem armazenamento */ }
  rotularTema();
});

botoesIdioma.forEach((b) => b.addEventListener('click', () => aplicarIdioma(b.dataset.lang)));

/* ------------------------------------------------------------------ */
/* Elementos                                                           */
/* ------------------------------------------------------------------ */
const progresso = $('.progresso');
const links = $$('.menu a');
const secoes = ['sobre', 'habilidades', 'projetos', 'experiencia', 'formacao', 'contato'].map((id) => document.getElementById(id));

const trilho = $('#foco-trilho');
const paineis = $$('.foco-painel');
const guia = $$('.foco-guia button');
const itens = $$('.cena-item');
const selos = $$('.cena-selo'); // PL-300 e DP-600, lado a lado
const N = paineis.length;
const IDX_PBI = 2; // posição do bloco Power BI e Fabric (recebe as insígnias da PL-300 e da DP-600)
const PAUSA = 1.5; // rolagem extra parada no Power BI, para a insígnia entrar com calma
const PASSOS = N - 1 + PAUSA;

const hTrilho = $('#h-trilho');
const hPista = $('#h-pista');
const hPalco = $('.h-palco');
const hBarra = $('.h-barra .cheia');
const projetos = $$('.projeto');

const lt = $('#lt');
const empregosLt = $$('.lt .emprego');

/* ------------------------------------------------------------------ */
/* Estado e laço de animação                                           */
/* ------------------------------------------------------------------ */
const FIM_PALCO = 0.9; // fração da rolagem em que a última tecnologia chega ao centro
const estado = { ps: 0, f: 0, b: 0, primeira: true };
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

// Cada tecnologia fica parada no centro antes de passar para a próxima.
// No Power BI há uma pausa maior: primeiro os logos, depois a insígnia.
function calcularFoco(p) {
  const u = clamp(p / FIM_PALCO) * PASSOS;
  const lin = u <= IDX_PBI ? u : Math.max(IDX_PBI, u - PAUSA);
  const i = Math.min(Math.floor(lin), N - 2);
  const b = suave(0.15, 0.7, (u - IDX_PBI) / PAUSA);
  return { b, f: i + suave(0.2, 0.8, lin - i) };
}

function frame(t) {
  pendente = false;
  const dt = Math.min((t - ultimoT) / 1000 || 0.016, 0.05);
  ultimoT = t;
  const y = window.scrollY;
  const vh = window.innerHeight;
  const doc = document.documentElement;

  progresso.style.setProperty('--prog', clamp(y / Math.max(1, doc.scrollHeight - vh)).toFixed(4));

  // Palco de habilidades
  const r = trilho.getBoundingClientRect();
  const p = clamp(-r.top / Math.max(1, r.height - vh));
  if (reduzir || estado.primeira) estado.ps = p;
  else estado.ps += (p - estado.ps) * (1 - Math.exp(-dt * 8));
  if (Math.abs(p - estado.ps) < 0.0005) estado.ps = p;
  estado.primeira = false;

  const { b: certificacao, f } = calcularFoco(estado.ps);
  estado.f = f;
  estado.b = certificacao;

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
      paineis.forEach((el, j) => el.classList.toggle('atual', j === ativo));
    }

    // Logos planos: o atual no centro, os vizinhos menores e apagados.
    // No Power BI e Fabric, os logos dão lugar às insígnias da PL-300 e da DP-600.
    const passo = itens[0].offsetWidth * 0.88; // mesma distância para os logos e para a insígnia
    itens.forEach((el, j) => {
      const d = j - f;
      const ad = Math.abs(d);
      const perto = suave(0, 1, ad);
      const esc = lerp(1, 0.5, perto);
      const op = lerp(1, 0.3, perto) * (1 - clamp(ad - 1.4));
      const tr = `translate(-50%, -50%) translateX(${(d * passo).toFixed(1)}px)`;
      const b = j === IDX_PBI ? estado.b : 0;
      el.style.transform = `${tr} scale(${(esc * (1 - 0.1 * b)).toFixed(3)})`;
      el.style.opacity = (op * (1 - b)).toFixed(3);
      if (j === IDX_PBI) {
        // A segunda insígnia entra um pouco depois da primeira
        selos.forEach((s, k) => {
          const bk = k === 0 ? b : clamp((b - 0.3) / 0.7);
          const lado = selos.length > 1 ? (k === 0 ? -56 : 56) : 0;
          s.style.transform = `${tr} translateX(${lado}%) scale(${(esc * (0.9 + 0.1 * bk)).toFixed(3)})`;
          s.style.opacity = (op * bk).toFixed(3);
          s.style.visibility = op * bk > 0.001 ? 'visible' : 'hidden';
        });
      }
    });
  }

  // Projetos: rolagem horizontal guiada pela vertical
  if (!reduzir) {
    const hr = hTrilho.getBoundingClientRect();
    const tot = hr.height - vh;
    const hp = tot > 0 ? clamp(-hr.top / tot) : 0;
    hPista.style.transform = `translate3d(${(-hp * hExtra).toFixed(1)}px, 0, 0)`;
    hBarra.style.strokeDashoffset = (1 - hp).toFixed(4);
    hPalco.style.backgroundPositionX = `${(18 - hp * hExtra).toFixed(1)}px`; // o quadro anda junto com os cartões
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
  if (suavizando) agendar();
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
/* Traço à mão: contorno dos cartões e linha do tempo                  */
/* ------------------------------------------------------------------ */
function sorteio(semente) {
  let s = semente * 7919 + 13;
  return (v) => { s = (s * 16807) % 2147483647; return (s / 2147483647 - 0.5) * 2 * v; };
}

function contorno(w, h, j) {
  const r = 14;
  let d = '';
  for (let volta = 0; volta < 2; volta++) {
    const p = (x, y, f = 1.3) => `${(x + j(f)).toFixed(1)} ${(y + j(f)).toFixed(1)}`;
    d += `M${p(r, 0)}Q${p(w / 2, 0, 2.6)} ${p(w - r, 0)}Q${p(w, 0)} ${p(w, r)}`
      + `Q${p(w, h / 2, 2.6)} ${p(w, h - r)}Q${p(w, h)} ${p(w - r, h)}`
      + `Q${p(w / 2, h, 2.6)} ${p(r, h)}Q${p(0, h)} ${p(0, h - r)}`
      + `Q${p(0, h / 2, 2.6)} ${p(0, r)}Q${p(0, 0)} ${p(r + 3, 0)}`;
  }
  return d;
}

function riscoVertical(h, j) {
  let d = 'M4 0';
  const n = Math.max(2, Math.round(h / 90));
  for (let i = 1; i <= n; i++) d += `Q${(4 + j(2.4)).toFixed(1)} ${(h * (i - 0.5) / n).toFixed(1)} ${(4 + j(1)).toFixed(1)} ${(h * i / n).toFixed(1)}`;
  return d;
}

const ltLinha = $('.lt-linha');
const observadorTraco = new ResizeObserver((entradas) => entradas.forEach(({ target: el }) => {
  if (el === lt) {
    const d = riscoVertical(ltLinha.clientHeight, sorteio(5));
    $$('path', ltLinha).forEach((c) => c.setAttribute('d', d));
  } else {
    $('.traco path', el).setAttribute('d', contorno(el.offsetWidth, el.offsetHeight, sorteio(Number(el.dataset.semente))));
  }
}));
$$('.rabisco').forEach((el, i) => {
  el.dataset.semente = i + 1;
  el.insertAdjacentHTML('beforeend', '<svg class="traco" aria-hidden="true"><path/></svg>');
  observadorTraco.observe(el);
});
observadorTraco.observe(lt);

/* ------------------------------------------------------------------ */
/* Guia: ir direto para uma tecnologia                                 */
/* ------------------------------------------------------------------ */
guia.forEach((b, i) => {
  b.addEventListener('click', () => {
    const r = trilho.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    const p = FIM_PALCO * ((i > IDX_PBI ? i + PAUSA : i) / PASSOS);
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
    estado.primeira = true; // o palco assume a nova posição sem animar o caminho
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
    rotulo.innerHTML = (TRAD[idioma] && TRAD[idioma].copiar) || PT.copiar;
    btnCopiar.classList.remove('feito');
  }, 1800);
});

/* ------------------------------------------------------------------ */
/* Idioma inicial                                                      */
/* ------------------------------------------------------------------ */
(function iniciarIdioma() {
  let l = 'pt';
  try {
    const url = new URLSearchParams(window.location.search).get('lang');
    const salvo = localStorage.getItem('lang');
    const validos = ['pt', 'en', 'es'];
    if (validos.includes(url)) l = url;
    else if (validos.includes(salvo)) l = salvo;
  } catch (e) { /* mantém PT */ }
  aplicarIdioma(l);
})();
