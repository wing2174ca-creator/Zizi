/* 《字字有故事》entry368 入口／揀小朋友畫面重設計 — 外部模組
   Wing 2026-12-12：舊入口純文字標題、橙色大掣、加小朋友表單搶畫面、家長細掣，
   要求更吸引、小朋友／家長掣一樣大小又明顯分開，質素跟返成語／故事書。
   做法：唔郁 index 嘅 gate 邏輯（buildGate／chooseChild／addProfileFromStart／
   parentFromGate→feat363 PIN 全部照用，揀檔案 reload 行為不變），只係喺
   #v2start 每次俾 buildGate 重砌之後，就地換成新版面：hero 主視覺卡（圖無字，
   標題 HTML 字）＋同尺寸格仔卡（小朋友暖橙、用自己造型頭像；家長青色、家長
   插圖＋PIN 提示）＋「＋ 加小朋友」收埋表單。呢個檔載唔到，舊入口照常運作。
   圖：entry368-img.json（hero／parents，base64 webp，同 feat367 bundle 格式）；
   載唔到出漸變底＋文字，唔白頁；失敗重試跟 feat367 修法（1.2／3.5／8 秒，
   之後歸零，下次開入口再試，永遠唔鎖死）。圖遲到只就地補圖，唔重畫成頁，
   免食咗家長打緊嘅新小朋友名。
   避開舊修補層：唔用 h1／.sub／.v2start-btn／.avgateav／#v2start-list，
   所以 fixStart（v2.30）、avGateDecor／avRefresh300（造型）、feat363 fixGateText
   都唔會再改呢頁；語言文案呢度一次過出齊 EB 0/1/2＋國語書面語（國語句
   逐句驗過 c2m 唔變，見 verify368）。index 近大小上限，呢個檔由 print308.js
   尾動態載入（排 feat363 之前，細檔先到，舊版面閃爍最短）。 */
