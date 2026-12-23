/* 《字字有故事》v3.12 成語動畫故事「龜兔賽跑」— AI 2D 卡通片（外部模組）
   v3.12 最輕直播版（Wing 舊 Android 10 真機 v3.11 仍卡頓）：原條片直接播，
   只配字幕同旁白。片重新編碼 624×416 H.264 Main L3.0 無 B-frames refs2
   24fps CRF27 faststart＋AAC mono；bundle base64 解碼一次轉 Blob URL
   （唔再用大 data URI 做 src，解碼後放開大字串）；預載完先俾撳播放；
   拆走 requestAnimationFrame 逐格 tick，字幕／旁白靠原生 timeupdate，
   字幕只換文字節點唔重建 DOM／controls；播放期間零 pause／seek 干預，
   並加 body.i310-playing 令底部導航 400ms interval 喺播放時跳過。
   v3.11：Wing 真機話分四幕段尾停格等旁白會卡頓——改連續播放，條片
   一氣呵成唔停；旁白短句按時間點觸發（字幕同步），上一句未講完就
   跳過嗰句朗讀（字幕照出），唔疊聲唔截聲；意思等片播完先講，先出題。
   片 640 版 base64 獨立檔 idiom-gt310.json，撳入先下載（唔入 SW 預載，
   載過一次 SW 會 cache，之後離線都睇到）；載唔到有友善提示＋再試。
   字幕／意思照 CY_DATA 原文（旁白短句對段落，冇「數」字）；旁白經中央
   朗讀 say()（粵 zh-HK／國 zh-TW；EB=2 英文）。播完先出理解題（中央星星
   +1，每日每題一次，封頂照玩唔燒旗標）。暫停停片停聲／繼續原位照播／
   由頭播；離開停片、停聲、停計時。 */
