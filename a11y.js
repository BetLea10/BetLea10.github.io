/* תפריט נגישות - בית לא"ה */
(function(){
  var KEY = 'betlea-a11y';
  var root = document.documentElement;
  var state = {};
  try{ state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; }catch(e){ state = {}; }

  var css = ''
  + '.a11y-btn{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:9998;width:56px;height:56px;border-radius:50%;border:0;background:#025537;color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 6px 16px -6px rgba(2,61,39,.55)}'
  + '.a11y-btn:hover{background:#013D27}'
  + '.a11y-btn:focus-visible,.a11y-panel button:focus-visible{outline:3px solid #E7B9BE;outline-offset:3px}'
  + '.a11y-panel{position:fixed;right:20px;bottom:82px;z-index:9999;width:290px;max-width:calc(100vw - 40px);max-height:calc(100vh - 110px);overflow:auto;background:#fff;color:#1F2A24;border:1px solid #D6E8DF;border-radius:18px;box-shadow:0 18px 40px -18px rgba(2,61,39,.45);padding:16px;font-family:inherit;direction:rtl;text-align:right}'
  + '.a11y-panel[hidden]{display:none}'
  + '.a11y-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}'
  + '.a11y-head h2{font-size:18px;margin:0;color:#025537;font-weight:700}'
  + '.a11y-x{background:none;border:0;font-size:24px;line-height:1;cursor:pointer;color:#1F2A24;padding:2px 8px;border-radius:8px}'
  + '.a11y-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
  + '.a11y-opt{display:flex;flex-direction:column;align-items:center;gap:6px;min-height:64px;padding:10px 6px;border:1.5px solid #D6E8DF;border-radius:12px;background:#F6FAF8;color:#1F2A24;font:inherit;font-size:14px;font-weight:600;cursor:pointer;text-align:center}'
  + '.a11y-opt:hover{border-color:#9FCDB6}'
  + '.a11y-opt[aria-pressed="true"]{background:#025537;border-color:#025537;color:#fff}'
  + '.a11y-opt svg{width:22px;height:22px}'
  + '.a11y-size{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border:1.5px solid #D6E8DF;border-radius:12px;background:#F6FAF8;font-size:14px;font-weight:600}'
  + '.a11y-size button{width:40px;height:40px;border-radius:10px;border:1.5px solid #9FCDB6;background:#fff;color:#025537;font:inherit;font-size:18px;font-weight:700;cursor:pointer}'
  + '.a11y-reset{grid-column:1/-1;margin-top:4px;padding:10px;border-radius:12px;border:1.5px solid #E7B9BE;background:#FBEFF0;color:#A8505A;font:inherit;font-size:14px;font-weight:700;cursor:pointer}'
  + '.a11y-statement{display:block;margin-top:10px;text-align:center;font-size:13px;color:#025537;text-decoration:underline}'
  /* האפשרויות עצמן */
  + 'html.a11y-contrast.a11y-contrast.a11y-contrast:not(#x) body{background:#fff !important}'
  + 'html.a11y-contrast.a11y-contrast.a11y-contrast:not(#x) body :is(section,footer,header,main,nav,article){background-image:none !important} html.a11y-contrast.a11y-contrast.a11y-contrast:not(#x) body *:not(.a11y-btn):not(.a11y-btn *):not(.a11y-panel):not(.a11y-panel *){text-shadow:none !important;box-shadow:none !important}'
  + 'html.a11y-contrast.a11y-contrast.a11y-contrast:not(#x) body :is(p,li,h1,h2,h3,h4,h5,h6,span,blockquote,figcaption,label,dt,dd,td,th,small,strong,em):not(.a11y-panel *){color:#000 !important}'
  + 'html.a11y-contrast.a11y-contrast.a11y-contrast:not(#x) body :is(section,footer,header,main,article,figure,.service,.testi,li,details):not(.a11y-panel *){background-color:#fff !important;border-color:#000 !important}'
  + 'html.a11y-contrast.a11y-contrast.a11y-contrast:not(#x) body a:not(.a11y-panel *){color:#00279C !important}'
  + 'html.a11y-contrast.a11y-contrast.a11y-contrast:not(#x) body :is(.btn,button,.btn-primary,.nav-order,.is-active):not(.a11y-panel *):not(.a11y-btn){background:#000 !important;color:#fff !important;border-color:#000 !important}'
  + 'html.a11y-gray:not(#x) body > *:not(.a11y-btn):not(.a11y-panel){filter:grayscale(1)}'
  + 'html.a11y-links:not(#x) body a:not(.a11y-panel *){text-decoration:underline !important;text-underline-offset:3px;outline:2px solid #F2C94C;outline-offset:2px}'
  + 'html.a11y-font body, html.a11y-font body *:not(svg):not(svg *){font-family:Arial, "Heebo", sans-serif !important;letter-spacing:.02em !important;word-spacing:.08em !important}'
  + 'html.a11y-spacing body :is(p,li,blockquote,dd){line-height:2 !important}'
  + 'html.a11y-still *, html.a11y-still *::before, html.a11y-still *::after{animation:none !important;transition:none !important;scroll-behavior:auto !important}'
  + 'html.a11y-still [data-reveal]{opacity:1 !important;transform:none !important}'
  + 'html.a11y-cursor, html.a11y-cursor *{cursor:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'40\' height=\'40\' viewBox=\'0 0 24 24\'%3E%3Cpath d=\'M4 2l16 9-7 2-3 7z\' fill=\'%23000\' stroke=\'%23fff\' stroke-width=\'1.5\'/%3E%3C/svg%3E") 4 2, auto !important}'
  + '@media (max-width:600px){.a11y-panel{right:14px;bottom:86px}}'+
'@media (max-width:760px){html body footer .footer-bottom.footer-bottom{padding-bottom:88px !important}}'
  + '@media print{.a11y-btn,.a11y-panel{display:none !important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ICON = {
    person:'<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true"><circle cx="12" cy="4" r="2.2"/><path d="M4 7.5c2.6.8 5.3 1.2 8 1.2s5.4-.4 8-1.2l.5 1.9c-2.1.7-4.3 1.1-6.5 1.3V14l2.3 7.2-1.9.6L12 15.2l-2.4 6.6-1.9-.6L10 14v-3.3c-2.2-.2-4.4-.6-6.5-1.3z"/></svg>',
    contrast:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>',
    gray:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
    links:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    font:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 20L11 4h2l6 16"/><path d="M8 14h8"/></svg>',
    spacing:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 5h12M8 12h12M8 19h12"/><path d="M3 7l1.5-2L6 7M3 17l1.5 2L6 17"/></svg>',
    still:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6" stroke-linecap="round"/></svg>',
    cursor:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M5 3l14 7-6 2-3 6z"/></svg>'
  };
  var OPTS = [
    ['contrast','ניגודיות גבוהה'], ['gray','גווני אפור'],
    ['links','הדגשת קישורים'], ['font','גופן קריא'],
    ['spacing','ריווח שורות'], ['still','עצירת אנימציות'],
    ['cursor','סמן גדול']
  ];
  var SIZES = [100, 115, 130, 150];

  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'a11y-btn';
  btn.setAttribute('aria-label','תפריט נגישות'); btn.setAttribute('title','נגישות');
  btn.setAttribute('aria-expanded','false'); btn.setAttribute('aria-controls','a11yPanel');
  btn.innerHTML = ICON.person;

  var panel = document.createElement('div');
  panel.className = 'a11y-panel'; panel.id = 'a11yPanel'; panel.hidden = true;
  panel.setAttribute('role','dialog'); panel.setAttribute('aria-label','תפריט נגישות');
  var html = '<div class="a11y-head"><h2>נגישות</h2><button type="button" class="a11y-x" aria-label="סגירת תפריט הנגישות">&times;</button></div><div class="a11y-grid">'
    + '<div class="a11y-size"><button type="button" data-size="-1" aria-label="הקטנת טקסט">א-</button><span>גודל טקסט <b class="a11y-size-val">100%</b></span><button type="button" data-size="1" aria-label="הגדלת טקסט">א+</button></div>';
  OPTS.forEach(function(o){ html += '<button type="button" class="a11y-opt" data-opt="'+o[0]+'" aria-pressed="false">'+ICON[o[0]]+'<span>'+o[1]+'</span></button>'; });
  html += '<button type="button" class="a11y-reset">איפוס הגדרות</button></div>';
  panel.innerHTML = html;

  document.body.appendChild(panel);
  document.body.appendChild(btn);

  var sizeVal = panel.querySelector('.a11y-size-val');
  function apply(){
    OPTS.forEach(function(o){
      var on = !!state[o[0]];
      root.classList.toggle('a11y-'+o[0], on);
      var b = panel.querySelector('[data-opt="'+o[0]+'"]'); if(b) b.setAttribute('aria-pressed', String(on));
    });
    var s = SIZES[state.size || 0] || 100;
    root.style.fontSize = s === 100 ? '' : s + '%';
    sizeVal.textContent = s + '%';
    try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){}
  }
  panel.addEventListener('click', function(e){
    var t = e.target.closest('button'); if(!t) return;
    if(t.classList.contains('a11y-x')){ close(); return; }
    if(t.classList.contains('a11y-reset')){ state = {}; apply(); return; }
    if(t.dataset.size){ state.size = Math.max(0, Math.min(SIZES.length-1, (state.size||0) + Number(t.dataset.size))); apply(); return; }
    if(t.dataset.opt){ state[t.dataset.opt] = !state[t.dataset.opt]; apply(); }
  });
  function open(){ panel.hidden = false; btn.setAttribute('aria-expanded','true'); panel.querySelector('.a11y-x').focus(); }
  function close(){ panel.hidden = true; btn.setAttribute('aria-expanded','false'); btn.focus(); }
  btn.addEventListener('click', function(){ panel.hidden ? open() : close(); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && !panel.hidden) close(); });
  document.addEventListener('click', function(e){ if(!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)){ panel.hidden = true; btn.setAttribute('aria-expanded','false'); } });
  apply();
})();
