/* 《字字有故事》v3.76 返回路線與舊版面修復（獨立外部檔，須在 voice376.js 之後載入）。
   真機問題：由「英文與數學」入貓貓賣曲奇，按返回跳去舊六分頁數學頁
   （中文／English／數學／常識／小肌肉／加拿大＋N 至 K3），活動卡只佔左半頁，
   底部主頁掣遮內容。成因（真瀏覽器逐一實測）：
   (1) 舊模組各自寫死返回目的地：曲奇／賽跑 exit 直接 sjM()、十格板／小六
       返回 sjM()、冬天／安全返回 NW.hub()、多個內頁返回 show('home') 或
       V220/V221/V227.home()；unify371 只攔到「onclick 確切 show('home')＋
       文字含返回」一種，「返主頁」「首頁」同各模組 home() 全部漏。
   (2) 底部返回掣先被 unify371 清走來源 SRC，才轉按頂部返回掣，故底部返回
       永遠不知所屬區。
   (3) 舊科目頁本身仍是入口：數學／English（sjM）、英文生字（EN2_M）、
       常識（hyM）、小肌肉（fmM）、加拿大幼稚園（NW.hub）都帶舊六分頁列。
   (4) 十格板由新區卡入只畫 #sj 不切換畫面，按了像無反應。
   (5) back370 畫面身分只認容器＋第一標題：成語清單／級別、故事書架／編輯器
       等同名或無標題層會撞身分，系統返回跳層（配合 back370 最小錨點
       data-r376key，見整合說明；無錨點時本檔其餘修復照常生效）。
   做法：只記記憶體路線脈絡（所屬新區、活動、實際入口、捲動位置），不加
   儲存鍵；舊分頁列原地換成新區返回列＋標題，內容、級別、進度、星星、
   家長密碼、錄音、備份格式全部保留；內頁寫死返回按實際入口改道（由科目頁
   入的活動返回科目頁，由新區直入的返回新區）；模組自己正確的父層返回
   （EN2_T、hyM、CY.open、SCI369.list、WHY373、故事清單、造型／錄音覆蓋頁
   關閉、描紅來源等）一律不碰。家長內頁（溫習／工作紙）返回原家長分區，
   區內不重問密碼；離開家長區仍經原有守衛上鎖。圖畫內容不碰（另一工作者
   負責），本檔只做欄數、卡片外框與底部留白。應用程式版本不變。 */