(function(){
'use strict';
function el(id){return document.getElementById(id)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function zh(a){return cmn()?a[1]:a[0]}          /* a=[粵,國,EN] */
function T(a){var e=eb();if(e===2)return esc(a[2]);
 if(e===1)return esc(zh(a))+' <span class="e368-en">· '+esc(a[2])+'</span>';
 return esc(zh(a))}
var U={
 tagline:['加拿大華人家庭的繁體中文啟蒙','加拿大華人家庭的繁體中文啟蒙','Traditional Chinese for Chinese families in Canada'],
 who:['邊個小朋友玩緊？','誰要開始玩？','Who is playing?'],
 whosub:['撳自己張卡，就可以入去玩喇！','按自己的卡片，就可以開始玩了！','Tap your card to start playing!'],
 kid:['小朋友','小朋友','Child'],
 parent:['家長','家長','Parents'],
 parea:['家長區','家長區','Parent Area'],
 pinhint:['家長頁要家長密碼','家長頁需要家長密碼','Needs the parent PIN'],
 add:['加小朋友','新增小朋友','Add a child'],
 addgo:['加小朋友並入去','新增並進入','Add child and enter'],
 cancel:['取消','取消','Cancel'],
 nameph:['新小朋友個名','新小朋友的名字','New child’s name'],
 level:['級別','級別','Level'],
 icon:['小圖案','小圖案','Icon'],
 full:['已經有 6 個小朋友，係最多喇。','已經有 6 個小朋友，是最多的了。','You already have 6 children — that is the most.'],
 dress:['揀完小朋友，入到主頁撳「我的造型」就可以襯衫換造型！','選好小朋友，進主頁按「我的造型」就可以換衣服、換造型！','After picking, tap “My Look” on the home page to dress up!']
};
var LV={N:['牙牙班 N','牙牙班 N','Nursery N'],K:['低班 K1','低班 K1','Lower K1'],
        K2:['中班 K2','中班 K2','Middle K2'],K3:['高班 K3','高班 K3','Upper K3']};
function lvTxt(l){return LV[l]?T(LV[l]):esc(l==null?'':l)}
/* 預設名「孩子 N」英文模式顯示 Child N（只改顯示，唔郁檔案；跟舊 fixStart 一樣） */
function dispName(n){n=String(n==null?'':n);
 return eb()===2?n.replace(/^孩子\s*(\d+)$/,'Child $1'):n}

/* ---------- 圖 bundle（feat367 重試修法） ---------- */
var IMG=null,IMGLOAD=0,tryN=0;
function fetchBundle(){
 fetch('entry368-img.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
 .then(function(j){
  if(!j||typeof j!=='object'||Array.isArray(j))throw new Error('bad bundle');
  tryN=0;IMGLOAD=2;IMG=j;fillImgs()})
 .catch(function(){
  var n=tryN;tryN=n+1;
  if(n<3)setTimeout(fetchBundle,[1200,3500,8000][n]);
  else{tryN=0;IMGLOAD=0} /* 漸變底照用；歸 0，下次開入口再試 */});
}
function loadImg(){
 if(IMGLOAD===2){fillImgs();return}
 if(IMGLOAD===1)return;
 IMGLOAD=1;
 try{fetchBundle()}catch(e){IMGLOAD=0}
}
function img(id){var u=IMG&&IMG[id];
 return (typeof u==='string'&&/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(u))?u:''}
/* 圖遲到：只填返仲喺畫面嘅圖位，唔重畫（保住開緊嘅表單／打緊嘅字／捲動） */
function fillImgs(){
 try{
  document.querySelectorAll('[data-e368img]').forEach(function(s){
   var u=img(s.getAttribute('data-e368img'));
   if(u&&!s.querySelector('img'))s.innerHTML='<img src="'+u+'" alt="" draggable="false">';
  });
 }catch(e){}
}

/* ---------- 小朋友自己造型（現有系統，逐個檔案自己嗰套） ---------- */
/* 映射同 index avGateDecor 一致：p.av259 → stage 想要嘅 worn；冇造型紀錄
   嘅新檔案用造型系統預設（avDef 同款），唔用預設插圖扮自己。 */
function wornOf(p){
 var d=p&&p.av259;
 if(d&&typeof d==='object')return {hair:d.hair,glass:d.glass,outfit:d.outfit,acc:d.acc,
  frame:d.frame||'frame_none',pet:d.pet||'pet_none',gender:d.gender==='boy'?'boy':'girl',
  hc:d.hairColor,skin:d.skinTone};
 return {hair:'hair_side',glass:'glass_none',outfit:'out_daily1',acc:'acc_none',
  frame:'frame_none',pet:'pet_none',gender:'girl',hc:'hc_black',skin:'skin2'};
}
function avatarHTML(p){
 try{
  var A=window.AV259&&AV259._297;
  if(A&&A.stage)return A.stage(wornOf(p),{});
 }catch(e){}
 return '';
}
function profiles(){
 try{var P=V2.getProfiles();return (P&&P.profiles)||[]}catch(e){return []}
}
/* 頭像圖 bundle 遲到／男孩圖到／換衫：造型系統每次都重寫 #avcorner，
   嗰陣就地換返入口卡嘅造型（同 feat363 refreshAvatars365 同一招），
   內容冇變就唔郁，唔閃、唔食表單。 */
function refreshAvatars(){
 try{
  var list=document.querySelectorAll('[data-e368av]');
  if(!list.length)return;
  var ps=profiles();
  list.forEach(function(s){
   var id=s.getAttribute('data-e368av'),p=null;
   ps.forEach(function(x){if(x.id===id)p=x});
   if(!p)return;
   var h=avatarHTML(p);
   if(h&&h!==s._e368h){s._e368h=h;s.innerHTML=h}
  });
 }catch(e){}
}

/* ---------- 版面 ---------- */
try{
 var st=document.createElement('style');
 st.textContent=
  '#v2start [hidden]{display:none!important}'
 +'#v2start{background:linear-gradient(180deg,#ffe9cf 0,var(--bg) 340px);padding:14px 14px 36px}'
 +'.e368{width:100%;max-width:720px;margin:0 auto}'
 +'.e368-hero{position:relative;border-radius:24px;overflow:hidden;background:var(--card);'
 +'border:2px solid var(--line);box-shadow:0 6px 18px rgba(155,95,43,.16)}'
 +'.e368-heropic{position:relative;aspect-ratio:2/1;'
 +'background:linear-gradient(180deg,#bfe6f5 0,#ffe3c2 58%,#cde8b8 100%)}'
 +'.e368-heropic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}'
 +'.e368-herofb{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:64px}'
 +'.e368-lang{position:absolute;top:10px;right:10px;z-index:2;min-height:46px;min-width:92px;'
 +'border-radius:999px;border:2px solid var(--line);background:var(--card);color:var(--ink);'
 +'font:inherit;font-weight:800;font-size:16px;box-shadow:0 3px 10px rgba(59,42,26,.22);cursor:pointer;padding:6px 16px}'
 +'.e368-title{text-align:center;padding:12px 14px 14px}'
 +'.e368-title .t{font-size:34px;font-weight:900;letter-spacing:3px;line-height:1.15;color:var(--ink)}'
 +'.e368-title .t2{font-size:17px;font-weight:800;color:var(--acc2);letter-spacing:1px;margin-top:1px}'
 +'.e368-title .tg{font-size:14px;color:var(--sub);margin-top:4px;line-height:1.45}'
 +'.e368-en{font-size:12px;font-weight:400;color:var(--acc2)}'
 +'.e368-who{text-align:center;margin:18px 0 4px;font-size:21px;font-weight:900;color:var(--ink)}'
 +'.e368-whosub{text-align:center;margin:0 0 12px;font-size:14px;color:var(--sub)}'
 /* 同尺寸格仔：小朋友卡同家長卡同一個 grid、同闊同高（1fr＋同 media 比例＋同文字區高） */
 +'.e368-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;align-items:stretch}'
 +'@media (min-width:640px){.e368-grid[data-n="3"],.e368-grid[data-n="5"],.e368-grid[data-n="6"]{grid-template-columns:repeat(3,1fr)}'
 +'.e368-grid[data-n="4"],.e368-grid[data-n="7"]{grid-template-columns:repeat(4,1fr)}'
 +'.e368-grid[data-n="2"]{max-width:540px;margin:0 auto}}'
 +'.e368-card{font:inherit;text-align:center;padding:0;overflow:hidden;cursor:pointer;'
 +'border-radius:22px;background:var(--card);color:var(--ink);display:flex;flex-direction:column;'
 +'box-shadow:0 5px 14px rgba(155,95,43,.14);-webkit-tap-highlight-color:transparent}'
 +'.e368-card:active{transform:scale(.98)}'
 +'.e368-kid{border:3px solid #ff8a3d}'
 +'.e368-par{border:3px solid #1f7a6d}'
 +'.e368-rib{font-size:13px;font-weight:900;letter-spacing:2px;color:#fff;padding:5px 6px;line-height:1.35}'
 +'.e368-kid .e368-rib{background:#ff8a3d}'
 +'.e368-par .e368-rib{background:#1f7a6d}'
 +'.e368-rib .e368-en{color:#fff;opacity:.9}'
 +'.e368-media{position:relative;aspect-ratio:1/1;overflow:hidden;background:#fdf3dc}'
 +'.e368-par .e368-media{background:linear-gradient(180deg,#cdeee7,#e7f6f1)}'
 +'.e368-media>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}'
 +'.e368-media .avstage297{border-radius:0}'
 +'.e368-parfb{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:72px}'
 +'.e368-meta{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;'
 +'gap:5px;padding:10px 8px 13px;min-height:76px;box-sizing:border-box}'
 +'.e368-name{font-size:21px;font-weight:900;line-height:1.25;overflow-wrap:anywhere}'
 +'.e368-chip{display:inline-block;font-size:13px;font-weight:800;line-height:1.4;'
 +'padding:3px 12px;border-radius:999px;background:#ffe7d2;color:#9a4d12}'
 +'.e368-par .e368-chip{background:#d3efe9;color:#14594f}'
 +'.e368-chip .e368-en{color:inherit;opacity:.75}'
 +'.e368-add{display:block;margin:18px auto 0;min-height:50px;padding:8px 26px;border-radius:999px;'
 +'border:2px dashed #e0a368;background:transparent;color:var(--sub);font:inherit;'
 +'font-size:16px;font-weight:800;cursor:pointer}'
 +'.e368-full{text-align:center;color:var(--sub);font-size:14px;margin:18px 0 0}'
 +'.e368-form{margin:16px auto 0;max-width:520px;background:var(--card);border:2px solid var(--line);'
 +'border-radius:20px;padding:16px;box-shadow:0 5px 14px rgba(155,95,43,.12)}'
 +'.e368-form label{display:block;font-size:14px;font-weight:800;color:var(--sub);margin:10px 0 5px}'
 +'.e368-form label:first-child{margin-top:0}'
 +'.e368-form input,.e368-form select{width:100%;box-sizing:border-box;min-height:50px;font:inherit;'
 +'font-size:17px;padding:8px 12px;border:2px solid var(--line);border-radius:14px;'
 +'background:var(--bg);color:var(--ink)}'
 +'.e368-form .row{display:grid;grid-template-columns:1fr 110px;gap:10px}'
 +'.e368-form .acts{display:flex;gap:10px;margin-top:16px}'
 +'.e368-go{flex:1;min-height:54px;border:0;border-radius:16px;background:#ff8a3d;color:#fff;'
 +'font:inherit;font-size:17px;font-weight:900;cursor:pointer;padding:8px 12px}'
 +'.e368-go .e368-en{color:#fff;opacity:.9}'
 +'.e368-no{min-height:54px;border:2px solid var(--line);border-radius:16px;background:transparent;'
 +'color:var(--sub);font:inherit;font-size:16px;font-weight:800;cursor:pointer;padding:8px 18px}'
 +'.e368-dress{text-align:center;color:var(--sub);font-size:13px;line-height:1.55;margin:18px 8px 0}'
 +'@media (max-width:380px){.e368-title .t{font-size:30px}.e368-name{font-size:19px}}';
 document.head.appendChild(st);
}catch(e){}

function kidCard(p){
 /* 全部小朋友卡暖橙：檔案色有青／藍，用咗會同家長區撞色、唔夠明顯分開 */
 return '<button type="button" class="e368-card e368-kid" data-e368kid="'+esc(p.id)+'" '
  +'aria-label="'+esc(dispName(p.name))+'">'
  +'<span class="e368-rib">'+T(U.kid)+'</span>'
  +'<span class="e368-media" data-e368av="'+esc(p.id)+'">'+avatarHTML(p)+'</span>'
  +'<span class="e368-meta"><span class="e368-name">'+esc(dispName(p.name))+'</span>'
  +'<span class="e368-chip">'+lvTxt(p.level)+'</span></span></button>';
}
function parentCard(){
 var u=img('parents');
 return '<button type="button" class="e368-card e368-par" data-e368par="1" aria-label="'+esc(eb()===2?U.parent[2]:zh(U.parent))+'">'
  +'<span class="e368-rib">'+T(U.parent)+'</span>'
  +'<span class="e368-media" data-e368img="parents">'
  +(u?'<img src="'+u+'" alt="" draggable="false">':'<span class="e368-parfb" aria-hidden="true">👪</span>')+'</span>'
  +'<span class="e368-meta"><span class="e368-name">'+T(U.parea)+'</span>'
  +'<span class="e368-chip">🔒 '+T(U.pinhint)+'</span></span></button>';
}
function formHTML(){
 var e=eb();
 var opts=['N','K','K2','K3'].map(function(l){
  var t=e===2?LV[l][2]:(e===1?zh(LV[l])+' · '+LV[l][2]:zh(LV[l]));
  return '<option value="'+l+'">'+esc(t)+'</option>'}).join('');
 /* id／上限／預設名全部跟返 index addProfileFromStart：v2sname／v2slevel／v2semoji */
 return '<div class="e368-form" id="e368form" hidden>'
  +'<label for="v2sname">'+T(U.nameph)+'</label>'
  +'<input id="v2sname" placeholder="'+esc(e===2?U.nameph[2]:zh(U.nameph))+'" maxlength="12" autocomplete="off">'
  +'<div class="row"><div><label for="v2slevel">'+T(U.level)+'</label>'
  +'<select id="v2slevel">'+opts+'</select></div>'
  +'<div><label for="v2semoji">'+T(U.icon)+'</label>'
  +'<select id="v2semoji"><option>🧒</option><option>👧</option><option>👦</option>'
  +'<option>🦊</option><option>🐰</option><option>🐻</option></select></div></div>'
  +'<div class="acts"><button type="button" class="e368-go" data-e368go="1"><span>'+T(U.addgo)+'</span></button>'
  +'<button type="button" class="e368-no" data-e368no="1"><span>'+T(U.cancel)+'</span></button></div></div>';
}
function render(g){
 var ps=profiles();
 if(!ps.length)return false; /* 攞唔到檔案就唔好掂舊版面，唔白頁 */
 var e=eb(),u=img('hero');
 var title=e===2
  ?'<div class="t" style="letter-spacing:0">Zi Zi Story</div>'
  :'<div class="t">字字有故事</div><div class="t2">Zi Zi Story</div>';
 g.innerHTML='<div class="e368">'
  +'<div class="e368-hero"><div class="e368-heropic" data-e368img="hero">'
  +(u?'<img src="'+u+'" alt="" draggable="false">':'<span class="e368-herofb" aria-hidden="true">🍁</span>')
  +'</div>'
  +'<button type="button" class="e368-lang" id="v2langbtn" data-e368lang="1">'
  +['🌐 中文','🌐 中＋EN','🌐 EN'][e]+'</button>'
  +'<div class="e368-title">'+title+'<div class="tg">'+T(U.tagline)+'</div></div></div>'
  +'<div class="e368-who">'+T(U.who)+'</div>'
  +'<p class="e368-whosub">'+T(U.whosub)+'</p>'
  +'<div class="e368-grid" data-n="'+(ps.length+1)+'">'
  +ps.map(kidCard).join('')+parentCard()+'</div>'
  +(ps.length>=6
    ?'<p class="e368-full">'+T(U.full)+'</p>'
    :'<button type="button" class="e368-add" data-e368add="1"><span>＋ '+T(U.add)+'</span></button>'+formHTML())
  +'<p class="e368-dress">🎨 '+T(U.dress)+'</p>'
  +'</div>';
 g.setAttribute('data-e368','1');
 /* 造型現值記低，refreshAvatars 先知有冇變 */
 g.querySelectorAll('[data-e368av]').forEach(function(s){s._e368h=s.innerHTML});
 g.querySelectorAll('[data-e368kid]').forEach(function(b){
  b.addEventListener('click',function(){try{V2.chooseChild(b.getAttribute('data-e368kid'))}catch(x){}})});
 var par=g.querySelector('[data-e368par]');
 if(par)par.addEventListener('click',function(){try{V2.parentFromGate()}catch(x){}});
 var lang=g.querySelector('[data-e368lang]');
 if(lang)lang.addEventListener('click',function(){try{V2.cycleLang()}catch(x){}});
 var add=g.querySelector('[data-e368add]'),form=el('e368form');
 if(add&&form)add.addEventListener('click',function(){
  form.hidden=false;add.hidden=true;
  try{form.scrollIntoView({block:'nearest'})}catch(x){}
  var i=el('v2sname');if(i)try{i.focus()}catch(x){}});
 var no=g.querySelector('[data-e368no]');
 if(no&&form&&add)no.addEventListener('click',function(){form.hidden=true;add.hidden=false});
 var go=g.querySelector('[data-e368go]');
 if(go)go.addEventListener('click',function(){try{V2.addProfileFromStart()}catch(x){}});
 if(g.style.display!=='none')loadImg(); /* 已揀咗小朋友冷開機唔使載入口圖（SW 預載另計） */
 return true;
}
function ensure(){
 try{
  var g=el('v2start');
  if(g&&!g.getAttribute('data-e368'))render(g);
 }catch(e){}
}
/* buildGate 每次刪舊 div、砌新 div append 落 body（開 app／轉語言／未揀返主頁）：
   睇住 body 直接子節點就夠，唔使 subtree 全頁監聽；callback 係 microtask，
   正常喺畫面畫出舊版面之前已經換好。 */
try{
 if(window.MutationObserver&&document.body)
  new MutationObserver(ensure).observe(document.body,{childList:true});
}catch(e){}
try{
 var corner=el('avcorner');
 if(corner&&window.MutationObserver)
  new MutationObserver(refreshAvatars).observe(corner,{childList:true,subtree:true});
}catch(e){}
ensure();
window.ENTRY368={render:ensure,_test:{img:img,load:function(){return IMGLOAD},U:U,LV:LV,
 wornOf:wornOf,refreshAvatars:refreshAvatars,fillImgs:fillImgs}};
})();
