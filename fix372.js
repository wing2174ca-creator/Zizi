/* 《字字有故事》v3.72 修復整合（2026-12-15 真機問題第1-9項）。次序：B朗讀（先登記 show/say 中央層）→F方向→E共用樣式→C圖卡→A具體版面（最後生效）→G整合遺留小項。唔改資料格式。 */
window.ZZ372=true;

/* ===== B-voice.js ===== */
/* v3.72 子工作B（真機問題第2、9項）：朗讀語言＋離頁停聲。自含 IIFE、idempotent，
   喺 back370 之後載入（fix372）。唔改資料格式、唔改 TTS fallback（淨 set lang 交
   中央 SPK272／系統：粵 zh-HK、國 zh-TW，冇聲重試同橫額照舊）。

   第2項成因：index 中英對照 part 4 包咗中央 say()——EB=1 而 ptr(t) 查到英譯時
   先 _s4(t) 讀中文，跟住即刻 enQ(e)；enQ 直行 SPK272.speak，SPK272 見 speaking/
   pending 就 cancel 上一句，所以中文俾斬走、淨剩英文（enS 本來有 onend 接讀，
   呢個包裝用錯 enQ）。凡經 say() 而文字入到 ptr 嘅都中招，唔止進階偵探
   （聽下個詞／答啱讀詞）同方向小遊戲（到站讀目標字，花／水有譯名先爆）：
   字卡詞語、測驗／氣球／配對單字、小百科學字、唐人街答啱、常識／加拿大
   有譯名嘅句子全部同一判斷。修法唔逐個遊戲打補丁，喺中央 say() 收口：
   (a) EB=1：中英對照只係畫面加英文，say() 一律暫時以 EB=0 行舊鏈（同步還原），
       中文內容跟 VM 讀粵語 zh-HK／國語 zh-TW，唔再自動跟英文。家長單字錄音
       包裝喺舊鏈最外層，照舊優先。明確雙語設計唔郁：字卡 sayB()／口訣自己
       叫 enS() 接讀英文、🔊 英文掣、Phonics／English 區 enQ／spk('en')。
   (b) EB=2：長句照既定規則（ptr 有譯讀英文、冇譯讀中文；各模組 sayText 自己
       揀英文版）；但短中文學習字詞（≤6 個中文字、冇句號類標點、冇英文字母，
       例：小鳥、花、珍珠奶茶、四字成語）保留中文讀音，跟 VM 讀。
   enS() 一併換成有世代守衛嘅版本：舊 chainEn 嘅 onend／計時器喺離頁 cancel
   之後仲會遲到開聲（復活），新版 stopAll 之後舊接讀一律唔出聲。

   第9項：中央 stopAll＋包 show()（全 App 切頁入口；back370 還原、運動／小百科／
   地圖／唐人街 showPage、主頁、家長守衛全部經佢）。
   次序點分「舊頁長朗讀」同「啱啱開始嘅新頁／即時回饋聲」：
   每次撳掣（capture）／popstate 互動世代 +1；每段出聲記低世代同時間。
   show() 時：出聲世代 < 而家世代（即係之後撳過掣先轉頁：返回／主頁／切換項目／
   答題重畫）→ 即停；同世代（偵探答啱先 say 詞再 render、方向到站先讀字再
   render、新頁入場即讀、圖 bundle 遲到重畫同一頁）→ 唔殺。除非畫面身分變咗
   而段聲已過 400ms（計時器自動轉頁，例：方向 1.6 秒後去下一條路）→ 停。
   stopAll：世代守衛 +1、ZZ371_STORY.stop()（逐句高亮唔可以淨 cancel，onend
   會跳下一句）、SPK272.last=null（90ms 延遲／重試回調見 last 唔啱就唔復活）、
   speechSynthesis.cancel()、家長錄音 ZZ371_REC.stop()＋V271 共用播放器＋
   DOM audio/video 全停。開始新朗讀（say/spk/enQ/V26.sayMand）先停高亮，
   SPK272.speak 先停錄音，唔重疊。popstate／pagehide／visibilitychange 隱藏／
   全屏覆蓋頁開關都停。加拿大運動詳情頁加清楚「停止朗讀」掣（show 後注入，
   back370 innerHTML 還原都補得返）。成語動畫 304/310 本身有 watchZone 離頁
   halt，呢度再 cancel 兜底；錄音 rec371 本身包 show 停播放，呢度統一埋 TTS。 */
