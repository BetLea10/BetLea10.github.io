/*
 * שליחת טפסים לגיליון של אביחי, בית לא"ה
 * טופס צור קשר -> לשונית "פניות מהאתר"
 * הרשמה לעדכונים -> לשונית "נרשמים לעדכונים"
 * כל פנייה גם נשלחת במייל לאביחי (את זה עושה הסקריפט בגיליון).
 *
 * הכתובת של אפליקציית האינטרנט של הסקריפט "טפסים מהאתר" (פריסה <- ניהול פריסות). מדביקים בין הגרשיים.
 * כל עוד הכתובת ריקה, הטפסים עובדים כמו קודם ולא נשלח כלום.
 */
(function () {
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbyLjOCYyE7olCk8XzJdrk7_WEq7W5HaMEQq-pQAq7s8bF7BPcBqBOhJupYWQ_G-FPjXgQ/exec';

  if (ENDPOINT.indexOf('https://script.google.com/') !== 0) return;

  var EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function send(data) {
    data.page = location.pathname.split('/').pop() || 'index.html';
    var body = new URLSearchParams(data);
    return fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: body });
  }
  function say(el, text, state) {
    if (!el) return;
    setTimeout(function () { el.textContent = text; el.dataset.state = state; }, 0);
  }

  // thank-you card that pops up in the middle of the screen
  var css = document.createElement('style');
  css.textContent =
    '.ty-back{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:16px;background:rgba(10,40,28,.45);opacity:0;transition:opacity .25s}' +
    '.ty-back.show{opacity:1}' +
    '.ty-card{box-sizing:border-box;width:min(420px,100%);background:#fff;color:#1A211D;border-top:6px solid #D77C84;border-radius:20px;padding:30px 26px 26px;text-align:center;box-shadow:0 30px 60px -20px rgba(0,0,0,.45);transform:translateY(14px) scale(.96);transition:transform .25s;font-family:Heebo,"Segoe UI",sans-serif}' +
    '.ty-back.show .ty-card{transform:none}' +
    '.ty-check{display:grid;place-items:center;width:64px;height:64px;margin:0 auto 14px;border-radius:50%;background:#025537}' +
    '.ty-card h2{margin:0 0 8px;font:700 1.6rem/1.3 Heebo,"Segoe UI",sans-serif;color:#025537;text-align:center}' +
    '.ty-card p{margin:0 0 20px;font-size:1.1rem;line-height:1.6;color:#1A211D;text-align:center}' +
    '.ty-card button{min-height:46px;padding:0 34px;border:0;border-radius:999px;background:#025537;color:#fff;font:600 1.05rem Heebo,"Segoe UI",sans-serif;cursor:pointer}' +
    '.ty-card button:hover{background:#013D27}' +
    '.ty-card button:focus-visible{outline:3px solid #1979C9;outline-offset:3px}' +
    '@media (prefers-reduced-motion:reduce){.ty-back,.ty-card{transition:none}}';
  document.head.appendChild(css);

  function thanks(title, text) {
    var before = document.activeElement;
    var back = document.createElement('div');
    back.className = 'ty-back';
    back.innerHTML =
      '<div class="ty-card" role="dialog" aria-modal="true" aria-labelledby="tyTitle" aria-describedby="tyText" dir="rtl">' +
      '<span class="ty-check" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>' +
      '<h2 id="tyTitle"></h2><p id="tyText"></p><button type="button">סגירה</button></div>';
    back.querySelector('h2').textContent = title;
    back.querySelector('p').textContent = text;
    var btn = back.querySelector('button');
    function close() {
      document.removeEventListener('keydown', onKey, true);
      back.classList.remove('show');
      setTimeout(function () { back.remove(); }, 260);
      if (before && before.focus) before.focus({ preventScroll: true });
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.stopPropagation(); close(); }
      if (e.key === 'Tab') { e.preventDefault(); btn.focus(); }
    }
    btn.addEventListener('click', close);
    back.addEventListener('click', function (e) { if (e.target === back) close(); });
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(back);
    void back.offsetWidth; // so the entrance animates
    back.classList.add('show');
    btn.focus({ preventScroll: true });
  }

  // the "this message is not sent automatically" note is no longer true
  document.querySelectorAll('#contact .note-box').forEach(function (n) { n.hidden = true; n.style.display = 'none'; });

  // contact form
  var cForm = document.getElementById('contactForm');
  if (cForm) {
    cForm.addEventListener('submit', function (e) {
      var name = val('cName'), email = val('cEmail'), message = val('cMsg');
      if (!name || !EMAIL_OK.test(email) || !message) return; // the page's own check shows the error
      e.preventDefault();
      e.stopImmediatePropagation();
      var st = document.getElementById('cMsgStatus');
      var btn = document.querySelector('button[form="contactForm"]');
      var data = {
        type: 'contact', name: name, org: val('cOrg'), reason: val('cReason'),
        phone: val('cPhone'), email: email, message: message
      };
      if (btn) btn.disabled = true;
      if (st) { st.textContent = 'שולח...'; st.dataset.state = ''; }
      send(data).then(function () {
        cForm.reset();
        var msg = document.getElementById('cMsg'); if (msg) msg.value = '';
        say(st, '', 'ok');
        thanks('תודה! הפנייה התקבלה', 'אביחי יחזור אליך בהקדם.');
      }).catch(function () {
        say(st, 'משהו השתבש בשליחה. אפשר לכתוב ישירות ל-BetLea10@gmail.com או בוואטסאפ 054-2145187.', 'err');
      }).then(function () { if (btn) btn.disabled = false; });
    }, true);
  }

  // newsletter forms (side box, popup, blog and videos pages)
  [['nlSideForm', 'nlSideEmail', 'nlSideMsg'], ['newsletterForm', 'nlEmail', 'nlMsg']].forEach(function (f) {
    var form = document.getElementById(f[0]);
    if (!form) return;
    form.addEventListener('submit', function () {
      var email = val(f[1]);
      if (!EMAIL_OK.test(email)) return; // the page's own check shows the error
      send({ type: 'newsletter', email: email }).catch(function () {});
      say(document.getElementById(f[2]), '', 'ok');
      var pop = form.closest('.nl-pop'); if (pop) pop.style.visibility = 'hidden'; // the card replaces the popup
      thanks('נרשמת בהצלחה!', 'נעדכן אותך כשיהיה משהו חדש.');
    }, true);
  });
})();
