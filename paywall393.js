/* 《字字有故事》付費牆模組 paywall393（2026-12-17，甲部分：介面與狀態機）
   =====================================================================
   已拍板規格（Wing 2026-12-15／2026-12-17，不可改動）：
   - 一次解鎖 CA$19.99，非訂閱；正式購買只經 App Store（StoreKit）進行，
     網頁版不收集任何付款資料，本模組只做介面與本機狀態機。
   - 免費：N、K1、K2 共 85 字、安全內容、一個兒童檔案、基本造型和星星、
     備份、今日課堂只用已開放內容；免費樣本：分級故事 3 篇、四字成語 3 句、
     寓言 3 則（按成語方式）、點解小百科 3 篇、加拿大主題 8 個、運動 2 項、
     地圖第一站、唐人街一項任務、自製故事書一本、工作紙樣本一份（列印 1 次）；
     英文與數學只開放幼稚園入門（區內僅「小六數學」屬非入門，予以鎖定）。
   - 付費：K3 至全部進階字、完整故事／成語／寓言、加拿大與常識其餘主題、
     點解小百科其餘各篇、地圖其餘站點、唐人街其餘任務、完整故事書、
     列印、多個兒童檔案、每週報告。家長錄音：免費內容可錄，付費內容
     解鎖後才可錄。
   - 解鎖提示只可在家長密碼驗證之後出現（本模組只在 AUD364._ok() 為真
     且家長頁可見時，於家長頁頂部加清晰的完整版欄；Wing 2026-12-29 定案：
     解鎖入口要明顯，家長可收起內容，但收起後家長頁仍保留一行常駐
     「解鎖完整版」入口，不可關閉至完全消失）；
     永不全屏、永不在啟動時出現、永不操控式。造型頁與「星星不夠」時
     絕不出現解鎖提示（本模組不觸碰造型／星星任何函數與畫面）。
   - 解鎖狀態只存本地（localStorage），無帳戶、無雲端、無網絡請求。

   總開關：FACTORY_ENABLED 為出廠預設（false＝關閉）。關閉時本模組除
   暴露 PW393／ZiziUnlock 兩個唯讀介面外，不安裝任何攔截、不改任何
   行為，與未加本模組前完全一致（網頁版與 Google 封閉測試維持全開）。
   正式上架時把 FACTORY_ENABLED 改為 true 即可；亦可由原生殼或測試
   寫入 localStorage 'pw393_enabled'='1'/'0' 覆寫（優先於出廠值）。

   原生橋接（iOS 日後接駁，寫入同一本機狀態）：
   - 狀態鍵：localStorage 'pw393_unlocked'，值 '1'＝已解鎖，其餘＝未解鎖。
   - 原生端在 StoreKit 核實購買／恢復後，於 WKWebView 執行：
       ZiziUnlock.setUnlocked(true, 'appstore')
     或直接寫入同一 localStorage 鍵後重新載入頁面，效果相同。
   - ZiziUnlock.isUnlocked() 回傳目前狀態；ZiziUnlock.restore() 為網頁版
     示範恢復（只查本機狀態；正式版由原生端向 App Store 查詢後再呼叫
     setUnlocked）。狀態變更會派發 'zizi-unlock-changed' 事件並重新載入，
     保證所有攔截按新狀態重設。
   ===================================================================== */