(function(){
'use strict';
var SC=[
 {a:0,b:7.0,
  y:'兔仔笑烏龜慢，衝咗出去！',
  w:'兔子笑烏龜慢，衝了出去！',
  e:'The hare laughed, then dashed away!'},
 {a:7.0,b:14.2,
  y:'兔仔覺得贏梗，喺樹下瞓覺。',
  w:'兔子覺得贏定了，在樹下睡覺。',
  e:'Sure he would win, he napped.'},
 {a:14.2,b:18.6,
  y:'烏龜冇停，爬過終點！',
  w:'烏龜沒停，爬過終點！',
  e:'The tortoise never stopped!'},
 {a:18.6,b:24.2,
  y:'烏龜贏咗比賽！',
  w:'烏龜贏了比賽！',
  e:'The tortoise won!',
  my:'形容跑得快唔代表一定贏，堅持到底先最緊要；唔好驕傲瞓覺，要學烏龜咁一步步努力。',
  mw:'形容跑得快不代表一定贏，堅持到底才最重要；不要驕傲睡覺，要學烏龜那樣一步步努力。',
  me:'The tortoise and the hare — slow and steady wins the race.',
  sy:'意思係：唔好驕傲，堅持到底先會贏。',
  sw:'意思是：不要驕傲，堅持到底才會贏。',
  se:'Do not be proud. Keep going and you can win.'}
];
var QUIZ=[
 {y:'佢一步一步慢慢爬，冇停過',w:'它一步一步慢慢爬，沒有停過',e:'It kept walking, step by step, and never stopped',ok:1},
 {y:'佢跑得快過兔仔',w:'它跑得比兔子快',e:'It ran faster than the hare'},
 {y:'兔仔跑錯咗路',w:'兔子跑錯了路',e:'The hare ran the wrong way'}
];
var S={i:0,quiz:false,idx:-1,on:false,answered:false,playing:false,started:false,seq:0,t1:0,obs:null,
 voiceDone:false,vidDone:false,nextCue:0,voiceBusy:false,meaning:false,t2:0,tR:0};
var VID=null,LOAD=0,READY=false; /* VID=Blob URL；READY=條片預載到播得 */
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
     if(typeof u!=='string'||u.indexOf('data:video/mp4;base64,')!==0)throw new Error('bad');
     /* base64 分段解碼一次入 Uint8Array 再轉 Blob：原生播放器串流 Blob，
        唔使捧住幾 MB data URI 字串；解碼完即放開大字串引用俾 GC */
     var b64=u.slice(22); u=null; if(j)j.v=null; j=null;
     if(!/^[A-Za-z0-9+/=]+$/.test(b64))throw new Error('bad');
     var pad=b64.slice(-2)==='=='?2:(b64.slice(-1)==='='?1:0);
     var bytes=new Uint8Array(b64.length/4*3-pad),o=0,CH=65536;
     for(var i=0;i<b64.length;i+=CH){
      var bin=atob(b64.slice(i,i+CH));
      for(var k=0;k<bin.length;k++)bytes[o++]=bin.charCodeAt(k);
     }
     b64=null;
     VID=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}));
     bytes=null;LOAD=2;if(S.on)mountVideo()})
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
  var mem=earn._done||(earn._done={}),mk=pid+'|'+today; /* 旗標寫入失敗時的記憶體副本，避免同日重複入賬 */
  if(st.gtq||mem[mk])return false;
  var ok=window.AV259Earn?window.AV259Earn(tk):false;
  if(ok===true){st.gtq=1;mem[mk]=1;
   try{localStorage.setItem('idiom310d'+pid,JSON.stringify(st));
    if(localStorage.getItem('idiom310d'+pid)!==JSON.stringify(st))throw new Error('readback');
   }catch(e){try{console.warn('[idiom310] daily flag could not be saved; kept in memory for this session')}catch(x){}}
   return true}
  return false;
 }catch(e){return false}
}
function dotsHTML(){
 if(!S.quiz)return '';
 return '<div class="i304-dots"><span class="i304-step">'+T('理解題','Question')+'</span></div>';
}
function controlsHTML(){
 return '<div class="i304-row">'
  +'<button class="i304-btn i304-go" id="i310Play" style="flex:1.6" onclick="IDIOM310_toggle()"></button>'
  +'<button class="i304-btn" id="i310Replay" style="flex:1" onclick="IDIOM310_replay()"></button></div>';
}
function syncControls(){
 /* 只改現有掣嘅字同 disabled，唔重建 DOM；預載未完唔俾撳 */
 var p=el('i310Play'),r=el('i310Replay'); if(!p)return;
 var ok=(LOAD===2&&READY);
 p.disabled=!ok; if(r)r.disabled=!ok;
 p.innerHTML=!ok?'🐢 '+(LOAD===3?T('載入唔到','Could not load'):T('動畫載入緊…','Loading…'))
  :(S.playing?'⏸ '+T('暫停','Pause')
    :'▶ '+(S.started?T('繼續播放','Keep playing'):T('播放成段故事','Play the story')));
 if(r)r.innerHTML='↻ '+T('由頭播','Start over');
}
function setCaption(){
 /* 字幕只換文字節點，播放期間唔郁 DOM 結構 */
 var sc=SC[S.i],u=el('i310Sub'),m=el('i310Mean'); if(!u)return;
 var txt=pick(sc,''); if(u.textContent!==txt)u.textContent=txt;
 if(m){
  if(S.meaning&&sc.my){
   var mt='💡 '+(eb()===2?'Meaning: ':'意思：')+pick(sc,'m');
   if(m.textContent!==mt)m.textContent=mt;
   m.style.display='';
  }else m.style.display='none';
 }
}
function updateBar(){
 var b=el('i310Back'),t=el('i310Title');
 if(b)b.innerHTML='← '+T('返回故事','Back to the story'); /* v175：龜兔已在寓言區 */
 if(t)t.innerHTML='🎬 '+T('龜兔賽跑 · 動畫故事','The tortoise and the hare · Animated story');
}
function mountVideo(){
 var st=el('i310Stage'); if(!st)return;
 if(LOAD===2&&VID){
  if(!el('i310Vid')){
   st.innerHTML='<video id="i310Vid" playsinline webkit-playsinline preload="auto" '
    +'style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#dcefd2"></video>';
   var v=el('i310Vid'); READY=false;
   v.addEventListener('timeupdate',onTime);
   v.addEventListener('ended',onEnded);
   function markReady(){if(S.tR){clearTimeout(S.tR);S.tR=0}
    if(!READY){READY=true;syncControls()}}
   v.addEventListener('canplaythrough',markReady);
   v.addEventListener('loadeddata',function(){
    /* Blob 喺本機，canplaythrough 通常即到；唔到就 3 秒後照俾播，唔永遠等 */
    if(!READY){if(S.tR)clearTimeout(S.tR);S.tR=setTimeout(markReady,3000)}});
   S.tR=setTimeout(markReady,10000); /* 絕對兜底 */
   v.src=VID; v.volume=0.35; /* 音樂細聲啲，唔好冚旁白 */
   try{v.load()}catch(e){}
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
 syncControls();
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
 var d=el('i310Dots'),b=el('i310Below'); if(!b)return;
 if(d)d.innerHTML=dotsHTML();
 b.innerHTML='<div class="i304-cap"><p class="i304-sub" id="i310Sub"></p>'
  +'<p class="i304-mean" id="i310Mean" style="display:none"></p></div>'
  +'<div id="i310Controls" style="margin-top:8px">'+controlsHTML()+'</div>';
 setCaption(); syncControls();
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
function clearTimers(){if(S.t1)clearTimeout(S.t1);S.t1=0;if(S.t2)clearTimeout(S.t2);S.t2=0}
function halt(say){
 S.seq++;S.playing=false;S.voiceBusy=false;clearTimers();
 document.body.classList.remove('i310-playing');
 var v=el('i310Vid'); if(v)try{v.pause()}catch(e){}
 if(say)stopSay();
}
function valid(seq){return S.on&&S.playing&&!S.quiz&&seq===S.seq&&!!el('i310Vid')}
function speakLine(txt,seq,onDone){
 /* 上一句未講完就唔開新句：中央 say() 會 cancel 舊句，疊聲／截聲都唔要 */
 if(S.voiceBusy)return false;
 try{if(window.speechSynthesis&&(speechSynthesis.speaking||speechSynthesis.pending))return false}catch(e){}
 S.voiceBusy=true;S.voiceDone=false;
 var tm=timing(txt),done=false;
 function fin(){
  if(done)return;done=true;
  if(S.t1){clearTimeout(S.t1);S.t1=0}
  S.voiceBusy=false;S.voiceDone=true;
  if(onDone&&seq===S.seq)onDone();
 }
 var before=null; try{before=window.SPK272?SPK272.last:null}catch(e){}
 try{
  if(eb()===2){if(typeof spk==='function')spk(txt,'en')}
  else if(typeof say==='function')say(txt);
 }catch(e){}
 var u=null; try{u=window.SPK272?SPK272.last:null}catch(e){}
 if(u&&u!==before){
  var oe=u.onend;
  u.onend=function(ev){try{if(oe)oe.call(this,ev)}catch(e){}fin()};
  S.t1=setTimeout(fin,tm.watch); /* onend 唔嚟先放行，寧願跳一句都唔疊聲 */
 }else{
  S.t1=setTimeout(fin,tm.normal);
 }
 return true;
}
function finishVideo(seq){
 /* 片播完先講意思，講完（或看門狗）先出理解題 */
 S.meaning=true;S.i=SC.length-1;S.vidDone=true;
 document.body.classList.remove('i310-playing');
 setCaption(); syncControls();
 function toQuiz(){
  if(seq!==S.seq||!S.on||S.quiz)return;
  S.playing=false;S.quiz=true;S.answered=false;quizBelow();
 }
 function trySay(){
  if(seq!==S.seq||!S.on||S.quiz)return;
  if(!speakLine(pick(SC[SC.length-1],'s'),seq,toQuiz))
   S.t2=setTimeout(trySay,250); /* 等尾句講完，唔截聲 */
 }
 trySay();
}
function onTime(){
 /* 原生 timeupdate（約每秒 4 次）：只對字幕／旁白時間點，零播放干預 */
 if(!S.on||!S.playing||S.quiz)return;
 var v=el('i310Vid'); if(!v)return;
 var t=v.currentTime||0;
 while(S.nextCue<SC.length&&t>=SC[S.nextCue].a-0.02){
  S.i=S.nextCue;S.nextCue++;
  setCaption(); /* 字幕跟時間點換文字，條片照行唔停 */
  speakLine(pick(SC[S.i],''),S.seq,null);
 }
 if(v.ended&&!S.vidDone)finishVideo(S.seq);
}
function onEnded(){
 if(S.on&&S.playing&&!S.quiz&&!S.vidDone)finishVideo(S.seq);
}
function playScene(fromStart){
 var v=el('i310Vid'); if(!v||!READY)return;
 var wasQuiz=S.quiz;
 S.playing=true;S.started=true;S.quiz=false;clearTimers();
 var seq=++S.seq;
 if(fromStart){
  S.i=0;S.nextCue=0;S.meaning=false;S.vidDone=false;S.voiceBusy=false;
  try{v.currentTime=0}catch(e){} /* 只有用戶由頭播先 seek */
 }else if(v.ended||S.meaning){
  finishVideo(seq);return; /* 播完撳繼續唔好由頭重播條片 */
 }
 if(wasQuiz||!el('i310Sub'))sceneBelow(); else {setCaption();syncControls()}
 document.body.classList.add('i310-playing'); /* 底部導航 interval 播放時跳過 */
 var p=null; try{p=v.play()}catch(e){}
 if(p&&p.catch)p.catch(function(){});
 onTime(); /* 第一個時間點（0 秒）即刻出字幕講第一句 */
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
 halt(true);S.i=0;S.on=true;S.started=false;S.quiz=false;S.nextCue=0;S.meaning=false;S.vidDone=false;
 try{if(window.CY)CY._page=null}catch(e){}
 document.body.classList.add('idiom304-on');
 watchZone(); buildPage(); sceneBelow(); loadVid();
};
window.IDIOM310_retry=function(){if(LOAD===3){LOAD=0;READY=false;mountVideo();loadVid()}};
window.IDIOM310_exit=function(){
 halt(true);S.on=false;
 document.body.classList.remove('idiom304-on');
 try{if(S.idx>=0&&window.CY)CY.detail(S.idx);else if(window.CY)CY.open()}catch(e){}
};
window.IDIOM310_toggle=function(){
 if(!S.on||S.quiz||LOAD!==2||!READY)return;
 if(S.playing){halt(true);syncControls()}
 else playScene(!S.started); /* 繼續＝原位照播，唔跳返段頭 */
};
window.IDIOM310_replay=function(){
 if(!S.on||LOAD!==2||!READY)return; halt(true);
 S.i=0;S.quiz=false;S.meaning=false; playScene(true);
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
 return {i:S.i,playing:S.playing,quiz:S.quiz,started:S.started,load:LOAD,ready:READY,
  voiceDone:S.voiceDone,vidDone:S.vidDone,nextCue:S.nextCue,voiceBusy:S.voiceBusy,meaning:S.meaning,time:v?v.currentTime:null,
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
