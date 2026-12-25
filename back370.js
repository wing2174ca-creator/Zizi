/* v3.70 返回手勢：用瀏覽器歷史記 App 內畫面，令 Android 左右邊緣返回手勢／
   返回掣逐層返上一頁，唔係一滑就退出。只改導航：唔掂進度格式、儲存鍵、
   星星、PIN、錄音、備份。唔整全版自訂橫滑（會撞描紅／拖放／橫向清單）。
   做法：包 show()＋聽撳掣，畫面「身分」（容器＋標題／分頁）變咗先入一個
   歷史紀錄，記低嗰版內容同捲動位置；同一活動換題身分唔變，唔會每題一個
   紀錄。彈窗返回先關彈窗；入口再返回就照系統退出，唔困住用家。
   v3.72 第7項修復（2026-12-15 真機：家長內頁返回跳密碼頁死循環）：
   舊版三個缺口夾埋出事——(1) 家長身分只認分頁殼 .on 按鈕，但 drawP 沖走
   殼之後 unify 同簽名唔重砌（同區同語言重入實測殼係空），身分變
   「parent:」，分區分唔開、還原唔知切邊區；(2) 密碼守衛一見 show(非家長)
   就上鎖，家長內頁只要畫喺其他容器（工作紙 #v2zone、溫習 #quiz），返回
   家長層就俾守衛彈去密碼頁，入完密碼又返同一區；(3) 歷史紀錄得數字序號，
   重載／更新後舊紀錄序號同新棧撞號，可以還原錯頁；密碼層亦可能留喺棧
   中間俾返回踩中。
   修法：分區身分認 unify 嘅 pCur（後備 .on／可見卡 data-u371pg），殼空
   就叫 V222.ptab 重砌；家長「會話」由真係見到家長頁（已過密碼）開始，
   去內頁容器唔算離開，返主頁／入口／密碼頁先完結，內頁返回直接還原家長
   層唔重問密碼；會話完結之後還原家長層一律經原有 show() 守衛，要密碼，
   密碼成功去返原定分區唔循環；歷史紀錄加今次載入嘅會話號，外來／舊
   紀錄唔還原；返回／前進踩中密碼層就跳過佢，唔停喺密碼頁。 */
