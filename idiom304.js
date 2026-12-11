/* 《字字有故事》v3.04 成語動畫故事「對牛彈琴」／v3.05 連續播放— 外部模組
   5 幕原創圖（idiom-anim304.json 懶載入）＋鏡頭推近/橫移＋音符草葉動作＋
   撳播放一次成段自動行：旁白經中央朗讀 say()（粵語 zh-HK／國語書面語 zh-TW；
   EB=2 英文），每幕等 TTS onend 先短停頓轉下一幕；onend 唔嚟就用按字數計、
   留足餘量嘅看門狗推進，唔卡死亦唔搶住未講完嘅旁白跳幕。播完先出理解題
   （中央星星 +1，每日每題一次，封頂照玩唔燒旗標）。暫停／由頭播；離開停聲停計時。
   字幕＝CY_DATA 對牛彈琴 story/storyW 原文分段；意思＝explain/explainW。
   旁白全程冇「數」字，避 TTS 誤讀。sw.js 一齊快取，離線照有。 */
(function(){
'use strict';
var SC=[
 {img:'dn1',cam:'i304cam1',fx:'leaf',ic:['🍃','🌿','🍃','🌼'],
  y:'有位音樂家見到一隻牛，',w:'有位音樂家看到一頭牛，',e:'A musician saw an ox in the field.'},
 {img:'dn2',cam:'i304cam2',fx:'up',ic:['🎵','🎶','🎵','🎶','🎵'],
  y:'好用心咁彈琴畀佢聽。',w:'很用心地彈琴給它聽。',e:'He played his finest music for the ox.'},
 {img:'dn3',cam:'i304cam3',fx:'leaf',ic:['🌿','🍃','🌿','🍃'],
  y:'隻牛呢？淨係顧住食草，',w:'那頭牛怎麼樣？只顧著吃草，',e:'But the ox just kept eating grass.'},
 {img:'dn4',cam:'i304cam4',fx:'up',ic:['🎶','🎵','🎶','🎵'],
  y:'頭都冇抬過。',w:'頭都沒有抬過。',e:'It never even looked up.'},
 {img:'dn5',cam:'i304cam5',fx:'pop',ic:['💚','✨','💚','✨'],
  y:'對住唔明你講咩嘅人講道理，就好似「對牛彈琴」咁白費心機。',
  w:'對著不明白你說什麼的人講道理，就好像『對牛彈琴』一樣白費心機。',
  e:'Explaining something to someone who cannot understand it is like playing music to an ox.',
  my:'形容同唔明事理嘅人講道理，講咗都冇用；要揀啱聽嘅人講，唔好對牛彈琴。',
  mw:'形容跟不明白事理的人講道理，講了都沒有用；要選對聽的人來說，不要對牛彈琴。',
  me:'Playing music to an ox — explaining something to someone who cannot understand it.'}
];
var QUIZ=[
 {y:'佢淨係顧住食草，唔明啲音樂',w:'它只顧著吃草，不明白那些音樂',e:'It just kept eating grass and did not understand the music',ok:1},
 {y:'佢瞓著咗',w:'它睡著了',e:'It fell asleep'},
 {y:'佢走咗去第二度',w:'它走到別的地方去了',e:'It walked away somewhere else'}
];
var S={run:0,i:0,quiz:false,idx:-1,on:false,answered:false,playing:false,started:false,seq:0,t1:0,t2:0,obs:null};
var IMG=null,LOAD=0;
function el(id){return document.getElementById(id)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function T(zh,en){var e=eb();if(e===2)return en;
 if(e===1)return zh+' <span style="font-size:13px;font-weight:400;color:var(--acc2)">· '+en+'</span>';
 return zh}
function pick(o,k){ /* k:'' 主文 / 'm' 意思 */
 if(eb()===2)return o[k+'e']||o.e;
 return cmn()?(o[k+'w']||o[k+'y']):o[k+'y'];}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function imgUrl(id){var u=IMG&&IMG[id];
 return (typeof u==='string'&&/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(u))?u:null}
function loadImg(){
 if(LOAD)return; LOAD=1;
 try{
  fetch('idiom-anim304.json')
   .then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
   .then(function(j){LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j)){IMG=j;
     if(S.on){var p=el('i304Pic');if(p){var u=imgUrl(SC[S.quiz?4:S.i].img);if(u)p.src=u;p.style.display=u?'block':'none';
       var m=el('i304Miss');if(m)m.style.display=u?'none':'flex'}}}})
   .catch(function(){LOAD=2;IMG=null});
 }catch(e){LOAD=2}
}
function stopSay(){
 try{if(window.SPK272)SPK272.last=null}catch(e){}
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
}
function sceneText(sc){
 var t=pick(sc,'');
 if(sc.my)t+=(eb()===2?' ':(cmn()?'意思：':'意思係：'))+pick(sc,'m');
 return t;
}
/* normal＝鏡頭動作長度（跟旁白縮短）；watch＝onend 唔嚟先用嘅看門狗，
   特登計得寬鬆（連引擎冷啟動／SPK272 重試都包得住），唔會旁白未講完就跳。 */
function timing(t){
 if(eb()===2){
  var w=t.trim().split(/\s+/).filter(Boolean).length;
  return {normal:700+w*480,watch:3000+w*850};
 }
 var c=(t.match(/[\u3400-\u9fff]/g)||[]).length;
 var q=(t.match(/[，。？！；：、]/g)||[]).length;
 return {normal:700+c*300+q*250,watch:3000+c*500+q*400};
}
function clearTimers(){if(S.t1)clearTimeout(S.t1);if(S.t2)clearTimeout(S.t2);S.t1=S.t2=0}
function stopPlayback(){S.seq++;S.playing=false;clearTimers();stopSay()}
function valid(seq){return S.on&&S.playing&&!S.quiz&&seq===S.seq&&!!el('i304Stage')}
function playScene(){
 S.playing=true;S.started=true;clearTimers();
 var seq=++S.seq,sc=SC[S.i],t=sceneText(sc),tm=timing(t),done=false;
 render();
 function finish(){
  if(done||!valid(seq))return; done=true; clearTimers();
  S.t2=setTimeout(function(){
   if(!valid(seq))return;
   if(S.i<SC.length-1){S.i++;playScene()}else renderQuiz();
  },400); /* 幕與幕之間短停頓 */
 }
 var before=null; try{before=window.SPK272?SPK272.last:null}catch(e){}
 try{
  if(eb()===2){if(typeof spk==='function')spk(t,'en')}
  else if(typeof say==='function')say(t); /* say() 跟 VM：粵 zh-HK／國 zh-TW，經 SPK272 */
 }catch(e){}
 var u=null; try{u=window.SPK272?SPK272.last:null}catch(e){}
 if(u&&u!==before){
  /* 包住中央朗讀嗰句嘅 onend（SPK272 之後先包／重試複製 onend，兩種次序都接得住） */
  var oe=u.onend;
  u.onend=function(ev){try{if(oe)oe.call(this,ev)}catch(e){}finish()};
  S.t1=setTimeout(finish,tm.watch);
 }else{
  /* 部機冇 TTS／朗讀開唔到：按正常閱讀時間行落去，唔好乾等看門狗 */
  S.t1=setTimeout(finish,tm.normal);
 }
}
function pausePlay(){
 stopPlayback();
 var st=el('i304Stage');if(st)st.classList.add('i304-paused');
 var c=el('i304Controls');if(c)c.innerHTML=controlsHTML();
}
/* 離開頁面（畫面俾人換走／收埋）即刻停聲停計時，唔靠返回掣一個入口 */
function watchZone(){
 var z=el('v2zone');if(!z||S.obs||typeof MutationObserver==='undefined')return;
 S.obs=new MutationObserver(function(){
  if(S.on&&(!el('i304Stage')||z.classList.contains('hide'))){
   stopPlayback();S.on=false;document.body.classList.remove('idiom304-on');
  }
 });
 S.obs.observe(z,{childList:true,attributes:true,attributeFilter:['class']});
}
function earn(tk){
 try{
  var today=new Date().toDateString(),st={};
  var pid='';try{pid=':'+V2.getProfiles().current}catch(e){}
  try{st=JSON.parse(localStorage.getItem('idiom304d'+pid)||'{}')}catch(e){st={}}
  if(st.d!==today)st={d:today};
  if(st.dnq)return false;
  var ok=window.AV259Earn?window.AV259Earn(tk):false;
  if(ok===true){st.dnq=1;
   try{localStorage.setItem('idiom304d'+pid,JSON.stringify(st))}catch(e){}
   return true}
  return false;
 }catch(e){return false}
}
function fxHTML(sc){
 var pos=sc.fx==='leaf'?[[8,6],[30,2],[62,8],[86,4],[48,0]]
                      :[[14,62],[30,74],[48,58],[66,72],[82,60]];
 return sc.ic.map(function(ic,k){
  return '<span class="i304fx-'+sc.fx+'" style="left:'+pos[k%5][0]+'%;top:'+pos[k%5][1]
   +'%;font-size:'+(24+(k%3)*6)+'px;animation-delay:'+(k*0.7)+'s">'+ic+'</span>'}).join('');
}
function stageHTML(sc,animate){
 var u=imgUrl(sc.img);
 var dur=Math.max(2.8,Math.min(8,timing(sceneText(sc)).normal/1000));
 return '<div class="i304-stage'+(S.quiz?' i304-quizstage':'')+(animate&&!S.playing?' i304-paused':'')
  +'" id="i304Stage" style="--i304dur:'+dur.toFixed(1)+'s">'
  +'<img id="i304Pic" alt=""'+(u?' src="'+u+'"':' style="display:none"')
  +(animate?' class="'+sc.cam+'"':'')+'>'
  +'<div id="i304Miss" style="display:'+(u?'none':'flex')+'"><div style="font-size:52px">🎵🐮🌿</div></div>'
  +'<div class="i304-fx">'+(animate?fxHTML(sc):'')+'</div></div>';
}
function dotsHTML(){
 var h='<div class="i304-dots">';
 SC.forEach(function(_,k){h+='<span class="i304-dot'+(!S.quiz&&k===S.i?' on':'')+'"></span>'});
 h+='<span class="i304-step">'+(S.quiz?T('理解題','Question')
   :T('第 '+(S.i+1)+' 幕／共 '+SC.length+' 幕','Scene '+(S.i+1)+' of '+SC.length))+'</span></div>';
 return h;
}
function chrome(body){
 var z=el('v2zone');if(!z)return;
 try{show('v2zone')}catch(e){}
 z.innerHTML='<div class="bar"><button class="btn l" onclick="IDIOM304_exit()">← '
  +T('返回成語','Back to idiom')+'</button><span class="sub">🎬 '
  +T('對牛彈琴 · 動畫故事','Playing music to an ox · Animated story')+'</span></div>'
  +'<div class="i304-wrap">'+body+'</div>';
 try{window.scrollTo(0,0)}catch(e){}
}
function controlsHTML(){
 return '<div class="i304-row">'
  +'<button class="i304-btn i304-go" style="flex:1.6" onclick="IDIOM304_toggle()">'
  +(S.playing?'⏸ '+T('暫停','Pause')
    :'▶ '+(S.started?T('繼續播放','Keep playing'):T('播放成段故事','Play the story')))+'</button>'
  +'<button class="i304-btn" style="flex:1" onclick="IDIOM304_replay()">↻ '+T('由頭播','Start over')+'</button></div>';
}
function render(){
 var sc=SC[S.i]; S.quiz=false;
 var h=dotsHTML()+stageHTML(sc,true)
  +'<div class="i304-cap"><p class="i304-sub">'+esc(pick(sc,''))+'</p>'
  +(sc.my?'<p class="i304-mean"><b>💡 '+T('意思：','Meaning: ')+'</b>'+esc(pick(sc,'m'))+'</p>':'')
  +'</div><div id="i304Controls">'+controlsHTML()+'</div>';
 chrome(h);
}
function renderQuiz(){
 stopPlayback();S.quiz=true;S.answered=false;
 var h=dotsHTML()+stageHTML(SC[4],false)
  +'<p class="i304-q">🤔 '+esc(eb()===2?'Why did the ox ignore the musician?'
      :(cmn()?'那頭牛為什麼沒有理音樂家？':'隻牛點解冇理音樂家？'))+'</p>'
  +'<div id="i304Opts" style="display:flex;flex-direction:column;gap:8px">'
  +QUIZ.map(function(o,k){
     return '<button class="i304-btn i304-opt" onclick="IDIOM304_ans('+k+',this)">'
      +esc(eb()===2?o.e:(cmn()?o.w:o.y))+'</button>'}).join('')
  +'</div><p id="i304Feed" class="i304-feed"></p>'
  +'<button class="i304-btn i304-go" style="width:100%" onclick="IDIOM304_again()">↻ '+T('再睇一次','Watch again')+'</button>';
 chrome(h);
}
window.IDIOM304_open=function(i){
 try{if(window.AV259Full&&window.AV259Full()&&window.AV259CapNotice)window.AV259CapNotice(false)}catch(e){}
 S.idx=(typeof i==='number')?i:((window.CY&&CY.found)?CY.found('對牛彈琴'):-1);
 stopPlayback();S.run++;S.i=0;S.on=true;S.started=false;S.quiz=false;
 try{if(window.CY)CY._page=null}catch(e){} /* 轉 EB 唔好俾 CY 搶返個畫面 */
 document.body.classList.add('idiom304-on');
 loadImg(); watchZone(); render();
};
window.IDIOM304_exit=function(){
 S.run++;stopPlayback();S.on=false;
 document.body.classList.remove('idiom304-on');
 try{if(S.idx>=0&&window.CY)CY.detail(S.idx);else if(window.CY)CY.open()}catch(e){}
};
window.IDIOM304_toggle=function(){
 if(!S.on||S.quiz)return;
 if(S.playing)pausePlay();
 else playScene(); /* 繼續＝呢一幕由頭讀過，唔靠唔可靠嘅 TTS pause/resume */
};
window.IDIOM304_replay=function(){if(!S.on)return;stopPlayback();S.i=0;S.quiz=false;playScene()};
window.IDIOM304_again=function(){window.IDIOM304_replay()};
window.IDIOM304_ans=function(k,b){
 if(S.answered)return;
 var f=el('i304Feed');
 if(QUIZ[k].ok){
  S.answered=true;b.classList.add('i304-right');
  var bs=document.querySelectorAll('.i304-opt');for(var j=0;j<bs.length;j++)bs[j].disabled=true;
  try{if(typeof sfx==='function')sfx('ok')}catch(e){}
  earn(b); /* 入賬先有中央 ⭐+1 浮字；封頂/今日答過就冇假星 */
  if(f)f.textContent='✅ '+(eb()===2?'That is right! The ox did not understand the music and just kept eating grass.'
    :(cmn()?'答對了！那頭牛不明白那些音樂，只顧著吃草。':'啱晒！隻牛唔明啲音樂，淨係顧住食草。'));
 }else{
  b.classList.add('i304-wrong');b.disabled=true;
  try{if(typeof sfx==='function')sfx('no')}catch(e){}
  if(f)f.textContent=eb()===2?'Not that one. Think about what the ox was doing, and try again.'
    :(cmn()?'不是這個，想想那頭牛在做什麼，再選一次。':'唔係呢個喎，諗下隻牛做緊咩，再揀過啦。');
 }
};
/* 入口：包 CYdetailPage（CY.detail 同轉 EB 重畫兩條路都覆蓋） */
try{
 var _d=window.CYdetailPage;
 if(typeof _d==='function'&&!_d._idiom304){
  var _w=function(i){
   var r=_d.apply(null,arguments);
   try{
    var it=(typeof CY_DATA!=='undefined')?CY_DATA[i]:null, z=el('v2zone');
    if(it&&it.idiom==='對牛彈琴'&&z&&!el('idiom304Entry')){
     var h='<button id="idiom304Entry" class="i304-entry" onclick="IDIOM304_open('+i+')">🎬 '
      +T('動畫故事','Animated story')+'</button>';
     var bar=z.querySelector('.bar');
     if(bar)bar.insertAdjacentHTML('afterend',h);else z.insertAdjacentHTML('beforeend',h);
     loadImg();
    }
   }catch(e){}
   return r;
  };
  _w._idiom304=true; window.CYdetailPage=_w;
 }
}catch(e){}
/* 動畫進行中轉 EB：停聲停計時，自己重畫當前幕（唔自動出聲） */
try{
 var _t=window.togEB;
 if(typeof _t==='function'&&!_t._idiom304){
  var _tw=function(){var r=_t.apply(null,arguments);
   try{if(S.on){var q=S.quiz;stopPlayback();if(q)renderQuiz();else render()}}catch(e){}
   return r};
  _tw._idiom304=true; window.togEB=_tw;
 }
}catch(e){}
try{
 var st=document.createElement('style');
 st.textContent=
  'body.idiom304-on #avcorner{display:none!important}'
 +'.i304-entry{display:block;width:100%;margin:10px 0;padding:14px;border:0;border-radius:16px;'
 +'background:#4c9a4c;color:#fff;font:inherit;font-size:19px;font-weight:800;cursor:pointer;'
 +'box-shadow:0 3px 10px rgba(60,110,60,.3)}'
 +'.i304-wrap{max-width:520px;margin:0 auto;display:flex;flex-direction:column;gap:8px;padding:4px 2px 12px}'
 +'.i304-dots{display:flex;gap:6px;justify-content:center;align-items:center}'
 +'.i304-dot{width:10px;height:10px;border-radius:50%;background:#d8cfba}'
 +'.i304-dot.on{background:#4c9a4c;transform:scale(1.25)}'
 +'.i304-step{font-size:13px;color:#7a7263;margin-left:6px}'
 +'.i304-stage{position:relative;width:100%;aspect-ratio:4/3;overflow:hidden;border-radius:18px;'
 +'background:#dcefd2;box-shadow:0 4px 16px rgba(80,70,40,.18)}'
 +'.i304-stage.i304-quizstage{aspect-ratio:16/8}'
 +'.i304-stage img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;will-change:transform}'
 +'#i304Miss{position:absolute;inset:0;align-items:center;justify-content:center;background:linear-gradient(180deg,#cfe9f7,#dcefd2)}'
 +'@keyframes i304cam1{from{transform:scale(1.02)}to{transform:scale(1.14) translate(-1.5%,-1%)}}'
 +'@keyframes i304cam2{from{transform:scale(1.14) translate(2.5%,0)}to{transform:scale(1.18) translate(-2.5%,-1%)}}'
 +'@keyframes i304cam3{from{transform:scale(1.05) translate(0,-1.5%)}to{transform:scale(1.18) translate(1.5%,2%)}}'
 +'@keyframes i304cam4{from{transform:scale(1.16) translate(-2.5%,0)}to{transform:scale(1.12) translate(2.5%,1%)}}'
 +'@keyframes i304cam5{from{transform:scale(1.14)}to{transform:scale(1.02)}}'
 +'.i304cam1{animation:i304cam1 var(--i304dur,4s) ease-out forwards}.i304cam2{animation:i304cam2 var(--i304dur,4s) ease-in-out forwards}'
 +'.i304cam3{animation:i304cam3 var(--i304dur,4s) ease-in-out forwards}.i304cam4{animation:i304cam4 var(--i304dur,4s) ease-in-out forwards}'
 +'.i304cam5{animation:i304cam5 var(--i304dur,4s) ease-out forwards}'
 +'.i304-stage.i304-paused img,.i304-stage.i304-paused .i304-fx span{animation-play-state:paused}'
 +'.i304-fx{position:absolute;inset:0;pointer-events:none;overflow:hidden}'
 +'.i304-fx span{position:absolute;opacity:0;will-change:transform,opacity}'
 +'@keyframes i304up{0%{opacity:0;transform:translateY(14px) rotate(-8deg) scale(.85)}18%{opacity:1}'
 +'80%{opacity:1}100%{opacity:0;transform:translateY(-92px) rotate(12deg) scale(1.1)}}'
 +'@keyframes i304leaf{0%{opacity:0;transform:translate(0,-8px) rotate(-14deg)}20%{opacity:.95}'
 +'100%{opacity:0;transform:translate(26px,72px) rotate(20deg)}}'
 +'@keyframes i304pop{0%{opacity:0;transform:scale(.4)}30%{opacity:1;transform:scale(1.15)}'
 +'55%{transform:scale(1)}100%{opacity:0;transform:scale(1) translateY(-26px)}}'
 +'.i304fx-up{animation:i304up 3.4s ease-in-out infinite}'
 +'.i304fx-leaf{animation:i304leaf 4.6s ease-in-out infinite}'
 +'.i304fx-pop{animation:i304pop 3.2s ease-in-out infinite}'
 +'.i304-cap{background:#fffdf7;border:2px solid #f0e3c2;border-radius:16px;padding:12px 14px;min-height:80px;'
 +'display:flex;flex-direction:column;justify-content:center;gap:6px}'
 +'.i304-sub{font-size:20px;line-height:1.55;font-weight:600;margin:0}'
 +'.i304-mean{font-size:15px;line-height:1.6;color:#5d6b52;margin:0}'
 +'.i304-row{display:flex;gap:8px}'
 +'.i304-btn{font:inherit;cursor:pointer;border:0;border-radius:14px;padding:12px 10px;font-size:16px;'
 +'font-weight:700;background:#fff;color:#33302a;box-shadow:0 2px 6px rgba(80,70,40,.14)}'
 +'.i304-btn:disabled{opacity:.35;cursor:default}'
 +'.i304-speak{width:100%;background:#e8f2ff;color:#24508a}'
 +'.i304-go{background:#4c9a4c;color:#fff}'
 +'.i304-q{font-size:19px;font-weight:700;margin:2px 0 0;line-height:1.5}'
 +'.i304-opt{text-align:left;font-weight:600;line-height:1.45}'
 +'.i304-opt.i304-right{background:#dff2d8;outline:2px solid #4c9a4c;opacity:1}'
 +'.i304-opt.i304-wrong{background:#fde8e0;outline:2px solid #e0a184}'
 +'.i304-feed{min-height:24px;font-size:15px;line-height:1.5;margin:0}'
 +'@media (max-height:700px){.i304-sub{font-size:18px}.i304-cap{min-height:68px;padding:9px 12px}'
 +'.i304-btn{padding:10px 8px;font-size:15px}}'
 +'@media (prefers-reduced-motion:reduce){.i304-stage img,.i304-fx span{animation:none!important}.i304-fx{display:none}}';
 document.head.appendChild(st);
}catch(e){}
})();
