var s=document.createElement('script');s.src='site.js';document.head.appendChild(s);
(function () {
  var qs = [
    ['Qual é a sua faixa de idade?', ['Até 25 anos', '26 a 35 anos', '36 a 45 anos', '46 a 55 anos', 'Mais de 55 anos'], 'Idade'],
    ['Qual região mais incomoda você hoje?', ['Entradas', 'Linha frontal', 'Topo / coroa', 'Rarefação difusa', 'Mais de uma região'], 'Região que mais incomoda'],
    ['Há quanto tempo você percebe a perda de cabelo?', ['Menos de 1 ano', '1 a 3 anos', '3 a 5 anos', 'Mais de 5 anos', 'Não sei precisar'], 'Tempo que percebe'],
    ['Como você descreveria a evolução nos últimos meses?', ['Estável', 'Lenta', 'Acelerada', 'Oscila em períodos', 'Não sei avaliar'], 'Evolução recente'],
    ['Comparando com fotos antigas, a diferença é visível?', ['Sim, bastante', 'Sim, um pouco', 'Quase não', 'Não tenho fotos para comparar'], 'Comparação com fotos antigas'],
    ['Alguém da sua família também tem perda de cabelo?', ['Sim, pai ou avô', 'Sim, outros familiares', 'Não que eu saiba', 'Não sei'], 'Histórico familiar'],
    ['Você já fez algum tratamento para o cabelo?', ['Nunca fiz', 'Produto de uso tópico', 'Medicação oral', 'Procedimento em clínica', 'Prefiro contar na consulta'], 'Tratamentos anteriores'],
    ['Você está usando algum tratamento atualmente?', ['Sim, regularmente', 'Sim, de forma irregular', 'Não estou usando', 'Já usei e parei'], 'Tratamento atual'],
    ['Como está o seu couro cabeludo no dia a dia?', ['Sem sintomas', 'Coceira frequente', 'Descamação / caspa', 'Sensibilidade ou dor', 'Mais de um sintoma'], 'Couro cabeludo'],
    ['Você acompanha alguma condição de saúde?', ['Não', 'Sim, com acompanhamento', 'Sim, sem acompanhamento regular', 'Prefiro contar na consulta'], 'Saúde geral'],
    ['Você usa alguma medicação de forma contínua?', ['Não uso', 'Sim, uma', 'Sim, mais de uma', 'Prefiro contar na consulta'], 'Medicação contínua'],
    ['Você já fez cirurgia ou procedimento no couro cabeludo?', ['Nunca fiz', 'Sim, há mais de 1 ano', 'Sim, no último ano', 'Não tenho certeza'], 'Procedimentos anteriores no couro cabeludo'],
    ['Você fuma ou usa vape?', ['Não', 'Sim, ocasionalmente', 'Sim, diariamente', 'Já parei'], 'Cigarro / vape'],
    ['Se houver um procedimento, você consegue reservar dias de repouso?', ['Sim, com facilidade', 'Sim, me organizando', 'Tenho rotina muito corrida', 'Ainda não sei'], 'Disponibilidade de repouso'],
    ['Onde você mora ou de onde viria para a consulta?', ['Itajaí', 'Balneário Camboriú', 'Outra cidade de SC', 'Outro estado'], 'Cidade / deslocamento'],
    ['Qual é o seu principal objetivo com a avaliação?', ['Entender minhas possibilidades', 'Melhorar a linha frontal', 'Melhorar a densidade percebida', 'Buscar um resultado natural para a minha idade'], 'Objetivo principal'],
    ['Em que momento você está?', ['Só pesquisando por enquanto', 'Quero avaliar nos próximos meses', 'Quero me organizar sem pressa', 'Já pesquisei bastante e quero conversar'], 'Momento atual'],
    ['Você topa enviar fotos pelo WhatsApp para a conversa inicial?', ['Sim, posso enviar', 'Prefiro mostrar na consulta', 'Tenho dúvidas sobre as fotos'], 'Fotos pelo WhatsApp'],
    ['Qual é o melhor horário para a equipe falar com você?', ['Manhã', 'Tarde', 'Noite', 'Qualquer horário'], 'Melhor horário de contato']
  ];
  var pauses = {
    5: ['Um desenho pensado para você', 'Na avaliação, o Dr. Arthur considera o formato do seu rosto, a sua idade e como a perda vem evoluindo. É esse olhar individual que orienta o planejamento, com naturalidade e sem pressa.'],
    10: ['Histórico também faz parte do cuidado', 'Tratamentos anteriores, saúde geral e sintomas do couro cabeludo ajudam a equipe a entender o seu momento. Na consulta, essas informações são revisadas com calma antes de qualquer decisão.'],
    15: ['Planejamento inclui a sua rotina', 'Repouso, deslocamento e acompanhamento fazem parte de um plano bem feito. Organizar essas etapas desde o início torna todo o processo mais tranquilo para você.']
  };
  var i = 0, ans = [], mode = 'q';
  var overlay = document.getElementById('quizOverlay');
  if (!overlay) { overlay = document.createElement('div'); overlay.id = 'quizOverlay'; document.body.appendChild(overlay); }
  var st = document.createElement('style');
  st.textContent = '#quizOverlay{position:fixed;inset:0;z-index:9999;background:rgba(247,242,234,.97);overflow-y:auto;padding:24px 16px;box-sizing:border-box}' +
    '.q19-card{max-width:680px;margin:4vh auto;background:#fffdf8;border:1px solid #e3d9c8;border-radius:24px;padding:34px 34px 28px;box-shadow:0 24px 60px rgba(60,45,25,.14);font-family:inherit;color:#2b241c}' +
    '.q19-top{display:flex;justify-content:space-between;align-items:center;gap:16px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#8a7a5f}' +
    '.q19-close{background:none;border:0;font-size:26px;line-height:1;cursor:pointer;color:#8a7a5f;padding:4px}' +
    '.q19-bar{height:8px;background:#eee4d3;border-radius:99px;margin:18px 0 8px;overflow:hidden}.q19-bar i{display:block;height:100%;background:#b08d57;border-radius:99px;transition:width .35s}' +
    '.q19-count{font-size:14px;color:#8a7a5f;margin:0 0 14px}.q19-card h2{font-size:30px;line-height:1.2;margin:0 0 22px;font-weight:600}' +
    '.q19-opt{display:block;width:100%;text-align:left;background:#fff;border:1.5px solid #ddd0ba;border-radius:14px;padding:15px 18px;margin:0 0 12px;font-size:17px;cursor:pointer;color:#2b241c}' +
    '.q19-opt:hover,.q19-opt.sel{border-color:#b08d57;background:#faf3e6}' +
    '.q19-nav{display:flex;justify-content:space-between;align-items:center;margin-top:20px;gap:12px;flex-wrap:wrap}' +
    '.q19-back{background:none;border:0;color:#8a7a5f;font-size:15px;cursor:pointer;text-decoration:underline}' +
    '.q19-main{display:inline-block;background:#2b241c;color:#fff;border:0;border-radius:99px;padding:15px 28px;font-size:16px;cursor:pointer;text-decoration:none}' +
    '.q19-pause p,.q19-report p{font-size:17px;line-height:1.6;color:#4a4034}' +
    '.q19-report h3{margin:22px 0 8px;font-size:16px;letter-spacing:.06em;text-transform:uppercase;color:#8a7a5f}' +
    '.q19-report ul{margin:0;padding-left:20px;line-height:1.65;font-size:16px}' +
    '.q19-note{font-size:14px!important;color:#8a7a5f!important;margin-top:22px}' +
    '@media(max-width:560px){.q19-card{padding:26px 20px}.q19-card h2{font-size:24px}}';
  document.head.appendChild(st);
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function show() { overlay.style.display = 'block'; overlay.removeAttribute('aria-hidden'); document.body.style.overflow = 'hidden'; }
  function hide() { overlay.style.display = 'none'; document.body.style.overflow = ''; }
  function head(pct, count) {
    return '<div class="q19-top"><span>Avaliação inicial · Dr. Arthur Godoi</span><button class="q19-close" id="q19Close" aria-label="Fechar">&times;</button></div>' +
      '<div class="q19-bar"><i style="width:' + pct + '%"></i></div><p class="q19-count">' + count + '</p>';
  }
  function bindClose() { var c = document.getElementById('q19Close'); if (c) c.onclick = hide; var l = document.getElementById('q19Later'); if (l) l.onclick = hide; }
  function render() {
    var html = '<div class="q19-card" role="dialog" aria-modal="true">';
    if (mode === 'q') {
      html += head(Math.round((i + 1) / qs.length * 100), 'Pergunta ' + (i + 1) + ' de ' + qs.length);
      html += '<h2>' + esc(qs[i][0]) + '</h2>';
      qs[i][1].forEach(function (o, k) { html += '<button class="q19-opt' + (ans[i] === o ? ' sel' : '') + '" data-k="' + k + '">' + esc(o) + '</button>'; });
      html += '<div class="q19-nav">' + (i > 0 ? '<button class="q19-back" id="q19Back">&larr; Voltar</button>' : '<span></span>') +
        '<button class="q19-back" id="q19Later">Conhecer a página primeiro</button></div>';
    } else if (mode === 'pause') {
      var p = pauses[i];
      html += head(Math.round(i / qs.length * 100), 'Pausa educativa · você respondeu ' + i + ' de ' + qs.length);
      html += '<div class="q19-pause"><h2>' + esc(p[0]) + '</h2><p>' + esc(p[1]) + '</p></div>';
      html += '<div class="q19-nav"><button class="q19-back" id="q19Back">&larr; Voltar</button><button class="q19-main" id="q19Next">Continuar</button></div>';
    } else {
      html += head(100, 'Avaliação concluída · ' + qs.length + ' de ' + qs.length);
      html += '<div class="q19-report"><h2>Seu mini-relatório</h2><p>Organizamos suas respostas para a conversa inicial com a equipe do Dr. Arthur:</p>';
      var groups = [['Perfil e evolução', 0, 5], ['Histórico e saúde', 5, 10], ['Rotina e logística', 10, 15], ['Objetivo e contato', 15, 19]];
      groups.forEach(function (g) {
        html += '<h3>' + g[0] + '</h3><ul>';
        for (var k = g[1]; k < g[2]; k++) html += '<li><strong>' + esc(qs[k][2]) + ':</strong> ' + esc(ans[k] || 'Não respondido') + '</li>';
        html += '</ul>';
      });
      var lines = qs.map(function (q, k) { return q[2] + ': ' + (ans[k] || 'Não respondido'); });
      var msg = 'Olá, Dr. Arthur! Respondi à avaliação inicial do site (19 perguntas). Segue meu resumo:\n\n' + lines.join('\n') + '\n\nAguardo orientação sobre os próximos passos. Obrigado!';
      html += '<p class="q19-note">Este resumo organiza suas respostas para a conversa inicial e não substitui a consulta presencial, onde o Dr. Arthur avalia o seu caso individualmente e explica as possibilidades com calma.</p>';
      html += '<div class="q19-nav"><button class="q19-back" id="q19Redo">Refazer</button>' +
        '<a class="q19-main" target="_blank" rel="noopener" href="https://wa.me/5538999122604?text=' + encodeURIComponent(msg) + '">Enviar resumo no WhatsApp · 38 99912-2604</a></div>';
      html += '<div class="q19-nav"><span></span><button class="q19-back" id="q19Later">Conhecer a página primeiro</button></div></div>';
    }
    html += '</div>';
    overlay.innerHTML = html;
    bindClose();
    overlay.querySelectorAll('.q19-opt').forEach(function (b) {
      b.onclick = function () {
        ans[i] = qs[i][1][+b.getAttribute('data-k')];
        b.classList.add('sel');
        setTimeout(function () {
          if (i === qs.length - 1) { mode = 'done'; }
          else if (pauses[i + 1]) { i = i + 1; mode = 'pause'; }
          else { i = i + 1; mode = 'q'; }
          render(); overlay.scrollTop = 0;
        }, 180);
      };
    });
    var back = document.getElementById('q19Back');
    if (back) back.onclick = function () { if (mode === 'pause') { i = i - 1; } else { i = Math.max(0, i - 1); } mode = 'q'; render(); };
    var next = document.getElementById('q19Next');
    if (next) next.onclick = function () { mode = 'q'; render(); overlay.scrollTop = 0; };
    var redo = document.getElementById('q19Redo');
    if (redo) redo.onclick = function () { i = 0; ans = []; mode = 'q'; render(); };
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-open-quiz]') : null;
    if (t) { e.preventDefault(); show(); render(); }
  }, true);
  render();
  show();
})();