(function(){
'use strict';
var FACTORY_ENABLED=false;
var PRICE='CA$19.99';
var K_ENABLED='pw393_enabled',K_UNLOCKED='pw393_unlocked',K_PRINTS='pw393_prints',K_BOXHIDE='pw393_boxhide';
function lsGet(k){try{return window.localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{window.localStorage.setItem(k,v);return window.localStorage.getItem(k)===String(v)}catch(e){return false}}
function iosCfg(){try{return window.ZIZI_IOS_CONFIG||null}catch(e){return null}}
function iosPaywall(){var c=iosCfg();return !!(c&&c.paywallEnabled===true)}
function iosUnlockKey(){var c=iosCfg();return (c&&c.unlockStorageKey)||'zizi_ios_unlocked_v1'}
function nativeBridge(){return (window.ZiziNative&&typeof window.ZiziNative.requestPurchase==='function'&&typeof window.ZiziNative.requestRestore==='function')?window.ZiziNative:null}
function enabled(){var o=lsGet(K_ENABLED);if(o==='1')return true;if(o==='0')return false;if(iosPaywall())return true;return FACTORY_ENABLED}
function unlocked(){if(lsGet(K_UNLOCKED)==='1')return true;if(iosPaywall())return lsGet(iosUnlockKey())==='1';return false}

/* ---------- 免費範圍（單一事實來源；普查腳本按此對照規格） ---------- */
var FREE_LEVELS=['N','K','K2'];
var FREE_COUNTS={stories:3,idioms:3,fables:3,why:3,canada:8,sports:2,mapStations:1,chinatownMissions:1,storybooks:1,profiles:1,prints:1};
var FREE_CANADA=['dress','vocab','phrase','safety','recycle','food','emo','calm']; /* CA222 順序首 8 個，含 safety */
var ALL_CANADA=['dress','vocab','phrase','safety','recycle','food','emo','calm','share','help','move','mix','draw','rhythm','rhyme','weather','season','animal','plant','float','magnet','measure','calendar','coins','graph','story','name','listen','fest','school','wildlife','anthem','senses','body','community','transport','family']; /* CA222 全部 37 個主題鍵（順序與主檔一致）；sports 為獨立模組另計 */
var FREE_MISSION='menu';        /* 唐人街任務首項 */
var FREE_STATION='home';        /* 地圖第一站 */
var LOCKED_ENMATH_ACTS=['mth6'];/* 英文與數學區：僅小六數學屬非幼稚園入門 */

function levelMap(){var m={},D=window.D||[];for(var i=0;i<D.length;i++)m[D[i].c]=D[i].L;return m}
var _lm=null;
function charFree(c){if(!_lm)_lm=levelMap();var L=_lm[c];return !!L&&FREE_LEVELS.indexOf(L)>=0}
function charObjFree(d){return !!d&&FREE_LEVELS.indexOf(d.L)>=0}
function freeWhyIds(){ /* 點解小百科免費 3 篇：WHY373 首 2 篇＋SCI369 首 1 篇 */
 var out=[];try{var a=window.WHY373&&WHY373._test&&WHY373._test.DATA||[];
  for(var i=0;i<Math.min(2,a.length);i++)out.push(a[i].id)}catch(e){}
 try{var b=window.SCI369&&SCI369._test&&SCI369._test.DATA||[];
  if(b.length)out.push(b[0].id)}catch(e){}
 return out}
function freeSportsIds(){var out=[];try{var d=window.ZZ371_SPORTS&&ZZ371_SPORTS.data||[];
 for(var i=0;i<Math.min(FREE_COUNTS.sports,d.length);i++)out.push(d[i].id)}catch(e){}
 return out}

var PW={
 version:'paywall393-1',FACTORY_ENABLED:FACTORY_ENABLED,PRICE:PRICE,
 on:enabled,unlocked:unlocked,
 FREE_LEVELS:FREE_LEVELS,FREE_COUNTS:FREE_COUNTS,FREE_CANADA:FREE_CANADA,ALL_CANADA:ALL_CANADA,
 FREE_MISSION:FREE_MISSION,FREE_STATION:FREE_STATION,LOCKED_ENMATH_ACTS:LOCKED_ENMATH_ACTS,
 charFree:charFree,charObjFree:charObjFree,freeWhyIds:freeWhyIds,freeSportsIds:freeSportsIds,
 /* lesson382 的 availableChar／availableLevels／availableFeature 掛鉤經此判斷 */
 active:function(){return enabled()&&!unlocked()},
 featureFree:function(){return true}
};
PW.BLOCK={blocked:true};
window.PW393=PW;
function unlockWriteNote(){ /* 解鎖狀態寫入失敗：只在家長區（密碼驗證後）安靜提示，兒童畫面不出現 */
 try{if(!parentReady())return;
  var m=$('pw393msg');
  if(!m){var host=$('pw393box')||$('parent');if(!host)return;
   m=document.createElement('div');m.id='pw393msg';m.className='sub';m.style.marginTop='6px';host.appendChild(m)}
  m.textContent=T('未能儲存解鎖狀態，裝置儲存空間可能已滿。請清理空間後再試一次。',
   'The unlock status could not be saved — the device storage may be full. Please free up space and try again.');
 }catch(e){}}
window.ZiziUnlock={
 isUnlocked:unlocked,
 setUnlocked:function(v,source){var ok=lsSet(K_UNLOCKED,v?'1':'0');
  if(!ok)unlockWriteNote();
  try{document.dispatchEvent(new CustomEvent('zizi-unlock-changed',{detail:{unlocked:!!v,source:source||'web'}}))}catch(e){}
  return ok},
 restore:function(){return Promise.resolve(unlocked())}
};

/* 總開關關閉：到此為止，不安裝任何攔截，行為與現行版本完全一致。 */
if(!enabled())return;
/* iOS：原生經橋接寫入解鎖鍵並派發 zizi-unlock-changed（無 source 欄位者為原生推送；
   網頁層 ZiziUnlock.setUnlocked 的事件帶 source，不在此處理）。狀態值與本頁載入時
   不同才重載一次，令全頁按新狀態重畫；重載後記錄值已更新，不會循環。 */
if(iosPaywall()){
 var _iosUnlockAtLoad=lsGet(iosUnlockKey());
 document.addEventListener('zizi-unlock-changed',function(ev){
  try{if(ev&&ev.detail&&!ev.detail.source&&lsGet(iosUnlockKey())!==_iosUnlockAtLoad){_iosUnlockAtLoad=lsGet(iosUnlockKey());setTimeout(function(){try{location.reload()}catch(e){}},80)}}catch(e){}});
}
/* 已解鎖：全部內容開放，不需攔截（家長頁仍會顯示已解鎖狀態欄）。 */
var ACTIVE=!unlocked();

/* ---------- 小工具 ---------- */
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function eb2(){try{return window.EB===2}catch(e){return false}}
function T(zh,en){return eb2()?en:zh}
function wrap(obj,name,fn){ /* fn(orig,argsArray) 回傳值即結果；回傳 PW.BLOCK 表示攔截 */
 if(!obj||typeof obj[name]!=='function'||obj[name]._pw393)return false;
 var orig=obj[name];
 var w=function(){return fn.call(this,orig,Array.prototype.slice.call(arguments))};
 w._pw393=true;w._orig=orig;obj[name]=w;return true}
function blocked(){return PW.BLOCK}

/* ---------- 1. 字級與字卡：tab(l)／open(i) 中央入口 ---------- */
function paidLevel(l){return FREE_LEVELS.indexOf(l)<0}
if(ACTIVE){
 wrap(window,'tab',function(orig,a){if(typeof a[0]==='string'&&paidLevel(a[0])){flashTab(a[0]);return blocked()}
  return orig.apply(this,a)});
 wrap(window,'open',function(orig,a){ /* 只攔數字索引（字卡）；其他 window.open 用法原樣通過 */
  if(typeof a[0]==='number'){var d=(window.D||[])[a[0]];
   if(d&&!charObjFree(d))return blocked()}
  return orig.apply(this,a)});
 /* 進入付費級別時把主頁級別切回 K2（舊存檔級別可高於免費範圍；只切顯示，不改存檔） */
 try{if(window.lv&&paidLevel(window.lv)&&typeof window.tab==='function')window.tab._orig?window.tab._orig('K2'):null}catch(e){}
}
function flashTab(l){try{var b=document.querySelector('[onclick*="tab(\''+l+'\')"]');if(b){b.classList.add('pw393-lock');markLock(b)}}catch(e){}}

/* ---------- 2. 分級故事：V220.openStory(i)，免費首 3 篇 ---------- */
if(ACTIVE&&window.V220){
 wrap(V220,'openStory',function(orig,a){if(typeof a[0]==='number'&&a[0]>=FREE_COUNTS.stories)return blocked();
  return orig.apply(this,a)});
}
/* ---------- 3. 成語：IDIOM304_open／IDIOM310_open／CYdetailPage，免費首 3 句 ---------- */
function idiomIdx(arg){
 if(typeof arg==='number')return arg;
 var D=window.CY_DATA||[];
 if(typeof arg==='string'){for(var i=0;i<D.length;i++)if(D[i].idiom===arg)return i}
 if(arg&&typeof arg==='object'&&arg.idiom){for(var j=0;j<D.length;j++)if(D[j].idiom===arg.idiom)return j}
 return -1}
if(ACTIVE){
 ['IDIOM304_open','IDIOM310_open','CYdetailPage'].forEach(function(n){
  wrap(window,n,function(orig,a){var i=idiomIdx(a[0]);if(i>=FREE_COUNTS.idioms)return blocked();
   return orig.apply(this,a)})});
 try{if(window.CY&&CY.detail)wrap(CY,'detail',function(orig,a){var i=idiomIdx(a[0]);
  if(i>=FREE_COUNTS.idioms)return blocked();return orig.apply(this,a)})}catch(e){}
}
/* ---------- 4. 寓言：FAB391.detail(n)；n<=0 龜兔賽跑，n>=1 為 FAB391_DATA 第 n 則；免費首 3 則（n<=2） ---------- */
if(ACTIVE&&window.FAB391){
 wrap(FAB391,'detail',function(orig,a){var n=+a[0];if(!isNaN(n)&&n>FREE_COUNTS.fables-1)return blocked();
  return orig.apply(this,a)});
}
/* ---------- 5. 點解小百科：WHY373.open(id)／SCI369.open(id)，免費 3 篇 ---------- */
if(ACTIVE){
 var FW=freeWhyIds();
 if(window.WHY373)wrap(WHY373,'open',function(orig,a){if(typeof a[0]==='string'&&FW.indexOf(a[0])<0)return blocked();
  return orig.apply(this,a)});
 if(window.SCI369)wrap(SCI369,'open',function(orig,a){if(typeof a[0]==='string'&&FW.indexOf(a[0])<0)return blocked();
  return orig.apply(this,a)});
}
/* ---------- 6. 加拿大主題：NW.go(k)，免費首 8 個；運動：ZZ371_SPORTS.detail(id)，免費首 2 項 ---------- */
if(ACTIVE&&window.NW){
 wrap(NW,'go',function(orig,a){var k=a[0];
  if(typeof k==='string'&&ALL_CANADA.indexOf(k)>=0&&FREE_CANADA.indexOf(k)<0)return blocked();
  return orig.apply(this,a)});
}
if(ACTIVE&&window.ZZ371_SPORTS){
 var FS=freeSportsIds();
 wrap(ZZ371_SPORTS,'detail',function(orig,a){if(typeof a[0]==='string'&&FS.indexOf(a[0])<0)return blocked();
  return orig.apply(this,a)});
}
/* ---------- 7. 地圖與唐人街：FEAT363.station(id)／mission(k,mode) ---------- */
if(ACTIVE&&window.FEAT363){
 wrap(FEAT363,'station',function(orig,a){if(typeof a[0]==='string'&&a[0]!==FREE_STATION)return blocked();
  return orig.apply(this,a)});
 wrap(FEAT363,'mission',function(orig,a){if(typeof a[0]==='string'&&a[0]!==FREE_MISSION)return blocked();
  return orig.apply(this,a)});
 /* 自製故事書：免費一本；新書（makeBook）於已有 1 本時攔截，編輯既有書不受影響 */
 wrap(FEAT363,'makeBook',function(orig,a){if(bookCount()>=FREE_COUNTS.storybooks)return blocked();
  return orig.apply(this,a)});
}
function curProfile(){try{var V=window.V2;if(!V||!V.getProfiles)return null;
 var g=V.getProfiles(),id=lsGet('v2chosen');
 for(var i=0;i<g.profiles.length;i++)if(g.profiles[i].id===id)return g.profiles[i];
 return g.profiles[0]||null}catch(e){return null}}
function bookCount(){try{var F=window.FEAT363;if(!F||!F._test||typeof F._test.booksOf!=='function')return 0;
 var p=curProfile();if(!p)return 0;var b=F._test.booksOf(p);return b?b.length:0}catch(e){return 0}}

/* ---------- 8. 英文與數學區：ZZ371.go(act) 只鎖非入門項目；ZZ371.cards/adv 級別入口 ---------- */
if(ACTIVE&&window.ZZ371){
 wrap(ZZ371,'go',function(orig,a){if(LOCKED_ENMATH_ACTS.indexOf(a[0])>=0)return blocked();
  return orig.apply(this,a)});
 wrap(ZZ371,'cards',function(orig,a){if(typeof a[0]==='string'&&paidLevel(a[0]))return blocked();
  return orig.apply(this,a)});
 wrap(ZZ371,'adv',function(orig,a){if(typeof a[0]==='string'&&paidLevel(a[0]))return blocked();
  return orig.apply(this,a)});
}
/* ---------- 9. 今日任務（v222 pickPlan／plan 在主檔閉包內，經 PW393.filterPlan 接駁）：
   新字／複習／弱字只用免費字，加拿大主題只用免費主題；主檔兩處呼叫本函數。 ---------- */
PW.filterPlan=function(pl,done){
 if(!pl||!PW.active())return pl;
 var lm=levelMap();
 ['n','r','w'].forEach(function(k){if(Array.isArray(pl[k]))pl[k]=pl[k].filter(function(c){return FREE_LEVELS.indexOf(lm[c])>=0})});
 if(pl.ca&&FREE_CANADA.indexOf(pl.ca)<0){done=done||{};
  var cand=FREE_CANADA.filter(function(k){return !(done[k]>0)});
  pl.ca=(cand.length?cand:FREE_CANADA)[0];pl.cab=done[pl.ca]||0}
 return pl};
/* ---------- 10. 兒童檔案：免費一個；新增於已有 1 個時攔截（中性提示，不含價格／購買字眼） ---------- */
if(ACTIVE&&window.V2){
 ['addProfileFromForm','addProfileFromStart'].forEach(function(n){
  wrap(V2,n,function(orig,a){var g;try{g=V2.getProfiles()}catch(e){}
   if(g&&g.profiles&&g.profiles.length>=FREE_COUNTS.profiles){profileNote();return blocked()}
   return orig.apply(this,a)})});
 /* 每週報告：付費功能；家長頁（密碼後）顯示安靜鎖定說明 */
 wrap(V2,'weeklyHtml',function(orig,a){if(ACTIVE)return '<div class="story"><b>'+T('每週報告','Weekly report')+'</b><br><span class="sub">'+T('每週報告屬完整版功能。','The weekly report is part of the full version.')+'</span></div>';
  return orig.apply(this,a)});
}
function profileNote(){
 try{var host=$('parent')&&!$('parent').classList.contains('hide')?$('parent'):($('v2start')||document.body);
  if(!host||$('pw393note'))return;
  var d=document.createElement('div');d.id='pw393note';d.className='story';
  d.innerHTML='<span class="sub">'+T('免費版包括一個小朋友檔案。','The free version includes one child profile.')+'</span>';
  host.appendChild(d);setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},6000)}catch(e){}
}
/* ---------- 11. 列印：免費樣本一份（每名兒童 1 次）；其後攔截 window.print ---------- */
if(ACTIVE){
 wrap(window,'print',function(orig,a){
  var pid='default';try{var p=curProfile();if(p&&p.id)pid=p.id}catch(e){}
  var used={};try{used=JSON.parse(lsGet(K_PRINTS)||'{}')}catch(e){}
  if((used[pid]||0)>=FREE_COUNTS.prints){printNote();return blocked()}
  used[pid]=(used[pid]||0)+1;lsSet(K_PRINTS,JSON.stringify(used));
  return orig.apply(this,a)});
}
function printNote(){ /* 只在家長頁可見時留安靜說明；兒童畫面不顯示任何解鎖提示 */
 try{if($('parent')&&!$('parent').classList.contains('hide')&&window.AUD364&&AUD364._ok&&AUD364._ok()){
  if($('pw393note'))return;var d=document.createElement('div');d.id='pw393note';d.className='story';
  d.innerHTML='<span class="sub">'+T('免費版已包括一份工作紙樣本；完整列印屬完整版功能。','The free version includes one sample worksheet; full printing is part of the full version.')+'</span>';
  $('parent').appendChild(d);setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},6000)}}catch(e){}
}
/* ---------- 12. 家長錄音：只可錄免費內容 ----------
   字卡錄音 V271（sel 記下所選字，recStart 按其級別判斷）；
   成語／寓言錄音 ZZ371_REC（select 記下索引，recStart 按免費名額判斷）。 */
