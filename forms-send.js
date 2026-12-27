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
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbxHHLcFqSGihtDgCvuSRgXs-8Ck43DzxquBGI-7FFRfNFdiiuod5SIOSNIovhaaYkxo/exec';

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
        say(st, 'תודה! הפנייה התקבלה, ואביחי יחזור אליך בהקדם.', 'ok');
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
      say(document.getElementById(f[2]), 'נרשמת בהצלחה! נעדכן אותך כשיהיה משהו חדש.', 'ok');
    }, true);
  });
})();
