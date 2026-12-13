/* v3.70 返回手勢：用瀏覽器歷史記 App 內畫面，令 Android 左右邊緣返回手勢／
   返回掣逐層返上一頁，唔係一滑就退出。只改導航：唔掂進度格式、儲存鍵、
   星星、PIN、錄音、備份。唔整全版自訂橫滑（會撞描紅／拖放／橫向清單）。
   做法：包 show()＋聽撳掣，畫面「身分」（容器＋標題／分頁）變咗先入一個
   歷史紀錄，記低嗰版內容同捲動位置；同一活動換題身分唔變，唔會每題一個
   紀錄。彈窗返回先關彈窗；入口再返回就照系統退出，唔困住用家。
   家長區：離開即上鎖（原有 show 守衛），還原家長頁一律經 show('parent')，
   未過 PIN 會彈返 PIN 頁，歷史前進／後退都繞唔過。 */
(function(){
'use strict';
if(window.BACK370)return;
var IDS=['home','detail','quiz','write','parent','stk','gm','zf','sj','hy','fm','nw','v2zone'];
var PAGES=['avpage','v271page'];                 /* 全屏覆蓋頁：當一層畫面 */
var MODALS=['avconfirm','avcel','avprompt'];    /* 彈窗：返回先關 */
var stack=[],cur=0,restoring=false,pending=0,parentIn=false,dirty=false,ready=false;
function el(i){return document.getElementById(i)}
function eb(){try{return EB}catch(e){return 0}}
function on(i){var e=el(i);return !!(e&&e.classList.contains('on'))}
function gateOn(){var g=el('v2start');return !!(g&&g.style.display!=='none'&&!g.classList.contains('hide'))}
function visId(){
 for(var i=0;i<IDS.length;i++){var e=el(IDS[i]);if(e&&!e.classList.contains('hide'))return IDS[i]}
 return 'home';
}
function head(e){
 if(!e)return '';
 var h=e.querySelector('h1,h2,h3,.bigch,.f363-h');
 return h?(h.textContent||'').replace(/\s+/g,' ').trim().slice(0,80):'';
}
function keyOf(){
 if(gateOn())return 'gate';
 for(var i=0;i<PAGES.length;i++)if(on(PAGES[i]))return 'page:'+PAGES[i]+':'+head(el(PAGES[i]));
 var id=visId(),e=el(id);
 if(e&&e.querySelector('#a364page'))return 'pin';
 if(id==='home')return 'home';
 if(id==='parent'){
  var b=e?e.querySelector('button.on[onclick*="ptab"]'):null;
  return 'parent:'+(b?b.getAttribute('onclick'):'');
 }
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
function commit(){
 if(!ready||restoring)return;
 var s=snap();
 if(!stack.length)return;
 if(s.k===stack[cur].k){stack[cur]=s;return}      /* 同一活動換題／重畫：更新，唔加層 */
 if(stack[cur].k==='pin'&&s.id==='parent'){        /* 過咗 PIN：頂走 PIN 嗰層，返回唔會返 PIN 版 */
  stack[cur]=s;parentIn=true;
  try{history.replaceState({b370:cur},'')}catch(e){}
  return;
 }
 stack=stack.slice(0,cur+1);stack.push(s);cur=stack.length-1;
 parentIn=(s.id==='parent');
 dirty=false;
 try{history.pushState({b370:cur},'')}catch(e){}
}
function schedule(){clearTimeout(pending);pending=setTimeout(commit,300)  /* 等分頁列／圖等後補內容砌好先記 */}
function closeModals(){
 var any=false;
 MODALS.forEach(function(m){var e=el(m);if(e&&e.classList.contains('on')){e.classList.remove('on');any=true}});
 var d=el('v267done');if(d&&d.style.display==='flex'){d.style.display='none';any=true}
 return any;
}
function restore(s){
 restoring=true;
 try{
  closeModals();
  PAGES.forEach(function(p){var e=el(p);if(e)e.classList.remove('on')});
  if(s.k==='gate'){
   parentIn=false;
   try{if(window.V2&&V2.showGate)V2.showGate();else throw 0}catch(e){var g=el('v2start');if(g)g.style.display='flex'}
  }else{
   var g=el('v2start');if(g)g.style.display='none';
   var e=el(s.id);
   if(e&&s.h)e.innerHTML=s.h;
   if(s.id==='home'&&s.lv){try{window.lv=s.lv}catch(x){}}
   /* 經原有 show()：家長守衛、清語音、主頁重畫全部照舊 */
   try{show(s.id)}catch(x){if(e)e.classList.remove('hide')}
   parentIn=(s.id==='parent'&&keyOf().indexOf('parent')===0);
   if(parentIn){var m=/ptab\('([a-z]+)'\)/.exec(s.k);   /* 家長分頁由 App 自己記住，要叫佢切返 */
    if(m&&window.V222&&V222.ptab)try{V222.ptab(m[1])}catch(x){}}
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
 var i=e.state&&typeof e.state.b370==='number'?e.state.b370:null;
 if(i===null||!stack[i]||i===cur)return;                    /* 唔係我哋嘅層（例如最初嗰頁）：照系統行 */
 if(i<cur&&(MODALS.some(on)||(el('v267done')&&el('v267done').style.display==='flex'))){                       /* 彈窗開住：返回先關彈窗，唔走頁 */
  closeModals();
  try{history.go(cur-i)}catch(x){}
  return;
 }
 var u=i!==cur?unsaved():'';
 if(u){
  var msg=eb()===2?'You have unsaved work. Leave this page anyway?'
   :(u==='rec'?'錄緊音，離開會唔見呢段錄音。確定離開？'
     :u==='book'?'本故事書未儲存，離開會唔見。確定離開？'
     :'有嘢未儲存，確定離開呢一頁？');
  if(!window.confirm(msg)){try{history.go(cur-i)}catch(x){}return}
 }
 cur=i;restore(stack[cur]);
}
function init(){
 if(ready)return;ready=true;
 var s=snap();
 if(s.k==='gate'){stack=[s];cur=0;try{history.replaceState({b370:0},'')}catch(e){}}
 else{ /* 重新載入直接入主頁等：下面墊一層入口，主頁返回去揀小朋友，入口先退出 */
  stack=[{k:'gate',id:'home',y:0,h:'',pages:{}},s];cur=1;
  try{history.replaceState({b370:0},'');history.pushState({b370:1},'')}catch(e){}
 }
 window.addEventListener('popstate',onPop);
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
   var w=function(id){var r=_s.apply(this,arguments);if(!restoring)schedule();return r};
   w._b370=true;window.show=w;
  }
 }catch(e){}
}
window.BACK370={_test:{stack:function(){return stack.map(function(x){return x.k})},
 cur:function(){return cur},key:keyOf,commit:commit,ready:function(){return ready}}};
/* 等其他模組（入口／PIN 守衛／生活點解）裝好先包 show()，免包錯層；等唔到都照開 */
var tries=0;
(function wait(){
 tries++;
 var ok=window.FEAT363&&window.SCI369&&window.AUD364;
 if(ok||tries>40){setTimeout(init,150);return}
 setTimeout(wait,150);
})();
})();
