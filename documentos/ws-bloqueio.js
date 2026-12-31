/* Bloqueio temporário do sistema (anuidade pendente).
 * Para LIBERAR o acesso: troque BLOQUEADO para false e publique.
 * Nenhum dado é apagado ou alterado: a tela só cobre o sistema.
 * A página pública de verificação de documentos (verificar.html) não é bloqueada. */
(function () {
  var BLOQUEADO = true;
  var WHATS = '5564992952748';
  var WHATS_TXT = '(64) 99295-2748';
  if (!BLOQUEADO) return;

  var msg = 'Olá! Gostaria de regularizar a anuidade do sistema WS Documentos.';
  var link = 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent(msg);

  var css = document.createElement('style');
  css.textContent =
    'html,body{overflow:hidden!important}' +
    'body>*:not(#wsbloq){display:none!important}' +
    '#wsbloq{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:20px;' +
    'background:linear-gradient(160deg,#0f172a,#1e293b);font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#e2e8f0}' +
    '#wsbloq .cx{max-width:460px;width:100%;background:#fff;color:#1e293b;border-radius:16px;padding:32px 28px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.45)}' +
    '#wsbloq .ic{width:64px;height:64px;margin:0 auto 16px;border-radius:50%;background:#fef3c7;display:flex;align-items:center;justify-content:center;font-size:30px}' +
    '#wsbloq h1{font-size:21px;margin:0 0 12px;color:#0f172a}' +
    '#wsbloq p{font-size:15px;line-height:1.55;margin:0 0 12px;color:#475569}' +
    '#wsbloq .bt{display:inline-flex;align-items:center;gap:8px;margin-top:10px;background:#25d366;color:#fff;text-decoration:none;font-weight:700;font-size:16px;padding:13px 22px;border-radius:999px}' +
    '#wsbloq .bt:hover{background:#1ebe5b}' +
    '#wsbloq .nr{display:block;margin-top:10px;font-size:14px;color:#334155;font-weight:600}' +
    '#wsbloq .rd{margin-top:18px;font-size:12px;color:#94a3b8}';
  (document.head || document.documentElement).appendChild(css);

  function montar() {
    if (document.getElementById('wsbloq')) return;
    var d = document.createElement('div');
    d.id = 'wsbloq';
    d.setAttribute('role', 'alertdialog');
    d.innerHTML =
      '<div class="cx">' +
      '<div class="ic">&#128274;</div>' +
      '<h1>Acesso temporariamente suspenso</h1>' +
      '<p>Identificamos uma pend&ecirc;ncia no pagamento da <b>anuidade do sistema</b>. Por isso, o acesso foi suspenso temporariamente.</p>' +
      '<p>Fique tranquilo: <b>todos os seus dados est&atilde;o preservados</b> e o acesso ser&aacute; restabelecido assim que a situa&ccedil;&atilde;o for regularizada.</p>' +
      '<p>Por gentileza, entre em contato conosco pelo WhatsApp:</p>' +
      '<a class="bt" href="' + link + '" target="_blank" rel="noopener">' +
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>' +
      'Falar no WhatsApp</a>' +
      '<span class="nr">' + WHATS_TXT + '</span>' +
      '<div class="rd">Agradecemos a compreens&atilde;o.</div>' +
      '</div>';
    document.body.appendChild(d);
  }
  if (document.body) montar();
  else document.addEventListener('DOMContentLoaded', montar);
  // impede atalhos/tecla Enter de acionarem telas escondidas
  window.addEventListener('keydown', function (e) {
    if (!(e.target && e.target.closest && e.target.closest('#wsbloq'))) { e.stopImmediatePropagation(); }
  }, true);
})();
