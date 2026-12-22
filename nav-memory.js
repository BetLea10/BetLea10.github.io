/* "חזור" מחזיר לאותו מקום בעמוד - גם בין עמודים וגם אחרי קפיצה בתוך העמוד */
(function(){
  if(!('pushState' in history)) return;
  try{ history.scrollRestoration = 'manual'; }catch(e){}

  function merged(extra){
    var s = history.state; var o = {};
    if(s && typeof s === 'object'){ for(var k in s){ o[k] = s[k]; } }
    for(var j in extra){ o[j] = extra[j]; }
    return o;
  }
  function save(y){
    try{ history.replaceState(merged({blY: Math.round(y == null ? window.scrollY : y)}), ''); }catch(e){}
  }

  /* שמירת המיקום כשמפסיקים לגלול, וכשיוצאים מהעמוד */
  var t;
  window.addEventListener('scroll', function(){ clearTimeout(t); t = setTimeout(function(){ save(); }, 250); }, {passive:true});
  window.addEventListener('pagehide', function(){ save(); });

  /* לחיצה על קישור: שומרים איפה היינו, ואם זו קפיצה בתוך העמוד יוצרים "צעד" שאפשר לחזור ממנו */
  var y0 = 0, url0 = '';
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href]'); if(!a) return;
    y0 = window.scrollY; url0 = location.href; save(y0);
  }, true);
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href]'); if(!a || !e.defaultPrevented) return;
    if(a.target === '_blank' || a.hasAttribute('download')) return;
    var u; try{ u = new URL(a.getAttribute('href'), url0); }catch(err){ return; }
    var here = new URL(url0);
    if(u.origin !== here.origin || u.pathname !== here.pathname) return;
    if(location.href === url0 && Math.abs(window.scrollY - y0) < 4) return; // nothing moved
    var now = location.href, st = history.state;
    try{
      history.replaceState(merged({blY: Math.round(y0)}), '', url0);
      history.pushState(st, '', now);
    }catch(err){}
  });

  /* חזרה: מחזירים למקום ששמרנו (מחכים שהתוכן ייטען אם צריך) */
  function restore(){
    var s = history.state; if(!s || typeof s.blY !== 'number') return;
    var y = s.blY, tries = 0, root = document.documentElement, prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    (function go(){
      var max = root.scrollHeight - window.innerHeight;
      window.scrollTo(0, Math.min(y, Math.max(0, max)));
      if(max < y && tries++ < 40){ setTimeout(go, 100); }
      else { setTimeout(function(){ root.style.scrollBehavior = prev; }, 50); }
    })();
  }
  window.addEventListener('popstate', function(){ setTimeout(restore, 30); });
  window.addEventListener('pageshow', function(e){ if(e.persisted) return; restore(); });
  if(document.readyState === 'complete') restore();
  else window.addEventListener('load', function(){ setTimeout(restore, 30); });
})();