(function(){
'use strict';
if(window.BACK370)return;
var IDS=['home','detail','quiz','write','parent','stk','gm','zf','sj','hy','fm','nw','v2zone'];
var PAGES=['avpage','v271page'];                 /* 全屏覆蓋頁：當一層畫面 */
var MODALS=['avconfirm','avcel','avprompt'];    /* 彈窗：返回先關 */
var PZ=['prog','plan','rec','print','ca','set'];
var SID=Date.now().toString(36)+'-'+Math.floor(Math.random()*1e9).toString(36);
var stack=[],cur=0,restoring=false,pending=0,pendSince=0,dirty=false,ready=false;
/* pSess：已過密碼、未真正離開家長區（內頁容器都計喺入面）；
   guardOk：原有密碼守衛而家認唔認（佢一見 show(非家長) 就唔認）；
   wantZone：上鎖狀態還原家長層俾守衛彈去密碼頁嗰陣記住原定分區 */
var pSess=false,guardOk=false,wantZone='';
function el(i){return document.getElementById(i)}
function eb(){try{return EB}catch(e){return 0}}
function on(i){var e=el(i);return !!(e&&e.classList.contains('on'))}
function gateOn(){var g=el('v2start');return !!(g&&g.style.display!=='none'&&!g.classList.contains('hide'))}
function parVis(){var e=el('parent');return !!(e&&!e.classList.contains('hide')&&!gateOn())}
function pinVis(){var z=el('v2zone');return !!(z&&!z.classList.contains('hide')&&z.querySelector('#a364page'))}
function visId(){
 for(var i=0;i<IDS.length;i++){var e=el(IDS[i]);if(e&&!e.classList.contains('hide'))return IDS[i]}
 return 'home';
}
function head(e){
 if(!e)return '';
 var h=e.querySelector('h1,h2,h3,.bigch,.f363-h');
 return h?(h.textContent||'').replace(/\s+/g,' ').trim().slice(0,80):'';
}
function pZone(){
 try{var z=window.ZZ371&&ZZ371._test&&ZZ371._test.pCur&&ZZ371._test.pCur();
  if(PZ.indexOf(z)>=0)return z}catch(e){}
 var p=el('parent');if(!p)return 'prog';
 var b=p.querySelector('button.on[onclick*="ptab"]');
 var m=b&&/ptab\('([a-z]+)'\)/.exec(b.getAttribute('onclick')||'');
 if(m&&PZ.indexOf(m[1])>=0)return m[1];
 var cards=p.querySelectorAll('[data-u371pg]');
 for(var i=0;i<cards.length;i++)
  if(!cards[i].classList.contains('u371-hid')&&PZ.indexOf(cards[i].getAttribute('data-u371pg'))>=0)
   return cards[i].getAttribute('data-u371pg');
 return 'prog';
}
/* 殼空（drawP 沖走、unify 同簽名唔重砌）：叫 V222.ptab 重砌分頁列，
   唔係家長頁冇分頁掣、身分又分唔開。ptab 會捲去頂，記住位置還原。 */
function fixShell(){
 var p=el('parent'),sh=el('u371pshell');
 /* 只認新殼入面嘅 .on：舊分頁列 #v222tabs 隱藏咗都可能留低 .on，認佢會以為殼冇事 */
 if(!p||!parVis()||(sh&&sh.querySelector('button.on[onclick*="ptab"]')))return;
 if(window.V222&&V222.ptab){var y=window.scrollY||0;
  try{V222.ptab(pZone())}catch(e){}
  try{window.scrollTo(0,y)}catch(e){}}
}
/* 全英語舊頁返回掣得「Back」冇箭咀，底部導覽 v231 只認「←」開頭會收起
   底部返回掣（今日課堂測驗頁實測，子工作A線索）：補返箭咀佢就認得。 */
function fixBackArrows(){
 var e=el(visId());if(!e||gateOn())return;
 var bs=e.querySelectorAll('button');
 for(var i=0;i<bs.length;i++){
  var t=(bs[i].textContent||'').trim();
  if((t==='Back'||t==='返回')&&bs[i].getBoundingClientRect().height>0)
   bs[i].textContent='← '+t;
 }
}
function keyOf(){
 if(gateOn())return 'gate';
 for(var i=0;i<PAGES.length;i++)if(on(PAGES[i]))return 'page:'+PAGES[i]+':'+head(el(PAGES[i]));
 var id=visId(),e=el(id);
 if(e&&e.querySelector('#a364page'))return 'pin';
 if(id==='home')return 'home';
 if(id==='parent')return 'parent:'+pZone();
 /* v3.76 routes376 最小錨點：routes376 已判定嘅畫面身分（成語清單／級別等同名或無標題層唔再撞身分，活動換題唔加層）；冇標記照舊認標題。 */
 var rk=e&&e.getAttribute&&e.getAttribute('data-r376key');
 if(rk)return id+':'+rk;
 return id+':'+head(e);
}
function snap(){
 var k=keyOf(),id=visId(),o={k:k,id:id,y:window.scrollY||0,pages:{}};
 try{o.lv=window.lv}catch(e){}
 PAGES.forEach(function(p){var e=el(p);o.pages[p]=e?{on:e.classList.contains('on'),h:e.classList.contains('on')?e.innerHTML:'',y:e.scrollTop||0}:null});
 /* 主頁還原時照原有 draw() 重畫（進度最新），唔使記成版大格 */
 o.h=(k==='gate'||id==='home')?'':(el(id)?el(id).innerHTML:'');
 return o;
}
function unsaved(){
 try{var mr=window.V271&&V271._mr&&V271._mr();if(mr&&(mr.state==='recording'||mr.state==='preview'))return 'rec'}catch(e){}
 if(el('v271rectime'))return 'rec';
 var z=el('v2zone');
 if(z&&!z.classList.contains('hide')&&(el('f363csave')||z.querySelector('.f363c-cards')))return 'book';
 if(dirty)return 'form';
 return '';
}
function histState(i){return {b370:i,s370:SID}}
function commit(){
 pendSince=0;
 if(!ready||restoring)return;
 if(parVis())fixShell();
 try{fixBackArrows()}catch(e){}
 var s=snap();
 if(!stack.length)return;
 if(s.k==='pin'||s.k==='gate'||s.k==='home'){pSess=false;if(s.k!=='home')guardOk=false}
 if(s.id==='parent'&&s.k.indexOf('parent')===0)pSess=true;
 if(s.k==='pin'&&stack[cur].id==='parent')return;  /* 上鎖還原嘅密碼頁係嗰層嘅守衛，唔係新一層 */
 if(s.k===stack[cur].k){stack[cur]=s;if(s.k!=='pin')pinWasShown=false;return}      /* 同一活動換題／重畫：更新，唔加層 */
 if(stack[cur].k==='pin'&&s.id==='parent'){        /* 過咗 PIN：頂走 PIN 嗰層，返回唔會返 PIN 版 */
  stack[cur]=s;pinWasShown=false;
  try{history.replaceState(histState(cur),'')}catch(e){}
  return;
 }
 /* 上鎖還原俾守衛彈去密碼頁之後入啱密碼：而家嗰層本身就係家長層，
    更新佢，唔好疊多一層同一區（舊版殼空身分唔同，會疊層） */
 if(s.id==='parent'&&stack[cur].id==='parent'&&pinWasShown){stack[cur]=s;pinWasShown=false;return}
 pinWasShown=false;
 stack=stack.slice(0,cur+1);stack.push(s);cur=stack.length-1;
 dirty=false;
 try{history.pushState(histState(cur),'')}catch(e){}
}
var pinWasShown=false;
function schedule(){
 /* 等分頁列／圖等後補內容砌好先記；但最遲 650ms 要記，免密密撳掣／
    DOM 變動一路推遲，畫面變咗都未入歷史、返回跳過龍 */
 var now=Date.now();if(!pendSince)pendSince=now;
 clearTimeout(pending);
 pending=setTimeout(commit,Math.max(0,Math.min(300,650-(now-pendSince))));
}
function closeModals(){
 var any=false;
 MODALS.forEach(function(m){var e=el(m);if(e&&e.classList.contains('on')){e.classList.remove('on');any=true}});
 var d=el('v267done');if(d&&d.style.display==='flex'){d.style.display='none';any=true}
 return any;
}
/* 會話未完、但原有守衛因為內頁容器已上鎖：直接切返家長容器。
   只喺 pSess（真係過咗密碼、未返主頁／入口）先行呢條路；清語音同
   列印紙照 show() 啲包裝做返，唔漏版。 */
function showParentDirect(){
 try{if(typeof clr==='function')clr()}catch(e){}
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
 try{var pr=el('v2print');
  if(pr&&pr.querySelector&&(pr.querySelector('.p308sheet')||pr.querySelector('.f363c-print')))pr.innerHTML='';
  document.body.classList.remove('v2showprint')}catch(e){}
 IDS.forEach(function(x){var e=el(x);if(e)e.classList.toggle('hide',x!=='parent')});
 var g=el('v2start');if(g)g.style.display='none';
}
function restore(s){
 restoring=true;
 try{
  closeModals();
  PAGES.forEach(function(p){var e=el(p);if(e)e.classList.remove('on')});
  if(s.k==='gate'){
   pSess=false;guardOk=false;
   try{if(window.V2&&V2.showGate)V2.showGate();else throw 0}catch(e){var g=el('v2start');if(g)g.style.display='flex'}
  }else{
   var g=el('v2start');if(g)g.style.display='none';
   var e=el(s.id);
   if(e&&s.h)e.innerHTML=s.h;
   if(s.id==='home'&&s.lv){try{window.lv=s.lv}catch(x){}}
   if(s.id==='parent'&&pSess&&!guardOk)showParentDirect();
   else{
    /* 經原有 show()：家長守衛、清語音、主頁重畫全部照舊 */
    try{show(s.id)}catch(x){if(e)e.classList.remove('hide')}
   }
   if(s.id==='parent'){
    var z=(s.k.split(':')[1]||'');
    if(PZ.indexOf(z)<0){var m=/ptab\('([a-z]+)'\)/.exec(s.k);z=m?m[1]:'prog'}
    if(parVis()){
     pSess=true;pinWasShown=false;
     if(window.V222&&V222.ptab)try{V222.ptab(z)}catch(x){}   /* 分區由 App 自己記住，要叫佢切返；順手重砌殼 */
    }else{
     /* 已上鎖，守衛彈咗密碼頁：記住原定分區，入啱密碼去返嗰區 */
     pSess=false;guardOk=false;wantZone=z;pinWasShown=true;
    }
   }
   if(s.id==='home')pSess=false;
   PAGES.forEach(function(p){
    var d=s.pages&&s.pages[p],x=el(p);
    if(x&&d&&d.on){if(d.h)x.innerHTML=d.h;x.classList.add('on');x.scrollTop=d.y||0}
   });
   window.scrollTo(0,s.y||0);
  }
 }catch(e){}
 dirty=false;
 setTimeout(function(){restoring=false},80);
}
function onPop(e){
 var st=e.state;
 var i=st&&typeof st.b370==='number'&&st.s370===SID?st.b370:null;
 if(i===null||!stack[i]||i===cur)return;   /* 外來／重載前舊紀錄：唔還原，照系統行（入口再返就退出） */
 if(i<cur&&(MODALS.some(on)||(el('v267done')&&el('v267done').style.display==='flex'))){                       /* 彈窗開住：返回先關彈窗，唔走頁 */
  closeModals();
  try{history.go(cur-i)}catch(x){}
  return;
 }
 var u=unsaved();
 if(u){
  var msg=eb()===2?'You have unsaved work. Leave this page anyway?'
   :(u==='rec'?(vm()==='cmn'?'正在錄音，離開就會失去這段錄音。確定離開？':'錄緊音，離開會唔見呢段錄音。確定離開？')
     :u==='book'?(vm()==='cmn'?'本故事書尚未儲存，離開就會遺失。確定離開？':'本故事書未儲存，離開會唔見。確定離開？')
     :'有嘢未儲存，確定離開呢一頁？');
  if(!window.confirm(msg)){try{history.go(cur-i)}catch(x){}return}
 }
 if(stack[i].k==='pin'){
  /* 密碼層唔係目的地：沿住行緊嘅方向跳過佢（死循環嗰一步就係停喺度）。
     冇得再行就返去原本嗰層，唔困喺密碼頁。 */
  var dir=i<cur?-1:1,j=i;
  while(stack[j]&&stack[j].k==='pin')j+=dir;
  if(!stack[j])j=cur;
  try{history.go(j-i)}catch(x){}
  return;
 }
 cur=i;restore(stack[cur]);
}
function init(){
 if(ready)return;ready=true;
 var s=snap();
 if(s.k==='gate'){stack=[s];cur=0;try{history.replaceState(histState(0),'')}catch(e){}}
 else{ /* 重新載入直接入主頁等：下面墊一層入口，主頁返回去揀小朋友，入口先退出 */
  stack=[{k:'gate',id:'home',y:0,h:'',pages:{}},s];cur=1;
  try{history.replaceState(histState(0),'');history.pushState(histState(1),'')}catch(e){}
 }
 window.addEventListener('popstate',onPop);
 try{setInterval(function(){try{fixBackArrows()}catch(e){}},500)}catch(e){}
 document.addEventListener('click',function(){schedule()},false);
 try{ /* 全屏覆蓋頁／入口開關（唔經 show()）都要入歷史 */
  var mo=new MutationObserver(function(){if(!restoring)schedule()});
  ['avpage','v271page','v2start'].forEach(function(i){var e=el(i);
   if(e)mo.observe(e,{attributes:true,attributeFilter:['class','style']})});
 }catch(e){}
 document.addEventListener('input',function(e){
  var t=e.target;
  /* 只計真表單（家長區／改書名／加小朋友）；搜尋框打字唔好彈確認 */
  if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA')&&t.type!=='file'&&t.type!=='checkbox'&&t.type!=='radio'
   &&t.closest&&t.closest('#parent,#v2start,#f363ctitle'))dirty=true;
 },true);
 try{
  var _s=window.show;
  if(typeof _s==='function'&&!_s._b370){
   var w=function(id){
    var r=_s.apply(this,arguments);
    /* 會話記帳（還原嗰陣都要計）：見到家長頁＝已過密碼；主頁／密碼頁
       ＝真正離開；其他容器係家長內頁定兒童頁，要睇會話本身，唔喺度判 */
    if(id==='parent'&&parVis()){
     pSess=true;guardOk=true;
     if(wantZone){var z=wantZone;wantZone='';
      if(window.V222&&V222.ptab)try{V222.ptab(z)}catch(x){}}
    }
    if(id!=='parent')guardOk=false;
    if(id==='home')pSess=false;
    if(pinVis()){pSess=false;guardOk=false;pinWasShown=true}
    if(!restoring)schedule();
    return r};
   w._b370=true;window.show=w;
  }
 }catch(e){}
}
window.BACK370={_test:{stack:function(){return stack.map(function(x){return x.k})},
 cur:function(){return cur},key:keyOf,commit:commit,ready:function(){return ready},
 pSess:function(){return pSess},guardOk:function(){return guardOk}}};
/* 等其他模組（入口／PIN 守衛／生活點解）裝好先包 show()，免包錯層；等唔到都照開 */
var tries=0;
(function wait(){
 tries++;
 var ok=window.FEAT363&&window.SCI369&&window.AUD364;
 if(ok||tries>40){setTimeout(init,150);return}
 setTimeout(wait,150);
})();
})();
