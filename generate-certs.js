const fs = require('fs');
const path = require('path');

const students = [
  { name: 'Adriano Morais',   slug: 'adriano-morais'   },
  { name: 'Dimas Teixeira',   slug: 'dimas-teixeira'   },
  { name: 'Aida Almeida',     slug: 'aida-almeida'     },
  { name: 'Eva de Matos',     slug: 'eva-de-matos'     },
  { name: 'Simone Beja',      slug: 'simone-beja'      },
  { name: 'Fernando Darcie',  slug: 'fernando-darcie'  },
  { name: 'Rafael Stremel',   slug: 'rafael-stremel'   },
  { name: 'Beatriz Fonseca',  slug: 'beatriz-fonseca'  },
  { name: 'Mauriza Santana',  slug: 'mauriza-santana'  },
  { name: 'Franklin Brandão', slug: 'franklin-brandao' },
  { name: 'Daniele Wall',     slug: 'daniele-wall'     },
  { name: 'Jéssica Costa',    slug: 'jessica-costa'    },
  { name: 'Samara Lopes',     slug: 'samara-lopes'     },
  { name: 'Thalia Mendonça',  slug: 'thalia-mendonca'  },
];

const template = ({ name, slug }) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Certificado — ${name} · Mentoria Atômica</title>

<!-- OpenGraph (LinkedIn preview) -->
<meta property="og:type"        content="website">
<meta property="og:title"       content="Certificado de Conclusão — ${name}">
<meta property="og:description" content="${name} concluiu com êxito a Mentoria Atômica — IA para Estratégia e Criação de Conteúdo.">
<meta property="og:image"       content="../project/uploads/seal-mentoria.png">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Caprasimo&family=Fontdiner+Swanky&family=Jost:wght@300;400;500;600&family=Lobster&family=Oswald:wght@400;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js"></script>
<style>
  :root {
    --creme-100:    #FCF9F2;
    --creme-300:    #E5DBC7;
    --gunmetal-300: #A9A9A9;
    --gunmetal-500: #686868;
    --gunmetal-700: #3D3D3D;
    --gunmetal-900: #1B1B1B;
    --ciano-300:    #A8DEE0;
    --ciano-500:    #67BBC0;
    --ciano-700:    #008C94;
    --amarelo-500:  #FCCA29;
  }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background:
      #67BBC0
      url('../project/uploads/wallpaper-atomica.png')
      center center / 100vh 100vh repeat;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px 32px 48px;
    gap: 20px;
    font-family: 'Jost', sans-serif;
  }

  /* ── Action bar ── */
  .action-bar {
    width: 1050px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    background: var(--gunmetal-900);
    border: 2px solid var(--amarelo-500);
    border-radius: 12px;
    padding: 10px 20px;
    box-shadow: 4px 4px 0px var(--amarelo-500);
  }
  .bar-left {
    font-family: 'Oswald', sans-serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 1.5px;
    color: var(--creme-100);
  }
  .bar-left a {
    color: var(--ciano-300);
    text-decoration: none;
    letter-spacing: 1px;
    font-size: 12px;
    font-weight: 400;
  }
  .bar-left a:hover { text-decoration: underline; }
  .bar-actions { display: flex; align-items: center; gap: 10px; }

  .btn-print {
    font-family: 'Oswald', sans-serif;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--gunmetal-900);
    background: var(--creme-300);
    border: none;
    border-radius: 6px;
    padding: 6px 16px;
    cursor: pointer;
    transition: opacity 0.15s;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .btn-print:hover { opacity: 0.8; }

  .btn-linkedin {
    font-family: 'Oswald', sans-serif;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--creme-100);
    background: #0A66C2;
    border: none;
    border-radius: 6px;
    padding: 6px 16px;
    cursor: pointer;
    transition: opacity 0.15s;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .btn-linkedin:hover { opacity: 0.88; }
  .btn-linkedin:disabled { opacity: 0.5; cursor: wait; }

  /* ── Toast ── */
  .toast {
    position: fixed;
    bottom: 28px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--gunmetal-900);
    color: var(--creme-100);
    padding: 13px 22px;
    border-radius: 10px;
    border: 2px solid var(--amarelo-500);
    font-family: 'Jost', sans-serif;
    font-size: 13px;
    line-height: 1.5;
    text-align: center;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.25s;
    z-index: 999;
    max-width: 480px;
    white-space: normal;
    box-shadow: 4px 4px 0px var(--amarelo-500);
  }
  .toast.show { opacity: 1; }

  /* ── Certificate ── */
  .cert {
    width: 1050px;
    background-color: var(--creme-100);
    border: 3px solid var(--amarelo-500);
    border-radius: 16px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    position: relative;
    box-shadow: 8px 8px 0px var(--amarelo-500);
  }
  .cert-paper {
    position: absolute;
    inset: 0;
    overflow: hidden;
    z-index: 0;
    border-radius: 14px;
    pointer-events: none;
  }
  .cert-paper img {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%) rotate(90deg);
    height: 1100px;
    width: auto;
    max-width: none;
    opacity: 0.55;
  }
  .stripe {
    height: 10px;
    flex-shrink: 0;
    background: repeating-linear-gradient(90deg,
      #FCCA29 0, #FCCA29 40px, #67BBC0 40px, #67BBC0 80px, #1B1B1B 80px, #1B1B1B 120px);
  }
  .stripe.bottom {
    background: repeating-linear-gradient(90deg,
      #1B1B1B 0, #1B1B1B 40px, #67BBC0 40px, #67BBC0 80px, #FCCA29 80px, #FCCA29 120px);
  }
  .content {
    flex: 1;
    position: relative;
    z-index: 2;
    padding: 28px 52px 22px;
    display: flex;
    flex-direction: column;
  }
  .header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }
  .logo { height: 34px; opacity: 0.82; }
  .cert-label { text-align: center; }
  .cert-overline {
    font-family: 'Oswald', sans-serif;
    font-size: 9.5px;
    font-weight: 700;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: var(--gunmetal-500);
  }
  .cert-title {
    font-family: 'Caprasimo', serif;
    font-size: 19px;
    color: var(--gunmetal-900);
    margin-top: 2px;
  }
  .header-spacer { width: 34px; }
  hr {
    border: none;
    border-top: 1px solid var(--creme-300);
    margin: 0 0 16px;
  }
  .central {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 5px;
    margin-bottom: 16px;
  }
  .certify-intro {
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--gunmetal-500);
    font-weight: 500;
  }
  .name-highlight {
    position: relative;
    display: inline-block;
    padding: 6px 28px 8px 22px;
    margin: 2px 0 4px;
  }
  .name-highlight::before {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--amarelo-500);
    clip-path: polygon(4% 0%, 97% 3%, 100% 82%, 96% 100%, 2% 97%, 0% 18%);
  }
  .student-name {
    position: relative;
    z-index: 1;
    font-family: 'Caprasimo', serif;
    font-size: 26px;
    color: var(--gunmetal-900);
    line-height: 1.1;
  }
  .course-concluded {
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    color: var(--gunmetal-500);
    letter-spacing: 1px;
    white-space: nowrap;
  }
  .seal-img {
    width: 170px;
    height: 170px;
    object-fit: contain;
    display: block;
    margin: 2px auto 8px;
  }
  .course-name {
    font-family: 'Fontdiner Swanky', cursive;
    font-size: 50px;
    color: var(--gunmetal-900);
    line-height: 1.0;
    text-shadow: 4px 4px 0px var(--ciano-300);
  }
  .course-subtitle {
    font-family: 'Oswald', sans-serif;
    font-size: 15px;
    font-weight: 600;
    color: var(--gunmetal-700);
    letter-spacing: 2.5px;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .lower-intro {
    font-family: 'Jost', sans-serif;
    font-size: 11.5px;
    color: var(--gunmetal-700);
    line-height: 1.6;
    border-top: 1px solid var(--creme-300);
    padding-top: 12px;
    margin-bottom: 12px;
  }
  .lower-intro strong { color: var(--gunmetal-900); font-weight: 600; }
  .lower {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 0 28px;
    margin-bottom: 14px;
  }
  .col {
    font-family: 'Jost', sans-serif;
    font-size: 11.5px;
    line-height: 1.55;
    color: var(--gunmetal-700);
  }
  .col strong { color: var(--gunmetal-900); font-weight: 600; }
  .col .skill-title { display: block; margin-bottom: 2px; }
  .col .arrow { color: var(--ciano-700); font-weight: 700; margin-right: 3px; }
  .col .overline {
    font-family: 'Oswald', sans-serif;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--gunmetal-300);
    display: block;
    margin-bottom: 6px;
  }
  .signature-strip {
    border-top: 1px solid var(--creme-300);
    padding-top: 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .sig-inner { display: flex; align-items: center; gap: 12px; }
  .sig-photo {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid var(--gunmetal-900);
    flex-shrink: 0;
  }
  .sig-name {
    font-family: 'Lobster', cursive;
    font-size: 26px;
    color: var(--gunmetal-900);
    line-height: 1.3;
    white-space: nowrap;
  }
  .sig-role {
    font-family: 'Jost', sans-serif;
    font-size: 10.5px;
    color: var(--gunmetal-500);
    margin-top: 2px;
    white-space: nowrap;
  }
  .sig-location {
    font-family: 'Jost', sans-serif;
    font-size: 10.5px;
    color: var(--gunmetal-500);
    text-align: right;
    line-height: 1.65;
    white-space: nowrap;
  }

  @media print {
    .action-bar, .toast { display: none !important; }
    body { background: white !important; padding: 0 !important; display: block !important; }
    .cert { border: none; box-shadow: none; border-radius: 0; width: 100%; }
  }
</style>
</head>
<body>

<div class="action-bar">
  <div class="bar-left">
    ${name}
    &nbsp;·&nbsp;
    <a href="../Certificado Mentoria Atomica.html">← Todos os certificados</a>
  </div>
  <div class="bar-actions">
    <button class="btn-print" onclick="window.print()">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="6 9 6 2 18 2 18 9"/>
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
        <rect x="6" y="14" width="12" height="8"/>
      </svg>
      Imprimir / PDF
    </button>
    <button class="btn-linkedin" id="btn-linkedin" onclick="shareLinkedIn()">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
      Compartilhar no LinkedIn
    </button>
  </div>
</div>

<div class="cert" id="cert">
  <div class="cert-paper">
    <img src="../project/uploads/pulp-paper-bg.png" alt="">
  </div>
  <div class="stripe"></div>
  <div class="content">
    <div class="header-row">
      <img src="../project/assets/logo-atomica-preta-sem-fundo.png" alt="Atomica" class="logo">
      <div class="cert-label">
        <div class="cert-overline">Documento Oficial</div>
        <div class="cert-title">Certificado de Conclusão</div>
      </div>
      <div class="header-spacer"></div>
    </div>
    <hr>
    <div class="central">
      <div class="certify-intro">Certificamos que</div>
      <div class="name-highlight">
        <div class="student-name">${name}</div>
      </div>
      <div class="course-concluded">concluiu com êxito a</div>
      <img src="../project/uploads/seal-mentoria.png" alt="Selo — Mentoria Atômica" class="seal-img">
      <div class="course-name">Mentoria Atômica</div>
      <div class="course-subtitle">IA para Estratégia e Criação de Conteúdo</div>
    </div>
    <div class="lower-intro">
      Ao longo de <strong>20 horas</strong> de formação prática e imersiva, realizadas entre
      <strong>16 de março e 14 de abril de 2026</strong>, o(a) participante comprovou domínio em:
    </div>
    <div class="lower">
      <div class="col">
        <span class="overline">Competência I</span>
        <strong class="skill-title"><span class="arrow">→</span>Engenharia de Prompt e de Contexto</strong>
        Estruturação de instruções para extrair o melhor da IA em diferentes cenários de marketing e criação.
      </div>
      <div class="col">
        <span class="overline">Competência II</span>
        <strong class="skill-title"><span class="arrow">→</span>ChatGPT, Gemini, NotebookLM e Claude</strong>
        Capacidades, limitações e aplicações estratégicas de cada plataforma.
      </div>
      <div class="col">
        <span class="overline">Competência III</span>
        <strong class="skill-title"><span class="arrow">→</span>Deep Research e Projects/Gems</strong>
        Uso avançado de pesquisa profunda e criação de ambientes personalizados para automatizar tarefas recorrentes.
      </div>
    </div>
    <div class="signature-strip">
      <div class="sig-inner">
        <img src="../project/uploads/pedro-armbrust.png" alt="Pedro Armbrust" class="sig-photo">
        <div>
          <div class="sig-name">Pedro Armbrust</div>
          <div class="sig-role">Mentor · Especialista em AI Marketing</div>
        </div>
      </div>
      <div class="sig-location">Lisboa, Portugal · 14 de abril de 2026</div>
    </div>
  </div>
  <div class="stripe bottom"></div>
</div>

<div class="toast" id="toast"></div>

<script>
  function showToast(msg, duration = 5000) {
    const t = document.getElementById('toast');
    t.innerHTML = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), duration);
  }

  async function shareLinkedIn() {
    const btn = document.getElementById('btn-linkedin');
    btn.disabled = true;
    btn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> A gerar imagem…';

    try {
      const cert = document.getElementById('cert');
      const canvas = await html2canvas(cert, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
      });

      // Download PNG
      const link = document.createElement('a');
      link.download = 'Certificado-${name.replace(/\\s+/g, '-')}-Mentoria-Atomica.png';
      link.href = canvas.toDataURL('image/png');
      link.click();

      // Open LinkedIn compose
      const text = encodeURIComponent(
        'Concluí com êxito a Mentoria Atômica — IA para Estratégia e Criação de Conteúdo! ✅\\n\\n' +
        'Ao longo de 20 horas de formação prática e imersiva com Pedro Armbrust, desenvolvi competências em:\\n' +
        '→ Engenharia de Prompt e de Contexto\\n' +
        '→ ChatGPT, Gemini, NotebookLM e Claude\\n' +
        '→ Deep Research e Projects/Gems\\n\\n' +
        '#MentoriaAtômica #InteligênciaArtificial #AIMarketing #MarketingDigital'
      );
      setTimeout(() => {
        window.open('https://www.linkedin.com/feed/?shareActive=true&text=' + text, '_blank');
      }, 400);

      showToast('📎 Imagem baixada!<br>No LinkedIn, clique em <strong>"Adicionar um documento"</strong> (ícone de clipe) e anexe o ficheiro.');
    } catch (err) {
      showToast('⚠️ Erro ao gerar a imagem. Tente usar <strong>Imprimir / PDF</strong> e partilhe o PDF.');
      console.error(err);
    }

    btn.disabled = false;
    btn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> Compartilhar no LinkedIn';
  }
</script>
</body>
</html>`;

fs.mkdirSync(path.join(__dirname, 'certificados'), { recursive: true });

students.forEach(student => {
  const html = template(student);
  const filePath = path.join(__dirname, 'certificados', `${student.slug}.html`);
  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`✓ ${student.slug}.html`);
});

console.log(`\n✅ ${students.length} certificados gerados em /certificados/`);