if(ACTIVE&&window.V271){
 var v271char=null;
 wrap(V271,'sel',function(orig,a){if(typeof a[0]==='string')v271char=a[0];return orig.apply(this,a)});
 wrap(V271,'recStart',function(orig,a){if(v271char&&!charFree(v271char))return blocked();
  return orig.apply(this,a)});
}
if(ACTIVE&&window.ZZ371_REC){
 var recSel=-1,recMode='idiom';
 wrap(ZZ371_REC,'openChar',function(orig,a){recMode='char';return orig.apply(this,a)});
 wrap(ZZ371_REC,'openIdiom',function(orig,a){recMode='idiom';return orig.apply(this,a)});
 wrap(ZZ371_REC,'select',function(orig,a){if(typeof a[0]==='number')recSel=a[0];return orig.apply(this,a)});
 wrap(ZZ371_REC,'recStart',function(orig,a){
  if(recMode==='idiom'&&recSel>=0){
   var nIdiom=(window.CY_DATA||[]).length;
   if(recSel<nIdiom){if(recSel>=FREE_COUNTS.idioms)return blocked()}
   else if(recSel-nIdiom>=FREE_COUNTS.fables)return blocked();
  }
  return orig.apply(this,a)});
}

/* ---------- 13. 鎖定狀態標示（安靜）：掃描已知開啟函數的 onclick 並加 🔒 ----------
   只標示、不加任何購買字眼；造型／星星相關函數不在清單內，永不標示。 */
