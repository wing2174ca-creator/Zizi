/* 《字字有故事》v3.77 純英文動態內容修復層（獨立外部檔，須在 lang375.js 之後載入）。
   根因：舊全域字典層（故事答案詞 EN222、PEN、lang375 文案表）按文字節點精確對照，
   會入侵新模組的學習／作答目標，只換走字典剛好有的一項（例：超市十張卡只有
   「麵包」變 bread、造字「我」變 Me、故事選項手套／圍巾變英文但冷帽留中文、
   加拿大英文題的中文選項被換成與題目相同的英文）。
   本層做法，不是再加一本字典：
   1. 目標節點在插入當下（變動觀察器微任務，早於各翻譯層的計時器）記錄原文，
      之後任何翻譯層改寫都還原；介面文字不受影響。
   2. 唐人街任務按真遊戲狀態及資料重排：圖片模式每張卡固定英文名稱在上、
      中文目標在下，清單逐項同格式，指示只用英文加獨立目標字；
      純字挑戰模式選項全部中文（不給英文答案），規則用英文講清。
   3. 已實證的動態漏譯（砌字題目、偏旁讀音、小六除法、部首標題、錢幣、
      貼紙提示、加拿大回饋、英文生字標題、閱讀標題）逐項修正。
   不改返回導覽、圖畫、進度、星星、密碼、錄音、備份或付費牆。 */
(function(){
'use strict';
if(window.LANG377)return;
function eb(){try{return EB}catch(e){return 0}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}

/* ---------- 1. 目標原文保護 ---------- */
var TARGETS=[
 '.opt','.mb','.bl','.v2z-char',
 'button[onclick^="zJt("]','button[onclick^="zHt("]','button[onclick^="zXt("]',
 '.f363d-opt','.f363d-big','.f363d-sentence','.f363d-word','.f363c-text','.f363c-ptext',
 '#rpg374root .tile','#rpg374root .picked span','#rpg374root .prompt',
 '.why373-word b','.sci369-word b','.f363b-ok b'
].join(',');
var ORIG=new WeakMap(), SEEN=new WeakSet(), ELORIG=new WeakMap();
function recordEl(e){
 if(!e||SEEN.has(e)||e.closest('#sj')&&e.classList.contains('zt'))return;
 if(ZZORIG(e)||e.closest('[data-lang377]'))return;
 /* 安全情境答案是英文知識題，不是中文目標，絕不保護 */
 if(/safetyTalkAns|wildTalkAns/.test(e.getAttribute&&e.getAttribute('onclick')||''))return;
 SEEN.add(e);e.setAttribute('data-lang375','1'); /* lang375 本身跳過此標記，目標不再被定時重譯 */
 ELORIG.set(e,{html:e.innerHTML,text:e.textContent});
 var w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,null,false),n;
 while((n=w.nextNode()))ORIG.set(n,n.nodeValue);
}
function record(){
 try{
  document.querySelectorAll(TARGETS).forEach(recordEl);
  /* 加拿大英文生字題（題目是英文詞 .nen）：選項是中文作答目標，全部保護；
     其他加拿大題（分類／是非／圖片）是英文知識題，交回翻譯層。 */
  var nw=document.getElementById('nw');
  if(nw&&nw.querySelector('.big .nen'))
   nw.querySelectorAll('.nopt').forEach(recordEl);
 }catch(e){}
}
function enforce(){
 if(eb()!==2)return;
 try{
  document.querySelectorAll(TARGETS+',#nw .nopt').forEach(function(e){
   if(!SEEN.has(e))return;
   e.querySelectorAll('.pen').forEach(function(x){x.remove()});
   var w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,null,false),n;
   while((n=w.nextNode()))if(ORIG.has(n)&&n.nodeValue!==ORIG.get(n))n.nodeValue=ORIG.get(n);
   /* 部分翻譯層用 textContent 整個換走節點：原文中文不見了才還原整個目標
      （答對加勾、停用等真狀態仍含原文，不受影響） */
   var o=ELORIG.get(e);
   if(o&&/[一-鿿]/.test(o.text)&&e.textContent.indexOf(o.text.trim())<0&&e.isConnected)
    e.innerHTML=o.html;
  });
 }catch(e){}
}

