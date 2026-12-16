/* art377 內頁圖畫第二批：無上下文 ANYPIC 中央攔截。
   字卡測驗／圖字配對的專屬主圖（私有碼點）原封不動；只換舊平面 CE／表情符號
   主圖：計數物（單件可數）、英文單詞字母押韻音節、造字秘密、五感、小六情境、
   十一隻無專屬主圖的動物字。形狀與顏色是功能圖，用準確向量形狀。
   圖源：art377-img.json（48 張新單主體繪本圖）＋現有 fix372-en-img.json；
   按需載入，失敗保留原圖／表情符號，不阻互動。不改返回、欄數、題目邏輯。 */
(function(){
'use strict';
if(window.ART377)return;
var NEW={'🍎':'apple','🐟':'fish','⭐':'star','🎈':'balloon','🐥':'chick','🌸':'flower',
'🚗':'car','🐦':'bird','🐑':'sheep','🐴':'horse','🐔':'chicken','🦆':'duck','🪁':'kite',
'🍯':'jam','⌚':'watch','🦓':'zebra','🐯':'tiger','🥚':'egg','🍊':'orange','🌙':'moon',
'🏠':'house','🍁':'maple','🐝':'bee','🪵':'log','🥄':'spoon','🪑':'chair','🐭':'mouse',
'🍽️':'dish','🍽':'dish','🛶':'canoe','👟':'shoes','🛏️':'bed','🛏':'bed','🌾':'wheat',
'🗡️':'dagger','🗡':'dagger','🧺':'tray','📚':'books','✏️':'pencil','✏':'pencil',
'🍬':'candy','🍪':'cookie','🏒':'puck','🧒':'children','👀':'eyes','👂':'ears',
'👃':'nose','👄':'mouth','✋':'hand','❄️':'snowflake','❄':'snowflake','🌷':'tulip',
'☃️':'snowman','☃':'snowman'};
var EN={'⚽':'ball','🐱':'cat','🐶':'dog','🐐':'goat','🎩':'hat','🍦':'icecream',
'🦁':'lion','🐷':'pig','👸':'queen','🐰':'rabbitH','☀️':'sun','☀':'sun','☂️':'umbrella',
'☂':'umbrella','🚐':'van','🦊':'fox','🚌':'bus','☕':'cup','📖':'book','🌳':'tree',
'🍌':'banana','🐮':'cow','💧':'water','🦫':'beaver','🐘':'elephant','🌈':'rainbow',
'🏫':'school','🍂':'fall','🏖️':'summer','🏖':'summer','🐻':'bear','😀':'happy',
'😢':'sad','😠':'angry','😴':'tired'};
/* 功能圖：形狀與顏色必須準確，不用繪本圖冒充 */
function shape(em){
 var c={'🔴':'#e23b3b','🔵':'#2f6fd0','🟢':'#2e9e57','🟡':'#f7c948','🟣':'#7a4fc0',
        '⚫':'#2b2b2b','⚪':'#ffffff','🟤':'#8a5a33'}[em];
 var inner=null;
 if(c)inner='<circle cx="50" cy="50" r="40" fill="'+c+'" stroke="rgba(90,60,30,.45)" stroke-width="3"/>';
 else if(em==='🟦')inner='<rect x="12" y="12" width="76" height="76" rx="6" fill="#2f6fd0" stroke="rgba(90,60,30,.45)" stroke-width="3"/>';
 else if(em==='🔺')inner='<path d="M50 10 L92 88 L8 88 Z" fill="#e23b3b" stroke="rgba(90,60,30,.45)" stroke-width="3" stroke-linejoin="round"/>';
 else if(em==='🔶')inner='<path d="M50 6 L90 50 L50 94 L10 50 Z" fill="#f08a1d" stroke="rgba(90,60,30,.45)" stroke-width="3" stroke-linejoin="round"/>';
 else if(em==='❤️'||em==='❤')inner='<path d="M50 88 C20 64 8 48 8 31 C8 16 19 8 31 8 C40 8 47 13 50 19 C53 13 60 8 69 8 C81 8 92 16 92 31 C92 48 80 64 50 88 Z" fill="#e23b3b" stroke="rgba(90,60,30,.45)" stroke-width="3"/>';
 return inner?'<svg class="art377img art377shape" viewBox="0 0 100 100" aria-hidden="true">'+inner+'</svg>':null;
}
var packs={},loading={};
function load(name,file){
 if(packs[name])return Promise.resolve(packs[name]);
 if(!loading[name])loading[name]=fetch(file).then(function(r){if(!r.ok)throw 0;return r.json()})
  .then(function(j){packs[name]=j||{};swap();return packs[name]})
  .catch(function(){packs[name]={};return packs[name]});
 return loading[name];
}
function need(){load('new','art377-img.json');load('en','fix372-en-img.json')}
function src(key){
 var p=key.indexOf('en:')===0?packs.en:packs.new,k=key.replace(/^(en|new):/,'');
 var v=p&&p[k];if(!v)return null;
 return v.indexOf('data:')===0?v:'data:image/webp;base64,'+v;
}
function swap(){
 document.querySelectorAll('.art377pic[data-art377]').forEach(function(s){
  var u=src(s.getAttribute('data-art377'));if(!u)return;
  s.removeAttribute('data-art377');
  s.innerHTML='<img class="art377img '+(s.getAttribute('data-cls')||'')+'" src="'+u+'" alt="">';
 });
}
function pic(em,cls){
 var sh=shape(em);if(sh)return sh;
 var key=NEW[em]?'new:'+NEW[em]:EN[em]?'en:'+EN[em]:null;
 if(!key)return null;
 var u=(packs.new||packs.en)?src(key):null;
 if(u)return '<img class="art377img '+(cls||'')+'" src="'+u+'" alt="">';
 need();
 return '<span class="art377pic" data-art377="'+key+'" data-cls="'+(cls||'')+'">'+em+'</span>';
}
var st=document.createElement('style');st.id='art377css';
st.textContent=
'.art377img{width:2em;height:2em;object-fit:contain;vertical-align:middle;border-radius:16px;background:#fff}'
+'.art377shape{background:transparent;width:1.25em;height:1.25em}'
+'#sj .big button[id^="eb"] .art377img{width:66px;height:66px}'
+'#sj .big .art377pic{font-size:1em}'
+'#qp img{width:min(72vw,300px)!important;height:240px!important;object-fit:contain;border-radius:18px}'
+'#nw .opt img[alt="眼睛"],#nw .opt img[alt="耳朵"],#nw .opt img[alt="鼻子"],#nw .opt img[alt="口"],#nw .opt img[alt="手"]{width:92px!important;height:92px!important;object-fit:contain;display:block;margin:2px auto;border-radius:14px}'
+'#gmb .mb .art377img{width:78px;height:68px}'
+'#nw .opt .art377img{width:88px;height:88px;display:block;margin:2px auto}'
+'#sj button.zt .art377img,#sj button.zo .art377img{width:76px;height:76px}'
+'#t0b .art377img{width:100%;height:100%}'
+'.c372-ce .art377img,.g372-hero-ce .art377img{width:100%;height:auto;max-height:300px;object-fit:contain}'
+'@media(max-width:430px){#sj .big button[id^="eb"] .art377img{width:62px;height:62px}}';
document.head.appendChild(st);

/* 中央攔截一：無上下文 ANYPIC（有上下文的加拿大／常識新圖不碰） */
var origAny=window.ANYPIC;
if(typeof origAny==='function'&&!origAny._art377){
 var wAny=function(em,ctx,cls){
  if(!ctx&&typeof em==='string'){var h=pic(em,cls);if(h)return h}
  return origAny.apply(this,arguments);
 };
 wAny._art377=1;wAny._art377orig=origAny;window.ANYPIC=wAny;
}
/* 中央攔截二：cePic 只換十一隻無專屬主圖動物字（魚鳥牛羊馬狗貓雞鴨豬兔），
   專屬主圖私有碼點與其餘 CE 一律交回原函式 */
var ANIMALS={'🐟':1,'🐦':1,'🐮':1,'🐑':1,'🐴':1,'🐶':1,'🐱':1,'🐔':1,'🦆':1,'🐷':1,'🐰':1};
var origCe=window.cePic;
if(typeof origCe==='function'&&!origCe._art377){
 var wCe=function(em,cls){
  if(ANIMALS[em]){var h=pic(em,cls);if(h)return h}
  return origCe.apply(this,arguments);
 };
 wCe._art377=1;wCe._art377orig=origCe;window.cePic=wCe;window.CEPIC=wCe;
}
/* 原生表情符號題圖／選項（形狀題、找規律、聽音選圖、看圖選詞、押韻選項）：
   只掃英文數學題區與選項掣，不碰列表卡（fix372 已接繪本圖）與慶祝符號 */
var KEYS=Object.keys(NEW).concat(Object.keys(EN),
 ['🔴','🔵','🟢','🟡','🟣','⚫','⚪','🟤','🟦','🔺','🔶','❤️'])
 .sort(function(a,b){return b.length-a.length});
function scrub(){
 /* 五感選項：舊攔截會換入細圖，改回同批清楚指部位圖 */
 var SENSE={'眼睛':'eyes','耳朵':'ears','鼻子':'nose','口':'mouth','手':'hand'};
 document.querySelectorAll('#nw .opt img').forEach(function(im){
  var k=SENSE[im.getAttribute('alt')];if(!k||im.dataset.art377)return;
  var u=packs.new&&src('new:'+k);if(u){im.src=u;im.dataset.art377=k}else need();
 });
 var root=document.getElementById('sj');if(!root||root.classList.contains('hide'))return;
 var zones=[].slice.call(root.querySelectorAll('.big,button.zt,button.zo'));
 zones.forEach(function(z){
  var nodes=[],w=document.createTreeWalker(z,NodeFilter.SHOW_TEXT);
  while(w.nextNode()){if(!w.currentNode.parentElement.closest('.art377pic,svg'))nodes.push(w.currentNode)}
  nodes.forEach(function(n){
   var t=n.nodeValue,hit=KEYS.some(function(k){return t.indexOf(k)>=0});
   if(!hit)return;
   var html=t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
   KEYS.forEach(function(k){
    if(html.indexOf(k)>=0)html=html.split(k).join(pic(k)||k);
   });
   var s=document.createElement('span');s.innerHTML=html;
   if(n.parentNode)n.parentNode.replaceChild(s,n);
  });
 });
 swap();
}
var timer=null;
new MutationObserver(function(){if(timer)return;timer=setTimeout(function(){timer=null;scrub()},60)})
 .observe(document.body,{childList:true,subtree:true});
window.ART377={pic:pic,scrub:scrub,_test:{NEW:NEW,EN:EN,ANIMALS:ANIMALS,packs:function(){return packs}}};
})();
