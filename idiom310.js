/* 《字字有故事》v3.10 成語動畫故事「龜兔賽跑」— AI 2D 卡通片（外部模組）
   片係固定時間（24.2 秒），裝置朗讀速度每部機唔同，所以分四段行閘門：
   每段「片播到段尾」同「旁白講完（onend 或看門狗）」兩樣都完先去下一段；
   旁白長就片停喺段尾畫面等，旁白短就等片播埋，聲畫唔會嚴重錯位。
   片 640 版 base64 獨立檔 idiom-gt310.json，撳入先下載（唔入 SW 預載，
   載過一次 SW 會 cache，之後離線都睇到）；載唔到有友善提示＋再試。
   字幕／意思照 CY_DATA 原文（旁白短句對段落，冇「數」字）；旁白經中央
   朗讀 say()（粵 zh-HK／國 zh-TW；EB=2 英文）。播完先出理解題（中央星星
   +1，每日每題一次，封頂照玩唔燒旗標）。暫停停片停聲／繼續該段由頭／
   由頭播；離開停片、停聲、停計時。 */
(function(){
'use strict';
var SC=[
 {a:0,b:7.0,
  y:'兔仔跑得快，成日笑烏龜爬得慢。比賽嗰日，兔仔一支箭咁衝咗出去！',
  w:'兔子跑得快，常常笑烏龜爬得慢。比賽那天，兔子像箭一樣衝了出去！',
  e:'The hare was fast and laughed at the slow tortoise. Then he dashed away!'},
 {a:7.0,b:14.2,
  y:'跑到半路，兔仔覺得自己贏梗，瞓喺樹蔭底瞓覺。',
  w:'跑到半路，兔子覺得自己贏定了，躺在樹蔭下睡覺。',
  e:'Halfway, the hare was sure he would win, so he napped under a tree.'},
 {a:14.2,b:18.6,
  y:'烏龜一步一步慢慢爬，冇停過，最後爬過終點！',
  w:'烏龜一步一步慢慢爬，沒有停過，最後爬過終點！',
  e:'The tortoise kept walking, step by step, and crossed the finish line!'},
 {a:18.6,b:24.2,
  y:'烏龜贏咗比賽！堅持到底先最緊要。',
  w:'烏龜贏了比賽！堅持到底才最重要。',
  e:'The tortoise won the race! Slow and steady wins the race.',
  my:'形容跑得快唔代表一定贏，堅持到底先最緊要；唔好驕傲瞓覺，要學烏龜咁一步步努力。',
  mw:'形容跑得快不代表一定贏，堅持到底才最重要；不要驕傲睡覺，要學烏龜那樣一步步努力。',
  me:'The tortoise and the hare — slow and steady wins the race.'}
];
var QUIZ=[
 {y:'佢一步一步慢慢爬，冇停過',w:'它一步一步慢慢爬，沒有停過',e:'It kept walking, step by step, and never stopped',ok:1},
 {y:'佢跑得快過兔仔',w:'它跑得比兔子快',e:'It ran faster than the hare'},
 {y:'兔仔跑錯咗路',w:'兔子跑錯了路',e:'The hare ran the wrong way'}
];
var S={i:0,quiz:false,idx:-1,on:false,answered:false,playing:false,started:false,seq:0,t1:0,obs:null,
 raf:0,voiceDone:false,vidDone:false};
var VID=null,LOAD=0;
function el(id){return document.getElementById(id)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function T(zh,en){var e=eb();if(e===2)return en;
 if(e===1)return zh+' <span style="font-size:13px;font-weight:400;color:var(--acc2)">· '+en+'</span>';
 return zh}
function pick(o,k){
 if(eb()===2)return o[k+'e']||o.e;
 return cmn()?(o[k+'w']||o[k+'y']):o[k+'y'];}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function loadVid(){
 if(LOAD===1||LOAD===2)return; LOAD=1;
 try{
  fetch('idiom-gt310.json')
   .then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
   .then(function(j){
     var u=j&&j.v;
     if(typeof u!=='string'||!/^data:video\/mp4;base64,[A-Za-z0-9+/=]+$/.test(u))throw new Error('bad');
     VID=u;LOAD=2;if(S.on)mountVideo()})
   .catch(function(){LOAD=3;VID=null;if(S.on)mountVideo()});
 }catch(e){LOAD=3;if(S.on)mountVideo()}
}
function stopSay(){
 try{if(window.SPK272)SPK272.last=null}catch(e){}
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
}
function timing(t){
 if(eb()===2){
  var w=t.trim().split(/\s+/).filter(Boolean).length;
  return {normal:700+w*480,watch:3000+w*850};
 }
 var c=(t.match(/[\u3400-\u9fff]/g)||[]).length;
 var q=(t.match(/[，。？！；：、]/g)||[]).length;
 return {normal:700+c*300+q*250,watch:3000+c*500+q*400};
}
function earn(tk){
 try{
  var today=new Date().toDateString(),st={};
  var pid='';try{pid=':'+V2.getProfiles().current}catch(e){}
  try{st=JSON.parse(localStorage.getItem('idiom310d'+pid)||'{}')}catch(e){st={}}
  if(st.d!==today)st={d:today};
  if(st.gtq)return false;
  var ok=window.AV259Earn?window.AV259Earn(tk):false;
  if(ok===true){st.gtq=1;
   try{localStorage.setItem('idiom310d'+pid,JSON.stringify(st))}catch(e){}
   return true}
  return false;
 }catch(e){return false}
}
function dotsHTML(){
 var h='<div class="i304-dots">';
 SC.forEach(function(_,k){h+='<span class="i304-dot'+(!S.quiz&&k===S.i?' on':'')+'"></span>'});
 h+='<span class="i304-step">'+(S.quiz?T('理解題','Question')
   :T('第 '+(S.i+1)+' 幕／共 '+SC.length+' 幕','Scene '+(S.i+1)+' of '+SC.length))+'</span></div>';
 return h;
}
function controlsHTML(){
 if(LOAD!==2)return '';
 return '<div class="i304-row">'
  +'<button class="i304-btn i304-go" style="flex:1.6" onclick="IDIOM310_toggle()">'
  +(S.playing?'⏸ '+T('暫停','Pause')
    :'▶ '+(S.started?T('繼續播放','Keep playing'):T('播放成段故事','Play the story')))+'</button>'
  +'<button class="i304-btn" style="flex:1" onclick="IDIOM310_replay()">↻ '+T('由頭播','Start over')+'</button></div>';
}
function updateBar(){
 var b=el('i310Back'),t=el('i310Title');
 if(b)b.innerHTML='← '+T('返回成語','Back to idiom');
 if(t)t.innerHTML='🎬 '+T('龜兔賽跑 · 動畫故事','The tortoise and the hare · Animated story');
}
function mountVideo(){
 var st=el('i310Stage'); if(!st)return;
 if(LOAD===2&&VID){
  if(!el('i310Vid')){
   st.innerHTML='<video id="i310Vid" playsinline webkit-playsinline preload="auto" '
    +'style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#dcefd2"></video>';
   var v=el('i310Vid'); v.src=VID; v.volume=0.35; /* 音樂細聲啲，唔好冚旁白 */
   try{v.currentTime=SC[S.i].a}catch(e){}
  }
 }else if(LOAD===3){
  st.innerHTML='<div id="i304Miss" style="display:flex;flex-direction:column;gap:10px;padding:16px;text-align:center">'
   +'<div style="font-size:40px">🐢</div><p style="margin:0;font-size:16px;font-weight:600">'
   +esc(eb()===2?'The story film could not load. Please check the internet and try again.'
     :(cmn()?'動畫載入不到，請看看網絡，再試一次。':'條動畫載唔到，睇下網絡，再試一次啦。'))+'</p>'
   +'<button class="i304-btn i304-go" onclick="IDIOM310_retry()">↻ '+T('再試一次','Try again')+'</button></div>';
 }else{
  st.innerHTML='<div id="i304Miss" style="display:flex;flex-direction:column;gap:8px">'
   +'<div style="font-size:40px">🐢</div><p style="margin:0;font-size:15px;font-weight:600">'
   +esc(eb()===2?'Loading the story film…':(cmn()?'動畫載入中…':'條動畫載入緊…'))+'</p></div>';
 }
 var c=el('i310Controls'); if(c)c.innerHTML=controlsHTML();
}
function buildPage(){
 var z=el('v2zone');if(!z)return;
 try{show('v2zone')}catch(e){}
 z.innerHTML='<div class="bar"><button class="btn l" id="i310Back" onclick="IDIOM310_exit()"></button>'
  +'<span class="sub" id="i310Title"></span></div>'
  +'<div class="i304-wrap"><div id="i310Dots"></div>'
  +'<div class="i304-stage" id="i310Stage" style="aspect-ratio:3/2"></div>'
  +'<div id="i310Below"></div></div>';
 updateBar(); mountVideo();
 try{window.scrollTo(0,0)}catch(e){}
}
function sceneBelow(){
 var d=el('i310Dots'),b=el('i310Below'),sc=SC[S.i]; if(!b)return;
 if(d)d.innerHTML=dotsHTML();
 b.innerHTML='<div class="i304-cap"><p class="i304-sub">'+esc(pick(sc,''))+'</p>'
  +(sc.my?'<p class="i304-mean"><b>💡 '+T('意思：','Meaning: ')+'</b>'+esc(pick(sc,'m'))+'</p>':'')
  +'</div><div id="i310Controls" style="margin-top:8px">'+controlsHTML()+'</div>';
}
function quizBelow(){
 var d=el('i310Dots'),b=el('i310Below'); if(!b)return;
 if(d)d.innerHTML=dotsHTML();
 b.innerHTML='<p class="i304-q">🤔 '+esc(eb()===2?'Why did the tortoise win?'
      :(cmn()?'烏龜為什麼贏了兔子？':'烏龜點解贏到兔仔？'))+'</p>'
  +'<div id="i310Opts" style="display:flex;flex-direction:column;gap:8px;margin-top:8px">'
  +QUIZ.map(function(o,k){
     return '<button class="i304-btn i304-opt" onclick="IDIOM310_ans('+k+',this)">'
      +esc(eb()===2?o.e:(cmn()?o.w:o.y))+'</button>'}).join('')
  +'</div><p id="i310Feed" class="i304-feed"></p>'
  +'<button class="i304-btn i304-go" style="width:100%" onclick="IDIOM310_again()">↻ '+T('再睇一次','Watch again')+'</button>';
}
function clearTimers(){if(S.t1)clearTimeout(S.t1);S.t1=0}
function halt(say){
 S.seq++;S.playing=false;clearTimers();
 if(S.raf){try{cancelAnimationFrame(S.raf)}catch(e){}S.raf=0}
 var v=el('i310Vid'); if(v)try{v.pause()}catch(e){}
 if(say)stopSay();
}
function valid(seq){return S.on&&S.playing&&!S.quiz&&seq===S.seq&&!!el('i310Vid')}
function playScene(){
 var v=el('i310Vid'); if(!v)return;
 S.playing=true;S.started=true;S.quiz=false;clearTimers();
 if(S.raf){try{cancelAnimationFrame(S.raf)}catch(e){}S.raf=0}
 var seq=++S.seq,sc=SC[S.i],txt=pick(sc,''),tm=timing(txt);
 S.voiceDone=false;S.vidDone=false;
 sceneBelow();
 try{v.currentTime=sc.a}catch(e){}
 var p=null; try{p=v.play()}catch(e){}
 if(p&&p.catch)p.catch(function(){});
 function voiceEnd(){
  if(S.voiceDone||seq!==S.seq)return;
  S.voiceDone=true; clearTimers(); maybeNext();
 }
 var before=null; try{before=window.SPK272?SPK272.last:null}catch(e){}
 try{
  if(eb()===2){if(typeof spk==='function')spk(txt,'en')}
  else if(typeof say==='function')say(txt);
 }catch(e){}
 var u=null; try{u=window.SPK272?SPK272.last:null}catch(e){}
 if(u&&u!==before){
  var oe=u.onend;
  u.onend=function(ev){try{if(oe)oe.call(this,ev)}catch(e){}voiceEnd()};
  S.t1=setTimeout(voiceEnd,tm.watch);
 }else{
  S.t1=setTimeout(voiceEnd,tm.normal);
 }
 function maybeNext(){
  if(!valid(seq)||!S.voiceDone||!S.vidDone)return;
  if(S.raf){try{cancelAnimationFrame(S.raf)}catch(e){}S.raf=0}
  if(S.i<SC.length-1){S.i++;playScene()}
  else{halt(false);S.quiz=true;S.answered=false;quizBelow()}
 }
 function tick(){
  if(!valid(seq))return;
  var vv=el('i310Vid');
  if(vv&&(vv.currentTime>=sc.b-0.03||vv.ended)){
   try{vv.pause();if(vv.currentTime>sc.b)vv.currentTime=sc.b-0.03}catch(e){}
   S.vidDone=true;S.raf=0;maybeNext();return;
  }
  S.raf=requestAnimationFrame(tick);
 }
 S.raf=requestAnimationFrame(tick);
}
function watchZone(){
 var z=el('v2zone');if(!z||S.obs||typeof MutationObserver==='undefined')return;
 S.obs=new MutationObserver(function(){
  if(S.on&&(!el('i310Stage')||z.classList.contains('hide'))){
   halt(true);S.on=false;document.body.classList.remove('idiom304-on');
  }
 });
 S.obs.observe(z,{childList:true,attributes:true,attributeFilter:['class']});
}
window.IDIOM310_open=function(i){
 try{if(window.AV259Full&&window.AV259Full()&&window.AV259CapNotice)window.AV259CapNotice(false)}catch(e){}
 S.idx=(typeof i==='number')?i:((window.CY&&CY.found)?CY.found('龜兔賽跑'):-1);
 halt(true);S.i=0;S.on=true;S.started=false;S.quiz=false;
 try{if(window.CY)CY._page=null}catch(e){}
 document.body.classList.add('idiom304-on');
 watchZone(); buildPage(); sceneBelow(); loadVid();
};
window.IDIOM310_retry=function(){if(LOAD===3){LOAD=0;mountVideo();loadVid()}};
window.IDIOM310_exit=function(){
 halt(true);S.on=false;
 document.body.classList.remove('idiom304-on');
 try{if(S.idx>=0&&window.CY)CY.detail(S.idx);else if(window.CY)CY.open()}catch(e){}
};
window.IDIOM310_toggle=function(){
 if(!S.on||S.quiz||LOAD!==2)return;
 if(S.playing){halt(true);var c=el('i310Controls');if(c)c.innerHTML=controlsHTML()}
 else playScene(); /* 繼續＝該段由頭播同讀，唔靠唔可靠嘅 TTS pause/resume */
};
window.IDIOM310_replay=function(){
 if(!S.on||LOAD!==2)return; halt(true);
 S.i=0;S.quiz=false; playScene();
};
window.IDIOM310_again=function(){window.IDIOM310_replay()};
window.IDIOM310_ans=function(k,b){
 if(S.answered)return;
 var f=el('i310Feed');
 if(QUIZ[k].ok){
  S.answered=true;b.classList.add('i304-right');
  var bs=document.querySelectorAll('#i310Opts .i304-opt');for(var j=0;j<bs.length;j++)bs[j].disabled=true;
  try{if(typeof sfx==='function')sfx('ok')}catch(e){}
  earn(b);
  if(f)f.textContent='✅ '+(eb()===2?'That is right! The tortoise never stopped, so slow and steady won the race.'
    :(cmn()?'答對了！烏龜沒有停過，堅持到底就贏了。':'啱晒！烏龜冇停過，堅持到底就贏咗。'));
 }else{
  b.classList.add('i304-wrong');b.disabled=true;
  try{if(typeof sfx==='function')sfx('no')}catch(e){}
  if(f)f.textContent=eb()===2?'Not that one. Think about what the tortoise kept doing, and try again.'
    :(cmn()?'不是這個，想想烏龜一直做什麼，再選一次。':'唔係呢個喎，諗下烏龜一路做緊咩，再揀過啦。');
 }
};
window.IDIOM310_state=function(){
 var v=el('i310Vid');
 return {i:S.i,playing:S.playing,quiz:S.quiz,started:S.started,load:LOAD,
  voiceDone:S.voiceDone,vidDone:S.vidDone,time:v?v.currentTime:null,
  scenes:SC.map(function(s){return [s.a,s.b]})};
};
try{
 var _d=window.CYdetailPage;
 if(typeof _d==='function'&&!_d._idiom310){
  var _w=function(i){
   var r=_d.apply(null,arguments);
   try{
    var it=(typeof CY_DATA!=='undefined')?CY_DATA[i]:null, z=el('v2zone');
    if(it&&it.idiom==='龜兔賽跑'&&z&&!el('idiom310Entry')){
     var h='<button id="idiom310Entry" class="i304-entry" onclick="IDIOM310_open('+i+')">🎬 '
      +T('動畫故事','Animated story')+'</button>';
     var bar=z.querySelector('.bar');
     if(bar)bar.insertAdjacentHTML('afterend',h);else z.insertAdjacentHTML('beforeend',h);
    }
   }catch(e){}
   return r;
  };
  _w._idiom310=true; window.CYdetailPage=_w;
 }
}catch(e){}
try{
 var _t=window.togEB;
 if(typeof _t==='function'&&!_t._idiom310){
  var _tw=function(){var r=_t.apply(null,arguments);
   try{if(S.on&&el('i310Stage')){var q=S.quiz;halt(true);S.quiz=q;updateBar();
    if(LOAD!==2)mountVideo();
    if(q)quizBelow();else sceneBelow()}}catch(e){}
   return r};
  _tw._idiom310=true; window.togEB=_tw;
 }
}catch(e){}
})();