/* ---------- 2. 唐人街：同一任務同一格式 ---------- */
var SAVED=new WeakMap();
function save(e){if(!SAVED.has(e))SAVED.set(e,e.innerHTML)}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function missions(){
 var F=window.FEAT363;if(!F||!F._test)return;
 var board=document.querySelector('.f363b-board'),task=document.getElementById('f363btask');
 if(eb()===1){ /* 對照模式：字典只替麵包加 bread 對照、其餘沒有，移除單項對照保持同組一致 */
  document.querySelectorAll('.f363b-word span,.f363b-chip span').forEach(function(x){
   if(/acc2/.test(x.getAttribute('style')||''))x.remove()});
 }
 if(eb()!==2){ /* 切回中文／對照：還原原渲染，不留英文結構 */
  document.querySelectorAll('[data-lang377m]').forEach(function(e){
   if(SAVED.has(e))e.innerHTML=SAVED.get(e);e.removeAttribute('data-lang377m')});
  return;
 }
 var G=null;try{G=F._test.game()}catch(e){}
 if(G&&board){
  var items={};F._test.MISSIONS[G.m].items.forEach(function(t){items[t[0]]=t});
  var pic=G.mode==='pic';
  board.querySelectorAll('.f363b-item').forEach(function(b){
   var t=items[b.dataset.f363b],w=b.querySelector('.f363b-word');if(!t||!w)return;
   save(w);w.setAttribute('data-lang377m','1');
   var want=pic?'<span class="l377-en" data-lang377="1">'+esc(cap(t[2]))+'</span><span class="l377-zh" data-lang377="1">'+esc(t[1])+'</span>'
               :'<span class="l377-zh" data-lang377="1">'+esc(t[1])+'</span>';
   if(w.innerHTML!==want)w.innerHTML=want;
   b.setAttribute('aria-label',pic?cap(t[2]):'Chinese word card');
  });
  /* 購物清單：次序即遊戲目標次序，逐項同格式 */
  var chips=document.querySelectorAll('.f363b-list .f363b-chip');
  chips.forEach(function(c,i){
   var t=G.targets[i];if(!t)return;save(c);c.setAttribute('data-lang377m','1');
   var tick=G.found[t[0]]?'✓ ':'';
   var want=pic?'<span class="l377-en" data-lang377="1">'+tick+esc(cap(t[2]))+'</span><span class="l377-zh" data-lang377="1">'+esc(t[1])+'</span>'
               :'<span class="l377-zh" data-lang377="1">'+tick+esc(t[1])+'</span>';
   if(c.innerHTML!==want)c.innerHTML=want;
  });
  if(task){
   var btn=task.querySelector('button');
   var head='';
   if(G.m==='market')head=pic?'Find everything on the shopping list. Tap a card when you find it.'
                             :'Words only challenge: read the Chinese list, then tap the matching Chinese words. Tap “Hear the mission” if you need help.';
   else{
    var t=G.targets[G.i];
    if(t&&G.m==='menu')head='Grandma would like the '+esc(t[2])+'. Find this word on the menu: <b class="l377-target" data-lang377="1">'+esc(t[1])+'</b>';
    else if(t)head='Find this book, “'+esc(t[2])+'”: <b class="l377-target" data-lang377="1">'+esc(t[1])+'</b>';
   }
   if(head){
    save(task);task.setAttribute('data-lang377m','1');
    var cur=task.querySelector('.l377-task');
    if(!cur||cur.innerHTML!==head){
     task.innerHTML='<span class="l377-task" data-lang377="1">'+head+'</span> ';
     if(btn)task.appendChild(btn);
    }
   }
  }
 }
 /* 完成頁「你找到」：遊戲狀態已清，按全部任務資料對回英文名，逐項同格式 */
 var got=document.querySelectorAll('.f363b-gotitem');
 if(got.length){
  var byZh={};Object.keys(F._test.MISSIONS).forEach(function(k){
   F._test.MISSIONS[k].items.forEach(function(t){byZh[t[1]]=t})});
  got.forEach(function(e){
   var b=e.querySelector('b');if(!b||e.querySelector('.l377-en'))return;
   var t=byZh[b.textContent.trim()];if(!t)return;
   save(e);e.setAttribute('data-lang377m','1');
   b.setAttribute('data-lang377','1');
   var s=document.createElement('span');s.className='l377-en';s.setAttribute('data-lang377','1');
   s.textContent=cap(t[2]);b.insertAdjacentElement('beforebegin',s);
  });
 }
}