(function(){
'use strict';
if(typeof window==='undefined'||window.ZZ372_VOICE)return;
function el(i){return document.getElementById(i)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
var epoch=0;                 /* 互動世代：撳掣／popstate +1 */
var gen=0;                   /* 停聲世代：stopAll +1，舊接讀計時器失效 */
var voice=null;              /* {at,epoch,text} 最後一段出聲 */
var lastKey='';
function mark(t){voice={at:Date.now(),epoch:epoch,text:String(t==null?'':t).slice(0,80)}}
function stopStory(){try{if(window.ZZ371_STORY&&ZZ371_STORY.state&&ZZ371_STORY.state().active)ZZ371_STORY.stop()}catch(e){}}
function stopAudio(withVideo){
 try{if(window.ZZ371_REC&&typeof ZZ371_REC.stop==='function')ZZ371_REC.stop()}catch(e){}
 try{var a=window.V271&&V271._aud&&V271._aud();if(a){a.pause();try{a.currentTime=0}catch(e){}a.removeAttribute('src')}}catch(e){}
 try{[].forEach.call(document.querySelectorAll(withVideo?'audio,video':'audio'),function(m){try{m.pause()}catch(e){}})}catch(e){}
}
function stopAll(){
 gen++;
 stopStory();
 try{if(window.SPK272){SPK272.last=null;SPK272.lastEn=null}}catch(e){}
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
 stopAudio(true); /* 離頁先停埋成語影片；新旁白出聲唔可以 pause 條片 */
 voice=null;
}
/* ---- 第2項：中央 say() 語言收口 ---- */
function isZhWord(t){ /* 短中文學習字詞：≤6 中文字、冇英文、冇句子標點 */
 if(typeof t!=='string')return false;
 var s=t.trim();
 if(!s||/[A-Za-z]/.test(s)||/[。！？；：.!?;:]/.test(s))return false;
 var c=s.match(/[㐀-鿿豈-﫿]/g)||[];
 return c.length>0&&c.length<=6;
}
try{
 var _say=window.say;
 if(typeof _say==='function'&&!_say._zz372){
  var wSay=function(t){
   stopStory();mark(t);
   var e=eb();
   if(e===1||(e===2&&isZhWord(t))){
    /* 暫時 EB=0 行舊鏈：跳過 ptr 英譯包裝，其餘（家長錄音、VM 粵／國、
       SPK272）全部照舊；舊鏈同步出聲，還原唔影響已砌好嘅 utterance */
    try{window.EB=0;return _say.apply(this,arguments)}
    finally{try{window.EB=e}catch(x){}}
   }
   return _say.apply(this,arguments);
  };
  wSay._zz372=true;window.say=wSay;
 }
}catch(e){}
try{
 var _spk=window.spk;
 if(typeof _spk==='function'&&!_spk._zz372){
  var wSpk=function(t,l){stopStory();mark(t);return _spk.apply(this,arguments)};
  wSpk._zz372=true;window.spk=wSpk;
 }
}catch(e){}
try{ /* V26.sayMand 直行 SPK272（唔經 say）：停高亮＋登記 */
 if(window.V26&&typeof V26.sayMand==='function'&&!V26.sayMand._zz372){
  var _sm=V26.sayMand;
  var wSm=function(t){stopStory();mark(t);return _sm.apply(this,arguments)};
  wSm._zz372=true;V26.sayMand=wSm;
 }
}catch(e){}
/* enQ／enS：同舊版同聲（en-CA、rate .8、經 SPK272），加停高亮／錄音同世代守衛 */
function enQ372(t){
 if(!window.speechSynthesis||!t)return;
 stopStory();mark(t);
 var u=new SpeechSynthesisUtterance(t);
 u.lang='en-CA';u.rate=.8;u.pitch=1.1;
 if(window.SPK272){SPK272.speak(u);SPK272.lastEn=u}else speechSynthesis.speak(u);
}
function enS372(t){
 if(!window.speechSynthesis||!t)return;
 var u0=window.SPK272&&SPK272.last;
 var ss=window.speechSynthesis;
 if(u0&&!u0._ended272&&(ss.speaking||ss.pending||(voice&&Date.now()-voice.at<500))){
  /* 雙語接讀：等中文 onend（計時器兜底同舊 chainEn）；離頁 stopAll 之後唔復活 */
  var g=gen,done=false;
  var go=function(){if(done)return;done=true;if(g!==gen)return;enQ372(t)};
  var oe=u0.onend;u0.onend=function(ev){try{if(oe)oe.call(u0,ev)}catch(e){}go()};
  var orr=u0.onerror;u0.onerror=function(ev){try{if(orr)orr.call(u0,ev)}catch(e){}
   if(ev&&(ev.error==='canceled'||ev.error==='interrupted')){done=true;return}go()};
  var est=1200+((u0.text||'').length)*260;if(est>6000)est=6000;
  setTimeout(go,est);
  return;
 }
 enQ372(t); /* SPK272.speak 自己會 cancel 講緊嗰句 */
}
try{if(typeof window.enQ==='function'){enQ372._zz372=true;window.enQ=enQ372}}catch(e){}
try{if(typeof window.enS==='function'){enS372._zz372=true;window.enS=enS372}}catch(e){}
try{ /* 任何新 TTS（連故事逐句直行 SPK272）先停錄音，唔重疊；登記世代 */
 if(window.SPK272&&typeof SPK272.speak==='function'&&!SPK272.speak._zz372){
  var _sp=SPK272.speak;
  var wSp=function(u){stopAudio();mark(u&&u.text);return _sp.apply(this,arguments)};
  wSp._zz372=true;SPK272.speak=wSp;
 }
}catch(e){}
/* ---- 第9項：離頁停聲 ---- */
document.addEventListener('click',function(){epoch++},true);
try{document.addEventListener('zz371-audio',function(e){
 if(e&&e.detail&&e.detail.state==='start')mark('家長錄音')})}catch(e){}
function keyOf(id){
 if(id==='home')return 'home';
 var e=el(id);if(!e)return id||'';
 var h=e.querySelector('h1,h2,h3,.bigch,.f363-h');
 var b=e.querySelector('.bar .sub,.bar span');
 return id+':'+(h?(h.textContent||'').replace(/\s+/g,' ').trim().slice(0,80):'')
  +':'+(b?(b.textContent||'').replace(/\s+/g,' ').trim().slice(0,60):'');
}
function maybeStop(id){
 if(!voice)return;
 var k=keyOf(id);
 if(voice.epoch<epoch){stopAll();return}
 if(k!==lastKey&&Date.now()-voice.at>400)stopAll();
}
function scanSports(){ /* 運動詳情：清楚停止掣，喺聽介紹嗰行 */
 try{
  var r=el('sp371root');if(!r||el('zz372stop'))return;
  var intro=r.querySelector('button[onclick*="ZZ371_SPORTS.sayIntro"]');
  if(!intro)return;
  var e=eb();
  var b=document.createElement('button');
  b.className='btn l';b.id='zz372stop';
  b.textContent=e===2?'⏹ Stop':(e===1?'⏹ 停止朗讀 · Stop':'⏹ 停止朗讀');
  b.setAttribute('onclick','ZZ372_VOICE.stop()');
  (intro.parentNode||r).appendChild(b);
 }catch(e){}
}
try{
 var _show=window.show;
 if(typeof _show==='function'&&!_show._zz372){
  var wShow=function(id){
   try{maybeStop(id)}catch(e){}
   var r=_show.apply(this,arguments);
   try{lastKey=keyOf(id);scanSports()}catch(e){}
   return r;
  };
  wShow._zz372=true;window.show=wShow;
 }
}catch(e){}
window.addEventListener('popstate',function(){
 epoch++;
 var t=Date.now();
 /* back370 還原經 show() 已停；呢度兜底（還原失敗／彈窗層），但唔殺還原期間
    啱啱開始嘅新聲（出聲時間 >= popstate） */
 setTimeout(function(){if(voice&&voice.at<t)stopAll()},0);
});
window.addEventListener('pagehide',function(){stopAll()});
document.addEventListener('visibilitychange',function(){if(document.hidden)stopAll()});
try{ /* 全屏覆蓋頁／入口（唔經 show）：撳掣之後開關就停舊聲 */
 var mo=new MutationObserver(function(){
  if(voice&&voice.epoch<epoch)stopAll();scanSports()});
 ['avpage','v271page','v2start'].forEach(function(i){var e=el(i);
  if(e)mo.observe(e,{attributes:true,attributeFilter:['class','style']})});
}catch(e){}
window.ZZ372_VOICE={stop:stopAll,
 _test:{state:function(){return {epoch:epoch,gen:gen,voice:voice,lastKey:lastKey}},
  isZhWord:isZhWord,scanSports:scanSports}};
try{scanSports()}catch(e){}
})();

/* ===== F-direction.js ===== */
/* v3.72 子工作F（真機問題第2項實測時發現）：方向小遊戲題目句與路線不一致。
   自含 IIFE、idempotent，在 back370 之後載入（fix372）。不推送版本號、
   不改星星、進度格式、玩法或難度。

   成因：index 的 dirGame221() 先把八條路線洗牌成 DIRST221.order，
   dirRoute221() 以 routes[order[route]] 取實際路線（起點、步法、目標圖、
   目標字和完成朗讀全部正確）；但 dirRender221() 的題目句卻直接取未洗牌的
   DIR221.sayLines[route] / sayLinesEn[route]。只要洗牌後該位置不是原路線，
   中文和英文題目便會與地圖不一致。真機截圖正是第 2 條路顯示「兔去食草」，
   地圖目標卻是菜。

   修法：在來源收口，不在畫好後修補畫面。V221 已公開 directions() 和
   dirState()；本片段保留原有兩個陣列，只把 0 至 7 每個位置改為即時讀取
   routes[order[i]].say / .say_en。原程式每次繪畫（開始、每一步、答錯提示、
   完成、計時器進入下一條路）都會取得同一條實際路線的題目，因此返回快照
   亦不會保存到錯誤句子。狀態或資料不完整時回退原值。動物、目標圖、步法、
   目標字和完成朗讀原本已同源自 routes[order[route]]，無需另作改動。 */
(function(){
'use strict';
if(typeof window==='undefined'||window.ZZ372_DIRECTION)return;

function install(){
  var V=window.V221;
  if(!V||typeof V.directions!=='function'||typeof V.dirState!=='function')return false;
  var dir;
  try{dir=V.directions();}catch(e){return false;}
  if(!dir||!Array.isArray(dir.routes)||!Array.isArray(dir.sayLines)||
     !Array.isArray(dir.sayLinesEn)||!dir.routes.length)return false;
  if(dir._zz372Direction)return true;

  function bind(lines,field){
    var original=lines.slice();
    dir.routes.forEach(function(_,i){
      Object.defineProperty(lines,i,{
        configurable:true,
        enumerable:true,
        get:function(){
          try{
            var st=V.dirState();
            var routeIndex=st&&Array.isArray(st.order)?st.order[i]:i;
            var route=dir.routes[routeIndex];
            if(route&&typeof route[field]==='string'&&route[field])return route[field];
          }catch(e){}
          return original[i];
        },
        set:function(value){original[i]=value;}
      });
    });
  }

  bind(dir.sayLines,'say');
  bind(dir.sayLinesEn,'say_en');
  Object.defineProperty(dir,'_zz372Direction',{value:true,configurable:true});
  return true;
}

if(!install()){
  /* 正常 fix372 次序下 V221 已存在；這裏只作載入次序兜底，成功或逾時即停。 */
  var tries=0;
  var timer=setInterval(function(){
    tries++;
    if(install()||tries>=100)clearInterval(timer);
  },100);
}
window.ZZ372_DIRECTION={install:install};
})();

/* ===== E-unify.js ===== */
/* 《字字有故事》fix372 子工作 E：舊版面內頁共用版型統一（2026-12-15）
   做法：唔逐頁重寫、唔改功能／進度／星星／資料格式。舊內頁（#sj 科目、
   #hy 常識、#fm 小肌肉、#nw 幼稚園、#v2zone 舊功能頁、#detail、#quiz、
   #gm 遊戲、#zf、#stk、#write、#parent、#avpage）全部共用同一批舊
   基礎類別：.tabs/.tab 分頁、.btn 按鈕、.cell/.grid 卡片、.bar 標題列、
   .big 大卡、.story/.warn 內容卡、.opt/.nopt/.mb 選項、h2/h3.sec/.sub。
   本層將呢批基礎類別統一到重整版規格（奶油底、圓角 22 大卡、陰影、
   間距、字級、觸控尺寸），加兩個必要嘅 DOM 整理：
   (1) 中英對照重複圖示去重（「🎯 挑戰 · 🎯 Challenge」只留第一個；
       只掂按鈕同標題嘅文字節點，唔掂字卡／選項／遊戲內容，星星數目、
       數數圖唔會俾人食咗）；
   (2) 科目頁級別列同活動入口加類別標記，俾樣式排成兩欄膠囊同白卡。
   圖片：本層唔加圖（子工作 C 負責），但樣式容納大圖卡——按鈕／入口卡
   入面嘅插圖全闊顯示、唔夾細、唔遮字。列印樣式完全唔掂（全部
   @media screen）。描紅畫布、遊戲棋盤、字形格本身保留，只統一外框、
   標題同按鈕。今日課堂橫額／安全頁圖卡／步驟圖／成語列表／朗讀由
   其他子工作負責，本層唔重複改嗰啲具體頁，共用樣式同佢哋兼容。 */
(function(){
'use strict';
if(window.__E372)return;window.__E372=true;
try{
 var st=document.createElement('style');st.id='e372css';
 st.textContent='@media screen{'
 /* 奶油底（規格漸變；深色模式保留原底色） */
 +'body{background:linear-gradient(180deg,#ffe9cf 0,var(--bg) 340px)}'
 +'@media(prefers-color-scheme:dark){body{background:var(--bg)}}'
 /* 標題與說明 */
 +'h2{font-size:26px;font-weight:900;color:var(--ink);margin:10px 0 6px;line-height:1.3}'
 +'.sec{font-size:19px;font-weight:900;color:var(--ink);margin:20px 0 10px;line-height:1.35}'
 +'.sub{font-size:14px;line-height:1.55}'
 /* 標題列／返回列：換行唔擠，返回做新版膠囊 */
 +'.bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:4px 0 12px}'
 +'.bar>.btn{min-height:52px;border-radius:999px;padding:6px 18px;margin:0;font-size:15px;font-weight:800}'
 +'.bar>.sub{margin:0}'
 /* 舊分頁：唔再橫向捲動裁字，換行排齊、觸控夠大（真機數學頁主因） */
 +'.tabs{display:flex;flex-wrap:wrap;overflow-x:visible;gap:8px;margin:8px 0 14px}'
 +'.tab{flex:1 1 auto;max-width:100%;box-sizing:border-box;min-height:46px;padding:8px 14px;'
 +'border-radius:999px;font-size:15px;font-weight:800;color:var(--ink);line-height:1.25;'
 +'white-space:normal;text-align:center;cursor:pointer}'
 +'.tab.on{color:#fff;box-shadow:0 4px 10px rgba(155,95,43,.22)}'
 +'@media(max-width:639px){.tabs{display:grid;grid-template-columns:repeat(2,1fr)}}'
 /* 共用按鈕：新版主掣尺寸；唔溢出、唔裁字 */
 +'.btn{box-sizing:border-box;max-width:100%;min-height:54px;border-radius:16px;'
 +'padding:10px 18px;font-weight:900;line-height:1.3;white-space:normal;cursor:pointer;'
 +'-webkit-tap-highlight-color:transparent}'
 +'.btn:not(.l){box-shadow:0 4px 10px rgba(155,95,43,.18)}'
 +'.btn:active,.tab:active,.cell:active{transform:scale(.98)}'
 /* 一行多掣（遊戲入口、上一個下一個、寫字控制）：等寬換行，唔再逐行堆 */
 +'p:has(>.btn+.btn){display:flex;flex-wrap:wrap;gap:10px;align-items:stretch}'
 +'p:has(>.btn+.btn)>.btn{flex:1 1 42%;margin:0}'
 /* 科目頁級別：兩欄膠囊（同新版 .u371-chip 一致），唔再四行堆疊 */
 +'.e372-levels{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:12px 0}'
 +'.e372-levels>.btn{min-height:56px;border-radius:999px;padding:8px 12px;margin:0;'
 +'font-size:16px;font-weight:800;line-height:1.25}'
 /* 內容入口白卡：故事／童謠／短句列表、幼稚園活動、科目活動入口。
    主行動（挑戰、青色 .g、朗讀）保留實色，唔扮入口卡。 */
 +'.e372-entry,#nw .btn.wide,#v2zone p>.btn:not(.l):not(.g):not(.zz371-read):only-child{'
 +'display:block;width:100%;text-align:left;background:var(--card);color:var(--ink);'
 +'border:2px solid var(--line);border-radius:20px;min-height:64px;padding:14px 18px;'
 +'margin:10px 0;font-size:18px;font-weight:900;box-shadow:0 5px 14px rgba(155,95,43,.14)}'
 +'#sj>.btn:not(.e372-entry){display:block;width:100%;margin:12px 0}'
 /* 大圖卡容納（子工作 C 補圖）：入口／按鈕內插圖全闊、唔夾細、唔遮字 */
 +'.btn>img:not(.ceimg),.u371-btn>img:not(.ceimg){display:block;width:100%;height:auto;'
 +'max-height:none;object-fit:cover;border-radius:14px;margin:0 0 10px}'
 +'.btn:has(>img:not(.ceimg)),.u371-btn:has(>img:not(.ceimg)){height:auto;white-space:normal}'
 /* 卡片與格 */
 +'.grid{gap:12px}'
 +'.cell{border-radius:22px;padding:12px 6px;box-shadow:0 5px 14px rgba(155,95,43,.12);'
 +'cursor:pointer;-webkit-tap-highlight-color:transparent}'
 +'.grid .cell .tileimg{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;display:block;border-radius:14px}'
 +'.cell .e .ceimg{width:48px;height:48px}'
 +'@media(max-width:639px){#hy>.grid,#fm .grid{grid-template-columns:repeat(2,1fr)}}'
 +'.stk{border-radius:22px}'
 +'.big{border-radius:24px;padding:18px 14px;box-shadow:0 5px 14px rgba(155,95,43,.14);margin:12px 0}'
 +'.story{border-radius:20px;padding:14px 16px;margin:12px 0;box-shadow:0 3px 10px rgba(155,95,43,.08);line-height:1.65}'
 +'.warn{border-radius:20px;padding:12px 16px;margin:12px 0;line-height:1.6}'
 +'.chip{border-radius:14px}'
 /* 遊戲選項／棋盤外框（棋盤本身唔改玩法同尺寸邏輯） */
 +'.opt,#nw .nopt{border-radius:20px;box-shadow:0 3px 10px rgba(155,95,43,.10);cursor:pointer}'
 +'.mb{border-radius:18px;cursor:pointer}'
 +'.opts{gap:12px}'
 /* 舊表單控件 */
 +'input[type="text"],input[type="search"],input[type="number"],input:not([type]),select,textarea{'
 +'min-height:50px;font:inherit;font-size:16px;border:2px solid var(--line);border-radius:14px;'
 +'background:var(--card);color:var(--ink);padding:8px 12px;max-width:100%;box-sizing:border-box}'
 /* 家長舊內頁：青色主掣、密度稍鬆（家長觸控 48 起） */
 +'#parent .btn{min-height:50px}'
 +'#parent .btn:not(.l){background:#1f7a6d;box-shadow:0 4px 10px rgba(20,89,79,.18)}'
 +'#parent .bar>.btn{min-height:52px}'
 +'#parent .story{margin:12px 0}'
 /* 造型舊頁分頁 */
 +'.avtabs{gap:8px}.avtab{min-height:48px;border-radius:999px;font-weight:800}'
 /* 固定底部導覽唔好俾共用按鈕尺寸撐高 */
 +'#v231nav .btn{min-height:46px;box-shadow:none}'
 +'.e372-en{display:block;color:var(--acc2);font-size:.88em;font-weight:400;line-height:1.35}'
 /* 分頁頁浮動頭像遮分頁（unify371 已處理幼稚園／常識，補科目／小肌肉） */
 +'body:has(#sj:not(.hide)>.tabs) #avcorner,body:has(#fm:not(.hide)>.tabs) #avcorner{display:none!important}'
 +'}';
 document.head.appendChild(st);
}catch(e){}

/* ---------- DOM 整理（idempotent，MutationObserver 防抖） ---------- */
var EM=/(?:\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic}️?)*|[←-↓↺☆★]) ?/gu;
function dedupe(el){
 var full=el.textContent||'';
 if(el.tagName!=='H2'&&el.tagName!=='H3'&&full.indexOf('·')<0&&full.indexOf('/')<0)return;
 var seen={},nodes=[],w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
 while(w.nextNode())nodes.push(w.currentNode);
 var out=nodes.map(function(n){
  return n.nodeValue.replace(EM,function(m){
   var k=m.trim();if(!k)return m;
   if(seen[k])return '';seen[k]=1;return m})});
 if(!out.some(function(v,i){return v!==nodes[i].nodeValue}))return;
 /* 圖示同中文之間唔留空格：學習區補譯層（applyZone215 全串字典、
    V222 前綴加空格規則）每次 DOM 變動都拆走自己嘅英文 span 再加返，
    有空格（連不換行空格都係 \s）會再中規則、重複圖示返嚟；
    冇空格兩層都查唔到（實測故事列表）。 */
 for(var i=0;i<out.length;i++){
  var v2=out[i].replace(/^(\s*(?:\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic}️?)*|[←-↓↺☆★])) /u,'$1');
  if(v2!==out[i]){out[i]=v2;break}}
 nodes.forEach(function(n,i){
  /* 換新文字節點而唔改舊節點：舊中英裝飾層用 WeakMap 記住舊節點原文，
     改舊節點會俾佢 150ms 後還原（連重複圖示）再同本層循環；新節點係
     已合併嘅中英文字，字典查唔到，唔會再加（實測）。 */
  if(out[i]!==n.nodeValue&&n.parentNode)n.parentNode.replaceChild(document.createTextNode(out[i]),n)});
 /* 英文 span 換克隆：補譯層記住自己加嘅 span，下次變動會拆走再加；
    中文已查唔到字典就唔會加返，唔克隆就會冇咗英文（實測故事列表）；.pen 會俾 decP 成批清走，換本層類別 */
 el.querySelectorAll('span').forEach(function(sp){
  if(!sp.parentNode)return;var c=sp.cloneNode(true);
  if(c.classList&&c.classList.contains('pen')){c.classList.remove('pen');c.classList.add('e372-en')}
  sp.parentNode.replaceChild(c,sp)});
}
function tidy(){
 try{
  document.querySelectorAll('.tab,.btn,h2,h3.sec').forEach(dedupe);
  var sj=document.getElementById('sj');
  if(sj){
   sj.querySelectorAll('div').forEach(function(d){
    if(d.children.length&&[...d.children].every(function(c){
      return c.tagName==='BUTTON'&&/SJ\.lv=/.test(c.getAttribute('onclick')||'')}))
     d.classList.add('e372-levels')});
   /* 科目活動入口（十格板／小六／曲奇／賽跑／英文生字等）做白卡；
      挑戰 sjS 係主行動，保留橙色；返回／青色唔掂 */
   sj.querySelectorAll('button.btn:not(.l):not(.g)').forEach(function(b){
    var oc=b.getAttribute('onclick')||'';
    if(/^(V221\.tenFrame|MTH6_menu|CK285_open|RACE290_open|EN2_M|EN2_P|V221\.phonics)/.test(oc))
     b.classList.add('e372-entry')});
  }
 }catch(e){}
}
var t=0;
/* 節流唔用防抖：App 有計時器頻密改 DOM，防抖會俾人餓死永遠唔行（實測） */
function soon(){if(t)return;t=setTimeout(function(){t=0;tidy()},80)}
/* characterData 都要睇：中英對照裝飾層會喺之後改文字節點補英文（連圖示） */
try{new MutationObserver(soon).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){}
tidy();setTimeout(tidy,400);
})();

