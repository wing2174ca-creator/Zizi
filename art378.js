/* art378 內頁圖畫第三批收尾：在 art377 後載入。
   圖表水果逐件繪本圖、EN2 生字與句型例句、親子任務主圖、小肌肉逐步舞台。
   顏色用準確色塊、數字用清楚字形、描線等功能圖保留。圖包按需載入，
   失敗保留原畫面；不改題目、答案、數量、返回、星星或進度。 */
(function(){
'use strict';
if(window.ART378)return;
var FILES={'378':'art378-img.json','377':'art377-img.json','en':'fix372-en-img.json','act':'fix372-act-img.json'};
var packs={},loading={};
function load(n){if(packs[n])return Promise.resolve();if(!loading[n])loading[n]=fetch(FILES[n])
 .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){packs[n]=j||{};scan()})
 .catch(function(){packs[n]={}});return loading[n]}
function src(ref){if(!ref)return null;var i=ref.indexOf(':'),p=ref.slice(0,i),k=ref.slice(i+1);
 if(!packs[p]){load(p);return null}var v=packs[p][k];if(!v)return null;
 return v.indexOf('data:')===0?v:'data:image/webp;base64,'+v}
function img(ref,cls,alt){var u=src(ref);return u?'<img class="art378img '+(cls||'')+'" data-art378ref="'+ref+'" src="'+u+'" alt="'+(alt||'')+'">':null}
var st=document.createElement('style');st.id='art378css';
st.textContent='.art378img{object-fit:cover;border-radius:16px;background:#fff}'
+'.art378-fruit{width:38px!important;height:38px!important;margin:2px;vertical-align:middle}'
+'#sj button.cell .art378img{width:100%;height:92px;display:block}'
+'.art378-hero{width:min(76vw,320px);height:260px;display:block;margin:0 auto}'
+'.art378-ex{width:132px;height:104px;display:block;margin:2px auto 6px}'
+'.art378-mission{width:100%;height:170px;display:block;margin:8px 0 4px}'
+'#fm .stage .art378-stage{width:min(56vw,220px);height:175px}'
+'#fm .stage .art378-particle{width:34px!important;height:34px!important;border-radius:10px}'
+'.art378-swatch{display:block;width:100%;height:92px;border-radius:16px;border:3px solid rgba(90,60,30,.35)}'
+'.art378-num{display:flex;align-items:center;justify-content:center;width:100%;height:92px;border-radius:16px;background:#fff3df;border:3px solid #f0c98f;font:800 46px sans-serif;color:#d96c1e}'
+'.art378-big .art378-swatch,.art378-big .art378-num{width:min(76vw,320px);height:220px;margin:0 auto;font-size:110px}'
+'@media(min-width:700px){#sj button.cell .art378img{height:130px}.art378-mission{height:210px}}';
document.head.appendChild(st);

/* ---------- EN2 ---------- */
var REUSE={pencil:'377:pencil',ruler:'act:ruler',backpack:'en:backpack',cookie:'377:cookie',
 candy:'377:candy',bird:'377:bird',horse:'377:horse',sheep:'377:sheep',eye:'377:eyes',
 ear:'377:ears',mouth:'377:mouth',colour:'en:rainbow',train:'act:trainP'};
var COL={pink:'#f49ac1',grey:'#9a9a9a',gold:'linear-gradient(135deg,#ffe08a,#d9a521)',
 silver:'linear-gradient(135deg,#f2f2f2,#aeb6bd)',peach:'#ffc4a3',violet:'#8b5cf6'};