/* ---------- 3. 已實證動態漏譯 ---------- */
function dictEn(zh){
 zh=String(zh||'').trim();
 return (window.PEN&&PEN[zh])||(window.NWD&&NWD[zh])||
  (window.LANG375&&LANG375.map&&LANG375.map[zh])||
  {'廚餘':'Food scraps','穀物':'Grains','護士':'nurse','鹿':'deer','花':'flower',
   '星期日':'Sunday','蘋果':'apple','站好':'Stand nicely','不對要安靜聽。':'Not right — listen quietly.',
   '認識錢幣':'Canadian coins','雪靴':'Snow boots'}[zh]||null;
}
function fixText(s){
 var r=s;
 r=r.replace(/邊個字砌得出「(.)」？/g,'which character builds 「$1」?');
 r=r.replace(/哪個字砌得出「(.)」？/g,'which character builds 「$1」?');
 r=r.replace(/(.)＝讀音（([^）]{1,12})）/g,'$1 = the sound ($2)');
 r=r.replace(/\b(water|women|the sun|speaking|feelings|the hand|the mouth)：(.) = to do with \1/g,'$2 = to do with $1');
 r=r.replace(/^([一-鿿])：\1 = /,'$1 = ');
 r=r.replace(/＝讀音（([^）]{1,12})）/g,' = the sound ($1)');
 r=r.replace(/^：[一-鿿] = to do with/,' = to do with');
 r=r.replace(/星期(Sun|Mon|Tue|Wed|Thu|Fri|Sat)\b/g,function(a,d){
   return {Sun:'Sunday',Mon:'Monday',Tue:'Tuesday',Wed:'Wednesday',Thu:'Thursday',Fri:'Friday',Sat:'Saturday'}[d]});
 r=r.replace(/：(\d+ × \d+ = \d+)，(\d+ − \d+ = \d+)，剩低 (\d+)/g,': $1, $2, so $3 is left over');
 r=r.replace(/：(\d+ × \d+ = \d+)，(\d+ − \d+ = \d+)$/g,': $1, $2');
 r=r.replace(/：啱啱除得晒，冇嘢剩/g,': it divides exactly, with nothing left over');
 r=r.replace(/([一-鿿])部 · (\d+) characters/g,'$1 radical · $2 characters');
 r=r.replace(/^部 · (\d+) characters/,' radical · $1 characters');
 r=r.replace(/🏅 得到新貼紙：/g,'🏅 New sticker: ');
 if(r.trim()==='五分')r=r.replace('五分','5 cents');
 if(r.trim()==='十分')r=r.replace('十分','10 cents');
 if(r.trim()==='Drawing（畫畫）'&&document.querySelector('#sj:not(.hide)'))r='畫畫';
 r=r.replace(/Short reading · 一二三/g,'Short reading · One, Two, Three（一二三）');
 r=r.replace(/Short reading · 雨天/g,'Short reading · A Rainy Day（雨天）');
 r=r.replace(/Nursery rhymes · 兩隻老虎/g,'Nursery rhymes · Two Tigers（兩隻老虎）');
 r=r.replace(/^一二三 · (Beginner|Intermediate|Advanced)/,'One, Two, Three（一二三） · $1');
 r=r.replace(/^雨天 · (Beginner|Intermediate|Advanced)/,'A Rainy Day（雨天） · $1');
 /* 加拿大英文知識題回饋：答案尾巴譯回英文（英文生字題保留中文目標） */
 var nw=document.getElementById('nw');
 if(!(nw&&nw.querySelector('.big .nen'))){
  r=r.replace(/(The answer is: )([^\w\s一-鿿]{0,6}\s?)([一-鿿？。，]{1,24})$/g,function(a,p,em,zh){
   var en=dictEn(zh)||dictEn(zh.replace(/^(不對|對)/,''))||dictEn(zh.replace(/。$/,''));return en?p+em+en:a});
  r=r.replace(/(New sticker: [^\w\s一-鿿]{0,4}\s?)([一-鿿]{2,10})$/g,function(a,p,zh){
   var en=dictEn(zh);return en?p+en:a});
 }
 return r;
}
function fixes(){
 if(eb()!==2)return;
 try{
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false),a=[],n;
  while((n=w.nextNode()))a.push(n);
  a.forEach(function(n){
   var p=n.parentNode;if(!p||/SCRIPT|STYLE|TEXTAREA/.test(p.nodeName))return;
   if(ZZORIG(n)||(p.closest&&p.closest('[data-lang377]')))return;
   if(ORIG.has(n))return;
   if(!/[一-鿿]/.test(n.nodeValue))return;
   var v=fixText(n.nodeValue);
   if(v!==n.nodeValue){n.nodeValue=v;if(v==='畫畫')p.setAttribute('data-lang375','1')}
  });
  /* 聽寫答案：中文解釋換既有英文短解釋／英文義，目標字詞保留 */
  try{
   var ds=window.V227&&V227._d;
   if(ds&&ds.shown&&ds.qs&&ds.qs[ds.i]){
    var q=ds.qs[ds.i],z=document.getElementById('v2zone');
    if(z)z.querySelectorAll('.big p.sub').forEach(function(e){
     if(e.textContent===q.s||e.textContent===(q.sw||''))
      e.textContent=(window.ENS&&ENS[q.c])||((window.EN&&EN[q.c])||'')});
   }
  }catch(e){}
  /* 英文生字標題只用英文（詞卡中文對譯保留，位置一致） */
  if(window.EN2_TOPICS)document.querySelectorAll('#sj h2,#sj h3').forEach(function(h){
   EN2_TOPICS.forEach(function(t){
    if(h.textContent.indexOf(t.zh+' '+t.en)>=0)
     h.childNodes.forEach(function(n){if(n.nodeType===3)n.nodeValue=n.nodeValue.replace(t.zh+' '+t.en,t.en)});
   });
   h.childNodes.forEach(function(n){if(n.nodeType===3)
    n.nodeValue=n.nodeValue.replace('句子 Sentence Patterns','Sentence Patterns').replace('例句 Examples','Examples')});
  });
 }catch(e){}
}

