/* 《字字有故事》v164 首次使用＋今天的課堂適應系統（lesson382，外部層，loader 最後）。
   原則：不重寫間隔複習／星星；全部學習結果經 rec()，每字每課最多一次計分 rec('q')；
   程度檢查只設起點（不寫 P／hz／d222、不派星、不解鎖冒險）；每日計劃一次生成落盤，
   步驟／選項／題型固定，中途離開／重載／切語言回原一步；新狀態只放每檔案可選欄位
   ob382／dl382（備份自動保留、舊備份可入），不改七舊鍵／星星／造型／密碼／錄音格式。
   本層載入失敗時舊入口與 V267 原樣可用（本檔不在＝後備）。封閉測試全開，內容邊界
   只經 availableChar／availableLevels／availableFeature。文案自備繁體書面語＋英文，
   不靠字典層；根節點加 data-lang375/377 防語言層入侵目標。 */
(function(){
'use strict';
if(window.LESSON382)return;
var LV=['N','K','K2','K3','A','P1','P2','P3','P4','P5','P6','P7','P8','P9','P10','P11','P12','P13','P14','P15','P16','SUP'];
var LVN={N:'N',K:'K1',K2:'K2',K3:'K3',A:'進階一',SUP:'常用補充'};
function lvName(l){return LVN[l]||l}
function lvNameEn(l){return l==='A'?'Advanced 1':(l==='SUP'?'Common extra':(l==='K'?'K1':l))}
/* 35 字圖片白名單（逐張審查；值＝圖中同時可見、不可作干擾項的字） */
var PIC={'日':'山天地雲星田草','月':'星天雲日','山':'天地田樹草木土石','水':'飲喝雨雲','火':'木樹',
 '口':'面頭眼目牙鼻耳人笑心','目':'眼面頭人','手':'人足腳五','雨':'天雲水地人風','花':'草樹地',
 '草':'人花地樹土','米':'飯地土','果':'樹木花草瓜菜人天','校':'家門窗人學樹地','書':'紙人筆學山家',
 '筆':'書紙寫畫','家':'校門窗樹地草','車':'','球':'玩','星':'月天雲人日','雲':'天日月雨',
 '石':'人山地土草樹','樹':'木草人地花天','象':'水花草地山天大','紙':'書人筆','飯':'米吃食人肉菜麵蛋瓜果',
 '蛋':'雞飯地草','門':'家校窗人地','窗':'門家校樹鳥人天花','包':'書筆紙人學','麵':'飯吃食人肉菜蛋',
 '肉':'菜飯吃食人蛋麵','菜':'草果瓜人飯花肉','瓜':'果吃人草花地菜','面':'頭眼目口鼻耳笑人牙心'};
var PLACE={N:['日','火'],K:['車','球'],K2:['花','蛋'],K3:['書','門'],A:['雪','船'],
 P1:['糖','葉'],P2:['冰','熊'],P3:['桶','窩'],P4:['傘','虎']};
var PLV=['N','K','K2','K3','A','P1','P2','P3','P4'];
function el(id){return document.getElementById(id)}
function eb(){try{return EB}catch(e){return 0}}
function vm(){try{return VM}catch(e){return 'yue'}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function T(zh,en){var e=eb();if(e===2)return esc(en);
 if(e===1)return esc(zh)+' <span class="l382en">'+esc(en)+'</span>';return esc(zh)}
function pad(n){return (n<10?'0':'')+n}
function today(off){var d=new Date();if(off)d.setDate(d.getDate()+off);
 return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function oldKey(iso){var a=String(iso||today()).split('-');return (+a[0])+'-'+(+a[1])+'-'+(+a[2])}
function dayDiff(a,b){return Math.round((Date.parse(b+'T12:00:00')-Date.parse(a+'T12:00:00'))/864e5)}
function hash(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function prof(){try{var ps=V2.getProfiles();if(!ps||!ps.profiles)return null;
 for(var i=0;i<ps.profiles.length;i++)if(ps.profiles[i].id===ps.current)return ps.profiles[i];
 return ps.profiles[0]||null}catch(e){return null}}
function save(){try{V2.saveProfiles()}catch(e){}}
function markChosen(){ /* 首次/課堂已選定現時兒童：否則重載後入口覆蓋層蓋住課堂（獨立驗證截圖捉到） */
 var p=prof();if(!p)return;
 try{sessionStorage.setItem('v2chosen',p.id)}catch(e){}
 try{V2.hideGate()}catch(e){}}
function stopV(){try{if(window.ZZ372_VOICE&&ZZ372_VOICE.stop){ZZ372_VOICE.stop();return}}catch(e){}
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}}
function sayX(t){if(!t)return;try{say(t)}catch(e){}}
var BYC=null;
function byc(){if(!BYC){BYC={};(window.D||[]).forEach(function(d){BYC[d.c]=d})}return BYC}
function Dof(c){return byc()[c]||null}
/* ---- 可用內容邊界（現在全開；將來付費牆只改這裏） ---- */
function availableChar(d,purpose){if(!d)return false;
 if(window.PW393&&PW393.active&&PW393.active())return PW393.charObjFree(d);
 return true}
function availableLevels(purpose){
 if(window.PW393&&PW393.active&&PW393.active())return LV.filter(function(l){return PW393.FREE_LEVELS.indexOf(l)>=0});
 return LV.slice()}
function availableFeature(name){
 if(window.PW393&&PW393.active&&PW393.active()&&PW393.featureFree)return PW393.featureFree(name);
 return true}
function wordOf(d){if(!d)return '';var alts=String(d.w||'').split(/[／\/]/);
 for(var i=0;i<alts.length;i++){var x=alts[i].replace(/[^㐀-鿿]/g,'');
  if(x.length>1&&x.indexOf(d.c)>=0)return x}return ''}
function touched(c){var p=(window.P||{})[c];return !!(p&&(p.seen>0||p.ok>0||p.bad>0||p.tr>0))}
/* ---- 狀態安全化（備份匯入不驗證新欄位；損壞只丟該欄位／計劃） ---- */
function isObj(x){return !!x&&typeof x==='object'&&!Array.isArray(x)}
function ob(p){p=p||prof();if(!p)return null;
 if(!isObj(p.ob382)||p.ob382.v!==1)p.ob382=null;
 var o=p.ob382;if(o){
  if(['3-5','6-8','9-12'].indexOf(o.age)<0)o.age=null;
  if(o.start&&(!isObj(o.start)||LV.indexOf(o.start.lv)<0))o.start=null;
  if(!Array.isArray(o.check))o.check=undefined;
 }
 return p.ob382}
function dl(p){p=p||prof();if(!p)return null;
 if(!isObj(p.dl382)||p.dl382.v!==1)p.dl382={v:1,custom:{id:null},ad:{pace:0,hist:[]},carry:[],plan:null,streak:null};
 var x=p.dl382;
 if(!isObj(x.custom))x.custom={id:null};
 if(!isObj(x.ad))x.ad={pace:0,hist:[]};
 if([-1,0,1].indexOf(x.ad.pace)<0)x.ad.pace=0;
 if(!Array.isArray(x.ad.hist))x.ad.hist=[];
 x.ad.hist=x.ad.hist.filter(isObj).slice(-14);
 if(!Array.isArray(x.carry))x.carry=[];
 x.carry=x.carry.filter(function(c){return !!Dof(c)}).slice(0,6);
 if(x.plan&&!validPlan(x.plan))x.plan=null;
 if(x.streak&&(!isObj(x.streak)||!/^\d{4}-\d{2}-\d{2}$/.test(x.streak.last||'')))x.streak=null;
 return x}
function validPlan(pl){
 if(!isObj(pl)||pl.v!==1||!/^\d{4}-\d{2}-\d{2}$/.test(pl.d||'')||!Array.isArray(pl.steps))return false;
 if(!Array.isArray(pl.news)||!Array.isArray(pl.reviews))return false;
 pl.news=pl.news.filter(function(c){return !!Dof(c)});
 pl.reviews=pl.reviews.filter(function(c){return !!Dof(c)});
 /* 內容更新後字不存在／選項不含答案的步驟逐項丟棄，其餘照做 */
 pl.steps=pl.steps.filter(function(s){
  if(!isObj(s)||!Dof(s.c))return false;
  if(['review','teach','practice','quiz','trace','dict','sentence'].indexOf(s.k)<0)return false;
  if(['review','practice','quiz'].indexOf(s.k)>=0){
   if(!Array.isArray(s.opts)||s.opts.length<2||s.opts.length>4||s.opts.indexOf(s.c)<0||
      s.opts.some(function(c){return !Dof(c)})||
      s.opts.some(function(c,i){return s.opts.indexOf(c)!==i}))return false;
   if(['pic','listen','word','mean'].indexOf(s.qt)<0)s.qt='listen'}
  if(s.try&&!isObj(s.try))delete s.try;
  if(s.try&&s.try.wrong&&!Array.isArray(s.try.wrong))s.try.wrong=[];
  if(s.res&&!isObj(s.res))delete s.res;
  return true});
 if(!isObj(pl.claims))pl.claims={};
 pl.i=Math.max(0,Math.min(pl.steps.length,pl.i|0));
 return true}
function startLv(p){p=p||prof();var o=p&&ob(p);
 if(o&&o.start&&LV.indexOf(o.start.lv)>=0)return o.start.lv;
 return (p&&LV.indexOf(p.level)>=0)?p.level:'N'}
function ageOf(p){p=p||prof();var o=p&&ob(p);if(o&&o.age)return o.age;
 /* 無年齡：按起點與進度推斷課堂長度（不寫回年齡） */
 var n=Object.keys(window.P||{}).filter(touched).length,li=LV.indexOf(startLv(p));
 if(li>=5||n>300)return '9-12';
 if(li<=0&&n<12)return '3-5';
 return '6-8'}
/* ---- 舊檔案偵測：任何真進度／非預設資料＝legacy，永不迫做首次流程 ---- */
function parseJ(s){try{return typeof s==='string'?JSON.parse(s):s}catch(e){return null}}
function anyVal(o){if(!o)return false;if(Array.isArray(o))return o.length>0;
 if(typeof o==='object')return Object.keys(o).some(function(k){var v=o[k];
  return v===true||(typeof v==='number'&&v>0)||(typeof v==='string'&&!!v)||anyVal(v)});
 return !!o}
var DEF_OWNED=['glass_none','glass_red','out_daily1','out_daily2','out_daily3','acc_none','acc_bow','frame_none','pet_none','pet_cat'];
function meaningful(p){
 if(!p)return false;
 var cur=prof()&&p.id===prof().id,data=p.data||{};
 function key(k){if(cur){try{var t=localStorage.getItem(k);if(t!=null)return parseJ(t)}catch(e){}}
  return parseJ(data[k])}
 /* 非自動預設身分（改名／改級別／改圖案）＝用過；d222.plan、hzd.pick、ms308 當日任務
    會自動生成，不可作證據，否則真正空白亦被當舊用戶 */
 if((p.name&&p.name!=='孩子 1'&&p.name!=='Child 1')||(p.level&&p.level!=='N')||
    (p.emoji&&p.emoji!=='🧒'))return true;
 var pp=cur?(window.P||{}):(key('hzp')||{});
 if(Object.keys(pp).some(function(c){var x=pp[c];return x&&(x.seen>0||x.ok>0||x.bad>0||x.tr>0)}))return true;
 if(anyVal(key('hz'))||anyVal(key('hzy'))||anyVal(key('hzf'))||anyVal(key('hzn')))return true;
 var hd=key('hzd');if(hd&&(hd.streak>0||hd.last||(hd.pick&&hd.pick.done)||(hd.bonus&&hd.bonus.length)))return true;
 var nd=key('hznd');if(nd&&(nd.name||anyVal(nd.chk)||nd.mood||nd.wx))return true;
 if(anyVal(p.log)||(p.fav&&p.fav.length)||anyVal(p.caDone)||p.ls267)return true;
 if(p.wl268&&Array.isArray(p.wl268.lists)&&p.wl268.lists.length)return true;
 var f=p.feat363;if(f&&((f.books&&f.books.length)||anyVal(f.did)||anyVal(f.vis)))return true;
 if(p.ms308&&(anyVal(p.ms308.hist)||p.ms308.done))return true;
 ['sci369','why372','sports371'].forEach(function(){});
 if((p.sci369&&(anyVal(p.sci369.read)||anyVal(p.sci369.ok)||anyVal(p.sci369.star)))||
    (p.why372&&(anyVal(p.why372.read)||anyVal(p.why372.ok)||anyVal(p.why372.star)))||
    (p.sports371&&anyVal(p.sports371.star)))return true;
 var r=p.rpg;if(r&&(r.xp>0||anyVal(r.stages)||r.parentUnlock||anyVal(r.dex)||anyVal(r.equip)||anyVal(r.starClaims)||anyVal(r.seenNew)||anyVal(r.review)))return true;
 var a=p.av259;
 if(a&&(a.stars>0||a.initN298>0||(a.days269&&a.days269.length)||
   (a.daily&&(a.daily.qz>0||a.daily.sec>0||a.daily.got))||
   (Array.isArray(a.owned)&&a.owned.some(function(x){return DEF_OWNED.indexOf(x)<0}))||
   (a.outfit&&a.outfit!=='out_daily1')||(a.glass&&a.glass!=='glass_none')||
   (a.acc&&a.acc!=='acc_none')||(a.pet&&a.pet!=='pet_none')||(a.frame&&a.frame!=='frame_none')||
   (a.hair&&a.hair!=='hair_side')||(a.gender&&a.gender!=='girl')||a.cele269>0||
   (a.skinTone&&a.skinTone!=='skin2')||(a.hairColor&&a.hairColor!=='hc_black')||
   (Array.isArray(a.ownedColors)&&a.ownedColors.some(function(x){return ['hc_black','hc_dbrown','hc_brown'].indexOf(x)<0}))))return true;
 var days=(p.d222&&p.d222.days)||{};
 if(Object.keys(days).some(function(k){var x=days[k]||{};
   return (x.n&&x.n.length)||(x.r&&x.r.length)||anyVal(x.t)}))return true;
 return false}
function ensureOb(){
 var p=prof();if(!p)return null;var o=ob(p);
 if(o&&(o.done||o.pending||o.draft))return o;
 if(meaningful(p)){ /* 舊兒童靜默標記，不改任何舊資料 */
  p.ob382={v:1,done:1,age:(o&&o.age)||null,
   start:{lv:(LV.indexOf(p.level)>=0?p.level:'N'),src:'legacy',d:today()}};
  save();return p.ob382}
 return o}
function needsOnboarding(){
 var p=prof();if(!p)return false;var o=ensureOb();
 if(o&&o.done)return false;
 if(o&&(o.pending||o.draft))return true;
 /* 空白自動建立的完全未使用預設檔案（單一檔案）才進首次流程 */
 try{return V2.getProfiles().profiles.length===1&&!meaningful(p)}catch(e){return false}}
/* ---- 題目生成：干擾項同級優先，排除同音／同英文義／詞語內字／圖中可見字／已知詞 ---- */
var KNOWN=null;
function knownWords(){if(KNOWN)return KNOWN;KNOWN={};
 (window.D||[]).forEach(function(d){String(d.w||'').split(/[／\/]/).forEach(function(w){
   w=w.replace(/[^㐀-鿿]/g,'');if(w.length>1)KNOWN[w]=1});
  try{((window.WD||{})[d.c]||[]).forEach(function(w){
   w=String(w).replace(/[^㐀-鿿]/g,'');if(w.length>1)KNOWN[w]=1})}catch(e){}});
 return KNOWN}
function distractors(d,qt,seed,n,used){
 var w=wordOf(d),banned={};banned[d.c]=1;
 (used||[]).forEach(function(c){banned[c]=1});
 w.split('').forEach(function(c){banned[c]=1});
 if(qt==='pic')(PIC[d.c]||'').split('').forEach(function(c){banned[c]=1});
 var li=LV.indexOf(d.L),order=[li,li-1,li+1,li-2,li+2,li-3,li+3],out=[];
 for(var oi=0;oi<order.length&&out.length<n;oi++){
  if(order[oi]<0||order[oi]>=LV.length)continue;
  var pool=(window.D||[]).filter(function(x){
   if(x.L!==LV[order[oi]]||banned[x.c]||!availableChar(x,'quiz'))return false;
   if(x.j&&d.j&&x.j===d.j)return false;
   try{if(window.ZY&&ZY[x.c]&&ZY[x.c]===ZY[d.c])return false}catch(e){}
   try{if(window.EN&&EN[x.c]&&EN[x.c]===EN[d.c])return false}catch(e){}
   if(qt==='word'&&w){var sub=w.split(d.c).join(x.c);if(knownWords()[sub])return false}
   return true});
  pool.sort(function(a,b){return hash(seed+'|'+a.c)-hash(seed+'|'+b.c)});
  pool.forEach(function(x){if(out.length<n&&out.indexOf(x.c)<0)out.push(x.c)});
 }
 return out}
function makeOpts(d,qt,seed,nOpt,used){
 var ds=distractors(d,qt,seed,(nOpt||3)-1,used);
 /* 答案位置按種子穩定均勻插入，不固定、不機械輪替（勿與干擾項排序種子相關） */
 ds.splice(hash(seed+'#position')%(ds.length+1),0,d.c);
 return ds}
function qtypeFor(d,kind,seed,avoid){
 var w=wordOf(d),canPic=PIC.hasOwnProperty(d.c);
 var prefs;
 if(kind==='practice')prefs=canPic?['pic','listen']:['listen','mean'];
 else if(kind==='quiz')prefs=(w?['word']:[]).concat(canPic?['pic']:[]).concat(['mean','listen']);
 else prefs=(canPic&&hash(seed)%2?['pic']:[]).concat(w&&hash(seed)%3===0?['word']:[]).concat(['listen','mean']);
 for(var i=0;i<prefs.length;i++)if(prefs[i]!==avoid)return prefs[i];
 return prefs[0]||'listen'}
/* ---- 適應：只看已完成課堂首次答對率與提示數 ---- */
function paceOf(x){
 var h=x.ad.hist;if(!h.length)return x.ad.pace||0;
 function rate(r){return r&&r.n?r.first/r.n:null}
 var last=h[h.length-1],prev=h[h.length-2];
 if(last.n>=4&&(rate(last)<0.5||last.hints>=3))return -1;
 if(prev&&rate(last)!=null&&rate(prev)!=null&&rate(last)<0.65&&rate(prev)<0.65)return -1;
 if(prev&&rate(last)>=0.85&&rate(prev)>=0.85&&last.hints<=1&&prev.hints<=1&&
    (last.dueN==null||last.dueN<=(last.revCap||99)))return 1;
 return 0}
function customList(p,x){
 if(!x.custom||!x.custom.id)return null;
 var lists=(p.wl268&&Array.isArray(p.wl268.lists))?p.wl268.lists:[];
 var l=lists.filter(function(z){return z&&z.id===x.custom.id})[0];
 if(!l||!Array.isArray(l.chars)){x.custom.id=null;return null}
 return l}
function buildPlan(p,x){
 var age=ageOf(p),cfg={'3-5':{news:2,rev:4,min:5},'6-8':{news:3,rev:6,min:8},'9-12':{news:4,rev:8,min:11}}[age];
 var pace=paceOf(x);x.ad.pace=pace;
 var due=[];try{due=(window.V272&&V272.todayList?V272.todayList():[])||[]}catch(e){}
 due=due.filter(function(d){return d&&availableChar(d,'lesson')});
 var queueN=0;try{queueN=window.V272?V272.queueCount():0}catch(e){}
 var cl=customList(p,x),clSet={};
 if(cl)cl.chars.forEach(function(c){clSet[c]=1});
 var carry=x.carry.filter(function(c){return Dof(c)});
 var now=Date.now(),wdToday=oldKey(today());
 var pool={};due.forEach(function(d){pool[d.c]=d});
 carry.forEach(function(c){if(Dof(c))pool[c]=Dof(c)}); /* 已教未計分承接，佔複習上限內一員 */
 var scored=Object.keys(pool).map(function(c){
  var d=pool[c],q=(window.P||{})[c]||{};
  var over=q.due?Math.max(0,Math.min(14,(now-q.due)/864e5)):0;
  var s=(q.wd===wdToday?100:0)+10*over+(clSet[c]?15:0)+(carry.indexOf(c)>=0?10:0)+
   (q.box===0?8:q.box===1?4:0)+6*Math.max(0,Math.min(5,(q.bad||0)-(q.ok||0)))-2*(q.box||0);
  return {d:d,s:s,due:q.due||0,i:(window.D||[]).indexOf(d)}});
 scored.sort(function(a,b){return b.s-a.s||a.due-b.due||a.i-b.i});
 var reviews=scored.slice(0,cfg.rev).map(function(z){return z.d.c});
 var nNews=Math.max(1,Math.min(5,cfg.news+pace));
 if(due.length>cfg.rev)nNews=Math.max(age==='3-5'?1:1,nNews-1);
 if(age!=='3-5'&&due.length>=12&&queueN>=6)nNews=0;
 if(age==='3-5')nNews=Math.min(2,Math.max(1,nNews)); /* 3–5 歲 1–2 個新字 */
 var news=[],srcs={};
 if(cl)cl.chars.forEach(function(c){var d=Dof(c);
  if(news.length<nNews&&d&&availableChar(d,'lesson')&&!touched(c)&&
     reviews.indexOf(c)<0&&news.indexOf(c)<0){news.push(c);srcs[c]='custom'}});
 var li=LV.indexOf(startLv(p));
 for(var i=li;i<LV.length&&news.length<nNews;i++){
  if(availableLevels('lesson').indexOf(LV[i])<0)continue;
  (window.D||[]).forEach(function(d){
   if(news.length<nNews&&d.L===LV[i]&&availableChar(d,'lesson')&&!touched(d.c)&&
      reviews.indexOf(d.c)<0&&news.indexOf(d.c)<0){news.push(d.c);srcs[d.c]='course'}});
 }
 var seed=p.id+'|'+today(),steps=[],nOpt=(age==='9-12'&&pace===1)?4:3;
 reviews.forEach(function(c,j){var d=Dof(c),qt=qtypeFor(d,'review',seed+'|r|'+c);
  steps.push({k:'review',c:c,qt:qt,opts:makeOpts(d,qt,seed+'|r|'+c,nOpt),src:carry.indexOf(c)>=0?'carry':'due',scored:1})});
 var practiceQt={};
 news.forEach(function(c){var d=Dof(c);
  steps.push({k:'teach',c:c,src:srcs[c]||'course'});
  var qt=qtypeFor(d,'practice',seed+'|p|'+c);practiceQt[c]=qt;
  steps.push({k:'practice',c:c,qt:qt,opts:makeOpts(d,qt,seed+'|p|'+c,3),scored:0})});
 news.forEach(function(c){var d=Dof(c),qt=qtypeFor(d,'quiz',seed+'|q|'+c,practiceQt[c]);
  steps.push({k:'quiz',c:c,qt:qt,opts:makeOpts(d,qt,seed+'|q|'+c,nOpt),scored:1})});
 if(age==='9-12'&&news.length)steps.push({k:'sentence',c:news[news.length-1]});
 var tracePool=(news.length?news:reviews).filter(function(c){
  try{return typeof hasStroke292!=='function'||hasStroke292(c)}catch(e){return true}});
 if(tracePool.length){
  var tc=tracePool[0];
  if(age==='9-12'&&hash(seed+'|dict')%2===0)steps.push({k:'dict',c:tc});
  else steps.push({k:'trace',c:tc});
 }
 return {v:1,id:today()+'-1',d:today(),age:age,startLv:startLv(p),pace:pace,
  minutes:cfg.min,news:news,reviews:reviews,steps:steps,i:0,done:0,claims:{},
  dueN:due.length,revCap:cfg.rev,customId:cl?cl.id:null}}
function planStarted(pl){return !!(pl&&(pl.i>0||pl.done||
 pl.steps.some(function(s){return s.res||s.try||s.seen382})))}
function ensurePlan(force){
 var p=prof();if(!p)return null;ensureOb();var x=dl(p),pl=x.plan,t=today();
 if(pl&&pl.d>t)return pl; /* 裝置日期倒退：不生成第二份 */
 if(pl&&pl.d<t){ /* 跨午夜：已教未計分入承接，其餘丟棄；已計分已在 P */
  if(!pl.done)pl.steps.forEach(function(s){
   if(s.k==='teach'&&s.seen382&&
      !pl.steps.some(function(z){return z.k==='quiz'&&z.c===s.c&&z.res})&&
      x.carry.indexOf(s.c)<0)x.carry.push(s.c)});
  x.carry=x.carry.slice(0,6);x.plan=null;pl=null}
 if(pl&&pl.d===t&&!force)return pl;
 if(pl&&pl.d===t&&planStarted(pl))return pl; /* 已開始不可重抽 */
 if(!pl&&p.ls267&&p.ls267.done&&p.ls267.d===oldKey(t)&&!force){
  /* 遷移日舊課堂已完成：不強迫再做，不派第二批新字 */
  x.plan={v:1,id:t+'-migrated',d:t,age:ageOf(p),startLv:startLv(p),news:[],reviews:[],
   steps:[],i:0,done:1,migrated:1,claims:{}};save();return x.plan}
 x.plan=buildPlan(p,x);
 if(!x.plan.steps.length)x.plan.done=1; /* 無到期無新字：不派連續紀錄、不顯示第1/0步 */
 x.carry=x.carry.filter(function(c){return x.plan.reviews.indexOf(c)<0});
 save();return x.plan}
function rebuildIfUnstarted(){var p=prof(),x=p&&dl(p);
 if(x&&x.plan&&x.plan.d===today()&&!planStarted(x.plan)){x.plan=null;ensurePlan(true)}}
/* ---- 畫面 ---- */
function css(){if(el('l382css'))return;var s=document.createElement('style');s.id='l382css';
 s.textContent='#l382root{max-width:680px;margin:0 auto;padding:10px 14px 130px;box-sizing:border-box}'+
 '#l382root *{box-sizing:border-box}#l382root h2{font-size:26px;margin:8px 0}'+
 '#l382root .l382en{font-size:.72em;color:#5b6b7a;font-weight:400}'+
 '#l382root .l382bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap}'+
 '#l382root .l382pill{min-height:44px;padding:8px 14px;border-radius:999px;border:2px solid #d8e2ea;background:#fff;font-size:16px;cursor:pointer}'+
 '#l382root .l382card{background:#fff;border:2px solid #e3ebf2;border-radius:20px;padding:18px;margin:12px 0;box-shadow:0 2px 10px rgba(30,60,90,.06)}'+
 '#l382root .l382big{display:block;width:100%;min-height:56px;margin:10px 0;border:0;border-radius:16px;background:#ff8a3d;color:#fff;font-size:19px;font-weight:700;cursor:pointer;padding:12px}'+
 '#l382root .l382btn{display:block;width:100%;min-height:52px;margin:8px 0;border:2px solid #4cb7a5;border-radius:16px;background:#fff;font-size:17px;cursor:pointer;padding:10px}'+
 '#l382root .l382btn.on{background:#e6f6f2;border-color:#12836f;font-weight:700}'+
 '#l382root .l382opts{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:16px 0}'+
 '#l382root .l382opt{min-width:88px;min-height:88px;font-size:46px;border:3px solid #d8e2ea;border-radius:18px;background:#fff;cursor:pointer;padding:8px 14px}'+
 '#l382root .l382opt:disabled{opacity:.35}'+
 '#l382root .l382char{font-size:84px;line-height:1.1;text-align:center;font-weight:700}'+
 '#l382root .l382pic{text-align:center}#l382root .l382pic img{width:min(100%,330px)!important;height:auto!important;max-height:240px;border-radius:16px;object-fit:contain}#l382root .l382pic .cepic{font-size:72px}'+
 '#l382root .l382prog{height:10px;background:#e8eef3;border-radius:99px;overflow:hidden;margin:8px 0}'+
 '#l382root .l382prog i{display:block;height:100%;background:#4cb7a5}'+
 '#l382root .l382sub{color:#4a5a68;font-size:16px;line-height:1.55}'+
 '#l382root .l382feed{font-size:18px;line-height:1.55;background:#fff7e8;border-radius:14px;padding:12px;margin:10px 0}'+
 '#l382root input[type=text]{width:100%;min-height:52px;font-size:19px;border:2px solid #d8e2ea;border-radius:14px;padding:8px 12px}'+
 '#l382root .l382word{font-size:40px;text-align:center;letter-spacing:.1em;margin:10px 0}'+
 '@media(min-width:700px){#l382root{font-size:18px}#l382root .l382char{font-size:120px}#l382root .l382opt{min-width:110px;min-height:110px;font-size:56px}}';
 document.head.appendChild(s)}
function shell(titleZh,titleEn,body,backAct){
 css();var z=el('v2zone');
 if(!z){z=document.createElement('div');z.id='v2zone';document.body.appendChild(z)}
 z.innerHTML='<div id="l382root" data-lang375="1" data-lang377="1">'+
  '<div class="l382bar">'+(backAct?'<button type="button" class="l382pill" data-l382="back" onclick="'+backAct+'">← '+T('返回','Back')+'</button>':'')+
  '<span style="flex:1"></span>'+
  '<button type="button" class="l382pill" data-l382="lang" onclick="LESSON382.cycleLang()">'+['中文','中＋EN','EN'][eb()]+'</button>'+
  '<button type="button" class="l382pill" data-l382="voice" onclick="LESSON382.toggleVoice()">'+
  (eb()===2?(vm()==='cmn'?'Mandarin':'Cantonese'):(vm()==='cmn'?'國語':'廣東話'))+'</button></div>'+
  '<h2>'+T(titleZh,titleEn)+'</h2>'+body+'</div>';
 try{show('v2zone')}catch(e){z.classList.remove('hide')}
 try{window.scrollTo(0,0)}catch(e){}}
var VIEW=null; /* {kind:'onboard'|'lesson'|'progress', ...} 語言切換重畫同一步 */
function redraw(){if(!VIEW)return;
 if(VIEW.kind==='onboard')renderOnboard();
 else if(VIEW.kind==='lesson')renderLesson();
 else if(VIEW.kind==='progress')progressPage()}
function picHTML(d){try{return '<div class="l382pic">'+cePic(d.e,'ceimg')+'</div>'}catch(e){return ''}}
function explainHTML(d){
 var e=eb(),ens=(window.ENS||{})[d.c]||'',en=(window.EN||{})[d.c]||'';
 var zh=(vm()==='cmn'?(d.sw||d.s):d.s)||'';
 if(e===2)return '<p class="l382sub" data-l382="explain"><b>'+esc(en)+'</b>'+(ens?'<br>'+esc(ens):'')+'</p>';
 if(e===1)return '<p class="l382sub" data-l382="explain">'+esc(zh)+(en?'<br><span class="l382en">'+esc(en)+(ens?' — '+esc(ens):'')+'</span>':'')+'</p>';
 return '<p class="l382sub" data-l382="explain">'+esc(zh)+'</p>'}
function pronHTML(d){try{var r=(typeof rj==='function')?rj(d):'';
 return r?'<div class="l382sub" style="text-align:center">'+esc(r)+'</div>':''}catch(e){return ''}}
function soundBtn(act,zh,en){return '<button type="button" class="l382btn" onclick="'+act+'">🔊 '+T(zh,en)+'</button>'}
function promptHTML(s,d){
 var w=wordOf(d);
 if(s.qt==='pic')return '<p class="l382sub">'+T('看圖，選出正確的字。','Look at the picture and choose the right character.')+'</p>'+
  picHTML(d)+soundBtn("LESSON382.sayChoose('"+d.c+"')",'聽一聽','Listen');
 if(s.qt==='word'&&w)return '<p class="l382sub">'+T('詞語欠了一個字，選出正確的字。','One character is missing from the word. Choose the right one.')+'</p>'+
  '<div class="l382word" data-l382="target">'+esc(w.split(d.c).join('□'))+'</div>'+
  soundBtn("LESSON382.sayChoose('"+d.c+"')",'聽一聽','Listen');
 if(s.qt==='mean'){
  var en=(window.EN||{})[d.c]||'';
  if(eb()===2)return '<p class="l382sub">'+T('','Which character means this?')+'</p>'+
   '<div class="l382word" style="font-size:26px;letter-spacing:0">'+esc(en)+'</div>'+
   soundBtn("LESSON382.sayChoose('"+d.c+"')",'聽一聽','Listen');
  var zh=((vm()==='cmn'?(d.sw||d.s):d.s)||'').split(d.c).join('□');
  return '<p class="l382sub">'+T('讀一讀，選出欠缺的字。','Read and choose the missing character.')+'</p>'+
   '<p class="l382sub" data-l382="target">'+esc(zh)+'</p>'+
   (eb()===1&&en?'<p class="l382sub"><span class="l382en">'+esc(en)+'</span></p>':'')+
   soundBtn("LESSON382.sayChoose('"+d.c+"')",'聽一聽','Listen')}
 return '<p class="l382sub">'+T('聽聲音，選出正確的字。','Listen and choose the right character.')+'</p>'+
  soundBtn("LESSON382.sayChoose('"+d.c+"')",'再聽一次','Listen again')}
function hintHTML(d){
 var w=wordOf(d),h='<div class="l382feed" data-l382="hint">'+
  T('不要緊，我們一起看提示，再試一次。','That is all right. Look at the hint and try again.');
 if(PIC.hasOwnProperty(d.c))h+=picHTML(d);
 if(eb()===2){var en=(window.EN||{})[d.c]||'';if(en)h+='<br><b>'+esc(en)+'</b>'}
 else if(eb()===1){var en1=(window.EN||{})[d.c]||'';if(en1)h+='<br><span class="l382en">'+esc(en1)+'</span>'}
 h+=soundBtn("LESSON382.sayChoose('"+d.c+"')",'聽提示','Hear the hint');
 if(w)h+='<p class="l382sub">'+T('這個字會出現在一個詞語裏。','This character belongs in a word you can hear.')+'</p>';
 return h+'</div>'}
/* ---- 今天的課堂 ---- */
var REPLAY=null; /* {i,try:{}} 重溫同一課：不入 rec、不派星、不改計劃 */
function curPlan(){var p=prof(),x=p&&dl(p);return x?x.plan:null}
function startLesson(){
 stopV();markChosen();if(needsOnboarding()){startOnboard();return}
 var pl=ensurePlan();REPLAY=null;VIEW={kind:'lesson'};
 if(!pl){try{V267.start()}catch(e){}return}
 renderLesson()}
function stepHead(pl,i){
 var n=pl.steps.length;
 return '<div class="l382prog"><i style="width:'+(n?Math.round(i/n*100):100)+'%"></i></div>'+
  '<p class="l382sub" data-l382="stepcount">'+T('第 '+(i+1)+' 步，共 '+n+' 步','Step '+(i+1)+' of '+n)+'</p>'}
function renderLesson(){
 var p=prof(),x=dl(p),pl=x.plan;VIEW={kind:'lesson'};
 if(!pl){pl=ensurePlan();x=dl(p)}
 if(REPLAY){
  if(REPLAY.i>=pl.steps.length){REPLAY=null;renderDone(pl);return}
  return renderStep(pl,REPLAY.i,true)}
 if(pl.done||pl.i>=pl.steps.length){if(!pl.done)finalize(p,x,pl);renderDone(pl);return}
 renderStep(pl,pl.i,false)}
function renderStep(pl,i,replay){
 var s=pl.steps[i],d=Dof(s.c);if(!d){advance(pl,replay);return}
 var head=stepHead(pl,i)+(replay?'<p class="l382sub">'+T('重溫同一課，不會重複計算星星。','Reviewing the same lesson. Stars are not counted again.')+'</p>':'');
 var w=wordOf(d),body='';
 if(s.k==='teach'){
  if(!replay&&!s.seen382){try{rec(s.c,'s')}catch(e){}s.seen382=1;save()}
  body='<div class="l382card" data-l382="teach"><p class="l382sub">'+
   T('新字：先看圖，聽讀音，再看詞語。','New character: look, listen, then see it in a word.')+'</p>'+
   picHTML(d)+'<div class="l382char" data-l382="target">'+esc(d.c)+'</div>'+pronHTML(d)+
   soundBtn("LESSON382.sayChar('"+d.c+"')",'聽這個字','Hear the character')+
   explainHTML(d)+
   (w?'<div class="l382word" data-l382="target">'+esc(w)+'</div>'+
     soundBtn("LESSON382.sayWord('"+d.c+"')",'聽詞語','Hear the word'):'')+
   '<button type="button" class="l382big" data-l382="next" onclick="LESSON382.next()">'+T('下一步','Next')+'</button></div>';
 }else if(s.k==='sentence'){
  body='<div class="l382card" data-l382="sentence"><p class="l382sub">'+
   T('在句子裏再看一次這個字。','See the character again in a sentence.')+'</p>'+
   '<div class="l382char" style="font-size:64px" data-l382="target">'+esc(d.c)+'</div>'+
   explainHTML(d)+soundBtn("LESSON382.saySentence('"+d.c+"')",'聽一聽','Listen')+
   '<button type="button" class="l382big" data-l382="next" onclick="LESSON382.next()">'+T('下一步','Next')+'</button></div>';
 }else if(s.k==='trace'){
  body='<div class="l382card" data-l382="trace"><p class="l382sub">'+
   T('最後描紅這個字。也可以跳過，之後再寫。','Last, trace this character. You may skip and write it later.')+'</p>'+
   '<div class="l382char" data-l382="target">'+esc(d.c)+'</div>'+
   '<button type="button" class="l382big" data-l382="dotrace" onclick="LESSON382.doTrace()">'+T('開始描紅','Start tracing')+'</button>'+
   '<button type="button" class="l382btn" data-l382="skip" onclick="LESSON382.skipStep()">'+T('跳過描紅','Skip tracing')+'</button></div>';
 }else if(s.k==='dict'){
  var shown=replay?REPLAY.shown:s.shown382;
  body='<div class="l382card" data-l382="dict"><p class="l382sub">'+
   T('聽聲音，在紙上寫出這個字，寫完才看答案自己核對。','Listen, write the character on paper, then check it yourself.')+'</p>'+
   soundBtn("LESSON382.sayWrite('"+d.c+"')",'聽要寫的字','Hear the character to write')+
   (shown?'<div class="l382char" data-l382="target">'+esc(d.c)+'</div>'+
     (w?'<div class="l382word" data-l382="target">'+esc(w)+'</div>':'')+
     '<button type="button" class="l382big" data-l382="next" onclick="LESSON382.next()">'+T('我核對好了','I checked it')+'</button>'
    :'<button type="button" class="l382big" data-l382="reveal" onclick="LESSON382.revealDict()">'+T('看答案','Show the answer')+'</button>'+
     '<button type="button" class="l382btn" data-l382="skip" onclick="LESSON382.skipStep()">'+T('跳過','Skip')+'</button>')+'</div>';
 }else{
  var tr=replay?(REPLAY.try[i]||{}):(s.try||{});
  var label=s.k==='review'?T('複習','Review'):(s.k==='practice'?T('即時練習','Practice'):T('換一種題目再認一次','Recognise it a new way'));
  body='<div class="l382card" data-l382="question" data-qt="'+esc(s.qt)+'"><p class="l382sub"><b>'+label+'</b></p>'+
   promptHTML(s,d);
  if(tr.revealed){
   body+='<div class="l382feed" data-l382="revealed">'+
    T('正確的字是下面這個。看圖和詞語，記住它，下次會再見面。','This is the right character. Look at the picture and word; you will meet it again.')+
    '<div class="l382char" style="font-size:72px" data-l382="target">'+esc(d.c)+'</div>'+
    (PIC.hasOwnProperty(d.c)?picHTML(d):'')+
    (w?'<div class="l382word" data-l382="target">'+esc(w)+'</div>':'')+explainHTML(d)+
    soundBtn("LESSON382.sayChar('"+d.c+"')",'聽這個字','Hear the character')+'</div>'+
    '<button type="button" class="l382big" data-l382="next" onclick="LESSON382.next()">'+T('下一步','Next')+'</button>';
  }else if(tr.correct){
   body+='<div class="l382feed" data-l382="correct">'+T('答對了，做得好。','Correct. Well done.')+
    (tr.star?' ⭐ +1':'')+
    (tr.full?'<br>'+T('今天的星星已經滿了，仍然可以繼續學習。','Today\u2019s stars are full, and you can keep learning.'):'')+'</div>'+
    '<button type="button" class="l382big" data-l382="next" onclick="LESSON382.next()">'+T('下一步','Next')+'</button>';
  }else{
   if(tr.hint)body+=hintHTML(d);
   body+='<div class="l382opts">'+(s.opts||[]).map(function(c){
     var dis=(tr.wrong||[]).indexOf(c)>=0;
     return '<button type="button" class="l382opt" data-l382="opt" data-c="'+esc(c)+'" '+
      (dis?'disabled ':'')+'onclick="LESSON382.answer(\''+c+'\')">'+esc(c)+'</button>'}).join('')+'</div>';
  }
  body+='</div>';
 }
 shell('今天的課堂',"Today's lesson",head+body,'LESSON382.leave()')}
function advance(pl,replay){
 stopV();
 if(replay||REPLAY){REPLAY.i++;REPLAY.shown=0;renderLesson();return}
 pl.i=Math.min(pl.steps.length,pl.i+1);save();renderLesson()}
function scoreStep(p,pl,s,i,first,hinted){
 /* 每字每課最多一次計分；滿星不燒 token、不寫領星紀錄、不派假星 */
 if(s.res)return s.res;
 var token='dl382:'+p.id+':'+pl.id+':'+i+':'+s.c;
 var full=false;try{full=!!(window.AV259Full&&AV259Full())}catch(e){}
 var star=0;
 if(first){
  if(full||pl.claims[token]){try{rec(s.c,'q',true)}catch(e){}}
  else{try{rec(s.c,'q',true,token)}catch(e){}pl.claims[token]=1;star=1}
 }else if(hinted){ /* 提示後答對：進度記答錯鞏固，仍派一星（現有溫習先例） */
  try{rec(s.c,'q',false)}catch(e){}
  if(!full&&!pl.claims[token]){try{if(window.AV259Earn&&AV259Earn(token)!==false)star=1}catch(e){}
   if(star)pl.claims[token]=1}
 }else{try{rec(s.c,'q',false)}catch(e){}}
 s.res={ok:(first||hinted)?1:0,first:first?1:0,hint:hinted||!first?1:0,star:star,full:full?1:0};
 save();return s.res}
function answer(c){
 var p=prof(),pl=curPlan();if(!pl)return;
 var i=REPLAY?REPLAY.i:pl.i,s=pl.steps[i];if(!s||!s.opts)return;
 var tr=REPLAY?(REPLAY.try[i]=REPLAY.try[i]||{}):(s.try=s.try||{});
 if(tr.correct||tr.revealed)return;
 tr.wrong=tr.wrong||[];
 if(c===s.c){
  tr.correct=1;
  if(!REPLAY&&s.scored){var r=scoreStep(p,pl,s,i,!tr.hint,!!tr.hint);tr.star=r.star;tr.full=r.full}
  else if(!REPLAY){s.res=s.res||{ok:1,first:tr.hint?0:1,hint:tr.hint?1:0,star:0}}
 }else{
  if(tr.wrong.indexOf(c)<0)tr.wrong.push(c);
  if(!tr.hint){tr.hint=1}
  else{tr.revealed=1;
   if(!REPLAY&&s.scored)scoreStep(p,pl,s,i,false,false);
   else if(!REPLAY)s.res=s.res||{ok:0,first:0,hint:1,star:0}}
 }
 if(!REPLAY)save();
 renderLesson()}
function finalize(p,x,pl){
 if(pl.done)return;pl.done=1;pl.i=pl.steps.length;
 var scored=pl.steps.filter(function(s){return s.scored&&s.res});
 if(scored.length||pl.steps.length){
  x.ad.hist.push({d:pl.d,first:scored.filter(function(s){return s.res.first}).length,
   n:scored.length,hints:pl.steps.filter(function(s){return s.res&&s.res.hint}).length,
   news:pl.news.length,reviews:pl.reviews.length,dueN:pl.dueN,revCap:pl.revCap});
  x.ad.hist=x.ad.hist.slice(-14);x.ad.pace=paceOf(x)}
 /* 課堂連續紀錄獨立保存：缺席一天不歸零；不改 days269／造型週獎勵、不另派 +5 */
 var st=x.streak;
 if(pl.steps.length&&(!st||st.last!==pl.d)){
  var gap=st?dayDiff(st.last,pl.d):99;
  var n=(st&&gap>=1&&gap<=2)?(st.n||1)+1:1;
  x.streak={last:pl.d,n:n,best:Math.max(n,(st&&st.best)||0)}}
 p.ls267={d:oldKey(pl.d),done:1}; /* 舊主頁／地圖認得完成；滿星照落盤 */
 save()}
function rpgGate(p){
 try{if(window.RPG374&&RPG374.gateInfo)return RPG374.gateInfo(p)}catch(e){}
 try{if(window.RPG374&&RPG374._test&&RPG374._test.gateInfo)return RPG374._test.gateInfo(p)}catch(e){}
 return {count:0,total:85,ok:false,parent:false}}
function renderDone(pl){
 var p=prof(),x=dl(p),g=rpgGate(p);
 var stars=pl.steps.reduce(function(a,s){return a+((s.res&&s.res.star)||0)},0);
 var full=false;try{full=!!(window.AV259Full&&AV259Full())}catch(e){}
 function chips(arr){return arr.length?'<div class="l382word" data-l382="target" style="font-size:34px">'+
   arr.map(esc).join('　')+'</div>':'<p class="l382sub">'+T('今天沒有這一項。','None today.')+'</p>'}
 var body='<div class="l382card" data-l382="done"><p class="l382sub">'+
  (pl.migrated?T('今天的課堂已經完成了。','Today\u2019s lesson is already finished.')
   :T('今天的課堂完成了，做得好。','Today\u2019s lesson is finished. Well done.'))+'</p>'+
  '<h3>'+T('今天學的新字','New characters today')+'</h3>'+chips(pl.news)+
  '<h3>'+T('今天複習的字','Reviewed today')+'</h3>'+chips(pl.reviews)+
  '<p class="l382sub" data-l382="stars">'+T('這一課得到的星星：'+stars,'Stars from this lesson: '+stars)+
  (full?'<br>'+T('今天的星星已經滿了，仍然可以自由探索。','Today\u2019s stars are full. You can still explore freely.'):'')+'</p>'+
  (x.streak?'<p class="l382sub" data-l382="streak">'+
   T('課堂紀錄：'+x.streak.n+' 天。缺席一天也不會失去全部紀錄。','Lesson record: '+x.streak.n+' days. Missing one day does not erase it.')+'</p>':'')+
  '<h3>'+T('課後想做甚麼？','What would you like to do next?')+'</h3>'+
  '<button type="button" class="l382btn" data-l382="avatar" onclick="LESSON382.goAct(\'avatar\')">'+T('換造型','Dress up')+'</button>'+
  '<button type="button" class="l382btn" data-l382="stories" onclick="LESSON382.goAct(\'stories\')">'+T('讀一本故事','Read a story')+'</button>'+
  (g.ok?'<button type="button" class="l382btn" data-l382="rpg" onclick="LESSON382.goAct(\'rpg\')">'+T('雪地文字冒險','Snowy Word Adventure')+'</button>'
   :'<p class="l382sub" data-l382="rpggate">'+
     T('雪地文字冒險適合完成 K2 基礎字的小朋友（現在 '+g.count+' / '+g.total+'）。先讀故事或換造型，慢慢學，不用急。',
       'Snowy Word Adventure is for children who have finished the K2 foundation ('+g.count+' / '+g.total+' so far). Read a story or dress up first — no hurry.')+'</p>')+
  (pl.steps.length?'<button type="button" class="l382btn" data-l382="replay" onclick="LESSON382.replay()">'+
   T('重溫同一課','Review the same lesson')+'</button>':'')+
  '<button type="button" class="l382big" data-l382="home" onclick="LESSON382.leave()">'+T('返回主頁自由探索','Back home to explore')+'</button></div>';
 shell('今天的課堂',"Today's lesson",body,'LESSON382.leave()')}
function progressPage(){
 var p=prof(),pl=ensurePlan();VIEW={kind:'progress'};
 var old=((p.d222&&p.d222.days)||{})[today()];
 var body='<div class="l382card" data-l382="progress"><p class="l382sub">'+
  T('今天的學習只跟今天的課堂走，不會另外派一批新字。','Today\u2019s learning follows today\u2019s lesson only. No second set of new characters is assigned.')+'</p>'+
  '<p class="l382sub">'+previewText(pl)+'</p>'+
  '<button type="button" class="l382big" onclick="LESSON382.start()">'+
  T(pl.done?'看今天的課堂':'開始或繼續今天的課堂',pl.done?'See today\u2019s lesson':'Start or continue today\u2019s lesson')+'</button>'+
  (old&&old.plan?'<p class="l382sub" data-l382="old222">'+
   T('舊今日任務紀錄仍然保存，只作紀錄，不再派字。','The old daily-plan record is kept for reference only and no longer assigns characters.')+'</p>':'')+
  '</div>';
 shell('今天的進度',"Today's progress",body,'LESSON382.leave()')}
function previewText(pl){
 if(!pl)return T('複習、新字和課後活動','Review, new characters and an activity');
 if(pl.done)return T('今天完成了：新字 '+pl.news.length+' 個、複習 '+pl.reviews.length+' 個。課後可以換造型、讀故事或冒險。',
  'Done today: '+pl.news.length+' new, '+pl.reviews.length+' reviewed. Then dress up, read or explore.');
 var started=planStarted(pl);
 return T((started?'繼續第 '+(pl.i+1)+' 步：':'')+'新字 '+pl.news.length+' 個、複習 '+pl.reviews.length+
   ' 個，約 '+(pl.minutes||8)+' 分鐘，課後換造型、讀故事或冒險。',
  (started?'Continue at step '+(pl.i+1)+': ':'')+pl.news.length+' new, '+pl.reviews.length+
   ' to review, about '+(pl.minutes||8)+' minutes, then dress up, a story or adventure.')}
/* ---- 首次使用 ---- */
function draft(){
 var p=prof();if(!p.ob382||p.ob382.v!==1)p.ob382={v:1,pending:1,age:null};
 if(!isObj(p.ob382.draft))p.ob382.draft={step:'lang'};
 if(['lang','who','checkintro','check'].indexOf(p.ob382.draft.step)<0)p.ob382.draft.step='lang';
 return p.ob382.draft}
function startOnboard(redo){
 stopV();var p=prof();markChosen();
 if(redo){if(!p.ob382)p.ob382={v:1,done:1,age:null};
  p.ob382.draft={step:'checkintro',redo:1};save()}
 else draft();
 VIEW={kind:'onboard'};renderOnboard()}
function checkState(dr){
 if(isObj(dr.chk)&&(PLV.indexOf(dr.chk.lv)<0||!(dr.chk.qi>=0&&dr.chk.qi<2)||
    !Array.isArray(dr.chk.asked)||!isObj(dr.chk.results)))delete dr.chk;
 if(!isObj(dr.chk)){
  var age=(prof().ob382||{}).age;
  var entry=age==='3-5'?'N':(age==='9-12'?'K3':'K');
  dr.chk={lv:entry,qi:0,ok:0,asked:[],results:{},max:age==='3-5'?3:4}}
 return dr.chk}
function finishCheck(lv,src,results){
 var p=prof(),o=p.ob382,dr=o.draft||{};
 o.age=o.age||null;o.start={lv:lv,src:src,d:today()};
 if(results)o.check=Object.keys(results).map(function(k){return {lv:k,n:2,ok:results[k]}});
 o.done=1;delete o.pending;
 var redo=dr.redo;delete o.draft;
 p.level=LV.indexOf(lv)<=3?lv:'K3'; /* 舊介面預設；起點以 ob382 為準 */
 save();rebuildIfUnstarted();
 VIEW={kind:'onboard'};VIEW.finished={lv:lv,redo:redo};renderOnboard()}
function checkAnswer(c){
 var p=prof(),dr=draft(),ck=checkState(dr);
 var target=PLACE[ck.lv][ck.qi];
 if(c===target)ck.ok++;
 ck.qi++;
 if(ck.qi<2){save();renderOnboard();return}
 ck.results[ck.lv]=ck.ok;
 if(ck.asked.indexOf(ck.lv)<0)ck.asked.push(ck.lv);
 var li=PLV.indexOf(ck.lv),ok=ck.ok;
 function go(nli){ck.lv=PLV[nli];ck.qi=0;ck.ok=0;save();renderOnboard()}
 if(ok===1)return finishCheck(ck.lv,'check',ck.results);
 if(ok===2){
  if(li>=PLV.length-1)return finishCheck('P4','check',ck.results);
  if(ck.results[PLV[li+1]]!=null)return finishCheck(PLV[li+1],'check',ck.results);
  if(ck.asked.length>=ck.max)return finishCheck(PLV[li+1],'check',ck.results);
  return go(li+1)}
 /* 全錯：上一級已全對就停在這級；否則向下問 */
 if(li>0&&ck.results[PLV[li-1]]===2)return finishCheck(ck.lv,'check',ck.results);
 if(li===0||ck.asked.length>=ck.max)return finishCheck(li===0?'N':PLV[Math.max(0,li-1)],'check',ck.results);
 return go(li-1)}
function renderOnboard(){
 var p=prof();VIEW=VIEW&&VIEW.kind==='onboard'?VIEW:{kind:'onboard'};
 if(VIEW.finished){
  var lv=VIEW.finished.lv;
  shell('準備好了','All set','<div class="l382card" data-l382="obdone"><p class="l382sub">'+
   T('課堂會由 '+lvName(lv)+' 開始，按每天的表現慢慢調整。家長之後可以在家長區查看和調整起點，調整不會刪除進度。',
     'Lessons will start at '+lvNameEn(lv)+' and adjust gently each day. A parent can view or change the starting point later; progress is never deleted.')+'</p>'+
   '<button type="button" class="l382big" data-l382="startlesson" onclick="LESSON382.start()">'+
   T('開始今天的課堂',"Start today's lesson")+'</button>'+
   '<button type="button" class="l382btn" onclick="LESSON382.leave()">'+T('先看主頁','See the home page first')+'</button></div>',null);
  return}
 var dr=draft(),o=p.ob382,body='';
 if(dr.step==='lang'){
  body='<div class="l382card" data-l382="oblang"><p class="l382sub">'+
   T('歡迎。先選擇操作語言和讀音。所有資料只保存在這部裝置，沒有帳戶，也不會上傳。',
     'Welcome. First choose the screen language and pronunciation. Everything stays on this device — no account, nothing uploaded.')+'</p>'+
   '<h3>'+T('操作語言','Screen language')+'</h3>'+
   [[0,'繁體中文','Traditional Chinese'],[1,'中英對照','Chinese and English'],[2,'純英文','English only']].map(function(a){
    return '<button type="button" class="l382btn'+(eb()===a[0]?' on':'')+'" data-l382="eb'+a[0]+'" onclick="LESSON382.setEB('+a[0]+')">'+T(a[1],a[2])+'</button>'}).join('')+
   '<h3>'+T('讀音','Pronunciation')+'</h3>'+
   [['yue','廣東話','Cantonese'],['cmn','國語','Mandarin']].map(function(a){
    return '<button type="button" class="l382btn'+(vm()===a[0]?' on':'')+'" data-l382="vm'+a[0]+'" onclick="LESSON382.setVM(\''+a[0]+'\')">'+T(a[1],a[2])+'</button>'}).join('')+
   '<button type="button" class="l382big" data-l382="next" onclick="LESSON382.obStep(\'who\')">'+T('下一步','Next')+'</button></div>';
  shell('首次使用','Welcome',body,null);return}
 if(dr.step==='who'){
  body='<div class="l382card" data-l382="obwho"><p class="l382sub">'+
   T('給小朋友一個本機暱稱就可以。不需要電郵、生日、學校或位置。年齡組別可以不選。',
     'A nickname on this device is enough. No email, birthday, school or location. Age group is optional.')+'</p>'+
   '<label class="l382sub">'+T('暱稱','Nickname')+
   '<input type="text" id="l382name" maxlength="12" value="'+esc(p.name||'')+'"></label>'+
   '<h3>'+T('年齡組別（可跳過）','Age group (optional)')+'</h3>'+
   [['3-5','3 至 5 歲','Ages 3 to 5'],['6-8','6 至 8 歲','Ages 6 to 8'],['9-12','9 至 12 歲','Ages 9 to 12'],['','不選擇','Do not choose']].map(function(a){
    return '<button type="button" class="l382btn'+(((o.age||'')===a[0])?' on':'')+'" data-l382="age'+(a[0]||'none')+'" onclick="LESSON382.setAge(\''+a[0]+'\')">'+T(a[1],a[2])+'</button>'}).join('')+
   '<button type="button" class="l382big" data-l382="next" onclick="LESSON382.obWho()">'+T('下一步','Next')+'</button></div>';
  shell('首次使用','Welcome',body,"LESSON382.obStep('lang')");return}
 if(dr.step==='checkintro'){
  body='<div class="l382card" data-l382="obintro"><p class="l382sub">'+
   T('一起看幾個字，找出合適的起點。沒有分數、沒有計時，不知道也可以直接說不知道。已經有中文基礎的小朋友不用由最淺開始。',
     'Let us look at a few characters to find a good starting point. No score, no timer, and “I don\u2019t know” is always fine. Children who already read some Chinese do not have to start at the beginning.')+'</p>'+
   '<button type="button" class="l382big" data-l382="docheck" onclick="LESSON382.obStep(\'check\')">'+T('開始程度檢查','Start the gentle check')+'</button>'+
   '<button type="button" class="l382btn" data-l382="skipcheck" onclick="LESSON382.skipCheck()">'+T('跳過，按年齡給保守起點','Skip and use a gentle starting point')+'</button></div>';
  shell('程度檢查','Gentle check',body,dr.redo?'LESSON382.leave()':"LESSON382.obStep('who')");return}
 /* 程度題：不顯示對錯／分數，不寫進度、不派星 */
 var ck=checkState(dr),c=PLACE[ck.lv][ck.qi],d=Dof(c);
 var qt=PIC.hasOwnProperty(c)?'pic':'listen';
 var opts=makeOpts(d,qt,p.id+'|place|'+ck.lv+'|'+c,3,PLACE[ck.lv].filter(function(z){return z!==c}));
 body='<div class="l382card" data-l382="obq" data-lv="'+esc(ck.lv)+'"><p class="l382sub">'+
  T('你認得哪一個字？不知道也不要緊。','Which character is it? It is fine not to know.')+'</p>'+
  (qt==='pic'?picHTML(d):(eb()===2?'<div class="l382word" style="font-size:26px;letter-spacing:0">'+esc((window.EN||{})[c]||'')+'</div>':''))+
  soundBtn("LESSON382.sayChoose('"+c+"')",'聽一聽','Listen')+
  '<div class="l382opts">'+opts.map(function(z){
    return '<button type="button" class="l382opt" data-l382="opt" data-c="'+esc(z)+'" onclick="LESSON382.checkAnswer(\''+z+'\')">'+esc(z)+'</button>'}).join('')+'</div>'+
  '<button type="button" class="l382btn" data-l382="dontknow" onclick="LESSON382.checkAnswer(\'\')">'+
  T('我不知道',"I don't know")+'</button></div>';
 shell('程度檢查','Gentle check',body,dr.redo?'LESSON382.leave()':null)}
/* ---- 主頁預告（生成並落盤當日穩定計劃，預告準確）＋ V222 從屬呈現 ---- */
function decorateHome(){
 try{
  var home=el('home');if(!home||home.classList.contains('hide'))return;
  if(needsOnboarding())return;
  var card=home.querySelector('[data-u371act="lesson"]');if(!card)return;
  var pl=ensurePlan();if(!pl)return;
  var sig=[eb(),vm(),pl.id,pl.i,pl.done,pl.news.join(''),pl.reviews.join('')].join('|');
  if(card.getAttribute('data-l382sig')!==sig){
   card.setAttribute('data-l382sig',sig);
   card.setAttribute('data-lang375','1');card.setAttribute('data-lang377','1');
   var meta=card.querySelector('.u371-meta');
   if(meta)meta.innerHTML='<b>'+T('開始今天的課堂',"Start today's lesson")+(pl.done?' ✓':'')+'</b>'+
    '<small data-l382="preview">'+previewText(pl)+'</small>';
   card.setAttribute('onclick','LESSON382.start()');
  }
  var plan=home.querySelector('[data-u371act="plan"]');
  if(plan&&plan.getAttribute('data-l382sig')!==sig){
   plan.setAttribute('data-l382sig',sig);
   plan.setAttribute('data-lang375','1');plan.setAttribute('data-lang377','1');
   var m2=plan.querySelector('.u371-meta');
   if(m2)m2.innerHTML='<b>'+T('今天的進度',"Today's progress")+'</b><small>'+
    (pl.done?T('今天的課堂完成了','Lesson finished')
     :T('第 '+(pl.i+1)+' 步，共 '+pl.steps.length+' 步','Step '+(pl.i+1)+' of '+pl.steps.length))+'</small>';
   plan.setAttribute('onclick','LESSON382.progress()');
  }
 }catch(e){}}
/* ---- 家長區（密碼後學習安排）：查看／調整起點、年齡、自訂字表、重做檢查 ---- */
function decorateParent(){
 try{
  var par=el('parent');if(!par||par.classList.contains('hide'))return;
  var tab=par.querySelector('button[onclick="V222.ptab(\'plan\')"]');
  if(!tab||!tab.classList.contains('on'))return;
  var shellEl=el('u371pshell');if(!shellEl)return;
  var p=prof();if(!p)return;ensureOb();var x=dl(p),o=p.ob382||{};
  var lists=(p.wl268&&Array.isArray(p.wl268.lists))?p.wl268.lists:[];
  var sig=[eb(),vm(),p.id,startLv(p),o.age||'',x.custom.id||'',
   lists.map(function(l){return l.id+':'+l.name}).join(','),x.ad.pace,
   x.streak?x.streak.n:0].join('|');
  var card=el('l382parent');
  if(card&&card.getAttribute('data-sig')===sig&&shellEl.contains(card))return;
  if(!card){card=document.createElement('div');card.id='l382parent';card.className='u371-note'}
  card.setAttribute('data-sig',sig);card.setAttribute('data-lang375','1');card.setAttribute('data-lang377','1');
  var src=o.start?o.start.src:'legacy';
  var srcTxt={check:T('程度檢查','gentle check'),skip:T('跳過檢查的保守起點','gentle default'),
   parent:T('家長調整','set by parent'),legacy:T('舊檔案原有級別','existing level')}[src]||esc(src);
  card.innerHTML='<b>'+T('今天的課堂與起點',"Today's lesson and starting point")+'</b><br>'+
   T('起點：'+lvName(startLv(p))+'（','Starting point: '+lvNameEn(startLv(p))+' (')+srcTxt+T('）。調整不會刪除進度、星星或造型；已開始的今天的課堂不會重抽，未開始才會按新設定重建。',
    '). Changing it never deletes progress, stars or outfits. A lesson already started is not redrawn; an unstarted one is rebuilt.')+
   '<p><label>'+T('起點','Starting point')+' <select id="l382pstart" onchange="LESSON382.parentStart(this.value)">'+
   LV.map(function(l){return '<option value="'+l+'"'+(l===startLv(p)?' selected':'')+'>'+
    esc(eb()===2?lvNameEn(l):lvName(l))+'</option>'}).join('')+'</select></label></p>'+
   '<p><label>'+T('年齡組別','Age group')+' <select id="l382page" onchange="LESSON382.parentAge(this.value)">'+
   [['',T('不選擇（按程度推斷）','Not chosen (inferred)')],['3-5',T('3 至 5 歲，約 5 分鐘','Ages 3–5, about 5 minutes')],
    ['6-8',T('6 至 8 歲，約 7 至 10 分鐘','Ages 6–8, about 7–10 minutes')],
    ['9-12',T('9 至 12 歲，約 10 至 12 分鐘','Ages 9–12, about 10–12 minutes')]].map(function(a){
     return '<option value="'+a[0]+'"'+(((o.age||'')===a[0])?' selected':'')+'>'+a[1]+'</option>'}).join('')+'</select></label></p>'+
   '<p><label>'+T('課堂優先自訂字表','Custom list first in lessons')+
   ' <select id="l382pcustom" onchange="LESSON382.parentCustom(this.value)">'+
   '<option value="">'+T('不用字表','No custom list')+'</option>'+
   lists.map(function(l){return '<option value="'+esc(l.id)+'"'+(x.custom.id===l.id?' selected':'')+'>'+
    esc(l.name||l.id)+'</option>'}).join('')+'</select></label><br><small>'+
   T('只用家長在這裏明確選定的一張；字表未學字先佔新字位，不增加課堂總量。',
     'Only the one list chosen here is used. Its new characters come first without making the lesson longer.')+'</small></p>'+
   '<p class="l382sub">'+T('適應速度：'+(x.ad.pace<0?'先鞏固':x.ad.pace>0?'逐步增加':'平穩')+
     '；課堂紀錄 '+(x.streak?x.streak.n:0)+' 天（缺席一天不歸零）。',
     'Pace: '+(x.ad.pace<0?'consolidating':x.ad.pace>0?'gently increasing':'steady')+
     '; lesson record '+(x.streak?x.streak.n:0)+' days (missing one day does not erase it).')+'</p>'+
   '<p><button type="button" class="u371-btn2" data-l382="redocheck" onclick="LESSON382.redoCheck()">'+
   T('重做程度檢查','Redo the gentle check')+'</button></p>';
  var host=shellEl.querySelector('.u371')||shellEl;
  var rpg=el('rpg374parent');
  if(rpg&&host.contains(rpg))host.insertBefore(card,rpg);
  else if(card.parentNode!==host)host.appendChild(card);
  /* 舊「沒有家長設定項目」說明已不準確：就地收起該一張說明卡 */
  shellEl.querySelectorAll('.u371-note').forEach(function(n){
   if(n!==card&&!n.id&&/沒有家長設定|冇家長設定|no parent settings/i.test(n.textContent||''))
    n.style.display='none'});
 }catch(e){}}
/* ---- 包裝：新增兒童明確走新流程；V267／V222 後備與從屬 ---- */
function addChild382(nameId,levelId,emojiId){
 try{
  var ps=V2.getProfiles();
  if(ps.profiles.length>=6){alert(eb()===2?'Up to 6 children.':'最多 6 個小朋友。');return}
  var name=((el(nameId)&&el(nameId).value)||'').trim().slice(0,12);
  var level=el(levelId)?el(levelId).value:'N';
  var emoji=el(emojiId)?el(emojiId).value:'🧒';
  if(!name)name=eb()===2?('Child '+(ps.profiles.length+1)):('孩子 '+(ps.profiles.length+1));
  var colors=['#ff8a3d','#4cb7a5','#7a6ff0','#e5484d','#3b82f6','#f59e0b'];
  var data={};['hz','hzp','hzd','hzy','hzf','hzn','hznd'].forEach(function(k){data[k]=null});
  var p={id:'p'+Date.now(),name:name,level:level,emoji:emoji,
   color:colors[ps.profiles.length%colors.length],data:data,log:{},
   ob382:{v:1,pending:1,age:null,draft:{step:'lang'}}};
  ps.profiles.push(p);save();
  try{sessionStorage.setItem('v2chosen',p.id)}catch(e){}
  try{localStorage.setItem('v2chosen',p.id)}catch(e){}
  V2.switchProfile(p.id); /* 同步現時檔案、寫回七鍵、重載；pending 已落盤 */
 }catch(e){}}
function install(){
 try{if(window.V267&&!V267.start._l382){
  var old267=V267.start;
  var w=function(){try{return startLesson()}catch(e){return old267.apply(this,arguments)}};
  w._l382=true;w._old=old267;V267.start=w;
  V267.doneToday=(function(old){return function(){
   try{var pl=curPlan();if(pl&&pl.d===today())return !!pl.done}catch(e){}
   return old?old():false}})(V267.doneToday);
 }}catch(e){}
 try{if(window.V222&&!V222._l382){
  V222._l382={plan:V222.plan,state:V222.state};
  V222.plan=function(){progressPage()};
  V222.state=function(){ /* 不再為主頁生成另一批新字 */
   try{var pl=curPlan();
    if(pl&&pl.d===today())return {pl:{n:[],r:[],w:[],ca:null},rows:[],
     done:pl.done?pl.steps.length:pl.i,total:pl.steps.length};
   }catch(e){}
   return {pl:{n:[],r:[],w:[],ca:null},rows:[],done:0,total:0}};
 }}catch(e){}
 try{if(window.V2&&!V2._l382){
  V2._l382=true;
  V2.addProfileFromStart=function(){addChild382('v2sname','v2slevel','v2semoji')};
  V2.addProfileFromForm=function(){addChild382('v2pname','v2plevel','v2pemoji')};
 }}catch(e){}
 /* 描紅完成偵測：只認目前計劃描紅字的 rec('t') */
 try{if(typeof window.rec==='function'&&!window.rec._l382){
  var oldRec=window.rec;
  var wr=function(c,t,ok,token){var r=oldRec.apply(this,arguments);
   try{if(t==='t'&&VIEW&&VIEW.kind==='lesson'&&!REPLAY){
     var pl=curPlan(),s=pl&&pl.steps[pl.i];
     if(s&&s.k==='trace'&&s.c===c&&!s.res){s.res={ok:1,traced:1};save();
      setTimeout(function(){var pl2=curPlan();
       if(pl2&&pl2.steps[pl2.i]===s)advance(pl2,false)},900)}
   }}catch(e){}
   return r};
  wr._l382=true;window.rec=wr;
  try{rec=wr}catch(e){}
 }}catch(e){}
}
window.LESSON382={
 start:startLesson,progress:progressPage,onboard:function(){startOnboard(false)},
 redoCheck:function(){VIEW=null;startOnboard(true)},
 leave:function(){stopV();VIEW=null;REPLAY=null;try{show('home')}catch(e){}setTimeout(decorateHome,60)},
 next:function(){var pl=curPlan();if(pl)advance(pl,!!REPLAY)},
 skipStep:function(){var pl=curPlan();if(!pl)return;
  if(!REPLAY){var s=pl.steps[pl.i];if(s&&!s.res)s.res={skip:1};save()}
  advance(pl,!!REPLAY)},
 replay:function(){var pl=curPlan();if(!pl||!pl.steps.length)return;
  REPLAY={i:0,try:{},shown:0};VIEW={kind:'lesson'};renderLesson()},
 revealDict:function(){var pl=curPlan();if(!pl)return;
  if(REPLAY)REPLAY.shown=1;else{pl.steps[pl.i].shown382=1;save()}renderLesson()},
 doTrace:function(){var pl=curPlan(),i=REPLAY?REPLAY.i:pl.i,s=pl.steps[i],d=Dof(s.c);
  try{var idx=(window.D||[]).indexOf(d);if(idx>=0){window.idx=idx;window.cur=d}
   openWrite(function(){VIEW={kind:'lesson'};renderLesson()});
  }catch(e){renderLesson()}},
 answer:answer,checkAnswer:checkAnswer,
 sayChar:function(c){sayX(c)}, /* 家長錄音＞真人錄音＞系統；國語不誤播廣東話真人聲 */
 sayWord:function(c){var d=Dof(c),w=wordOf(d)||c; /* 傳目標字情境，重複詞（學校／老師／你好／朋友／喝水／開心等）播該字版本，不猜；無錄音層或國語照舊系統朗讀 */
  if(window.VOICE376&&VOICE376.sayContext)VOICE376.sayContext(w,c);else sayX(w)},
 sayChoose:function(c){var d=Dof(c);
  sayX(window.ZZ375?ZZ375.choose(c,d&&d.w):c)}, /* 完整提示句不拼接真人聲 */
 sayWrite:function(c){var d=Dof(c);sayX(window.ZZ375?ZZ375.write(c,d&&d.w):c)},
 saySentence:function(c){var d=Dof(c);
  if(eb()===2){try{spk((window.ENS||{})[c]||'','en');return}catch(e){}}
  sayX(vm()==='cmn'?(d.sw||d.s):d.s)},
 cycleLang:function(){stopV();try{togEB()}catch(e){}redraw()},
 toggleVoice:function(){stopV();try{togVM()}catch(e){}redraw()},
 setEB:function(n){stopV();var g=0;while(eb()!==n&&g++<4){try{togEB()}catch(e){break}}redraw()},
 setVM:function(v){stopV();if(vm()!==v){try{togVM()}catch(e){}}redraw()},
 setAge:function(a){var p=prof();draft();p.ob382.age=a||null;
  var n=el('l382name');if(n&&n.value.trim())p.name=n.value.trim().slice(0,12);
  save();renderOnboard()},
 obStep:function(s){var dr=draft();dr.step=s;save();renderOnboard()},
 obWho:function(){var p=prof(),n=el('l382name');
  if(n&&n.value.trim())p.name=n.value.trim().slice(0,12);
  draft().step='checkintro';save();renderOnboard()},
 skipCheck:function(){var age=(prof().ob382||{}).age;
  finishCheck(age==='9-12'?'K2':(age==='6-8'?'K':'N'),'skip',null)},
 parentStart:function(lv){var p=prof();ensureOb();
  if(!p.ob382)p.ob382={v:1,done:1,age:null};
  p.ob382.start={lv:lv,src:'parent',d:today()};p.ob382.done=1;
  p.level=LV.indexOf(lv)<=3?lv:'K3';save();rebuildIfUnstarted();decorateParent()},
 parentAge:function(a){var p=prof();ensureOb();
  if(!p.ob382)p.ob382={v:1,done:1};
  p.ob382.age=a||null;save();rebuildIfUnstarted();decorateParent()},
 parentCustom:function(id){var p=prof(),x=dl(p);x.custom.id=id||null;save();
  rebuildIfUnstarted();decorateParent()},
 goAct:function(a){stopV();VIEW=null;try{ZZ371.go(a)}catch(e){try{show('home')}catch(z){}}},
 _test:{meaningful:meaningful,needsOnboarding:needsOnboarding,ensurePlan:ensurePlan,
  buildPlan:buildPlan,dl:dl,ob:ob,startLv:startLv,ageOf:ageOf,paceOf:paceOf,
  PIC:PIC,PLACE:PLACE,availableChar:availableChar,availableLevels:availableLevels,
  availableFeature:availableFeature,previewText:previewText,decorateHome:decorateHome,
  decorateParent:decorateParent,rpgGate:rpgGate,today:today,planStarted:planStarted,
  makeOpts:makeOpts,qtypeFor:qtypeFor,finalize:finalize}
};
install();
setInterval(function(){decorateHome();decorateParent()},700);
setTimeout(function(){
 install();
 try{if(needsOnboarding())startOnboard(false);else decorateHome()}catch(e){}
},350);
})();
