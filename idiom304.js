/* 《字字有故事》v3.04 成語動畫故事「對牛彈琴」／v3.05 連續播放／v3.06 分層真動畫— 外部模組
   分層原創圖（idiom-anim304.json 懶載入）：背景／雲／雀／蝴蝶／音樂家／牛／前景花草，
   行入場、撥弦、食草咀嚼甩尾、驚訝轉攰、音符飛、日落；純 CSS 格動畫（暫停即凍結、冇 interval）＋
   撳播放一次成段自動行：旁白經中央朗讀 say()（粵語 zh-HK／國語書面語 zh-TW；
   EB=2 英文），每幕等 TTS onend 先短停頓轉下一幕；onend 唔嚟就用按字數計、
   留足餘量嘅看門狗推進，唔卡死亦唔搶住未講完嘅旁白跳幕。播完先出理解題
   （中央星星 +1，每日每題一次，封頂照玩唔燒旗標）。暫停／由頭播；離開停聲停計時。
   字幕＝CY_DATA 對牛彈琴 story/storyW 原文分段；意思＝explain/explainW。
   旁白全程冇「數」字，避 TTS 誤讀。sw.js 一齊快取，離線照有。 */
(function(){
'use strict';
var SC=[
 {
  y:'有位音樂家見到一隻牛，',w:'有位音樂家看到一頭牛，',e:'A musician saw an ox in the field.'},
 {
  y:'好用心咁彈琴畀佢聽。',w:'很用心地彈琴給它聽。',e:'He played his finest music for the ox.'},
 {
  y:'隻牛呢？淨係顧住食草，',w:'那頭牛怎麼樣？只顧著吃草，',e:'But the ox just kept eating grass.'},
 {
  y:'頭都冇抬過。',w:'頭都沒有抬過。',e:'It never even looked up.'},
 {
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
     if(S.on&&!S.answered){if(S.quiz)renderQuiz();else render()}}})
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
/* ---- v3.06 分層舞台：全部位置用 %／cqw，電話一屏等比縮放 ---- */
function lay(id,cls,style){var u=imgUrl(id);
 return u?'<img class="i306 '+cls+'" alt="" src="'+u+'"'+(style?' style="'+style+'"':'')+'>':''}
/* 兩格交替：底格同面格同步開關（透明圖唔會疊影）；n＝次數（行路行完停返底格） */
function frames(a,b,dur,n){
 var st='animation-duration:'+dur+'s'+(n?';animation-iteration-count:'+n:'');
 return lay(a,'i306-f i306-flip1',st)+lay(b,'i306-f i306-flip2',st);
}
function actor(cls,inner,body){
 return '<div class="i306 '+cls+'"><div class="i306-in'+(inner?' '+inner:'')+'">'+body+'</div></div>';
}
function notesHTML(list){
 return list.map(function(n,k){
  return '<span class="i306-note" style="left:'+n[0]+'%;top:'+n[1]+'%;color:'+n[2]
   +';font-size:'+n[3]+'px;font-size:'+(n[3]/5).toFixed(1)+'cqw;animation-delay:'+(k*0.55)+'s'
   +';--mx:'+n[4]+'cqw;--my:'+n[5]+'cqw;--ex:'+n[6]+'cqw;--ey:'+n[7]+'cqw">'+n[8]+'</span>'}).join('');
}
function leavesHTML(n){
 var h='',p=[[76,16],[86,10],[68,22],[92,20],[80,6]];
 for(var k=0;k<n;k++)h+='<span class="i306-leaf" style="left:'+p[k][0]+'%;top:'+p[k][1]
  +'%;animation-delay:'+(k*1.3)+'s;animation-duration:'+(4.6+k*0.7)+'s"></span>';
 return h;
}
function sweatHTML(){
 var h='',p=[[16.5,50],[27.5,48],[21,45]];
 for(var k=0;k<3;k++)h+='<span class="i306-sweat" style="left:'+p[k][0]+'%;top:'+p[k][1]
  +'%;animation-delay:'+(1.1+k*0.45)+'s"></span>';
 return h;
}
/* 音符由琴身（約 33%,66%）弧線飛向牛頭；第3幕飛到半路就散 */
var NOTES2=[[33,64,'#e8833a',30,9,-13,19,-9,'♪'],[30,68,'#4c9a4c',24,8,-8,17,-3,'♫'],
 [36,62,'#3a7bd5',27,7,-16,15,-13,'♩'],[32,66,'#d55a8a',22,10,-10,20,-6,'♪'],
 [35,63,'#8a5fc0',26,8,-14,18,-11,'♫']];
var NOTES3=[[33,64,'#e8833a',25,6,-10,11,-6,'♪'],[31,67,'#4c9a4c',20,5,-7,10,-2,'♫'],
 [35,63,'#3a7bd5',22,6,-12,12,-9,'♩']];
function worldHTML(i,live){
 var h=lay('bg','i306-bg');
 if(i===4)h+='<div class="i306-sun'+(live?' i306-sundown':'')+'"></div>';
 h+=lay('cloud','i306-cloud'+(live?' i306-drift':''));
 h+=lay('cloud','i306-cloud2'+(live?' i306-drift2':''));
 /* 雀：第1幕飛入場、第2-4幕企樹枝聽、第5幕飛返樹 */
 if(live&&(i===0||i===4))
  h+=actor('i306-bird '+(i===0?'i306-fly1':'i306-fly5'),'',frames('bird1','bird2',0.5));
 else if(i===0)h+=actor('i306-bird i306-birdsky','',lay('bird1','i306-f'));
 else h+=actor('i306-bird i306-perch',live?(i===1?'i306-nod':'i306-tilt'):'',lay('bird2','i306-f'));
 /* 牛：第1-2幕抬頭望，之後低頭食草咀嚼甩尾 */
 h+=actor('i306-cow',live?'i306-breathe':'',
   i<2?lay('cow_up','i306-f')
      :(live?frames('cow_graze1','cow_graze2',1.15):lay('cow_graze1','i306-f')));
 /* 音樂家 */
 if(i===0)h+=actor('i306-mus'+(live?' i306-walkin':''),live?'i306-bob':'',
   live?frames('mus_walk1','mus_walk2',0.46,6):lay('mus_walk1','i306-f'));
 else if(i<3)h+=actor('i306-mus',live?'i306-sway':'',
   live?frames('mus_play1','mus_play2',0.85):lay('mus_play1','i306-f'));
 else if(i===3&&live)h+=actor('i306-mus','',
   lay('mus_surprise','i306-f i306-swap1')+lay('mus_tired','i306-f i306-swap2'));
 else h+=actor('i306-mus',live?'i306-slump':'',lay('mus_tired','i306-f'));
 if(live){
  if(i===1)h+=notesHTML(NOTES2);
  if(i===2)h+=notesHTML(NOTES3);
  if(i===3)h+='<span class="i306-bang">!</span>'+sweatHTML()
    +'<span class="i306-note i306-droop" style="left:36%;top:58%;color:#9a8f7a;font-size:24px;font-size:4.8cqw">♪</span>';
  if(i===0||i===2||i===4)h+=leavesHTML(i===4?5:4);
 }
 /* 蝴蝶：花間拍翼兜圈 */
 h+=actor('i306-bfly i306-bfly'+i+(live?' i306-flutter':'') ,'',
   live?frames('butterfly1','butterfly2',0.38):lay('butterfly1','i306-f'));
 if(i===3)h+='<div class="i306-warm3"></div>';
 if(i===4)h+='<div class="i306-sunset'+(live?' i306-sunsetin':'')+'"></div>';
 h+=lay('foreground','i306-fg'+(live?' i306-grass':''));
 return h;
}
function stageHTML(sc,animate,idx){
 var i=(typeof idx==='number')?idx:S.i, live=!!(animate&&S.playing);
 var has=!!imgUrl('bg');
 return '<div class="i304-stage'+(S.quiz?' i304-quizstage':'')+(animate&&!S.playing?' i304-paused':'')
  +'" id="i304Stage">'
  +(has?'<div class="i306-world">'+worldHTML(i,live)+'</div>'
       :'<div id="i304Miss" style="display:flex"><div class="i306-load">♪</div></div>')
  +'</div>';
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
 var h=dotsHTML()+stageHTML(SC[4],false,4)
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
 +'.i304-stage{container-type:inline-size}'
 +'.i306-world{position:absolute;left:0;bottom:0;width:100%;aspect-ratio:4/3}'
 +'.i306{position:absolute;display:block}'
 +'.i306-bg{inset:0;width:100%;height:100%;object-fit:cover}'
 +'.i306-f{position:absolute;inset:0;width:100%;height:100%}'
 +'.i306-in{position:absolute;inset:0;transform-origin:50% 96%}'
 +'.i306-mus{left:7%;bottom:7%;width:38%;aspect-ratio:1;z-index:4}'
 +'.i306-cow{left:53.5%;bottom:7%;width:42%;aspect-ratio:480/380;z-index:3}'
 +'.i306-cloud{left:2%;top:1.5%;width:37%;z-index:1}'
 +'.i306-cloud2{left:40%;top:9%;width:20%;opacity:.85;transform:scaleX(-1);z-index:1}'
 +'.i306-bird{width:13%;aspect-ratio:240/210;z-index:2}'
 +'.i306-birdsky{left:38%;top:7%}'
 +'.i306-perch{left:65%;top:13%;width:11%}'
 +'.i306-fly1{left:0;top:6%;animation:i306fly1 5.6s ease-in-out forwards}'
 +'.i306-fly5{left:2%;top:10%;animation:i306fly5 8s ease-in-out forwards}'
 +'.i306-bfly{width:9.5%;aspect-ratio:220/210;z-index:5}'
 +'.i306-bfly0{left:44%;top:56%}.i306-bfly1{left:42%;top:44%}.i306-bfly2{left:46%;top:62%}'
 +'.i306-bfly3{left:88%;top:64%}.i306-bfly4{left:45%;top:58%}'
 +'.i306-fg{left:-2%;bottom:-27%;width:104%;z-index:7;transform-origin:50% 100%;pointer-events:none}'
 +'#i304Miss{position:absolute;inset:0;align-items:center;justify-content:center;background:linear-gradient(180deg,#bfe3f5 55%,#cfe8b8 56%)}'
 +'.i306-load{font-size:44px;color:#4c9a4c}'
 /* 格動畫 */
 +'.i306-flip2{opacity:0}'
 +'.i306-flip1{animation-name:i306flip1;animation-timing-function:linear;animation-iteration-count:infinite}'
 +'.i306-flip2{animation-name:i306flip2;animation-timing-function:linear;animation-iteration-count:infinite}'
 +'@keyframes i306flip1{0%,49.9%{opacity:1}50%,100%{opacity:0}}'
 +'@keyframes i306flip2{0%,49.9%{opacity:0}50%,100%{opacity:1}}'
 +'@keyframes i306walkin{from{transform:translateX(-31cqw)}to{transform:translateX(0)}}'
 +'.i306-walkin{animation:i306walkin 2.8s cubic-bezier(.25,.7,.35,1) forwards}'
 +'@keyframes i306bob{from{transform:translateY(0)}to{transform:translateY(-1.3cqw)}}'
 +'.i306-bob{animation:i306bob .23s ease-in-out 12 alternate}'
 +'@keyframes i306sway{from{transform:rotate(-1.4deg)}to{transform:rotate(1.4deg)}}'
 +'.i306-sway{animation:i306sway .85s ease-in-out infinite alternate}'
 +'@keyframes i306breathe{from{transform:scaleY(1)}to{transform:scaleY(1.014)}}'
 +'.i306-breathe{animation:i306breathe 1.2s ease-in-out infinite alternate}'
 +'@keyframes i306slump{from{transform:rotate(0)}to{transform:rotate(2deg) translateY(.6cqw)}}'
 +'.i306-slump{animation:i306slump 1.8s ease-in-out infinite alternate}'
 +'.i306-swap1{animation:i306swap1 2.6s linear forwards}'
 +'.i306-swap2{opacity:0;animation:i306swap2 2.6s linear forwards}'
 +'@keyframes i306swap1{0%,30%{opacity:1}36%,100%{opacity:0}}'
 +'@keyframes i306swap2{0%,30%{opacity:0}36%,100%{opacity:1}}'
 +'@keyframes i306drift{from{transform:translateX(-2cqw)}to{transform:translateX(7cqw)}}'
 +'.i306-drift{animation:i306drift 7s ease-in-out infinite alternate}'
 +'@keyframes i306drift2{from{transform:scaleX(-1) translateX(-4cqw)}to{transform:scaleX(-1) translateX(3cqw)}}'
 +'.i306-drift2{animation:i306drift2 9s ease-in-out infinite alternate}'
 +'@keyframes i306fly1{0%{transform:translate(0,2cqw)}30%{transform:translate(20cqw,-2cqw)}'
 +'60%{transform:translate(40cqw,1.5cqw)}100%{transform:translate(63cqw,4cqw)}}'
 +'@keyframes i306fly5{0%{transform:translate(0,0)}35%{transform:translate(22cqw,-3.5cqw)}'
 +'70%{transform:translate(45cqw,-1cqw)}100%{transform:translate(64cqw,2.5cqw)}}'
 +'@keyframes i306nod{0%,100%{transform:rotate(0)}50%{transform:rotate(9deg)}}'
 +'.i306-nod{animation:i306nod .85s ease-in-out infinite}'
 +'@keyframes i306tilt{0%,100%{transform:rotate(0)}50%{transform:rotate(-11deg)}}'
 +'.i306-tilt{animation:i306tilt 2.2s ease-in-out infinite}'
 +'@keyframes i306flutter{0%{transform:translate(0,0)}25%{transform:translate(3.5cqw,-3cqw)}'
 +'50%{transform:translate(7cqw,.5cqw)}75%{transform:translate(3cqw,2.5cqw)}100%{transform:translate(0,0)}}'
 +'.i306-flutter{animation:i306flutter 4.4s ease-in-out infinite}'
 +'@keyframes i306grass{from{transform:skewX(-.7deg)}to{transform:skewX(.7deg)}}'
 +'.i306-grass{animation:i306grass 2.6s ease-in-out infinite alternate}'
 +'.i306-note{position:absolute;z-index:5;opacity:0;font-weight:800;line-height:1;pointer-events:none;'
 +'text-shadow:0 1px 0 rgba(255,255,255,.85);animation:i306note 2.9s ease-in-out infinite}'
 +'@keyframes i306note{0%{opacity:0;transform:translate(0,0) rotate(-10deg) scale(.7)}14%{opacity:1}'
 +'55%{opacity:1;transform:translate(var(--mx),var(--my)) rotate(9deg) scale(1.08)}'
 +'100%{opacity:0;transform:translate(var(--ex),var(--ey)) rotate(-6deg) scale(.92)}}'
 +'.i306-droop{animation:i306droop 2.6s ease-in 1s forwards}'
 +'@keyframes i306droop{0%{opacity:0;transform:translateY(0) rotate(0)}15%{opacity:.9}'
 +'100%{opacity:0;transform:translate(3cqw,13cqw) rotate(38deg)}}'
 +'.i306-bang{position:absolute;left:29%;top:40%;z-index:6;color:#e05a2a;font-weight:900;line-height:1;'
 +'font-size:34px;font-size:7cqw;text-shadow:0 1px 0 #fff;opacity:0;animation:i306bang 2.6s ease-out forwards}'
 +'@keyframes i306bang{0%{opacity:0;transform:scale(.4)}10%{opacity:1;transform:scale(1.25)}'
 +'18%{transform:scale(1)}32%{opacity:1}42%,100%{opacity:0;transform:scale(1) translateY(-2cqw)}}'
 +'.i306-sweat{position:absolute;z-index:6;width:2.1cqw;height:2.1cqw;background:#6fc3ef;opacity:0;'
 +'border-radius:0 60% 60% 60%;animation:i306sweat 1.15s ease-in infinite}'
 +'@keyframes i306sweat{0%{opacity:0;transform:rotate(45deg) translate(0,0) scale(.6)}25%{opacity:1}'
 +'100%{opacity:0;transform:rotate(45deg) translate(4.5cqw,4.5cqw) scale(1)}}'
 +'.i306-leaf{position:absolute;z-index:5;width:2.6cqw;height:1.5cqw;background:#7cb95c;opacity:0;'
 +'border-radius:100% 4% 100% 4%;animation:i306leaf 5s ease-in-out infinite}'
 +'@keyframes i306leaf{0%{opacity:0;transform:translate(0,0) rotate(-20deg)}15%{opacity:.95}'
 +'55%{transform:translate(-5cqw,16cqw) rotate(50deg)}100%{opacity:0;transform:translate(-9cqw,34cqw) rotate(120deg)}}'
 +'.i306-sun{position:absolute;left:39%;top:35%;width:14cqw;height:14cqw;border-radius:50%;z-index:0;'
 +'background:radial-gradient(circle,#fff0bc 0,#ffcf7a 42%,rgba(255,160,70,.5) 62%,rgba(255,150,60,0) 78%)}'
 +'.i306-sundown{animation:i306sundown 5.5s ease-in-out forwards}'
 +'@keyframes i306sundown{from{transform:translateY(-13cqw)}to{transform:translateY(0)}}'
 +'.i306-warm3{position:absolute;inset:0;z-index:6;pointer-events:none;'
 +'background:linear-gradient(180deg,rgba(255,170,80,.13),rgba(200,110,50,.07))}'
 +'.i306-sunset{position:absolute;inset:0;z-index:6;pointer-events:none;'
 +'background:linear-gradient(180deg,rgba(120,80,160,.20) 0,rgba(255,140,60,.34) 42%,rgba(220,110,50,.20) 68%,rgba(160,90,50,.14) 100%)}'
 +'.i306-sunsetin{animation:i306sunsetin 5.5s ease-in-out forwards}'
 +'@keyframes i306sunsetin{from{opacity:0}to{opacity:1}}'
 +'.i304-stage.i304-paused *{animation-play-state:paused!important}'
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
 +'@media (prefers-reduced-motion:reduce){.i306-world *{animation:none!important}'
 +'.i306-note,.i306-leaf,.i306-sweat,.i306-bang{display:none}}';
 document.head.appendChild(st);
}catch(e){}
})();
