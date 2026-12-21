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

  /* ---------- (2) 聲音檢查（v201 改雙語判定） ---------- */
  /* v201：v192 版本只判定粵語一邊（有粵語／有其他中文後備／全無），國語
     從未被檢查——Wing 2026-12-21 實測 Android 檢查結果亦只報粵語。今版
     改為粵語族（yue／zh-HK）與國語族（zh-TW／zh-CN／cmn）分開判定、同時
     顯示；兩族互不作對方的「後備」結論（與外殼 v201 不跨族選聲一致）。 */
  function famOf(vs){
   var yue=null,manTW=null,manCN=null;
   for(var i=0;i<(vs||[]).length;i++){
    var l=((vs[i]&&vs[i].lang)||'').toLowerCase().replace(/_/g,'-');
    if(!yue&&/^(yue|zh-hk)(-|$)/.test(l))yue=vs[i];
    if(!manTW&&/^zh-tw(-|$)/.test(l))manTW=vs[i];
    if(!manCN&&/^(zh-cn|zh-hans|cmn)(-|$)/.test(l))manCN=vs[i];
   }
   return {yue:yue,man:manTW||manCN,manTW:manTW,manCN:manCN};
  }
  function classifyWeb(vs){var f=famOf(vs);return {yue:f.yue?1:0,man:f.man?1:0,any:(f.yue||f.man)?1:0}}
  function classifyNative(st){
   if(!st)return null;
   var cf=st.chosenFor||{};
   /* v202：外殼 chosenFor 改回物件 {lang, name, id}（舊建置外殼只回
      語言字串，兩種格式都接受）；判定仍以 lang 為準，name 帶回結果
      顯示實際選中的聲音名稱（Meijia 抑或 Eddy 一眼可辨）。 */
   function cv(k){var v=cf[k];if(!v)return null;var lang=(typeof v==='string')?v:String(v.lang||'');return (lang&&!/^en/i.test(lang))?lang:null}
   function cnm(k){var v=cf[k];if(!v||typeof v==='string')return null;return v.name?String(v.name):null}
   var hk=cv('zh-HK'),tw=cv('zh-TW'),cn=cv('zh-CN');
   var yue=(hk&&/hk|yue/i.test(hk))?1:0;
   var man=(tw||cn)?1:0;
   if(!yue&&!man&&Array.isArray(st.voices)&&st.voices.length){
    var f=famOf(st.voices); yue=f.yue?1:0; man=f.man?1:0;
   }
   return {yue:yue,man:man,any:(yue||man||st.hasChinese)?1:0,
           yueName:yue?cnm('zh-HK'):null,
           manName:man?(cnm('zh-TW')||cnm('zh-CN')):null};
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
      var r=st?classifyNative(st):null;
      if(r)done(r); else voicesAsync(function(vs){done(classifyWeb(vs))});
     });
    }catch(e){}
    setTimeout(function(){if(!called){called=true;voicesAsync(function(vs){done(classifyWeb(vs))})}},3600);
    return;
   }
   voicesAsync(function(vs){done(classifyWeb(vs))});
  }
  function resultText(r){
   var y=r.yue?('✅ '+LP('粵語：已找到粵語聲音，粵語朗讀會用粵語。','Cantonese: voice found — Cantonese read-aloud will use Cantonese.')+(r.yueName?LP('（選用聲音：',' (voice: ')+r.yueName+LP('）',')'):''))
              :('❌ '+LP('粵語：未找到粵語聲音，粵語朗讀會無聲。','Cantonese: no Cantonese voice found — Cantonese read-aloud will be silent.'));
   var m=r.man?('✅ '+LP('國語：已找到國語聲音，國語朗讀會用國語。','Mandarin: voice found — Mandarin read-aloud will use Mandarin.')+(r.manName?LP('（選用聲音：',' (voice: ')+r.manName+LP('）',')'):''))
              :('❌ '+LP('國語：未找到國語聲音，國語朗讀會無聲。','Mandarin: no Mandarin voice found — Mandarin read-aloud will be silent.'));
   var h=y+'<br>'+m;
   if(!r.any)h+='<br>'+LP('下載方法：iPhone／iPad：設定 → 輔助使用 → 朗讀內容 → 聲音 → 中文，下載粵語或國語聲音（免費，只需一次）。Android：設定 → 文字轉語音 → 安裝語音資料，下載粵語（香港）或國語聲音。','How to download: iPhone / iPad: Settings → Accessibility → Spoken Content → Voices → Chinese, download a Cantonese or Mandarin voice (free, one time only). Android: Settings → Text-to-speech → Install voice data, download Cantonese (Hong Kong) or Mandarin.');
   return h;
  }
  window.V192CHK={
   check:function(){
    var r=document.getElementById('v192vchk-res');
    if(r)r.textContent=L3('檢查緊…','Checking…');
    doCheck(function(res){var rr=document.getElementById('v192vchk-res');if(rr)rr.innerHTML=resultText(res);});
   },
   _classifyWeb:classifyWeb,_classifyNative:classifyNative,_doCheck:doCheck,_famOf:famOf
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
       if(vs&&vs.length&&!classifyWeb(vs).any)showVM(u.lang);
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

/* v193 家長頁問題第二次查修：偵測式自癒（獨立 IIFE，不依賴上面模組狀態）：
   症狀（Wing 2026-12-20 親自澄清，取代先前的橫向判讀）：直向家長頁向下拉
   很多之後，畫面內容消失（空白），浮動「返回」掣無效；建置 9／v192 真機
   發生。v191 按旋轉方向做的自癒屬誤診，完全打不中；本模組與其無關。
   靜態審計（詳見 v193 報告）：家長頁是整頁捲動（#parent／#pg 無自有捲動
   容器、無高度／overflow 規則、無捲動鎖定），內容全量在 DOM 以分頁類別
   隱藏，無分段／延遲渲染；捲動監聽只有頭像淡出與浮動列半透明兩個無害
   處理。Chromium 多情境未能重現，故障疑在 WKWebView 長頁面重繪層。
   今次改為「捲動後量度、異常才復原、逐級升級、留紀錄」：
   (1) scroll（被動監聽，去抖 300ms）及 resize 類事件後，量度家長頁容器
       幾何（#pg 的 bounding rect、首個可見內容子元素位置、與視口相交的
       可見子元素數），異常定義：容器寬或高為 0／容器高度塌陷（<40px 但
       內容 scrollHeight>200）／容器整體移出視口／深捲動時容器橫跨視口
       卻無任何可見子元素與視口相交（空白帶）／頂部時首個內容不在視口內。
   (2) 【v198 修訂】原逐級復原（L1 清樣式／L2 重排／L3 捲回頂部／L4 ptab
       重畫）已全數停用：Claude 在 v197 真包重現並定案，本監看器嘅量法
       唔認 u371-hid，切到非預設分頁後誤判 content-zero-width，L3 令捲動
       彈回 0、L4 重建分頁殼令點按丟失與語言掣閃動——監看器本身就係
       建置 11 新症狀嘅元兇。修法：異常時只記錄、不介入（見 check()）。
   (3) 每次偵測到異常，把量度值寫入 window.__ziziParentGeomLog
       （最近 5 筆，observedOnly:true），供真機回報時讀取；
       另暴露 window.__ziziParentGeomCheck() 手動量度（不復原，只回報）。
   (4) 家長頁不可見或幾何健康時完全不介入：不寫任何樣式、不重畫、不留紀錄。 */
(function(){
 try{
  if(window.__zzPg193)return; window.__zzPg193=1;
  var LOG=[]; window.__ziziParentGeomLog=LOG;
  var tm=0;
  function vw(){return window.innerWidth||document.documentElement.clientWidth||0}
  function vh(){return window.innerHeight||document.documentElement.clientHeight||0}
  function parEl(){return document.getElementById('parent')}
  function pgEl(){return document.getElementById('pg')}
  function parVis(){var p=parEl();return !!(p&&!p.classList.contains('hide'))}
  function firstContent(pg){
   var kids=pg.children;
   for(var i=0;i<kids.length;i++){
    var e=kids[i];
    if(e.classList&&e.classList.contains('v222hid'))continue;
    return e;
   }
   return pg.firstElementChild;
  }
  function measure(){
   var pg=pgEl(); if(!pg)return null;
   var r=pg.getBoundingClientRect();
   var fc=firstContent(pg),fr=null;
   if(fc){var q=fc.getBoundingClientRect();
    fr={tag:fc.tagName,id:fc.id||'',top:Math.round(q.top),left:Math.round(q.left),
        width:Math.round(q.width),height:Math.round(q.height)};}
   var viv=0,kids=pg.children;
   for(var i=0;i<kids.length;i++){
    var e=kids[i];
    if(e.classList&&e.classList.contains('v222hid'))continue;
    var q=e.getBoundingClientRect();
    if(q.height>0&&q.bottom>0&&q.top<vh()&&q.right>0&&q.left<vw())viv++;
   }
   return {vw:vw(),vh:vh(),scrollY:Math.round(window.scrollY||0),
    pg:{top:Math.round(r.top),left:Math.round(r.left),width:Math.round(r.width),
        height:Math.round(r.height),scrollH:pg.scrollHeight||0,
        inline:(pg.getAttribute('style')||'').slice(0,120)},
    fc:fr,visInView:viv};
  }
  function badReason(m){
   if(!m)return null;
   if(!(m.pg.width>0)||!(m.pg.height>0))return 'zero-size';
   if(m.pg.height<40&&m.pg.scrollH>200)return 'collapsed-height';
   if(m.pg.left>=m.vw||m.pg.left+m.pg.width<=0)return 'off-viewport-x';
   if(m.pg.top>=m.vh||m.pg.top+m.pg.height<=0)return 'off-viewport-y';
   if(m.fc){
    if(m.fc.width===0&&m.pg.width>0)return 'content-zero-width';
    if(m.scrollY<=2&&(m.fc.top>=m.vh||m.fc.top+m.fc.height<=0))return 'first-content-out';
   }
   /* 深捲動空白帶：容器橫跨視口、捲動已深入，卻無任何可見子元素與視口相交 */
   if(m.scrollY>m.vh*0.5&&m.pg.top<m.vh&&(m.pg.top+m.pg.height)>0&&m.visInView===0)
    return 'blank-band';
   return null;
  }
  function clearInline(e,props,used,tag){
   if(!e||!e.style)return;
   props.forEach(function(p){
    if(e.style.getPropertyValue(p)){e.style.removeProperty(p);used.push('L1:clear-'+tag+'-'+p);}
   });
  }
  function curZone(){
   var z='prog';
   try{var pz=window.ZZ371&&ZZ371._test&&ZZ371._test.pCur&&ZZ371._test.pCur();if(pz)z=pz;}catch(e){}
   return z;
  }
  function recover(reason,before){
   var used=[],pg=pgEl(),par=parEl(),m=null,bad=null;
   /* L1 清除可疑內聯尺寸／位置／transform */
   clearInline(pg,['height','width','transform','position','left','top','margin-left','margin-top'],used,'pg');
   clearInline(par,['height','width','transform','position','left','top'],used,'parent');
   clearInline(document.body,['overflow','position','height','width','transform'],used,'body');
   clearInline(document.documentElement,['overflow','position','height','width'],used,'html');
   m=measure();bad=badReason(m);
   /* L2 強制重新排版 */
   if(bad&&pg){
    try{pg.style.display='none';void pg.offsetHeight;pg.style.display='';used.push('L2:reflow');}catch(e){}
    m=measure();bad=badReason(m);
   }
   /* v198：原 L3（捲動重設至頂部）與 L4（ptab 重建分頁殼）已移除——
      Claude 在 v197 真包定案：本監看器 firstContent() 只跳過 v222hid、
      唔認 u371-hid，切到非預設分頁後把隱藏嘅舊分頁列 #v222tabs（寬高 0）
      誤判 content-zero-width，L3／L4 正係真機「彈回頂部／分頁掣失效／
      語言掣閃動」嘅來源。recover() 而家最多行 L1／L2，而且 check()
      已唔再呼叫 recover（見下），本函數只留作手動參照。 */
   var entry={t:new Date().toISOString(),reason:reason,before:before,steps:used,
    after:m,ok:!bad,stillBad:bad||null};
   LOG.push(entry); while(LOG.length>5)LOG.shift();
   return entry;
  }
  function check(){
   if(!parVis())return null;
   var m=measure(); if(!m)return null;
   var bad=badReason(m);
   if(!bad)return {healthy:true,measure:m};
   /* v198：偵測到異常只寫入 __ziziParentGeomLog，唔再介入頁面
      （唔呼叫 recover、唔改樣式、唔捲動、唔重畫）。量度本身可能誤判
      （例如唔認 u371-hid 嘅量法），記錄留作診斷，介入先係故障來源。 */
   var entry={t:new Date().toISOString(),reason:bad,before:m,steps:[],
    after:null,ok:false,stillBad:bad,observedOnly:true};
   LOG.push(entry); while(LOG.length>5)LOG.shift();
   return entry;
  }
  function sched(){
   window.__schedFires=(window.__schedFires||0)+1;
   clearTimeout(tm);
   tm=setTimeout(function(){window.__timerFires=(window.__timerFires||0)+1;try{check()}catch(e){window.__timerErr=String(e&&e.stack||e)}},300);
  }
  window.addEventListener('scroll',sched,{passive:true});
  window.addEventListener('resize',sched);
  window.addEventListener('orientationchange',sched);
  try{if(window.visualViewport)visualViewport.addEventListener('resize',sched);}catch(e){}
  window.__ziziParentGeomCheck=function(){
   if(!parVis())return {visible:false};
   var m=measure();return {visible:true,measure:m,bad:badReason(m)};
  };
  window.__ziziParentGeomHeal193=check;
 }catch(e){}
})();

/* v193（Claude 判讀後修復批次；獨立 IIFE）：
   問題一（家長頁深捲動後整片空白）網頁層其餘對策——
   (a) 強制重繪小動作 repaint()：對 #parent 切換 translateZ(0)→讀 offsetHeight
       →還原；在 show()、V222.ptab、浮動掣（#v231nav）按下、pageshow、
       visibilitychange（回到可見）時呼叫。健康時無可見變化。
   (b) 診斷面板：家長頁頂欄（非掣位置）連點 5 下開關 position:fixed 小面板；
       開啟時每 500ms 記錄一行（scrollY／scrollHeight／innerHeight／
       visualViewport／#pg 未隱藏子元素數與首個未隱藏者 rect.top／心跳漂移
       hb／rAF 計數／visibilityState），最多 200 行，存 localStorage 鍵
       v193diag；面板有「複製 Copy」與「關閉 Close」掣。平時完全隱藏。
   問題二（朗讀無聲）網頁層——
   (c) 家長頁 v192「朗讀聲音檢查」區擴充「朗讀測試」：列出裝置可用中文聲音
       清單（語言／名稱／品質）；「朗讀測試」掣在 iOS 包內經原生
       ZiziNative.voiceTest 播放粵語測試句並顯示原生回報（ok／nostart／
       toofast／novoice，連同毫秒與所用聲音）；非 iOS 包以 speechSynthesis
       同樣量度 onstart／onend 顯示網頁版結果。介面見外殼 README 橋接約定。
   v201 改版（Wing 2026-12-21 定案）：「朗讀測試」一次過測兩樣——按一次掣
   先後以粵語請求讀粵語範例句、再以國語請求讀國語（書面語）範例句，逐項
   回報每邊實際選到的聲音與結果，不依賴目前所選語言模式。iOS 包經
   ZiziNative.voiceTest(cb, lang) 分別傳 zh-HK／zh-TW；非 iOS 包以
   speechSynthesis 分別以 zh-HK＋粵語聲、zh-TW＋國語聲播放。 */
(function(){
 try{
  if(window.__zzV193)return; window.__zzV193=1;
  function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
  function L3(zh,en){var e=eb();return e===2?en:(e===1?zh+' / '+en:zh)}

  /* ---------- (a) 強制重繪 ---------- */
  function repaint(){
   var el=document.getElementById('parent'); if(!el)return;
   try{ el.style.transform='translateZ(0)'; void el.offsetHeight; el.style.transform=''; }catch(e){}
  }
  window.__zzRepaint193=repaint;
  try{
   if(typeof window.show==='function'&&!window.show._v193){
    var _sh193=window.show;
    var _shW193=function(){ var r=_sh193.apply(this,arguments); try{repaint();}catch(e){} return r; };
    _shW193._v193=true;
    try{ _shW193._zz390closed=_sh193._zz390closed; _shW193._zz390rec=_sh193._zz390rec; }catch(e){}
    window.show=_shW193;
   }
  }catch(e){}
  try{
   if(window.V222&&typeof V222.ptab==='function'&&!V222.ptab._v193){
    var _pt193=V222.ptab;
    var _ptW193=function(){ var r=_pt193.apply(this,arguments); try{repaint();}catch(e){} return r; };
    _ptW193._v193=true; V222.ptab=_ptW193;
   }
  }catch(e){}
  document.addEventListener('click',function(ev){
   try{ if(ev.target&&ev.target.closest&&ev.target.closest('#v231nav'))setTimeout(repaint,60); }catch(e){}
  },false);
  window.addEventListener('pageshow',function(){ try{repaint();}catch(e){} });
  document.addEventListener('visibilitychange',function(){ try{ if(!document.hidden)repaint(); }catch(e){} });

  /* ---------- (a2) 合成層誘因普查結論（Claude 第三輪量度，v193 定案） ----------
     家長頁本身很輕：無圖片／canvas／SVG／backdrop-filter／will-change／
     動畫／大面積陰影（全域普查同樣無 backdrop-filter 與 will-change）。
     誘因就是 Claude 列明的四項：整頁捲動＋sticky（甲1 已改）、浮動掣捲動
     透明度＋transition（fix372 已移除）、頭像淡出捲動監聽（維持 rAF 節流，
     見報告與 Claude 建議的差異說明）、徽章 filter:grayscale（index.html
     基礎規則已改為只用 opacity .45）。本模組因此不再另加家長頁樣式
     覆蓋，以免擴大回歸面。 */

  /* ---------- (b) 診斷面板 ---------- */
  var DKEY='v193diag', logs=[], timer=0, rafId=0, rafCount=0, lastTick=0, clickN=0, clickT=0;
  try{ var old=JSON.parse(localStorage.getItem(DKEY)||'[]'); if(Array.isArray(old))logs=old.slice(-200); }catch(e){}
  function save(){ try{ localStorage.setItem(DKEY,JSON.stringify(logs.slice(-200))); }catch(e){} }
  function visKids(){
   var pg=document.getElementById('pg'); if(!pg)return {n:0,top:null};
   var n=0,top=null;
   for(var i=0;i<pg.children.length;i++){ var c=pg.children[i]; if(!c.classList||!c.classList.contains('v222hid')){ n++; if(top===null){ try{top=Math.round(c.getBoundingClientRect().top);}catch(e){} } } }
   return {n:n,top:top};
  }
  function line(){
   var now=performance.now();
   var hb=lastTick?Math.round(now-lastTick):500; lastTick=now;
   var vv=window.visualViewport;
   var k=visKids();
   return 'y='+Math.round(window.scrollY||0)
    +' sh='+document.documentElement.scrollHeight
    +' ih='+window.innerHeight
    +' vvpt='+(vv?Math.round(vv.pageTop):-1)
    +' vvot='+(vv?Math.round(vv.offsetTop):-1)
    +' vvh='+(vv?Math.round(vv.height):-1)
    +' vis='+k.n+' firstTop='+(k.top===null?'null':k.top)
    +' hb='+hb+(hb>800?' HB!':'')
    +' raf='+rafCount
    +' vs='+document.visibilityState;
  }
  function render(){
   var pre=document.querySelector('#v193diag pre'); if(pre){ pre.textContent=logs.slice(-30).join('\n'); pre.scrollTop=pre.scrollHeight; }
  }
  function startRec(){
   if(timer)return; lastTick=0;
   var loop=function(){ rafCount++; if(timer)rafId=requestAnimationFrame(loop); };
   timer=setInterval(function(){ logs.push(line()); if(logs.length>200)logs=logs.slice(-200); save(); render(); },500);
   rafId=requestAnimationFrame(loop);
   logs.push(line()); save(); render();
  }
  function stopRec(){ if(timer){clearInterval(timer);timer=0;} if(rafId)cancelAnimationFrame(rafId); rafId=0; }
  function buildPanel(){
   if(document.getElementById('v193diag'))return;
   if(!document.getElementById('v193diagsty')){
    var st=document.createElement('style'); st.id='v193diagsty';
    st.textContent='#v193diag{position:fixed;right:6px;bottom:64px;width:330px;max-width:92vw;z-index:9990;background:#222;color:#e8e8e8;border:2px solid #888;border-radius:10px;padding:8px;font-size:11px;display:none;box-shadow:0 4px 16px rgba(0,0,0,.4)}#v193diag pre{max-height:170px;overflow:auto;white-space:pre-wrap;word-break:break-all;margin:6px 0;font-size:10px;line-height:1.5}#v193diag button{margin:2px 4px 2px 0;padding:4px 10px;font-size:12px}';
    document.head.appendChild(st);
   }
   var d=document.createElement('div'); d.id='v193diag';
   d.innerHTML='<b>🔧 '+L3('診斷紀錄','Diagnostics')+'</b>'
    +'<pre></pre>'
    +'<button type="button" id="v193diag-copy">複製 Copy</button>'
    +'<button type="button" id="v193diag-close">關閉 Close</button>';
   document.body.appendChild(d);
   document.getElementById('v193diag-close').onclick=function(){ togglePanel(false); };
   document.getElementById('v193diag-copy').onclick=function(){
    var txt=logs.join('\n');
    try{ if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt);return;} }catch(e){}
    try{ var ta=document.createElement('textarea'); ta.value=txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }catch(e){}
   };
  }
  function togglePanel(force){
   buildPanel();
   var d=document.getElementById('v193diag'); if(!d)return;
   var open=(typeof force==='boolean')?force:(d.style.display!=='block');
   d.style.display=open?'block':'none';
   if(open){ startRec(); } else { stopRec(); }
  }
  window.V193DIAG={toggle:togglePanel,_logs:function(){return logs.slice();}};
  document.addEventListener('click',function(ev){
   try{
    if(!ev.target||!ev.target.closest)return;
    var bar=ev.target.closest('#parent .bar'); if(!bar)return;
    if(ev.target.closest('button'))return;
    var now=Date.now();
    if(now-clickT>3000)clickN=0;
    clickT=now; clickN++;
    if(clickN>=5){ clickN=0; togglePanel(); }
   }catch(e){}
  },false);

  /* ---------- (c) 朗讀測試（v201 雙語各測一次） ---------- */
  /* v202：原生測試結果新增 voiceName 時一併顯示實際聲音名稱；網頁路徑
     國語測試句改繁體（舊版簡體，全應用程式繁體原則）。 */
  function testResEl(){ return document.getElementById('v193vtest-res'); }
  var testResults={};
  function testLine(label,st){
   var ms=(typeof st.ms==='number')?('（'+Math.round(st.ms)+'ms'+(st.voice?'，'+L3('聲音','voice')+' '+st.voice+(st.voiceName?' '+st.voiceName:''):'')+'）'):'';
   if(st.result==='ok')return '✅ '+label+'：'+L3('成功，已開始朗讀並完成','succeeded — started and finished')+ms;
   if(st.result==='toofast')return '⚠️ '+label+'：'+L3('極快結束，疑似靜默失敗（已開始但幾乎即時結束）','ended almost instantly — suspected silent failure')+ms;
   if(st.result==='nostart')return '⚠️ '+label+'：'+L3('未有開始（2 秒內無開始回報），疑似靜默失敗','did not start within 2 seconds — suspected silent failure')+ms;
   if(st.result==='novoice')return '❌ '+label+'：'+L3('無可用聲音，未能朗讀','no voice available — could not read aloud');
   if(st.result==='cancelled')return '⚠️ '+label+'：'+L3('已取消','cancelled');
   return '⚠️ '+label+'：'+L3('無回應，請再試一次','timed out — please try again');
  }
  function showTestResult(st,fam){
   if(!st)return;
   if(fam){ testResults[fam]=st; var r=testResEl(); if(!r)return;
    var parts=[];
    if(testResults.yue)parts.push(testLine(L3('粵語','Cantonese'),testResults.yue));
    if(testResults.man)parts.push(testLine(L3('國語','Mandarin'),testResults.man));
    r.innerHTML=parts.join('<br>');
    return;
   }
   var r2=testResEl(); if(r2)r2.innerHTML=testLine(L3('朗讀測試','Read-aloud test'),st);
  }
  function pickFromList(vs,fam){
   var yue=null,manTW=null,manCN=null;
   for(var i=0;i<(vs||[]).length;i++){
    var l=((vs[i]&&vs[i].lang)||'').toLowerCase().replace(/_/g,'-');
    if(!yue&&/^(yue|zh-hk)(-|$)/.test(l))yue=vs[i];
    if(!manTW&&/^zh-tw(-|$)/.test(l))manTW=vs[i];
    if(!manCN&&/^(zh-cn|zh-hans|cmn)(-|$)/.test(l))manCN=vs[i];
   }
   return fam==='man'?(manTW||manCN):yue;
  }
  function webTestLeg(fam,done){
   var ss=window.speechSynthesis;
   function fin(st){ showTestResult(st,fam); if(done)done(); }
   if(!ss||typeof ss.speak!=='function'||typeof SpeechSynthesisUtterance==='undefined'){ fin({result:'novoice'}); return; }
   var mand=fam==='man';
   var t0=performance.now(),started=0,finDone=false;
   function fin2(st){ if(finDone)return; finDone=true; fin(st); }
   try{
    var u=new SpeechSynthesisUtterance(mand?'你好，這是朗讀測試。':'你好，呢個係朗讀測試。');
    u.lang=mand?'zh-TW':'zh-HK';
    try{ var vs=ss.getVoices()||[]; var pick=pickFromList(vs,fam); if(pick)u.voice=pick; }catch(e){}
    u.onstart=function(){ started=performance.now(); };
    u.onend=function(){ var base=started||t0; var dur=performance.now()-base; fin2({result:(dur<150?'toofast':'ok'),ms:performance.now()-t0,voice:u.voice?(u.voice.lang||''):u.lang}); };
    u.onerror=function(){ fin2({result:'nostart',ms:performance.now()-t0}); };
    ss.cancel(); ss.speak(u);
    setTimeout(function(){ if(!finDone&&!started)fin2({result:'nostart',ms:performance.now()-t0}); },2000);
   }catch(e){ fin2({result:'novoice'}); }
  }
  function natTestLeg(fam,nat,done){
   var doneOnce=false;
   function fin(st){ if(doneOnce)return; doneOnce=true; showTestResult(st||{result:'timeout'},fam); if(done)done(); }
   try{ nat.voiceTest(function(st){ fin(st); }, fam==='man'?'zh-TW':'zh-HK'); }
   catch(e){ fin({result:'timeout'}); return; }
   setTimeout(function(){ fin({result:'timeout'}); },7000);
  }
  function doTest(){
   var r=testResEl(); if(r)r.textContent=L3('測試緊…','Testing…');
   testResults={};
   var nat=null; try{nat=window.ZiziNative}catch(e){}
   var useNat=!!(nat&&nat.isIOSApp&&typeof nat.voiceTest==='function');
   function leg(fam,next){ if(useNat)natTestLeg(fam,nat,next); else webTestLeg(fam,next); }
   leg('yue',function(){ leg('man',function(){}); });
  }
  var lastListHtml='';
  function renderList(st){
   var items=[];
   if(st&&Array.isArray(st.voices))items=st.voices;
   else{
    try{ var vs=(window.speechSynthesis&&speechSynthesis.getVoices())||[]; for(var i=0;i<vs.length;i++){ var l=(vs[i].lang||'').toLowerCase(); if(/^(zh|yue|cmn)/.test(l))items.push({lang:vs[i].lang,name:vs[i].name,quality:'default'}); } }catch(e){}
   }
   var h;
   if(!items.length){ h=L3('（未有可用中文聲音清單）','(No Chinese voice list available)'); }
   else{
    h='<b>'+L3('可用中文聲音','Available Chinese voices')+'</b>';
    for(var j=0;j<items.length;j++){ var v=items[j]; h+='<br>・'+String(v.lang||'')+' — '+String(v.name||'')+'（'+(v.quality==='premium'?L3('特級','premium'):(v.quality==='enhanced'?L3('增強','enhanced'):L3('預設','default')))+'）'; }
   }
   /* 家長頁區塊會被其他模組重建而抹走內容：先存底，ensureVT 重建時還原 */
   lastListHtml=h;
   var d=document.getElementById('v193vlist'); if(d)d.innerHTML=h;
  }
  function refreshList(){
   /* 原生 checkVoices 的結果會寫入 window.ZiziVoiceStatus（橋接行為，
      v192 檢查本身亦經同一介面）：輪詢該狀態取得含 voices 的最新結果，
      避免與檢查流程各自呼叫、互相覆寫。無原生介面時直接走網頁清單。 */
   var nat=null; try{nat=window.ZiziNative}catch(e){}
   if(!(nat&&nat.isIOSApp&&typeof nat.checkVoices==='function')){ renderList(null); return; }
   var tries=0;
   (function poll(){
    var st=null; try{st=window.ZiziVoiceStatus}catch(e){}
    if(st&&Array.isArray(st.voices)){ renderList(st); return; }
    if(++tries>10){ renderList(st||null); return; }
    setTimeout(poll,300);
   })();
  }
  window.V193VT={test:doTest,_showResult:showTestResult,_renderList:renderList,_refreshList:refreshList};
  try{
   if(window.V192CHK&&!V192CHK.check._v193){
    var _ck193=V192CHK.check;
    var _ckW193=function(){ var r=_ck193.apply(this,arguments); setTimeout(refreshList,50); return r; };
    _ckW193._v193=true; V192CHK.check=_ckW193;
   }
  }catch(e){}
  function ensureVT(){
   try{
    var host=document.getElementById('v192vchk'); if(!host)return;
    if(document.getElementById('v193vt'))return;
    var story=host.querySelector('.story')||host;
    var d=document.createElement('div'); d.id='v193vt';
    d.innerHTML='<p><button class="btn" id="v193vtest-btn" onclick="V193VT.test()">🎙️ '+L3('朗讀測試','Read-aloud test')+'</button></p>'
     +'<p id="v193vtest-res" class="sub"></p><div id="v193vlist" class="sub"></div>';
    story.appendChild(d);
    if(lastListHtml){ var nl=d.querySelector('#v193vlist'); if(nl)nl.innerHTML=lastListHtml; }
    setTimeout(refreshList,300);
   }catch(e){}
  }
  try{
   var pg1=document.getElementById('pg');
   if(pg1)new MutationObserver(function(){setTimeout(ensureVT,40)}).observe(pg1,{childList:true});
  }catch(e){}
  try{
   if(typeof togEB==='function'&&!togEB._v193vt){
    var _te193=togEB;
    var _teW193=function(){_te193();setTimeout(ensureVT,120)};
    _teW193._v193vt=true; togEB=_teW193;
   }
  }catch(e){}
  setTimeout(ensureVT,800); setTimeout(ensureVT,2500);
 }catch(e){}
})();
