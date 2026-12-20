/* Test-copy notice.
   This deployment lives on a preview account. Anyone who lands on it is told it is a test
   copy and sent to the live app. Two guards keep it harmless:
   - it only runs on the preview host, so the same file copied elsewhere does nothing;
   - ?test=1 skips both the notice and the redirect, for the owner's testing and for
     verification rounds that must not be bounced mid-flow.
   Written in the app's own look: paper surface, ink, the app's button shape and font. */
(function () {
  try {
    if (location.hostname !== 'sarikarangoonwala12-lang.github.io') return;
    if (new URLSearchParams(location.search).get('test') === '1') return;
    var REAL = 'https://pratham-creates.github.io/smartattend/';
    var SECONDS = 6;

    var css = ''
      + '.sa-testcopy{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:16px;'
      + 'background:rgb(20 16 12 / .52);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);'
      + 'font-family:"Instrument Sans","Avenir Next","Segoe UI",system-ui,-apple-system,sans-serif;}'
      + '.sa-testcopy[hidden]{display:none}'
      + 'html.sa-testcopy-on,html.sa-testcopy-on body{overflow:hidden}'
      + '.sa-testcopy-card{width:100%;max-width:420px;padding:24px;border-radius:24px;'
      + 'background:#FBF8F2;color:#2B1D14;border:1px solid rgb(43 29 20 / .12);'
      + 'box-shadow:0 24px 60px -24px rgb(20 16 12 / .55);animation:sa-testcopy-in 220ms cubic-bezier(.2,.8,.2,1) both}'
      + '@keyframes sa-testcopy-in{from{opacity:0;transform:translateY(10px) scale(.99)}to{opacity:1;transform:none}}'
      + '@media (prefers-reduced-motion:reduce){.sa-testcopy-card{animation:none}}'
      + '.sa-testcopy-micro{margin:0;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:rgb(43 29 20 / .66)}'
      + '.sa-testcopy-card h1{margin:8px 0 0;font-size:24px;line-height:1.2;font-weight:600;letter-spacing:-.01em}'
      + '.sa-testcopy-body{margin:8px 0 0;font-size:15px;line-height:1.5;color:rgb(43 29 20 / .68)}'
      + '.sa-testcopy-body b{font-weight:600;color:#2B1D14}'
      + '.sa-testcopy-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}'
      + '.sa-testcopy-go{flex:1 1 190px;min-height:48px;padding:0 16px;border-radius:14px;display:inline-flex;'
      + 'align-items:center;justify-content:center;gap:8px;font-size:15px;font-weight:600;text-decoration:none;'
      + 'background:#4A2F23;color:#F8F2E8;border:1px solid transparent}'
      + '.sa-testcopy-go:active{transform:scale(.97)}'
      + '.sa-testcopy-stay{flex:0 0 auto;min-height:48px;padding:0 16px;border-radius:14px;font:inherit;font-size:15px;'
      + 'font-weight:600;background:transparent;color:rgb(43 29 20 / .68);border:1px solid rgb(43 29 20 / .24);cursor:pointer}'
      + '.sa-testcopy-go:focus-visible,.sa-testcopy-stay:focus-visible{outline:2px solid #1FB5A6;outline-offset:2px}'
      + '.sa-testcopy-card:focus{outline:none}';

    var style = document.createElement('style');
    style.id = 'sa-testcopy-style';
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);

    var wrap = document.createElement('div');
    wrap.className = 'sa-testcopy';
    wrap.id = 'sa-testcopy';
    wrap.hidden = true;
    wrap.innerHTML = ''
      + '<div class="sa-testcopy-card" role="dialog" aria-modal="true" tabindex="-1" aria-labelledby="sa-testcopy-title" aria-describedby="sa-testcopy-body">'
      + '<p class="sa-testcopy-micro">Preview copy</p>'
      + '<h1 id="sa-testcopy-title">This is a test copy of SmartAttend</h1>'
      + '<p class="sa-testcopy-body" id="sa-testcopy-body">The app people actually use is at <b>pratham-creates.github.io/smartattend</b>. '
      + 'Taking you there in <span data-testcopy-count>' + SECONDS + '</span> seconds.</p>'
      + '<div class="sa-testcopy-actions">'
      + '<a class="sa-testcopy-go" href="' + REAL + '" data-testcopy-go>Go to SmartAttend</a>'
      + '<button type="button" class="sa-testcopy-stay" data-testcopy-stay>Stay on this copy</button>'
      + '</div></div>';
    (document.body || document.documentElement).appendChild(wrap);

    var left = SECONDS;
    var out = wrap.querySelector('[data-testcopy-count]');
    var timer = setInterval(function () {
      left -= 1;
      if (out) out.textContent = String(Math.max(left, 0));
      if (left <= 0) { clearInterval(timer); location.replace(REAL); }
    }, 1000);

    wrap.addEventListener('click', function (e) {
      var stay = e.target.closest ? e.target.closest('[data-testcopy-stay]') : null;
      if (stay) {
        clearInterval(timer);
        wrap.hidden = true;
        document.documentElement.classList.remove('sa-testcopy-on');
      }
    });
    var go = wrap.querySelector('[data-testcopy-go]');
    if (go) go.addEventListener('click', function () { clearInterval(timer); });

    wrap.hidden = false;
    document.documentElement.classList.add('sa-testcopy-on');
    // Focus lands on the card, not the button: a dialog should take focus, but the
    // primary action should not arrive already ringed as if it had been chosen.
    var card = wrap.querySelector('.sa-testcopy-card');
    try { if (card) card.focus({ preventScroll: true }); } catch (err) {}
  } catch (err) { /* the notice must never break the app underneath */ }
})();