function markLock(el){if(!el||el.querySelector&&el.querySelector('.pw393-badge'))return;
 el.classList.add('pw393-lock');
 var s=document.createElement('span');s.className='pw393-badge';s.textContent=' 🔒';el.appendChild(s)}
var SCAN_RULES=[
 {re:/V220\.openStory\((\d+)\)/,test:function(m){return +m[1]>=FREE_COUNTS.stories}},
 {re:/IDIOM3(?:04|10)_open\((\d+)\)/,test:function(m){return +m[1]>=FREE_COUNTS.idioms}},
 {re:/FAB391\.detail\((\d+)\)/,test:function(m){return +m[1]>FREE_COUNTS.fables-1}},
 {re:/WHY373\.open\('([^']+)'\)/,test:function(m){return PW.freeWhyIds().indexOf(m[1])<0}},
 {re:/SCI369\.open\('([^']+)'\)/,test:function(m){return PW.freeWhyIds().indexOf(m[1])<0}},
 {re:/ZZ371_SPORTS\.detail\('([^']+)'\)/,test:function(m){return PW.freeSportsIds().indexOf(m[1])<0}},
 {re:/NW\.go\('([^']+)'\)/,test:function(m){return ALL_CANADA.indexOf(m[1])>=0&&FREE_CANADA.indexOf(m[1])<0}},
 {re:/FEAT363\.station\('([^']+)'\)/,test:function(m){return m[1]!==FREE_STATION}},
 {re:/FEAT363\.mission\('([^']+)'\)/,test:function(m){return m[1]!==FREE_MISSION}},
 {re:/ZZ371\.go\('([^']+)'\)/,test:function(m){return LOCKED_ENMATH_ACTS.indexOf(m[1])>=0}},
 {re:/tab\('([^']+)'\)/,test:function(m){return paidLevel(m[1])}},
 {re:/ZZ371\.(?:cards|adv)\('([^']+)'\)/,test:function(m){return paidLevel(m[1])}}
];
function scanLocks(){
 if(!ACTIVE)return;
 var els=document.querySelectorAll('[onclick]');
 for(var i=0;i<els.length;i++){var el=els[i],oc=el.getAttribute('onclick')||'';
  if(el.classList.contains('pw393-lock'))continue;
  for(var j=0;j<SCAN_RULES.length;j++){var m=SCAN_RULES[j].re.exec(oc);
   if(m){try{if(SCAN_RULES[j].test(m))markLock(el)}catch(e){}break}}}
 /* 故事書：已有免費名額一本時，「作新書」掣標示鎖定 */
 try{if(bookCount()>=FREE_COUNTS.storybooks){
  var bs=document.querySelectorAll('[onclick*="FEAT363.makeBook"]');
  for(var b=0;b<bs.length;b++)markLock(bs[b])}}catch(e){}
}
/* ---------- 14. 家長頁解鎖欄（只在密碼驗證後、家長頁可見時出現；細小、安靜、可關閉） ---------- */
function parentReady(){
 try{return !!($('parent')&&!$('parent').classList.contains('hide')&&window.AUD364&&AUD364._ok&&AUD364._ok())}catch(e){return false}}