var NUM={zero:'0',thirty:'30',forty:'40',fifty:'50',sixty:'60',seventy:'70',eighty:'80',ninety:'90',hundred:'100'};
function wordHTML(w,big){
 if(COL[w])return '<span class="art378-swatch" data-art378word="'+w+'" style="background:'+COL[w]+'"></span>';
 if(NUM[w])return '<span class="art378-num" data-art378word="'+w+'">'+NUM[w]+'</span>';
 return img(REUSE[w]||('378:'+w),big?'art378-hero':'',w);
}
function en2(){
 var sj=document.getElementById('sj');if(!sj||sj.classList.contains('hide')||typeof EN2_LW==='undefined')return;
 sj.querySelectorAll('button[onclick^="EN2_W("]').forEach(function(b){
  var m=(b.getAttribute('onclick')||'').match(/^EN2_W\((\d+)\)$/);if(!m||b.dataset.art378)return;
  var w=EN2_LW[+m[1]]&&EN2_LW[+m[1]][0],h=w&&wordHTML(w,false),s=b.querySelector('span');
  if(h&&s){s.innerHTML=h;b.dataset.art378=w}
 });
 /* 生字詳情大圖 */
 if(window.EN2_S&&EN2_S.w!=null&&sj.querySelector('button[onclick^="EN2_T("]')){
  var big=sj.querySelector('.big'),host=big&&big.firstElementChild;
  var w2=EN2_LW[EN2_S.w]&&EN2_LW[EN2_S.w][0];
  if(host&&w2&&host.dataset.art378!==w2){var h2=wordHTML(w2,true);
   if(h2){host.innerHTML=h2;host.classList.add('art378-big');host.dataset.art378=w2}}
 }
 /* 句型例句逐句配圖 */
 var EX={'I am a student.':'378:student','I am a boy.':'378:boy','I am six.':null,
  'I am cold.':'378:cold','This is my mom.':'378:mom','This is my backpack.':'en:backpack',
  'This is a penguin.':'378:penguin','This is my teacher.':'378:teacher',
  'I like pizza.':'378:pizza','I like cake.':'378:cake','I like milk.':'378:milk',
  'I like to swim.':'378:swim','I can run.':'378:run','I can jump.':'378:jump',
  'I can sing.':'378:sing','I can read.':'378:read','I have a pencil.':'377:pencil',
  'I have a bike.':'378:bike','I have a turtle.':'378:turtle','I have a red pen.':'378:pen',
  'I want a cookie.':'377:cookie','I want a boat.':'378:boat','I want soup.':'378:soup',
  'I want to play.':'378:play'};
 sj.querySelectorAll('.big').forEach(function(d){
  if(d.querySelector('.art378-ex,.art378-num'))return;
  var t=(d.textContent||'').trim();
  Object.keys(EX).forEach(function(s){
   if(t.indexOf(s)!==0)return;
   var h=s==='I am six.'?'<span class="art378-num" style="width:132px;height:104px;margin:2px auto 6px">6</span>':img(EX[s],'art378-ex','');
   if(h)d.insertAdjacentHTML('afterbegin',h);
  });
 });
}
/* ---------- 圖表水果：逐件換圖，數量不變 ---------- */
var FRUIT={'🍎':'377:apple','🍌':'en:banana','🍇':'378:grape'};
function graph(){
 var SLOT={S333:'377:apple',S334:'en:banana',S335:'378:grape'};
 document.querySelectorAll('.zz371-img[data-zz371-slot]').forEach(function(s){
  var r=SLOT[s.getAttribute('data-zz371-slot')];if(!r)return;var u=src(r);if(!u)return;
  s.querySelectorAll('img').forEach(function(im){if(!im.dataset.art378){
   im.src=u;im.classList.add('art378img','art378-fruit');im.dataset.art378=r}});
 });
 document.querySelectorAll('#nw img[data-zz371-emoji],#sj img[data-zz371-emoji]').forEach(function(im){
  var e=im.getAttribute('data-zz371-emoji');if(!FRUIT[e]||im.dataset.art378)return;
  /* 只處理圖表題（同容器有水果題幹），不碰其他頁小圖 */
  var box=im.closest('#nw,#sj');if(!box||!/水果|fruit/i.test(box.textContent))return;
  var u=src(FRUIT[e]);if(u){im.src=u;im.classList.add('art378img','art378-fruit');im.dataset.art378=e}
 });
 /* 未被舊層攔截的原生表情符號 */
 ['nw','sj'].forEach(function(id){var box=document.getElementById(id);
  if(!box||box.classList.contains('hide')||!/哪一種水果|一共有幾個水果|蘋果有幾個|香蕉有幾個|最多的比/.test(box.textContent))return;
  var nodes=[],w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);
  while(w.nextNode())if(/[🍎🍌🍇]/.test(w.currentNode.nodeValue))nodes.push(w.currentNode);
  nodes.forEach(function(n){var h=n.nodeValue,ok=true;
   Object.keys(FRUIT).forEach(function(e){var i=img(FRUIT[e],'art378-fruit','');if(!i)ok=false;else h=h.split(e).join(i)});
   if(ok){var s=document.createElement('span');s.innerHTML=h;n.parentNode.replaceChild(s,n)}});
 });
}
/* ---------- 小肌肉逐步舞台 ---------- */
var FM=[
 ['378:clay','378:clay','378:clay','378:teddy'],
 ['378:sponge','378:sponge','378:sponge','378:sponge'],
 ['378:clothespin','378:clothespin','378:clothespin','378:clothespin'],
 ['378:tornpaper','378:tornpaper','378:tornpaper','378:draw'],
 ['378:tongs','378:tongs','378:tongs','378:tongs','378:tongs'],
 ['378:beads','378:beads','378:beads','378:beads','378:beads'],
 ['378:scissors','378:scissors','378:scissors','378:tornpaper','378:draw'],
 ['378:drink','378:sponge','act:beans','act:beans'],
 ['378:sticker','378:sticker','378:sticker','378:draw'],
 ['378:button','378:button','378:button','378:button'],
 ['378:bottle','378:bottle','378:teddy','378:bottle'],
 ['378:paper','378:paper','378:paperplane','378:paperplane'],
 ['378:write','378:write','378:write','378:draw'],
 ['377:hand','378:finger','378:finger','378:spider']];