var busy=false;
function apply(){
 if(busy||!document.body)return;busy=true;
 try{record();missions();fixes();enforce()}catch(e){}
 busy=false;
}
try{
 var st=document.createElement('style');
 st.textContent='.l377-en{display:block;font-size:.78em;font-weight:700;color:var(--acc2,#168a7c);line-height:1.2}'
  +'.l377-zh{display:block;line-height:1.25}'
  +'.f363b-chip .l377-en{font-size:.82em}.f363b-chip{display:inline-block;vertical-align:top;text-align:center}'
  +'.l377-target{font-size:1.25em;white-space:nowrap}';
 document.head.appendChild(st);
}catch(e){}
try{
 /* 插入當下先記錄原文（微任務），再排程結構修正；定時後備對付延遲重渲染 */
 var timer=null;
 new MutationObserver(function(){
  record();enforce(); /* 微任務內還原，繪製前完成，不閃英文 */
  if(timer)return;timer=setTimeout(function(){timer=null;apply()},30);
 }).observe(document.body,{childList:true,subtree:true,characterData:true});
 setInterval(apply,700);
}catch(e){}
/* 主檔翻譯 decP 常在渲染同一呼叫堆疊內即時執行，早於變動觀察器：
   包在最外層，先記錄剛渲染的目標原文，翻譯後即還原目標。 */
try{
 if(typeof decP==='function'&&!decP._lang377){
  var _dp=decP;
  var _w=function(r){record();var x=_dp.apply(this,arguments);enforce();return x};
  _w._lang377=true;decP=_w;
 }
}catch(e){}
window.LANG377={apply:apply,record:record,enforce:enforce,missions:missions};
setTimeout(apply,60);
})();
