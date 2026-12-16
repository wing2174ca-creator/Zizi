/* 《字字有故事》v3.76／v3.83 內置廣東話真人錄音（N、K1、K2、K3；K3 83 段在版本化 voice383-k3.json，39 單字 44 情境詞，重複詞各情境獨立，「喊」只作「哭」情境詞、單獨 say('喊') 不攔截）。
   174 段：85 個單字、89 個情境詞語（含「人人／大家」「目光／眼睛」
   「四方／四邊」「七色／七種顏色」，以及「眼睛」「多少」「米飯」「大象」
   的不同情境版本；「弟」與「弟弟」保留各自自然讀音）。
   音檔只來自隔離成品 clips，按級別分成版本化 base64 JSON 包
   voice376-n.json／voice376-k1.json／voice376-k2.json，首次需要該級別才
   載入；載入失敗重試一次，再失敗即改用原有系統朗讀，不無聲、不卡住。
   本檔必須在 lang375.js 之後載入（中央朗讀鏈最外層），不改主檔。

   優先次序：家長本機單字錄音 > 內置廣東話真人錄音 > 系統朗讀。
   國語模式（VM='cmn'）完全不攔截，交回原有朗讀鏈：家長錄音行為照舊，
   本批廣東話絕不播放。明確國語入口 V26.sayMand 亦不攔截，只先停本層。

   只攔截「答案／學習目標本身」的三種形狀，其餘一律交回原鏈：
   (1) 單字 say('火')：字卡、中央測驗首次及再聽（今日一字、今日課堂、
       到期複習、弱字、自訂字表共用）、錯字複習、氣球捉字、描線、
       小百科／科學學字、組詞／相反詞提示字、方向及答後回饋等；
   (2) 字卡／雪地生字預覽 say('火，火車')、say('人，人人／大家')：
       依序播單字（家長有錄音則播家長版）及全部斜線詞語；
   (3) 已錄詞語或斜線詞語本身 say('火車')／say('人人／大家')：字卡詞語
       按鈕、圖畫格及答案本身是詞語的回饋。情境以目前字卡 cur.c 為準；
       無情境而同詞有多個情境版本（眼睛／多少／米飯／大象）不猜，交回
       系統朗讀，避免 K2「大象」誤用 N 版本。
   絕不攔截完整提示句：聽聲音選字「選出「火車」的「火」字。」、聽寫
   「寫出「夏天」的「夏」字。」、部首、句子、故事、問題及回饋句全部
   續用系統朗讀，不拼接真人聲與系統聲。中央測驗答錯提示與圖字配對
   按圖（dict374 會把詞語改成完整提示句）亦明確放行，確保不退回只播詞語。
   純英文版面選擇廣東話時，中文目標照播真人錄音；常識／小肌肉頁的英文
   操作指示（lang375 會轉英文聲）放行，不把中文錄音當英文解釋。

   同一時間只出一把聲：開始錄音先停系統朗讀、故事高亮、家長播放器；
   新朗讀、返回／離頁（show 世代守衛）、切換發音或版面語言、頁面隱藏
   即停舊錄音並令未完成的載入／序列失效。播放器在文件內，fix372 中央
   停聲亦可一併停。不改進度、星星、家長密碼、家長錄音資料庫或備份格式；
   內置錄音只在記憶體及服務程式快取，不寫入家長索引或備份。 */
