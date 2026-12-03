/* Shared studio access gate for Hi0S-0.1 / LARVA / INNESTO */
(function () {
  var KEY = 'granchioalato';
  var STORE = 'dnmb.studioUnlock';
  try {
    if (sessionStorage.getItem(STORE) === '1') return;
  } catch (e) {}

  var style = document.createElement('style');
  style.textContent = [
    '#studioGate{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;',
    'background:radial-gradient(ellipse at 50% 55%,#0d160a 0%,#050605 72%);color:#dcffd0;font:13px/1.4 "Courier New",Courier,monospace}',
    '#studioGate h1{margin:0;color:#b6ff3a;font-size:28px;letter-spacing:.35em;padding-left:.35em;font-weight:normal}',
    '#studioGate p{margin:0;max-width:320px;opacity:.8}',
    '#studioGate form{display:flex;flex-direction:column;gap:10px;width:min(320px,92vw);align-items:stretch}',
    '#studioGate input{font:inherit;font-size:16px;color:#b6ff3a;background:#000;border:1px solid rgba(182,255,58,.35);border-radius:3px;height:44px;padding:0 12px;text-align:center;letter-spacing:.08em}',
    '#studioGate button{font:inherit;color:#050605;background:#b6ff3a;border:1px solid #b6ff3a;border-radius:3px;min-height:46px;letter-spacing:.12em;cursor:pointer}',
    '#studioGate .err{color:#ff9a8a;min-height:1.2em;font-size:12px}',
    '#studioGate a{color:#6d8f3c;text-decoration:none;border-bottom:1px dotted rgba(182,255,58,.3);font-size:11px;letter-spacing:.12em;margin-top:6px}',
    '#studioGate a:hover{color:#b6ff3a}',
    'html.studio-locked,body.studio-locked{overflow:hidden!important}'
  ].join('');
  document.head.appendChild(style);
  document.documentElement.classList.add('studio-locked');
  if (document.body) document.body.classList.add('studio-locked');
  else document.addEventListener('DOMContentLoaded', function () {
    document.body.classList.add('studio-locked');
  });

  var gate = document.createElement('div');
  gate.id = 'studioGate';
  gate.setAttribute('role', 'dialog');
  gate.setAttribute('aria-modal', 'true');
  gate.innerHTML = [
    '<h1>STUDIO</h1>',
    '<p>Area riservata · inserisci la chiave di accesso</p>',
    '<form autocomplete="off">',
    '<input type="password" name="key" id="studioGateKey" placeholder="chiave" required autofocus>',
    '<button type="submit">ENTRA</button>',
    '<div class="err" id="studioGateErr" aria-live="polite"></div>',
    '</form>',
    '<a href="../">← DOCTNASA&amp;MRBORG</a>'
  ].join('');

  function mount() {
    document.body.appendChild(gate);
    var form = gate.querySelector('form');
    var input = gate.querySelector('#studioGateKey');
    var err = gate.querySelector('#studioGateErr');
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 50);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var v = (input.value || '').trim();
      if (v === KEY) {
        try { sessionStorage.setItem(STORE, '1'); } catch (e) {}
        document.documentElement.classList.remove('studio-locked');
        document.body.classList.remove('studio-locked');
        gate.remove();
      } else {
        err.textContent = 'chiave non valida';
        input.value = '';
        input.focus();
      }
    });
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