/* ===== C-cards.js ===== */
/* 《字字有故事》fix372 子工作 C（2026-12-15）：第 3/8 項圖卡。
   兒童分類頁、主題頁、內容列表每張內容卡補與內容相符的繪本插圖；
   大部分重用現有合格圖（縮圖版版本化圖包，按需載入）、字卡主圖
   （cePic 原系統）與成語現有 idioms365 66 圖；只有真正缺圖的
   山羊、雪糕、皇后、客貨車、蜘蛛、黑綿羊、蚊帳、鳥巢、獅子、暖包
   是新補畫。只在畫面出現相關按鈕時才載入對應圖包，不拖慢首次載入；
   圖包失敗時保留完整文字卡。自含 IIFE、idempotent，不改玩法、
   進度、星星、PIN、錄音或資料格式。 */
(function(){
'use strict';
if(window.__C372)return;window.__C372=true;
var PACKS={safety:'fix372-safety-img.json',story:'fix372-story-img.json',
 act:'fix372-act-img.json',en:'fix372-en-img.json',idiom:'idioms365-img.json'};
var cache={},pending={};
function load(p){
 if(cache[p])return Promise.resolve(cache[p]);
 if(pending[p])return pending[p];
 pending[p]=fetch(PACKS[p]).then(function(r){if(!r.ok)throw 0;return r.json()})
  .then(function(j){cache[p]=j;return j})
  .catch(function(){cache[p]={};return {}});
 return pending[p];
}
try{
 var st=document.createElement('style');st.id='c372css';
 st.textContent='@media screen{'
 +'.c372-img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:14px;margin:0 0 8px;background:#f3e3cb}'
 +'.c372-idiom .c372-img{aspect-ratio:1!important;object-fit:contain!important}' /* v178：成語縮圖正方形完整顯示，不再 4:3 裁走頭腳（舊圖近正方形，只留極窄邊） */
 +'.c372-ce{display:block;font-size:0;line-height:0;margin:0 0 8px}'
 +'.c372-ce img{display:block;width:100%!important;height:auto!important;aspect-ratio:4/3;object-fit:cover;border-radius:14px;background:#f3e3cb}'
 +'.c372-card{background:var(--card)!important;color:var(--ink)!important;border:2px solid var(--line)!important;'
 +'border-radius:20px!important;padding:10px!important;text-align:left!important;white-space:normal!important;'
 +'box-shadow:0 5px 14px rgba(155,95,43,.14);font-weight:900;box-sizing:border-box;height:auto!important;min-height:0!important}'
 +'.c372-grid{display:inline-block!important;width:calc(50% - 8px)!important;vertical-align:top;margin:5px 4px!important;font-size:16px!important}'
 +'.c372-big{display:block!important;width:100%!important;margin:12px 0!important;font-size:19px!important}'
 +'p.c372-p{display:inline!important;margin:0!important;padding:0!important}'
 +'.c372-card .e{display:none!important}'
 +'.cell.c372-cell{padding:8px 6px!important}'
 +'.cell.c372-cell .c372-img,.cell.c372-cell .c372-ce img{border-radius:12px}'
 +'.c372-swatch{display:block;width:100%;aspect-ratio:4/3;border-radius:12px;margin:0 0 8px;border:2px solid var(--line);box-sizing:border-box}'
 +'.c372-diamond{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:4/3;margin:0 0 8px}'
 +'.c372-diamond i{display:block;width:46%;aspect-ratio:1;background:linear-gradient(135deg,#ffb347,#f07818);transform:rotate(45deg);border-radius:8px}'
 +'body:has(.c372-idiom) #avcorner{display:none!important}'
 +'.dirgrid-cell{overflow:hidden;padding:0}'
 +'.dirgrid-cell .c372-dir{display:block;width:100%;height:100%;object-fit:cover}'
 +'.stk .c372-ce{width:82%;margin:0 0 2px}'
 +'.stk .c372-ce img{aspect-ratio:1;border-radius:12px}'
 +'.c372-scene{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:16px;margin:0 0 10px}'
 +'@media(min-width:700px){.c372-grid{width:calc(33.333% - 8px)!important}.c372-big{max-width:560px}}'
 +'}';
 document.head.appendChild(st);
}catch(e){}

/* 圖已上卡後才移除標題裏代圖用的表情符號（保留 ✅ ✓ ▶ ← →）；
   換新文字節點，避免中英裝飾層按舊節點還原（同子工作 E 實測做法）。 */
var EM=/(?:\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic}️?)*)/gu;
function stripEmoji(el){
 var nodes=[],w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
 while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(function(n){
  var v=n.nodeValue.replace(EM,function(m){return /[✅✓⭐]/.test(m)?m:''}).replace(/ {2,}/g,' ');
  if(v!==n.nodeValue&&n.parentNode)n.parentNode.replaceChild(document.createTextNode(v),n);
 });
}
function frame(el,mode){
 if(mode==='cell'){el.classList.add('c372-cell');return}
 el.classList.add('c372-card',mode==='big'?'c372-big':'c372-grid');
 var p=el.parentElement;
 if(mode!=='big'&&p&&p.tagName==='P'&&p.children.length===1)p.classList.add('c372-p');
}
function ceNode(ch){
 try{
  var d=(window.D||[]).find(function(x){return x.c===ch});
  if(!d||typeof cePic!=='function')return null;
  var s=document.createElement('span');s.className='c372-ce';s.innerHTML=cePic(d.e);
  return s;
 }catch(e){return null}
}
/* key 可為圖包鍵、'ce:字'（字卡主圖）或 'color:#hex' */
function decorate(el,pack,key,mode){
 if(!el||!key||el.dataset.c372)return;
 el.dataset.c372=key;
 if(key.indexOf('ce:')===0){
  var n=ceNode(key.slice(3));
  if(!n){el.dataset.c372='';return}
  frame(el,mode);el.insertBefore(n,el.firstChild);return;
 }
 if(key.indexOf('color:')===0){
  var s=document.createElement('span');s.className='c372-swatch';
  s.style.background=key.slice(6);frame(el,mode);
  el.insertBefore(s,el.firstChild);stripEmoji(el);return;
 }
 load(pack).then(function(j){
  var v=j&&j[key];
  if(!v||!el.isConnected)return; /* 失敗：完整文字卡保留 */
  if(el.querySelector('.c372-img'))return;
  var im=document.createElement('img');im.className='c372-img';im.alt='';im.src=v;
  frame(el,mode);el.insertBefore(im,el.firstChild);stripEmoji(el);
 });
}