function fm(){
 var box=document.getElementById('fm');if(!box||box.classList.contains('hide'))return;
 var back=box.querySelector('button[onclick^="fmT("]'),stage=box.querySelector('.stage');
 if(!back||!stage)return;
 var m=(back.getAttribute('onclick')||'').match(/^fmT\((\d+)\)$/);if(!m)return;
 var sub=box.querySelector('.bar .sub'),sm=sub&&sub.textContent.match(/(\d+)\s*\//);
 var i=+m[1],j=sm?+sm[1]-1:0,ref=FM[i]&&FM[i][Math.min(j,FM[i].length-1)];
 stage.querySelectorAll('.in').forEach(function(n){
  var fs=parseInt(n.style.fontSize||'0',10);
  if(fs>=60&&n.dataset.art378!==i+'/'+j){var h=img(ref,'art378-stage','');
   if(h){n.innerHTML=h;n.dataset.art378=i+'/'+j}}
 });
 stage.querySelectorAll('img[data-zz371-emoji]').forEach(function(im){
  if(im.dataset.art378||im.closest('.art378-stage'))return;
  var e=im.getAttribute('data-zz371-emoji');
  var r=e==='💧'?'en:water':e==='🫧'?'act:bubbles':e==='✨'?'377:star':null;
  if(r){var u=src(r);if(u){im.src=u;im.classList.add('art378-particle');im.dataset.art378=e}}
 });
}
/* ---------- 親子任務主圖（88 項逐項對應，重用合格圖） ---------- */
var MS={snow:'377:snowflake',snow2:'act:scarf',leaf:'377:maple',rain:'378:rain',sun:'en:sun',
 moon:'377:moon',water:'378:drink',wind:'378:wind',flower:'377:flower',tree:'en:tree',
 bird:'377:bird',pet:'en:cat',fish:'377:fish',animal:'en:fox',bug:'378:butterfly',
 colour:'en:rainbow',colour2:'378:socks',shape:'378:blocks',digits:'act:beans',more:'377:spoon',
 body:'377:hand',family:'378:family',family2:'378:draw',book:'378:read',book2:'378:magnifier',
 write:'378:write',school:'en:backpack',kitchen:'378:kitchen',kitchen2:'378:basket',fruit:'377:apple',
 clothes:'377:shoes',home:'377:house',vehicle:'377:car',ball:'378:play',music:'378:sing',
 move:'378:jump',move2:'378:run',feeling:'en:happy',time:'378:clock',shop:'378:basket',
 size:'act:ruler',direction:'378:magnifier',mountain:'378:mountain',warm:'act:mittens',
 clean:'378:sponge',sleep:'378:sleep',ask:'378:friend',canada:'377:maple',season:'act:parka',
 park:'378:playground','c-animal':'en:fox','c-nature':'378:leaf','c-body':'377:hand',
 'c-action':'378:run','c-food':'378:carrot','c-home':'378:basket','c-learn':'378:read',
 'c-feeling':'en:happy','c-number':'act:beans','c-look':'377:eyes','c-people':'378:family',
 'c-make':'378:scissors','c-shop':'378:basket','c-word':'378:sing','c-sound':'377:ears',
 'c-place':'378:magnifier','u-tidy':'378:teddy','u-window':'378:window','u-water':'378:drink',
 'u-plant':'378:garden','u-dance':'378:dance','u-story':'378:socks','u-sort':'377:spoon',
 'u-balance':'378:jump','u-draw':'378:draw','u-hunt':'378:magnifier','u-blanket':'378:tent',
 'u-help':'378:broom','u-steps':'378:run','u-colours':'en:rainbow','u-breathe':'act:bubbles',
 'u-tower':'378:blocks','u-sound':'378:drum','u-photo':'378:family','u-snack':'en:banana',
 'u-mirror':'378:mirror','u-outside':'378:playground','u-thanks':'377:star'};
function mission(){
 var card=document.querySelector('#ms308tile .ms308-card');
 if(!card||card.querySelector('.art378-mission'))return;
 var id=null;try{var x=window.MS308&&MS308._test&&MS308._test.todays();id=x&&x.m&&x.m.id}catch(e){}
 var h=img(MS[id]||'378:family','art378-mission','');if(!h)return;
 var head=card.querySelector('.ms308-head');
 if(head)head.insertAdjacentHTML('afterend',h);else card.insertAdjacentHTML('afterbegin',h);
 var icon=card.querySelector('.ms308-icon');if(icon)icon.style.display='none';
}
function scan(){try{en2()}catch(e){}try{graph()}catch(e){}try{fm()}catch(e){}try{mission()}catch(e){}}
var timer=null;
new MutationObserver(function(){if(timer)return;timer=setTimeout(function(){timer=null;scan()},70)})
 .observe(document.body,{childList:true,subtree:true});
scan();
window.ART378={scan:scan,_test:{MS:MS,FM:FM,REUSE:REUSE,COL:COL,NUM:NUM,FRUIT:FRUIT,wordHTML:wordHTML,packs:function(){return packs}}};
})();
