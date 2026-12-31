window.__JD_BUILD_TAG = "20261231b";
/* 检答网精选荟萃 · 网页版业务脚本（与 index.html 分离加载，首屏瘦身） */

/* 云端数据自同步 · 启动缓存恢复（独立模块，不改动原有界面与逻辑） */
(function(){
  try{
    var c=localStorage.getItem('jd_cloud_data_v2');
    if(!c)return;
    var arr=JSON.parse(c);
    /* 149条去重版：禁止旧缓存按条数覆盖内置数据 */
  }catch(e){}
})();


;

/* ===== PDF 组件与字体按需加载器（优化版：懒加载、完整校验、失败可重试、多源竞速） ===== */
window.__JD_FONT_KEYS = {'仿宋':'fangsong','宋体':'songti','黑体':'heiti','楷体':'kaiti'};
window.__JD_TITLE_FONT_B64 = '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AGEAcgAyAC4AMAAwADMAOwBHAE8ATwBHADsATgBvAHQAbwBTAGUAcgBpAGYAUwBDAC0ARQB4AHQAcgBhAEwAaQBnAGgAdAA7AEEARABPAEIARQBWAGUAcgBzAGkAbwBuACAAMgAuADAAMAAzAC0ASAAxADsAaABvAHQAYwBvAG4AdgAgADEALgAxAC4AMQA7AG0AYQBrAGUAbwB0AGYAZQB4AGUAIAAyAC4ANgAuADAATgBvAHQAbwBTAGUAcgBpAGYAUwBDAC0ARQB4AHQAcgBhAEwAaQBnAGgAdABOAG8AdABvACAAaQBzACAAYQAgAHQAcgBhAGQAZQBtAGEAcgBrACAAbwBmACAARwBvAG8AZwBsAGUAIABJAG4AYwAuAEEAZABvAGIAZQBSAHkAbwBrAG8AIABOAEkAUwBIAEkAWgBVAEsAQQAgiX9YWm28W1AAIAAoAGsAYQBuAGEAIAAmACAAaQBkAGUAbwBnAHIAYQBwAGgAcwApADsAIABGAHIAYQBuAGsAIABHAHIAaQBlAN8AaABhAG0AbQBlAHIAIAAoAEwAYQB0AGkAbgAsACAARwByAGUAZQBrACAAJgAgAEMAeQByAGkAbABsAGkAYwApADsAIABXAGUAbgBsAG8AbgBnACAAWgBIAEEATgBHACBfIGWHn5kAIAAoAGIAbwBwAG8AbQBvAGYAbwApADsAIABTAGEAbgBkAG8AbABsACAAQwBvAG0AbQB1AG4AaQBjAGEAdABpAG8AbgBzACDAsLPMzuS7pLLIzwDHdMFYACwAIABTAG8AbwBoAHkAdQBuACAAUABBAFIASwAgvBXCGNYEACwAIABZAGUAagBpAG4AIABXAEUAIMcExgjJxAAgACYAIABEAG8AbgBnAGgAbwBvAG4AIABIAEEATgAg1Vyz2dbIACAAKABoAGEAbgBnAHUAbAAgAGUAbABlAG0AZQBuAHQAcwAsACAAbABlAHQAdABlAHIAcwAgACYAIABzAHkAbABsAGEAYgBsAGUAcwApAEQAcgAuACAASwBlAG4AIABMAHUAbgBkAGUAIAAoAHAAcgBvAGoAZQBjAHQAIABhAHIAYwBoAGkAdABlAGMAdAAsACAAZwBsAHkAcABoACAAcwBlAHQAIABkAGUAZgBpAG4AaQB0AGkAbwBuACAAJgAgAG8AdgBlAHIAYQBsAGwAIABwAHIAbwBkAHUAYwB0AGkAbwBuACkAOwAgAE0AYQBzAGEAdABhAGsAYQAgAEgAQQBUAFQATwBSAEkAIGcNkOhrY4y0ACAAKABwAHIAbwBkAHUAYwB0AGkAbwBuACAAJgAgAGkAZABlAG8AZwByAGEAcABoACAAZQBsAGUAbQBlAG4AdABzACkAOwAgAFoAYQBjAGgAYQByAHkAIABRAHUAaQBuAG4AIABTAGMAaABlAHUAcgBlAG4AIAAoAHYAYQByAGkAYQBiAGwAZQAgAGYAbwBuAHQAIAAmACAAbwB2AGUAcgBhAGwAbAAgAHAAcgBvAGQAdQBjAHQAaQBvAG4AKQBoAHQAdABwAHMAOgAvAC8AZgBvAG4AdABzAC4AZwBvAG8AZwBsAGUALgBjAG8AbQAvAG4AbwB0AG8AaAB0AHQAcAA6AC8ALwB3AHcAdwAuAGEAZABvAGIAZQAuAGMAbwBtAC8AdAB5AHAAZQAvAFQAaABpAHMAIABGAG8AbgB0ACAAUwBvAGYAdAB3AGEAcgBlACAAaQBzACAAbABpAGMAZQBuAHMAZQBkACAAdQBuAGQAZQByACAAdABoAGUAIABTAEkATAAgAE8AcABlAG4AIABGAG8AbgB0ACAATABpAGMAZQBuAHMAZQAsACAAVgBlAHIAcwBpAG8AbgAgADEALgAxAC4AIABUAGgAaQBzACAAbABpAGMAZQBuAHMAZQAgAGkAcwAgAGEAdgBhAGkAbABhAGIAbABlACAAdwBpAHQAaAAgAGEAIABGAEEAUQAgAGEAdAA6ACAAaAB0AHQAcABzADoALwAvAG8AcABlAG4AZgBvAG4AdABsAGkAYwBlAG4AcwBlAC4AbwByAGcAaAB0AHQAcABzADoALwAvAG8AcABlAG4AZgBvAG4AdABsAGkAYwBlAG4AcwBlAC4AbwByAGcATgBvAHQAbwAgAFMAZQByAGkAZgAgAFMAQwBFAHgAdAByAGEATABpAGcAaAB0AE4AbwB0AG8AUwBlAHIAaQBmAFMAQwADAAAAAAAA/7UAMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAf//AA8=';
window.__jdFontB64 = window.__jdFontB64 || {};
window.__jdFontB64.jdTitleFont = window.__JD_TITLE_DESK || window.__JD_TITLE_FONT_B64;

(function(){
  var CDN_BASES = [
    'https://gcore.jsdelivr.net/gh/pingan-sudong/jianda-web@master/',
    'https://cdn.jsdelivr.net/gh/pingan-sudong/jianda-web@master/'
  ];
  window.__pdfLoading = window.__pdfLoading || {};
  window.__jdFontPromises = window.__jdFontPromises || {};

  function report(cb, text, pct, shortTxt){
    if (typeof cb === 'function') {
      try { cb({text: text, pct: pct, short: shortTxt || '加载中…'}); } catch(e){}
    }
  }

  function loadScriptOnce(url, timeoutMs){
    return new Promise(function(res, rej){
      var s = document.createElement('script');
      var settled = false;
      var timer = setTimeout(function(){
        if (settled) return;
        settled = true;
        try { s.onerror = null; s.onload = null; s.parentNode && s.parentNode.removeChild(s); } catch(e){}
        rej(new Error('PDF 组件加载超时'));
      }, timeoutMs || 15000);
      s.async = true;
      s.onload = function(){
        if (settled) return;
        clearTimeout(timer); settled = true;
        if (window.jspdf && window.jspdf.jsPDF) res(true);
        else rej(new Error('PDF 组件内容无效'));
      };
      s.onerror = function(){
        if (settled) return;
        clearTimeout(timer); settled = true;
        rej(new Error('PDF 组件下载失败'));
      };
      s.src = url;
      document.head.appendChild(s);
    });
  }

  function ensureJsPdf(cb){
    if (window.jspdf && window.jspdf.jsPDF) return Promise.resolve(true);
    report(cb, '加载 PDF 组件…', 72, '加载组件…');
    var urls = ['./vendor/jspdf.umd.min.js'].concat(CDN_BASES.map(function(b){ return b + 'vendor/jspdf.umd.min.js'; }));
    var chain = Promise.reject();
    urls.forEach(function(u, idx){
      chain = chain.catch(function(){
        return loadScriptOnce(u, idx === 0 ? 12000 : 15000).catch(function(err){
          // 避免超时后迟到的旧脚本与下一次重复追加冲突；失败清理无效全局引用
          return Promise.reject(err);
        });
      });
    });
    return chain.then(function(){
      if (!(window.jspdf && window.jspdf.jsPDF)) throw new Error('PDF 组件初始化失败');
      return true;
    });
  }

  function cleanB64(s){ return String(s || '').replace(/\s+/g, ''); }

  function quickCheckB64(s){
    if (!s || s.length < 500000) return false;
    try {
      var head = atob(s.slice(0, 12));
      return head.charCodeAt(0) === 0 && head.charCodeAt(1) === 1 && head.charCodeAt(2) === 0 && head.charCodeAt(3) === 0;
    } catch(e) { return false; }
  }

  function fullValidateB64(text){
    var s = cleanB64(text);
    if (s.length < 500000 || s.length % 4 === 1) throw new Error('字体数据未下载完整');
    var bin = atob(s); // 不完整或损坏的 Base64 会在此抛错，绝不会流入 jsPDF
    if (bin.length < 300000 || bin.charCodeAt(0) !== 0 || bin.charCodeAt(1) !== 1 || bin.charCodeAt(2) !== 0 || bin.charCodeAt(3) !== 0) {
      throw new Error('字体文件头校验未通过');
    }
    return s;
  }

  function cacheGet(fk){
    return new Promise(function(res){
      try {
        if (!('caches' in window) || location.protocol.indexOf('http') !== 0) return res(null);
        var key = location.origin + '/__jd_font_cache__/' + fk + '.b64';
        caches.open('jd-pdf-fonts-v1').then(function(c){
          return c.match(key);
        }).then(function(r){
          if (!r) return res(null);
          return r.text().then(function(t){
            var s = cleanB64(t);
            return quickCheckB64(s) ? s : null;
          });
        }).then(res, function(){ res(null); });
      } catch(e) { res(null); }
    });
  }

  function cachePut(fk, clean){
    try {
      if (!('caches' in window) || location.protocol.indexOf('http') !== 0) return;
      var key = location.origin + '/__jd_font_cache__/' + fk + '.b64';
      caches.open('jd-pdf-fonts-v1').then(function(c){
        return c.put(key, new Response(clean, {headers: {'Content-Type': 'text/plain; charset=utf-8'}}));
      }).catch(function(){});
    } catch(e){}
  }

  function fetchFontUrl(url, timeoutMs, sharedCtrl){
    return new Promise(function(res, rej){
      var ctrl = sharedCtrl || (typeof AbortController !== 'undefined' ? new AbortController() : null);
      var settled = false;
      var timer = setTimeout(function(){
        if (settled) return;
        settled = true;
        if (ctrl) { try { ctrl.abort(); } catch(e){} }
        rej(new Error('字体下载超时'));
      }, timeoutMs);
      var opts = ctrl ? {signal: ctrl.signal, cache: 'default'} : {cache: 'default'};
      fetch(url, opts).then(function(r){
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      }).then(function(txt){
        if (settled) return;
        try {
          var clean = fullValidateB64(txt);
          settled = true;
          clearTimeout(timer);
          res({clean: clean, abort: function(){ if (ctrl) try { ctrl.abort(); } catch(e){} }});
        } catch(ve) {
          settled = true; clearTimeout(timer); rej(ve);
        }
      }, function(err){
        if (settled) return;
        settled = true; clearTimeout(timer);
        rej(new Error(err && err.name === 'AbortError' ? '字体请求已中止' : ('字体网络错误 ' + (err && err.message || err))));
      });
    });
  }

  // 多源竞速：同源与快速 CDN 同时请求，首个完整且校验通过的胜出，并立即中止其余慢请求
  function raceFontSources(fk){
    function runRace(urlList, timeoutMs){
      return new Promise(function(resolve, reject){
        var pending = urlList.length;
        var done = false;
        var errs = [];
        var ctrls = [];
        urlList.forEach(function(u){
          var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
          ctrls.push(ctrl);
          fetchFontUrl(u, timeoutMs, ctrl).then(function(r){
            if (done) return;
            done = true;
            ctrls.forEach(function(c){ if (c && c !== ctrl) { try { c.abort(); } catch(e){} } });
            resolve(r.clean);
          }, function(e){
            if (done) return;
            errs.push(e && e.message || String(e));
            pending--;
            if (pending <= 0) {
              done = true;
              reject(new Error('字体下载未完成（' + errs.slice(0,2).join(' / ') + '）'));
            }
          });
        });
      });
    }
    return runRace(['./vendor/font_' + fk + '.b64', CDN_BASES[0] + 'vendor/font_' + fk + '.b64'], 35000).catch(function(){
      return runRace(['./vendor/font_' + fk + '.b64?r=' + Date.now(), CDN_BASES[1] + 'vendor/font_' + fk + '.b64'], 30000);
    });
  }

  function ensureBodyFont(fk, cb){
    if (quickCheckB64(window.__jdFontB64[fk])) return Promise.resolve(window.__jdFontB64[fk]);
    if (window.__jdFontPromises[fk]) return window.__jdFontPromises[fk];

    var t0 = Date.now();
    var timer = setInterval(function(){
      var sec = Math.floor((Date.now() - t0) / 1000);
      report(cb, '正在加载中文字体… 已等待 ' + sec + ' 秒', Math.min(88, 78 + Math.floor(sec / 3)), '下载字体…');
    }, 1000);

    report(cb, '首次导出需加载中文字体，正在准备…', 78, '准备字体…');
    var p = cacheGet(fk).then(function(cached){
      if (cached) return cached;
      report(cb, '正在下载中文字体（首次需下载，之后自动缓存）…', 80, '下载字体…');
      return raceFontSources(fk).then(function(clean){
        cachePut(fk, clean);
        return clean;
      });
    }).then(function(clean){
      clearInterval(timer);
      window.__jdFontB64[fk] = clean;
      delete window.__jdFontPromises[fk]; // 已完成的字体由 __jdFontB64 内存常驻，Promise 不留缓存以便未来重建
      report(cb, '字体就绪，准备排版…', 90, '准备生成…');
      return clean;
    }).catch(function(err){
      clearInterval(timer);
      delete window.__jdFontPromises[fk]; // 关键修复：失败不缓存，下次点击真实重试
      throw err;
    });
    window.__jdFontPromises[fk] = p;
    return p;
  }

  window.__loadPdfLib = function(fontKey, onProgress){
    var fk = window.__JD_FONT_KEYS[fontKey] || fontKey || 'fangsong';
    var lk = 'pdf_' + fk;
    if (window.__pdfLoading[lk]) return window.__pdfLoading[lk];
    var p = ensureJsPdf(onProgress).then(function(){
      return ensureBodyFont(fk, onProgress);
    }).then(function(){
      return true;
    }).catch(function(err){
      delete window.__pdfLoading[lk]; // PDF 组件或字体失败后，允许用户直接重试
      throw err;
    });
    window.__pdfLoading[lk] = p;
    return p;
  };
})();