(function(){
'use strict';
if(window.ROUTES376)return;
var IDS=['home','detail','quiz','write','parent','stk','gm','zf','sj','hy','fm','nw','v2zone'];
var S={zone:null,act:null,actFrom:null,cardsLv:null,srcOf:{},scrolls:{},
 parentZone:null,parentInner:null,nwFrom:null,detailSrc:null};
function el(i){return document.getElementById(i)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function L(a){var e=eb();if(e===2)return a[2];
 if(e===1)return (cmn()?a[1]:a[0])+' · '+a[2];return cmn()?a[1]:a[0]}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function gateOn(){var g=el('v2start');return !!(g&&g.style.display!=='none'&&!g.classList.contains('hide'))}
function visId(){for(var i=0;i<IDS.length;i++){var e=el(IDS[i]);
 if(e&&!e.classList.contains('hide'))return IDS[i]}return 'home'}
function txt(e){return e?(e.textContent||'').replace(/\s+/g,' ').trim():''}

/* ---------- 版面：欄數按寬度、底部不遮內容（只限螢幕，列印不變） ---------- */
try{
 var st=document.createElement('style');st.id='routes376css';
 st.textContent='@media screen{'
 /* 底部固定導覽約 70px＋下距：原行內 padding 70px 不夠，最後一排被遮 */
 +'body{padding-bottom:calc(132px + env(safe-area-inset-bottom,0px))!important}'
 +'#v231nav{bottom:calc(10px + env(safe-area-inset-bottom,0px))!important}'
 +'.r376-bar{display:flex;align-items:center;gap:10px;margin:4px 0 10px}'
 +'.r376-bar .sp{flex:1}'
 +'.r376-pill{min-height:52px;border-radius:999px;border:2px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-weight:800;font-size:16px;padding:6px 16px;cursor:pointer}'
 +'body:has(.r376-bar) #avcorner{display:none!important}' /* 常駐頭像不可遮返回列主頁掣（舊規則只認舊分頁列） */
 +'.r376-title{font-size:28px;font-weight:900;color:var(--ink);margin:8px 0 4px}'
 /* 科目活動卡成組排格：不再一張佔左半頁、右邊大空白 */
 +'.r376-acts{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin:10px 0 8px;align-items:start}'
 +'.r376-acts.r376-one{grid-template-columns:1fr}'
 +'.r376-acts>*{width:auto!important;margin:0!important;display:block!important;min-height:56px}'
 +'.r376-acts .c372-img{aspect-ratio:4/3}'
 +'@media(min-width:640px){.r376-acts{grid-template-columns:repeat(3,1fr)}.r376-acts.r376-one{grid-template-columns:repeat(2,1fr)}'
 +'.r376-title{font-size:32px}.r376-pill{font-size:17.5px;min-height:56px}}'
 +'@media(min-width:900px){.r376-acts{grid-template-columns:repeat(4,1fr)}}'
 /* 級別：手機兩欄、平板四欄填滿 */
 +'@media(min-width:640px){.e372-levels{grid-template-columns:repeat(4,1fr)}}'
 /* 教學卡格（數字／形狀／字母／生字／主題）：手機三欄、平板加欄填滿 */
 +'@media(min-width:640px){.r376-grid3{grid-template-columns:repeat(4,1fr)!important}'
 +'#hy .grid,#fm .grid,#nw .grid{grid-template-columns:repeat(4,1fr)}}'
 +'@media(min-width:900px){.r376-grid3{grid-template-columns:repeat(5,1fr)!important}'
 +'#hy .grid,#fm .grid,#nw .grid{grid-template-columns:repeat(5,1fr)}}'
 /* 平板：舊內頁跟新區同寬（原 body 上限 560px，平板只佔中間一條） */
 +'@media(min-width:640px){body:has(#sj:not(.hide) .r376-bar),body:has(#hy:not(.hide) .r376-bar),'
 +'body:has(#fm:not(.hide) .r376-bar),body:has(#nw:not(.hide) .r376-bar),'
 +'body:has(#sj:not(.hide) .r376-grid3){max-width:908px}}'
 /* 形狀／數字教學卡外觀一致：同高、同圖框；形狀圖本身由圖畫工作者負責 */
 +'.r376-grid3 .cell{min-height:108px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}'
 +'.r376-shape img{width:64px!important;height:64px!important;object-fit:contain!important;display:block;margin:0 auto}'
 +'.r376-shape{font-size:17px;font-weight:700}'
 +'@media(min-width:640px){.r376-grid3 .cell{min-height:128px}.r376-shape img{width:80px!important;height:80px!important}}'
 +'}';
 document.head.appendChild(st);
}catch(e){}

/* ---------- 路線脈絡 ---------- */
var ACT_ZONE={cards:'z1',write:'z1',search:'z1',mistakes:'z1',wordlist:'z1',zhuyin:'z1',
 radical:'z1',strokes:'z1',detective:'z1',contrast:'z1',workshop:'z1',
 storybook:'z2',stories:'z2',idioms:'z2',fables:'z2',rhymes:'z2',rhymesA:'z2',rhymesB:'z2',reading:'z2',
 talk:'z2',talkWild:'z2',talkSafety:'z2',
 rpg:'z3',listen:'z3',match:'z3',balloon:'z3',blocks:'z3',words:'z3',opposite:'z3',
 direction:'z3',dictation:'z3',reorder:'z3',fm:'z3',
 map:'z4',missions:'z4',kindergarten:'z4',diversity:'z4',sports:'z4',winter:'z4',
 safety:'z5',safetyWild:'z5',safetySchool:'z5',hygiene:'z5',why:'z5',whyNature:'z5',
 whyBody:'z5',whyAnimals:'z5',whyPlants:'z5',whyAtHome:'z5',whyTown:'z5',whyFeelings:'z5',
 english:'z6',vocab:'z6',phonics:'z6',maths:'z6',tenframe:'z6',mth6:'z6',cookies:'z6',
 avatar:'z7',stickers:'z7'};
var SHARED={race:['z3','z6'],fav:['z1','z7']};   /* 兩區都有卡：跟實際入口 */
var HOME_ACTS={lesson:1,dailyQuiz:1,dailySee:1,review:1,plan:1,mission:1};
function rememberScroll(k){if(k)S.scrolls[k]=window.scrollY||0}
function restoreScroll(k){var y=S.scrolls[k];
 if(typeof y==='number'&&y>0)setTimeout(function(){try{window.scrollTo(0,y)}catch(e){}},60)}
function curScrollKey(){
 var id=visId(),r=el(id);if(!r)return null;
 var bar=r.querySelector('.r376-bar');
 if(bar)return 'hub:'+bar.getAttribute('data-r376bar');
 if(id==='v2zone'&&r.querySelector('.u371'))return S.zone?'zone:'+S.zone:null;
 return null;
}
function hubKindOf(r){
 if(!r)return null;
 var bar=r.querySelector('.r376-bar');
 return bar?bar.getAttribute('data-r376bar'):null;
}

/* ---------- 目的地 ---------- */
function goZone(z){z=z||S.zone;if(!z||!window.ZZ371)return false;
 S.act=null;S.parentInner=null;ZZ371.zone(z);restoreScroll('zone:'+z);return true}
function goHub(kind){
 S.parentInner=null;
 try{
  if(kind==='maths'){S.zone='z6';S.act='maths';sjH('m')}
  else if(kind==='english'){S.zone='z6';S.act='english';sjH('e')}
  else if(kind==='vocab'){S.zone='z6';S.act='vocab';EN2_M()}
  else if(kind==='hygiene'){S.zone='z5';S.act='hygiene';hyM()}
  else if(kind==='fm'){S.zone='z3';S.act='fm';fmM()}
  else if(kind==='kindergarten'){S.zone='z4';S.act='kindergarten';NW.hub()}
  else return false;
 }catch(e){return false}
 transform();restoreScroll('hub:'+kind);return true;
}
function hubBack(kind){
 if(kind==='vocab'&&S.srcOf.vocab==='hub:english')return goHub('english');
 var z={maths:'z6',english:'z6',vocab:'z6',hygiene:'z5',fm:'z3',kindergarten:'z4'}[kind];
 return goZone(z||S.zone);
}
function parentSess(){try{return !!(window.BACK370&&BACK370._test.pSess())}catch(e){return false}}
/* 家長會話未完（真係過了密碼、未返主頁）先可直接切回家長容器，區內不重問密碼；
   會話已完就交回原有 show() 守衛，要密碼。做法跟 back370 還原家長層一致。 */
function goParent(zone){
 zone=zone||S.parentInner||S.parentZone||'prog';S.parentInner=null;
 if(!parentSess()){try{show('parent')}catch(e){}return true}
 try{if(typeof clr==='function')clr()}catch(e){}
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
 IDS.forEach(function(x){var e=el(x);if(e)e.classList.toggle('hide',x!=='parent')});
 var g=el('v2start');if(g)g.style.display='none';
 if(window.V222&&V222.ptab)try{V222.ptab(zone)}catch(e){}
 S.parentZone=zone;return true;
}
function exitDest(){
 /* 寫死「返主頁／home()」的返回：按實際入口定目的地，回傳函數或 null（照原路） */
 var id=visId();
 if(S.parentInner)return function(){goParent()};
 if(id==='detail'){
  if(S.detailSrc==='cards')return function(){ZZ371.cards(S.cardsLv||undefined)};
  if(S.detailSrc==='search')return function(){S.act='search';ZZ371.go('search')};
  if(S.detailSrc==='home'||!S.zone)return null;
  return function(){goZone()};
 }
 if(!S.zone)return null;                     /* 今日課堂／今日一字等主頁活動：返新主頁 */
 if(S.act==='whyNature')return function(){S.act='why';ZZ371.why()};
 if(S.act==='rhymesA'||S.act==='rhymesB')return function(){ZZ371.go('rhymes')};
 if(S.act==='talkWild'||S.act==='talkSafety')return function(){ZZ371.go('talk')};
 if(S.act==='safetyWild'||S.act==='safetySchool')return function(){ZZ371.go('safety')};
 if(S.act==='reorderGame')return function(){ZZ371.go('reorder')};
 if(S.act==='adv')return function(){ZZ371.cards(S.cardsLv||undefined)};
 return function(){goZone()};
}

/* ---------- 點擊追蹤＋返回改道（window 捕捉，先於 unify371 的 document 捕捉） ---------- */
var ENTRY_OC=[[/^CK285_open\(\)$/,'cookies'],[/^RACE290_open\(\)$/,'race'],
 [/^V221\.tenFrame\(\)$/,'tenframe'],[/^MTH6_menu\(\)$/,'mth6'],[/^EN2_M\(\)$/,'vocab']];
function onClick(e){
 var b=e.target&&e.target.closest?e.target.closest('button,[onclick]'):null;
 if(!b)return;
 var oc=(b.getAttribute('onclick')||'').trim(),t=txt(b);
 if(b.id==='v231home'){S.zone=null;S.act=null;S.parentInner=null;return}
 if(b.closest&&b.closest('#v231nav'))return;   /* 底部返回會轉按頂部掣，脈絡不可清 */
 var id=visId(),root=el(id);
 /* 家長區內點擊：記低分區與內頁（溫習／工作紙／預覽） */
 if(b.closest&&b.closest('#parent')){
  var pm=/V222\.ptab\('([a-z]+)'\)/.exec(oc);
  if(pm)S.parentZone=pm[1];
  else{try{S.parentZone=ZZ371._test.pCur()||S.parentZone}catch(x){}
   if(/startReview|startQuiz|V210\.wsHome|V2\.previewPrint|V268\.printList/.test(oc)){
    S.parentInner=S.parentZone;S.act=null;S.zone=null}}
  return;
 }
 /* 覆蓋頁（造型／錄音）與入口、密碼頁：原有關閉／守衛不碰 */
 if(b.closest&&b.closest('#avpage,#v271page,#v2start'))return;
 if(root&&root.querySelector&&root.querySelector('#a364page'))return;
 /* 科目活動入口：記低實際入口（新區定科目頁） */
 for(var i=0;i<ENTRY_OC.length;i++)if(ENTRY_OC[i][0].test(oc)){
  var kind=hubKindOf(root);
  rememberScroll(curScrollKey());
  S.srcOf[ENTRY_OC[i][1]]=kind?('hub:'+kind):'zone';
  S.act=ENTRY_OC[i][1];
  if(ENTRY_OC[i][1]!=='race'||!S.zone)S.zone=ACT_ZONE[ENTRY_OC[i][1]]||S.zone||'z6';
  if(ENTRY_OC[i][1]==='tenframe')setTimeout(function(){
   if(visId()!=='sj'){try{show('sj')}catch(x){}}transform()},30);
  return;
 }
 if(/^NW\.go\(/.test(oc)&&!/^←/.test(t)){if(hubKindOf(root)==='kindergarten'){S.nwFrom='hub';rememberScroll('hub:kindergarten')}return}
 if(/^(sjL|sjS)\(/.test(oc)){rememberScroll(curScrollKey());return}
 if(/^(open|V210\.open|V26\.openChar|V221\.openChar|V220\.openChar)\(/.test(oc)||(b.closest&&b.closest('#grid'))){
  S.detailSrc=el('u371gridslot')&&id==='v2zone'&&root.querySelector('#u371gridslot')?'cards'
   :(id==='v2zone'&&root.querySelector('#u371searchslot')?'search'
   :(id==='home'?'home':'zone'));
  rememberScroll(curScrollKey());return;
 }
 /* ---- 返回掣 ---- */
 var isBack=/^←/.test(t)&&!/上一個|Previous/.test(t);
 if(!isBack)return;
 if(b.closest&&b.closest('.u371,#parent'))return;      /* 新殼返回本身正確 */
 if(b.classList&&b.classList.contains('r376-pill'))return;
 function stop(){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation()}
 if(oc==='CK285_exit()'||oc==='RACE290_exit()'){
  var act=oc==='CK285_exit()'?'cookies':'race';
  if(S.srcOf[act]==='hub:maths')return;                 /* 科目頁入：原路返科目頁（已換新列） */
  stop();
  try{window[oc.slice(0,-2)]()}catch(x){}               /* 先行原有清理（停計時器），同步改道不閃舊頁 */
  goZone(S.zone||'z6');return;
 }
 if(oc==='sjM()'){
  if((S.act==='tenframe'||S.act==='mth6')&&S.srcOf[S.act]!=='hub:maths'&&id==='sj'
     &&!hubKindOf(root)){stop();goZone('z6');return}
  return;                                                /* 教學卡／挑戰／完成頁：返科目頁本身正確 */
 }
 if(oc==='NW.hub()'){
  if(S.act==='winter'){stop();goZone('z4');return}
  if(S.act==='safetyWild'||S.act==='safetySchool'){stop();ZZ371.go('safety');return}
  if(S.act==='talkWild'||S.act==='talkSafety'){stop();ZZ371.go('talk');return}
  if(S.nwFrom==='hub')return;                            /* 幼稚園主題：返幼稚園頁正確 */
  if(S.zone&&S.zone!=='z4'){stop();goZone();return}
  return;
 }
 if(/^NW\.go\('(wildlife|safety)'\)$/.test(oc)&&(S.act==='talkWild'||S.act==='talkSafety')){
  stop();ZZ371.go('talk');return;                        /* 對話實際上一層是情境對話頁，不是主題頁 */
 }
 if(oc==="V26.open('song')"&&S.act==='rhymesB'){stop();ZZ371.go('rhymes');return}
 if(oc==="show('home')"||/^(V220|V221|V227|V230|V26)\.home\(\)$/.test(oc)){
  var d=exitDest();if(d){stop();d()}
  return;
 }
}
try{window.addEventListener('click',onClick,true)}catch(e){}

/* ---------- 包新區殼入口（記脈絡、十格板切畫面、重組句子標題） ---------- */
function wrapShell(){
 var Z=window.ZZ371;if(!Z||Z._r376)return !!Z;
 Z._r376=true;
 var _zone=Z.zone;Z.zone=function(id){S.zone=id;S.act=null;S.parentInner=null;S.nwFrom=null;
  var r=_zone.apply(this,arguments);soon();return r};
 var _cards=Z.cards;Z.cards=function(lv){S.zone='z1';S.act='cards';if(lv)S.cardsLv=lv;
  var r=_cards.apply(this,arguments);
  try{var on=document.querySelector('[data-u371lv].on');if(on)S.cardsLv=on.getAttribute('data-u371lv')}catch(e){}
  soon();return r};
 var _why=Z.why;Z.why=function(){S.zone='z5';S.act='why';var r=_why.apply(this,arguments);soon();return r};
 var _re=Z.reorder;Z.reorder=function(){S.zone='z3';S.act='reorderGame';
  var r=_re.apply(this,arguments);soon();return r};
 var _adv=Z.adv;Z.adv=function(lv){S.zone='z1';S.act='adv';if(lv)S.cardsLv=lv;
  var r=_adv.apply(this,arguments);soon();return r};
 var _go=Z.go;Z.go=function(a){
  var id=visId(),root=el(id);
  rememberScroll(curScrollKey());
  var sub=root&&root.querySelector?root.querySelector('[data-u371page]'):null;
  S.actFrom=sub?('sub:'+sub.getAttribute('data-u371page')):(id==='home'?'home':'zone');
  if(HOME_ACTS[a]&&id==='home'){S.zone=null;S.detailSrc='home'}
  else if(SHARED[a]){if(SHARED[a].indexOf(S.zone)<0)S.zone=SHARED[a][0]}
  else if(ACT_ZONE[a])S.zone=ACT_ZONE[a];
  S.act=a;S.parentInner=null;
  if(a==='safetyWild'||a==='safetySchool'||a==='talkWild'||a==='talkSafety')S.nwFrom='sub';
  if(a==='kindergarten')S.nwFrom=null;
  if(a==='write')S.detailSrc='zone';
  if(['cookies','race','tenframe','mth6','vocab'].indexOf(a)>=0)S.srcOf[a]='zone';
  var r=_go.apply(this,arguments);
  if(a==='tenframe'&&visId()!=='sj'){try{show('sj')}catch(e){}}  /* 原模組只畫 #sj 不切換 */
  transform();soon();return r};
 return true;
}
(function waitShell(n){if(wrapShell()||n>60)return;setTimeout(function(){waitShell(n+1)},150)})(0);

/* ---------- 舊分頁列換新區返回列＋卡格整理 ---------- */
var TITLES={maths:['數學','數學','Maths'],english:['English','English','English']};
function isOldTabs(t){
 return [...t.querySelectorAll('button')].some(function(b){
  return /^(sjH\(|hyM\(\)|fmM\(\)|NW\.hub\(\))/.test((b.getAttribute('onclick')||'').trim())});
}
function transformHub(id){
 var r=el(id);if(!r||r.classList.contains('hide'))return;
 var tabs=[...r.querySelectorAll('.tabs')].filter(isOldTabs)[0];
 if(tabs){
  var kind;
  if(id==='hy')kind='hygiene';else if(id==='fm')kind='fm';else if(id==='nw')kind='kindergarten';
  else if(r.querySelector('button[onclick^="EN2_T("]'))kind='vocab';
  else kind=(typeof SJ!=='undefined'&&SJ.sub==='e')?'english':'maths';
  var bar=document.createElement('div');
  bar.className='r376-bar';bar.setAttribute('data-r376bar',kind);
  bar.innerHTML='<button type="button" class="r376-pill" onclick="ROUTES376.hubBack(\''+kind+'\')">← '
   +esc(L(['返回','返回','Back']))+'</button><span class="sp"></span>'
   +'<button type="button" class="r376-pill" onclick="show(\'home\')" aria-label="'
   +esc(L(['主頁','主頁','Home']))+'">🏠</button>';
  tabs.parentNode.replaceChild(bar,tabs);
  if(TITLES[kind]&&!r.querySelector('h2')){
   var h=document.createElement('h2');h.className='r376-title';h.textContent=L(TITLES[kind]);
   bar.parentNode.insertBefore(h,bar.nextSibling);
  }
  if(!S.act||['maths','english','vocab','hygiene','fm','kindergarten'].indexOf(kind)>=0
     &&['cookies','race','tenframe','mth6'].indexOf(S.act)<0)S.act=kind;
 }
 var kind2=hubKindOf(r);
 if(id==='sj'&&(kind2==='maths'||kind2==='english')&&!r.querySelector('.r376-acts')){
  var order=['V221.tenFrame()','MTH6_menu()','CK285_open()','RACE290_open()','EN2_M()'];
  var btns=order.map(function(oc){
   return [...r.querySelectorAll('button')].find(function(b){
    return (b.getAttribute('onclick')||'').trim()===oc})}).filter(Boolean);
  if(btns.length){
   var h3=document.createElement('h3');h3.className='sec';
   h3.textContent=L(['更多活動','更多活動','More activities']);
   var g=document.createElement('div');
   g.className='r376-acts'+(btns.length===1?' r376-one':'');
   btns.forEach(function(b){
    var w=b.parentNode;g.appendChild(b);
    if(w&&w!==r&&!w.querySelector('button'))w.style.display='none';  /* 舊「（新）：」小標題收起，內容卡保留 */
   });
   r.appendChild(h3);r.appendChild(g);
  }
 }
 /* 教學卡格標記＋形狀卡 */
 [...r.querySelectorAll('div')].forEach(function(d){
  if(d.classList.contains('r376-grid3'))return;
  var bs=[...d.children].filter(function(c){return c.tagName==='BUTTON'});
  if(bs.length>1&&bs.every(function(b){
    return /^(sjL|EN2_T|EN2_W)\(/.test((b.getAttribute('onclick')||'').trim())}))
   d.classList.add('r376-grid3');
 });
 if(id==='sj'&&typeof SJ!=='undefined'&&SJ.L){
  [...r.querySelectorAll('button')].forEach(function(b){
   var m=/^sjL\((\d+)\)$/.exec((b.getAttribute('onclick')||'').trim());
   if(m&&SJ.L[+m[1]]&&SJ.L[+m[1]].t==='s')b.classList.add('r376-shape');
  });
 }
}

/* ---------- 畫面身分（back370 錨點 data-r376key） ---------- */
function pageKey(id,r){
 if(!r||id==='home'||id==='parent')return null;
 var bar=hubKindOf(r);
 if(bar)return 'hub:'+bar;
 var u=r.querySelector('.u371');
 if(u){
  var pg=u.getAttribute('data-u371page');
  if(pg)return 'sub:'+pg;
  if(r.querySelector('#u371gridslot'))return 'cards:'+(S.cardsLv||'');
  if(r.querySelector('#u371searchslot'))return 'sub:search';
  var h2=u.querySelector('h2');return 'zone:'+(S.zone||'')+':'+txt(h2);
 }
 var backs=[...r.querySelectorAll('button')].filter(function(b){
  return /^←/.test(txt(b))&&!/上一個|Previous/.test(txt(b))});
 var backOc=backs.length?(backs[0].getAttribute('onclick')||'').trim():'';
 var ocs=[...r.querySelectorAll('[onclick]')].map(function(b){
  return (b.getAttribute('onclick')||'').trim()}).filter(Boolean);
 /* 活動進行中換題／換場景不算新一層：以模組前綴認身分 */
 var joined=ocs.join(' ');
 if(/CK285_/.test(joined))return 'act:cookies';
 if(/RACE290_/.test(joined))return 'act:race';
 if(/V221\.ten(Tap|Ans)/.test(joined)||(S.act==='tenframe'&&id==='sj'))return 'act:tenframe';
 if(id==='quiz')return 'act:quiz:'+(S.act||'');
 if(id==='gm')return 'act:gm:'+(S.act||'');
 if(id==='detail')return 'detail';
 if(id==='write')return 'write';
 if(/sjA\(/.test(joined))return 'act:sjchallenge';
 var h=txt(r.querySelector('h1,h2,h3'));
 if(/一次就啱|一次就對|You got \d|答啱 \d|答對 \d/.test(h))h='done:'+backOc;
 var pager=[...r.querySelectorAll('button')].some(function(b){return /上一個|Previous/.test(txt(b))});
 var pre=ocs.slice(0,4).map(function(o){return o.split(/[(\s]/)[0]}).join(',');
 return id+'|'+backOc+'|'+(pager?'':h)+'|'+pre;
}
function transform(){
 try{
  if(gateOn())return;
  ['sj','hy','fm','nw'].forEach(transformHub);
  var id=visId(),r=el(id);
  /* 重組句子頁標題誤用聽寫卡（unify371 加雪地冒險後索引移位）：只改標題文字 */
  var rp=r&&r.querySelector?r.querySelector('[data-u371page="reorder"] h2'):null;
  if(rp&&/聽寫|Dictation/.test(txt(rp)))rp.textContent=L(['重組句子','重組句子','Sentence building']);
  /* 返回掣標籤跟實際目的地一致（不再寫返主頁卻返新區） */
  if(r&&S.zone&&id!=='parent'){
   [...r.querySelectorAll('button')].forEach(function(b){
    var oc=(b.getAttribute('onclick')||'').trim(),t=txt(b);
    if(oc==="show('home')"&&/^←\s*(返主頁|首頁|Home)$/.test(t)&&!b.closest('.u371'))
     b.textContent='← '+L(['返回','返回','Back']);
   });
  }
  if(r){var k=pageKey(id,r);
   if(k&&r.getAttribute('data-r376key')!==k)r.setAttribute('data-r376key',k);
   if(!k)r.removeAttribute('data-r376key');}
 }catch(e){}
}
var t=0;
function soon(){if(t)return;t=setTimeout(function(){t=0;transform()},40)}
try{new MutationObserver(soon).observe(document.body,{childList:true,subtree:true})}catch(e){}
setTimeout(transform,300);

window.ROUTES376={hubBack:hubBack,goZone:goZone,goHub:goHub,transform:transform,
 _test:{state:function(){return JSON.parse(JSON.stringify(S))},pageKey:pageKey,visId:visId}};
})();

/* v191 家長區旋轉自癒（獨立 IIFE，唔依賴上面模組狀態）：
   真機證據（建置 7，iPhone）：家長區使用期間旋轉至橫向後，內容層整片空白、
   只剩浮動「主頁／返回」掣，多次按返回無反應，須強制結束程式先回復；同一流程
   喺無頭 Chromium（暫存／組裝副本、直向／橫向／旋轉來回、多個分頁與捲動位置）
   DOM 與版面全部正常，指向 WKWebView 旋轉後內容合成層停頓，唔係 DOM 被破壞。
   處理：方向翻轉（resize／orientationchange 去抖）後——
   (1) 對家長頁容器做一次合成層重繪提示（transform 切換一幀），逼 WebView 重畫；
   (2) 以目前捲動位置 scrollTo 一次，重新同步捲動視圖；
   (3) 家長頁可見時以目前分頁 V222.ptab(zone) 冪等重畫一次（applyP 重新決定
       每個子元素顯示狀態）；健康時版面不變，代價只係捲動回到頂部。 */
(function(){
 try{
  if(window.__zzRot191)return; window.__zzRot191=1;
  var land=(window.innerWidth>window.innerHeight),tm=0;
  function heal(){
   var par=document.getElementById('parent'); if(!par||par.classList.contains('hide'))return;
   var pg=document.getElementById('pg'); if(!pg)return;
   try{ pg.style.transform='translateZ(0)';
        requestAnimationFrame(function(){ pg.style.transform=''; }); }catch(e){}
   try{ window.scrollTo(window.scrollX||0,window.scrollY||0); }catch(e){}
   /* 家長頁可見時一律以目前分頁冪等重畫一次：applyP 會按目前分頁重新決定
      每個子元素嘅顯示狀態，任何「全部隱藏／顯示狀態錯亂」都可即時復原；
      健康時只係重選目前分頁，版面不變（捲動會回到頂部，屬可接受取捨）。 */
   if(window.V222&&V222.ptab){
    var z='prog';
    try{ var pz=window.ZZ371&&ZZ371._test&&ZZ371._test.pCur&&ZZ371._test.pCur(); if(pz)z=pz; }catch(e){}
    try{ V222.ptab(z); }catch(e){}
   }
  }
  function chk(){
   var l=(window.innerWidth>window.innerHeight);
   if(l===land)return; land=l;
   clearTimeout(tm); tm=setTimeout(heal,350);
   setTimeout(heal,1100);
  }
  window.addEventListener('resize',chk);
  window.addEventListener('orientationchange',chk);
  window.__zzRotHeal191=heal;
 }catch(e){}
})();

/* v192 朗讀缺聲收尾＋家長朗讀聲音檢查（獨立 IIFE；Wing 2026-12-20 批准）：
   背景：建置 8 真機——太太 iPhone「一齊唱」有聲，Mona 已更新至 1.0 (8)、
   真人錄音有聲，但「一齊唱」仍無聲（其裝置未確認已下載粵語系統聲音）。
   產品決定：外國用家不會自行下載中文聲音，程式不可靜默失敗。
   本模組做三件事（不改既有朗讀後備鏈邏輯，只在其失敗盡頭加提示）：
   (1) 定義網頁層 window.ZiziVoiceMissing(lang)：顯示可關閉的小提示（不全屏、
       不阻擋操作），每 session 最多一次（sessionStorage 鍵 v192vm，與 iOS
       橋接預設提示共用同一節流與同一橫額元素 #v192vb，不雙重彈出）。
       iOS 原生後備鏈盡頭呼叫此掛鉤；網頁路徑則由下方 speechSynthesis.speak
       包裝偵測「要求中文＋清單已載入＋完全無中文聲音」時呼叫。
   (2) 家長頁（#pg，家長鎖之後）加「朗讀聲音檢查」小區，置於既有 v2.17
       語音測試區之後（同屬「設定」分頁）：按鈕檢查可用中文聲音——iOS 包內
       用原生 ZiziNative.checkVoices 介面，其餘用 speechSynthesis.getVoices()
       （處理 voiceschanged 非同步）；結果純文字三種：有粵語／有其他中文
       後備／完全沒有（附 iOS 與 Android 下載步驟）。三種語言模式文字齊全。
   (3) 原生介面不可用或逾時未回應時，自動退回網頁層 getVoices() 檢查。 */
(function(){
 try{
  if(window.__zzV192)return; window.__zzV192=1;
  function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
  function L3(zh,en){var e=eb();return e===2?en:(e===1?zh+' / '+en:zh)}
  function LP(zh,en){var e=eb();return e===2?en:(e===1?zh+'<br><span class="sub">'+en+'</span>':zh)}

  /* ---------- (1) 缺聲提示 ---------- */
  function vmShown(){try{return !!sessionStorage.getItem('v192vm')}catch(e){return !!window.__v192vmShown}}
  /* 節流與既有無聲橫額（SPK272 fail 鍵 v272vb、V265VB 鍵 v265vb）共用：
     本提示顯示後同時標記該兩鍵，令既有橫額不再於同一 session 重複彈出；
     反之既有橫額已顯示時，本提示亦只標記不重複顯示（見 showVM）。 */
  function vmMark(){try{sessionStorage.setItem('v192vm','1');sessionStorage.setItem('v272vb','1');sessionStorage.setItem('v265vb','1')}catch(e){} window.__v192vmShown=true;}
  function showVM(lang){
   if(vmShown())return; vmMark();
   try{
    if(document.getElementById('v192vb')||document.getElementById('v265vb'))return;
    if(!document.getElementById('v192vbsty')){
     var st=document.createElement('style');st.id='v192vbsty';
     st.textContent='#v192vb{position:fixed;top:0;left:0;right:0;z-index:9961;background:#fff3cd;color:#664d03;border-bottom:2px solid #ffca2c;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 10px;font-size:15px;line-height:1.45;display:flex;gap:10px;align-items:flex-start;box-shadow:0 2px 8px rgba(0,0,0,.18)}#v192vb .vb-t{flex:1}#v192vb button{flex:none;margin:0}';
     document.head.appendChild(st);
    }
    var plat='other'; try{plat=(window.vbPlat&&vbPlat())||'other'}catch(e){}
    var zh,en;
    if(plat==='ios'){
     zh='🔇 此裝置尚未下載中文朗讀聲音，粵語／國語朗讀會無聲。請到「設定 → 輔助使用 → 朗讀內容 → 聲音 → 中文」下載粵語或國語聲音（免費，只需一次）。';
     en='No Chinese read-aloud voice is downloaded on this device yet, so Cantonese / Mandarin read-aloud will be silent. Go to Settings → Accessibility → Spoken Content → Voices → Chinese and download a Cantonese or Mandarin voice (free, one time only).';
    }else if(plat==='android'){
     zh='🔇 此裝置尚未下載中文朗讀聲音，粵語／國語朗讀會無聲。請到「設定 → 文字轉語音 → 安裝語音資料」下載粵語（香港）或國語聲音（免費，只需一次）。';
     en='No Chinese read-aloud voice is downloaded on this device yet, so Cantonese / Mandarin read-aloud will be silent. Go to Settings → Text-to-speech → Install voice data and download Cantonese (Hong Kong) or Mandarin (free, one time only).';
    }else{
     zh='🔇 此裝置尚未下載中文朗讀聲音，粵語／國語朗讀會無聲。iPhone／iPad 請到「設定 → 輔助使用 → 朗讀內容 → 聲音 → 中文」下載；Android 請到「設定 → 文字轉語音 → 安裝語音資料」下載粵語或國語聲音（免費，只需一次）。';
     en='No Chinese read-aloud voice is downloaded on this device yet, so Cantonese / Mandarin read-aloud will be silent. On iPhone / iPad: Settings → Accessibility → Spoken Content → Voices → Chinese. On Android: Settings → Text-to-speech → Install voice data. Download a Cantonese or Mandarin voice (free, one time only).';
    }
    var e=eb();
    var d=document.createElement('div');d.id='v192vb';
    d.innerHTML='<div class="vb-t">'+(e===2?en:(e===1?zh+'<br><span style="font-size:13px;opacity:.85">'+en+'</span>':zh))+'</div>';
    var btn=document.createElement('button');btn.className='btn l';btn.setAttribute('aria-label','close');btn.textContent='✕';
    btn.onclick=function(){try{d.remove()}catch(x){}};
    d.appendChild(btn);
    document.body.appendChild(d);
   }catch(e){}
  }
  window.ZiziVoiceMissing=showVM;
  window.__zzVoiceMissing192=showVM;

  /* ---------- (2) 聲音檢查 ---------- */
  function zhOf(vs){
   var yue=null,any=null;
   for(var i=0;i<(vs||[]).length;i++){
    var l=((vs[i]&&vs[i].lang)||'').toLowerCase();
    if(!any&&/^(zh|yue|cmn)/.test(l))any=vs[i];
    if(!yue&&/^(zh-hk|yue)/.test(l))yue=vs[i];
   }
   return {yue:yue,any:any};
  }
  function classifyWeb(vs){var z=zhOf(vs);return z.yue?1:(z.any?2:3)}
  function classifyNative(st){
   if(!st)return 0;
   var cf=st.chosenFor||{},hk=cf['zh-HK'];
   if(hk&&/hk|yue/i.test(String(hk)))return 1;
   if(st.hasChinese||hk||cf['zh-TW']||cf['zh-CN'])return 2;
   return 3;
  }
  function voicesAsync(cb){
   var ss=window.speechSynthesis;
   if(!ss||typeof ss.getVoices!=='function'){cb([]);return}
   var vs=[]; try{vs=ss.getVoices()||[]}catch(e){}
   if(vs.length){cb(vs);return}
   var done=false;
   function fin(){if(done)return;done=true;var v=[];try{v=ss.getVoices()||[]}catch(e){}cb(v)}
   try{ss.addEventListener('voiceschanged',function(){setTimeout(fin,50)})}catch(e){}
   setTimeout(fin,1200);
  }
  function doCheck(done){
   var nat=null; try{nat=window.ZiziNative}catch(e){}
   if(nat&&nat.isIOSApp&&typeof nat.checkVoices==='function'){
    var called=false;
    try{
     nat.checkVoices(function(st){
      if(called)return; called=true;
      var c=classifyNative(st);
      if(c)done(c); else voicesAsync(function(vs){done(classifyWeb(vs))});
     });
    }catch(e){}
    setTimeout(function(){if(!called){called=true;voicesAsync(function(vs){done(classifyWeb(vs))})}},3600);
    return;
   }
   voicesAsync(function(vs){done(classifyWeb(vs))});
  }
  function resultText(c){
   if(c===1)return LP('✅ 已找到粵語聲音，朗讀會用粵語。','Cantonese voice found — read-aloud will use Cantonese.');
   if(c===2)return LP('⚠️ 未有粵語聲音，會用其他中文聲音（國語）後備朗讀，不會無聲。','No Cantonese voice — another Chinese (Mandarin) voice will be used as a fallback, so read-aloud will not be silent.');
   return LP('❌ 未找到任何中文聲音，粵語／國語朗讀會無聲。','No Chinese voice found — Cantonese / Mandarin read-aloud will be silent.')
    +'<br>'+LP('iPhone／iPad：設定 → 輔助使用 → 朗讀內容 → 聲音 → 中文，下載粵語或國語聲音（免費，只需一次）。Android：設定 → 文字轉語音 → 安裝語音資料，下載粵語（香港）或國語聲音。','iPhone / iPad: Settings → Accessibility → Spoken Content → Voices → Chinese, download a Cantonese or Mandarin voice (free, one time only). Android: Settings → Text-to-speech → Install voice data, download Cantonese (Hong Kong) or Mandarin.');
  }
  window.V192CHK={
   check:function(){
    var r=document.getElementById('v192vchk-res');
    if(r)r.textContent=L3('檢查緊…','Checking…');
    doCheck(function(c){var rr=document.getElementById('v192vchk-res');if(rr)rr.innerHTML=resultText(c);});
   },
   _classifyWeb:classifyWeb,_classifyNative:classifyNative,_doCheck:doCheck
  };

  /* ---------- 家長頁區塊注入（只入 #pg，家長鎖之後） ---------- */
  function blockHtml(){
   return '<h3 class="sec">🔊 '+L3('朗讀聲音檢查','Read-aloud voice check')+'</h3><div class="story">'
    +'<p>'+LP('檢查這部裝置有沒有可用的中文朗讀聲音。','Check whether this device has a Chinese read-aloud voice available.')+'</p>'
    +'<p><button class="btn" onclick="V192CHK.check()">🔊 '+L3('檢查朗讀聲音','Check read-aloud voices')+'</button></p>'
    +'<p id="v192vchk-res" class="sub"></p></div>';
  }
  function ensureBlock(){
   try{
    var pg=document.getElementById('pg'); if(!pg)return;
    if(document.getElementById('v192vchk'))return;
    var v217=document.getElementById('v217voice'); if(!v217||!v217.parentNode)return;
    var d=document.createElement('div'); d.id='v192vchk'; d.innerHTML=blockHtml();
    v217.parentNode.insertBefore(d,v217.nextSibling);
   }catch(e){}
  }
  try{
   if(typeof drawP==='function'&&!drawP._v192){
    var _dp192=drawP;
    var _dpW192=function(){_dp192();setTimeout(ensureBlock,30)};
    _dpW192._v192=true; drawP=_dpW192;
   }
  }catch(e){}
  try{
   var pg0=document.getElementById('pg');
   if(pg0)new MutationObserver(function(){setTimeout(ensureBlock,40)}).observe(pg0,{childList:true});
  }catch(e){}
  try{
   if(typeof togEB==='function'&&!togEB._v192){
    var _te192=togEB;
    var _teW192=function(){_te192();var d=document.getElementById('v192vchk');if(d)d.remove();setTimeout(ensureBlock,80)};
    _teW192._v192=true; togEB=_teW192;
   }
  }catch(e){}

  /* ---------- (3) 網頁路徑缺聲偵測：包裝 speechSynthesis.speak ---------- */
  try{
   var ss2=window.speechSynthesis;
   if(ss2&&typeof ss2.speak==='function'&&!ss2.speak._v192){
    var _sp192=ss2.speak.bind(ss2);
    var _spW192=function(u){
     try{
      var l=((u&&u.lang)||'').toLowerCase();
      if(/^(zh|yue|cmn)/.test(l)){
       var vs=(typeof ss2.getVoices==='function')?ss2.getVoices():[];
       if(vs&&vs.length&&classifyWeb(vs)===3)showVM(u.lang);
      }
     }catch(e){}
     return _sp192(u);
    };
    _spW192._v192=true;
    ss2.speak=_spW192;
   }
  }catch(e){}
 }catch(e){}
})();
