/* 《字字有故事》v175 寓言故事 13 則（《龜兔賽跑》引用 CY_DATA 索引 65 原項，經
   CYdetailPage 保留動畫／理解題／逐句朗讀／親子卡／家長錄音／原圖；另 12 則
   在 fables391-data.js）。不寫進度、不派星（龜兔動畫理解題沿用原有每日一次
   旗標，不是新路徑）、不加付費牆、不加外部請求。圖包 fables391a／b-img.json
   按需載入、共用進行中請求、三次重試＋30 秒冷卻、須齊 12 張；失敗保留漸變
   文字卡，文字照用。純英文：操作與解釋全英文，中文只留標題、讀音與關鍵詞。
   國語模式用繁體書面語。親子問題登記入 story371 卡表（以標題為鍵）。 */
(function(){
'use strict';
if(window.FAB391)return;
function el(id){return document.getElementById(id)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function zh(a){return cmn()?a[1]:a[0]}
function T(a){var e=eb();if(e===2)return esc(a[2]);
 if(e===1)return esc(zh(a))+' <span style="font-size:12px;font-weight:400;color:var(--acc2)">· '+esc(a[2])+'</span>';
 return esc(zh(a))}
function Ts(a){return eb()===2?a[2]:zh(a)}
function data(){try{return (typeof FAB391_DATA!=='undefined'&&Array.isArray(FAB391_DATA))?FAB391_DATA:[]}catch(e){return []}}
function turtleIdx(){try{for(var i=0;i<CY_DATA.length;i++)if(CY_DATA[i].kind==='fable')return i}catch(e){}return -1}
function turtle(){var i=turtleIdx();return i>=0?CY_DATA[i]:null}
/* 次序：0＝龜兔賽跑，1–12＝新寓言（資料次序） */
function total(){return (turtle()?1:0)+data().length}

var U={
 title:['寓言故事','寓言故事','Fables'],
 back:['返回','返回','Back'],
 backList:['返回寓言故事','返回寓言故事','Back to fables'],
 intro:['13 則寓言故事：動物同人物嘅小故事，每則都有一個道理。撳一張圖開始睇。',
  '13 則寓言故事：動物和人物的小故事，每則都有一個道理。按一張圖開始看。',
  '13 fables: little stories about animals and people, each with a lesson. Tap a picture to begin.'],
 story:['故事','故事','The story'],
 moral:['故事嘅道理','故事的道理','The lesson'],
 keywords:['關鍵詞','關鍵詞','Key words'],
 source:['來源','來源','Source'],
 yue:['粵語讀','粵語讀','Listen in Cantonese'],
 mand:['國語讀','國語讀','Listen in Mandarin'],
 en:['English','English','Listen in English'],
 stop:['停','停','Stop'],
 prev:['上一則','上一則','Previous'],
 next:['下一則','下一則','Next'],
 turtleEn:'The Tortoise and the Hare',
 turtleSrc:['伊索寓言傳統','伊索寓言傳統',"From the tradition of Aesop's fables"],
 missing:['寓言故事而家載入唔到，玩住其他先啦。','寓言故事現在載入不到，先玩其他的吧。','The fables could not load just now — try something else for now.']
};

/* ---------- 親子卡登記（story371 卡表，鍵＝標題；龜兔用原卡） ---------- */
try{
 if(window.ZZ371_STORY&&ZZ371_STORY.cards&&ZZ371_STORY.cards.idiom)
  data().forEach(function(f){
   ZZ371_STORY.cards.idiom[f.title]=f.talk.map(function(q){return [q.yue,q.w,q.en]});
  });
}catch(e){}

/* ---------- 圖包（照 idioms385 模式） ---------- */
var B=null,pending=null,coolUntil=0,attempts=0,DELAYS=[600,1500,3000];
function fill(){
 if(!B)return;
 document.querySelectorAll('[data-fab391img]').forEach(function(s){
  var f=s.getAttribute('data-fab391img');
  if(B[f]&&!s.querySelector('img'))
   s.innerHTML='<img src="data:image/webp;base64,'+B[f]+'" alt="'+esc(s.getAttribute('data-alt')||'')+'" draggable="false">';
 });
}
function attempt(n){
 attempts++;
 return Promise.all(['fables391a-img.json','fables391b-img.json'].map(function(u){
   return fetch(u).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})}))
  .then(function(a){var j={};a.forEach(function(x){if(!x||typeof x!=='object')throw new Error('empty');
    Object.keys(x).forEach(function(k){j[k]=x[k]})});
   if(Object.keys(j).length!==12)throw new Error('incomplete');return j})
  .catch(function(e){
   if(n<DELAYS.length)return new Promise(function(res){setTimeout(res,DELAYS[n])}).then(function(){return attempt(n+1)});
   throw e});
}
function loadImg(){
 if(B)return Promise.resolve(B);
 if(pending)return pending;
 if(Date.now()<coolUntil)return Promise.resolve(null);
 pending=attempt(0).then(function(j){B=j;pending=null;fill();return B})
  .catch(function(){pending=null;coolUntil=Date.now()+30000;return null}); /* 文字卡保留，不白頁 */
 return pending;
}
function media(f,cls){
 var label=eb()===2?f.titleEn:f.title;
 if(B&&B[f.id])return '<span class="fab391-media '+(cls||'')+'"><img src="data:image/webp;base64,'+B[f.id]+'" alt="'+esc(label)+'" draggable="false"></span>';
 loadImg();
 return '<span class="fab391-media '+(cls||'')+'" data-fab391img="'+esc(f.id)+'" data-alt="'+esc(label)+'">'
  +'<span class="fab391-fb" aria-hidden="true">'+esc(f.emoji||'')+' '+esc(label)+'</span></span>';
}
function turtleMedia(){
 var it=turtle(),h='';
 try{if(it&&window.IDPIC)h=window.IDPIC(it)||''}catch(e){}
 return '<span class="fab391-media fab391-turtle">'+(h||'<span class="fab391-fb" aria-hidden="true">🐢 '
  +esc(eb()===2?U.turtleEn:'龜兔賽跑')+'</span>')+'</span>';
}

/* ---------- CSS ---------- */
try{
 var st=document.createElement('style');
 st.textContent=
  '.fab391{max-width:880px;margin:0 auto;padding:6px 2px 36px;box-sizing:border-box}'
 +'.fab391 h2{font-size:28px;font-weight:900;color:var(--ink);margin:8px 0 4px}'
 +'.fab391-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:12px}'
 +'@media(min-width:640px){.fab391-grid{grid-template-columns:repeat(3,1fr)}}'
 +'.fab391-card{display:block;width:100%;text-align:left;background:var(--card);border:2px solid var(--line);border-radius:18px;padding:0;overflow:hidden;cursor:pointer;font:inherit;color:var(--ink);box-shadow:0 4px 12px rgba(155,95,43,.12)}'
 +'.fab391-media{display:block;aspect-ratio:16/9;background:linear-gradient(160deg,#cfe8c9,#fdf3dc);overflow:hidden;position:relative}'
 +'.fab391-media img{width:100%;height:100%;object-fit:cover;display:block;margin:0}'
 +'.fab391-fb{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:900;font-size:17px;padding:8px;color:var(--ink)}'
 +'.fab391-ct{display:block;padding:9px 11px 11px}.fab391-ct b{font-size:18px;line-height:1.35}'
 +'.fab391-meta{display:block;font-size:13px;color:var(--acc2);margin-top:3px;line-height:1.4}'
 +'.fab391-hero{border-radius:18px;margin:10px 0}'
 +'.fab391-title-zh{font-size:30px;font-weight:900;text-align:center;line-height:1.35;margin:6px 0 0}'
 +'.fab391-read{font-size:14px;text-align:center;color:var(--acc2);margin:4px 0 8px;line-height:1.7}'
 +'.fab391-text{font-size:18px;line-height:1.85}'
 +'.fab391-kw{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}'
 +'.fab391-kw button{font-size:17px}'
 +'.fab391-nav{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;margin-top:16px}';
 document.head.appendChild(st);
}catch(e){}

/* ---------- 頁面 ---------- */
var VIEW=null;
function stopVoice(){try{if(window.ZZ371_STORY)ZZ371_STORY.stop()}catch(e){}}
function clearCY(){try{if(window.CY)CY._page=null}catch(e){}} /* 防 lang375 按舊成語詳情誤插 */
function showPage(html){
 var z=el('v2zone');if(!z)return;
 z.innerHTML=html;
 try{show('v2zone')}catch(e){z.classList.remove('hide')}
 try{window.scrollTo(0,0)}catch(e){}
}
function srcOf(f){return eb()===2?f.source.en:(cmn()?f.source.w:f.source.yue)}
function cardTitle(zhT,enT){
 if(eb()===2)return '<b>'+esc(enT)+'</b><span class="fab391-meta" data-zz-original="all">'+esc(zhT)+'</span>';
 if(eb()===1)return '<b data-zz-original="all">'+esc(zhT)+'</b><span class="fab391-meta">'+esc(enT)+'</span>';
 return '<b data-zz-original="all">'+esc(zhT)+'</b>';
}
function listPage(){
 stopVoice();clearCY();VIEW={t:'list'};
 var it=turtle();
 var h='<div class="fab391" id="fab391root"><div class="bar">'
  +'<button class="btn l" onclick="show(\'home\')">← '+T(U.back)+'</button></div>'
  +'<h2>'+T(U.title)+' · 13</h2><p class="sub">'+T(U.intro)+'</p>';
 if(!it||!data().length){h+='<p class="sub">'+T(U.missing)+'</p></div>';showPage(h);return}
 h+='<div class="fab391-grid">';
 h+='<button class="fab391-card" data-fab391="0" onclick="FAB391.detail(0)">'+turtleMedia()
  +'<span class="fab391-ct">'+cardTitle(it.idiom,U.turtleEn)
  +'<span class="fab391-meta">'+esc(Ts(U.turtleSrc))+'</span></span></button>';
 data().forEach(function(f,i){
  h+='<button class="fab391-card" data-fab391="'+(i+1)+'" onclick="FAB391.detail('+(i+1)+')">'+media(f)
   +'<span class="fab391-ct">'+cardTitle(f.title,f.titleEn)
   +'<span class="fab391-meta">'+esc(srcOf(f))+'</span></span></button>';
 });
 h+='</div></div>';
 showPage(h);loadImg();
}
function readingsHTML(f){
 return '<p class="fab391-read">'+f.readings.map(function(r){
  return '<span data-zz-original="all">'+esc(r.c)+'</span> '+esc(cmn()?(r.zy+' '+r.py):r.j);
 }).join('　')+'</p>';
}
function detailPage(n){
 var f=data()[n-1];if(!f){listPage();return}
 clearCY();VIEW={t:'detail',n:n};
 var e2=eb()===2;
 var h='<div class="fab391" id="fab391root"><div class="bar">'
  +'<button class="btn l" onclick="FAB391.list()">← '+T(U.back)+'</button>'
  +'<span class="sub">'+T(U.title)+' · '+(n+1)+' / 13</span></div>';
 h+=media(f,'fab391-hero');
 if(e2)h+='<h2>'+esc(f.titleEn)+'</h2>';
 h+='<h2 class="fab391-title-zh" data-zz-original="all">'+esc(f.title)+'</h2>'+readingsHTML(f);
 if(!e2&&eb()===1)h+='<p class="sub" style="text-align:center">'+esc(f.titleEn)+'</p>';
 h+='<p class="sub" style="text-align:center">'+T(U.source)+'：'+esc(srcOf(f))+'</p>';
 /* 故事（純英文只出英文故事；中文模式出中文故事，英文在下方 English 區） */
 if(!e2){
  h+='<h3 class="sec">📖 '+T(U.story)+'</h3>'
   +'<div class="story"><span class="fab391-text" data-fab391txt="zh">'+esc(cmn()?f.storyW:f.story)+'</span></div>'
   +'<h3 class="sec">💡 '+T(U.moral)+'</h3>'
   +'<div class="story"><span class="fab391-text" data-fab391txt="zhm">'+esc(cmn()?f.moralW:f.moral)+'</span></div>';
 }
 h+='<p style="text-align:center;margin:12px 0">'
  +'<button class="btn zz371-read" onclick="FAB391.read('+n+',\'yue\',this)">🔊 '+T(U.yue)+'</button> '
  +'<button class="btn zz371-read" onclick="FAB391.read('+n+',\'mand\',this)">🔊 '+T(U.mand)+'</button> '
  +'<button class="btn zz371-read" onclick="FAB391.read('+n+',\'en\',this)">🔊 '+T(U.en)+'</button> '
  +'<button class="btn l zz371-stop" id="fab391stop" style="display:none" onclick="ZZ371_STORY.stop()">⏹ '+T(U.stop)+'</button></p>';
 h+='<h3 class="sec">'+(e2?'📖 '+T(U.story):'🇨🇦 English')+'</h3>'
  +'<div class="story" style="border-left-color:var(--acc2)">'
  +(e2?'':'<b>'+esc(f.titleEn)+'</b><br>')
  +'<span class="fab391-text" data-fab391txt="en">'+esc(f.enStory)+'</span>'
  +'<p style="margin:10px 0 0"><b>💡 '+(e2?T(U.moral):'The lesson')+'</b><br>'
  +'<span class="fab391-text" data-fab391txt="enm">'+esc(f.moralEn)+'</span></p></div>';
 /* 關鍵詞：中文詞本身＋英文意思，撳一下讀中文（跟粵／國模式） */
 h+='<h3 class="sec">🔑 '+T(U.keywords)+'</h3><div class="fab391-kw">'
  +f.keywords.map(function(k,i){
    return '<button class="btn" onclick="FAB391.sayKw('+n+','+i+')">🔊 <span data-zz-original="all">'+esc(k.zh)+'</span>'
     +' <span style="font-size:13px;font-weight:400;color:var(--acc2)">'+esc(k.en)+'</span></button>';
   }).join('')+'</div>';
 try{if(window.ZZ371_STORY)h+=ZZ371_STORY.talkCardHTML('idiom',f.title)||''}catch(e){}
 h+='<div class="fab391-nav">'
  +(n>0?'<button class="btn l" onclick="FAB391.detail('+(n-1)+')">← '+T(U.prev)+'</button>':'<span></span>')
  +'<button class="btn l" onclick="FAB391.list()">'+T(U.backList)+'</button>'
  +(n<12?'<button class="btn l" onclick="FAB391.detail('+(n+1)+')">'+T(U.next)+' →</button>':'<span></span>')
  +'</div></div>';
 showPage(h);loadImg();
 try{if(window.ZZ371_REC&&ZZ371_REC.injectKidByName)ZZ371_REC.injectKidByName(f.title)}catch(e){}
}
function detail(n){
 stopVoice();
 n=+n;
 if(n<=0){ /* 龜兔：原 CY 詳情（寓言框架由 CY 按 kind 處理），動畫／錄音／親子卡自動接駁 */
  VIEW=null;var i=turtleIdx();
  if(i>=0&&window.CY){CY.detail(i);return}
  listPage();return;
 }
 detailPage(n);
}
function pageVisible(){
 var rt=el('fab391root'),z=el('v2zone');
 if(!rt||!z||!z.contains(rt))return false;
 for(var n=rt;n&&n!==document.body;n=n.parentNode)
  if(n.classList&&n.classList.contains('hide'))return false;
 return true;
}
function render(){if(!VIEW||!pageVisible())return;
 if(VIEW.t==='list')listPage();else detailPage(VIEW.n)}

/* ---------- 朗讀（重用 story371 逐句高亮；顯示文字跟返把聲） ---------- */
function wrap(elm,text){
 elm.textContent='';
 return ZZ371_STORY.splitSentences(text).map(function(s){
  var sp=document.createElement('span');sp.className='zz371-sent';sp.textContent=s;
  elm.appendChild(sp);return {text:s,el:sp};
 });
}
function read(n,lang,btn){
 var f=data()[n-1];if(!f||!window.ZZ371_STORY)return;
 var z=el('v2zone'),items=[];
 function q(k){return z&&z.querySelector('[data-fab391txt="'+k+'"]')}
 if(lang==='en'){
  var a=q('en'),b=q('enm');
  items=(a?wrap(a,f.enStory):[{text:f.enStory}]).concat(b?wrap(b,f.moralEn):[{text:f.moralEn}]);
 }else{
  var story=lang==='mand'?f.storyW:f.story, moral=lang==='mand'?f.moralW:f.moral;
  var c=q('zh'),d=q('zhm');
  /* 純英文不顯示中文故事：只讀聲，不做假高亮 */
  items=(c?wrap(c,story):ZZ371_STORY.splitSentences(story).map(function(s){return {text:s}}))
   .concat(d?wrap(d,moral):[{text:moral}]);
 }
 ZZ371_STORY.readSentences(items,{lang:lang,stopEl:el('fab391stop')});
}
function sayZh(t){
 try{
  if(cmn()){if(window.V26&&V26.sayMand){V26.sayMand(t);return}}
  else if(window.V26&&V26.sayYue){V26.sayYue(t);return}
 }catch(e){}
 try{say(t)}catch(e){}
}

window.FAB391={
 list:listPage,open:listPage,detail:detail,read:read,loadImg:loadImg,total:total,
 sayKw:function(n,i){var f=data()[n-1];if(f&&f.keywords[i])sayZh(f.keywords[i].zh)},
 _test:{U:U,data:data,turtleIdx:turtleIdx,view:function(){return VIEW},
  loaded:function(){return B?Object.keys(B).length:0},
  attempts:function(){return attempts},cooling:function(){return Date.now()<coolUntil},
  _clearCool:function(){coolUntil=0}}
};
['togEB','togVM'].forEach(function(k){
 try{
  var f=window[k];
  if(typeof f==='function'&&!f._fab391){
   var w=function(){stopVoice();var r=f.apply(this,arguments);
    try{render()}catch(e){}
    return r};
   w._fab391=true;window[k]=w;
  }
 }catch(e){}
});
})();