var STORIES=['sunrise','parents','rainbow','catH','rain','flower','goSchool','share1',
 'rainDay','snowfall','park','catB','ce:風','rainD','everyone','ce:海','goose','showTell',
 'winter','market','ce:皇','nest','helpMe','picnic','bus','forest'];
var SONGS26=['moonS','fruit','star','ce:虎','playTogether'];
var SONGS230=['star','ce:船','spider','farm','blacksheep','ce:羊','lake','ce:菊','ce:羊',
 'net','moonB','rainDay','ce:蟲','ce:雞','ce:懶'];
var READING=['sun','catH','rainbow','tenframe','mama','recess','lunch','paint','park',
 'share2','rain','gift'];
var TOPIC={dress:'parka',vocab:'backpack',phrase:'actTalk',safety:'trusted',recycle:'actSort',
 food:'fruit',emo:'happy',calm:'breath',share:'share1',help:'helper',move:'actFollow',
 mix:'paint',draw:'pencil',rhythm:'rhythm',rhyme:'rhymeWash',weather:'clouds',
 season:'seasonsS',animal:'bear',plant:'flower',float:'float',magnet:'magnet',
 measure:'giraffe',calendar:'calendar',coins:'coin',graph:'banana',story:'storiesDoor',
 name:'write',listen:'listenDoor',fest:'fest',school:'school',wildlife:'deerWild',
 anthem:'anthem',senses:'hand',body:'body',community:'supermarket',transport:'transport',
 family:'parents'};