;

(function(){
'use strict';
/* ===== 在线数据分发与版本判断内核 v4（国内镜像优先 · GitHub兜底 · 全量替换 · 去重校验） ===== */
(function(){
  var BUILT='20261231b', META='jd_data_meta_v3', CACHE='jd_online_data_v3';
  var BASES=['./','https://sudong22.gitee.io/jianda-web/','https://pingan-sudong.github.io/jianda-web/'];
  function ck(u){return String(u||'').replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/\/+$/,'')}
  function ct(t){return String(t||'').replace(/[\s　"'“”‘’·《》<>（）()：:，,。.、\-—]/g,'')}
  window.__JD_norm=window.__JD_norm||{url:ck,title:ct};
  /* 数据合法性 + 去重校验：在线推送支持增/删/改/去重，绝不接受残缺数据集 */
  window.__JD_validate=function(arr){
    if(!Array.isArray(arr)||arr.length<100)return null;
    var seen={},out=[];
    arr.forEach(function(q){
      if(!q||!q.question||!q.answer)return;
      var ku=q.url?ck(q.url):('q:'+ct(q.question).slice(0,60));
      var kt=ct(q.question);
      var key=ku+'|'+kt;
      if(seen[key]||(kt&&seen['t:'+kt]))return;
      seen[key]=1; if(kt)seen['t:'+kt]=1; out.push(q);
    });
    return out.length>=100?out:null;
  };
  function isNewer(a,b){
    a=String(a||'');b=String(b||'');
    if(a===b)return false;
    var ma=a.match(/^(\d{8})([a-z]?)$/),mb=b.match(/^(\d{8})([a-z]?)$/);
    if(ma&&mb)return ma[1]!==mb[1]?ma[1]>mb[1]:ma[2]>mb[2];
    return a>b;
  }
  window.__JD_isNewerBuild=isNewer;
  function restore(){
    try{
      var o=JSON.parse(localStorage.getItem(CACHE)||'null');
      var arr=o&&window.__JD_validate(o.data);
      if(arr&&o.build&&!isNewer(BUILT,o.build)){
        window.JD_DATA=arr;window.__JD_ACTIVE_BUILD=o.build;
      }
    }catch(e){}
  }
  restore();
  window.__JD_ACTIVE_BUILD = window.__JD_ACTIVE_BUILD || BUILT;
  /* 一次性清理旧版按条数合并的缓存键，防止已剔除的重复题回流 */
  try{['jd_cloud_data_v1','jd_cloud_data_v2','jd_data_v1','jd_data_v2','jd_meta_v1','jd_meta_v2','jd_known_ids_v2'].forEach(function(k){localStorage.removeItem(k)})}catch(e){}

  function loadJs(url,cb){
    var s=document.createElement('script'),done=false;
    function fin(ok){if(done)return;done=true;if(s.parentNode)s.parentNode.removeChild(s);cb&&cb(ok)}
    s.src=url+(-1===url.indexOf('?')?'?':'&')+'_t='+Date.now();s.async=true;
    s.onload=function(){fin(true)};
    s.onerror=function(){fin(false)};
    document.head.appendChild(s);
    setTimeout(function(){fin(false)},6000);
  }
  function applyManifest(m,base,cb){
    if(!m||!m.build||!isNewer(m.build,window.__JD_ACTIVE_BUILD||BUILT))return cb&&cb({ok:true,updated:false,build:window.__JD_ACTIVE_BUILD||BUILT});
    var c=null;try{c=JSON.parse(localStorage.getItem(CACHE)||'null')}catch(e){}
    if(c&&c.build===m.build&&c.data){
      var cached=window.__JD_validate(c.data);
      if(cached){
        window.JD_DATA=cached;window.__JD_ACTIVE_BUILD=m.build;
        return cb&&cb({ok:true,updated:true,cached:true,build:m.build,count:cached.length});
      }
    }
    var old=window.JD_DATA||[];
    loadJs(base+(m.dataUrl||('data.'+m.build+'.js')),function(ok){
      if(!ok)return cb&&cb({ok:false,reason:'数据文件加载失败'});
      if(window.__JD_DATA_BUILD!==m.build)return cb&&cb({ok:false,reason:'版本标记不匹配'});
      var arr=window.__JD_validate(window.JD_DATA);
      if(!arr)return cb&&cb({ok:false,reason:'数据结构校验失败'});
      /* 全量替换（不是合并），保证在线推送可以删除重复、修正内容 */
      window.JD_DATA=arr;window.__JD_ACTIVE_BUILD=m.build;
      try{
        localStorage.setItem(CACHE,JSON.stringify({build:m.build,count:arr.length,updated:m.updated||'',data:arr}));
        localStorage.setItem(META,JSON.stringify({build:m.build,count:arr.length,checkedAt:new Date().toISOString()}));
      }catch(e){}
      try{window.dispatchEvent(new CustomEvent('jd:data-updated',{detail:{build:m.build,old:old,data:arr}}))}catch(e){}
      cb&&cb({ok:true,updated:true,build:m.build,count:arr.length,oldCount:old.length});
    });
  }
  window.__JD_checkOnline=function(cb){
    var i=0,best=null,fail='离线或无法连接在线数据源';
    function next(){
      if(i>=BASES.length)return cb&&cb(best||{ok:false,reason:fail});
      var base=BASES[i++];
      loadJs(base+'version.js',function(ok){
        if(!ok){fail='离线或无法连接在线数据源';return next()}
        var m=window.__JD_VERSION;window.__JD_VERSION=null;
        if(!m||!m.build)return next();
        applyManifest(m,base,function(r){
          if(!r||!r.ok){fail=(r&&r.reason)||'数据加载失败';return next()}
          if(r.updated)return cb&&cb(r);
          best=r;next();
        });
      });
    }
    next();
  };
  setTimeout(function(){window.__JD_checkOnline(function(){});},1200);
})();

var DATA=(window.JD_DATA||[]).slice();
DATA.sort(function(a,b){return b.batch-a.batch||String(a.id).localeCompare(String(b.id))});
var PAGE=10;
var LS={get:function(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
// 文件持久层：blob 存 IndexedDB（localStorage 容量不足以存 PDF），刷新后仍可打开
var FDB={
  db:null,
  open:function(cb){
    if(this.db){cb(this.db);return}
    try{
      var r=indexedDB.open('jd_files',1);
      r.onupgradeneeded=function(){try{r.result.createObjectStore('files')}catch(e){}};
      r.onsuccess=function(){FDB.db=r.result;cb(r.result)};
      r.onerror=function(){cb(null)};
    }catch(e){cb(null)}
  },
  put:function(k,blob,cb){
    this.open(function(db){
      if(!db){cb&&cb(false);return}
      try{var tx=db.transaction('files','readwrite');tx.objectStore('files').put(blob,k);tx.oncomplete=function(){cb&&cb(true)};tx.onerror=function(){cb&&cb(false)}}catch(e){cb&&cb(false)}
    });
  },
  get:function(k,cb){
    this.open(function(db){
      if(!db){cb(null);return}
      try{var tx=db.transaction('files','readonly');var rq=tx.objectStore('files').get(k);rq.onsuccess=function(){cb(rq.result||null)};rq.onerror=function(){cb(null)}}catch(e){cb(null)}
    });
  }
};
// 推送消息：仅在官网同步或版本更新带来新增官方答疑时生成，不预置任何假消息
var S={
  tab:'all', view:'list', batch:'all', topic:'all', query:'', sort:'default', page:1,
  // 勾选仅在本次会话内有效：不恢复历史 localStorage，避免"看到4条却说选了7条"
  selected:new Set(), reading:null,
  downloads:LS.get('jd_dl',[]), autoPush:LS.get('jd_push',true), autoVer:LS.get('jd_vercheck',true),
  fontSize:LS.get('jd_fs',0), theme:LS.get('jd_theme','light'), tipShown:false,
  exportPref:LS.get('jd_export_pref',{font:'仿宋',size:16,lh:28}),
  msgs:LS.get('jd_msgs_v3',[])
};
function saveMsgs(){LS.set('jd_msgs_v3',S.msgs)}
function msgYear(m){return m.batch||((m.date||m.time||'').match(/^20\d\d/)||[null,''])[1]||'官方'}
function notifyNewAnswers(fresh){
  if(!fresh||!fresh.length)return 0;
  var have={};S.msgs.forEach(function(m){if(m.qid)have[m.qid]=1});
  var added=0;
  fresh.forEach(function(q){
    if(!q||!q.id||have[q.id])return;
    have[q.id]=1;
    S.msgs.unshift({id:'n_'+q.id,qid:q.id,
      batch:q.batch||((q.date||'').match(/^20\d\d/)||[null,''])[1],
      date:q.date||'',title:q.question||'',time:nowStr(),url:q.url||'',read:false});
    added++;
  });
  if(added){S.msgs.sort(function(a,b){return String(b.time||'').localeCompare(String(a.time||''))});saveMsgs();updateBadge()}
  return added;
}
function baselineNewAnswers(){
  // 内置数据只作为基线写入，绝不生成通知；只有官网实时同步新增才走 notifyNewAnswers
  LS.set('jd_known_ids_v3',DATA.map(function(q){return q.id}));
}
try{localStorage.removeItem('jd_msgs');localStorage.removeItem('jd_msgs_v2');localStorage.removeItem('jd_notified');localStorage.removeItem('jd_known_ids_v2')}catch(e){}
function unreadMsgs(){return S.msgs.filter(function(m){return !m.read})}
function unreadCount(){return unreadMsgs().length}
var $=function(s){return document.querySelector(s)};
var content=$('#content'),filterStrip=$('#filterStrip'),crumb=$('#crumb'),toolrow=$('#toolrow'),mask=$('#mask'),modal=$('#modal'),selbar=$('#selbar');
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* 环境识别：
   1) 原生 App(Capacitor)：走 FileExporter 写真实文件并打开；
   2) 系统浏览器：a.download 是真实下载；
   3) 微信/QQ 内置浏览器：无法写本地，只提示。 */
function inWechat(){return /MicroMessenger/i.test(navigator.userAgent||'')}
function inMobileWebview(){return /MicroMessenger|QQ\//i.test(navigator.userAgent||'')}
function inNativeApp(){var C=window.Capacitor;return !!(C&&typeof C.isNativePlatform==='function'&&C.isNativePlatform())}
function canRealDownload(){return inNativeApp()||!inMobileWebview()}
// Blob -> base64（原生桥用）
function blobToB64(blob){return new Promise(function(res,rej){var fr=new FileReader();fr.onload=function(){var s=String(fr.result||''),i=s.indexOf(',');res(i>=0?s.slice(i+1):s)};fr.onerror=function(){rej(new Error('读取文件失败'))};fr.readAsDataURL(blob)})}
// 统一保存：原生走 FileExporter（真实写文件+打开），浏览器走 a.download。cb(ok) 回调
function saveBlob(blob,name,cb){
  if(inNativeApp()){
    return blobToB64(blob).then(function(b64){
      var C=window.Capacitor,CH=64*1024,total=Math.max(1,Math.ceil(b64.length/CH));
      return C.nativePromise('FileExporter','begin',{name:name}).then(function(){
        var chain=Promise.resolve();
        for(var i=0;i<total;i++){(function(idx){chain=chain.then(function(){return C.nativePromise('FileExporter','write',{chunk:b64.slice(idx*CH,(idx+1)*CH)})})})(i)}
        return chain;
      }).then(function(){return C.nativePromise('FileExporter','finish',{name:name,mime:blob.type||'application/octet-stream'})});
    }).then(function(){cb&&cb(true)}).catch(function(){cb&&cb(false)});
  }
  var url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();document.body.removeChild(a);
  setTimeout(function(){URL.revokeObjectURL(url)},60000);cb&&cb(true);return Promise.resolve(true);
}
function batches(){var m={};DATA.forEach(function(q){m[q.batch]=m[q.batch]||(q.batchTitle||'')});return m}
function topics(){var m={};DATA.forEach(function(q){m[q.topic]=(m[q.topic]||0)+1});return m}
function hl(t,q){t=esc(t);if(!q)return t;try{return t.replace(new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi'),'<mark>$1</mark>')}catch(e){return t}}

function renderSubTitle(){
  var yrs=Object.keys(batches()).sort();var yrTxt=yrs.length?(yrs[0]+'—'+yrs[yrs.length-1]+'年'):'';var full='最高人民检察院官网 · '+DATA.length+' 条 · '+yrTxt+' · 已同步 '+LS.get('jd_sync','2026-12-30 12:00');
  var short='最高人民检察院官网 · '+DATA.length+' 条';
  var el=$('#subTitle');
  el.textContent=(window.innerWidth<380)?short:full;
  el.setAttribute('title',full);
}
window.addEventListener('resize',function(){if(DATA&&DATA.length)renderSubTitle()},{passive:true});

var TABS=[
  {k:'all',t:'全部',d:'M4 5h16M4 12h16M4 19h10'},
  {k:'category',t:'分类',d:'M4 5h16v4H4zM4 13h7v6H4zM13 13h7v6h-7z'},
  {k:'download',t:'下载',d:'M12 3v12m0 0l-4-4m4 4l4-4M4 19h16'},
  {k:'update',t:'更新',d:'M12 3a9 9 0 1 0 9 9M12 7v5l3 2'}
];
function renderTabs(){
  $('#tabbar').innerHTML=TABS.map(function(x){return '<button class="tab '+(S.tab===x.k?'active':'')+'" data-tab="'+x.k+'"><span class="dotind"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+x.d+'"/></svg>'+x.t+'</button>'}).join('');
  Array.prototype.forEach.call(document.querySelectorAll('.tab'),function(b){b.onclick=function(){switchTab(b.getAttribute('data-tab'))}});
}
function switchTab(k){
  S.tab=k;S.selected.clear();persistSel();S.page=1;S.query='';$('#searchInput').value='';$('#searchClear').classList.remove('show');
  S.view=(k==='download')?'download':(k==='update')?'update':'list';
  renderAll();window.scrollTo(0,0);
}

/* 顶部横条：批次 / 分类，一行可左右滑 */
function renderFilterStrip(){
  if(S.view!=='list'||(S.tab!=='all'&&S.tab!=='category')){filterStrip.classList.add('hidden');return}
  filterStrip.classList.remove('hidden');
  var html='',enable=!S.query; // 检索时禁用筛选（检索结果全局）
  if(S.tab==='all'){
    var bm=batches();
    html+='<div class="chip '+(S.batch==='all'?'active':'')+'" data-b="all">全部<span class="n">'+DATA.length+'</span></div>';
    Object.keys(bm).sort(function(a,b){return b-a}).forEach(function(b){
      var c=DATA.filter(function(q){return q.batch==b}).length;
      html+='<div class="chip '+(String(S.batch)===String(b)?'active':'')+'" data-b="'+b+'">'+b+'年<span class="n">'+c+'</span></div>';
    });
  }else if(S.tab==='category'){
    var tm=topics();
    html+='<div class="chip '+(S.topic==='all'?'active':'')+'" data-t="all">全部</div>';
    Object.keys(tm).sort(function(a,b){return tm[b]-tm[a]}).forEach(function(t){
      html+='<div class="chip '+(S.topic===t?'active':'')+'" data-t="'+esc(t)+'">'+esc(t)+'<span class="n">'+tm[t]+'</span></div>';
    });
  }
  filterStrip.innerHTML=html;
  filterStrip.style.opacity=enable?'1':'.5';
  Array.prototype.forEach.call(filterStrip.querySelectorAll('.chip'),function(c){
    c.onclick=function(){
      if(filterStrip.dataset.dragging==='1')return; // 拖拽横滑时不误触发点击
      if(!enable)return;
      if(c.hasAttribute('data-b'))S.batch=c.getAttribute('data-b');
      else S.topic=c.getAttribute('data-t');
      S.selected.clear();persistSel();S.page=1;renderAll();
    };
  });
}

function renderCrumb(){
  if(S.view==='list'){crumb.classList.add('hidden');return}
  crumb.classList.remove('hidden');
  if(S.view==='reader'){
    var lv1=(S.tab==='category'?'分类':'全部');
    var lv2=(S.tab==='category'&&S.topic!=='all')?S.topic:((S.tab==='all'&&S.batch!=='all')?(S.batch+'年'):lv1);
    crumb.innerHTML='<span class="c" data-lv="0">'+lv1+'</span><span class="sep">›</span><span class="c" data-lv="1">'+esc(lv2)+'</span><span class="sep">›</span><span class="c cur" data-lv="2">问答详情</span>';
    Array.prototype.forEach.call(crumb.querySelectorAll('.c'),function(c){c.onclick=function(){var lv=+c.getAttribute('data-lv');if(lv<2){S.view='list';S.reading=null}renderAll()}});
  }else crumb.innerHTML='';
}

function renderToolrow(){
  if(S.view!=='list'){toolrow.classList.add('hidden');return}
  toolrow.classList.remove('hidden');
  var arr=currentList(),pages=Math.max(1,Math.ceil(arr.length/PAGE));
  toolrow.innerHTML='<span class="count">共 <b>'+arr.length+'</b> 条 · 第 '+S.page+'/'+pages+' 页</span><span class="spacer"></span>'+
    '<button class="lnk" id="selPageBtn">全选本页</button><button class="lnk" id="sortBtn">排序 ⌄</button>';
  $('#selPageBtn').onclick=selectPage;$('#sortBtn').onclick=cycleSort;
}

var SEARCH_MAP={};
function rebuildSearchIndex(){
  SEARCH_MAP={};
  DATA.forEach(function(q,i){
    q.__search=[q.question,q.askContent,q.answer,q.topic,q.category,q.batchTitle,
      q.consultant,q.expert,q.answerUnit,q.source,q.date,q.url].join(' ').toLowerCase();
    SEARCH_MAP[q.id]=q;
  });
}
function searchTokens(s){return String(s||'').trim().toLowerCase().split(/\s+/).filter(Boolean)}
function currentList(){
  var arr=DATA;
  if(!S.query){
    if(S.tab==='all'&&S.batch!=='all')arr=arr.filter(function(q){return String(q.batch)===String(S.batch)});
    if(S.tab==='category'&&S.topic!=='all')arr=arr.filter(function(q){return q.topic===S.topic});
  }
  var _toks=searchTokens(S.query);
  if(_toks.length)arr=arr.filter(function(q){var s=q.__search||'';return _toks.every(function(k){return s.indexOf(k)>=0})});
  if(S.sort==='batchDesc')arr=arr.slice().sort(function(a,b){return b.batch-a.batch});
  if(S.sort==='batchAsc')arr=arr.slice().sort(function(a,b){return a.batch-b.batch});
  return arr;
}
function pageSlice(arr){var s=(S.page-1)*PAGE;return arr.slice(s,s+PAGE)}

function renderList(){
  var arr=currentList(),pageArr=pageSlice(arr);
  if(!arr.length){content.innerHTML='<div class="empty"><div class="ico">🔍</div><p>没有找到相关内容</p><p>换个关键词或筛选试试</p></div>';updateSelbar();return}
  var html='<div class="list">';
  pageArr.forEach(function(q){
    var sel=S.selected.has(q.id);
    html+='<div class="qa '+(sel?'sel':'')+'" data-id="'+q.id+'">'+
      '<div class="qa-body" data-open="'+q.id+'">'+
        '<div class="qa-meta"><span class="badge">'+q.batch+'年</span><span class="badge topic">'+esc(q.topic)+'</span><span class="date">'+esc(q.date||'')+'</span></div>'+
        '<p class="qa-q">'+hl(q.question,S.query)+'</p><p class="qa-a">'+hl(q.answer,S.query)+'</p>'+
        '<div class="qa-foot">阅读全文 ›</div></div>'+
      '<button class="pick" data-pick="'+q.id+'" aria-label="选择"><span class="circle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></span></button>'+
    '</div>';
  });
  html+='</div>'+renderPager(arr.length);
  content.innerHTML=html;
  Array.prototype.forEach.call(content.querySelectorAll('[data-pick]'),function(b){b.onclick=function(e){e.stopPropagation();togglePick(b.getAttribute('data-pick'))}});
  Array.prototype.forEach.call(content.querySelectorAll('[data-open]'),function(b){b.onclick=function(){openReader(b.getAttribute('data-open'))}});
  Array.prototype.forEach.call(content.querySelectorAll('[data-pg]'),function(b){b.onclick=function(){var v=b.getAttribute('data-pg');if(v==='prev')S.page=Math.max(1,S.page-1);else if(v==='next')S.page=Math.min(Math.ceil(arr.length/PAGE),S.page+1);else S.page=+v;renderAll();window.scrollTo(0,0)}});
  updateSelbar();
}
function pageNums(cur,total){
  var a=[];if(total<=7){for(var i=1;i<=total;i++)a.push(i);return a}
  a.push(1);if(cur>4)a.push('…');
  var s=Math.max(2,cur-1),e=Math.min(total-1,cur+1);for(var i=s;i<=e;i++)a.push(i);
  if(cur<total-3)a.push('…');a.push(total);return a;
}
function renderPager(total){
  var pages=Math.max(1,Math.ceil(total/PAGE));if(pages<=1)return '';
  var html='<div class="pager"><button data-pg="prev" '+(S.page===1?'disabled':'')+'>‹</button>';
  pageNums(S.page,pages).forEach(function(p){if(p==='…')html+='<span class="gap">…</span>';else html+='<button data-pg="'+p+'" class="'+(p===S.page?'active':'')+'">'+p+'</button>'});
  html+='<button data-pg="next" '+(S.page===pages?'disabled':'')+'>›</button></div>';
  return html;
}
function togglePick(id){if(S.selected.has(id))S.selected.delete(id);else S.selected.add(id);persistSel();renderList()}
function selectPage(){pageSlice(currentList()).forEach(function(q){S.selected.add(q.id)});persistSel();renderList()}
function cycleSort(){var o=['default','batchDesc','batchAsc'];S.sort=o[(o.indexOf(S.sort)+1)%o.length];S.selected.clear();persistSel();S.page=1;renderList()}
function persistSel(){LS.set('jd_sel',Array.from(S.selected))}

function openReader(id){S.reading=DATA.filter(function(q){return q.id===id})[0];if(!S.reading)return;S.view='reader';renderAll()}
function readerFs(){if(S.fontSize)return S.fontSize;var w=window.innerWidth||360;if(w>=1024)return 17;if(w>=400)return 16.5;return 16}
var jdFsT=null;
function jdFsRefresh(){if(S.view!=='reader'||S.fontSize)return;var el=document.querySelector('#content .reader');if(!el)return;var fs=readerFs();el.style.setProperty('--rfs',fs+'px');el.style.setProperty('--rfsT',readerFsT(fs)+'px');var ind=document.getElementById('fsInd');if(ind)ind.textContent='字号 '+fs}
window.addEventListener('resize',function(){clearTimeout(jdFsT);jdFsT=setTimeout(jdFsRefresh,200)});
window.addEventListener('orientationchange',function(){clearTimeout(jdFsT);jdFsT=setTimeout(jdFsRefresh,320)})
function readerFsT(fs){return Math.round((19+(fs-16)*0.6)*10)/10}
function renderReader(){
  try{document.body.classList.toggle('nightmode',S.theme==='night')}catch(e){}
  var fs=readerFs(),tf=readerFsT(fs);
  var q=S.reading,cls='reader'+(S.theme==='night'?' night':'')+(S.theme==='eye'?' eye':'');
  content.innerHTML='<div class="'+cls+'" style="--rfs:'+fs+'px;--rfsT:'+tf+'px">'+
    '<div class="read-toolbar"><button data-rs="minus" title="缩小字号">A−</button><button data-rs="plus" title="放大字号">A＋</button><span class="fs-ind" id="fsInd">字号 '+fs+'</span><button data-rs="light" class="'+(S.theme==='light'?'on':'')+'">浅色</button><button data-rs="eye" class="'+(S.theme==='eye'?'on':'')+'">护眼</button><button data-rs="night" class="'+(S.theme==='night'?'on':'')+'">夜间</button></div>'+
    '<div class="r-head"><h2 class="r-title">'+esc(q.question)+'</h2><div class="r-meta"><span class="badge">'+q.batch+'年 '+esc(q.batchTitle&&q.batchTitle!==q.batch+'年'?q.batchTitle:'')+'</span><span class="badge topic">'+esc(q.topic)+'</span>'+(q.date?'<span>'+esc(q.date)+'</span>':'')+'</div></div>'+
    '<div class="r-body">'+esc(q.answer)+'</div>'+
    '<div style="margin-top:26px;padding-top:16px;border-top:1px solid var(--rd-line);font-size:11.5px;color:var(--rd-ink3);line-height:1.8">来源：'+esc(q.source||'最高人民检察院官网「检答网集萃」')+'<br>答疑人：'+esc(q.expert||'—')+'　咨询人：'+esc(q.consultant||'—')+(q.url?'<br>官方原文：'+esc(q.url):'')+'</div>'+
    '<div style="display:flex;gap:8px;margin-top:18px;flex-wrap:wrap">'+(q.url?'<a class="sbtn pdf" style="flex:1 1 100%;text-align:center;text-decoration:none" href="'+esc(q.url)+'" target="_blank" rel="noopener">查看官方原文 ↗</a>':'')+'<button class="sbtn pdf" style="flex:1" data-dl-one="pdf">下载本条 PDF</button><button class="sbtn md" style="flex:1" data-dl-one="md">下载本条 MD</button></div></div>';
  Array.prototype.forEach.call(content.querySelectorAll('[data-rs]'),function(b){b.onclick=function(){var a=b.getAttribute('data-rs');if(a==='minus')S.fontSize=Math.max(13,Math.round((readerFs()-1)*10)/10);if(a==='plus')S.fontSize=Math.min(24,Math.round((readerFs()+1)*10)/10);if(a==='light'||a==='eye'||a==='night')S.theme=a;LS.set('jd_fs',S.fontSize);LS.set('jd_theme',S.theme);renderReader()}});
  Array.prototype.forEach.call(content.querySelectorAll('[data-dl-one]'),function(b){b.onclick=function(){doDownload([q],b.getAttribute('data-dl-one'))}});
  window.scrollTo(0,0);
}

function renderDownload(){
  var tip=canRealDownload()
    ? '下载的文件已保存到浏览器 / 系统下载目录，退出网页后可在「文件管理 / 下载」中找到并打开。应用内也保留了一份，点「打开」即可阅读。'
    : '⚠️ 微信 / QQ 内网页无法写入手机本地文件。下载内容保存在应用内，点「打开」即可离线阅读（这不是手机里的文件）。要导出为手机文件：点右上角「···」→「在浏览器中打开」本页后重新下载。';
  var html='<div style="padding:14px 16px 4px;font-size:11.5px;color:var(--ink-3);line-height:1.75">'+tip+'</div>';
  if(!S.downloads.length)html+='<div class="empty"><div class="ico">⬇️</div><p>还没有下载的文件</p><p>在列表点右侧圆圈勾选，或从阅读页下载</p></div>';
  else{html+='<div style="padding:6px 12px 20px">';S.downloads.slice().reverse().forEach(function(d){
    html+='<div class="dl-item"><div class="dl-ic '+(d.fmt==='md'?'md':'')+'">'+(d.fmt==='md'?'MD':'PDF')+'</div><div class="dl-info"><div class="n">'+esc(d.name)+'</div><div class="p">📁 应用内文档（'+(d.fmt==='md'?'MD':'PDF')+'）</div><div class="s">✓ '+esc(d.size)+' · '+esc(d.time)+'</div></div><button class="dl-open" data-openfile="'+d.id+'">打开</button></div>'});
    html+='</div>'}
  content.innerHTML=html;
  Array.prototype.forEach.call(content.querySelectorAll('[data-openfile]'),function(b){b.onclick=function(){openFile(b.getAttribute('data-openfile'))}});
}
function b64toBlob(b64,mime){
  try{
    var bin=atob(b64),len=bin.length,arr=new Uint8Array(len);
    for(var i=0;i<len;i++)arr[i]=bin.charCodeAt(i);
    return new Blob([arr],{type:mime||'application/octet-stream'});
  }catch(e){return null}
}
// 把一份问答数据渲染成应用内公文式阅读视图（纯 HTML，不依赖 PDF 渲染，微信/任意浏览器都能打开）
function renderDocView(list,d,vb,saveBtn){
  var title=d.title||d.name;
  var h='<div class="vdoc"><div class="vdoc-h"><div class="t">'+esc(title)+'</div><div class="s">最高人民检察院官网 · 检答网精选荟萃 · 共 '+list.length+' 条</div></div>';
  list.forEach(function(x,i){
    var q=x.q||x.question||'',a=x.a||x.answer||'';
    // 抽离正文末尾署名块，单独成行展示
    var ans=String(a),sign='';
    var m=ans.match(/(\n|\r)+\s*咨询人[：:][\s\S]*$/);
    if(m){ans=ans.slice(0,m.index);
      var c=(m[0].match(/咨询人[：:]\s*([\s\S]*?)(?=答疑专家[：:]|$)/)||[])[1];
      var e=(m[0].match(/答疑专家[：:]\s*([\s\S]*)$/)||[])[1];
      function cl(s){return String(s||'').replace(/\s+/g,' ').trim()}
      if(cl(c))sign+='咨询人：'+cl(c)+'<br>';
      if(cl(e))sign+='答疑人：'+cl(e);
    }else{
      if(x.consultant)sign+='咨询人：'+esc(x.consultant)+'<br>';
      if(x.expert)sign+='答疑人：'+esc(x.expert);
    }
    h+='<div class="vdoc-item">';
    h+='<div class="vdoc-meta">'+((x.batch||x.b)?(x.batch||x.b)+'年':'')+(x.t||x.topic?' · '+esc(x.t||x.topic):'')+(x.d||x.date?' · '+esc(x.d||x.date):'')+'</div>';
    h+='<div class="vdoc-q">'+(i+1)+'. '+esc(q)+'</div>';
    h+='<div class="vdoc-a">'+esc(ans)+'</div>';
    if(sign)h+='<div class="vdoc-sign">'+sign+'</div>';
    if(x.url)h+='<div class="vdoc-sign"><a href="'+esc(x.url)+'" target="_blank" rel="noopener" style="color:var(--blue-600);word-break:break-all">官方原文链接：'+esc(x.url)+' ↗</a></div>';
    h+='</div>';
  });
  h+='</div>';
  vb.innerHTML=h;
  // 顶栏"导出"：系统浏览器真实下载到本地；微信/QQ 内引导用浏览器打开后再导出
  saveBtn.style.display='';
  saveBtn.textContent='导出到本地';
  saveBtn.onclick=function(){
    var nm=d.name||title;
    if(!canRealDownload()){
      showModal('<div class="m-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"/></svg></div><h3>需用系统浏览器导出</h3><p class="sub">微信 / QQ 内无法把文件写入手机本地目录。<br>当前内容已保存在应用「下载」，点「打开」即可阅读。<br>要导出为真正的手机文件：点右上角「···」→「在浏览器中打开」，再点本页「导出到本地」。</p><div class="m-actions"><button class="go" id="expTip">知道了</button></div>');
      $('#expTip').onclick=closeModal;
      return;
    }
    function realDownload(blob){
      saveBtn.textContent='导出中…';
      saveBlob(blob,nm,function(ok){
        saveBtn.textContent='导出到本地';
        var h3=inNativeApp()?(ok?'已保存到手机并打开':'保存失败，请重试'):'已下载到本地';
        var sub=inNativeApp()?'请到手机「下载」目录查看':'请到浏览器 / 系统下载目录查看';
        showModal('<div class="m-ic ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg></div><h3>'+h3+'</h3><p class="sub">'+esc(nm)+' · '+sub+'</p><div class="m-actions"><button class="go" id="expOk">知道了</button></div>');
        $('#expOk').onclick=closeModal;
      });
    }
    if(d.fmt==='md'){
      var txt=buildMD(list,title);realDownload(new Blob([txt],{type:'text/markdown;charset=utf-8'}));
    }else{
      saveBtn.textContent='生成中…';
      var p=S.exportPref||{font:'仿宋',size:16,lh:28};
      window.__loadPdfLib(p.font).then(function(){
        exportPDF(list,title,p,realDownload,function(){saveBtn.textContent='重试导出'});
      }).catch(function(){saveBtn.textContent='重试导出'});
    }
  };
}
function viewerFail(vb,saveBtn,d){
  vb.innerHTML='<div class="viewer-loading" style="flex-direction:column;gap:16px;text-align:center;padding:40px 28px">'+
    '<div style="font-size:15px;color:var(--ink)">这条是旧版本记录</div>'+
    '<span style="font-size:12px;color:var(--ink-2);line-height:1.8">它下载于内容本地保存功能之前，原文已无法恢复。<br>请回到列表重新勾选下载一次，即可在应用内阅读。</span>'+
    '<button class="vredl" id="vRedl">去重新下载</button></div>';
  saveBtn.style.display='none';
  var rb=document.getElementById('vRedl');
  if(rb)rb.onclick=function(){closeViewer();switchTab('all')};
}
function openFile(id){
  var d=S.downloads.filter(function(x){return x.id===id})[0];if(!d)return;
  var v=document.getElementById('viewer'),vb=document.getElementById('vBody'),vt=document.getElementById('vTitle'),saveBtn=document.getElementById('vSave');
  vt.textContent=d.name;
  vb.innerHTML='<div class="viewer-loading"><span class="spin"></span>正在打开…</div>';
  v.classList.add('show');
  // 优先用内容快照渲染（下载时保存，最可靠，不依赖任何缓存/PDF 渲染）
  if(d.snap&&d.snap.length){renderDocView(d.snap,d,vb,saveBtn);return}
  // 其次用 ID 从内联数据取回（老记录也有 IDs）
  if(d.ids&&d.ids.length){
    var list=d.ids.map(function(qid){return DATA.filter(function(q){return q.id===qid})[0]}).filter(Boolean);
    if(list.length===d.ids.length){renderDocView(list,d,vb,saveBtn);return}
  }
  // 最后：MD 老记录用文本
  if(d.text){renderDocView([{q:d.name,a:d.text}],d,vb,saveBtn);return}
  viewerFail(vb,saveBtn,d);
}
function closeViewer(){document.getElementById('viewer').classList.remove('show')}

function renderUpdate(){
  content.innerHTML=
  '<div class="card-sec"><div class="sec-h">内容更新 · 在线数据分发（无需重装）</div>'+
    '<div class="up-row"><div class="up-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg></div><div class="up-tx"><div class="t">检答网精选荟萃 · 数据版 '+esc(window.__JD_ACTIVE_BUILD||'20261231b')+'</div><div class="d">当前 '+DATA.length+' 条 · 版本清单在线推送，支持新增 / 修订 / 去重的全量更新</div></div><button class="up-btn" id="uContent">检查内容更新</button></div>'+
    '<div class="up-row"><div class="up-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/></svg></div><div class="up-tx"><div class="t">新答复自动推送</div><div class="d">有最新答复时弹出通知提醒</div></div><div class="toggle '+(S.autoPush?'on':'')+'" id="tPush"></div></div></div>'+
  '<div class="card-sec"><div class="sec-h">版本更新</div>'+
    '<div class="up-row"><div class="up-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3a9 9 0 1 0 9 9M12 7v5l3 2"/></svg></div><div class="up-tx"><div class="t">当前版本 <span class="ver-badge">v'+(window.JDVersion?JDVersion.current:'2.0.3')+'</span></div><div class="d">检查更新弹出日志，点更新显示下载进度</div></div><button class="up-btn ghost" id="uVer">检查版本</button></div>'+
    '<div class="up-row"><div class="up-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg></div><div class="up-tx"><div class="t">启动时自动检查版本</div><div class="d">进入应用时静默检查新版本</div></div><div class="toggle '+(S.autoVer?'on':'')+'" id="tVer"></div></div></div>'+
  '<div class="card-sec"><div class="sec-h">显示问题反馈</div><div class="up-row"><div class="up-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/></svg></div><div class="up-tx"><div class="t">邮件反馈</div><div class="d">自动附带机型、屏幕、安全区和页面状态；截图请手动添加</div></div><button class="up-btn ghost" id="uEmail">发邮件</button></div><div class="up-row"><div class="up-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg></div><div class="up-tx"><div class="t">复制诊断信息</div><div class="d">邮箱不可用时，可复制后发到群聊或工单</div></div><button class="up-btn ghost" id="uCopyDiag">复制</button></div></div>'+'<div style="text-align:center;color:var(--ink-3);font-size:11px;padding:18px 0 30px;line-height:1.9">检答网精选荟萃 · 内容源自最高人民检察院官网「检答网集萃」<br>纯文字阅读器 · 手机 / 平板自适应<br><span style="opacity:.7">非官方学习汇编 · 仅供学习研究参考</span></div>';
  $('#uContent').onclick=function(){checkUpdate('content')};var _uVer=$('#uVer');if(_uVer)_uVer.onclick=function(){checkUpdate('version')};
  $('#tPush').onclick=function(){S.autoPush=!S.autoPush;LS.set('jd_push',S.autoPush);renderUpdate()};
  var _tVer=$('#tVer');if(_tVer)_tVer.onclick=function(){S.autoVer=!S.autoVer;LS.set('jd_vercheck',S.autoVer);renderUpdate()};
  var emailBtn=$('#uEmail'),copyBtn=$('#uCopyDiag');
  if(emailBtn)emailBtn.onclick=openFeedbackEmail;
  if(copyBtn)copyBtn.onclick=copyDiagnostics;
}

function updateSelbar(){
  if(S.selected.size>0){
    selbar.classList.add('show');
    selbar.innerHTML='<div class="sinfo">已选 <b>'+S.selected.size+'</b> 条</div><button class="sbtn" id="sbCancel">取消</button><button class="sbtn pdf" id="sbPdf">PDF</button><button class="sbtn md" id="sbMd">MD</button>';
    $('#sbCancel').onclick=function(){S.selected.clear();persistSel();renderList()};
    $('#sbPdf').onclick=function(){openFormatDialog('pdf')};$('#sbMd').onclick=function(){openFormatDialog('md')};
  }else selbar.classList.remove('show');
}
function showModal(h){try{hideToast()}catch(e){}modal.innerHTML=h;mask.classList.add('show')}
function closeModal(){mask.classList.remove('show')}
mask.onclick=function(e){if(e.target===mask)closeModal()};
document.getElementById('vClose').onclick=closeViewer;
function selectedList(){
  // 按当前数据顺序（批次降序）返回已选条目，保证"看到几条就下载几条"
  var ids=Array.from(S.selected);
  return DATA.filter(function(q){return ids.indexOf(q.id)>=0});
}
function selectedListHTML(list){
  var h='<div class="pick-list">';
  list.forEach(function(q,i){h+='<div class="pick-row"><span class="pr-n">'+(i+1)+'</span><span class="pr-t">'+q.batch+'年 · '+esc((q.topic||'')+' '+q.question)+'</span></div>'});
  return h+'</div>';
}
function openFormatDialog(fmt){
  var list=selectedList(),n=list.length;
  var envTip=canRealDownload()
    ? '<div class="env-tip ok">✓ 当前为系统浏览器，下载后文件会保存到浏览器 / 系统下载目录，退出网页后仍可在本地打开。</div>'
    : '<div class="env-tip warn">⚠️ 当前在微信 / QQ 内：无法写入手机本地文件，下载后仅保存在应用内、可点「打开」阅读。要得到真正的手机文件，请先点右上角「···」→「在浏览器中打开」。</div>';
  showModal('<div class="m-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"/></svg></div><h3>下载已选 '+n+' 条问答</h3><p class="sub">以下清单即本次将下载的全部内容，请核对</p>'+
    envTip+selectedListHTML(list)+
    '<div class="fmt-opts"><div class="fmt-opt pdf '+(fmt==='pdf'?'sel':'')+'" data-f="pdf"><div class="fi">PDF</div><div class="ft">公文格式 · 字体可选</div></div><div class="fmt-opt md '+(fmt==='md'?'sel':'')+'" data-f="md"><div class="fi">MD</div><div class="ft">纯文本 · 轻量易存</div></div></div>'+
    '<div class="exp-opts" id="expOpts" style="'+(fmt==='pdf'?'':'display:none')+'">'+
      '<div class="exp-row"><span>公文字体</span><select id="expFont"><option value="仿宋">仿宋（公文默认）</option><option value="宋体">宋体</option><option value="黑体">黑体</option><option value="楷体">楷体</option></select></div>'+
      '<div class="exp-row"><span>字号</span><select id="expSize"><option value="16">三号 16pt</option><option value="14">四号 14pt</option><option value="12">小四 12pt</option></select></div>'+
      '<div class="exp-row"><span>行距</span><select id="expLh"><option value="28">28pt（公文标准）</option><option value="24">24pt（紧凑）</option></select></div>'+
      '<div class="exp-note">按 GB/T 9704 公文格式排版，字体嵌入 PDF，任何设备打开效果一致</div>'+
    '</div>'+
    '<div class="m-actions"><button class="ghost" id="fmtCancel">取消</button><button class="go" id="fmtGo">开始下载</button></div>');
  var chosen=fmt;
  var pref={font:'仿宋',size:16,lh:28};
  if(S.exportPref){pref.font=S.exportPref.font||pref.font;pref.size=Number(S.exportPref.size)||pref.size;pref.lh=Number(S.exportPref.lh)||pref.lh}
  $('#expFont').value=pref.font;$('#expSize').value=String(pref.size);$('#expLh').value=String(pref.lh);
  function savePref(){
    pref={font:$('#expFont').value,size:Number($('#expSize').value),lh:Number($('#expLh').value)};
    S.exportPref=pref;LS.set('jd_export_pref',pref);
  }
  ['expFont','expSize','expLh'].forEach(function(id){$('#'+id).onchange=savePref});
  Array.prototype.forEach.call(modal.querySelectorAll('.fmt-opt'),function(o){o.onclick=function(){chosen=o.getAttribute('data-f');Array.prototype.forEach.call(modal.querySelectorAll('.fmt-opt'),function(x){x.classList.toggle('sel',x===o)});var eo=$('#expOpts');if(eo)eo.style.display=chosen==='pdf'?'':'none'}});
  $('#fmtCancel').onclick=closeModal;
  $('#fmtGo').onclick=function(){savePref();closeModal();doDownload(selectedList(),chosen,pref)};
}
function doDownload(list,fmt,pref){
  if(!list.length)return;
  var title=list.length===1?(String(list[0].question||'检答网答疑').replace(/[\\/:*?"<>|]/g,'').slice(0,30)):('检答网精选荟萃_'+list.length+'条');
  showModal('<div class="m-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"/></svg></div><h3>正在生成 '+fmt.toUpperCase()+' 文件…</h3><p class="sub">共 '+list.length+' 条问答 · 请稍候</p>'+
    '<div class="prog-wrap"><div class="prog-lbl"><span id="pTxt">准备中…</span><span id="pPct">0%</span></div><div class="prog"><i id="pBar"></i></div><div class="prog-detail"><span id="pStage">正在整理内容</span><span>下载进度</span></div></div>');
  var stages=[['整理内容',18],['排版正文',40],['生成文件',68],[canRealDownload()?'写入本地':'存入应用内',88]],si=0;
  var timer=setInterval(function(){
    var p=si<stages.length?stages[si][1]:92;
    setProg(p,stages[si]?stages[si][0]:'即将完成');si++;
    if(si>=stages.length)clearInterval(timer);
  },320);
  function setProg(p,t){var bar=$('#pBar');if(bar){bar.style.width=p+'%';$('#pPct').textContent=p+'%';$('#pTxt').textContent=t;$('#pStage').textContent=t}}
  setTimeout(function(){
    clearInterval(timer);
    if(fmt==='md'){
      setProg(92,'生成文件…');
      var text=buildMD(list,title),blob=new Blob([text],{type:'text/markdown;charset=utf-8'});
      setProg(100,'完成 ✓');finish(blob,title+'.md','md',blob.size,text);
    }else{
      setProg(70,'加载 PDF 组件…');
      var p=pref||S.exportPref||{font:'仿宋',size:16,lh:28};
      window.__loadPdfLib(p.font,function(info){ setProg(info.pct||76, info.text||'准备字体…'); }).then(function(){
        setProg(93,'生成 PDF…');
        exportPDF(list,title,p,function(blob){ setProg(100,'完成 ✓'); finish(blob,title+'.pdf','pdf',blob.size,null); },pdfFail);
      }).catch(pdfFail);
    }
  },250);
  function pdfFail(err){
    var raw=String(err&&err.message||err||'未知错误');
    var friendly=/超时|timeout|网络|network|fetch|HTTP/i.test(raw)?'字体或 PDF 组件下载超时/未完成，常见原因是当前网络较慢或访问链路波动。':'文件生成未完成，可能是字体或组件资源尚未加载完整。';
    showModal('<h3>导出失败</h3><p class="sub">'+esc(friendly)+'<br>请点击「重试导出」再试一次（无需刷新页面）；若多次失败，可先改用 MD 格式导出。</p><p style="font-size:11px;color:var(--ink-3);word-break:break-all;margin:-6px 0 14px">技术信息：'+esc(raw.slice(0,120))+'</p><div class="m-actions"><button class="ghost" id="errOk">知道了</button><button class="go" id="errRetry">重试导出</button></div>');
    $('#errOk').onclick=closeModal;
    $('#errRetry').onclick=function(){closeModal();doDownload(list,fmt,pref)};
  }
  function finish(blob,name,f,size,text){
    var native=inNativeApp(),real=canRealDownload();
    // 记录里保存内容快照 + 标题：打开时直接用应用内阅读视图渲染
    var snap=list.map(function(q){return {q:q.question,a:q.answer,b:q.batch,t:q.topic,bt:q.batchTitle,d:q.date}});
    var rec={id:'dl'+Date.now(),name:name,fmt:f,size:fmtSize(size),time:nowStr(),path:'下载 / '+name,text:text||null,ids:list.map(function(q){return q.id}),title:title,snap:snap};
    S.downloads.push(rec);LS.set('jd_dl',S.downloads);
    if(!native){
      // 网页端：IndexedDB + localStorage 兜底（微信 WebView 里 IndexedDB 常被清理）
      FDB.put(rec.id,blob);
      try{
        if(f==='md'){
          var store=LS.get('jd_files',{});store[rec.id]={text:text||''};
          var ks=Object.keys(store);while(ks.length>6){delete store[ks.shift()]}
          LS.set('jd_files',store);
        }else{
          (function(b,id){
            var fr=new FileReader();
            fr.onload=function(){
              var b64=String(fr.result||'').split(',')[1]||'';if(!b64)return;
              try{var st=LS.get('jd_files',{});st[id]={b64:b64};var k=Object.keys(st);while(k.length>6){delete st[k.shift()]}LS.set('jd_files',st)}catch(e){}
            };
            fr.readAsDataURL(b);
          })(blob,rec.id);
        }
      }catch(e){}
    }
    S.selected.clear();persistSel();updateSelbar();
    function done(ok){
      setTimeout(function(){
        var h3,log;
        if(native){
          if(ok){h3='已保存到手机并打开';log='<div class="log-box">📁 文件已写入手机「下载」目录，并已尝试用系统应用打开<br><span style="font-size:11px;opacity:.8">退出 App 后仍可在「文件管理 / 下载」中找到</span></div>'}
          else{h3='保存失败，请重试';log='<div class="log-box">⚠️ 写入下载目录失败，请重新下载一次。内容已存入应用「下载」，点「打开」仍可阅读。</div>'}
        }else if(real){
          h3='已下载到本地';
          log='<div class="log-box">📁 文件已保存到浏览器 / 系统下载目录<br>退出网页后可在「文件管理 / 下载」中找到并打开<br><span style="font-size:11px;opacity:.8">应用「下载」页也保留了一份，可随时点「打开」阅读</span></div>';
        }else{
          h3='已存入应用内（非手机本地文件）';
          log='<div class="log-box">⚠️ 微信 / QQ 内无法写入手机本地文件，本次并未下载到手机。<br>内容已存入应用「下载」，点「打开」即可在此阅读。<br><span style="font-size:11px;opacity:.85">要得到真正的手机文件：点右上角「···」→「在浏览器中打开」，再重新下载一次。</span></div>';
        }
        showModal('<div class="m-ic ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg></div><h3>'+h3+'</h3><p class="sub">'+esc(name)+' · '+fmtSize(size)+'</p>'+log+'<div class="m-actions"><button class="ghost" id="doneStay">留在当前页</button><button class="go" id="doneGo">去下载管理</button></div>');
        $('#doneStay').onclick=function(){closeModal();if(S.view==='list')renderList()};$('#doneGo').onclick=function(){closeModal();switchTab('download')};
      },350);
    }
    if(real){saveBlob(blob,name,done)}else{done(true)}
  }
}
/* 字段归一化：导出函数可能收到标准数据(question/answer/batch)，也可能收到下载快照(q/a/b/t)。
   统一转成标准字段，避免"打开→导出"时读成 undefined。 */
function normalizeQA(list){
  return (list||[]).map(function(x){
    return {
      question:x.question||x.q||'', answer:x.answer||x.a||'',
      batch:x.batch||x.b||'', topic:x.topic||x.t||'',
      batchTitle:x.batchTitle||x.bt||'', date:x.date||x.d||'',
      consultant:x.consultant||'', expert:x.expert||'',
      url:x.url||'', source:x.source||''
    };
  });
}
function buildMD(list,title){
  list=normalizeQA(list);
  var s='# '+title+'\n\n> 来源：最高人民检察院官网「检答网集萃」· 共 '+list.length+' 条\n> 非官方学习汇编 · 仅供学习研究参考\n\n---\n\n';
  list.forEach(function(q,i){s+='## '+(i+1)+'. '+q.question+'\n\n- 分类：'+(q.topic||'')+'\n'+(q.date?'- 原发日期：'+q.date+'\n':'')+(q.consultant?'- 咨询人：'+q.consultant+'\n':'')+(q.expert?'- 答疑人：'+q.expert+'\n':'')+'\n'+q.answer+'\n\n';if(q.url)s+='- 官方原文链接：'+q.url+'\n\n';s+='---\n\n'});
  return s;
}
/* ============ PDF 导出：公文格式（GB/T 9704-2012）· 字体可选 ============
   A4、上37/下35/左28/右26mm 页边距；标题「精选答问」22pt 居中 + 红色分隔线，
   副标题（批次/答疑标题）15pt 居中；答疑问题与回答按所选字体/字号/行距排版，
   首行缩进 2 字符、两端对齐、避头标点，页码「— N —」居中置于页底。
   四套 TrueType 字库按需内嵌：仿宋 / 宋体 / 黑体 / 楷体。 */
/* ============ PDF 导出：国家公文格式（GB/T 9704-2012）+ 检答网官方问答体例 ============
   A4；页边距 上37 下35 左28 右26mm；版心 156×225mm。
   标题 2号小标宋（22pt）居中，副标题 4号仿宋居中，下方 0.4pt 黑色分隔线。
   正文 3号仿宋 16pt，固定行距 28pt，每面 22 行，每段首行缩进 2 字。
   条目按检答网官方发布体例「问：…… / 答：……」排列，段间不空行，条间空半行。
   页码 4号（14pt）「— N —」居中，位于版心下边缘下 7mm。
   注：全角空格在字体子集里无字形，缩进一律用坐标偏移，不用空格占位。 */
/* ============ PDF 导出：国家公文格式（GB/T 9704-2012）+ 检答网官方问答体例 ============
   A4；页边距 上37 下35 左28 右26mm；版心 156×225mm。
   标题 2号小标宋（22pt）居中，副标题 4号仿宋居中，下方 0.4pt 黑色分隔线。
   正文 3号仿宋 16pt，固定行距 28pt，每面 22 行，每段首行缩进 2 字。
   条目按检答网官方发布体例「问：…… / 答：……」排列，段间不空行，条间空半行。
   页码 4号（14pt）「— N —」居中，位于版心下边缘下 7mm。
   注：全角空格在字体子集里无字形，缩进一律用坐标偏移，不用空格占位。 */
/* ============ PDF 导出：国家公文格式（GB/T 9704-2012）+ 检答网官方问答体例 ============
   A4；页边距 上37 下35 左28 右26mm；版心 156×225mm。
   标题 2号小标宋（22pt）居中，副标题 4号仿宋居中，下方 0.4pt 黑色分隔线。
   正文 3号仿宋 16pt，固定行距 28pt，每面 22 行，每段首行缩进 2 字。
   条目按检答网官方发布体例「问：…… / 答：……」排列，段间不空行，条间空半行。
   页码 4号（14pt）「— N —」居中，位于版心下边缘下 7mm。
   注：全角空格在字体子集里无字形，缩进一律用坐标偏移，不用空格占位。 */
/* ============ PDF 导出：国家公文格式（GB/T 9704-2012）+ 检答网官方问答体例 ============
   A4；页边距 上37 下35 左28 右26mm；版心 156×225mm。
   标题 2号小标宋（22pt）居中，副标题 4号仿宋居中，下方 0.4pt 黑色分隔线。
   正文 3号仿宋 16pt，固定行距 28pt，每面 22 行，每段首行缩进 2 字。
   条目按检答网官方发布体例「问：…… / 答：……」排列，段间不空行，条间空半行。
   页码 4号（14pt）「— N —」居中，位于版心下边缘下 7mm。
   注：全角空格在字体子集里无字形，缩进一律用坐标偏移，不用空格占位。 */
function exportPDF(list,title,pref,ok,fail){
  if(typeof pref==='function'){fail=ok;ok=pref;pref={}}
  pref=pref||{};
  list=normalizeQA(list);
  try{
    var Ctor=(window.jspdf&&window.jspdf.jsPDF)||window.jsPDF;
    var doc=new Ctor({orientation:'portrait',unit:'mm',format:'a4'});
    var FN=(window.__JD_FONT_KEYS)||{'仿宋':'fangsong','宋体':'songti','黑体':'heiti','楷体':'kaiti'};
    var fn=FN[pref.font]||'fangsong';
    var b64=(window.__jdFontB64||{})[fn];
    if(!b64)throw new Error('中文字体未加载，请重试');
    var FS=Number(pref.size)||16, LHP=Number(pref.lh)||28;
    doc.addFileToVFS(fn+'.ttf',b64);
    doc.addFont(fn+'.ttf',fn,'normal');
    doc.setFont(fn,'normal');

    var PW=210,PH=297,ML=28,MR=26,MT=37,MB=35;
    var CW=PW-ML-MR,RIGHT=PW-MR,BOTTOM=PH-MB;
    var lh=LHP/72*25.4;                 // 行高 mm（28pt≈9.88mm）
    var IND=FS*2/72*25.4;               // 首行缩进 2 字 mm（16pt≈11.29mm）
    var MAXSTRETCH=FS*0.15/72*25.4;     // 字距拉伸上限 0.15 字
    var LPP=22;                         // 每面 22 行（GB/T 9704）
    var row=0,y=MT+lh*0.78;
    var C={ink:[0,0,0],muted:[70,70,70]};

    function style(size,col,fontName){
      doc.setFont(fontName||fn,'normal');doc.setFontSize(size);doc.setTextColor(col[0],col[1],col[2]);
    }
    function newPage(){doc.addPage();row=0;y=MT+lh*0.78}
    function ensure(){if(row>=LPP||y>BOTTOM+0.01)newPage()}

    /* 逐字折行：按真实字宽累加，避头标点悬挂半字、避尾开引号后移 */
    function wrap(seg,size,firstW,restW,fontName){
      style(size,C.ink,fontName);
      var noHead=/^[。，、；：？！）〉》」』”’】〕%\)\],.;:?!…·]$/,noTail=/[（〈《「『“‘【〔\(\[‘“]$/;
      var lines=[],cur='',w=0,limit=firstW,i=0;
      while(i<seg.length){
        var ch=seg.charAt(i),cw=doc.getTextWidth(ch);
        if(w+cw>limit+0.02){
          if(noHead.test(ch)&&w+cw<=limit+size*0.5/72*25.4){
            cur+=ch;i++;lines.push(cur);cur='';w=0;limit=restW;continue;
          }
          var carry='';
          while(cur.length>1&&noTail.test(cur.charAt(cur.length-1))){
            carry=cur.charAt(cur.length-1)+carry;cur=cur.slice(0,-1);
          }
          lines.push(cur);cur=carry;w=carry?doc.getTextWidth(carry):0;limit=restW;continue;
        }
        cur+=ch;w+=cw;i++;
      }
      if(cur)lines.push(cur);
      return lines;
    }
    /* 输出一个段落：按原文换行切成自然段，每段首行缩进 2 字、段间不空行（GB/T 9704 正文体例） */
    function emit(text,size,opt){
      opt=opt||{};
      var ind=opt.indent?IND:0;
      var segs=String(text==null?'':text).replace(/\r\n/g,'\n').split('\n');
      for(var si=0;si<segs.length;si++){
        var seg=segs[si].replace(/^[ \t　]+|[ \t　]+$/g,'');
        if(!seg)continue;                       // 原文的空行不占版面：公文正文段间不空行
        var ls=wrap(seg,size,CW-ind,CW);
        for(var k=0;k<ls.length;k++){
          ensure();
          var first=(k===0),x=ML+(first?ind:0),width=CW-(first?ind:0);
          style(size,opt.color||C.ink);
          var cs=0,extra=width-doc.getTextWidth(ls[k]);
          if(k<ls.length-1&&opt.justify&&ls[k].length>1&&extra>0.2){
            var per=extra/ls[k].length;   // Tc 作用于每个字形（含末字），用总字数分摊才不越界
            if(per<=MAXSTRETCH)cs=per;   // 字距：jsPDF 按每个字形加 Tc，导出值已按总字数分摊均
          }
          doc.text(ls[k],x,y,{charSpace:cs});
          y+=lh;row++;
        }
      }
    }

    function todayStr(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}

    /* 标题区 */
    var tfn='jdTitleFont',tb64=(window.__jdFontB64||{}).jdTitleFont;if(tb64){try{doc.addFileToVFS(tfn+'.ttf',tb64);doc.addFont(tfn+'.ttf',tfn,'normal');}catch(e){tfn=fn}}else{tfn=fn}
    var mainTitle='检答网精选荟萃';   // 公文标题＝事由＋文种，不随文件名变化
    var years=[],subTxt=[];
    list.forEach(function(q){if(q.batch&&years.indexOf(q.batch)<0)years.push(q.batch)});
    if(years.length===1)subTxt.push(years[0]+'年');
    else if(years.length>1)subTxt.push(years[years.length-1]+'—'+years[0]+'年');
    subTxt.push('共 '+list.length+' 条');
    subTxt.push('导出日期 '+todayStr());
    style(22,C.ink,tfn);
    var TLH=22*1.4/72*25.4;
    var tLines=wrap(mainTitle,22,CW,CW,tfn);
    tLines.forEach(function(t,i){
      doc.text(t,PW/2,MT+22*1.25/72*25.4+i*TLH,{align:'center',charSpace:0});
    });
    y=MT+22*1.25/72*25.4+(tLines.length-1)*TLH+lh*0.8;
    style(14,C.muted);
    doc.text(subTxt.join('　·　'),PW/2,y,{align:'center',charSpace:0});
    y+=lh*0.85;
    doc.setDrawColor(0,0,0);doc.setLineWidth(0.4);doc.line(ML,y,RIGHT,y);
    y+=lh*0.85;row=tLines.length+2;  // 首页标题区占 3 行，正文仍受 22 行约束

    /* 正文：问 / 答 / 出处 */
    list.forEach(function(q,i){
      if(i){y+=lh*0.6}
      var ans=String(q.answer||''),tail=[];
      var m=ans.match(/(\n|\r)+\s*咨询人[：:][\s\S]*$/);
      if(m){
        ans=ans.slice(0,m.index);
        var c=(m[0].match(/咨询人[：:]\s*([\s\S]*?)(?=答疑专家[：:]|$)/)||[])[1];
        var e=(m[0].match(/答疑专家[：:]\s*([\s\S]*)$/)||[])[1];
        function clean(x){return String(x||'').replace(/\s+/g,' ').trim()}
        if(clean(c))tail.push('咨询人：'+clean(c));
        if(clean(e))tail.push('答疑人：'+clean(e));
      }else{
        if(q.consultant)tail.push('咨询人：'+String(q.consultant).replace(/\s+/g,' ').trim());
        if(q.expert)tail.push('答疑人：'+String(q.expert).replace(/\s+/g,' ').trim());
      }
      emit('问：'+String(q.question||''),FS,{justify:true,indent:true});
      y+=lh*0.5;   // 问、答之间空半行，贴合检答网官方发布体例
      emit('答：'+ans.replace(/\s+$/,''),FS,{justify:true,indent:true});
      var meta=[];
      if(q.batch)meta.push(q.batch+'年'+(q.batchTitle&&q.batchTitle!==q.batch+'年'?'（'+q.batchTitle+'）':''));
      if(q.topic)meta.push(q.topic);
      if(q.date)meta.push(q.date);
      if(meta.length){
        ensure();style(14,C.muted);
        doc.text('（'+meta.join('　')+'）',RIGHT,y,{align:'right',charSpace:0});
        y+=lh;row++;
      }
      tail.forEach(function(t){
        ensure();style(14,C.muted);
        doc.text(t,RIGHT,y,{align:'right',charSpace:0});
        y+=lh;row++;
      });
      if(q.url){
        var ul='官方原文链接：'+q.url;
        var uls=wrap(ul,10,CW,CW);
        uls.forEach(function(line){
          ensure();style(10,C.muted);
          doc.text(line,ML,y,{charSpace:0});
          y+=lh*0.7;row++;
        });
      }
    });

    /* 页码：4号「— N —」，版心下边缘下 7mm 居中 */
    var pages=doc.getNumberOfPages();
    for(var p=1;p<=pages;p++){
      doc.setPage(p);style(14,C.ink);
      doc.text('—',PW/2-9,BOTTOM+7,{align:'center',charSpace:0});
      doc.text(''+p,PW/2,BOTTOM+7,{align:'center',charSpace:0});
      doc.text('—',PW/2+9,BOTTOM+7,{align:'center',charSpace:0});
    }
    ok(doc.output('blob'));
  }catch(e){fail(e.message||'生成失败')}
}

function fmtSize(n){return n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(1)+' MB'}
function nowStr(){var d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes())}
function pad(n){return n<10?'0'+n:''+n}

/* 检答网精选荟萃知识库 —— 版本在线更新模块
 * 网页版：同源读取 version.json。
 * APK 环境：依次尝试候选线上地址读取 version.json（Gitee 优先，GitHub Pages 备用，workbuddy 兜底），
 *           与内置 APP_VERSION 对比；线上版本更高时提示下载安装。
 * 这样即便 GitHub Pages 尚未部署，旧版也能通过兜底地址收到更新提示。
 */
(function () {
  'use strict';

  // 内置版本号 —— 每次重新打包 APK / 发布网页时手工递增
  var APP_VERSION = '2.0.3';

  // 检答网精选荟萃版本更新通道（同源优先，线上备用）
  var CANDIDATES = [
    './',                                                          // 同源 version.json（网页版部署后主通道）
    'https://pingan-sudong.github.io/jianda-web/',                 // GitHub Pages 永久地址（线上主源）
    'https://gitee.com/sudong22/jianda-web/raw/master/'            // Gitee 私有仓库备用（403 时快速跳过）
  ];

  function isNative() {
    return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  }
  function httpGet(url) {
    // Capacitor 各版本对 CapacitorHttp 暴露方式不同：逐一严格探测，
    // 只有当对象的 get 确实是函数时才认定为插件对象（切勿把 get 函数本身当作插件调用）。
    function pick(o) { return o && typeof o.get === 'function' ? o : null; }
    function fetchText(u) {
      var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var tm = setTimeout(function () { ctl && ctl.abort(); }, 8000);
      return fetch(u, { cache: 'no-store', signal: ctl ? ctl.signal : undefined }).then(function (r) {
        clearTimeout(tm);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      }, function (e) { clearTimeout(tm); throw e; });
    }
    var H = null;
    var C = window.Capacitor;
    if (C && C.Plugins) H = pick(C.Plugins.CapacitorHttp) || pick(C.Plugins.Http);
    if (!H) H = pick(window.CapacitorHttp);
    if (H) {
      try {
        return Promise.resolve(H.get({ url: url, headers: {}, timeout: 8000 })).then(function (r) {
          return typeof r.data === 'string' ? r.data : JSON.stringify(r.data || {});
        }).catch(function () { return fetchText(url); });
      } catch (e) {}
    }
    return fetchText(url);
  }
  // 把候选基址拼成真正的 version.json 地址（保留 sharecode 等 query），并附加时间戳防缓存
  function manifestUrl(base) {
    var qi = base.indexOf('?');
    var path = (qi >= 0 ? base.slice(0, qi) : base).replace(/\/$/, '') + '/version.json';
    var query = qi >= 0 ? base.slice(qi + 1) : '';
    return path + '?' + (query ? query + '&' : '') + '_t=' + Date.now();
  }
  function cmp(a, b) {
    var pa = String(a || '').split('.').map(Number), pb = String(b || '').split('.').map(Number);
    for (var i = 0; i < Math.max(pa.length, pb.length); i++) {
      var x = pa[i] || 0, y = pb[i] || 0;
      if (x > y) return 1;
      if (x < y) return -1;
    }
    return 0;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  function absApkUrl(apkUrl, base) {
    if (!apkUrl) return '';
    if (apkUrl.indexOf('http') === 0) return apkUrl;
    var b = base.split('?')[0].replace(/\/$/, '');
    var q = base.split('?')[1] || '';
    return b + '/' + apkUrl.replace(/^\.\//, '') + (q ? '?' + q : '');
  }

  // 原生下载器会把进度回传到 window.__apkProgress(pct, status)，这里更新弹窗进度条
  var _progressSink = null;
  window.__apkProgress = function (pct, status) {
    if (_progressSink) _progressSink(Number(pct) || 0, status || '');
  };

  function showUpdateDialog(info, base) {
    if (document.getElementById('updDialog')) return;
    var apkUrl = absApkUrl(info.apkUrl || '', base);
    var notes = (info.notes || '').replace(/\n/g, '；');

    var mask = document.createElement('div');
    mask.id = 'updDialog';
    mask.style.cssText = 'position:fixed;inset:0;z-index:10000;background:rgba(8,20,34,.6);display:flex;align-items:center;justify-content:center;padding:20px;font-family:inherit;';
    mask.innerHTML =
      '<div style="width:100%;max-width:380px;background:#fff;border-radius:16px;padding:26px 24px 22px;box-shadow:0 20px 60px rgba(0,0,0,.35);text-align:center;">' +
        '<div style="font-size:34px;line-height:1;margin-bottom:10px;">⬆️</div>' +
        '<div style="font-size:18px;font-weight:800;color:#1b3a5c;margin-bottom:6px;">发现新版本</div>' +
        '<div style="font-size:14px;color:#444;margin-bottom:4px;">新版本 v' + esc(info.version) + ' · 当前 v' + APP_VERSION + '</div>' +
        '<div id="updNotes" style="font-size:13px;color:#666;line-height:1.6;margin:10px 0 18px;max-height:96px;overflow:auto;">' + esc(notes) + '</div>' +
        '<div id="updActions" style="display:flex;gap:10px;">' +
          '<button id="updLater" style="flex:1;padding:11px;border:1px solid #c9d4e0;background:#fff;color:#5a6b7d;border-radius:9px;font-size:14px;cursor:pointer;">稍后</button>' +
          '<button id="updNow" style="flex:2;padding:11px;border:0;background:linear-gradient(135deg,#1b3a5c,#24496f);color:#fff;border-radius:9px;font-size:14px;font-weight:700;cursor:pointer;">立即更新</button>' +
        '</div>' +
        '<div id="updProgress" style="display:none;">' +
          '<div style="height:10px;background:#e8eef5;border-radius:6px;overflow:hidden;margin:6px 0 8px;">' +
            '<div id="updBar" style="height:100%;width:0%;background:linear-gradient(90deg,#c9a227,#e0bc3a);border-radius:6px;transition:width .25s;"></div>' +
          '</div>' +
          '<div id="updPct" style="font-size:15px;font-weight:700;color:#1b3a5c;margin:8px 0;">0%</div>' +
          '<div id="updStatus" style="font-size:12px;color:#7a8896;line-height:1.5;">准备下载…</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(mask);

    var bar = document.getElementById('updBar');
    var pct = document.getElementById('updPct');
    var status = document.getElementById('updStatus');
    var actions = document.getElementById('updActions');
    var progress = document.getElementById('updProgress');

    _progressSink = function (p, st) {
      if (progress.style.display === 'none') return;
      bar.style.width = Math.max(0, Math.min(100, p)) + '%';
      pct.textContent = Math.round(p) + '%';
      if (st === 'downloading') status.textContent = '正在下载安装包… ' + Math.round(p) + '%';
      else if (st === 'installing') { status.textContent = '下载完成，正在打开安装界面…'; pct.textContent = '100%'; bar.style.width = '100%'; }
      else if (st === 'failed') { status.textContent = '下载失败，请检查网络后重试，或到通知栏查看'; }
      else if (st === 'done') status.textContent = '下载完成';
    };

    document.getElementById('updLater').onclick = function () {
      if (document.body.contains(mask)) document.body.removeChild(mask);
      _progressSink = null;
    };

    document.getElementById('updNow').onclick = function () {
      actions.style.display = 'none';
      progress.style.display = 'block';
      status.textContent = '正在准备下载…';
      var C = window.Capacitor;
      var native = !!(C && C.isNativePlatform && C.isNativePlatform());

      function startNativeDownload() {
        if (typeof C.nativePromise === 'function')
          return C.nativePromise('ApkUpdater', 'download', { url: apkUrl });
        return Promise.reject(new Error('无原生桥'));
      }

      if (native) {
        Promise.resolve(startNativeDownload()).then(function () {
          status.textContent = '已开始下载，请稍候…';
        }).catch(function (err) {
          status.textContent = '调起下载失败：' + ((err && err.message) || '未知');
        });
      } else {
        // 网页环境：直接用 <a download> 触发浏览器下载
        status.textContent = '网页环境：开始下载…';
        var a = document.createElement('a');
        a.href = apkUrl; a.download = ''; document.body.appendChild(a); a.click();
        document.body.removeChild(a);
      }
    };
  }

  // 兼容旧调用：showBanner 现在等价于弹窗
  function showBanner(info, base) { showUpdateDialog(info, base); }

  function decide(info, base, silent) {
    if (!info || !info.version) return { ok: false };
    var newer = cmp(info.version, APP_VERSION) > 0;
    if (newer && !silent) showBanner(info, base);
    // 带回下载信息，供"检查版本更新"按钮手动弹出带下载按钮的横幅
    return { ok: true, version: info.version, current: APP_VERSION, newer: newer,
             info: info, base: base, apkUrl: absApkUrl(info.apkUrl || '', base) };
  }

  // silent=true 时不弹横幅，只返回比较结果（供"检查版本更新"按钮显示状态）
  async function check(silent) {
    var _tm=null;
    try{return await Promise.race([checkInner(silent),new Promise(function(_,rej){_tm=setTimeout(function(){rej(new Error('timeout'))},10000)})]);}
    catch(e){return {ok:false}}finally{clearTimeout(_tm)}
  }
  async function checkInner(silent) {
    // 网页版：同源读取，线上受 sharecode 鉴权需补参数
    if (!isNative()) {
      try {
        var u = './version.json?_t=' + Date.now();
        if (location.protocol !== 'file:') {
          var mm = location.search.match(/[?&]sharecode=([^&]+)/);
          var sc = mm ? decodeURIComponent(mm[1]) : 'DL3U4NK3IF';
          u += '&sharecode=' + encodeURIComponent(sc);
        }
        var resp = await fetch(u, { cache: 'no-store' });
        return decide(await resp.json(), './', silent);
      } catch (e) { return { ok: false }; }
    }
    // APK：按候选地址依次尝试，任一成功即处理并停止
    for (var i = 0; i < CANDIDATES.length; i++) {
      var base = CANDIDATES[i];
      try {
        var txt = await httpGet(manifestUrl(base));
        var info = JSON.parse(txt);
        if (info && info.version) return decide(info, base, silent);
      } catch (e) { /* 该地址不可用，尝试下一个 */ }
    }
    return { ok: false };
  }

  window.JD_VERSION_CODE = 23;
  window.JDVersion = {
    check: check, current: APP_VERSION, versionCode: 23, candidates: CANDIDATES,
    showBanner: showBanner, showUpdateDialog: showUpdateDialog
  };
})();

function checkUpdate(type){
  var isC=type==='content';
  showModal('<div class="m-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg></div><h3>'+(isC?'正在连接在线数据源…':'正在检查版本…')+'</h3><p class="sub">'+(isC?'检查内容更新':'检查版本更新')+'</p>'+
    '<div class="prog-wrap"><div class="prog-lbl"><span id="uTxt">建立连接…</span><span id="uPct">0%</span></div><div class="prog"><i id="uBar"></i></div><div class="prog-detail"><span id="uStage">正在检查更新</span><span>更新进度</span></div></div>');
  var steps=isC?['连接在线数据源…','获取版本清单…','比对本地数据…']:['连接更新服务器…','获取版本信息…','校验版本…'];
  var pct=0,i=0,timer=setInterval(function(){
    pct+=16+Math.random()*14;var CAP=isC?92:100;if(pct>CAP)pct=CAP;
    var bar=$('#uBar');if(bar){bar.style.width=pct+'%';$('#uPct').textContent=Math.round(pct)+'%';$('#uTxt').textContent=steps[Math.min(i,steps.length-1)];$('#uStage').textContent=steps[Math.min(i,steps.length-1)]}
    i++;if(pct>=(isC?92:100)){clearInterval(timer);var tx2=document.getElementById('uTxt');if(tx2&&!isC)tx2.textContent='正在比对线上版本…';setTimeout(showResult,isC?520:0)}
  },isC?340:180);
  function showResult(){
    if(isC){
      if(window.__JD_checkOnline)window.__JD_checkOnline(function(r){
        var ok=(r&&r.ok), upd=ok&&r.updated;
        var h=ok?(upd?'在线数据已更新':'内容已是最新'):'暂时无法连接在线数据源';
        var sub=ok?(upd?('已应用版本 '+esc(r.build)+' · 当前 '+DATA.length+' 条'):('当前 '+DATA.length+' 条 · 数据版 '+esc(r.build||window.__JD_ACTIVE_BUILD||'20261231b'))):'离线状态仍可使用内置 '+DATA.length+' 条';
        var log='当前数据版：'+esc(window.__JD_ACTIVE_BUILD||'20261231b')+'<br>条目总数：'+DATA.length+' 条<br>'+(ok?(upd?('本次更新：'+esc(r.oldCount||'')+' 条 → '+esc(r.count||DATA.length)+' 条（全量替换并自动去重）'):'版本清单一致，无需更新'):esc((r&&r.reason)||'网络受限'))+'<br>来源：最高检《检答网集萃》公开内容 · 在线数据分发';
        showModal('<div class="m-ic ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg></div><h3>'+h+'</h3><p class="sub">'+sub+'</p><div class="log-box">'+log+'</div><div class="m-actions"><button class="go" id="uOk">知道了</button></div>');
        $('#uOk').onclick=closeModal;
      });
      return;
    }
    // 版本检查：真实联网读取 version.json 比对，不再写死"已是最新"
    if(!window.JDVersion){showModal('<div class="m-ic ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg></div><h3>已是最新版本 v'+((window.JDVersion&&JDVersion.current)||'2.0.3')+'</h3><p class="sub">当前已是最新版本，无需更新</p><div class="m-actions"><button class="go" id="uOk">知道了</button></div>');$('#uOk').onclick=closeModal;return}
    window.JDVersion.check(true).then(function(r){
      if(r&&r.ok&&r.newer){
        // 线上有更高版本：复用统一更新弹窗（含下载进度、原生/网页两通道）
        closeModal();   // 先关掉检查进度弹窗，避免两层叠加
        window.JDVersion.showUpdateDialog(r.info,r.base);
      }else if(r&&r.ok){
        var cur=r.current||((window.JDVersion&&JDVersion.current)||'2.0.3');
        showModal('<div class="m-ic ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg></div><h3>已是最新版本 v'+esc(cur)+'</h3><p class="sub">当前已是最新版本，无需更新</p><div class="log-box">当前版本 v'+esc(cur)+(r.version?' · 线上版本 v'+esc(r.version)+'（一致）':'')+'<br>检查来源：'+(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform()?'GitHub Pages / 在线兜底':'同源 version.json')+'</div><div class="m-actions"><button class="go" id="uOk">知道了</button></div>');
        $('#uOk').onclick=closeModal;
      }else{
        showModal('<div class="m-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 8v5m0 4h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/></svg></div><h3>暂时无法确认新版本</h3><p class="sub">当前网络受限或离线</p><div class="log-box">当前版本 v'+((window.JDVersion&&JDVersion.current)||'2.0.3')+'。联网后点「检查版本」可核对是否为最新。</div><div class="m-actions"><button class="go" id="uOk">知道了</button></div>');
        $('#uOk').onclick=closeModal;
      }
    }).catch(function(){
      showModal('<div class="m-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 8v5m0 4h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/></svg></div><h3>暂时无法确认新版本</h3><p class="sub">当前网络受限或离线</p><div class="log-box">当前版本 v'+((window.JDVersion&&JDVersion.current)||'2.0.3')+'。联网后重试即可核对。</div><div class="m-actions"><button class="go" id="uOk">知道了</button></div>');
      $('#uOk').onclick=closeModal;
    });
  }
}
/* ---------- 消息系统 ---------- */
// 已提示过的消息 ID 持久化：每条推送只弹一次，重开浏览器不再重复弹
function notifiedIds(){return LS.get('jd_notified',[])}
function markNotified(ids){var n=notifiedIds();ids.forEach(function(id){if(n.indexOf(id)<0)n.push(id)});LS.set('jd_notified',n)}
function toNotify(){return unreadMsgs().filter(function(m){return notifiedIds().indexOf(m.id)<0})}
function updateBadge(){
  var b=$('#msgBadge'),n=unreadCount();
  if(n>0){b.textContent=n;b.classList.remove('hidden')}else{b.classList.add('hidden');b.textContent=''}
  var cb=$('#contentBadge');if(cb)cb.classList.add('hidden');
}
function showToast(){updateBadge()}
function hideToast(){}
function showNewTip(){updateBadge()}


/* ---------- 显示问题诊断与邮件反馈 ---------- */
var JD_FEEDBACK_EMAIL='805863642@qq.com';
function getAppVersion(){
  try{return (window.JDVersion&&JDVersion.current)||'2.0.3';}catch(e){return '2.0.3';}
}
function getAppVersionCode(){
  try{
    if(window.JD_VERSION_CODE)return window.JD_VERSION_CODE;
    if(window.JDVersion&&JDVersion.versionCode)return JDVersion.versionCode;
    if(window.Capacitor&&Capacitor.getPlatform)return Capacitor.getPlatform();
    return 'unknown';
  }catch(e){return 'unknown';}
}
function collectDiagnostics(){
  var root=document.documentElement;
  var styles=window.getComputedStyle(root);
  var visual=window.visualViewport||{};
  var activeModal=document.querySelector('#modal');
  var modalVisible=activeModal&&document.getElementById('mask').classList.contains('show');
  return {
    appVersion:getAppVersion(),
    versionCode:getAppVersionCode(),
    time:new Date().toISOString(),
    userAgent:navigator.userAgent,
    language:navigator.language,
    platform:navigator.platform||'',
    screen:{
      width:screen.width,
      height:screen.height,
      availWidth:screen.availWidth,
      availHeight:screen.availHeight,
      dpr:window.devicePixelRatio
    },
    viewport:{
      width:window.innerWidth,
      height:window.innerHeight,
      visualWidth:visual.width||null,
      visualHeight:visual.height||null,
      visualOffsetTop:visual.offsetTop||0,
      visualScale:visual.scale||1
    },
    safeArea:{
      top:(styles.getPropertyValue('--safe-top')||'').trim(),
      bottom:(styles.getPropertyValue('--safe-bottom')||'').trim()
    },
    layout:{
      scrollWidth:document.documentElement.scrollWidth,
      clientWidth:document.documentElement.clientWidth,
      scrollHeight:document.documentElement.scrollHeight,
      clientHeight:document.documentElement.clientHeight,
      horizontalOverflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+1
    },
    orientation:screen.orientation?screen.orientation.type:'unknown',
    route:location.hash||location.pathname,
    activeModal:modalVisible?(activeModal.textContent||'').replace(/\s+/g,' ').trim().slice(0,120):null,
    fontScale:styles.fontSize
  };
}
function diagnosticsText(){return JSON.stringify(collectDiagnostics(),null,2);}
function copyDiagnostics(){
  var text=diagnosticsText();
  function fallback(){window.prompt('请长按复制以下诊断信息：',text);}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(function(){
      showModal('<div class="m-ic ok">✓</div><h3>诊断信息已复制</h3><p class="sub">请粘贴到邮件、群聊或工单中</p><div class="m-actions"><button class="go" id="fbCopiedOk">知道了</button></div>');
      var cOk=$('#fbCopiedOk');if(cOk)cOk.onclick=closeModal;
    }).catch(fallback);
  }else{fallback();}
}
function openFeedbackEmail(){
  var info=collectDiagnostics();
  var subject='【检答网精选荟萃显示问题】v'+info.appVersion+' '+info.screen.width+'x'+info.screen.height;
  var body=[
    '请补充以下信息：',
    '1. 出现页面：首页/搜索/答案详情/下载/更新/其他',
    '2. 横屏还是竖屏：',
    '3. 复现步骤：',
    '4. 异常现象：遮挡/溢出/按钮点不到/弹窗无法滚动/字体过大/其他',
    '5. 截图：请在邮件中手动添加手机截图。',
    '',
    '----- 自动诊断信息 -----',
    diagnosticsText()
  ].join('\n');
  var mailto='mailto:'+encodeURIComponent(JD_FEEDBACK_EMAIL)+
    '?subject='+encodeURIComponent(subject)+
    '&body='+encodeURIComponent(body);
  window.location.href=mailto;
  setTimeout(function(){
    showModal('<div class="m-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/></svg></div><h3>邮件未打开？</h3><p class="sub">如果手机没有默认邮箱应用，请复制诊断信息，通过其他渠道发送。</p><div class="m-actions"><button class="go" id="fbCopy">复制诊断信息</button><button class="go ghost" id="fbClose">关闭</button></div>');
    var copy=$('#fbCopy'),close=$('#fbClose');
    if(copy)copy.onclick=copyDiagnostics;
    if(close)close.onclick=closeModal;
  },800);
}
function showToastText(text){}

function renderMessage(){
  var u=unreadMsgs(),read=S.msgs.filter(function(m){return m.read});
  var html='<div style="padding:16px 16px 6px"><div style="font-size:17px;font-weight:700">消息中心</div><div style="font-size:12px;color:var(--ink-3);margin-top:4px">仅推送新增官方答疑 · 点击一条查看正文</div></div>';
  if(u.length){
    html+='<div style="padding:8px 16px;font-size:11px;color:var(--blue-600);font-weight:600">未读 · '+u.length+'</div><div style="padding:0 12px">';
    u.forEach(function(m){
      html+='<div class="msg-item" data-msg="'+m.id+'" style="background:var(--card);border:1px solid var(--line);border-left:3px solid var(--blue-500);border-radius:12px;padding:13px 14px;margin-bottom:9px;box-shadow:var(--shadow);cursor:pointer">'+
        '<div style="display:flex;align-items:center;gap:8px"><span class="badge">'+msgYear(m)+'年</span><span style="font-size:11px;color:var(--ink-3);margin-left:auto">'+esc(m.time)+'</span></div>'+
        '<div style="font-size:13.5px;font-weight:600;line-height:1.5;margin-top:9px;color:var(--ink)">'+esc(m.title)+'</div>'+
        '<div style="font-size:11.5px;color:var(--blue-600);margin-top:8px">点击查看答疑原文 ›</div></div>';
    });
    html+='</div>';
  }else{
    html+='<div class="empty"><div class="ico">✓</div><p>暂无新答疑通知</p><p>版本更新或官网新增答疑时自动提醒</p></div>';
  }
  if(read.length){
    html+='<div style="padding:14px 16px 6px;font-size:11px;color:var(--ink-3);font-weight:600">历史通知 · '+read.length+'</div><div style="padding:0 12px 20px">';
    read.forEach(function(m){
      html+='<div class="msg-item" data-msg="'+m.id+'" style="background:var(--card);border:1px solid var(--line);border-radius:12px;padding:11px 14px;margin-bottom:8px;opacity:.62;cursor:pointer">'+
        '<div style="display:flex;align-items:center;gap:8px"><span class="badge" style="background:var(--blue-50);color:var(--blue-700)">'+msgYear(m)+'年</span><span style="font-size:11px;color:var(--ink-3);margin-left:auto">'+esc(m.time)+'</span></div>'+
        '<div style="font-size:12.5px;line-height:1.5;margin-top:7px;color:var(--ink-2)">'+esc(m.title)+'</div></div>';
    });
    html+='</div>';
  }
  content.innerHTML=html;
  Array.prototype.forEach.call(content.querySelectorAll('[data-msg]'),function(el){
    el.onclick=function(){openMessage(el.getAttribute('data-msg'))};
  });
}
function openMessage(id){
  var m=S.msgs.filter(function(x){return x.id===id})[0];if(!m)return;
  m.read=true;saveMsgs();hideToast();updateBadge();
  if(m.qid&&DATA.some(function(q){return q.id===m.qid})){openReader(m.qid);window.scrollTo(0,0);return}
  if(m.url){window.open(m.url,'_blank','noopener');return}
  S.view='message';renderAll();
}
function openMessagePage(){S.view='message';renderAll();window.scrollTo(0,0)}

function renderAll(){
  // 夜间主题：阅读页开启时，页头与底部导航同步转深色，避免明暗割裂
  try{document.body.classList.toggle('nightmode',S.view==='reader'&&S.theme==='night')}catch(e){}
  // 消息页不属于底部四栏，隐藏顶部筛选/工具/面包屑
  var isMsg=(S.view==='message');
  if(isMsg){filterStrip.classList.add('hidden');toolrow.classList.add('hidden');crumb.classList.add('hidden')}
  renderTabs();renderSubTitle();if(!isMsg){renderFilterStrip();renderToolrow();renderCrumb()}
  if(S.view==='list')renderList();
  else if(S.view==='reader')renderReader();
  else if(S.view==='download')renderDownload();
  else if(S.view==='update')renderUpdate();
  else if(S.view==='message')renderMessage();
}

$('#searchInput').addEventListener('input',function(e){
  S.query=e.target.value.trim();$('#searchClear').classList.toggle('show',!!e.target.value);
  if(S.query){S.batch='all';S.topic='all'}
  S.selected.clear();persistSel();S.page=1;S.view='list';renderAll();
});
$('#searchClear').onclick=function(){$('#searchInput').value='';S.query='';this.classList.remove('show');S.page=1;renderAll()};
$('#contentUpdateBtn').onclick=function(){checkUpdate('content')};
$('#msgBtn').onclick=function(){openMessagePage()};

/* 顶部筛选条：电脑端支持鼠标拖拽/滚轮横滑 */
(function(){
  var fs=filterStrip,down=false,startX=0,startScroll=0,moved=false;
  fs.addEventListener('mousedown',function(e){
    if(fs.scrollWidth<=fs.clientWidth)return;      // 无需滚动时不拦截
    down=true;moved=false;startX=e.pageX;startScroll=fs.scrollLeft;
  });
  window.addEventListener('mousemove',function(e){
    if(!down)return;
    var dx=e.pageX-startX;
    if(Math.abs(dx)>4){moved=true;fs.dataset.dragging='1';fs.style.cursor='grabbing'}
    if(moved)fs.scrollLeft=startScroll-dx;
  });
  window.addEventListener('mouseup',function(){
    if(!down)return;down=false;
    fs.style.cursor='';
    if(moved){ fs.dataset.dragging='1'; setTimeout(function(){fs.dataset.dragging='0'},60) }
  });
  // 鼠标悬停时用竖向滚轮横向滚动该条
  fs.addEventListener('wheel',function(e){
    if(fs.scrollWidth<=fs.clientWidth)return;
    if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){ fs.scrollLeft+=e.deltaY; e.preventDefault() }
  },{passive:false});
})();

if(!LS.get('jd_sync',null))LS.set('jd_sync','2026-12-31 07:30');
try{localStorage.removeItem('jd_sel')}catch(e){} // 一次性清理历史勾选残留
function normKey(u){return String(u||'').replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/\/+$/,'')}
function normTitle(t){return String(t||'').replace(/[\s　"'“”‘’·《》<>（）()：:，,。.、\-—]/g,'')}
function applyDataset(next,old){
  var arr=window.__JD_validate?window.__JD_validate(next):next;
  if(!arr)return 0;
  var prev=old||DATA.slice(),ids={},urls={},titles={};
  prev.forEach(function(q){if(q.id)ids[q.id]=1;if(q.url)urls[normKey(q.url)]=1;if(q.question)titles[normTitle(q.question)]=1});
  var add=arr.filter(function(q){return q&&(!q.id||!ids[q.id])&&(!q.url||!urls[normKey(q.url)])&&(!q.question||!titles[normTitle(q.question)])});
  DATA=arr;
  DATA.sort(function(a,b){return b.batch-a.batch||String(b.date||'').localeCompare(String(a.date||''))||String(a.id).localeCompare(String(b.id))});
  rebuildSearchIndex();
  baselineNewAnswers();
  var n=S.autoPush?notifyNewAnswers(add):0;
  if(S.view==='list')renderAll();
  if(n)updateBadge(); // 只在铃铛内呈现，绝不弹横幅/顶部提示条
  return n;
}
window.addEventListener('jd:updated',function(e){
  var fresh=(e&&e.detail)||[];
  if(fresh.length)applyDataset(fresh.concat(DATA),DATA);
});
window.addEventListener('jd:data-updated',function(e){
  var d=(e&&e.detail)||{};
  if(d.data)applyDataset(d.data,d.old||DATA);
});
rebuildSearchIndex();
baselineNewAnswers();
updateBadge();renderAll();
/* 动态视口：地址栏/工具栏/软键盘变化时更新 --app-height */
(function(){
  function updateAppHeight(){
    var h=window.visualViewport?window.visualViewport.height:window.innerHeight;
    if(h)document.documentElement.style.setProperty('--app-height',h+'px');
  }
  updateAppHeight();
  window.addEventListener('resize',updateAppHeight,{passive:true});
  window.addEventListener('orientationchange',function(){setTimeout(updateAppHeight,250)});
  if(window.visualViewport)window.visualViewport.addEventListener('resize',updateAppHeight,{passive:true});
})();
/* 启动时绝不弹通知：只有官网实时同步到新答疑（jd:updated）才提示 */
// 启动静默检查版本：发现新版本才提示，且同一版本只提示一次（避免反复弹）
if(S.autoVer && inNativeApp()){
  LS.set('jd_lastcheck',nowStr());
  if(window.JDVersion)setTimeout(function(){
    window.JDVersion.check(true).then(function(r){
      if(r&&r.ok&&r.newer&&LS.get('jd_ver_prompted','')!==r.version){
        LS.set('jd_ver_prompted',r.version);
        window.JDVersion.showUpdateDialog(r.info,r.base);
      }
    }).catch(function(){});
  },2600);
}
})();


;

/* 检答网精选荟萃 · 官方直连自动采集解析（无手工源，手机直连 spp.gov.cn / jcrb.com）
   每天 08:00、20:00 附近随机触发一次，随机秒级延迟；按 URL 去重增量合并，保留官方原文链接。 */
(function(){
  var LS='jd_cloud_data_v2', CACHE='jd_data_v2', META='jd_meta_v2';
  var OFFICIAL='https://www.spp.gov.cn/zhuanlan/jdwjc/';
  function nativeHttp(){
    var C=window.Capacitor;
    function pick(o){return o&&typeof o.get==='function'?o:null;}
    if(C&&C.Plugins){var h=pick(C.Plugins.CapacitorHttp)||pick(C.Plugins.Http);if(h)return h;}
    return pick(window.CapacitorHttp);
  }
  function get(url){
    var H=nativeHttp();
    if(H){return Promise.resolve(H.get({url:url,headers:{'User-Agent':'Mozilla/5.0'},timeout:15000})).then(function(r){
      return typeof r.data==='string'?r.data:JSON.stringify(r.data||{});});}
    return fetch(url,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.text();});
  }
  function strip(h){
    h=h.replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<style[\s\S]*?<\/style>/gi,'');
    h=h.replace(/<br\s*\/?>/gi,'\n').replace(/<\/p>/gi,'\n').replace(/<\/div>/gi,'\n').replace(/<[^>]+>/g,'');
    h=h.replace(/&nbsp;/g,' ').replace(/&ldquo;/g,'“').replace(/&rdquo;/g,'”').replace(/&amp;/g,'&')
       .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"');
    return h.split('\n').map(function(x){return x.replace(/^[ \t　]+|[ \t　]+$/g,'')}).filter(Boolean).join('\n');
  }
  function parseBody(body,url,date,title){
    var cat='',ask=[],ans=[],asker='',ansr='',unit='',phase='head';
    var lines=body.split('\n');
    function head(line){
      var m=line.match(/^\s*(?:[\u4e00-\u9fa5·、（）()\s]{0,36}?(?:答疑意见|答复意见|解答意见))[:：]\s*(.*)$/);
      if(m){var pre=line.slice(0,m.index[0]);return ['',(pre.indexOf('检察')>=0||pre.indexOf('专家组')>=0)?pre.replace(/[:：\s]+$/,'') :'',m[1]];}
      m=line.match(/^\s*(?:答疑人|解答专家|答复专家|答疑专家)[:：]?\s*([\u4e00-\u9fa5·]{2,6})\s*[（(]([^）)]+)[）)]\s*[:：]?\s*(.*)$/);
      if(m)return [m[1],m[2],m[3]];
      m=line.match(/^\s*(?:答疑人|解答专家|答复专家|答疑专家)[:：]?\s*([\u4e00-\u9fa5·]{2,6})\s*[:：]\s*(.*)$/);
      if(m)return [m[1],'',m[2]];
      m=line.match(/^\s*解答专家([\u4e00-\u9fa5·]{2,6})[:：]\s*(.*)$/);
      if(m)return [m[1],'',m[2]];
      return null;
    }
    lines.forEach(function(line){
      if(phase==='head'){
        var m=line.match(/^咨询类[别型][:：]?\s*(.+)$/);if(m){cat=m[1].trim();return;}
        m=line.match(/^咨询内[容题][:：]?\s*(.*)$/);if(m){phase='ask';if(m[1].trim())ask.push(m[1].trim());return;}
        var h=head(line);if(h){phase='ans';ansr=h[0];unit=h[1];if(h[2])ans.push(h[2]);return;}
        phase='ask';
      }
      if(phase==='ask'){
        var cm=line.match(/^咨询类[别型][:：]?\s*(.+)$/);if(cm){cat=cm[1].trim();return;}
        var am=line.match(/[（(]\s*咨询人[:：]\s*(.+?)\s*[）)]/);
        if(am){asker=am[1].trim();line=line.replace(am[0],'').trim();}
        var h2=head(line);
        if(h2&&!ans.length){phase='ans';ansr=h2[0];unit=h2[1];if(h2[2])ans.push(h2[2]);return;}
        if(line)ask.push(line);
      }else ans.push(line);
    });
    var q=ask.join('\n').trim().replace(/^[>\s]*咨询内[容题][:：]\s*/,'');
    var a=ans.join('\n').trim();
    if(!q||!a)return null;
    var year=(date||'').match(/^20\d\d/), y=year?Number(year[0]):0;
    var expert=ansr?((unit?unit+' ':'')+ansr):unit;
    var uid=(url.match(/t(\d{8})_(\d+)/)||[]);
    return {
      id:uid?(uid[1]+'_'+uid[2]):('jd_'+encodeURIComponent(url).slice(-32)),
      batch:y, batchTitle:y?(y+'年'):'', topic:cat||'综合', category:cat||'',
      question:title||q.slice(0,60), askContent:q, consultant:asker,
      answerer:ansr, answerUnit:unit, expert:expert, answer:a,
      url:url, source:'最高人民检察院官网 · 检答网集萃', date:date||''
    };
  }
  function discover(){
    return get(OFFICIAL+'index.shtml').then(function(h){
      var m=h.match(/createPageHTML\('page_div',(\d+),/), total=m?Math.min(Number(m[1]),8):1;
      var pages=[Promise.resolve(h)];
      for(var i=2;i<=total;i++)pages.push(get(OFFICIAL+'index_'+i+'.shtml').catch(function(){return ''}));
      return Promise.all(pages);
    }).then(function(list){
      var out=[],seen={};
      list.forEach(function(h){
        var re=/<li>\s*<a href="([^"]+)"[^>]*>([^<]+)<\/a>\s*<span>(20\d\d-\d\d-\d\d)<\/span>\s*<\/li>/g,m;
        while((m=re.exec(h))){
          if(!/\/spp\/zhuanlan\/20\d{4}\/t20\d{6}_\d+\.shtml$/.test(m[1]))continue;
          var u=m[1].indexOf('http')===0?m[1]:('https://www.spp.gov.cn'+(m[1].indexOf('/')===0?'':'/')+m[1]);
          if(!seen[u]){seen[u]=1;out.push({url:u,title:m[2].trim(),date:m[3]})}
        }
      });
      return out;
    });
  }
  function fetchOne(rec){
    return get(rec.url).then(function(h){
      var m=h.match(/id="fontzoom"[^>]*>([\s\S]*?)<\/div>\s*/)||h.match(/class="font6"([\s\S]*?)id="ozoom"/);
      if(!m)return null;
      return parseBody(strip(m[1]).split('\n').filter(function(x){return x.trim()!=='>'&&x.trim()!=='<div'}).join('\n'),
        rec.url,rec.date,rec.title);
    }).catch(function(){return null});
  }
  function localNow(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)+' '+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)}
  // 归一化比对：链接协议/域名/尾斜杠与标题标点差异都视为同一条，防止把已收录条目误报为新答疑
  function normKey(u){return String(u||'').replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/\/+$/,'')}
  function normTitle(t){return String(t||'').replace(/[\s　"'“”‘’·《》<>（）()：:，,。.、\-—]/g,'')}
  function run(){
    var cached=[];
    try{cached=JSON.parse(localStorage.getItem(CACHE)||'[]')}catch(e){}
    var base=(window.JD_DATA||[]).concat(cached);
    var known={},knownTitle={};
    base.forEach(function(x){if(x.url)known[normKey(x.url)]=1;if(x.question)knownTitle[normTitle(x.question)]=1});
    discover().then(function(tasks){
      var need=tasks.filter(function(t){return !known[normKey(t.url)]&&!knownTitle[normTitle(t.title)]});
      if(!need.length){
        localStorage.setItem('jd_sync',localNow());
        try{localStorage.setItem(META,JSON.stringify({lastSync:localNow(),count:base.length}))}catch(e){}
        return;
      }
      return Promise.all(need.slice(0,40).map(fetchOne)).then(function(got){
        var fresh=got.filter(Boolean).filter(function(x){return !known[normKey(x.url)]&&!knownTitle[normTitle(x.question)]});
        if(fresh.length){
          var merged=base.concat(fresh);
          try{localStorage.setItem(CACHE,JSON.stringify(fresh));localStorage.setItem(META,JSON.stringify({lastSync:localNow(),count:merged.length}))}catch(e){}
          window.dispatchEvent(new CustomEvent('jd:updated',{detail:fresh}));
        }
        localStorage.setItem('jd_sync',localNow());
      });
    }).catch(function(){});
  }
  function due(){
    var last=localStorage.getItem('jd_sync');
    if(!last)return true;
    var d=new Date(last.replace(' ','T')+':00');
    return (Date.now()-d.getTime())>12*3600*1000;
  }
  function schedule(){
    var d=new Date(),h=d.getHours();
    var target=new Date(d);
    if(h<8)target.setHours(8,Math.floor(Math.random()*50)+5,Math.floor(Math.random()*60),0);
    else if(h<20)target.setHours(20,Math.floor(Math.random()*50)+5,Math.floor(Math.random()*60),0);
    else{target.setDate(target.getDate()+1);target.setHours(8,Math.floor(Math.random()*50)+5,Math.floor(Math.random()*60),0)}
    setTimeout(function(){run();schedule()},Math.max(60000,target.getTime()-Date.now()));
  }
  /* 停用旧官网增量采集，统一由 version.json 在线版本分发 */
})();

;
window.__JD_APP_SCRIPT_DONE = true;
