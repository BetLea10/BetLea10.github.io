/*
 * מונה כניסות, בית לא"ה
 * שולח לגיליון "מונה כניסות" צפייה בכל עמוד ולחיצה על כפתורים וקישורים.
 * אנונימי: מזהה אקראי שנשמר בדפדפן. בלי שם, בלי מייל, בלי עוגיות ובלי מה שמקלידים בטפסים.
 * כדי שהכניסות שלך לא ייספרו: להיכנס פעם אחת מכל מכשיר לכתובת האתר עם ?notrack=1 בסוף.
 * כדי לחזור להיספר: ?notrack=0
 */
(function () {
  // הכתובת של אפליקציית האינטרנט מהגיליון (פריסה ← ניהול פריסות). מדביקים בין הגרשיים:
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbwL_yBYLQvN5Si4qDrYC1MW42Q6r8A923dSFHjkU2rXbkWihUHnAeDe11Yxq4yH0kuEXg/exec';

  if (ENDPOINT.indexOf('https://script.google.com/') !== 0) return;
  if (navigator.webdriver) return;

  try {
    var q = location.search;
    if (/[?&]notrack=1/.test(q)) localStorage.setItem('bl-notrack', '1');
    if (/[?&]notrack=0/.test(q)) localStorage.removeItem('bl-notrack');
    if (localStorage.getItem('bl-notrack') === '1') return;
  } catch (e) {}

  var visitor;
  try {
    visitor = localStorage.getItem('bl-vid');
    if (!visitor) {
      visitor = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem('bl-vid', visitor);
    }
  } catch (e) {
    visitor = 'x' + Math.random().toString(36).slice(2, 10);
  }

  var mobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 1 : 0;

  function pageName() {
    var path = location.pathname.toLowerCase();
    var file = path.split('/').pop() || 'index.html';
    var names = { 'index.html': 'בית', 'videos.html': 'סרטונים', 'blog.html': 'בלוג', 'admin.html': 'ניהול' };
    var name = names[file] || file.replace(/\.html$/, '');
    var post = new URLSearchParams(location.search).get('post');
    if (file === 'blog.html' && post) name = 'בלוג: ' + decodeURIComponent(post);
    return name;
  }

  function source() {
    var r = document.referrer;
    if (!r) return 'ישירה';
    var h;
    try { h = new URL(r).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
    if (h === location.hostname.replace(/^www\./, '')) return '';
    if (/facebook|fb\.com|fb\.me/.test(h)) return 'פייסבוק';
    if (/instagram/.test(h)) return 'אינסטגרם';
    if (/whatsapp|wa\.me/.test(h)) return 'וואטסאפ';
    if (/google\./.test(h)) return 'גוגל';
    if (/youtube|youtu\.be/.test(h)) return 'יוטיוב';
    if (/linkedin|lnkd/.test(h)) return 'לינקדאין';
    if (/spotify/.test(h)) return 'ספוטיפיי';
    return h;
  }

  function send(d) {
    d.v = visitor;
    d.p = pageName();
    d.m = mobile;
    var body = JSON.stringify(d);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'text/plain' }))) return;
    } catch (e) {}
    try {
      fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: body });
    } catch (e) {}
  }

  function text(el) {
    return (el.innerText || el.textContent || '').replace(/[←→↩↪]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60);
  }

  function label(el) {
    var tag = el.getAttribute('data-track');
    if (tag) return tag;
    var href = el.getAttribute('href') || '';
    if (/wa\.me|whatsapp/i.test(href)) return 'וואטסאפ';
    if (/pay\.grow\.link|grow\.link/i.test(href)) return 'הזמנת הספר';
    if (/^tel:/i.test(href)) return 'חיוג';
    if (/^mailto:/i.test(href)) return 'מייל';
    if (/youtube\.com|youtu\.be/i.test(href)) return 'מעבר ליוטיוב';
    if (/spotify/i.test(href)) return 'מעבר לספוטיפיי';
    if (/podcasts\.apple/i.test(href)) return 'מעבר לאפל פודקאסטס';
    if (/facebook\.com/i.test(href)) return 'מעבר לפייסבוק';
    if (/instagram\.com/i.test(href)) return 'מעבר לאינסטגרם';
    var name = text(el) || (el.getAttribute('aria-label') || '').trim().slice(0, 60);
    if (!name) return '';
    if (/drive\.google|docs\.google|\.pdf($|\?)/i.test(href)) return 'הורדה: ' + name;
    if (el.closest('header, nav')) return 'תפריט: ' + name;
    if (el.closest('footer')) return 'פוטר: ' + name;
    return name;
  }

  send({ t: 'view', r: source() });

  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('a, button, summary, [data-track]') : null;
    if (!el) return;
    var a = label(el);
    if (a) send({ t: 'click', a: a });
  }, true);

  document.addEventListener('change', function (ev) {
    var el = ev.target;
    if (el && el.matches && el.matches('input[type="search"]') && el.value.trim()) send({ t: 'click', a: 'חיפוש באתר' });
  }, true);

  document.addEventListener('submit', function (ev) {
    var f = ev.target;
    var name = (f.getAttribute('data-track') || f.getAttribute('aria-label') || f.id || 'טופס').slice(0, 50);
    send({ t: 'click', a: 'שליחת טופס: ' + name });
  }, true);
})();