var CU={mood:'mood',breath:'breath',move:'actFollow',mix:'paint',mixc:'rainbow',
 draw:'pencil',rhythm:'rhythm',cal:'calendar',coins:'coin',pay:'supermarket',
 name:'write',lyrics:'lyrics'};
var WINTER={'雪褸':'parka','雪褲':'snowpants','雪靴':'snowboots','冷帽':'toque',
 '手套':'mittens','頸巾':'scarf','面罩':'winter3','暖包':'warmers'};
var LETTER={A:'apple',B:'ball',C:'cat',D:'dog',E:'egg',F:'fishF',G:'goat',H:'hat',
 I:'icecream',J:'ce:蜜',K:'ce:風',L:'lion',M:'moonS',N:'nose',O:'orange',P:'pig',
 Q:'queen',R:'rabbitH',S:'sun',T:'ce:虎',U:'umbrella',V:'van',W:'ce:錶',X:'fox',
 Y:'color:#f7c948',Z:'ce:斑'};
var WORD={'maple leaf':'maple',apple:'apple',cat:'cat',dog:'dog',sun:'sun',ball:'ball',
 fish:'fishF',egg:'egg',pig:'pig',bus:'bus',car:'car',cup:'cup',book:'book',tree:'tree',
 star:'star',moon:'moonS',hand:'hand',snow:'snowfall',banana:'banana',flower:'flower',
 house:'home',duck:'ce:鴨',cow:'cow',shoe:'ce:鞋',bed:'ce:床',water:'water',
 hockey:'hockey',beaver:'beaver',canoe:'ce:船',rabbit:'rabbitH',tiger:'ce:虎',
 orange:'orange',chicken:'ce:雞',elephant:'elephant',rainbow:'rainbow',school:'school',
 umbrella:'umbrella',fall:'fall',winter:'winter',spring:'spring',summer:'summer',
 bear:'bear',happy:'happy',sad:'sad',angry:'angry',tired:'tired',
 red:'color:#e23b3b',blue:'color:#2f6fd0',green:'color:#2e9e57',yellow:'color:#f7c948',
 purple:'color:#7a4fc0',black:'color:#2b2b2b',white:'color:#ffffff',brown:'color:#8a5a33'};
var SENT=['me','book','gift','actFollow','backpack','market'];