function ensureBar(host){
 if($('pw393bar'))return;
 var b=document.createElement('div');b.id='pw393bar';b.className='story';b.setAttribute('role','region');b.setAttribute('aria-label','Full version unlock');
 b.style.cssText='margin:0 0 12px;padding:10px 12px;border:2px solid #f0a500;border-radius:12px;font-size:15px';
 if(unlocked()){
  b.innerHTML='<b>'+T('完整版','Full version')+'</b> <span class="sub">'+T('已解鎖，全部內容開放。','Unlocked — everything is open.')+'</span>';
 }else{
  b.innerHTML='<b>'+T('完整版','Full version')+'</b> <span class="sub">'+T('一次解鎖 '+PRICE+'，非訂閱。','One-time unlock '+PRICE+', no subscription.')+'</span>'
   +' <button type="button" class="btn l" id="pw393expand">'+T('解鎖完整版','Unlock the full version')+'</button>';
 }
 host.insertBefore(b,host.firstChild);
 var ex=$('pw393expand');if(ex)ex.onclick=function(){lsSet(K_BOXHIDE,'0');if(b.parentNode)b.parentNode.removeChild(b);ensureBox()};
}
function ensureBox(){
 if(!parentReady())return;
 var host=$('parent');if(!host)return;
 if(lsGet(K_BOXHIDE)==='1'){var ob=$('pw393box');if(ob&&ob.parentNode)ob.parentNode.removeChild(ob);ensureBar(host);return}
 if($('pw393box'))return;
 var obar=$('pw393bar');if(obar&&obar.parentNode)obar.parentNode.removeChild(obar);
 var d=document.createElement('div');d.id='pw393box';d.className='story';d.setAttribute('role','region');d.setAttribute('aria-label','Full version unlock');
 d.style.cssText='margin:0 0 12px;padding:14px;border:2px solid #f0a500;border-radius:12px;font-size:15px';
 if(unlocked()){
  d.innerHTML='<b style="font-size:17px">'+T('完整版','Full version')+'</b> <span class="sub">'+T('已解鎖，全部內容開放。','Unlocked — everything is open.')+'</span>'
   +(iosPaywall()?'':' <button type="button" class="btn l" id="pw393relock">'+T('重新鎖定（測試）','Re-lock (testing)')+'</button>')
   +' <button type="button" class="btn l" id="pw393close" aria-label="close">✕</button>'
   +'<div id="pw393msg" class="sub" style="margin-top:6px"></div>';
 }else{
  d.innerHTML='<b style="font-size:17px">'+T('完整版解鎖','Unlock the full version')+'</b> <span class="sub">'+T('一次解鎖 '+PRICE+'，非訂閱。','One-time unlock '+PRICE+', no subscription.')+'</span>'
   +'<br><span class="sub">'+T('完整版包括：K3 至進階十七全部字、全部故事／成語／寓言／點解小百科、加拿大全部主題、地圖與唐人街全部內容、完整故事書、列印、多個小朋友檔案及每週報告。正式購買將透過 App Store 進行，本頁不會收集任何付款資料。','The full version includes all characters from K3 to Advanced 17, all stories, idioms, fables and encyclopedia entries, all Canada topics, the full map and Chinatown, full storybooks, printing, multiple child profiles and the weekly report. Purchases will be made through the App Store; this page collects no payment details.')+'</span>'
   +'<br><button type="button" class="btn l" id="pw393buy">'+(iosPaywall()?T('解鎖完整版','Unlock the full version'):T('解鎖完整版（網頁示範）','Unlock (web demo)'))+'</button>'
   +' <button type="button" class="btn l" id="pw393restore">'+T('恢復購買','Restore purchase')+'</button>'
   +' <button type="button" class="btn l" id="pw393close" aria-label="close">✕</button>'
   +'<div id="pw393msg" class="sub" style="margin-top:6px"></div>';
 }
 host.insertBefore(d,host.firstChild);
 var close=$('pw393close');if(close)close.onclick=function(){lsSet(K_BOXHIDE,'1');if(d.parentNode)d.parentNode.removeChild(d);ensureBar(host)};
 var buy=$('pw393buy');if(buy)buy.onclick=function(){
  var msg=$('pw393msg');if(!msg)return;
  var nb=nativeBridge();
  if(nb){nb.requestPurchase();msg.textContent=T('已開啟 App Store 購買畫面。完成購買後，完整版會自動開放；如取消購買，不會收費。','The App Store purchase sheet is open. The full version opens automatically once the purchase completes; if you cancel, you will not be charged.');return}
  if(buy.getAttribute('data-confirm')==='1'){
   if(!window.ZiziUnlock.setUnlocked(true,'web-demo'))return; /* 寫入失敗：提示已由 unlockWriteNote 顯示，不重載、不誤稱已解鎖 */
   msg.textContent=T('已解鎖（網頁示範，未有任何收費）。頁面將重新載入。','Unlocked (web demo — no charge). Reloading…');
   setTimeout(function(){try{location.reload()}catch(e){}},600);
  }else{buy.setAttribute('data-confirm','1');buy.textContent=T('確認示範解鎖（不會收費）','Confirm demo unlock (no charge)');
   msg.textContent=T('這是網頁版示範流程：正式版會轉到 App Store 以 '+PRICE+' 一次購買。','This is the web demo flow: the release version will hand over to the App Store for the one-time '+PRICE+' purchase.')}};
 var res=$('pw393restore');if(res)res.onclick=function(){
  var msg=$('pw393msg');if(!msg)return;
  var nb2=nativeBridge();
  if(nb2){nb2.requestRestore();msg.textContent=T('已向 App Store 查詢購買紀錄，如已購買，完整版會自動開放。','Checking your App Store purchases — if you have already purchased, the full version opens automatically.');return}
  window.ZiziUnlock.restore().then(function(u){
   msg.textContent=u?T('已找到購買紀錄，完整版已開放。','Purchase found — the full version is open.')
    :T('在此裝置未找到購買紀錄。正式版會向 App Store 查詢並恢復。','No purchase was found on this device. The release version will check with the App Store to restore it.')})};
 var rel=$('pw393relock');if(rel)rel.onclick=function(){
  if(!window.ZiziUnlock.setUnlocked(false,'web-demo'))return; /* 寫入失敗：家長區已有安靜提示，不重載 */
  setTimeout(function(){try{location.reload()}catch(e){}},300)};
}
/* 監察只做兩件事：補回鎖定標示、補回家長頁解鎖欄；不攔截任何其他行為。 */
if(enabled()){
 var style=document.createElement('style');
 style.textContent='.pw393-lock{opacity:.55}.pw393-badge{font-size:.85em}';
 document.head.appendChild(style);
 var pending=false;
 var mo=new MutationObserver(function(){if(pending)return;pending=true;
  setTimeout(function(){pending=false;try{scanLocks()}catch(e){}try{ensureBox()}catch(e){}},250)});
 try{mo.observe(document.body,{childList:true,subtree:true})}catch(e){}
 setTimeout(function(){try{scanLocks()}catch(e){}try{ensureBox()}catch(e){}},1500);
}
})();
