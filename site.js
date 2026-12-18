/* Dr. Arthur Godoi - reformulacao 2026: azul petroleo profundo, prata acetinada e marfim.
   Reaproveita as fotos reais e os links ja presentes em index.html e mantem o quiz de 19 perguntas (quiz19.js). */
(function () {
  var overlay = document.getElementById('quizOverlay');
  var seen = {}, photos = [];
  Array.prototype.forEach.call(document.images, function (img) {
    var s = img.getAttribute('src') || '';
    if (s.indexOf('data:image') === 0 && !seen[s]) { seen[s] = 1; photos.push(s); }
  });
  var heroPhoto = photos[0] || '', doctorPhoto = photos[1] || photos[0] || '';
  var wa = 'https://wa.me/5538999122604?text=Ol%C3%A1%2C%20Dr.%20Arthur.%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20m%C3%A9dica%20de%20restaura%C3%A7%C3%A3o%20capilar.';
  var insta = 'https://www.instagram.com/dr.arthurgodoi/';
  document.title = 'Dr. Arthur Godoi | Restauração Capilar';
  var meta = document.querySelector('meta[name="description"]');
  if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
  meta.content = 'Recupere seu cabelo. Preserve sua identidade. Avaliação médica de restauração capilar com o Dr. Arthur Godoi (CRM/SC 38979), em Itajaí e Balneário Camboriú.';
  var icon = document.querySelector('link[rel="icon"]') || document.createElement('link');
  icon.rel = 'icon';
  icon.href = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#062a33"/><text x="32" y="41" font-family="Georgia,serif" font-size="24" fill="#c7ced1" text-anchor="middle">AG</text></svg>');
  document.head.appendChild(icon);
  var css = [
    'html{scroll-behavior:smooth}',
    'body.ag-site{margin:0;background:#f6f1e7;color:#12333c;font-family:Helvetica,Arial,sans-serif}',
    '.ag-site *{box-sizing:border-box}',
    '.ag-wrap{max-width:1120px;margin:0 auto;padding:0 24px}',
    '.ag-header{position:sticky;top:0;z-index:40;background:rgba(6,42,51,.97);border-bottom:1px solid rgba(199,206,209,.35)}',
    '.ag-nav{display:flex;align-items:center;gap:28px;padding:14px 0}',
    '.ag-brand{display:flex;align-items:center;gap:14px;text-decoration:none;color:#f6f1e7;margin-right:auto}',
    '.ag-mono{display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;border:1px solid #c7ced1;border-radius:50%;font-family:Georgia,serif;font-size:17px;letter-spacing:.08em;color:#e8edee}',
    '.ag-brand b{display:block;font-family:Georgia,serif;font-weight:400;font-size:19px;letter-spacing:.04em}',
    '.ag-brand span{display:block;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:#9fb0b5;margin-top:2px}',
    '.ag-nav a.ag-link{color:#dfe6e8;text-decoration:none;font-size:15px}',
    '.ag-btn{display:inline-block;background:#f6f1e7;color:#062a33;border:1px solid #f6f1e7;border-radius:99px;padding:15px 30px;font-size:16px;font-weight:700;cursor:pointer;text-decoration:none;text-align:center}',
    '.ag-btn-ghost{background:transparent;color:#f6f1e7;border-color:#9fb0b5}',
    '.ag-nav .ag-btn{padding:11px 22px;font-size:15px}',
    '.ag-hero{background:linear-gradient(150deg,#041e26 0%,#062a33 55%,#0a3a45 100%);color:#f6f1e7}',
    '.ag-hero-grid{display:grid;grid-template-columns:1.08fr .92fr;gap:56px;align-items:center;padding:76px 0 84px}',
    '.ag-eyebrow{font-size:12px;letter-spacing:.26em;text-transform:uppercase;color:#c7ced1;margin:0 0 22px}',
    '.ag-hero h1{font-family:Georgia,serif;font-weight:400;font-size:58px;line-height:1.12;margin:0 0 24px;color:#f6f1e7}',
    '.ag-hero h1 em{font-style:italic;color:#c7ced1}',
    '.ag-hero p.ag-lead{font-size:19px;line-height:1.65;color:#dfe6e8;margin:0 0 34px;max-width:540px}',
    '.ag-actions{display:flex;gap:14px;flex-wrap:wrap;align-items:center}',
    '.ag-hero-note{margin:26px 0 0;font-size:14px;color:#9fb0b5}',
    '.ag-photo{border:1px solid rgba(199,206,209,.55);padding:10px;background:rgba(246,241,231,.04)}',
    '.ag-photo img{display:block;width:100%;height:560px;object-fit:cover;object-position:top center}',
    '.ag-section{padding:84px 0}',
    '.ag-section h2{font-family:Georgia,serif;font-weight:400;font-size:40px;line-height:1.2;margin:0 0 18px;color:#062a33}',
    '.ag-section p.ag-intro{font-size:18px;line-height:1.65;color:#40565e;max-width:720px;margin:0 0 44px}',
    '.ag-kicker{font-size:12px;letter-spacing:.26em;text-transform:uppercase;color:#7d929a;margin:0 0 16px}',
    '.ag-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}',
    '.ag-card{background:#fffdf8;border:1px solid #ddd5c4;border-top:3px solid #0a3a45;padding:30px 28px}',
    '.ag-card .ag-num{font-family:Georgia,serif;font-size:30px;color:#9fb0b5;display:block;margin-bottom:14px}',
    '.ag-card h3{font-size:19px;margin:0 0 10px;color:#062a33}',
    '.ag-card p{font-size:16px;line-height:1.6;color:#40565e;margin:0}',
    '.ag-alt{background:#ece5d5}',
    '.ag-doctor{display:grid;grid-template-columns:280px 1fr;gap:48px;align-items:center}',
    '.ag-doctor .ag-photo{border-color:#c7ced1;background:#fffdf8;max-width:280px;width:100%}',
    '.ag-doctor .ag-photo img{height:320px;object-position:center 18%}',
    '.ag-doctor p{font-size:18px;line-height:1.7;color:#40565e;margin:0 0 18px}',
    '.ag-crm{font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:#7d929a}',
    '.ag-cta{background:linear-gradient(150deg,#062a33,#0a3a45);color:#f6f1e7;text-align:center}',
    '.ag-cta h2{color:#f6f1e7}',
    '.ag-cta p.ag-intro{color:#dfe6e8;margin-left:auto;margin-right:auto}',
    '.ag-cta .ag-actions{justify-content:center}',
    '.ag-footer{background:#041e26;color:#9fb0b5;padding:40px 0 48px;font-size:14px;line-height:1.7}',
    '.ag-footer .ag-mono{width:38px;height:38px;font-size:14px;margin-bottom:14px}',
    '.ag-footer a{color:#dfe6e8}',
    '#quizOverlay{background:rgba(4,30,38,.84)!important}',
    '.q19-card{background:#f6f1e7!important;color:#12333c!important;border:1px solid #c7ced1}',
    '.q19-card h2{color:#062a33!important;font-family:Georgia,serif;font-weight:400}',
    '.q19-top,.q19-count,.q19-back,.q19-note{color:#5d737a!important}',
    '.q19-bar{background:#d8dee0!important}.q19-bar i{background:#0a3a45!important}',
    '.q19-opt{border-color:#c7ced1!important;color:#12333c!important;background:#fffdf8!important}',
    '.q19-opt:hover,.q19-opt.sel{border-color:#0a3a45!important;background:#e8eef0!important}',
    '.q19-main{background:#0a3a45!important;color:#f6f1e7!important}',
    '.q19-pause p,.q19-report p,.q19-report li{color:#40565e!important}',
    '.q19-report h3{color:#5d737a!important}',
    '@media(max-width:860px){.ag-hero-grid,.ag-doctor{grid-template-columns:1fr;gap:36px;padding:52px 0 60px}.ag-steps{grid-template-columns:1fr}.ag-hero h1{font-size:40px}.ag-section{padding:60px 0}.ag-section h2{font-size:32px}.ag-photo img{height:420px}.ag-doctor .ag-photo{max-width:230px;margin:0 auto}.ag-doctor .ag-photo img{height:260px}.ag-nav a.ag-link{display:none}.ag-nav .ag-btn{padding:10px 16px;font-size:14px}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var html =
    '<header class="ag-header"><div class="ag-wrap ag-nav">' +
      '<a class="ag-brand" href="#inicio"><span class="ag-mono">AG</span><span><b>Arthur Godoi</b><span>Restauração capilar</span></span></a>' +
      '<a class="ag-link" href="#avaliacao">Avaliação</a><a class="ag-link" href="#tratamento">Tratamento</a><a class="ag-link" href="#medico">O médico</a>' +
      '<button class="ag-btn" type="button" data-open-quiz>Agendar avaliação médica</button>' +
    '</div></header><main>' +
    '<section class="ag-hero" id="inicio"><div class="ag-wrap ag-hero-grid"><div>' +
      '<p class="ag-eyebrow">Restauração capilar · Itajaí e Balneário Camboriú</p>' +
      '<h1>Recupere seu cabelo. <em>Preserve sua identidade.</em></h1>' +
      '<p class="ag-lead">A perda de cabelo muda a forma como você se reconhece no espelho. Aqui, o ponto de partida é você: sua história, seu momento e o que faz sentido para o seu caso — avaliados com calma, sem pressa e sem promessas.</p>' +
      '<div class="ag-actions"><button class="ag-btn" type="button" data-open-quiz>Agendar avaliação médica</button>' +
      '<a class="ag-btn ag-btn-ghost" href="#avaliacao">Como funciona a avaliação</a></div>' +
      '<p class="ag-hero-note">Dr. Arthur Godoi · CRM/SC 38979 · Responda a 19 perguntas rápidas para começar.</p>' +
    '</div><div class="ag-photo"><img src="' + heroPhoto + '" alt="Dr. Arthur Godoi"></div></div></section>' +
    '<section class="ag-section" id="avaliacao"><div class="ag-wrap">' +
      '<p class="ag-kicker">Avaliação</p><h2>Comece por uma avaliação médica</h2>' +
      '<p class="ag-intro">Antes de qualquer indicação, é preciso entender a causa da queda, a evolução do quadro e a sua saúde como um todo. A avaliação organiza esse caminho em três passos simples.</p>' +
      '<div class="ag-steps">' +
        '<div class="ag-card"><span class="ag-num">1</span><h3>Conte a sua história</h3><p>Responda a 19 perguntas sobre a queda, seu histórico de saúde e suas expectativas. Leva cerca de dois minutos e ajuda a preparar a conversa.</p></div>' +
        '<div class="ag-card"><span class="ag-num">2</span><h3>Conversa com o médico</h3><p>Suas respostas são revisadas pelo Dr. Arthur, que avalia o seu caso individualmente e explica as possibilidades com clareza — inclusive quando tratar não é o caminho.</p></div>' +
        '<div class="ag-card"><span class="ag-num">3</span><h3>Plano feito para você</h3><p>Se houver indicação, você recebe um plano proporcional ao seu caso, com etapas, cuidados e acompanhamento definidos desde o início.</p></div>' +
      '</div></div></section>' +
    '<section class="ag-section ag-alt" id="tratamento"><div class="ag-wrap">' +
      '<p class="ag-kicker">Tratamento</p><h2>Um plano desenhado para o seu caso</h2>' +
      '<p class="ag-intro">Não existe um único caminho para todos. O tratamento é definido após o diagnóstico, respeitando a causa da queda, a área doadora, a sua idade e a sua rotina.</p>' +
      '<div class="ag-steps">' +
        '<div class="ag-card"><h3>Diagnóstico da causa</h3><p>Investigar por que o cabelo está caindo vem antes de tratar. É isso que orienta qualquer decisão segura.</p></div>' +
        '<div class="ag-card"><h3>Transplante capilar, quando indicado</h3><p>Para quem tem indicação, o transplante redistribui fios da própria área doadora, com desenho pensado para o seu rosto e para a evolução natural do cabelo.</p></div>' +
        '<div class="ag-card"><h3>Tratamento clínico e acompanhamento</h3><p>Quando o caminho é clínico — ou como complemento ao transplante —, o acompanhamento contínuo ajuda a preservar os fios que você ainda tem.</p></div>' +
      '</div></div></section>' +
    '<section class="ag-section" id="medico"><div class="ag-wrap ag-doctor">' +
      '<div class="ag-photo"><img src="' + doctorPhoto + '" alt="Retrato do Dr. Arthur Godoi"></div><div>' +
      '<p class="ag-kicker">O médico</p><h2>Dr. Arthur Godoi</h2>' +
      '<p class="ag-crm">Médico. CRM/SC 38979.</p>' +
      '<p>Antes de propor qualquer procedimento, eu estudo o seu caso por inteiro: padrão de perda, área doadora, anatomia facial e o que você espera recuperar. Só então definimos, juntos, se o caminho é transplante, tratamento clínico ou aguardar.</p>' +
      '<p>A imagem de um homem fala antes dele. Meu trabalho é fazer com que ela volte a falar a seu favor, com naturalidade.</p>' + '<p class="ag-crm">Itajaí · Balneário Camboriú.</p>' +
      '<p><a href="' + insta + '" target="_blank" rel="noopener">Instagram @dr.arthurgodoi</a></p>' +
      '</div></div></section>' +
    '<section class="ag-section ag-cta" id="agendar"><div class="ag-wrap">' +
      '<p class="ag-kicker">Agendar</p><h2>Dê o primeiro passo, no seu ritmo</h2>' +
      '<p class="ag-intro">Responda às 19 perguntas da avaliação inicial ou fale diretamente pelo WhatsApp. Sem compromisso: o objetivo é entender o seu caso e orientar os próximos passos.</p>' +
      '<div class="ag-actions"><button class="ag-btn" type="button" data-open-quiz>Agendar avaliação médica</button>' +
      '<a class="ag-btn ag-btn-ghost" href="' + wa + '" target="_blank" rel="noopener">Falar no WhatsApp</a></div>' +
    '</div></section></main>' +
    '<footer class="ag-footer"><div class="ag-wrap"><span class="ag-mono">AG</span>' +
      '<p>Dr. Arthur Godoi · CRM/SC 38979 · Restauração capilar em Itajaí e Balneário Camboriú.<br>' +
      '<a href="' + insta + '" target="_blank" rel="noopener">Instagram @dr.arthurgodoi</a> · <a href="' + wa + '" target="_blank" rel="noopener">WhatsApp 38 99912-2604</a></p>' +
      '<p>Conteúdo informativo. Este site não substitui a consulta médica, não promete resultados e não garante desfechos: cada caso é avaliado individualmente, e os resultados variam de pessoa para pessoa.</p>' +
      '<p>© 2026 Dr. Arthur Godoi.</p></div></footer>';
  var holder = document.createElement('div');
  holder.innerHTML = html;
  Array.prototype.slice.call(document.body.childNodes).forEach(function (node) {
    if (node !== overlay) document.body.removeChild(node);
  });
  while (holder.firstChild) document.body.insertBefore(holder.firstChild, overlay);
  document.body.className = 'ag-site';
  document.body.style.overflow = '';
  if (overlay) { overlay.style.display = 'none'; overlay.setAttribute('aria-hidden', 'true'); }
})();