function byOnclick(el,oc){
 var m;
 if((m=oc.match(/^ZZ371\.go\('(\w+)'\)$/))){
  var z={safetyWild:['safety','wildDog','big'],safetySchool:['safety','trusted','big'],
   rhymesA:['story','rhymesDoor','big'],rhymesB:['story','music','big'],
   talkWild:['safety','bearWild','big'],talkSafety:['safety','crossing','big']}[m[1]];
  if(z)decorate(el,z[0],z[1],z[2]);return !!z;
 }
 if((m=oc.match(/^V220\.openStory\((\d+)\)$/))){decorate(el,'story',STORIES[+m[1]],'grid');return true}
 if((m=oc.match(/^V26\.songPage\((\d+)\)$/))){decorate(el,'story',SONGS26[+m[1]],'grid');return true}
 if((m=oc.match(/^V230\.song\((\d+)\)$/))){decorate(el,'story',SONGS230[+m[1]],'grid');return true}
 if((m=oc.match(/^V26\.readPassage\((\d+)\)$/))){decorate(el,'story',READING[+m[1]],'grid');return true}
 if(oc==='V230.rhymes()'){decorate(el,'story','music','grid');return true}
 if((m=oc.match(/^V221\.safetyCards\((\d+)\)$/))){
  decorate(el,'safety',['lost','unhappy','dontgo','saywho'][+m[1]],'grid');return true}
 if((m=oc.match(/^EN2_P\((\d+)\)$/))){decorate(el,'en',SENT[+m[1]],'grid');return true}
 if((m=oc.match(/^say\('(.+)'\)$/))&&WINTER[m[1]]){decorate(el,'act',WINTER[m[1]],'grid');return true}
 if((m=oc.match(/^NW\.cards\('(\w+)',/))){decorate(el,'act',TOPIC[m[1]]||'actLearn','grid');return true}
 if((m=oc.match(/^NW\.qz\('(\w+)','(\w+)'\)$/))){
  decorate(el,'act',m[2]==='tf'?'sayNo':m[2]==='s'?(TOPIC[m[1]]&&/float|magnet|recycle/.test(m[1])?TOPIC[m[1]]:'actSort'):'actQuiz','grid');return true}
 if((m=oc.match(/^NW\.od\('(\w+)'\)$/))){decorate(el,'act','actOrder','grid');return true}
 if((m=oc.match(/^NW\.cu\('(\w+)','(\w+)'\)$/))){decorate(el,'act',CU[m[2]]||TOPIC[m[1]]||'actLearn','grid');return true}
 if((m=oc.match(/^V221\.topicCards\('(\w+)',/))){decorate(el,'act',TOPIC[m[1]]||'actLearn','grid');return true}
 if(/^V221\.topicParent\(/.test(oc)){decorate(el,'act','parents','grid');return true}
 var F={
  'V220.wildCards(0)':['safety','deerWild'],'V220.wildPets()':['safety','petCat'],
  'V220.wildParent()':['safety','parents'],'V221.safetyTalk()':['safety','crossing'],
  'V221.safetyParent()':['safety','parents'],
  'V212.schoolCards(0)':['act','school'],'V212.schoolOrder()':['act','actOrder'],
  'V212.schoolTalk()':['act','actTalk'],
  'V221.senseGame()':['act','nose'],'V221.bodyGame()':['act','hand'],
  'V221.bodySong()':['act','rhymeFingers'],'V221.commGame()':['act','helper'],
  'V221.transTalk()':['act','bus'],'V221.transCmp()':['act','trainP'],
  'V221.famTree()':['act','parents'],
  'zH()':['act','workshop'],'zZ()':['act','write'],'zX()':['act','actQuiz'],'zJ()':['act','key'],
  'V26.wordGame()':['act','wordsDoor'],'V26.measGame()':['act','ruler'],
  'V221.phonLetters(0)':['act','englishDoor'],'V221.phonInit()':['act','listenDoor'],
  'V221.phonCvc()':['act','blocksDoor'],
  'FEAT363.makeBook()':['story','bookcover','big'],
  'V221.tenFrame()':['act','tenframe'],'MTH6_menu()':['act','mth6'],
  'CK285_open()':['act','cookies'],'RACE290_open()':['act','race'],
  'EN2_M()':['act','vocabDoor'],'V222.startReview()':['act','review'],
  "NW.go('rhyme')":['act','rhymeFingers']}[oc];
 if(F){decorate(el,F[0],F[1],F[2]||'grid');return true}
 if(/^V220\.wildTalk\(/.test(oc)){decorate(el,'safety','bearWild','grid');return true}
 if(/^fmTrace\(/.test(oc)){decorate(el,'act','pencil','grid');return true}
 if(/^fmDots\(/.test(oc)){decorate(el,'act','bubbles','grid');return true}
 if(/^fmSort\(/.test(oc)){decorate(el,'act','beans','grid');return true}
 if(/^(hyDo|fmDo)\(/.test(oc)){var _r=el.closest('#hy,#fm');if(_r&&_r.querySelector('.stage'))return true;decorate(el,'act','actFollow','grid');return true}
 if(/^hyPlay\(/.test(oc)){decorate(el,'act','storyE','grid');return true}
 if(/^hyG\(/.test(oc)){decorate(el,'act','actOrder','grid');return true}
 if(oc==='V221.dirGame()'){decorate(el,'act','direction','big');return true}
 return false;
}

function idioms(){
 var els=[...document.querySelectorAll('button,[onclick]')].filter(function(e){
  return /^CY\.(level|detail)\(/.test(e.getAttribute('onclick')||'')&&!e.dataset.c372&&e.getClientRects().length&&!e.closest('.bar')}); /* v169：詳情頂欄返回掣同為 CY.level，不可插大縮圖 */
 if(!els.length)return;
 /* v169：舊 66 用 idioms365 包，新 48 用 idioms385 共用載入器（重試＋冷卻）；只載畫面需要的包 */
 var targets=[];
 els.forEach(function(el){
  var oc=el.getAttribute('onclick')||'',m,idx=null,mode='grid';
  try{
   if((m=oc.match(/^CY\.detail\((\d+)\)$/)))idx=+m[1];
   else if((m=oc.match(/^CY\.level\('(\w+)'\)$/))){idx=CYbyLevel(m[1])[0];mode='cell'}
   var it=window.CY_DATA&&CY_DATA[idx]; if(!it)return;
   var nslug=window.IDIOMS385&&IDIOMS385.map[it.idiom];
   var slug=nslug||(window.ID365&&ID365._test&&ID365._test.map[it.idiom]);
   if(slug)targets.push({el:el,slug:slug,mode:mode,isNew:!!nslug});
  }catch(e){}
 });
 function apply(list,j){
  if(!j)return;
  list.forEach(function(x){
   var el=x.el; if(el.dataset.c372||!el.isConnected)return;
   var v=j[x.slug]; if(!v)return; /* 失敗保留完整文字卡 */
   el.dataset.c372='idiom:'+x.slug;el.classList.add('c372-idiom');
   var im=document.createElement('img');im.className='c372-img';im.alt='';
   im.src=v.indexOf('data:')===0?v:'data:image/webp;base64,'+v;
   frame(el,x.mode);el.insertBefore(im,el.firstChild);stripEmoji(el);
  });
 }
 var olds=targets.filter(function(x){return !x.isNew}),news=targets.filter(function(x){return x.isNew});
 if(olds.length)load('idiom').then(function(j){apply(olds,j)});
 if(news.length&&window.IDIOMS385)IDIOMS385.load().then(function(j){apply(news,j)});
}

function english(){
 document.querySelectorAll('#sj .cell').forEach(function(el){
  if(el.dataset.c372||el.querySelector('img')||!el.getClientRects().length)return;
  var t=el.textContent.trim().replace(/\s+/g,' ');
  if(t.indexOf('菱形')>=0){
   el.dataset.c372='diamond';var s=document.createElement('span');
   s.className='c372-diamond';s.innerHTML='<i></i>';frame(el,'cell');
   el.insertBefore(s,el.firstChild);stripEmoji(el);return;
  }
  var m=t.match(/^([A-Z])[a-z](?![a-z])/);
  if(m&&LETTER[m[1]]&&/^[A-Z][a-z]/.test(t)&&t.length<=6){decorate(el,'en',LETTER[m[1]],'cell');return}
  var keys=Object.keys(WORD).sort(function(a,b){return b.length-a.length});
  for(var i=0;i<keys.length;i++){
   if(t.toLowerCase().indexOf(keys[i])>=0&&(t.length<=keys[i].length+4)){
    decorate(el,'en',WORD[keys[i]],'cell');return}
  }
 });
}

function stickers(){
 document.querySelectorAll('.stk:not(.lock)').forEach(function(el){
  if(el.dataset.c372||!el.getClientRects().length)return;
  var c=el.querySelector('.c'),ch=c&&c.textContent.trim();
  if(!ch)return;
  el.dataset.c372='stk:'+ch;
  var e=el.querySelector('.e');
  if(ch.length>1){ /* 主題貼紙：按主題名對返主題圖 */
   var key=null;
   try{var T=V212.topics();Object.keys(T).forEach(function(k){if(T[k]&&(T[k].n===ch||T[k].en===ch))key=TOPIC[k]})}catch(x){}
   if(key){load('act').then(function(j){if(!j[key]||!el.isConnected)return;
     if(e)e.style.display='none';var im=document.createElement('img');
     im.className='c372-img';im.style.aspectRatio='1';im.alt='';im.src=j[key];
     el.insertBefore(im,el.firstChild)});return}
   ch=ch[0];
  }
  var n=ceNode(ch);if(!n)return;
  if(e)e.style.display='none';
  el.insertBefore(n,el.firstChild);
 });
}

function mapButtons(){
 document.querySelectorAll('button.btn').forEach(function(el){
  var oc=el.getAttribute('onclick')||'';
  if(el.dataset.c372||!/^FEAT363\.station\(/.test(oc))return;
  var node=[...document.querySelectorAll('.f363-node')].find(function(n){
   return n.getAttribute('onclick')===oc});
  var src=node&&node.querySelector('img')&&node.querySelector('img').src;
  if(!src)return;
  el.dataset.c372='map';var im=document.createElement('img');
  im.className='c372-img';im.alt='';im.src=src;frame(el,'grid');
  el.insertBefore(im,el.firstChild);
 });
}

/* 方向小遊戲：格仔約 67px，插圖縮圖可行；只換兔與目標圖，
   不改玩法、格仔大小、路線或題目（題目一致性由子工作 F 處理）。 */
var DIR={'🐰':'rabbitH','🌸':'flower','🌱':'sprout','🥬':'broccoli','🍎':'apple','💧':'water'};
function direction(){
 document.querySelectorAll('.dirgrid-cell').forEach(function(el){
  var t=el.textContent.trim(),key=DIR[t];
  if(!key||el.dataset.c372)return;
  el.dataset.c372=key;
  load('act').then(function(j){
   if(!j[key]||!el.isConnected||el.textContent.trim()!==t)return;
   el.innerHTML='';var im=document.createElement('img');
   im.className='c372-dir';im.alt=t;im.src=j[key];el.appendChild(im);
  });
 });
}

/* 情境對話題目頁：頁面情境圖按題目主體揀，不配選項、不洩露答案。 */
function talkScene(){
 document.querySelectorAll('#nw .big').forEach(function(big){
  if(big.dataset.c372scene||big.querySelector('img'))return;
  var root=big.closest('#nw');
  var ans=root&&[...root.querySelectorAll('button')].some(function(b){
   return /TalkAns|talkAns/.test(b.getAttribute('onclick')||'')});
  if(!ans)return;
  var t=big.textContent;
  var key=/熊/.test(t)?'bearWild':/鹿/.test(t)?'deerWild':/貓/.test(t)?'petCat':
   /狗/.test(t)?'wildDog':/鵝|雁/.test(t)?'gooseWild':/馬路|過路/.test(t)?'crossing':
   /唔見|找不到|迷路/.test(t)?'lost':'trusted';
  big.dataset.c372scene=key;
  load('safety').then(function(j){
   if(!j[key]||!big.isConnected||big.querySelector('.c372-scene'))return;
   var im=document.createElement('img');im.className='c372-scene';im.alt='';im.src=j[key];
   big.insertBefore(im,big.firstChild);
  });
 });
}

function vis(e){return !!(e.getClientRects&&e.getClientRects().length)}
function scan(){
 try{
  document.querySelectorAll('button,[onclick]').forEach(function(el){
   if(el.dataset.c372||el.querySelector('button')||!vis(el)||el.closest('.bar,.u371-bar'))return; /* G: 返回列唔做圖卡 */
   var oc=el.getAttribute('onclick')||'';
   if(oc)byOnclick(el,oc);
  });
  idioms();english();stickers();mapButtons();direction();talkScene();
 }catch(e){}
}
var t=0;
function soon(){if(t)return;t=setTimeout(function(){t=0;scan()},120)}
try{new MutationObserver(soon).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']})}catch(e){}
scan();setTimeout(scan,500);
window.ZZ372_CARDS={scan:scan,_test:{STORIES:STORIES,SONGS26:SONGS26,SONGS230:SONGS230,
 READING:READING,TOPIC:TOPIC,LETTER:LETTER,WORD:WORD,DIR:DIR}};
})();

/* ===== A-layout.js ===== */
/* 《字字有故事》fix372 片段 A：版面三項（2026-12-15 真機問題清單第 1／4／5 項）
   1 今日課堂步驟橫額：原本 #v267bar 一行 flex，標題同兩掣 white-space:nowrap，
     中英對照時三者已經寬過手機，步驟 span（flex:1;min-width:0）被擠到 0px
     逐字直排（實測 390px：橫額高 400px、步驟闊 0px、「退出」右邊去到 458px），
     而 body 留白寫死 52px／unify 88px，內容照被遮。修法：橫額改兩行可換行
     版面（標題＋退出／步驟＋下一步），留白按橫額實際高度計；離開課堂去主頁
     或區頁（例如撳底部主頁／返回，唔係撳「退出」）就正式 V267.exit() 移除橫額。
   4 頂部列「Back」重複：unify371 bar() 本身已有「返回 · Back」，舊裝飾層
     applyZone215（#v2zone 白名單，無重複守衛）同 V222 補譯（守衛只認 inline
     style 有 acc2 嘅 gloss，認唔到 .u371-en）會再各加一份，次序唔同就見兩至
     三份。修法：.u371-bar 嘅返回／語言掣按現時 EB／VM 確定性重寫一次——箭咀同
     「返回」之間用不換行空格（舊白名單字典查唔到，唔會再加），英文 span 帶
     acc2 inline style（V222 守衛認得），所以唔會同舊 observer 互相觸發循環；
     頂部掣一律唔換行唔擠壓，太窄就成粒掣落下一行。只掂 .u371-bar，正常中英
     對照文字（標題、卡片、舊 .bar 頁）完全唔郁。
   5 常識「跟住做」步驟圖：hyDo 舞台原本係 92px emoji 動畫位（a-hop 上下跳
     等），img371 換入新圖後又俾 unify「#hy .ceimg{64px;object-fit:cover}」
     縮成 64px 細圖兼裁切，動畫照行。修法：步驟舞台改 4:3 主圖（圖本身
     800x600），object-fit:contain 唔裁人物，舞台內全部動畫／粒子停用，
     倒數數字（洗手 20 秒）照留。清單縮圖（.hs 行）唔喺本項範圍，唔郁。
   唔改進度／檔案／星星／密碼／錄音／備份格式；自含 IIFE、idempotent。 */
(function(){
'use strict';
if(window.__fx372A)return;window.__fx372A=true;
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function el(id){return document.getElementById(id)}

try{
 var st=document.createElement('style');st.id='fx372A-style';
 st.textContent=
 /* --- 1 今日課堂橫額：可換行兩行版面（inline display:flex/none 照由原程式話事；
     步驟 span 有 inline flex:1;min-width:0，所以 flex/min-width 要 !important） --- */
  '#v267bar{flex-wrap:wrap;box-sizing:border-box;max-width:100vw;gap:6px 8px!important;'
 +  'padding:8px 10px!important;align-items:center}'
 +'#v267bar .fx372-ltitle{order:1;flex:1 1 170px!important;min-width:0!important;white-space:normal!important;line-height:1.35}'
 +'#v267bar .fx372-lexit{order:2;flex:0 0 auto!important}'
 +'#v267bar .fx372-lstep{order:3;flex:1 1 190px!important;min-width:150px!important;line-height:1.4;overflow-wrap:break-word}'
 +'#v267bar .fx372-lnext{order:4;flex:0 0 auto!important}'
 +'#v267bar button{min-height:46px;padding:8px 14px!important;font-size:15px;white-space:nowrap}'
 +'#v267bar span span{color:#fff!important;opacity:.92}'
 +'#v267bar button span{color:inherit!important;opacity:.85}'
 /* 留白跟實際橫額高（JS 量度寫入變數）；本樣式喺 unify371 之後，同 selector 後到者贏 */
 +'body:has(#v267bar[style*="display: flex"]){padding-top:var(--fx372-barh,150px)!important}'
 /* --- 4 共用頂部列：掣唔擠壓唔直排，太窄成粒換行 --- */
 +'.u371-bar{flex-wrap:wrap;gap:6px!important;row-gap:6px}'
 +'.u371-bar .sp{flex:1 1 0;min-width:0}'
 +'.u371-bar .u371-pill{flex:0 0 auto;white-space:nowrap;padding:6px 11px}'
 /* --- 5 常識步驟主圖：大圖、唔裁、完全靜止 --- */
 +'#hy .sc{padding:10px;min-height:0}'
 +'#hy .sc .stage{width:100%;max-width:620px;height:auto;aspect-ratio:4/3;margin:0 auto}'
 +'#hy .sc .stage *,#hy .sc .stage{animation:none!important;transition:none!important}'
 +'#hy .sc .stage .fx372-fx{display:none!important}'
 +'#hy .sc .stage .fx372-main{position:absolute;left:0!important;top:0!important;'
 +  'width:100%;height:100%;translate:none;transform:none!important}'
 +'#hy .sc .stage .fx372-main .mid,#hy .sc .stage .fx372-main .in,'
 +'#hy .sc .stage .fx372-main .zz371-img{display:flex;width:100%;height:100%;'
 +  'align-items:center;justify-content:center;transform:none!important}'
 +'#hy .sc .stage .fx372-main img{width:100%!important;height:100%!important;'
 +  'object-fit:contain!important;border-radius:16px;display:block}'
 +'#hy .sc .stage #dcd{z-index:5}';
 document.head.appendChild(st);
}catch(e){}

/* ---------- 1 今日課堂 ---------- */
function fixLesson(){
 var bar=el('v267bar');if(!bar)return;
 if(bar.style.display!=='flex')return;
 /* 已離開課堂（主頁／區頁顯示緊）但橫額仲喺度：正式退出，唔留橫額遮主頁。
    課堂四步只會去 quiz／字卡／描紅，唔會顯示 home 或 v2zone。 */
 var home=el('home'),zone=el('v2zone');
 if((home&&!home.classList.contains('hide'))||(zone&&!zone.classList.contains('hide'))){
  try{if(window.V267&&typeof V267.exit==='function'){V267.exit();return}}catch(e){}
  bar.style.display='none';return;
 }
 var kids=bar.children;
 if(kids.length>=4){
  if(!kids[0].classList.contains('fx372-ltitle'))kids[0].classList.add('fx372-ltitle');
  if(!kids[1].classList.contains('fx372-lstep'))kids[1].classList.add('fx372-lstep');
  /* 兩掣按 onclick 分，唔靠次序估 */
  for(var i=2;i<kids.length;i++){
   var oc=kids[i].getAttribute&&kids[i].getAttribute('onclick')||'';
   var c=oc.indexOf('V267.exit')>=0?'fx372-lexit':'fx372-lnext';
   if(!kids[i].classList.contains(c))kids[i].classList.add(c);
  }
 }
 var h=bar.getBoundingClientRect().height;
 if(h>0){
  var v=Math.ceil(h+12)+'px';
  if(document.documentElement.style.getPropertyValue('--fx372-barh')!==v)
   document.documentElement.style.setProperty('--fx372-barh',v);
 }
}

/* ---------- 4 共用頂部列 ---------- */
function fixBars(){
 var e=eb(),bars=document.querySelectorAll('.u371-bar');
 for(var i=0;i<bars.length;i++){
  var btns=bars[i].querySelectorAll('button');
  for(var j=0;j<btns.length;j++){
   var b=btns[j],oc=b.getAttribute('onclick')||'';
   if(j===0){
    /* 返回掣：確定性標籤；已係本模式正確形狀就唔再掂 DOM（防 observer 循環） */
    var want=e===1?1:0;
    if(b.getAttribute('data-fx372back')===String(e)&&
       b.querySelectorAll('span').length===want)continue;
    b.setAttribute('data-fx372back',String(e));
    b.innerHTML=e===2?'← Back'
      :e===1?'←\u00a0返回 <span class="u371-en" style="color:var(--acc2)">· Back</span>'
      :'←\u00a0返回';
   }else if(oc.indexOf('togEB')>=0){
    var t=['🌐 中文','🌐 中＋EN','🌐 EN'][e];
    if(b.textContent!==t)b.textContent=t;
   }else if(oc.indexOf('togVM')>=0){
    var t2=e===2?(cmn()?'Mandarin':'Cantonese'):(cmn()?'國語':'粵語');
    if(b.textContent!==t2)b.textContent=t2;
   }
  }
 }
}

/* ---------- 5 常識步驟主圖 ---------- */
function fixSteps(){
 var stages=document.querySelectorAll('#hy .sc .stage');
 for(var i=0;i<stages.length;i++){
  var its=stages[i].querySelectorAll('.it'),main=null;
  for(var j=0;j<its.length;j++){
   var inn=its[j].querySelector('.in');
   if(inn&&/font-size:\s*92px/.test(inn.getAttribute('style')||''))main=its[j];
  }
  if(!main&&its.length)main=its[its.length-1];
  for(var k=0;k<its.length;k++){
   var c=its[k]===main?'fx372-main':'fx372-fx';
   if(!its[k].classList.contains(c))its[k].classList.add(c);
  }
 }
}

function fix(){try{fixLesson()}catch(e){}try{fixBars()}catch(e){}try{fixSteps()}catch(e){}}
var timer=0;
function sched(){if(timer)return;timer=setTimeout(function(){timer=0;fix()},60)}
try{
 if(window.MutationObserver)
  new MutationObserver(sched).observe(document.body,{childList:true,subtree:true});
}catch(e){}
try{window.addEventListener('resize',sched)}catch(e){}
fix();
window.__fx372Afix=fix; /* 測試／整合可即時再行；正常靠 observer */
})();

/* ===== G 整合遺留小項 ===== */
/* G 整合遺留小項：(a) 字卡級別 chips 英文重複（新殼 .u371-en 之外舊補譯再加一份 acc2 span，
   CSS 隱藏舊嗰份；實測刪 DOM 會俾舊裝飾層即刻加返形成 observer 循環，故唔刪）；(b) 故事／兒歌／短句詳情頁首圖（重用 C 列表同一張圖，插喺標題之後、
   逐句高亮同傾偈卡之前，唔遮內容；圖包失敗就唔加）；(c) 固定底部導覽：頁底留白
   104px（導覽高約70+底距10+緩衝），捲到底內容全見；捲動期間半透明，停低即回復。
   唔包 show/say，唔影響 B 嘅朗讀登記。 */
(function(){
'use strict';
if(window.__G372)return;window.__G372=true;
try{
 var st=document.createElement('style');st.id='g372css';
 st.textContent='@media screen{body{padding-bottom:calc(104px + env(safe-area-inset-bottom,0px))!important}'
 +'.g372-hero{display:block;width:100%;max-width:560px;aspect-ratio:4/3;object-fit:cover;border-radius:20px;margin:8px 0 14px;background:#f3e3cb;box-shadow:0 5px 14px rgba(155,95,43,.14)}'
 +'.g372-hero-ce{display:block;max-width:560px;margin:8px 0 14px;font-size:0;line-height:0}'
 +'.g372-hero-ce img{display:block;width:100%!important;height:auto!important;aspect-ratio:4/3;object-fit:cover;border-radius:20px;background:#f3e3cb}'
 +'#v231nav{transition:opacity .25s}#v231nav.g372-scrolling{opacity:.78}'
 +'.u371-chip span[style*="acc2"]{display:none!important}}';
 document.head.appendChild(st);
}catch(e){}
/* (a) chips 去重：有 .u371-en 就刪舊補譯 acc2 span（只掂 chips） */
function chips(){/* CSS 隱藏，見上；唔郁 DOM 免循環 */}
/* (b) 詳情頁首圖 */
var pack=null,packP=null;
function loadStory(){
 if(pack)return Promise.resolve(pack);
 if(!packP)packP=fetch('fix372-story-img.json').then(function(r){if(!r.ok)throw 0;return r.json()})
  .then(function(j){pack=j;return j}).catch(function(){pack={};return pack});
 return packP;
}
var gen=0;
function hero(key,back,g){
 if(g&&g!==gen)return;
 if(!key)return;
 var zone=document.getElementById('v2zone');if(!zone||zone.classList.contains('hide'))return;
 var h=zone.querySelector('h3.sec,h2');if(!h)return;
 if(back&&!back.test((zone.querySelector('.bar button')||{}).getAttribute?zone.querySelector('.bar button').getAttribute('onclick')||'':''))return;
 if(zone.querySelector('.g372-hero,.g372-hero-ce'))return;
 function put(node){
  var z=document.getElementById('v2zone');
  if(!z||z.classList.contains('hide')||z.querySelector('.g372-hero,.g372-hero-ce'))return;
  var hh=z.querySelector('h3.sec,h2');if(!hh)return;
  if(g&&g!==gen)return;
  var bk=z.querySelector('.bar button');if(back&&!back.test(bk?bk.getAttribute('onclick')||'':''))return;
  hh.insertAdjacentElement('afterend',node);
 }
 if(key.indexOf('ce:')===0){
  try{
   var d=(window.D||[]).find(function(x){return x.c===key.slice(3)});
   if(!d||typeof cePic!=='function')return;
   var s=document.createElement('span');s.className='g372-hero-ce';s.innerHTML=cePic(d.e);put(s);
  }catch(e){}
  return;
 }
 loadStory().then(function(j){
  if(!j[key])return;
  var im=document.createElement('img');im.className='g372-hero';im.alt='';im.src=j[key];put(im);
 });
}
function wrap(obj,fn,arrName,back){
 if(!obj||typeof obj[fn]!=='function'||obj[fn]._g372)return;
 var old=obj[fn];
 var w=function(i){
  var r=old.apply(this,arguments);
  try{
   var arr=window.ZZ372_CARDS&&ZZ372_CARDS._test[arrName];
   var key=arr&&arr[i],g=++gen;
   hero(key,back,g);
   setTimeout(function(){hero(key,back,g)},350);
   setTimeout(function(){hero(key,back,g)},900);
  }catch(e){}
  return r;
 };
 w._g372=true;obj[fn]=w;
}
function install(){
 try{wrap(window.V220,'openStory','STORIES',/V220\.storyList/)}catch(e){}
 try{wrap(window.V26,'songPage','SONGS26',/V26\.open\('song'\)/)}catch(e){}
 try{wrap(window.V26,'readPassage','READING',/V26\.open\('read'\)/)}catch(e){}
 try{wrap(window.V230,'song','SONGS230',/V230\.rhymes/)}catch(e){}
}
install();
/* (c) 捲動半透明 */
var stT=0;
try{addEventListener('scroll',function(){
 var n=document.getElementById('v231nav');if(!n)return;
 n.classList.add('g372-scrolling');
 clearTimeout(stT);stT=setTimeout(function(){n.classList.remove('g372-scrolling')},650);
},{passive:true})}catch(e){}
var t=0;
function soon(){if(t)return;t=setTimeout(function(){t=0;chips();install()},140)}
try{new MutationObserver(soon).observe(document.body,{childList:true,subtree:true})}catch(e){}
chips();
window.ZZ372_G={chips:chips,hero:hero};
})();

/* ===== v179 長答案選項易讀版面 =====
   根因：舊 .opt 為 46px 字磚字體，fix372 共用規則又把同一段落內多個 .btn
   等寬排成約 42% 窄欄；整句安全／交通選項因此被夾窄拉長（動物安全與
   上學情境早已自備單欄 .nopt，新模組小百科／運動／多元亦自備單欄）。
   本層只標記「整句」答案按鈕：中文至少 6 字、英文至少 4 詞或總長至少
   28 字元；單字／詞語／數字／重組字磚／配對磚不入選，短選項網格不變。
   長選項父容器改單欄全寬、20px 正常行距、靠左；中英對照英文對照行
   縮細一級。只加類別，不改文字、答案、星星、進度或朗讀；變動觀察器
   防抖且冪等，語言層之後加入英文對照亦會重新判定。
   底部空間：既有 body padding-bottom 132px 實測捲到底選項在固定導覽
   之上，本層再保證問題大卡尾有緩衝，不改全應用程式版面。 */
(function(){
'use strict';
if(window.__ZZ179)return;window.__ZZ179=true;
try{
 var st=document.createElement('style');st.id='zz179css';
 st.textContent='@media screen{'
 +'.zz179-longopts{display:flex!important;flex-direction:column!important;grid-template-columns:1fr!important;gap:12px!important;align-items:stretch!important}'
 +'.zz179-longopts>.zz179-longopt,button.zz179-longopt{display:block!important;width:100%!important;max-width:100%!important;flex:0 0 auto!important;box-sizing:border-box;'
 +'font-size:20px!important;line-height:1.5!important;font-weight:800;text-align:left;white-space:normal;overflow-wrap:break-word;'
 +'padding:14px 18px!important;margin:0!important;min-height:60px}'
 +'button.zz179-longopt .pen,button.zz179-longopt .sub,button.zz179-longopt span[style*="acc2"]{display:block;font-size:15px!important;line-height:1.4;font-weight:400;margin-top:4px}'
 +'#nw .big,#v2zone .big{scroll-margin-bottom:140px}'
 +'@media(max-width:359px){#v231nav{max-width:calc(100vw - 12px)!important;box-sizing:border-box}#v231nav .btn{padding:6px 10px!important;font-size:14px!important;min-width:0!important}}'
 +'}';
 document.head.appendChild(st);
}catch(e){}
function isLong(b){
 if(b.classList.contains('e'))return false; /* 圖片／表情選項 */
 var t=(b.textContent||'').replace(/\s+/g,' ').trim();
 if(!t)return false;
 var cjk=(t.match(/[㐀-鿿]/g)||[]).length;
 var words=(t.match(/[A-Za-z]{2,}/g)||[]).length;
 return cjk>=6||words>=4||t.length>=28;
}
function apply(){
 try{
  if(typeof EB!=='undefined'&&EB===2){ /* 主題標題列是操作文字，純英文不可留中文；卡內正在學習的字詞與例句不動 */
   var bars={'五感':'Five senses','身體部位':'Body parts','身體歌':'Body song','社區地方':'Places in town','我的家':'My family','我的一家人':'My family','交通工具':'Transport'};
   document.querySelectorAll('.bar .sub,.bar span').forEach(function(e){
    if(e.children.length)return;var t=e.textContent;
    Object.keys(bars).forEach(function(k){t=t.split(k).join(bars[k])});
    if(t!==e.textContent)e.textContent=t;});
  }
  var parents=[];
  document.querySelectorAll('button.opt,button.nopt,button[onclick*="transTalkAns"]').forEach(function(b){
   if(!isLong(b))return;
   var p=b.parentElement;if(p&&parents.indexOf(p)<0)parents.push(p);
  });
  parents.forEach(function(p){ /* 同一題只要有整句選項，全部選項同寬同字級，避免一項短句留窄欄大字 */
   if(!p.classList.contains('zz179-longopts'))p.classList.add('zz179-longopts');
   p.querySelectorAll(':scope > button').forEach(function(b){
    if(!b.classList.contains('zz179-longopt'))b.classList.add('zz179-longopt')});
  });
 }catch(e){}
}
var t=0;
function soon(){if(t)return;t=setTimeout(function(){t=0;apply()},60)}
try{new MutationObserver(soon).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){}
apply();
window.ZZ179={apply:apply,isLong:isLong};
})();