(function(){
'use strict';
if(typeof window==='undefined'||window.VOICE376)return;
var IDX={"日":{"l":"n","c":"n01a","w":{"日出":"n01b"}},"月":{"l":"n","c":"n02a","w":{"月光":"n02b"}},"山":{"l":"n","c":"n03a","w":{"山頂":"n03b"}},"水":{"l":"n","c":"n04a","w":{"水杯":"n04b"}},"火":{"l":"n","c":"n05a","w":{"火車":"n05b"}},"木":{"l":"n","c":"n06a","w":{"木頭":"n06b"}},"人":{"l":"n","c":"n07a","w":{"人人":"n07b","大家":"n07c"}},"口":{"l":"n","c":"n08a","w":{"開口":"n08b"}},"目":{"l":"n","c":"n09a","w":{"目光":"n09b","眼睛":"n09c"}},"手":{"l":"n","c":"n10a","w":{"洗手":"n10b"}},"大":{"l":"n","c":"n11a","w":{"大象":"n11b"}},"田":{"l":"n","c":"n12a","w":{"田野":"n12b"}},"一":{"l":"k1","c":"k101a","w":{"一個":"k101b"}},"二":{"l":"k1","c":"k102a","w":{"二樓":"k102b"}},"三":{"l":"k1","c":"k103a","w":{"三隻":"k103b"}},"四":{"l":"k1","c":"k104a","w":{"四方":"k104b","四邊":"k104c"}},"五":{"l":"k1","c":"k105a","w":{"五指":"k105b"}},"六":{"l":"k1","c":"k106a","w":{"六粒":"k106b"}},"七":{"l":"k1","c":"k107a","w":{"七色":"k107b","七種顏色":"k107c"}},"八":{"l":"k1","c":"k108a","w":{"八月":"k108b"}},"九":{"l":"k1","c":"k109a","w":{"九個":"k109b"}},"十":{"l":"k1","c":"k110a","w":{"十隻手指":"k110b"}},"紅":{"l":"k1","c":"k111a","w":{"紅色":"k111b"}},"黃":{"l":"k1","c":"k112a","w":{"黃色":"k112b"}},"藍":{"l":"k1","c":"k113a","w":{"藍色":"k113b"}},"綠":{"l":"k1","c":"k114a","w":{"綠色":"k114b"}},"白":{"l":"k1","c":"k115a","w":{"白色":"k115b"}},"黑":{"l":"k1","c":"k116a","w":{"黑色":"k116b"}},"頭":{"l":"k1","c":"k117a","w":{"頭髮":"k117b"}},"耳":{"l":"k1","c":"k118a","w":{"耳朵":"k118b"}},"牙":{"l":"k1","c":"k119a","w":{"牙刷":"k119b"}},"足":{"l":"k1","c":"k120a","w":{"足球":"k120b"}},"心":{"l":"k1","c":"k121a","w":{"開心":"k121b"}},"爸":{"l":"k1","c":"k122a","w":{"爸爸":"k122b"}},"媽":{"l":"k1","c":"k123a","w":{"媽媽":"k123b"}},"哥":{"l":"k1","c":"k124a","w":{"哥哥":"k124b"}},"姐":{"l":"k1","c":"k125a","w":{"姐姐":"k125b"}},"弟":{"l":"k1","c":"k126a","w":{"弟弟":"k126b"}},"妹":{"l":"k1","c":"k127a","w":{"妹妹":"k127b"}},"多":{"l":"k1","c":"k128a","w":{"多少":"k128b"}},"少":{"l":"k1","c":"k129a","w":{"多少":"k129b"}},"紫":{"l":"k1","c":"k130a","w":{"紫色":"k130b"}},"橙":{"l":"k1","c":"k131a","w":{"橙色":"k131b"}},"家":{"l":"k1","c":"k132a","w":{"家人":"k132b"}},"她":{"l":"k1","c":"k133a","w":{"她們":"k133b"}},"眼":{"l":"k1","c":"k134a","w":{"眼睛":"k134b"}},"腳":{"l":"k1","c":"k135a","w":{"腳步":"k135b"}},"車":{"l":"k1","c":"k136a","w":{"汽車":"k136b"}},"球":{"l":"k1","c":"k137a","w":{"皮球":"k137b"}},"上":{"l":"k2","c":"k201a","w":{"上面":"k201b"}},"下":{"l":"k2","c":"k202a","w":{"下面":"k202b"}},"左":{"l":"k2","c":"k203a","w":{"左手":"k203b"}},"右":{"l":"k2","c":"k204a","w":{"右手":"k204b"}},"中":{"l":"k2","c":"k205a","w":{"中間":"k205b"}},"小":{"l":"k2","c":"k206a","w":{"小心":"k206b"}},"天":{"l":"k2","c":"k207a","w":{"天空":"k207b"}},"地":{"l":"k2","c":"k208a","w":{"地方":"k208b"}},"雨":{"l":"k2","c":"k209a","w":{"下雨":"k209b"}},"風":{"l":"k2","c":"k210a","w":{"大風":"k210b"}},"花":{"l":"k2","c":"k211a","w":{"花朵":"k211b"}},"草":{"l":"k2","c":"k212a","w":{"草地":"k212b"}},"魚":{"l":"k2","c":"k213a","w":{"金魚":"k213b"}},"鳥":{"l":"k2","c":"k214a","w":{"小鳥":"k214b"}},"牛":{"l":"k2","c":"k215a","w":{"牛奶":"k215b"}},"羊":{"l":"k2","c":"k216a","w":{"小羊":"k216b"}},"馬":{"l":"k2","c":"k217a","w":{"馬車":"k217b"}},"狗":{"l":"k2","c":"k218a","w":{"小狗":"k218b"}},"貓":{"l":"k2","c":"k219a","w":{"小貓":"k219b"}},"米":{"l":"k2","c":"k220a","w":{"米飯":"k220b"}},"果":{"l":"k2","c":"k221a","w":{"水果":"k221b"}},"星":{"l":"k2","c":"k222a","w":{"星星":"k222b"}},"雲":{"l":"k2","c":"k223a","w":{"白雲":"k223b"}},"土":{"l":"k2","c":"k224a","w":{"泥土":"k224b"}},"石":{"l":"k2","c":"k225a","w":{"石頭":"k225b"}},"樹":{"l":"k2","c":"k226a","w":{"大樹":"k226b"}},"雞":{"l":"k2","c":"k227a","w":{"小雞":"k227b"}},"鴨":{"l":"k2","c":"k228a","w":{"鴨子":"k228b"}},"豬":{"l":"k2","c":"k229a","w":{"小豬":"k229b"}},"兔":{"l":"k2","c":"k230a","w":{"兔子":"k230b"}},"象":{"l":"k2","c":"k231a","w":{"大象":"k231b"}},"紙":{"l":"k2","c":"k232a","w":{"白紙":"k232b"}},"飯":{"l":"k2","c":"k233a","w":{"米飯":"k233b"}},"蛋":{"l":"k2","c":"k234a","w":{"雞蛋":"k234b"}},"跳":{"l":"k2","c":"k235a","w":{"跳舞":"k235b"}},"聽":{"l":"k2","c":"k236a","w":{"聽話":"k236b"}},"學":{"l":"k3","c":"k301a","w":{"學校":"k301b"}},"校":{"l":"k3","c":"k302a","w":{"學校":"k302b"}},"老":{"l":"k3","c":"k303a","w":{"老師":"k303b"}},"師":{"l":"k3","c":"k304a","w":{"老師":"k304b"}},"書":{"l":"k3","c":"k305a","w":{"書本":"k305b"}},"筆":{"l":"k3","c":"k306a","w":{"鉛筆":"k306b"}},"你":{"l":"k3","c":"k307a","w":{"你好":"k307b"}},"我":{"l":"k3","c":"k308a","w":{"我們":"k308b"}},"他":{"l":"k3","c":"k309a","w":{"他們":"k309b"}},"好":{"l":"k3","c":"k310a","w":{"你好":"k310b"}},"愛":{"l":"k3","c":"k311a","w":{"愛心":"k311b"}},"朋":{"l":"k3","c":"k312a","w":{"朋友":"k312b"}},"友":{"l":"k3","c":"k313a","w":{"朋友":"k313b"}},"食":{"l":"k3","c":"k314a","w":{"食飯":"k314b","吃飯":"k314c"}},"飲":{"l":"k3","c":"k315a","w":{"飲水":"k315b","喝水":"k315c"}},"玩":{"l":"k3","c":"k316a","w":{"玩具":"k316b"}},"看":{"l":"k3","c":"k317a","w":{"看見":"k317b"}},"跑":{"l":"k3","c":"k318a","w":{"跑步":"k318b"}},"笑":{"l":"k3","c":"k319a","w":{"笑容":"k319b"}},"走":{"l":"k3","c":"k320a","w":{"走路":"k320b"}},"開":{"l":"k3","c":"k321a","w":{"開心":"k321b"}},"門":{"l":"k3","c":"k322a","w":{"大門":"k322b"}},"窗":{"l":"k3","c":"k323a","w":{"窗戶":"k323b"}},"包":{"l":"k3","c":"k324a","w":{"書包":"k324b"}},"麵":{"l":"k3","c":"k325a","w":{"食麵":"k325b","吃麵":"k325c"}},"肉":{"l":"k3","c":"k326a","w":{"豬肉":"k326b"}},"菜":{"l":"k3","c":"k327a","w":{"青菜":"k327b"}},"瓜":{"l":"k3","c":"k328a","w":{"西瓜":"k328b"}},"吃":{"l":"k3","c":"k329a","w":{"小吃":"k329b"}},"喝":{"l":"k3","c":"k330a","w":{"喝水":"k330b"}},"唱":{"l":"k3","c":"k331a","w":{"唱歌":"k331b"}},"畫":{"l":"k3","c":"k332a","w":{"畫畫":"k332b"}},"寫":{"l":"k3","c":"k333a","w":{"寫字":"k333b"}},"哭":{"l":"k3","c":"k334a","w":{"哭泣":"k334b","喊":"k334c"}},"坐":{"l":"k3","c":"k335a","w":{"坐下":"k335b"}},"立":{"l":"k3","c":"k336a","w":{"站立":"k336b","企直":"k336c"}},"鼻":{"l":"k3","c":"k337a","w":{"鼻子":"k337b"}},"身":{"l":"k3","c":"k338a","w":{"身體":"k338b"}},"面":{"l":"k3","c":"k339a","w":{"面孔":"k339b"}}};
var FILES={n:'voice376-n.json',k1:'voice376-k1.json',k2:'voice376-k2.json',k3:'voice383-k3.json'};
/* 詞語 -> [{c:目標字,id:音檔}]，由內嵌索引生成，不另維護名單 */
var BYW={};
Object.keys(IDX).forEach(function(c){Object.keys(IDX[c].w).forEach(function(w){
 (BYW[w]=BYW[w]||[]).push({c:c,id:IDX[c].w[w]})})});
function vm(){try{return (typeof VM!=='undefined'&&VM==='cmn')?'cmn':'yue'}catch(e){return 'yue'}}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function el(i){return document.getElementById(i)}
function visible(i){var e=el(i);return !!(e&&!e.classList.contains('hide'))}
var epoch=0,gen=0,current=null,events=[],bundles={},pending={},blobUrl=null;
var aud=document.createElement('audio');
aud.id='voice376audio';aud.preload='auto';aud.style.display='none';
aud.setAttribute('aria-hidden','true');
try{(document.body||document.documentElement).appendChild(aud)}catch(e){}
function log(type,x){events.push(Object.assign({type:type,at:Date.now()},x||{}));
 if(events.length>80)events.splice(0,events.length-80)}
function stop(){
 gen++;current=null;
 try{aud.pause()}catch(e){}
 try{aud.removeAttribute('src');aud.load()}catch(e){}
 if(blobUrl){try{URL.revokeObjectURL(blobUrl)}catch(e){}blobUrl=null}
}
function stopOthers(){
 try{if(window.ZZ371_STORY&&ZZ371_STORY.state&&ZZ371_STORY.state().active)ZZ371_STORY.stop()}catch(e){}
 try{if(window.SPK272){SPK272.last=null;SPK272.lastEn=null}}catch(e){}
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
 try{if(window.ZZ371_REC&&typeof ZZ371_REC.stop==='function')ZZ371_REC.stop()}catch(e){}
 try{var a=window.V271&&V271._aud&&V271._aud();if(a){a.pause();try{a.currentTime=0}catch(e){}a.removeAttribute('src')}}catch(e){}
}
function parentHas(c){
 try{var o=JSON.parse(localStorage.getItem('hzrec')||'{}');return !!(o&&o[c])}catch(e){return false}
}
function loadBundle(lv){
 if(bundles[lv])return Promise.resolve(bundles[lv]);
 if(pending[lv])return pending[lv];
 function once(){
  return fetch(FILES[lv]).then(function(r){
   if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){if(!j||typeof j!=='object')throw new Error('bad bundle');return j});
 }
 pending[lv]=once().catch(function(){
   return new Promise(function(res){setTimeout(res,250)}).then(once); /* 只重試一次 */
 }).then(function(j){bundles[lv]=j;delete pending[lv];log('bundle',{lv:lv,n:Object.keys(j).length});return j},
  function(e){delete pending[lv];log('bundle-fail',{lv:lv,err:String(e&&e.message||e)});throw e});
 return pending[lv];
}
/* ---- 形狀判定：回傳播放計劃或 null（null＝交回原有朗讀鏈） ---- */
function charItem(c){var e=IDX[c];if(!e)return null;
 return {kind:parentHas(c)?'parent':'clip',c:c,lv:e.l,id:e.c,text:c}}
function wordItems(text,ctx){
 var parts=String(text).split(/[／\/]/),out=[];
 for(var i=0;i<parts.length;i++){
  var w=parts[i].trim(),hits=BYW[w];if(!w||!hits)return null;
  var hit=null;
  if(ctx)hit=hits.filter(function(h){return h.c===ctx})[0]||null;
  else if(hits.length===1)hit=hits[0];
  if(!hit)return null; /* 無情境的多情境詞不猜 */
  out.push({kind:'clip',c:hit.c,lv:IDX[hit.c].l,id:hit.id,text:w});
 }
 return out.length?out:null;
}
var _mb376=null,_origSay=null;
document.addEventListener('click',function(e){
 var b=e.target&&e.target.closest?e.target.closest('.mb[data-s="e"]'):null;
 if(b)_mb376={c:b.dataset.c,at:Date.now()};
},true);
function plan(t,ctxOverride){
 if(typeof t!=='string'||vm()==='cmn')return null;
 var s=t.trim();if(!s||/[A-Za-z0-9。！？；：「」『』（）!?;:]/.test(s))return null;
 /* dict374 情境收口必須先行：測驗答錯提示、圖字配對按圖的詞語
    會被改成「選出「詞語」的「字」字。」完整系統提示，本層放行 */
 var han=s.replace(/[^㐀-鿿]/g,'');
 if(han.length>1&&s.indexOf('，')<0){
  try{
   if(visible('quiz')&&window.q&&q.a&&s.indexOf(q.a.c)>=0)return null;
   if(_mb376&&Date.now()-_mb376.at<1500&&s.indexOf(_mb376.c)>=0&&document.querySelector('.mb'))return null;
  }catch(e){}
  /* 純英文常識／小肌肉操作指示交 lang375 轉英文聲 */
  if(eb()===2&&(visible('hy')||visible('fm')))return null;
 }
 var m=s.match(/^([㐀-鿿])，(.+)$/);
 if(m){ /* 字卡／生字預覽：單字，詞語（可含斜線替代詞） */
  var ci=charItem(m[1]);if(!ci)return null;
  var ws=wordItems(m[2],m[1]);if(!ws)return null;
  return [ci].concat(ws);
 }
 if(ctxOverride&&IDX[ctxOverride]&&s.indexOf('，')<0){
  /* 明確情境（例如今日課堂聽詞語傳目標字）：只認該字已錄詞語，
     包括單字形狀詞語「喊」（哭情境）；不猜、不播其他情境 */
  var wx=wordItems(s,ctxOverride);if(wx)return wx;
 }
 if(/^[㐀-鿿]$/.test(s)){var one=charItem(s);return one?[one]:null}
 if(s.indexOf('，')>=0)return null; /* 其他逗號句一律系統朗讀 */
 var ctx=null;
 try{if(visible('detail')&&window.cur&&cur.c)ctx=cur.c}catch(e){}
 return wordItems(s,ctx);
}
/* ---- 播放序列 ---- */
function play(items,fallback){
 stop();stopOthers();
 var g=++gen,at=Date.now();
 current={gen:g,epoch:epoch,at:at,items:items.map(function(x){return x.text}),i:0,started:false};
 log('plan',{items:items.map(function(x){return x.kind+':'+x.text+':'+x.id})});
 var levels={};items.forEach(function(x){levels[x.lv]=1});
 Promise.all(Object.keys(levels).map(loadBundle)).then(function(){
  if(g!==gen)return;
  step(0);
 },function(){ if(g===gen){current=null;log('fallback',{why:'bundle'});fallback(items)} });
 function fail(i,why){
  if(g!==gen)return;current=null;
  try{aud.pause()}catch(e){}
  log('fallback',{why:why,from:i});
  fallback(items.slice(i)); /* 只補未播部分，不重複已播錄音 */
 }
 function step(i){
  if(g!==gen)return;
  if(i>=items.length){current=null;log('done',{});return}
  if(current)current.i=i;
  var it=items[i];
  function srcReady(src,url){
   if(g!==gen){if(url)try{URL.revokeObjectURL(url)}catch(e){}return}
   if(blobUrl){try{URL.revokeObjectURL(blobUrl)}catch(e){}blobUrl=null}
   blobUrl=url||null;
   aud.onended=function(){ if(g!==gen)return;
    log('ended',{text:it.text,id:it.id,kind:it.kind});
    setTimeout(function(){step(i+1)},120) };
   aud.onerror=function(){fail(i,'decode')};
   aud.src=src;
   var p;
   try{p=aud.play()}catch(e){fail(i,'play-throw');return}
   if(current)current.started=true;
   log('play',{text:it.text,id:it.id,kind:it.kind});
   if(p&&p.catch)p.catch(function(e){
    /* 被 stop() 中止的播放不算失敗；其餘（自動播放限制等）改系統朗讀 */
    if(g!==gen)return;
    if(e&&e.name==='AbortError'&&!current)return;
    fail(i,'play-'+(e&&e.name||'error'))});
  }
  if(it.kind==='parent'&&window.V271&&V271._dbGet){
   V271._dbGet(it.c).then(function(v){
    if(g!==gen)return;
    if(v&&v.blob){var u=URL.createObjectURL(v.blob);srcReady(u,u)}
    else{it=Object.assign({},it,{kind:'clip'});items[i]=it;clipSrc()}
   },function(){ if(g!==gen)return;
    it=Object.assign({},it,{kind:'clip'});items[i]=it;clipSrc() });
   return;
  }
  clipSrc();
  function clipSrc(){
   var b=bundles[it.lv],b64=b&&b[it.id];
   if(!b64){fail(i,'missing-clip');return}
   srcReady('data:audio/mp4;base64,'+b64,null);
  }
 }
}
/* 測驗答錯提示／圖字配對按圖：連斜線詞（人人／大家）亦改成完整提示句
   交系統朗讀（dict374 只認純漢字詞，斜線詞在此補齊），絕不只播詞語 */
function promptRewrite(t){
 if(typeof t!=='string'||!window.ZZ375)return null;
 var s=t.trim();
 if(!/^[㐀-鿿／\/]+$/.test(s)||s.replace(/[^㐀-鿿]/g,'').length<2)return null;
 try{
  if(visible('quiz')&&window.q&&q.a&&s.indexOf(q.a.c)>=0)return ZZ375.choose(q.a.c,s);
  if(_mb376&&Date.now()-_mb376.at<1500&&s.indexOf(_mb376.c)>=0&&document.querySelector('.mb'))
   return ZZ375.choose(_mb376.c,s);
 }catch(e){}
 return null;
}
function wrapSay(old){
 return function(t){
  var pr=null;try{pr=promptRewrite(t)}catch(e){}
  if(pr){stop();return old.call(this,pr)}
  var items=null;
  try{items=plan(t)}catch(e){items=null}
  if(!items){stop();return old.apply(this,arguments)}
  var self=this;
  play(items,function(rest){
   try{old.call(self,rest.map(function(x){return x.text}).join('，'))}catch(e){}});
 };
}
try{
 var _say=window.say;_origSay=_say;
 if(typeof _say==='function'&&!_say._voice376){
  var wSay=wrapSay(_say);wSay._voice376=true;window.say=wSay;
 }
}catch(e){}
try{ /* spk 中文短字詞（數字等）同一規則；英文永遠放行 */
 var _spk=window.spk;
 if(typeof _spk==='function'&&!_spk._voice376){
  var wSpk=function(t,l){
   if(l==='en'){stop();return _spk.apply(this,arguments)}
   var items=null;try{items=plan(t)}catch(e){}
   if(!items){stop();return _spk.apply(this,arguments)}
   var self=this;
   play(items,function(rest){
    try{_spk.call(self,rest.map(function(x){return x.text}).join('，'),l)}catch(e){}});
  };
  wSpk._voice376=true;window.spk=wSpk;
 }
}catch(e){}
try{ /* 明確國語入口：停本層後照舊，絕不播本批廣東話 */
 if(window.V26&&typeof V26.sayMand==='function'&&!V26.sayMand._voice376){
  var _sm=V26.sayMand;
  var wSm=function(){stop();return _sm.apply(this,arguments)};
  wSm._voice376=true;V26.sayMand=wSm;
 }
}catch(e){}
/* ---- 離頁／返回／切語言停聲 ---- */
document.addEventListener('click',function(){epoch++},true);
try{
 var _show=window.show;
 if(typeof _show==='function'&&!_show._voice376){
  var wShow=function(){
   /* 與 fix372 同一世代規則：之後撳過掣先轉頁即停；同一次互動內
      先出聲再重畫（400 毫秒內）不誤殺；計時器自動轉頁亦停 */
   try{if(current&&(current.epoch<epoch||Date.now()-current.at>400))stop()}catch(e){}
   return _show.apply(this,arguments);
  };
  wShow._voice376=true;window.show=wShow;
 }
}catch(e){}
['togVM','togEB'].forEach(function(n){
 try{var old=window[n];
  if(typeof old==='function'&&!old._voice376){
   var w=function(){stop();return old.apply(this,arguments)};
   w._voice376=true;window[n]=w;
  }}catch(e){}
});
window.addEventListener('popstate',function(){
 epoch++;var t=Date.now();
 setTimeout(function(){if(current&&current.at<t)stop()},0);
});
window.addEventListener('pagehide',function(){stop()});
document.addEventListener('visibilitychange',function(){if(document.hidden)stop()});
function sayContext(t,c){
 /* 明確情境入口：t 為詞語、c 為目標字。國語／完整句／未錄／情境不符
    一律交回原朗讀鏈；測驗提示改寫守衛仍先行，絕不拼接。 */
 var old=_origSay||window.say;
 var pr=null;try{pr=promptRewrite(t)}catch(e){}
 if(pr){stop();return old.call(window,pr)}
 var items=null;try{items=plan(t,c)}catch(e){items=null}
 if(!items){stop();return old.call(window,t)}
 play(items,function(rest){try{old.call(window,rest.map(function(x){return x.text}).join('，'))}catch(e){}});
}
window.VOICE376={stop:stop,sayContext:sayContext,preload:function(lv){return loadBundle(lv)},
 _test:{index:IDX,byWord:BYW,plan:plan,events:events,
  state:function(){return {current:current,gen:gen,epoch:epoch,
   paused:aud.paused,src:aud.getAttribute('src')?String(aud.getAttribute('src')).slice(0,30):null,
   bundles:Object.keys(bundles)}},
  audio:aud}};
})();
