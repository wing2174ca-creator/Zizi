/* 《字字有故事》v3.08 列印迷宮＋剪貼配對 — 外部模組（全部原創）
   家長區「列印」分頁加兩種一頁工作紙：
   ① 字字迷宮：遞迴回溯（recursive backtracker）生成真迷宮，完美迷宮保證有而且只有一條通路；
      簡單 7×8／中等 10×11／挑戰 13×15。沿正確通路放虛線圈字、終點格放最後一隻字，
      用小朋友學過嘅字（P[c].seen），唔夠用基礎字（N→K1→K2→K3）補。可再出一張新嘅。
   ② 剪貼配對：上面 6 個字格（大字＋詞語＋空格），下面 6 張虛線剪卡（真圖、打亂次序、
      保證冇一張啱啱喺自己答案嗰個位）。圖係字卡 CE 圖（經全域 CEPIC，等 bundle 載齊先砌紙；
      載唔到先用符號代替兼喺畫面講明）。CE 圖按 emoji 索引、好多字共用同一張圖
      （2,236 字只用 674 張圖），所以揀字按 CE 圖編號去重——同一張圖唔會喺同一紙出現兩次。
   工作紙成張係一幅 SVG（180×244，單位當 mm）：A4（12mm 邊可用 186×273）同
   Letter（191.9×255.4）都一頁入晒；列印嗰陣先暫時加 @page{size:auto}（印完即刻拆走，
   唔影響其他工作紙），唔逼紙度。黑白為主：牆、虛線圈、剪線、起點終點箭咀全部靠線條同文字，
   唔靠顏色分辨（圖畫本身彩色，灰階印都認到）。
   列印行返既有 #v2print（@media print 只出佢）；預覽留喺家長區 section 入面，唔用
   body.v2showprint。包 show()：一轉頁就清走自己放喺 #v2print 嘅紙（v2.77 漏版教訓，唔重犯）。
   掛鉤：包 window.drawP 最外層（本檔喺 index 最尾載入），section 標題含「打印工作紙」／
   "Printable worksheets"，俾 v2.22c 分頁分類（RX）撥入「列印」分頁。包 togEB／togVM 重畫 section。
   EB 0/1/2 齊；國語（VM='cmn'）書面語。全域一律 runtime typeof 查，缺咗就靜靜唔做。 */
(function(){
'use strict';
var S={diff:'easy',sheet:null,seq:0,msg:''};
var DIFF={
 easy:{cols:7,rows:8,along:4},
 mid:{cols:10,rows:11,along:6},
 hard:{cols:13,rows:15,along:8}
};
var CUTN=6;
function el(id){return document.getElementById(id)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function shuf(a,rng){a=a.slice();var r=rng||Math.random;
 for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}

/* ---------- 文字（粵／國語書面語／英） ---------- */
var TX={
 secH:{y:'🖨️ 打印工作紙：迷宮同剪貼配對',w:'🖨️ 打印工作紙：迷宮和剪貼配對',e:'🖨️ Printable worksheets: maze & cut-and-paste'},
 desc:{y:'迷宮會用小朋友學過嘅字（唔夠就用基礎字補）；剪貼配對就剪出圖畫，貼返去啱嘅字度。撳掣即刻出一張新嘅，印一頁就玩得。',
  w:'迷宮會用小朋友學過的字（不夠就用基礎字補）；剪貼配對是剪下圖畫，貼到正確的字那裏。按一下就會產生一張新的，印一頁就可以玩。',
  e:'The maze uses characters your child has already seen (basic characters fill any gaps). For cut-and-paste, cut out each picture and glue it under the matching character. One page each.'},
 diffLab:{y:'迷宮難度：',w:'迷宮難度：',e:'Maze level:'},
 easy:{y:'簡單',w:'簡單',e:'Easy'},mid:{y:'中等',w:'中等',e:'Medium'},hard:{y:'挑戰',w:'挑戰',e:'Challenge'},
 makeMaze:{y:'🧩 出一張迷宮',w:'🧩 產生一張迷宮',e:'🧩 Make a maze'},
 makeCut:{y:'✂️ 出一張剪貼配對',w:'✂️ 產生一張剪貼配對',e:'✂️ Make cut-and-paste'},
 again:{y:'🔄 再出一張新嘅',w:'🔄 再產生一張新的',e:'🔄 Make a new one'},
 printBtn:{y:'🖨️ 列印呢一頁',w:'🖨️ 列印這一頁',e:'🖨️ Print this page'},
 loading:{y:'攞緊圖畫…',w:'正在載入圖畫…',e:'Getting the pictures…'},
 fallback:{y:'有新圖載入唔到，已重試；有後備圖嘅會用後備圖，冇嘅會清楚標明。連返上網再出一張，就會有新圖。',
  w:'有新圖未能載入，已重試；有後備圖的會用後備圖，沒有的會清楚標明。連上網路後再產生一張，就會有新圖。',
  e:'Some new pictures could not load after retrying. A backup picture is used where available, and any missing picture is clearly labelled. Make a new sheet once you are back online.'},
 note:{y:'下面就係印出嚟嘅樣，A4 同 Letter 都係一頁。',w:'下面就是印出來的樣子，A4 和 Letter 都是一頁。',e:'This is exactly what will print — one page on A4 or Letter.'},
 mazeTitle:{y:'字字迷宮',w:'字字迷宮',e:'Character Maze'},
 mazeIns:{y:'由起點出發，畫一條線行到終點。經過虛線圈入面嘅字，大聲讀出嚟！',
  w:'從起點出發，畫一條線走到終點。經過虛線圈裏的字，大聲讀出來！',
  e:'Draw a line from Start to Finish. Read each circled character out loud!'},
 start:{y:'起點',w:'起點',e:'Start'},finish:{y:'終點',w:'終點',e:'Finish'},
 cutTitle:{y:'剪貼配對',w:'剪貼配對',e:'Cut and Paste'},
 cutIns:{y:'沿住虛線剪出下面嘅圖畫，貼去啱嘅字下面嘅空格。',
  w:'沿著虛線剪下下面的圖畫，貼到正確的字下面的空格裏。',
  e:'Cut along the dashed lines and glue each picture under its character.'},
 cutHere:{y:'沿虛線剪',w:'沿虛線剪',e:'Cut here'},
 name:{y:'姓名',w:'姓名',e:'Name'},date:{y:'日期',w:'日期',e:'Date'},
 brand:{y:'字字有故事',w:'字字有故事',e:'Zi Zi Story'}
};
function zh(k){return cmn()?TX[k].w:TX[k].y}
function T(k){var e=eb();if(e===2)return TX[k].e;
 if(e===1)return zh(k)+' <span style="font-size:13px;font-weight:400;color:var(--acc2)">· '+TX[k].e+'</span>';
 return zh(k)}

/* ---------- 字池 ---------- */
function allD(){try{return (typeof D!=='undefined'&&Array.isArray(D))?D:[]}catch(e){return []}}
function learned(d){try{return typeof P!=='undefined'&&P&&P[d.c]&&P[d.c].seen>0}catch(e){return false}}
/* 學過嘅字行先（打亂，每張唔同），之後基礎字按級別（級內打亂），最後其餘。 */
function pool(rng){
 var ds=allD(),seen={},out=[];
 function add(list){list.forEach(function(d){if(d&&d.c&&!seen[d.c]){seen[d.c]=1;out.push(d)}})}
 add(shuf(ds.filter(learned),rng));
 ['N','K','K2','K3'].forEach(function(L){add(shuf(ds.filter(function(d){return d.L===L}),rng))});
 add(shuf(ds,rng));
 return out;
}
/* CE 圖身份：跟 anyPic 嘅變體處理（去／加 FE0F、☃→⛄），返 {em,id} 或 null。 */
function ceKey(em){
 try{
  if(typeof CEIDX==='undefined'||!em)return null;
  if(CEIDX[em])return {em:em,id:CEIDX[em]};
  var e2=String(em).replace(/\uFE0F/g,'');
  if(e2!==em&&CEIDX[e2])return {em:e2,id:CEIDX[e2]};
  if(CEIDX[em+'\uFE0F'])return {em:em+'\uFE0F',id:CEIDX[em+'\uFE0F']};
  if(e2==='\u2603'&&CEIDX['\u26C4'])return {em:'\u26C4',id:CEIDX['\u26C4']};
 }catch(e){}
 return null;
}
function pickChars(n,rng){return pool(rng).slice(0,n)}
/* ===== v3.13 睇圖即知清楚池＋字卡誤導圖重新配對（Wing 2026-12-11 真機：肩=書包、插=花、捨=碎心） =====
   根源：CE 圖按 emoji 索引共用（2,236 字／674 張圖），舊揀字只按圖編號去重，冇查「圖係咪嗰隻字嘅本名」，
   抽象／動詞／形容詞字嘅輔助圖（字卡有字＋詞語＋例句時可接受）一去到睇圖認字就認唔出。
   審計方法：674 個 emoji 群組逐群審（字＋詞語＋程度），候選再逐張睇真圖（contact sheet）先入池。
   清楚池＝明確白名單：字本身係圖入面實物嘅名（花圖只入「花」、書包圖只入「包」），一圖一字（程式再按
   CE 圖編號守一次），抽象／動詞／形容詞／顏色／數字／人物情緒／含糊共用圖全部唔入。加字入池前要睇真圖。
   字卡重新配對：只換明顯誤導而現有圖有更啱嗰啲（顏色字唔再用生果／動物、肩唔再用書包、觀唔再用熊貓等）；
   冇現有啱圖嘅實物字（桌、尾、缸…）唔硬換另一張含糊圖，留待拍板重畫。改 D[].e，字卡／格仔／列印一齊生效。 */
var CLEAR313='日月山水火樹口手眼耳牙腳心雲雨花魚鳥牛羊馬狗貓飯門書筆包車球星石雞鴨豬兔象紙蛋窗麵肉菜瓜鼻燈帽褲衣浪船鞋襪餅家校虹葉蜂蜜蝶蟲貝鵝雷糖箏茶鏡腿冰桶籃針鼓竹鍋裙島桃梨熊猴鼠舌報翅傘糕豆虎蛇鹿狐菇斧箭鈴鷹幣樓扇梳匙鐘駝蝸藥橋錶鎖鑰旗骨狼豹椰罐錨龍鯊梯鹽筷龜蛙鯨蘋蕉橘椅尺盒堡塔泡羽床窩蘿杯苗店洞楓牆茄芒盆肺票劍汁葵豚鵡鏈刷錢蟻廟鍵蚊螺薯橇夾袍槍珊乒筏鞭菊桌架缸籠板巢柱管毯斗爐葫粽鼎井庫盤';
var REMAP313={'肩':'🤷','紫':'💜','紅':'🔴','黃':'💛','藍':'🟦','綠':'💚','白':'🤍','黑':'⚫','粉':'💗',
 '磚':'🧱','觀':'👀','大':'🐘','小':'🤏','學':'🏫','電':'📞','金':'🪙','種':'🎨','瓶':'🫙',
 '隨':'🤷','塑':'🧴','牲':'🙏','貌':'🙏','散':'💨','雖':'🤔','汙':'💧','因':'🤔','館':'🏛️','插':'🪴'};
try{allD().forEach(function(d){if(REMAP313[d.c])d.e=REMAP313[d.c]})}catch(e){}
/* ===== v3.14 42 隻實物字專屬圖（Wing 2026-12-11 拍板全部畫；pic314.json base64 bundle） =====
   CE 圖按 emoji 共用，呢 42 字每隻加一個唔可見嘅專屬 variation selector 做唯一 key（顯示 fallback
   仍係原 emoji），CEIDX 登記 901+ 保證一圖一字去重；包 cePic：新圖到咗出新圖，未到出舊 CE 圖
   placeholder 到咗就地換，bundle 失敗／斷網照出舊圖，唔空白。身體部位畫人仔高亮（胃係溫和粉紅小窗）。
   入清楚池 17 字（桌架缸籠板巢柱管毯斗爐葫粽鼎井庫盤，一眼認出實物本名）；唔入 25 字：尾（狗為主）、
   筒（似竹）、堤軸（場景／零件）、印粿杏荊檳梭筋器屑核（小朋友難一眼叫出名）、身體 8 字（同一個人仔，
   細格分唔清）、盪（動作）、吸（似果汁）、盞（同燈撞）。新圖未載到之前 17 字唔入池，免遊戲出舊誤導圖。 */
var PIC314='桌尾架缸籠板筒巢柱堤軸管毯斗印爐葫粽粿頸額臍眉胸腹胃腰杏荊鼎檳井盪庫盤吸盞核梭筋器屑';
var POOL314='桌架缸籠板巢柱管毯斗爐葫粽鼎井庫盤';
var P314KEY={},P314B=null,P314LOAD=0; /* 0 未載／1 載緊／2 完成或失敗 */
function p314Src(c){var u=P314B&&P314B[c];
 return (typeof u==='string'&&/^[A-Za-z0-9+/=]+$/.test(u))?'data:image/webp;base64,'+u:null}
function p314Img(c,cls){var u=p314Src(c);
 return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function p314Load(){if(P314LOAD)return;P314LOAD=1;
 try{fetch('pic314.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){P314LOAD=2;if(!j||typeof j!=='object'||Array.isArray(j))return;P314B=j;
   var els=document.querySelectorAll('.pic314[data-p314]');
   for(var i=0;i<els.length;i++){var h=p314Img(els[i].getAttribute('data-p314'),els[i].getAttribute('data-cls')||'ceimg');
    els[i].removeAttribute('data-p314');if(h)els[i].innerHTML=h}})
  .catch(function(){P314LOAD=2;P314B=null})}catch(e){P314LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v314){
  allD().forEach(function(d){var i=PIC314.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0100+i);P314KEY[k]={c:d.c,old:d.e};CEIDX[k]=901+i;d.e=k;});
  var _ce314=cePic;
  var _w314=function(em,cls){var k=P314KEY[em];if(!k)return _ce314(em,cls);
   var h=p314Img(k.c,cls);if(h)return h;
   if(P314LOAD===2)return _ce314(k.old,cls); /* bundle 失敗：舊圖，唔空白 */
   p314Load();
   return '<span class="pic314" data-p314="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce314(k.old,cls)+'</span>';};
  _w314._v314=true;cePic=_w314;window.CEPIC=_w314;
  
 }
}catch(e){}
/* 同一張紙／同一局唔好出易混組合（黑白印尤其易混：圓生果、建築物、雲雨雷、花、鐘錶…） */
var CONF313=['家校樓堡店廟','蘋桃橘茄','花葵菊','葉楓','雲雨雷','口舌','腳腿','鐘錶','鴨鵝','狗狼',
 '貓虎豹','魚鯊鯨豚','樹苗','書報紙','船筏','杯茶','衣袍裙','手翅羽','日星燈','水浪冰','車橋','鑰鎖','蛋石','桌椅床','架書報','缸魚鯊','籠鳥鵝','巢窩蜂','板窗牆','管桶','爐鍋火','葫瓜','粽飯糕餅','鼎鍋盆','井洞','庫車家樓','盤杯盆盒','柱塔橋','毯衣床','斗杯'];
var LV313=['N','K','K2','K3','A','P1','P2','P3','P4','P5','P6','P7','P8','P9','P10','P11','P12','P13','P14','P15','P16','SUP'];
function lvIdx(L){var i=LV313.indexOf(L);return i<0?LV313.length-1:i}
function clearD(){
 var seen={},out=[];
 allD().forEach(function(d){
  if(CLEAR313.indexOf(d.c)<0)return;
  if(POOL314.indexOf(d.c)>=0&&!p314Src(d.c)){p314Load();return} /* v3.14：新圖未到唔入池 */
  var k=ceKey(d.e);if(!k||seen[k.id])return; /* 一圖一字，資料將來改咗都守得住 */
  seen[k.id]=1;out.push(d);
 });
 return out;
}
function confOk(d,picked){
 return !picked.some(function(p){return CONF313.some(function(g){return g.indexOf(d.c)>=0&&g.indexOf(p.c)>=0})});
}
/* 由已排好優先次序嘅候選揀 n 隻：先避易混，唔夠先放寬易混（但永遠唔出池外字、唔重複圖）。 */
function pickClear(cands,n){
 var out=[],used={};
 [1,0].forEach(function(strict){
  cands.forEach(function(d){
   if(out.length>=n||used[d.c])return;
   if(strict&&!confOk(d,out))return;
   used[d.c]=1;out.push(d);
  });
 });
 return out;
}
/* 按同目標程度嘅距離排（同級行先，之後逐級擴出去；同距離低級行先，細路易啲），級內打亂。 */
function byLevelNear(list,target,rng){
 return list.map(function(d){return {d:d,r:(rng||Math.random)()}})
  .sort(function(a,b){
   var da=Math.abs(lvIdx(a.d.L)-target),db=Math.abs(lvIdx(b.d.L)-target);
   if(da!==db)return da-db;
   if(lvIdx(a.d.L)!==lvIdx(b.d.L))return lvIdx(a.d.L)-lvIdx(b.d.L);
   return a.r-b.r;
  }).map(function(x){return x.d});
}
/* 剪貼揀字：優先已學嘅清楚字；唔夠先用已學最高程度附近嘅清楚字補（零已學就由低程度開始）。 */
function pickCut(n,rng){
 var clear=clearD(),mine=shuf(clear.filter(learned),rng);
 /* 補字程度：已學最高程度附近，但要嗰級至少學過 3 隻先計（免一隻偶然掂過嘅高級字，
    例如謊 P16，拉到成張紙都係高級字）；冇就用已學清楚字最高級，再冇就低程度。
    補字按距離加隨機抖動排，附近幾級撈埋出，唔會張張紙都係同一級嗰幾隻。 */
 var cnt={},target=2;
 allD().filter(learned).forEach(function(d){cnt[lvIdx(d.L)]=(cnt[lvIdx(d.L)]||0)+1});
 var hi=Object.keys(cnt).filter(function(i){return cnt[i]>=3}).map(Number);
 if(hi.length)target=Math.max.apply(null,hi);
 else if(mine.length)target=Math.max.apply(null,mine.map(function(d){return lvIdx(d.L)}));
 var r=rng||Math.random;
 var rest=clear.filter(function(d){return !learned(d)})
  .map(function(d){return {d:d,s:Math.abs(lvIdx(d.L)-target)+r()*2.5}})
  .sort(function(a,b){return a.s-b.s}).map(function(x){return x.d});
 return pickClear(mine.concat(rest),n).map(function(d){
  var k=ceKey(d.e);return {d:d,em:k.em,id:k.id,src:null};
 });
}
/* 圖字配對（gMatch）同池：按現時程度出清楚字，某程度唔夠就逐級擴去相近程度，永遠有題出、永遠唔出含糊圖。
   玩法／星星／版面全部行返原本 gMatch（只係餵一個揀好嘅池俾佢）；家長自訂字表：有至少 2 隻清楚字就只用
   清楚字，全部唔清楚就照家長揀嘅字出（撳圖有讀音提示，唔好令家長字表玩唔到）。 */
function matchPool313(n,rng){
 var t=1;try{if(typeof lv!=='undefined')t=lvIdx(lv)}catch(e){}
 return pickClear(byLevelNear(clearD(),t,rng),n||8);
}
try{
 if(typeof window.gMatch==='function'&&!window.gMatch._v313){
  var _gm313=window.gMatch,_auto313=null;
  var _w313=function(custom){
   try{
    if(custom&&custom.length>=2&&custom!==_auto313){
     var cl=custom.filter(function(d){return CLEAR313.indexOf(d.c)>=0});
     return _gm313.call(this,cl.length>=2?cl:custom);
    }
    var pool=matchPool313(8);
    if(pool.length>=2){_auto313=pool;return _gm313.call(this,pool)}
   }catch(e){}
   return _gm313.apply(this,arguments);
  };
  _w313._v313=true;window.gMatch=_w313;try{gMatch=_w313}catch(e){}
 }
}catch(e){}
/* v3.73 列印圖修復：舊版經 CEPIC 攞 HTML 再抽第一張圖，新主圖包未到嗰陣
   placeholder 入面嘅舊 CE 圖會俾人抽走，工作紙就停喺舊圖。呢度按字直接
   搵現行字卡主圖包（main326–362／pic314），按需載入、重試 3 次；冇專屬
   主圖嘅 11 隻動物用字卡本身嘅 CE 圖。新圖包真係失敗先用 CE 後備圖並
   喺畫面講明，連後備都冇就出文字標記，唔用表情符號、唔出空白／破圖。 */
var P373B={},P373RETRY=[600,1500,3000];
function p373Bundle(name){
 if(P373B[name])return P373B[name];
 var p=(function attempt(n){
  return fetch(name).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){if(!j||typeof j!=='object'||Array.isArray(j))throw new Error('bad bundle');return j})
  .catch(function(){
   if(n<P373RETRY.length)return new Promise(function(res){setTimeout(res,P373RETRY[n])})
    .then(function(){return attempt(n+1)});
   delete P373B[name];return null; /* 下次再出工作紙可以再試，唔鎖死 */
  });
 })(0);
 P373B[name]=p;return p;
}
function p373Url(v){
 if(typeof v!=='string')return null;
 if(/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(v))return v;
 if(/^[A-Za-z0-9+/=]{100,}$/.test(v))return 'data:image/webp;base64,'+v;
 return null;
}
function p373Main(c){
 if(PIC314.indexOf(c)>=0)return 'pic314.json';
 for(var v=362;v>=326;v--){
  var f=window.P308&&P308['_v'+v];
  try{if(f&&f().main&&f().main.indexOf(c)>=0)return v===333?'main390.json':'main'+v+'.json'}catch(e){}
 }
 return '';
}
function p373CE(em){
 try{
  var base=String(em||'').replace(/[\uDB40][\uDC00-\uDFFF]/g,'');
  var k=ceKey(base);if(!k)return Promise.resolve(null);
  var b=(typeof ceBund==='function')?ceBund(k.id):6;
  return p373Bundle('chars-img-'+b+'.json').then(function(j){return j?p373Url(j[k.id]):null});
 }catch(e){return Promise.resolve(null)}
}
function picSrc373(it){
 var main=p373Main(it.d.c);
 var first=main?p373Bundle(main).then(function(j){return j?p373Url(j[it.d.c]):null})
               :Promise.resolve(null);
 return first.then(function(src){
  if(src)return {src:src,ok:1,from:main};
  return p373CE(it.em).then(function(ce){
   return {src:ce,ok:(!main&&ce)?1:0,from:ce?'ce':''};
  });
 });
}
function waitPics(items,done){
 Promise.all(items.map(function(it){
  return picSrc373(it).then(function(r){it.src=r.src;it._p373ok=r.ok;it._p373from=r.from})
   .catch(function(){it.src=null;it._p373ok=0;it._p373from=''});
 })).then(function(){
  done(items.filter(function(it){return !it._p373ok}).length);
 });
}
/* ---------- 迷宮（純函數，驗證共用） ----------
   遞迴回溯：每格 walls [上,右,下,左]，鑿通生成樹 ⇒ 完美迷宮，
   任何兩格之間有而且只有一條路，起點 (0,0) 到終點 (cols-1,rows-1) 必定有解。 */
function genMaze(cols,rows,rng){
 var r=rng||Math.random,cells=[],x,y;
 for(y=0;y<rows;y++){cells.push([]);for(x=0;x<cols;x++)cells[y].push({x:x,y:y,w:[1,1,1,1],v:0})}
 var stack=[cells[0][0]];cells[0][0].v=1;
 var DIR=[[0,-1,0,2],[1,0,1,3],[0,1,2,0],[-1,0,3,1]];
 while(stack.length){
  var c=stack[stack.length-1],ns=[];
  DIR.forEach(function(d){
   var nx=c.x+d[0],ny=c.y+d[1];
   if(nx>=0&&ny>=0&&nx<cols&&ny<rows&&!cells[ny][nx].v)ns.push([cells[ny][nx],d]);
  });
  if(!ns.length){stack.pop();continue}
  var pick=ns[Math.floor(r()*ns.length)],n=pick[0],d=pick[1];
  c.w[d[2]]=0;n.w[d[3]]=0;n.v=1;stack.push(n);
 }
 cells.forEach(function(row){row.forEach(function(c){delete c.v})});
 return {cols:cols,rows:rows,cells:cells};
}
function solve(mz){ /* BFS：起點到終點條路（格座標陣列），冇路返 null */
 var cols=mz.cols,rows=mz.rows,prev={},q=[[0,0]],seen={'0,0':1};
 var DIR=[[0,-1,0],[1,0,1],[0,1,2],[-1,0,3]];
 while(q.length){
  var c=q.shift();
  if(c[0]===cols-1&&c[1]===rows-1){
   var path=[c],k=c[0]+','+c[1];
   while(prev[k]){c=prev[k];path.unshift(c);k=c[0]+','+c[1]}
   return path;
  }
  DIR.forEach(function(d){
   if(mz.cells[c[1]][c[0]].w[d[2]])return;
   var nx=c[0]+d[0],ny=c[1]+d[1];
   if(nx<0||ny<0||nx>=cols||ny>=rows||seen[nx+','+ny])return;
   seen[nx+','+ny]=1;prev[nx+','+ny]=c;q.push([nx,ny]);
  });
 }
 return null;
}
/* 沿路字位：喺正確通路上面平均分佈，唔掂起點／終點格，格與格之間留距離。 */
function alongSpots(path,n){
 var inner=path.slice(1,-1),spots=[];
 if(!inner.length||n<1)return spots;
 n=Math.min(n,inner.length);
 for(var i=0;i<n;i++){
  var idx=Math.round((i+0.5)*inner.length/n-0.5);
  idx=Math.max(0,Math.min(inner.length-1,idx));
  while(spots.some(function(s){return s[0]===inner[idx][0]&&s[1]===inner[idx][1]})&&idx<inner.length-1)idx++;
  if(!spots.some(function(s){return s[0]===inner[idx][0]&&s[1]===inner[idx][1]}))spots.push(inner[idx]);
 }
 return spots;
}
function makeMazeData(diff,rng){
 var cf=DIFF[diff]||DIFF.easy,mz=null,path=null;
 /* 通路太短（直行直過）就重新生成，保證有得行、放得落沿路字；上限 60 次兜底。 */
 for(var t=0;t<60;t++){
  mz=genMaze(cf.cols,cf.rows,rng);path=solve(mz);
  if(path&&path.length>=Math.max(cf.along+6,Math.round(cf.cols*cf.rows*0.32)))break;
 }
 if(!path)path=solve(mz)||[[0,0],[cf.cols-1,cf.rows-1]];
 var spots=alongSpots(path,cf.along);
 var chars=pickChars(spots.length+1,rng);
 return {kind:'maze',diff:diff,mz:mz,path:path,
  along:spots.map(function(s,i){return {x:s[0],y:s[1],c:chars[i]?chars[i].c:''}}),
  finishC:chars[spots.length]?chars[spots.length].c:''};
}
function derange(n,rng){ /* 打亂而且冇一個留喺原位 */
 for(var t=0;t<200;t++){
  var a=shuf(Array.apply(null,{length:n}).map(function(_,i){return i}),rng);
  if(a.every(function(v,i){return v!==i}))return a;
 }
 return Array.apply(null,{length:n}).map(function(_,i){return (i+1)%n});
}

/* ---------- 工作紙 SVG（180×244） ---------- */
var FK="'Kaiti TC','BiauKai','KaiTi','Noto Serif TC',serif";
var FS="'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif";
function txt(x,y,s,size,opt){
 opt=opt||{};
 return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-family="'+(opt.k?FK:FS)+'"'
  +(opt.b?' font-weight="700"':'')+' fill="'+(opt.fill||'#111')+'"'
  +' text-anchor="'+(opt.a||'middle')+'"'+(opt.extra||'')+'>'+esc(s)+'</text>';
}
/* 頁頭：標題＋牌子、指示（EB1 加英文細行）、姓名日期。返內容開始 y。 */
function head(titleK,insK){
 var e=eb(),h='';
 h+=txt(4,10,e===2?TX[titleK].e:zh(titleK),7.6,{b:1,a:'start',k:e!==2});
 if(e===1)h+=txt(4,15.4,TX[titleK].e,3.4,{a:'start',fill:'#555'});
 h+=txt(176,9.4,e===2?TX.brand.e:zh('brand'),3.8,{a:'end',fill:'#555'});
 var y=e===1?20.6:16.6;
 h+=txt(4,y,e===2?TX[insK].e:zh(insK),e===2?3.9:4.4,{a:'start'});
 if(e===1){y+=4.6;h+=txt(4,y,TX[insK].e,3.2,{a:'start',fill:'#555'})}
 y+=7;
 var nm=e===2?TX.name.e:zh('name'),dt=e===2?TX.date.e:zh('date');
 h+=txt(4,y,nm,4.2,{a:'start'})
  +'<line x1="'+(e===2?18:15)+'" y1="'+(y+1.2)+'" x2="78" y2="'+(y+1.2)+'" stroke="#111" stroke-width="0.35"/>'
  +txt(92,y,dt,4.2,{a:'start'})
  +'<line x1="'+(e===2?104:103)+'" y1="'+(y+1.2)+'" x2="150" y2="'+(y+1.2)+'" stroke="#111" stroke-width="0.35"/>';
 return {h:h,y:y+3};
}
function mazeSvg(sh){
 var mz=sh.mz,e=eb(),hd=head('mazeTitle','mazeIns'),h=hd.h;
 var x0=4,y0=42,W=172,H=188,cw=W/mz.cols,ch=H/mz.rows;
 /* 起點：上邊開口＋向下箭咀＋字；終點：下邊開口＋箭咀＋字（唔靠顏色） */
 var sx=x0+cw/2,fx=x0+W-cw/2;
 h+=txt(sx+3,y0-3.2,e===2?TX.start.e:zh('start'),4.6,{b:1,a:'start'}); /* 字放箭咀右邊，唔俾頁邊裁 */
 h+='<path d="M'+sx+' '+(y0-6.4)+' V'+(y0-1.2)+'" stroke="#111" stroke-width="0.8"/>'
  +'<path d="M'+(sx-1.8)+' '+(y0-3.4)+' L'+sx+' '+(y0-0.6)+' L'+(sx+1.8)+' '+(y0-3.4)+' Z" fill="#111"/>';
 h+=txt(fx-3,y0+H+7.6,e===2?TX.finish.e:zh('finish'),4.6,{b:1,a:'end'}); /* 字放箭咀左邊 */
 h+='<path d="M'+fx+' '+(y0+H+1.2)+' V'+(y0+H+6.4)+'" stroke="#111" stroke-width="0.8"/>'
  +'<path d="M'+(fx-1.8)+' '+(y0+H+4.2)+' L'+fx+' '+(y0+H+7)+' L'+(fx+1.8)+' '+(y0+H+4.2)+' Z" fill="#111"/>';
 /* 牆：逐格上／左牆＋最右／最底外框；起點上牆、終點下牆留開口（中段唔畫） */
 var segs=[];
 function seg(x1,y1,x2,y2){segs.push('M'+x1.toFixed(2)+' '+y1.toFixed(2)+' L'+x2.toFixed(2)+' '+y2.toFixed(2))}
 mz.cells.forEach(function(row,y){row.forEach(function(c,x){
  var px=x0+x*cw,py=y0+y*ch;
  if(c.w[0]){ if(x===0&&y===0){seg(px,py,px+cw*0.28,py);seg(px+cw*0.72,py,px+cw,py)} else seg(px,py,px+cw,py) }
  if(c.w[3])seg(px,py,px,py+ch);
  if(x===mz.cols-1&&c.w[1])seg(px+cw,py,px+cw,py+ch);
  if(y===mz.rows-1&&c.w[2]){
   if(x===mz.cols-1){seg(px,py+ch,px+cw*0.28,py+ch);seg(px+cw*0.72,py+ch,px+cw,py+ch)}
   else seg(px,py+ch,px+cw,py+ch);
  }
 })});
 h+='<path d="'+segs.join(' ')+'" stroke="#111" stroke-width="0.95" stroke-linecap="round" fill="none"/>';
 /* 沿路字：虛線圈＋大字 */
 var r=Math.min(cw,ch)*0.42,fs=Math.min(cw,ch)*0.56;
 sh.along.forEach(function(a){
  var cx=x0+(a.x+0.5)*cw,cy=y0+(a.y+0.5)*ch;
  h+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r.toFixed(2)+'" fill="#fff" stroke="#111" stroke-width="0.45" stroke-dasharray="1.6 1.2"/>'
   +txt(cx,cy+fs*0.36,a.c,fs.toFixed(2),{b:1,k:1});
 });
 /* 終點字：雙圈，睇得出係最後一隻 */
 var fcx=x0+W-cw/2,fcy=y0+H-ch/2;
 h+='<circle cx="'+fcx+'" cy="'+fcy+'" r="'+r.toFixed(2)+'" fill="#fff" stroke="#111" stroke-width="0.6"/>'
  +'<circle cx="'+fcx+'" cy="'+fcy+'" r="'+(r-1.1).toFixed(2)+'" fill="none" stroke="#111" stroke-width="0.35"/>'
  +txt(fcx,fcy+fs*0.36,sh.finishC,fs.toFixed(2),{b:1,k:1});
 return h;
}
function cutSvg(sh){
 var e=eb(),hd=head('cutTitle','cutIns'),h=hd.h;
 var x0=4,W=172,gap=4,bw=(W-gap*2)/3,bh=55,y0=Math.max(32,hd.y+1); /* EB1 頁頭高啲，格跟住落；最底 239.2，仍入 244 */
 sh.items.forEach(function(it,i){
  var x=x0+(i%3)*(bw+gap),y=y0+Math.floor(i/3)*(bh+gap);
  h+='<rect x="'+x.toFixed(2)+'" y="'+y+'" width="'+bw.toFixed(2)+'" height="'+bh+'" rx="2.5" fill="#fff" stroke="#111" stroke-width="0.6"/>';
  h+=txt(x+bw/2,y+13.5,it.d.c,13,{b:1,k:1});
  if(it.d.w&&it.d.w!==it.d.c)h+=txt(x+bw-2.5,y+5.6,it.d.w,3.9,{a:'end',fill:'#555'});
  /* 空格同下面剪卡一樣大（48×36），剪出嚟啱啱貼得入 */
  h+='<rect x="'+(x+bw/2-24).toFixed(2)+'" y="'+(y+17.5)+'" width="48" height="36" rx="1.5" fill="#f4f4f4" stroke="#888" stroke-width="0.4" stroke-dasharray="2 1.6"/>';
 });
 var sy=y0+bh*2+gap+7;
 h+='<line x1="4" y1="'+sy+'" x2="176" y2="'+sy+'" stroke="#111" stroke-width="0.4" stroke-dasharray="3 2.2"/>';
 h+='<rect x="76" y="'+(sy-3.4)+'" width="28" height="6.8" fill="#fff"/>';
 h+=txt(90,sy+1.5,'✂ '+(e===2?TX.cutHere.e:zh('cutHere')),4.2,{b:1});
 var cy0=sy+6;
 sh.order.forEach(function(srcI,i){
  var it=sh.items[srcI];
  var x=x0+(i%3)*(bw+gap)+bw/2-24,y=cy0+Math.floor(i/3)*40;
  h+='<rect x="'+x.toFixed(2)+'" y="'+y+'" width="48" height="36" fill="#fff" stroke="#111" stroke-width="0.45" stroke-dasharray="2.4 1.8"/>';
  if(it.src)h+='<image x="'+(x+3).toFixed(2)+'" y="'+(y+2.5)+'" width="42" height="31" preserveAspectRatio="xMidYMid meet" href="'+it.src+'"/>';
  else h+='<rect x="'+(x+3).toFixed(2)+'" y="'+(y+2.5)+'" width="42" height="31" fill="#f4f4f4" stroke="#999" stroke-width="0.4" stroke-dasharray="2 1.6"/>'+txt(x+24,y+19.5,e===2?'Picture unavailable':(cmn()?'圖畫未能載入':'圖畫載入唔到'),3.6,{fill:'#555'});
  h+='<circle cx="'+(x+3.4).toFixed(2)+'" cy="'+(y+3.4)+'" r="3" fill="#fff"/>'+txt(x+3.4,y+5,'✂',4.4,{});
 });
 return h;
}
function sheetSvg(sh){
 if(!sh)return '';
 return '<svg class="p308sheet" viewBox="0 0 180 244" xmlns="http://www.w3.org/2000/svg" role="img">'
  +'<rect x="0" y="0" width="180" height="244" fill="#fff"/>'
  +(sh.kind==='maze'?mazeSvg(sh):cutSvg(sh))+'</svg>';
}

/* ---------- 家長區 section ---------- */
function sectionHtml(){
 var h='<h3 class="sec">'+T('secH')+'</h3><div class="story">';
 h+='<p style="margin:4px 0">'+T('desc')+'</p>';
 h+='<p style="margin:8px 0 4px"><b>'+T('diffLab')+'</b> '
  +['easy','mid','hard'].map(function(k){
     return '<button class="btn'+(S.diff===k?' g':' l')+'" onclick="P308.setDiff(\''+k+'\')">'
      +T(k)+'（'+DIFF[k].cols+' × '+DIFF[k].rows+'）</button>'}).join(' ')+'</p>';
 h+='<p style="margin:6px 0"><button class="btn g" onclick="P308.maze()">'+T('makeMaze')+'</button> '
  +'<button class="btn g" onclick="P308.cut()">'+T('makeCut')+'</button></p>';
 h+='<p id="p308msg" class="sub" style="margin:4px 0">'+esc(S.msg)+'</p>';
 h+='<div id="p308prev"></div></div>';
 return h;
}
function showSheet(){
 var prev=el('p308prev'),pr=el('v2print');
 if(!S.sheet){if(prev)prev.innerHTML='';return}
 var svg=sheetSvg(S.sheet);
 if(prev)prev.innerHTML='<p style="margin:6px 0"><button class="btn g" onclick="P308.print()">'+T('printBtn')+'</button> '
  +'<button class="btn l" onclick="P308.again()">'+T('again')+'</button> '
  +'<span class="sub">'+T('note')+'</span></p><div class="p308frame">'+svg+'</div>';
 if(pr)pr.innerHTML=svg;
}
function setMsg(m){S.msg=m||'';var x=el('p308msg');if(x)x.textContent=S.msg}
function renderSection(){
 var w=el('p308wrap');if(!w)return;
 w.innerHTML=sectionHtml();showSheet();
}
function inject(){
 var pg=el('pg');if(!pg||el('p308wrap'))return;
 var d=document.createElement('div');d.id='p308wrap';
 pg.appendChild(d);renderSection();
}
function doMaze(){
 S.seq++;S.sheet=makeMazeData(S.diff);setMsg('');showSheet();
}
function doCut(){
 var seq=++S.seq,items=pickCut(CUTN);
 if(items.length<CUTN){setMsg(eb()===2?'Not enough pictures yet.':(cmn()?'圖畫不夠，暫時做不到。':'圖畫唔夠，暫時做唔到。'));return}
 setMsg(eb()===2?TX.loading.e:zh('loading'));
 waitPics(items,function(pend){
  if(seq!==S.seq)return;
  S.sheet={kind:'cut',items:items,order:derange(items.length)};
  setMsg(pend?(eb()===2?TX.fallback.e:zh('fallback')):'');
  showSheet();
 });
}
function doPrint(){
 if(!S.sheet)return;
 var pr=el('v2print');if(pr)pr.innerHTML=sheetSvg(S.sheet);
 /* 暫時唔逼紙度（A4／Letter 都一頁）；印完即刻拆走，唔影響其他工作紙嘅 @page */
 var st=el('p308page');
 if(!st){st=document.createElement('style');st.id='p308page';
  st.textContent='@media print{@page{size:auto;margin:12mm}#v2print .p308sheet{width:180mm;max-width:100%}}';
  document.head.appendChild(st);}
 var clean=function(){var x=el('p308page');if(x)x.remove();
  try{window.removeEventListener('afterprint',clean)}catch(e){}};
 try{window.addEventListener('afterprint',clean)}catch(e){}
 setTimeout(clean,60000);
 setTimeout(function(){try{window.print()}catch(e){}},120);
}
window.P308={
 setDiff:function(k){if(DIFF[k]){S.diff=k;renderSection();
   if(S.sheet&&S.sheet.kind==='maze')doMaze();}},
 maze:doMaze,cut:doCut,print:doPrint,
 again:function(){if(S.sheet&&S.sheet.kind==='cut')doCut();else doMaze()},
 _genMaze:genMaze,_solve:solve,_alongSpots:alongSpots,_makeMazeData:makeMazeData,
 _pickCut:pickCut,_pickChars:pickChars,_ceKey:ceKey,_derange:derange,
 _clearD:clearD,_pic314:function(){return {chars:PIC314,pool:POOL314,load:P314LOAD,keys:P314KEY,src:p314Src}},_CLEAR313:CLEAR313,_REMAP313:REMAP313,_matchPool:matchPool313,_pickClear:pickClear,_CONF313:CONF313,
 _sheetSvg:sheetSvg,_state:function(){return S},_DIFF:DIFF,
 _p373:{RETRY:P373RETRY,main:p373Main,src:picSrc373,bundle:p373Bundle}
};
try{
 var css=document.createElement('style');
 css.textContent='.p308frame{border:2px solid var(--line,#ddd);border-radius:12px;padding:6px;background:#fff}'
  +'.p308sheet{display:block;width:100%;max-width:180mm;height:auto;margin:0 auto;background:#fff}'
  +'@media print{#v2print .p308sheet{print-color-adjust:exact;-webkit-print-color-adjust:exact}}';
 document.head.appendChild(css);
}catch(e){}
/* 掛鉤：家長頁最外層 */
try{
 if(typeof drawP==='function'&&!drawP._p308){
  var _dp=drawP;
  var _w=function(){var r=_dp.apply(this,arguments);try{inject()}catch(e){}return r};
  _w._p308=true;drawP=_w;
 }
}catch(e){}
/* 轉頁清走自己張紙，唔漏去其他頁（#v2print 平時隱藏，呢度再保險一層） */
try{
 if(typeof show==='function'&&!show._p308){
  var _sh=show;
  var _sw=function(id){try{var pr=el('v2print');
    if(pr&&pr.querySelector&&pr.querySelector('.p308sheet'))pr.innerHTML=''}catch(e){}
   return _sh.apply(this,arguments)};
  _sw._p308=true;show=_sw;
 }
}catch(e){}
/* 轉語言／轉粵國：section 連工作紙一齊按新語言重畫（同一張紙，唔重新抽字） */
['togEB','togVM'].forEach(function(name){
 try{
  var f=window[name];
  if(typeof f==='function'&&!f._p308){
   var w=function(){var r=f.apply(this,arguments);
    try{if(el('p308wrap'))renderSection()}catch(e){}
    return r};
   w._p308=true;window[name]=w;
  }
 }catch(e){}
});

/* ===== v3.15 20 隻高頻抽象字三格連環圖（Wing 2026-12-11 加單；comic315.json） =====
   揀字：低程度高頻＋畫得出情境，唔揀 的/是/在 虛詞。大小多少上下（N/K/K2 概念對比）、
   好愛友學（K3 日常核心）、想謝幫分勇錯怕冷熱（A 情緒行為天氣，句句用到）、變（P1 毛蟲變蝴蝶）。
   每字一條三格橫幅（情境→動作→結果，同一小朋友，無文字入圖），字卡圖位下面一橫行；
   唔入遊戲／剪貼清楚池（v3.13 實測細格睇唔清）。冇連環圖嘅字成行隱藏；bundle 未到／失敗
   亦隱藏，字卡照舊唔空白唔爆版。第一次開連環圖字先懶載入。 */
var COMIC315='大小多少上下好愛友學想謝幫分勇錯怕冷熱變';
var C315B=null,C315LOAD=0;
/* v3.16 第二批 20 隻（comic316.json）：左右中（K2 位置）、笑哭（K3 情緒）、
   前後裡外早晚喜乖壞半有沒（A 位置／時間／日常高頻）、高慢夢（P1）；唔揀虛詞，
   左右用背影舉手免鏡像混淆。兩批各自懶載入，失敗只隱藏嗰批，唔入清楚池。 */
var COMIC316='左右中前後裡外早晚笑哭喜乖壞半有沒高慢夢';
var C316B=null,C316LOAD=0;
/* v3.17 第三批 50 隻（comic317.json）：K2 跳聽風、K3 吃喝唱畫寫坐跑走看玩開、A 春夏秋冬快生傷驚歡美勤懶讀問找剪摺數守、P1 低來出回吹洗游爬穿躲追送請願新淨靜；情境對字卡詞語，唔揀虛詞，唔入清楚池。 */
var COMIC317='跳聽風吃喝唱畫寫坐跑走看玩開春夏秋冬快生傷驚歡美勤懶讀問找剪摺數守低來出回吹洗游爬穿躲追送請願新淨靜';
var C317B=null,C317LOAD=0;
/* v3.19 第四批50隻（comic319.json）：A 樂氣亮講答思選圈連填貼算雪飛、P1 暖閃倒停拉拍掃推摸收滾煮舞躺迎陪祝圓輕長、P2 忘忙累買進換接發抱伸抓掛睡病渴餓 */
var COMIC319='樂氣亮講答思選圈連填貼算雪飛暖閃倒停拉拍掃推摸收滾煮舞躺迎陪祝圓輕長忘忙累買進換接發抱伸抓掛睡病渴餓';
var C319B=null,C319LOAD=0;
/* v3.20 第五批50隻（comic320.json）：立跟到向被給今明昨旁邊東南西北害聰誠敢禮考塗比較規雙對群排說享安光彩滴作做去打扮捲放炒行起過還念恭應；情境對字卡詞語，唔入清楚池，各自懶載入、失敗只隱藏嗰批。 */
var COMIC320='立跟到向被給今明昨旁邊東南西北害聰誠敢禮考塗比較規雙對群排說享安光彩滴作做去打扮捲放炒行起過還念恭應';
var C320B=null,C320LOAD=0;
/* v3.21 第六批50隻（comic321.json）：歌認情直細趣雅久先再常每終戲旅遊像成要動叫教等趕轉運假望傳待搖遠近難甜苦胖寒暗淡粗涼滿強怪夜季底吐採；情境對字卡詞語，唔入清楚池，各自懶載入、失敗只隱藏嗰批。 */
var COMIC321='歌認情直細趣雅久先再常每終戲旅遊像成要動叫教等趕轉運假望傳待搖遠近難甜苦胖寒暗淡粗涼滿強怪夜季底吐採';
var C321B=null,C321LOAD=0;
/* v3.22 第七批50隻（comic322.json）：照吸告識猜探捧捕牽嚇借划沖往睜呼醒聚步賞表散參冒充急妙尖巨幸險緊貪欣良愉微辛無容堅全單信合活團突煎踮；情境對字卡詞語，唔入清楚池，各自懶載入、失敗只隱藏嗰批。 */
var COMIC322='照吸告識猜探捧捕牽嚇借划沖往睜呼醒聚步賞表散參冒充急妙尖巨幸險緊貪欣良愉微辛無容堅全單信合活團突煎踮';
var C322B=null,C322LOAD=0;
/* v3.23 第八批50隻（comic323.json）：跨飄忍輪切裝踢踩跌抬拆撞釣澡蓋覺關練離救描拜拖鋪乾悄惜沉透簡舒軟硬壯酸痛鮮流顧讓感興互反求決派妒狂盼；情境對字卡詞語，唔入清楚池，各自懶載入、失敗只隱藏嗰批。 */
var COMIC323='跨飄忍輪切裝踢踩跌抬拆撞釣澡蓋覺關練離救描拜拖鋪乾悄惜沉透簡舒軟硬壯酸痛鮮流顧讓感興互反求決派妒狂盼';
var C323B=null,C323LOAD=0;
/* v3.24 第九批50隻（comic324.json）：恩悅悟吞吵伐努扶改取披拾挖砍射失趴迷退逃通陷建造付負夠垂陡平危枯染柔毒破保留訝訪設護聊喊嘆惱愁慶憶懷；情境對字卡詞語，唔入清楚池，各自懶載入、失敗只隱藏嗰批。strip 高度不等，img width:100%;height:auto 唔變形。 */
var COMIC324='恩悅悟吞吵伐努扶改取披拾挖砍射失趴迷退逃通陷建造付負夠垂陡平危枯染柔毒破保留訝訪設護聊喊嘆惱愁慶憶懷';
var C324B=null,C324LOAD=0;
/* v3.25 第十批50隻（comic325.json）：揉提揚損撲棄整敗欺割製雕結綻編縫繞翔遇盪溼漸灑鋒專複糟黏爛寬耀順準善密盛嫩觀疑解眨治沾泣注泳浮投拋拌；情境對字卡詞語，唔入清楚池，各自懶載入、失敗只隱藏嗰批。strip 高度不等，img width:100%;height:auto 唔變形。 */
var COMIC325='揉提揚損撲棄整敗欺割製雕結綻編縫繞翔遇盪溼漸灑鋒專複糟黏爛寬耀順準善密盛嫩觀疑解眨治沾泣注泳浮投拋拌';
var C325B=null,C325LOAD=0;
/* v3.26 第十一批50隻＋中前後重畫覆蓋（comic326.json） */
var COMIC326='中前後裡外上下左右招拭捐甩孤爭厚吉朗查映阻易幻巧困耐狹修秀勾扁健捨掀掉掏插揮搓搭敲訓喚逛達遙移旋登臭稱富敏惡愧煩深淺滑';
var C326B=null,C326LOAD=0;
/* v3.27 第十二批50隻（comic327.json）：溜晴蒸窄缺暢瘦禁寧康偷絆備催啟嘗遷遲遺邀邁攀蹦躍潔潛潮熟鹹薄震癢髒調讚獨優勵繁舊賣輸擋攜彈磨舉壓翻緩；唔入清楚池，懶載入、失敗隱藏成行。 */
var COMIC327='溜晴蒸窄缺暢瘦禁寧康偷絆備催啟嘗遷遲遺邀邁攀蹦躍潔潛潮熟鹹薄震癢髒調讚獨優勵繁舊賣輸擋攜彈磨舉壓翻緩';
var C327B=null,C327LOAD=0;
/* v3.28 第十三批50隻（comic328.json）：彎靈酷窮犯扯抖抗折抹拼挑咳奏哀怖怒怨恆牧伏止延迅返降盯凸勁幽坦昏仿委祈含吼疲疼眠逆循捏掩握埋喘恐羞寄；唔入清楚池，懶載入、失敗隱藏成行。 */
var COMIC328='彎靈酷窮犯扯抖抗折抹拼挑咳奏哀怖怒怨恆牧伏止延迅返降盯凸勁幽坦昏仿委祈含吼疲疼眠逆循捏掩握埋喘恐羞寄';
var C328B=null,C328LOAD=0;
/* v3.29 第十四批50隻（comic329.json）：閉弱浸減烤勝畢復組寂勞募噴鳴湧塵養暈蔓摘撥播碰跺遞衝駕憂懂補獎銳塌廢腐增集閒傾傻撿擔擊攝藏競贏燃燒霧；唔入清楚池，懶載入、失敗隱藏成行。 */
var COMIC329='閉弱浸減烤勝畢復組寂勞募噴鳴湧塵養暈蔓摘撥播碰跺遞衝駕憂懂補獎銳塌廢腐增集閒傾傻撿擔擊攝藏競贏燃燒霧';
var C329B=null,C329LOAD=0;
/* v3.30 第十五批50隻（comic330.json）：嚏鍊營積儲贈穩寵魔懼歸檢隱斷豐懸嚴扭拒按振弄舀刮削剖沸炸晒烘耕倦恢悔仰巡逢奔砌乏狡冥欠私宴序嗅覓誇悠；唔入清楚池，懶載入、失敗隱藏成行。 */
var COMIC330='嚏鍊營積儲贈穩寵魔懼歸檢隱斷豐懸嚴扭拒按振弄舀刮削剖沸炸晒烘耕倦恢悔仰巡逢奔砌乏狡冥欠私宴序嗅覓誇悠';
var C330B=null,C330LOAD=0;
/* v3.31 第十六批50隻（comic331.json）：悲慎傲厭掘揭搬紮裁馳奪陰淋混添熄培猛斜預慣笨甦虛肅舔諒謊騙裹劈撒撤擠攤攪蔽騎潑颳濺灌醃纏賺購嬉驕豎默；唔入清楚池，懶載入、失敗隱藏成行。 */
var COMIC331='悲慎傲厭掘揭搬紮裁馳奪陰淋混添熄培猛斜預慣笨甦虛肅舔諒謊騙裹劈撒撤擠攤攪蔽騎潑颳濺灌醃纏賺購嬉驕豎默';
var C331B=null,C331LOAD=0;
/* v3.32 最後27隻（comic332.json，767做晒）：覆鬆爆賽記克完省靠亂創升奇始落拿拔聞休息挺短演訂知重清；唔入清楚池，懶載入、失敗隱藏成行。 */
var COMIC332='覆鬆爆賽記克完省靠亂創升奇始落拿拔聞休息挺短演訂知重清';
var C332B=null,C332LOAD=0;
function c315Label(){var e=eb();
 if(e===2)return 'Look at the 3 pictures — what happened?';
 var z=cmn()?'看看三格圖，說說發生了什麼事！':'睇吓三格圖，講吓發生咩事！';
 return e===1?z+' <span style="font-size:12px;font-weight:400">· What happened?</span>':z}
function c315Render(){
 try{
  var box=el('comic315');
  if(!box){var evo=el('evo');if(!evo||!evo.parentNode)return;
   box=document.createElement('div');box.id='comic315';
   box.style.cssText='display:none;margin:10px auto 2px;max-width:420px;text-align:center';
   evo.parentNode.insertBefore(box,evo.nextSibling);}
  var c=(typeof cur!=='undefined'&&cur)?cur.c:null;
  var u=(c&&COMIC332.indexOf(c)>=0&&C332B)?C332B[c]:((c&&COMIC331.indexOf(c)>=0&&C331B)?C331B[c]:((c&&COMIC330.indexOf(c)>=0&&C330B)?C330B[c]:((c&&COMIC329.indexOf(c)>=0&&C329B)?C329B[c]:((c&&COMIC328.indexOf(c)>=0&&C328B)?C328B[c]:((c&&COMIC327.indexOf(c)>=0&&C327B)?C327B[c]:((c&&COMIC326.indexOf(c)>=0&&C326B)?C326B[c]:((c&&COMIC315.indexOf(c)>=0&&C315B)?C315B[c]:((c&&COMIC316.indexOf(c)>=0&&C316B)?C316B[c]:((c&&COMIC317.indexOf(c)>=0&&C317B)?C317B[c]:((c&&COMIC319.indexOf(c)>=0&&C319B)?C319B[c]:((c&&COMIC320.indexOf(c)>=0&&C320B)?C320B[c]:((c&&COMIC321.indexOf(c)>=0&&C321B)?C321B[c]:((c&&COMIC322.indexOf(c)>=0&&C322B)?C322B[c]:((c&&COMIC323.indexOf(c)>=0&&C323B)?C323B[c]:((c&&COMIC324.indexOf(c)>=0&&C324B)?C324B[c]:((c&&COMIC325.indexOf(c)>=0&&C325B)?C325B[c]:null))))))))))))))));
  if(c&&COMIC315.indexOf(c)>=0&&!C315LOAD)c315Load();
  if(c&&COMIC316.indexOf(c)>=0&&!C316LOAD)c316Load();
  if(c&&COMIC317.indexOf(c)>=0&&!C317LOAD)c317Load();
  if(c&&COMIC319.indexOf(c)>=0&&!C319LOAD)c319Load();
  if(c&&COMIC320.indexOf(c)>=0&&!C320LOAD)c320Load();
  if(c&&COMIC321.indexOf(c)>=0&&!C321LOAD)c321Load();
  if(c&&COMIC322.indexOf(c)>=0&&!C322LOAD)c322Load();
  if(c&&COMIC323.indexOf(c)>=0&&!C323LOAD)c323Load();
  if(c&&COMIC324.indexOf(c)>=0&&!C324LOAD)c324Load();
  if(c&&COMIC325.indexOf(c)>=0&&!C325LOAD)c325Load();
  if(c&&COMIC326.indexOf(c)>=0&&!C326LOAD)c326Load();
  if(c&&COMIC327.indexOf(c)>=0&&!C327LOAD)c327Load();
  if(c&&COMIC328.indexOf(c)>=0&&!C328LOAD)c328Load();
  if(c&&COMIC329.indexOf(c)>=0&&!C329LOAD)c329Load();
  if(c&&COMIC330.indexOf(c)>=0&&!C330LOAD)c330Load();
  if(c&&COMIC331.indexOf(c)>=0&&!C331LOAD)c331Load();
  if(c&&COMIC332.indexOf(c)>=0&&!C332LOAD)c332Load();
  if(typeof u!=='string'||!/^[A-Za-z0-9+/=]+$/.test(u)){box.style.display='none';box.innerHTML='';return}
  box.innerHTML='<img src="data:image/webp;base64,'+u+'" alt="" draggable="false" '
   +'style="width:100%;height:auto;display:block;border-radius:12px">'
   +'<div class="sub" style="margin-top:4px">'+c315Label()+'</div>';
  box.style.display='';
 }catch(e){}
}
function c315Load(){if(C315LOAD)return;C315LOAD=1;
 try{fetch('comic315.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C315LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C315B=j;c315Render()})
  .catch(function(){C315LOAD=2;C315B=null;c315Render()})}catch(e){C315LOAD=2}}
function c316Load(){if(C316LOAD)return;C316LOAD=1;
 try{fetch('comic316.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C316LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C316B=j;c315Render()})
  .catch(function(){C316LOAD=2;C316B=null;c315Render()})}catch(e){C316LOAD=2}}
function c317Load(){if(C317LOAD)return;C317LOAD=1;
 try{fetch('comic317.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C317LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C317B=j;c315Render()})
  .catch(function(){C317LOAD=2;C317B=null;c315Render()})}catch(e){C317LOAD=2}}
function c319Load(){if(C319LOAD)return;C319LOAD=1;
 try{fetch('comic319.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C319LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C319B=j;c315Render()})
  .catch(function(){C319LOAD=2;C319B=null;c315Render()})}catch(e){C319LOAD=2}}
function c320Load(){if(C320LOAD)return;C320LOAD=1;
 try{fetch('comic320.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C320LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C320B=j;c315Render()})
  .catch(function(){C320LOAD=2;C320B=null;c315Render()})}catch(e){C320LOAD=2}}
function c321Load(){if(C321LOAD)return;C321LOAD=1;
 try{fetch('comic321.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C321LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C321B=j;c315Render()})
  .catch(function(){C321LOAD=2;C321B=null;c315Render()})}catch(e){C321LOAD=2}}
function c322Load(){if(C322LOAD)return;C322LOAD=1;
 try{fetch('comic322.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C322LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C322B=j;c315Render()})
  .catch(function(){C322LOAD=2;C322B=null;c315Render()})}catch(e){C322LOAD=2}}
function c323Load(){if(C323LOAD)return;C323LOAD=1;
 try{fetch('comic323.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C323LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C323B=j;c315Render()})
  .catch(function(){C323LOAD=2;C323B=null;c315Render()})}catch(e){C323LOAD=2}}
function c324Load(){if(C324LOAD)return;C324LOAD=1;
 try{fetch('comic324.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C324LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C324B=j;c315Render()})
  .catch(function(){C324LOAD=2;C324B=null;c315Render()})}catch(e){C324LOAD=2}}
function c325Load(){if(C325LOAD)return;C325LOAD=1;
 try{fetch('comic325.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C325LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C325B=j;c315Render()})
  .catch(function(){C325LOAD=2;C325B=null;c315Render()})}catch(e){C325LOAD=2}}
function c326Load(){if(C326LOAD)return;C326LOAD=1;
 try{fetch('comic326.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C326LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C326B=j;c315Render()})
  .catch(function(){C326LOAD=2;C326B=null;c315Render()})}catch(e){C326LOAD=2}}
function c327Load(){if(C327LOAD)return;C327LOAD=1;
 try{fetch('comic327.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C327LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C327B=j;c315Render()})
  .catch(function(){C327LOAD=2;C327B=null;c315Render()})}catch(e){C327LOAD=2}}
function c328Load(){if(C328LOAD)return;C328LOAD=1;
 try{fetch('comic328.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C328LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C328B=j;c315Render()})
  .catch(function(){C328LOAD=2;C328B=null;c315Render()})}catch(e){C328LOAD=2}}
function c329Load(){if(C329LOAD)return;C329LOAD=1;
 try{fetch('comic329.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C329LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C329B=j;c315Render()})
  .catch(function(){C329LOAD=2;C329B=null;c315Render()})}catch(e){C329LOAD=2}}
function c330Load(){if(C330LOAD)return;C330LOAD=1;
 try{fetch('comic330.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C330LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C330B=j;c315Render()})
  .catch(function(){C330LOAD=2;C330B=null;c315Render()})}catch(e){C330LOAD=2}}
function c331Load(){if(C331LOAD)return;C331LOAD=1;
 try{fetch('comic331.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C331LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C331B=j;c315Render()})
  .catch(function(){C331LOAD=2;C331B=null;c315Render()})}catch(e){C331LOAD=2}}
function c332Load(){if(C332LOAD)return;C332LOAD=1;
 try{fetch('comic332.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){C332LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))C332B=j;c315Render()})
  .catch(function(){C332LOAD=2;C332B=null;c315Render()})}catch(e){C332LOAD=2}}
try{
 if(typeof open==='function'&&!open._v315){
  var _op315=open;
  var _ow315=function(i){var r=_op315.apply(this,arguments);c315Render();return r};
  _ow315._v315=true;open=_ow315;
 }
}catch(e){}
['togEB','togVM'].forEach(function(name){
 try{var f=window[name];
  if(typeof f==='function'&&!f._v315){
   var w=function(){var r=f.apply(this,arguments);c315Render();return r};
   w._v315=true;window[name]=w;}
 }catch(e){}
});
try{if(window.P308)window.P308._comic332=function(){return {chars:COMIC332,load:C332LOAD,has:function(c){return !!(C332B&&C332B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic331=function(){return {chars:COMIC331,load:C331LOAD,has:function(c){return !!(C331B&&C331B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic330=function(){return {chars:COMIC330,load:C330LOAD,has:function(c){return !!(C330B&&C330B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic329=function(){return {chars:COMIC329,load:C329LOAD,has:function(c){return !!(C329B&&C329B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic328=function(){return {chars:COMIC328,load:C328LOAD,has:function(c){return !!(C328B&&C328B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic327=function(){return {chars:COMIC327,load:C327LOAD,has:function(c){return !!(C327B&&C327B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic326=function(){return {chars:COMIC326,load:C326LOAD,has:function(c){return !!(C326B&&C326B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic325=function(){return {chars:COMIC325,load:C325LOAD,has:function(c){return !!(C325B&&C325B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic324=function(){return {chars:COMIC324,load:C324LOAD,has:function(c){return !!(C324B&&C324B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic323=function(){return {chars:COMIC323,load:C323LOAD,has:function(c){return !!(C323B&&C323B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic322=function(){return {chars:COMIC322,load:C322LOAD,has:function(c){return !!(C322B&&C322B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic321=function(){return {chars:COMIC321,load:C321LOAD,has:function(c){return !!(C321B&&C321B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic320=function(){return {chars:COMIC320,load:C320LOAD,has:function(c){return !!(C320B&&C320B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic319=function(){return {chars:COMIC319,load:C319LOAD,has:function(c){return !!(C319B&&C319B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic317=function(){return {chars:COMIC317,load:C317LOAD,has:function(c){return !!(C317B&&C317B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic316=function(){return {chars:COMIC316,load:C316LOAD,has:function(c){return !!(C316B&&C316B[c])}}}}catch(e){}
try{if(window.P308)window.P308._comic315=function(){return {chars:COMIC315,load:C315LOAD,has:function(c){return !!(C315B&&C315B[c])}}}}catch(e){}
/* ===== v3.26 全掃修復：巨型英文／六書術語全刪／詞語英文重複／特別場景畫圖／主圖放大／
   象形第一格 24 字換啱圖（evo326.json）／N+K 主圖重畫＋中雲跳坐開睡（main326.json）。
   Bundle 失敗一律舊圖，唔空白。 ===== */
var MAIN326='日月山水火木口目手四五六七八九紅黃藍綠白黑紫橙爸媽哥姐弟妹家她多少車球中人大田一二三十頭耳牙足心眼腳雲跳坐開睡都也前';
var EVO326='人大田一二三十上下左右中小天地學好朋食飲看米果老';
var M326B=null,M326LOAD=0,M326KEY={},E326B=null,E326LOAD=0;
function b326src(b,k){var u=b&&b[k];return (typeof u==='string'&&/^[A-Za-z0-9+/=]+$/.test(u))?'data:image/webp;base64,'+u:null}
function m326Img(c,cls){var u=b326src(M326B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m326Load(){if(M326LOAD)return;M326LOAD=1;
 try{fetch('main326.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M326LOAD=2;if(j&&typeof j==='object')M326B=j;
   document.querySelectorAll('.m326[data-m326]').forEach(function(x){var h=m326Img(x.getAttribute('data-m326'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m326');if(h)x.innerHTML=h});
   scrub326()}).catch(function(){M326LOAD=2})}catch(e){M326LOAD=2}}
function e326Load(){if(E326LOAD)return;E326LOAD=1;
 try{fetch('evo326.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){E326LOAD=2;if(j&&typeof j==='object')E326B=j;scrub326()})
  .catch(function(){E326LOAD=2})}catch(e){E326LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v326){
  allD().forEach(function(d){var i=MAIN326.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0200+i);M326KEY[k]={c:d.c,old:d.e};CEIDX[k]=1000+i;d.e=k;});
  var _ce326=cePic;
  var _w326=function(em,cls){var k=M326KEY[em];if(!k)return _ce326(em,cls);
   var h=m326Img(k.c,cls);if(h)return h;
   if(M326LOAD===2)return _ce326(k.old,cls);
   m326Load();return '<span class="m326" data-m326="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce326(k.old,cls)+'</span>';};
  _w326._v326=true;cePic=_w326;window.CEPIC=_w326;
 }
}catch(e){}
try{var _s326=document.createElement('style');_s326.textContent=
 '#sc .v326big img,#sc img.v326big{width:min(80vw,310px)!important;height:184px!important;object-fit:contain!important}'+
 '#sc .mini img{width:36px;height:36px;object-fit:contain;display:block;margin:0 auto}'+
 '#t0b .ceimg{width:100%;height:100%;object-fit:contain}'+
 '#sc .stage .it img.ceimg,#sc .stage .it img.inimg{object-fit:contain}';
 document.head.appendChild(_s326)}catch(e){}
function sceneEmoji326(){
 var sc=el('sc');if(!sc||sc.classList.contains('hide'))return;
 var fam={'👨':'爸','👩':'媽','👦':'哥','👧':'姐','🧒':'弟','👶':'妹','🏠':'家'};
 var icons={'🐈\u200D⬛':'_blackcat','🎱':'_blackball','🍆':'_eggplant'};
 var walker=document.createTreeWalker(sc,NodeFilter.SHOW_TEXT),nodes=[],n;
 while((n=walker.nextNode())){if(!n.parentElement.closest('.cepic,.inpic,.m326,.pic314,svg'))nodes.push(n)}
 var re=/\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}\uFE0F?)*/gu;
 nodes.forEach(function(node){
  if(!re.test(node.textContent)){re.lastIndex=0;return} re.lastIndex=0;
  var span=document.createElement('span');var changed=false;
  span.innerHTML=node.textContent.replace(re,function(em){
   if(em==='🟣'){changed=true;return '<span style="display:inline-block;width:.85em;height:.85em;border-radius:50%;background:#8e44ad;border:3px solid #5b2c6f;vertical-align:middle"></span>'}
   if(icons[em]){var u=b326src(E326B,icons[em]);if(u){changed=true;return '<img class="ceimg" src="'+u+'" alt="">'}e326Load();return em}
   if(fam[em]){changed=true;var h=m326Img(fam[em]);return h||('<span class="m326" data-m326="'+fam[em]+'" data-cls="ceimg">'+(window.ANYPIC?window.ANYPIC(em):em)+'</span>')}
   var a=window.ANYPIC?window.ANYPIC(em):em;if(a!==em)changed=true;return a;
  });
  if(changed)node.parentNode.replaceChild(span,node);
 });
 var stage=sc.querySelector('.stage');
 if(stage&&stage.querySelectorAll('.it').length===1){
  var it=stage.querySelector('.it');var img=it.querySelector('img');
  if(img)img.classList.add('v326big');else it.classList.add('v326big');
 }
}
function scrub326(){
 try{
  var c=(typeof cur!=='undefined'&&cur)?cur.c:null;
  var t2=el('t2k');if(t2&&c&&t2.textContent!==c)t2.textContent=c;
  document.querySelectorAll('#sc .in .pen,.tile .pen,#dc .pen').forEach(function(x){x.remove()});
  /* 六書術語全刪，保留故事同易明字句 */
  document.querySelectorAll('.chip').forEach(function(x){
   if(/^(指事|象形|會意|形聲|轉注|假借|Pictograph|Indicative|Compound|Phono-semantic|Borrowed)$/i.test(x.textContent.trim()))x.remove()});
  var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[],n;
  while((n=walker.nextNode())){if(/指事|象形|會意|形聲|轉注|假借|pictograph|phono-semantic|ideograph/i.test(n.textContent)&&!n.parentElement.closest('script,style'))nodes.push(n)}
  nodes.forEach(function(x){x.textContent=x.textContent
   .replace(/係會意字！/g,'係合埋變出嚟嘅！').replace(/是會意字！/g,'是合起來變出來的！')
   .replace(/係(象形|指事|形聲|假借)字，/g,'係').replace(/是(象形|指事|形聲|假借)字，/g,'是')
   .replace(/(象形|指事|會意|形聲|轉注|假借)字/g,'字')
   .replace(/指事|象形|會意|形聲|轉注|假借/g,'')
   .replace(/pictograph|phono-semantic|ideograph/gi,'')});
  /* 詞語只留一份英文：有細字英文就刪 decP 加嘅「· English」 */
  document.querySelectorAll('.wd').forEach(function(b){
   var sm=b.querySelector('small');if(!sm||!/[A-Za-z]{2,}/.test(sm.textContent))return;
   [].forEach.call(b.childNodes,function(x){
    if(x.nodeType===3)x.textContent=x.textContent.replace(/\s*·\s*.*$/,'')});
   var main=[].filter.call(b.childNodes,function(x){return x.nodeType===3}).map(function(x){return x.textContent}).join('');
   if(/[A-Za-z]{2,}/.test(main))sm.remove();
  });
  /* 象形第一格換啱圖 */
  if(c&&EVO326.indexOf(c)>=0){var u=b326src(E326B,c),t0=el('t0b');
   if(u&&t0&&t0.getAttribute('data-v326')!==c){t0.setAttribute('data-v326',c);
    t0.innerHTML='<img class="ceimg" src="'+u+'" alt="" style="width:100%;height:100%;object-fit:contain">'}
   else if(!E326LOAD)e326Load();
  }
  sceneEmoji326();
 }catch(e){}
}
try{if(typeof decP==='function'&&!decP._v326){var _dp326=decP;
 var _dw326=function(r){var x=_dp326.apply(this,arguments);scrub326();return x};
 _dw326._v326=true;decP=_dw326;}}catch(e){}
try{if(typeof open==='function'&&!open._v326){var _op326=open;
 var _ow326=function(i){var t0=el('t0b');if(t0)t0.removeAttribute('data-v326');
  var r=_op326.apply(this,arguments);scrub326();setTimeout(scrub326,220);return r};
 _ow326._v326=true;open=_ow326;}}catch(e){}
try{if(window.P308)window.P308._v326=function(){return {main:MAIN326,evo:EVO326,mainLoad:M326LOAD,evoLoad:E326LOAD,scrub:scrub326}}}catch(e){}
/* ===== v3.27 K2/K3 主圖60字（含A級「旁」；main327.json）。情境圖代符號/箭咀/孤立手勢，
   方位圈住目標；bundle 失敗 fallback 舊圖，唔空白。 ===== */
var MAIN327='上下左右小天地雨風花草米果星土石樹象紙飯蛋聽學校老師書筆你我他好愛朋友食飲玩看跑笑走門窗包麵肉菜瓜吃喝唱畫寫哭立鼻身面旁';
var M327B=null,M327LOAD=0,M327KEY={};
function m327Img(c,cls){var u=b326src(M327B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m327Load(){if(M327LOAD)return;M327LOAD=1;
 try{fetch('main327.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M327LOAD=2;if(j&&typeof j==='object')M327B=j;
   document.querySelectorAll('.m327[data-m327]').forEach(function(x){var h=m327Img(x.getAttribute('data-m327'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m327');if(h)x.innerHTML=h})}).catch(function(){M327LOAD=2})}catch(e){M327LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v327){
  allD().forEach(function(d){var i=MAIN327.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0300+i);M327KEY[k]={c:d.c,old:d.e};CEIDX[k]=1100+i;d.e=k;});
  var _ce327=cePic;
  var _w327=function(em,cls){var k=M327KEY[em];if(!k)return _ce327(em,cls);
   var h=m327Img(k.c,cls);if(h)return h;
   if(M327LOAD===2)return _ce327(k.old,cls);
   m327Load();return '<span class="m327" data-m327="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce327(k.old,cls)+'</span>';};
  _w327._v327=true;cePic=_w327;window.CEPIC=_w327;
 }
}catch(e){}
try{if(window.P308)window.P308._v327=function(){return {main:MAIN327,mainLoad:M327LOAD,has:function(c){return !!m327Img(c)}}}}catch(e){}
/* ===== v3.28 A級主圖60字（main328.json）。虛詞/副詞/介詞/時間/方位/量詞情境圖代符號手勢箭咀，
   方位圈住目標；CEIDX 1200+／E0400+ 唔撞 pic314(901+)/main326(1000+)/main327(1100+)，
   bundle 失敗 fallback 舊圖，唔空白。 ===== */
var MAIN328='的了嗎呢吧啊呀和與跟但是有沒不很太最真就在到從向把被給今明昨早晚午年時後裡外間邊東南西北連個次種樣半第零錯選圈比較同問答';
var M328B=null,M328LOAD=0,M328KEY={};
function m328Img(c,cls){var u=b326src(M328B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m328Load(){if(M328LOAD)return;M328LOAD=1;
 try{fetch('main328.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M328LOAD=2;if(j&&typeof j==='object')M328B=j;
   document.querySelectorAll('.m328[data-m328]').forEach(function(x){var h=m328Img(x.getAttribute('data-m328'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m328');if(h)x.innerHTML=h})}).catch(function(){M328LOAD=2})}catch(e){M328LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v328){
  allD().forEach(function(d){var i=MAIN328.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0400+i);M328KEY[k]={c:d.c,old:d.e};CEIDX[k]=1200+i;d.e=k;});
  var _ce328=cePic;
  var _w328=function(em,cls){var k=M328KEY[em];if(!k)return _ce328(em,cls);
   var h=m328Img(k.c,cls);if(h)return h;
   if(M328LOAD===2)return _ce328(k.old,cls);
   m328Load();return '<span class="m328" data-m328="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce328(k.old,cls)+'</span>';};
  _w328._v328=true;cePic=_w328;window.CEPIC=_w328;
 }
}catch(e){}
try{if(window.P308)window.P308._v328=function(){return {main:MAIN328,mainLoad:M328LOAD,has:function(c){return !!m328Img(c)}}}}catch(e){}

/* ===== v3.28 補版：動物賽跑英文齊五隻（Wing 2026-12-11 平板截圖）=====
   根因：賽跑（index 內 v2.90）本身有五隻英文名 AN[].en，但揀動物 nameOf()
   喺 EB=1 只出中文；之後全域 MutationObserver 行 decP()，PEN 得「小狗」
   一條（大小排序題譯文 puppy），貓貓／兔仔／小馬／龜龜冇條目，於是五隻
   得小狗有 gloss。進行中賽道冇動物名文字（得圖＋「你」），開始／回饋／
   衝刺／結果句子全部行賽跑自己嘅 T(zh,en)，五隻都齊；但 decP 會再俾
   「第 N / 5 題」加一份 .pen 英文，同 T() 嗰份重複。
   修法（唔加 PEN 全域條目，唔累其他頁）：只限賽跑範圍——decP 行完即拆走
   賽跑區所有 .pen（賽跑英文一律由自己 T() 出一份），揀動物名按掣嘅
   RACE290_pick(i) 編號重寫：EB=0 純中文、EB=1 中文＋英文（英文 span 放
   喺 .race290-pickname 入面，decP 既有「已有英文」檢查認到，唔會再加
   puppy）、EB=2 純英文。英文用賽跑 AN 原有 Kitty/Puppy/Bunny/Pony/Turtle。
   國語：中文名先經 c2m（五隻名實測不變），唔同 c2m observer 打架；內容
   一樣就唔掂 DOM，冇 observer 循環。包 RACE290_open 即時修，唔使等 150ms。 */
var RACE328=[['貓貓','Kitty'],['小狗','Puppy'],['兔仔','Bunny'],['小馬','Pony'],['龜龜','Turtle']];
function race328Fix(){
 try{
  var st=el('race290Stage');if(!st)return;
  [st,el('race290Sub'),el('race290Ctl'),document.querySelector('.race290-bar')].forEach(function(x){
   if(x)x.querySelectorAll('.pen').forEach(function(y){y.remove()})});
  var e=eb();
  st.querySelectorAll('.race290-pickbtn').forEach(function(b){
   var m=(b.getAttribute('onclick')||'').match(/RACE290_pick\((\d+)\)/);if(!m)return;
   var a=RACE328[+m[1]],n=b.querySelector('.race290-pickname');if(!a||!n)return;
   var zh=a[0];if(cmn()&&typeof c2m==='function')zh=c2m(zh);
   var h=e===2?a[1]:(e===1?zh+'<span class="race328en" style="display:block;color:var(--acc2);font-size:16px;font-weight:400;line-height:1.4">'+a[1]+'</span>':zh);
   if(n.innerHTML!==h)n.innerHTML=h;
  });
 }catch(e2){}
}
try{if(typeof decP==='function'&&!decP._v328b){var _dp328b=decP;
 var _dw328b=function(r){var x=_dp328b.apply(this,arguments);race328Fix();return x};
 _dw328b._v328b=true;decP=_dw328b;}}catch(e){}
try{if(typeof window.RACE290_open==='function'&&!window.RACE290_open._v328b){var _ro328b=window.RACE290_open;
 var _rw328b=function(){var x=_ro328b.apply(this,arguments);race328Fix();return x};
 _rw328b._v328b=true;window.RACE290_open=_rw328b;}}catch(e){}
try{if(window.P308)window.P308._v328b=function(){return {fix:race328Fix,names:RACE328}}}catch(e){}

/* ===== v3.29 A級主圖60字（main329.json）。情緒品格+量詞數字+季節天氣+想思考找幫助分讀說講，
   情境圖代 emoji/符號；CEIDX 1300+／E0500+ 唔撞之前批次，bundle 失敗 fallback 舊圖。 ===== */
var MAIN329='快樂生氣傷害怕驚喜歡謝乖壞美麗漂亮聰勤力懶惰誠實勇敢禮貌隻條張本支枝塊片雙對群排百千萬春夏秋冬雪冷熱想思考找幫助分讀說講';
var M329B=null,M329LOAD=0,M329KEY={};
function m329Img(c,cls){var u=b326src(M329B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m329Load(){if(M329LOAD)return;M329LOAD=1;
 try{fetch('main329.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M329LOAD=2;if(j&&typeof j==='object')M329B=j;
   document.querySelectorAll('.m329[data-m329]').forEach(function(x){var h=m329Img(x.getAttribute('data-m329'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m329');if(h)x.innerHTML=h})}).catch(function(){M329LOAD=2})}catch(e){M329LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v329){
  allD().forEach(function(d){var i=MAIN329.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0500+i);M329KEY[k]={c:d.c,old:d.e};CEIDX[k]=1300+i;d.e=k;});
  var _ce329=cePic;
  var _w329=function(em,cls){var k=M329KEY[em];if(!k)return _ce329(em,cls);
   var h=m329Img(k.c,cls);if(h)return h;
   if(M329LOAD===2)return _ce329(k.old,cls);
   m329Load();return '<span class="m329" data-m329="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce329(k.old,cls)+'</span>';};
  _w329._v329=true;cePic=_w329;window.CEPIC=_w329;
 }
}catch(e){}
try{if(window.P308)window.P308._v329=function(){return {main:MAIN329,mainLoad:M329LOAD,has:function(c){return !!m329Img(c)}}}}catch(e){}

/* ===== v3.29 小修復 =====
   ① 描線完成頁 EB2 中文：index 既有 PRE regex /^(.+)全部完成！$/ 要 PEN 有嗰個名先譯，
      PEN 得「🖍️ 描線」冇「描線」，所以「描線全部完成！」原封不動；完成語音「好叻呀，
      全部完成！」亦冇譯文。補兩條 PEN（描線其他出現位係「🖍️ 描線」成粒掣，唔受影響）。
   ② 普通話賽跑「贏了了」：c2m 先 咗→了、再 啦（句尾）→了，「你贏咗啦！」變「你贏了了！」。
      包 c2m 收尾：句尾標點前嘅「了了」摺返一個（唔掂「了解了」呢類中間字）。 */
try{if(typeof PEN!=='undefined'){PEN['描線']='Trace lines';PEN['好叻呀，全部完成！']='Well done, all done!'}}catch(e){}
try{if(typeof c2m==='function'&&!c2m._v329){var _c2m329=c2m;
 var _cw329=function(t){var x=_c2m329(t);return typeof x==='string'?x.replace(/了了(?=[！。？；，、）】」』\s]|$)/g,'了'):x};
 _cw329._v329=true;c2m=_cw329;window.c2m=_cw329;}}catch(e){}

/* ===== v3.30 A級主圖最後58字（main330.json）。學習動作+學校地點+交通衣物+親屬，
   情境圖代 emoji/符號，裁切按真格線；CEIDX 1400+/E0600+ 唔撞之前批次，bundle 失敗 fallback 舊圖。A級做晒。 ===== */
var MAIN330='填塗剪貼摺數算享守規矩班級課堂功操場公園醫院警察消防超市圖館巴士鐵衣鞋襪帽褲衫燈電字文兒童海河路街船飛機爺婆伯叔姑姨';
var M330B=null,M330LOAD=0,M330KEY={};
function m330Img(c,cls){var u=b326src(M330B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m330Load(){if(M330LOAD)return;M330LOAD=1;
 try{fetch('main330.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M330LOAD=2;if(j&&typeof j==='object')M330B=j;
   document.querySelectorAll('.m330[data-m330]').forEach(function(x){var h=m330Img(x.getAttribute('data-m330'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m330');if(h)x.innerHTML=h})}).catch(function(){M330LOAD=2})}catch(e){M330LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v330){
  allD().forEach(function(d){var i=MAIN330.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0600+i);M330KEY[k]={c:d.c,old:d.e};CEIDX[k]=1400+i;d.e=k;});
  var _ce330=cePic;
  var _w330=function(em,cls){var k=M330KEY[em];if(!k)return _ce330(em,cls);
   var h=m330Img(k.c,cls);if(h)return h;
   if(M330LOAD===2)return _ce330(k.old,cls);
   m330Load();return '<span class="m330" data-m330="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce330(k.old,cls)+'</span>';};
  _w330._v330=true;cePic=_w330;window.CEPIC=_w330;
 }
}catch(e){}
try{if(window.P308)window.P308._v330=function(){return {main:MAIN330,mainLoad:M330LOAD,has:function(c){return !!m330Img(c)}}}}catch(e){}

/* ===== v3.31 P1主圖第一批60字（main331.json）。符號/箭咀/勾問號/孤立手/圖文不符優先，
   照例句情境圖，目標橙紅圈，裁切按真格線；CEIDX 1500+/E0700+ 唔撞之前批次，bundle 失敗 fallback 舊圖。 ===== */
var MAIN331='們牠寶己睛肚自交空首暖棉低作來做停工打拉捲推摸收用哪應聲見許該誰圓夢情直長久先兩再又只常方更期格每終線除事候像可怎於這麼';
var M331B=null,M331LOAD=0,M331KEY={};
function m331Img(c,cls){var u=b326src(M331B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m331Load(){if(M331LOAD)return;M331LOAD=1;
 try{fetch('main331.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M331LOAD=2;if(j&&typeof j==='object')M331B=j;
   document.querySelectorAll('.m331[data-m331]').forEach(function(x){var h=m331Img(x.getAttribute('data-m331'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m331');if(h)x.innerHTML=h})}).catch(function(){M331LOAD=2})}catch(e){M331LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v331){
  allD().forEach(function(d){var i=MAIN331.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0700+i);M331KEY[k]={c:d.c,old:d.e};CEIDX[k]=1500+i;d.e=k;});
  var _ce331=cePic;
  var _w331=function(em,cls){var k=M331KEY[em];if(!k)return _ce331(em,cls);
   var h=m331Img(k.c,cls);if(h)return h;
   if(M331LOAD===2)return _ce331(k.old,cls);
   m331Load();return '<span class="m331" data-m331="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce331(k.old,cls)+'</span>';};
  _w331._v331=true;cePic=_w331;window.CEPIC=_w331;
 }
}catch(e){}
try{if(window.P308)window.P308._v331=function(){return {main:MAIN331,mainLoad:M331LOAD,has:function(c){return !!m331Img(c)}}}}catch(e){}

/* ===== v3.32 P1主圖第二批60字（main332.json）。符號/箭咀/勾問號/孤立手/圖文不符優先，
   照例句情境圖，目標橙紅圈，裁切按真格線；CEIDX 1600+/E0800+ 唔撞之前批次，bundle 失敗 fallback 舊圖。 ===== */
var MAIN332='為話計願安泥金去帶拍放滾著躲迎追呵哇哈恭歌祝認請音慢新淨細趣輕雅靜高鬧件卡影得成會要變主客國池色倒吹扮過還陪戲遊旅穿出送';
var M332B=null,M332LOAD=0,M332KEY={};
function m332Img(c,cls){var u=b326src(M332B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m332Load(){if(M332LOAD)return;M332LOAD=1;
 try{fetch('main332.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M332LOAD=2;if(j&&typeof j==='object')M332B=j;
   document.querySelectorAll('.m332[data-m332]').forEach(function(x){var h=m332Img(x.getAttribute('data-m332'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m332');if(h)x.innerHTML=h})}).catch(function(){M332LOAD=2})}catch(e){M332LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v332){
  allD().forEach(function(d){var i=MAIN332.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0800+i);M332KEY[k]={c:d.c,old:d.e};CEIDX[k]=1600+i;d.e=k;});
  var _ce332=cePic;
  var _w332=function(em,cls){var k=M332KEY[em];if(!k)return _ce332(em,cls);
   var h=m332Img(k.c,cls);if(h)return h;
   if(M332LOAD===2)return _ce332(k.old,cls);
   m332Load();return '<span class="m332" data-m332="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce332(k.old,cls)+'</span>';};
  _w332._v332=true;cePic=_w332;window.CEPIC=_w332;
 }
}catch(e){}
try{if(window.P308)window.P308._v332=function(){return {main:MAIN332,mainLoad:M332LOAD,has:function(c){return !!m332Img(c)}}}}catch(e){}

/* ===== v3.33 P1主圖最後59字（v174 起 main390.json，丫叉換圖；原 main333，P1做晒）。符號/箭咀/勾問號/孤立手/圖文不符優先，
   照例句情境圖，目標橙紅圈，裁切按真格線；CEIDX 1700+/E0900+ 唔撞之前批次，bundle 失敗 fallback 舊圖。 ===== */
var MAIN333='丫奶娃子孩王袍住城堡巷房光彩斑晶朵林沙泡浪滴羽葉虹蜂蜜蝴蝶蟲貝閃陽雀雷鵝刷回掃洗游炒煮爬舞行起躺念堆杯顆故毛箏糖茶原道';
var M333B=null,M333LOAD=0,M333KEY={};
function m333Img(c,cls){var u=b326src(M333B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m333Load(){if(M333LOAD)return;M333LOAD=1;
 try{fetch('main390.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M333LOAD=2;if(j&&typeof j==='object')M333B=j;
   document.querySelectorAll('.m333[data-m333]').forEach(function(x){var h=m333Img(x.getAttribute('data-m333'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m333');if(h)x.innerHTML=h})}).catch(function(){M333LOAD=2})}catch(e){M333LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v333){
  allD().forEach(function(d){var i=MAIN333.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0900+i);M333KEY[k]={c:d.c,old:d.e};CEIDX[k]=1700+i;d.e=k;});
  var _ce333=cePic;
  var _w333=function(em,cls){var k=M333KEY[em];if(!k)return _ce333(em,cls);
   var h=m333Img(k.c,cls);if(h)return h;
   if(M333LOAD===2)return _ce333(k.old,cls);
   m333Load();return '<span class="m333" data-m333="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce333(k.old,cls)+'</span>';};
  _w333._v333=true;cePic=_w333;window.CEPIC=_w333;
 }
}catch(e){}
try{if(window.P308)window.P308._v333=function(){return {main:MAIN333,mainLoad:M333LOAD,has:function(c){return !!m333Img(c)}}}}catch(e){}
/* ===== v3.34 P2主圖第一批60字（main334.json）。符號/箭咀/勾問號/孤立手/圖文不符優先，
   照例句情境圖，目標橙紅圈，裁切按真格線；CEIDX 1800+/E0A00+ 唔撞之前批次，bundle 失敗 fallback 舊圖。 ===== */
var MAIN334='因忙接遠底如難嘴涼元以怪根渴座忘現傳胖季而累抓近角其討腿滿度所等發苦站假換趕灰餓然望指暗位動轉臂強量叫進淡洋飽待搖粗形伸';
var M334B=null,M334LOAD=0,M334KEY={};
function m334Img(c,cls){var u=b326src(M334B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m334Load(){if(M334LOAD)return;M334LOAD=1;
 try{fetch('main334.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M334LOAD=2;if(j&&typeof j==='object')M334B=j;
   document.querySelectorAll('.m334[data-m334]').forEach(function(x){var h=m334Img(x.getAttribute('data-m334'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m334');if(h)x.innerHTML=h})}).catch(function(){M334LOAD=2})}catch(e){M334LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v334){
  allD().forEach(function(d){var i=MAIN334.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0A00+i);M334KEY[k]={c:d.c,old:d.e};CEIDX[k]=1800+i;d.e=k;});
  var _ce334=cePic;
  var _w334=function(em,cls){var k=M334KEY[em];if(!k)return _ce334(em,cls);
   var h=m334Img(k.c,cls);if(h)return h;
   if(M334LOAD===2)return _ce334(k.old,cls);
   m334Load();return '<span class="m334" data-m334="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce334(k.old,cls)+'</span>';};
  _w334._v334=true;cePic=_w334;window.CEPIC=_w334;
 }
}catch(e){}
try{if(window.P308)window.P308._v334=function(){return {main:MAIN334,mainLoad:M334LOAD,has:function(c){return !!m334Img(c)}}}}catch(e){}
/* ===== v3.35 P2剩45+P3頭15主圖60字（main335.json）。照例句情境圖，真格線裁切；CEIDX 1900+/E0B00+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN335='臉髮皮教買照抱吐掛採運病服甜冰寒錢瓶籃牆屋室袋貨針鼓竹鍋餅裙銀村鄉島桃梨蕉熊猴鼠洞波森棵夜舌膀汗體顏軍皇居甲司者帝娘告訴';
var M335B=null,M335LOAD=0,M335KEY={};
function m335Img(c,cls){var u=b326src(M335B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m335Load(){if(M335LOAD)return;M335LOAD=1;
 try{fetch('main335.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M335LOAD=2;if(j&&typeof j==='object')M335B=j;
   document.querySelectorAll('.m335[data-m335]').forEach(function(x){var h=m335Img(x.getAttribute('data-m335'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m335');if(h)x.innerHTML=h})}).catch(function(){M335LOAD=2})}catch(e){M335LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v335){
  allD().forEach(function(d){var i=MAIN335.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0B00+i);M335KEY[k]={c:d.c,old:d.e};CEIDX[k]=1900+i;d.e=k;});
  var _ce335=cePic;
  var _w335=function(em,cls){var k=M335KEY[em];if(!k)return _ce335(em,cls);
   var h=m335Img(k.c,cls);if(h)return h;
   if(M335LOAD===2)return _ce335(k.old,cls);
   m335Load();return '<span class="m335" data-m335="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce335(k.old,cls)+'</span>';};
  _w335._v335=true;cePic=_w335;window.CEPIC=_w335;
 }
}catch(e){}
try{if(window.P308)window.P308._v335=function(){return {main:MAIN335,mainLoad:M335LOAD,has:function(c){return !!m335Img(c)}}}}catch(e){}
/* ===== v3.36 P3主圖60字（main336.json）。照例句情境圖，真格線裁切；CEIDX 2000+/E0C00+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN336='識猜探捧捕牽嚇借划沖往夾睜啄呼醒聚步賞表散並協參冒充固差急妙尖巨棒特幸險緊貪欣良愉微辛無容堅桶鉛塘圍品裳臺翅烏窩茄番芒粉';
var M336B=null,M336LOAD=0,M336KEY={};
function m336Img(c,cls){var u=b326src(M336B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m336Load(){if(M336LOAD)return;M336LOAD=1;
 try{fetch('main336.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M336LOAD=2;if(j&&typeof j==='object')M336B=j;
   document.querySelectorAll('.m336[data-m336]').forEach(function(x){var h=m336Img(x.getAttribute('data-m336'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m336');if(h)x.innerHTML=h})}).catch(function(){M336LOAD=2})}catch(e){M336LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v336){
  allD().forEach(function(d){var i=MAIN336.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0C00+i);M336KEY[k]={c:d.c,old:d.e};CEIDX[k]=2000+i;d.e=k;});
  var _ce336=cePic;
  var _w336=function(em,cls){var k=M336KEY[em];if(!k)return _ce336(em,cls);
   var h=m336Img(k.c,cls);if(h)return h;
   if(M336LOAD===2)return _ce336(k.old,cls);
   m336Load();return '<span class="m336" data-m336="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce336(k.old,cls)+'</span>';};
  _w336._v336=true;cePic=_w336;window.CEPIC=_w336;
 }
}catch(e){}
try{if(window.P308)window.P308._v336=function(){return {main:MAIN336,mainLoad:M336LOAD,has:function(c){return !!m336Img(c)}}}}catch(e){}
/* ===== v3.37 P3剩28+P4頭32主圖60字（main337.json）。照例句情境圖，真格線裁切；CEIDX 2100+/E0D00+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN337='朝些幾共剛刻暑節全單將能信合定意法活物相團此之及且希突紀肩掌親阿祖兄名漁煎踮跨沿飄忍輪切裝踢踩跌抬拆撞釣澡蓋野覺關練離救';
var M337B=null,M337LOAD=0,M337KEY={};
function m337Img(c,cls){var u=b326src(M337B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m337Load(){if(M337LOAD)return;M337LOAD=1;
 try{fetch('main337.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M337LOAD=2;if(j&&typeof j==='object')M337B=j;
   document.querySelectorAll('.m337[data-m337]').forEach(function(x){var h=m337Img(x.getAttribute('data-m337'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m337');if(h)x.innerHTML=h})}).catch(function(){M337LOAD=2})}catch(e){M337LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v337){
  allD().forEach(function(d){var i=MAIN337.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0D00+i);M337KEY[k]={c:d.c,old:d.e};CEIDX[k]=2100+i;d.e=k;});
  var _ce337=cePic;
  var _w337=function(em,cls){var k=M337KEY[em];if(!k)return _ce337(em,cls);
   var h=m337Img(k.c,cls);if(h)return h;
   if(M337LOAD===2)return _ce337(k.old,cls);
   m337Load();return '<span class="m337" data-m337="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce337(k.old,cls)+'</span>';};
  _w337._v337=true;cePic=_w337;window.CEPIC=_w337;
 }
}catch(e){}
try{if(window.P308)window.P308._v337=function(){return {main:MAIN337,mainLoad:M337LOAD,has:function(c){return !!m337Img(c)}}}}catch(e){}
/* ===== v3.38 P4主圖60字（main338.json）。照例句情境圖，真格線裁切；CEIDX 2160+/E0E00+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN338='描拜拖鋪乾悄惜沉透簡舒軟硬壯酸痛味鮮傘椅盆布具餐糕豆煙鏡景店報區塑戶舟虎蛇鹿狐鴉苗柳岸露植夕菇世界各約永已經當歲興互反雖';
var M338B=null,M338LOAD=0,M338KEY={};
function m338Img(c,cls){var u=b326src(M338B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m338Load(){if(M338LOAD)return;M338LOAD=1;
 try{fetch('main338.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M338LOAD=2;if(j&&typeof j==='object')M338B=j;
   document.querySelectorAll('.m338[data-m338]').forEach(function(x){var h=m338Img(x.getAttribute('data-m338'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m338');if(h)x.innerHTML=h})}).catch(function(){M338LOAD=2})}catch(e){M338LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v338){
  allD().forEach(function(d){var i=MAIN338.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0E00+i);M338KEY[k]={c:d.c,old:d.e};CEIDX[k]=2160+i;d.e=k;});
  var _ce338=cePic;
  var _w338=function(em,cls){var k=M338KEY[em];if(!k)return _ce338(em,cls);
   var h=m338Img(k.c,cls);if(h)return h;
   if(M338LOAD===2)return _ce338(k.old,cls);
   m338Load();return '<span class="m338" data-m338="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce338(k.old,cls)+'</span>';};
  _w338._v338=true;cePic=_w338;window.CEPIC=_w338;
 }
}catch(e){}
try{if(window.P308)window.P308._v338=function(){return {main:MAIN338,mainLoad:M338LOAD,has:function(c){return !!m338Img(c)}}}}catch(e){}
/* ===== v3.39 P4剩14+P5頭46主圖60字（main339.json）。照例句情境圖，真格線裁切；CEIDX 2220+/E0F00+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN339='題辦處越流部顧讓必非別語感謠女夫仔仙史民匠臣兵男鬼員副李杜倫徐令免求決使律派准妒忌志狂恍盼恩悅悟虔吞吵咪唉伐努扶改刺取披';
var M339B=null,M339LOAD=0,M339KEY={};
function m339Img(c,cls){var u=b326src(M339B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m339Load(){if(M339LOAD)return;M339LOAD=1;
 try{fetch('main339.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M339LOAD=2;if(j&&typeof j==='object')M339B=j;
   document.querySelectorAll('.m339[data-m339]').forEach(function(x){var h=m339Img(x.getAttribute('data-m339'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m339');if(h)x.innerHTML=h})}).catch(function(){M339LOAD=2})}catch(e){M339LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v339){
  allD().forEach(function(d){var i=MAIN339.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0F00+i);M339KEY[k]={c:d.c,old:d.e};CEIDX[k]=2220+i;d.e=k;});
  var _ce339=cePic;
  var _w339=function(em,cls){var k=M339KEY[em];if(!k)return _ce339(em,cls);
   var h=m339Img(k.c,cls);if(h)return h;
   if(M339LOAD===2)return _ce339(k.old,cls);
   m339Load();return '<span class="m339" data-m339="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce339(k.old,cls)+'</span>';};
  _w339._v339=true;cePic=_w339;window.CEPIC=_w339;
 }
}catch(e){}
try{if(window.P308)window.P308._v339=function(){return {main:MAIN339,mainLoad:M339LOAD,has:function(c){return !!m339Img(c)}}}}catch(e){}
/* ===== v3.40 P5主圖60字（main340.json）。照例句情境圖，真格線裁切；CEIDX 2280+/E0F3C+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN340='拾持挖砍射入失趴迷退逃展通速陷式例建型料案造付利券負值商夠尺斧糾紗紛里附坡垂岩岬陡宮桐陸股育肺央由似列初周或卻段平危威枯';
var M340B=null,M340LOAD=0,M340KEY={};
function m340Img(c,cls){var u=b326src(M340B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m340Load(){if(M340LOAD)return;M340LOAD=1;
 try{fetch('main340.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M340LOAD=2;if(j&&typeof j==='object')M340B=j;
   document.querySelectorAll('.m340[data-m340]').forEach(function(x){var h=m340Img(x.getAttribute('data-m340'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m340');if(h)x.innerHTML=h})}).catch(function(){M340LOAD=2})}catch(e){M340LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v340){
  allD().forEach(function(d){var i=MAIN340.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0F3C+i);M340KEY[k]={c:d.c,old:d.e};CEIDX[k]=2280+i;d.e=k;});
  var _ce340=cePic;
  var _w340=function(em,cls){var k=M340KEY[em];if(!k)return _ce340(em,cls);
   var h=m340Img(k.c,cls);if(h)return h;
   if(M340LOAD===2)return _ce340(k.old,cls);
   m340Load();return '<span class="m340" data-m340="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce340(k.old,cls)+'</span>';};
  _w340._v340=true;cePic=_w340;window.CEPIC=_w340;
 }
}catch(e){}
try{if(window.P308)window.P308._v340=function(){return {main:MAIN340,mainLoad:M340LOAD,has:function(c){return !!m340Img(c)}}}}catch(e){}
/* ===== v3.41 P5/P6主圖60字（main341.json）。照例句情境圖，真格線裁切；CEIDX 2340+/E0F78+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN341='染柔毒祕破技便保留娶頂腦膚婦族訝訣訪設詞論議護聊喊嘆嚼琅智惱愁慧慶憶懷措揉提揚損撲棄整敗敵暴欺割製築雕結絡統網綻綿編縫總';
var M341B=null,M341LOAD=0,M341KEY={};
function m341Img(c,cls){var u=b326src(M341B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m341Load(){if(M341LOAD)return;M341LOAD=1;
 try{fetch('main341.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M341LOAD=2;if(j&&typeof j==='object')M341B=j;
   document.querySelectorAll('.m341[data-m341]').forEach(function(x){var h=m341Img(x.getAttribute('data-m341'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m341');if(h)x.innerHTML=h})}).catch(function(){M341LOAD=2})}catch(e){M341LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v341){
  allD().forEach(function(d){var i=MAIN341.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0F78+i);M341KEY[k]={c:d.c,old:d.e};CEIDX[k]=2340+i;d.e=k;});
  var _ce341=cePic;
  var _w341=function(em,cls){var k=M341KEY[em];if(!k)return _ce341(em,cls);
   var h=m341Img(k.c,cls);if(h)return h;
   if(M341LOAD===2)return _ce341(k.old,cls);
   m341Load();return '<span class="m341" data-m341="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce341(k.old,cls)+'</span>';};
  _w341._v341=true;cePic=_w341;window.CEPIC=_w341;
 }
}catch(e){}
try{if(window.P308)window.P308._v341=function(){return {main:MAIN341,mainLoad:M341LOAD,has:function(c){return !!m341Img(c)}}}}catch(e){}
/* ===== v3.42 P6主圖60字（main342.json）。照例句情境圖，真格線裁切；CEIDX 2400+/E0FB4+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN342='繞翔隨遇載蹈液溼漠漫漸潤灑灣梢麻蒼瓣穫槍模標鋒鑽毫貴費資質產習類專理章術程解疑瞭觀善密盛嫩複糟黏爛晨隆障鎮幅幕寬層耀順態';
var M342B=null,M342LOAD=0,M342KEY={};
function m342Img(c,cls){var u=b326src(M342B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m342Load(){if(M342LOAD)return;M342LOAD=1;
 try{fetch('main342.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M342LOAD=2;if(j&&typeof j==='object')M342B=j;
   document.querySelectorAll('.m342[data-m342]').forEach(function(x){var h=m342Img(x.getAttribute('data-m342'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m342');if(h)x.innerHTML=h})}).catch(function(){M342LOAD=2})}catch(e){M342LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v342){
  allD().forEach(function(d){var i=MAIN342.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0FB4+i);M342KEY[k]={c:d.c,old:d.e};CEIDX[k]=2400+i;d.e=k;});
  var _ce342=cePic;
  var _w342=function(em,cls){var k=M342KEY[em];if(!k)return _ce342(em,cls);
   var h=m342Img(k.c,cls);if(h)return h;
   if(M342LOAD===2)return _ce342(k.old,cls);
   m342Load();return '<span class="m342" data-m342="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce342(k.old,cls)+'</span>';};
  _w342._v342=true;cePic=_w342;window.CEPIC=_w342;
 }
}catch(e){}
try{if(window.P308)window.P308._v342=function(){return {main:MAIN342,mainLoad:M342LOAD,has:function(c){return !!m342Img(c)}}}}catch(e){}
/* ===== v3.43 P6P7主圖60字（main343.json）。照例句情境圖，真格線裁切；CEIDX 2460+/E0FF0+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN343='準愈竟佛吳妻姆娥尼母健肢眨背倍束丈寸串均秒津旱川災谷峰峽氧汁治沾泣注泳浮投拋拌招拭捐引甩封艾芝芬芳苔荒材玉郁革昂姿孤彼忽';
var M343B=null,M343LOAD=0,M343KEY={};
function m343Img(c,cls){var u=b326src(M343B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m343Load(){if(M343LOAD)return;M343LOAD=1;
 try{fetch('main343.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M343LOAD=2;if(j&&typeof j==='object')M343B=j;
   document.querySelectorAll('.m343[data-m343]').forEach(function(x){var h=m343Img(x.getAttribute('data-m343'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m343');if(h)x.innerHTML=h})}).catch(function(){M343LOAD=2})}catch(e){M343LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v343){
  allD().forEach(function(d){var i=MAIN343.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE0FF0+i);M343KEY[k]={c:d.c,old:d.e};CEIDX[k]=2460+i;d.e=k;});
  var _ce343=cePic;
  var _w343=function(em,cls){var k=M343KEY[em];if(!k)return _ce343(em,cls);
   var h=m343Img(k.c,cls);if(h)return h;
   if(M343LOAD===2)return _ce343(k.old,cls);
   m343Load();return '<span class="m343" data-m343="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce343(k.old,cls)+'</span>';};
  _w343._v343=true;cePic=_w343;window.CEPIC=_w343;
 }
}catch(e){}
try{if(window.P308)window.P308._v343=function(){return {main:MAIN343,mainLoad:M343LOAD,has:function(c){return !!m343Img(c)}}}}catch(e){}
/* ===== v3.44 P7P8主圖60字（main344.json）。照例句情境圖，真格線裁切；CEIDX 2520+/E102C+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN344='爭厚吉咒咖哩言朗砰查映示究研命社京奉版則介依內阻迫仍代何未否至尚既甚易幻巧困耐狹修秀宣勾弧扁扇烙泰陀埃捨掀掉掏插揮搓搭搗';
var M344B=null,M344LOAD=0,M344KEY={};
function m344Img(c,cls){var u=b326src(M344B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m344Load(){if(M344LOAD)return;M344LOAD=1;
 try{fetch('main344.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M344LOAD=2;if(j&&typeof j==='object')M344B=j;
   document.querySelectorAll('.m344[data-m344]').forEach(function(x){var h=m344Img(x.getAttribute('data-m344'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m344');if(h)x.innerHTML=h})}).catch(function(){M344LOAD=2})}catch(e){M344LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v344){
  allD().forEach(function(d){var i=MAIN344.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE102C+i);M344KEY[k]={c:d.c,old:d.e};CEIDX[k]=2520+i;d.e=k;});
  var _ce344=cePic;
  var _w344=function(em,cls){var k=M344KEY[em];if(!k)return _ce344(em,cls);
   var h=m344Img(k.c,cls);if(h)return h;
   if(M344LOAD===2)return _ce344(k.old,cls);
   m344Load();return '<span class="m344" data-m344="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce344(k.old,cls)+'</span>';};
  _w344._v344=true;cePic=_w344;window.CEPIC=_w344;
 }
}catch(e){}
try{if(window.P308)window.P308._v344=function(){return {main:MAIN344,mainLoad:M344LOAD,has:function(c){return !!m344Img(c)}}}}catch(e){}
/* ===== v3.45 P8主圖60字（main345.json）。照例句情境圖，真格線裁切；CEIDX 2580+/E1068+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN345='敲勒訊訓試喚喧喻嘖號逛遍達遙遨移旋登跡淚臭視趾膜偕翁陳眾嫦瑪租稱業富財配敏惡愧慚煩深淺測湯滑溜晴蒸菠華蓓粒麥梳盒匙缽艇箍';
var M345B=null,M345LOAD=0,M345KEY={};
function m345Img(c,cls){var u=b326src(M345B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m345Load(){if(M345LOAD)return;M345LOAD=1;
 try{fetch('main345.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M345LOAD=2;if(j&&typeof j==='object')M345B=j;
   document.querySelectorAll('.m345[data-m345]').forEach(function(x){var h=m345Img(x.getAttribute('data-m345'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m345');if(h)x.innerHTML=h})}).catch(function(){M345LOAD=2})}catch(e){M345LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v345){
  allD().forEach(function(d){var i=MAIN345.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE1068+i);M345KEY[k]={c:d.c,old:d.e};CEIDX[k]=2580+i;d.e=k;});
  var _ce345=cePic;
  var _w345=function(em,cls){var k=M345KEY[em];if(!k)return _ce345(em,cls);
   var h=m345Img(k.c,cls);if(h)return h;
   if(M345LOAD===2)return _ce345(k.old,cls);
   m345Load();return '<span class="m345" data-m345="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce345(k.old,cls)+'</span>';};
  _w345._v345=true;cePic=_w345;window.CEPIC=_w345;
 }
}catch(e){}
try{if(window.P308)window.P308._v345=function(){return {main:MAIN345,mainLoad:M345LOAD,has:function(c){return !!m345Img(c)}}}}catch(e){}
/* ===== v3.45補版：字卡主圖靜止（Wing 截圖「國」）。只停 #sc 字卡場景嘅上下彈 a-hop 同單張主圖動畫；慶祝彩帶 .bp、數字 pop 等其他動畫唔郁。 ===== */
try{var _s345b=document.createElement('style');_s345b.textContent=
 '#sc .stage .a-hop{animation:none!important}'+
 '#sc .stage .it:has(.v326big),#sc .stage .it:has(.v326big) .mid,#sc .stage .it:has(.v326big) .in{animation:none!important;opacity:1!important}';
 document.head.appendChild(_s345b)}catch(e){}
/* ===== v3.46 P8剩36+P9頭24主圖60字（main346.json）。照例句情境圖，真格線裁切；CEIDX 2640+/E10A4+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN346='宿塔境署窪窄缺皎暢瘦致般勢禁義聖榮寧康凱壽偷盜盡耗絆絕備催構啟僅嘗斯曾際駝駱蹼蝸螺鷹適遷遲遺邀邁攀蹦躍漿潔潛潮濃濟酵醋醬';
var M346B=null,M346LOAD=0,M346KEY={};
function m346Img(c,cls){var u=b326src(M346B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m346Load(){if(M346LOAD)return;M346LOAD=1;
 try{fetch('main346.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M346LOAD=2;if(j&&typeof j==='object')M346B=j;
   document.querySelectorAll('.m346[data-m346]').forEach(function(x){var h=m346Img(x.getAttribute('data-m346'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m346');if(h)x.innerHTML=h})}).catch(function(){M346LOAD=2})}catch(e){M346LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v346){
  allD().forEach(function(d){var i=MAIN346.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE10A4+i);M346KEY[k]={c:d.c,old:d.e};CEIDX[k]=2640+i;d.e=k;});
  var _ce346=cePic;
  var _w346=function(em,cls){var k=M346KEY[em];if(!k)return _ce346(em,cls);
   var h=m346Img(k.c,cls);if(h)return h;
   if(M346LOAD===2)return _ce346(k.old,cls);
   m346Load();return '<span class="m346" data-m346="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce346(k.old,cls)+'</span>';};
  _w346._v346=true;cePic=_w346;window.CEPIC=_w346;
 }
}catch(e){}
try{if(window.P308)window.P308._v346=function(){return {main:MAIN346,mainLoad:M346LOAD,has:function(c){return !!m346Img(c)}}}}catch(e){}
/* ===== v3.47 P9主圖60字（main347.json）。照例句情境圖，真格線裁切；CEIDX 2700+/E10E0+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN347='橘熟稻糧鹹蕾薄藥蘆蘿灘震霜嶺叢廟廣樓橋壁磚錶鍵鎚鎖鐘鑰艘皺療瞧瞬癢饑髒調謎讚響慮憑憾獨優勵豪領穆羅繁繼齊億暫曉臨舊賣輸獻';
var M347B=null,M347LOAD=0,M347KEY={};
function m347Img(c,cls){var u=b326src(M347B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m347Load(){if(M347LOAD)return;M347LOAD=1;
 try{fetch('main347.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M347LOAD=2;if(j&&typeof j==='object')M347B=j;
   document.querySelectorAll('.m347[data-m347]').forEach(function(x){var h=m347Img(x.getAttribute('data-m347'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m347');if(h)x.innerHTML=h})}).catch(function(){M347LOAD=2})}catch(e){M347LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v347){
  allD().forEach(function(d){var i=MAIN347.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE10E0+i);M347KEY[k]={c:d.c,old:d.e};CEIDX[k]=2700+i;d.e=k;});
  var _ce347=cePic;
  var _w347=function(em,cls){var k=M347KEY[em];if(!k)return _ce347(em,cls);
   var h=m347Img(k.c,cls);if(h)return h;
   if(M347LOAD===2)return _ce347(k.old,cls);
   m347Load();return '<span class="m347" data-m347="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce347(k.old,cls)+'</span>';};
  _w347._v347=true;cePic=_w347;window.CEPIC=_w347;
 }
}catch(e){}
try{if(window.P308)window.P308._v347=function(){return {main:MAIN347,mainLoad:M347LOAD,has:function(c){return !!m347Img(c)}}}}catch(e){}
/* ===== v3.48 P9P10主圖60字（main348.json）。照例句情境圖，真格線裁切；CEIDX 2760+/E111C+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN348='籍擋攜彈磨舉壓翻緣緩繩繪繽酷龐厲窮雜彎靈驗衛嚮環鬱父幼犯亡孔死臼血疤托扯抖抗折抵抹拼挑攻叮吁吟含吶吼咀咚咳奏汐汙江汽沼洪';
var M348B=null,M348LOAD=0,M348KEY={};
function m348Img(c,cls){var u=b326src(M348B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m348Load(){if(M348LOAD)return;M348LOAD=1;
 try{fetch('main348.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M348LOAD=2;if(j&&typeof j==='object')M348B=j;
   document.querySelectorAll('.m348[data-m348]').forEach(function(x){var h=m348Img(x.getAttribute('data-m348'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m348');if(h)x.innerHTML=h})}).catch(function(){M348LOAD=2})}catch(e){M348LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v348){
  allD().forEach(function(d){var i=MAIN348.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE111C+i);M348KEY[k]={c:d.c,old:d.e};CEIDX[k]=2760+i;d.e=k;});
  var _ce348=cePic;
  var _w348=function(em,cls){var k=M348KEY[em];if(!k)return _ce348(em,cls);
   var h=m348Img(k.c,cls);if(h)return h;
   if(M348LOAD===2)return _ce348(k.old,cls);
   m348Load();return '<span class="m348" data-m348="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce348(k.old,cls)+'</span>';};
  _w348._v348=true;cePic=_w348;window.CEPIC=_w348;
 }
}catch(e){}
try{if(window.P308)window.P308._v348=function(){return {main:MAIN348,mainLoad:M348LOAD,has:function(c){return !!m348Img(c)}}}}catch(e){}
/* ===== v3.49 P10主圖60字（main349.json）。照例句情境圖，真格線裁切；CEIDX 2820+/E1158+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN349='洲洶仁哀怖怒怨恆恬英茂松玻珊牧虯牲伏促姍止延迅返降典制官武狀政份凡匹冊估占判盯佳妥性凸宜陋勁幽若予乎亦即圾坦垃巾冠存寺廷';
var M349B=null,M349LOAD=0,M349KEY={};
function m349Img(c,cls){var u=b326src(M349B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m349Load(){if(M349LOAD)return;M349LOAD=1;
 try{fetch('main349.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M349LOAD=2;if(j&&typeof j==='object')M349B=j;
   document.querySelectorAll('.m349[data-m349]').forEach(function(x){var h=m349Img(x.getAttribute('data-m349'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m349');if(h)x.innerHTML=h})}).catch(function(){M349LOAD=2})}catch(e){M349LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v349){
  allD().forEach(function(d){var i=MAIN349.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE1158+i);M349KEY[k]={c:d.c,old:d.e};CEIDX[k]=2820+i;d.e=k;});
  var _ce349=cePic;
  var _w349=function(em,cls){var k=M349KEY[em];if(!k)return _ce349(em,cls);
   var h=m349Img(k.c,cls);if(h)return h;
   if(M349LOAD===2)return _ce349(k.old,cls);
   m349Load();return '<span class="m349" data-m349="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce349(k.old,cls)+'</span>';};
  _w349._v349=true;cePic=_w349;window.CEPIC=_w349;
 }
}catch(e){}
try{if(window.P308)window.P308._v349=function(){return {main:MAIN349,mainLoad:M349LOAD,has:function(c){return !!m349Img(c)}}}}catch(e){}
var MAIN350='局昏仿企佑承委斥申奄彿祈疫疲疼疾症痕眩喉拳骨眠脅脈飢狼蚊豹隼豚柴栩椰榔菊菌逆逐途逸俯赴循挫捏授控掩握埋剔哨唷啞喘聆倖恐悉';
var M350B=null,M350LOAD=0,M350KEY={};
function m350Img(c,cls){var u=b326src(M350B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m350Load(){if(M350LOAD)return;M350LOAD=1;
 try{fetch('main350.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M350LOAD=2;if(j&&typeof j==='object')M350B=j;
   document.querySelectorAll('.m350[data-m350]').forEach(function(x){var h=m350Img(x.getAttribute('data-m350'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m350');if(h)x.innerHTML=h})}).catch(function(){M350LOAD=2})}catch(e){M350LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v350){
  allD().forEach(function(d){var i=MAIN350.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE1194+i);M350KEY[k]={c:d.c,old:d.e};CEIDX[k]=2880+i;d.e=k;});
  var _ce350=cePic;
  var _w350=function(em,cls){var k=M350KEY[em];if(!k)return _ce350(em,cls);
   var h=m350Img(k.c,cls);if(h)return h;
   if(M350LOAD===2)return _ce350(k.old,cls);
   m350Load();return '<span class="m350" data-m350="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce350(k.old,cls)+'</span>';};
  _w350._v350=true;cePic=_w350;window.CEPIC=_w350;
 }
}catch(e){}
try{if(window.P308)window.P308._v350=function(){return {main:MAIN350,mainLoad:M350LOAD,has:function(c){return !!m350Img(c)}}}}catch(e){}
var MAIN351='患慨娛婉婪羞欲框側峭崇崎寂寄帳閉扉哲唐偉尊傍務勞募責隊盈益售盎堪素弱烈博普浸涵淵減烤喪勝殺畢殘紋組琉符殼基效率復註評詠詮';
var M351B=null,M351LOAD=0,M351KEY={};
function m351Img(c,cls){var u=b326src(M351B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m351Load(){if(M351LOAD)return;M351LOAD=1;
 try{fetch('main351.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M351LOAD=2;if(j&&typeof j==='object')M351B=j;
   document.querySelectorAll('.m351[data-m351]').forEach(function(x){var h=m351Img(x.getAttribute('data-m351'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m351');if(h)x.innerHTML=h})}).catch(function(){M351LOAD=2})}catch(e){M351LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v351){
  allD().forEach(function(d){var i=MAIN351.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE11D0+i);M351KEY[k]={c:d.c,old:d.e};CEIDX[k]=2940+i;d.e=k;});
  var _ce351=cePic;
  var _w351=function(em,cls){var k=M351KEY[em];if(!k)return _ce351(em,cls);
   var h=m351Img(k.c,cls);if(h)return h;
   if(M351LOAD===2)return _ce351(k.old,cls);
   m351Load();return '<span class="m351" data-m351="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce351(k.old,cls)+'</span>';};
  _w351._v351=true;cePic=_w351;window.CEPIC=_w351;
 }
}catch(e){}
try{if(window.P308)window.P308._v351=function(){return {main:MAIN351,mainLoad:M351LOAD,has:function(c){return !!m351Img(c)}}}}catch(e){}
/* ===== v3.52 P12主圖60字（main352.json）。照例句情境圖，真格線裁切；CEIDX 3000+/E120C+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN352='誕誌誤談稿嗓嗚噴噬鳴渾湊湧滋源澄塵焰霆颱診痠痺瘧養暈葵葦蔓穀筏箭魂魅鳳搏摘撥播碰跺違遞遭衝踐駕慷憂憐懂雄德毅銷價補獎賦罩';
var M352B=null,M352LOAD=0,M352KEY={};
function m352Img(c,cls){var u=b326src(M352B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m352Load(){if(M352LOAD)return;M352LOAD=1;
 try{fetch('main352.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M352LOAD=2;if(j&&typeof j==='object')M352B=j;
   document.querySelectorAll('.m352[data-m352]').forEach(function(x){var h=m352Img(x.getAttribute('data-m352'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m352');if(h)x.innerHTML=h})}).catch(function(){M352LOAD=2})}catch(e){M352LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v352){
  allD().forEach(function(d){var i=MAIN352.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE120C+i);M352KEY[k]={c:d.c,old:d.e};CEIDX[k]=3000+i;d.e=k;});
  var _ce352=cePic;
  var _w352=function(em,cls){var k=M352KEY[em];if(!k)return _ce352(em,cls);
   var h=m352Img(k.c,cls);if(h)return h;
   if(M352LOAD===2)return _ce352(k.old,cls);
   m352Load();return '<span class="m352" data-m352="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce352(k.old,cls)+'</span>';};
  _w352._v352=true;cePic=_w352;window.CEPIC=_w352;
 }
}catch(e){}
try{if(window.P308)window.P308._v352=function(){return {main:MAIN352,mainLoad:M352LOAD,has:function(c){return !!m352Img(c)}}}}catch(e){}
/* ===== v3.53 P12剩42+P13頭18主圖60字（main353.json）。照例句情境圖，真格線裁切；CEIDX 3060+/E1248+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN353='鉤銅銳飾牌槌輛瑚璃赭塌廓嶇鄰寮罪置罷禍廢稀傻傾碌韌腐劇噸增餘集項屢暮確須維緒蒙閒睹閱撼撿擔據擊擱攝鍛鏟藏權戰犧競贏霸燃燒';
var M353B=null,M353LOAD=0,M353KEY={};
function m353Img(c,cls){var u=b326src(M353B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m353Load(){if(M353LOAD)return;M353LOAD=1;
 try{fetch('main353.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M353LOAD=2;if(j&&typeof j==='object')M353B=j;
   document.querySelectorAll('.m353[data-m353]').forEach(function(x){var h=m353Img(x.getAttribute('data-m353'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m353');if(h)x.innerHTML=h})}).catch(function(){M353LOAD=2})}catch(e){M353LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v353){
  allD().forEach(function(d){var i=MAIN353.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE1248+i);M353KEY[k]={c:d.c,old:d.e};CEIDX[k]=3060+i;d.e=k;});
  var _ce353=cePic;
  var _w353=function(em,cls){var k=M353KEY[em];if(!k)return _ce353(em,cls);
   var h=m353Img(k.c,cls);if(h)return h;
   if(M353LOAD===2)return _ce353(k.old,cls);
   m353Load();return '<span class="m353" data-m353="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce353(k.old,cls)+'</span>';};
  _w353._v353=true;cePic=_w353;window.CEPIC=_w353;
 }
}catch(e){}
try{if(window.P308)window.P308._v353=function(){return {main:MAIN353,mainLoad:M353LOAD,has:function(c){return !!m353Img(c)}}}}catch(e){}
/* ===== v3.54 P13頭60主圖60字（main354.json）。照例句情境圖，真格線裁切；CEIDX 3120+/E1284+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN354='燥燦螢澤激瀉瀑瀰蕩霧龍翼鯊獸鯨鵡樸藤穗膩膽臟嚨癌鬚諫謂譟譽嚎嚏禱勸錨鍊鏈鏽篩簽艙鞭罐營聳礁曠廬巒錄藝職歷蹟藉積儲獲贈穩嚴';
var M354B=null,M354LOAD=0,M354KEY={};
function m354Img(c,cls){var u=b326src(M354B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m354Load(){if(M354LOAD)return;M354LOAD=1;
 try{fetch('main354.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M354LOAD=2;if(j&&typeof j==='object')M354B=j;
   document.querySelectorAll('.m354[data-m354]').forEach(function(x){var h=m354Img(x.getAttribute('data-m354'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m354');if(h)x.innerHTML=h})}).catch(function(){M354LOAD=2})}catch(e){M354LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v354){
  allD().forEach(function(d){var i=MAIN354.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE1284+i);M354KEY[k]={c:d.c,old:d.e};CEIDX[k]=3120+i;d.e=k;});
  var _ce354=cePic;
  var _w354=function(em,cls){var k=M354KEY[em];if(!k)return _ce354(em,cls);
   var h=m354Img(k.c,cls);if(h)return h;
   if(M354LOAD===2)return _ce354(k.old,cls);
   m354Load();return '<span class="m354" data-m354="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce354(k.old,cls)+'</span>';};
  _w354._v354=true;cePic=_w354;window.CEPIC=_w354;
 }
}catch(e){}
try{if(window.P308)window.P308._v354=function(){return {main:MAIN354,mainLoad:M354LOAD,has:function(c){return !!m354Img(c)}}}}catch(e){}
/* ===== v3.55 P13剩24+P14頭36主圖60字（main355.json）。照例句情境圖，真格線裁切；CEIDX 3180+/E12C0+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN355='駭寵魔懼縱繃織續聯襯歸驟檢窺覷擅橫緻穎隱艱斷豐懸扭批抑抒拒拓括拱拴按振弄舀刮削剖汲沛沫沸泊浩炸晒烘柄株茁茅莓耕耘臥脂紡袖';
var M355B=null,M355LOAD=0,M355KEY={};
function m355Img(c,cls){var u=b326src(M355B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m355Load(){if(M355LOAD)return;M355LOAD=1;
 try{fetch('main355.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M355LOAD=2;if(j&&typeof j==='object')M355B=j;
   document.querySelectorAll('.m355[data-m355]').forEach(function(x){var h=m355Img(x.getAttribute('data-m355'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m355');if(h)x.innerHTML=h})}).catch(function(){M355LOAD=2})}catch(e){M355LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v355){
  allD().forEach(function(d){var i=MAIN355.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE12C0+i);M355KEY[k]={c:d.c,old:d.e};CEIDX[k]=3180+i;d.e=k;});
  var _ce355=cePic;
  var _w355=function(em,cls){var k=M355KEY[em];if(!k)return _ce355(em,cls);
   var h=m355Img(k.c,cls);if(h)return h;
   if(M355LOAD===2)return _ce355(k.old,cls);
   m355Load();return '<span class="m355" data-m355="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce355(k.old,cls)+'</span>';};
  _w355._v355=true;cePic=_w355;window.CEPIC=_w355;
 }
}catch(e){}
try{if(window.P308)window.P308._v355=function(){return {main:MAIN355,mainLoad:M355LOAD,has:function(c){return !!m355Img(c)}}}}catch(e){}
/* ===== v3.56 P14頭60主圖60字（main356.json）。照例句情境圖，真格線裁切；CEIDX 3240+/E12FC+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN356='倦恢恨恰恣悔孜衷仰巡迴逝逢征徉徑徒奔宇宙址坪垮府庭甸舍郊亭屏仲丞姓耶勺斤瓦帆缶砂砌乏俗宛拙亢玄卓屈狡冥凌祥秘末某係倘茲勿';
var M356B=null,M356LOAD=0,M356KEY={};
function m356Img(c,cls){var u=b326src(M356B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m356Load(){if(M356LOAD)return;M356LOAD=1;
 try{fetch('main356.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M356LOAD=2;if(j&&typeof j==='object')M356B=j;
   document.querySelectorAll('.m356[data-m356]').forEach(function(x){var h=m356Img(x.getAttribute('data-m356'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m356');if(h)x.innerHTML=h})}).catch(function(){M356LOAD=2})}catch(e){M356LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v356){
  allD().forEach(function(d){var i=MAIN356.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE12FC+i);M356KEY[k]={c:d.c,old:d.e};CEIDX[k]=3240+i;d.e=k;});
  var _ce356=cePic;
  var _w356=function(em,cls){var k=M356KEY[em];if(!k)return _ce356(em,cls);
   var h=m356Img(k.c,cls);if(h)return h;
   if(M356LOAD===2)return _ce356(k.old,cls);
   m356Load();return '<span class="m356" data-m356="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce356(k.old,cls)+'</span>';};
  _w356._v356=true;cePic=_w356;window.CEPIC=_w356;
 }
}catch(e){}
try{if(window.P308)window.P308._v356=function(){return {main:MAIN356,mainLoad:M356LOAD,has:function(c){return !!m356Img(c)}}}}catch(e){}
/* ===== v3.57 P14剩16+P15頭44主圖60字（main357.json）。照例句情境圖，真格線裁切；CEIDX 3300+/E1338+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN357='毋皆供乞欠呈私乒乓岌尬氛宴序旨勃僮紳莊郭媒嫁嗅眸脣覓啜啪嗤嗯窣誇悠惋惕悲惠愜愣愚慈慎傲厭掘掠揭搬紮鬥替裁徜趁遂馳奪陰涯淋';
var M357B=null,M357LOAD=0,M357KEY={};
function m357Img(c,cls){var u=b326src(M357B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m357Load(){if(M357LOAD)return;M357LOAD=1;
 try{fetch('main357.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M357LOAD=2;if(j&&typeof j==='object')M357B=j;
   document.querySelectorAll('.m357[data-m357]').forEach(function(x){var h=m357Img(x.getAttribute('data-m357'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m357');if(h)x.innerHTML=h})}).catch(function(){M357LOAD=2})}catch(e){M357LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v357){
  allD().forEach(function(d){var i=MAIN357.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE1338+i);M357KEY[k]={c:d.c,old:d.e};CEIDX[k]=3300+i;d.e=k;});
  var _ce357=cePic;
  var _w357=function(em,cls){var k=M357KEY[em];if(!k)return _ce357(em,cls);
   var h=m357Img(k.c,cls);if(h)return h;
   if(M357LOAD===2)return _ce357(k.old,cls);
   m357Load();return '<span class="m357" data-m357="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce357(k.old,cls)+'</span>';};
  _w357._v357=true;cePic=_w357;window.CEPIC=_w357;
 }
}catch(e){}
try{if(window.P308)window.P308._v357=function(){return {main:MAIN357,mainLoad:M357LOAD,has:function(c){return !!m357Img(c)}}}}catch(e){}
/* ===== v3.58 P15頭60主圖60字（main358.json）。照例句情境圖，真格線裁切；CEIDX 3360+/E1374+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN358='淌混添湃溝烹焦煥熄熬暉裊棘楓萊葛蓬培蚵筍粥稠猛猶猾凰隔隙梯棚窟埡崗斜距寓榜碗碧碳鈔鈴幣旗貧貫預匱絨綢慣偏偽窘異笨甦疏稍虛';
var M358B=null,M358LOAD=0,M358KEY={};
function m358Img(c,cls){var u=b326src(M358B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m358Load(){if(M358LOAD)return;M358LOAD=1;
 try{fetch('main358.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M358LOAD=2;if(j&&typeof j==='object')M358B=j;
   document.querySelectorAll('.m358[data-m358]').forEach(function(x){var h=m358Img(x.getAttribute('data-m358'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m358');if(h)x.innerHTML=h})}).catch(function(){M358LOAD=2})}catch(e){M358LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v358){
  allD().forEach(function(d){var i=MAIN358.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE1374+i);M358KEY[k]={c:d.c,old:d.e};CEIDX[k]=3360+i;d.e=k;});
  var _ce358=cePic;
  var _w358=function(em,cls){var k=M358KEY[em];if(!k)return _ce358(em,cls);
   var h=m358Img(k.c,cls);if(h)return h;
   if(M358LOAD===2)return _ce358(k.old,cls);
   m358Load();return '<span class="m358" data-m358="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce358(k.old,cls)+'</span>';};
  _w358._v358=true;cePic=_w358;window.CEPIC=_w358;
 }
}catch(e){}
try{if(window.P308)window.P308._v358=function(){return {main:MAIN358,mainLoad:M358LOAD,has:function(c){return !!m358Img(c)}}}}catch(e){}
/* ===== v3.59 P15剩7+P16頭53主圖60字（main359.json）。照例句情境圖，真格線裁切；CEIDX 3420+/E13B0+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN359='瑞肅嶄彰瑣唯庶歐輩魯繆蕭魏嬸舔踝頰瞻誘誦誼諒諸諷諺辨謊謹辭騙辯裹劈撒撤縛擠攏攤攪蔽駛輾竄蹤闖騎騰潑澈澎颳曙濛濺瀕瀚灌蔭蔬';
var M359B=null,M359LOAD=0,M359KEY={};
function m359Img(c,cls){var u=b326src(M359B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m359Load(){if(M359LOAD)return;M359LOAD=1;
 try{fetch('main359.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M359LOAD=2;if(j&&typeof j==='object')M359B=j;
   document.querySelectorAll('.m359[data-m359]').forEach(function(x){var h=m359Img(x.getAttribute('data-m359'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m359');if(h)x.innerHTML=h})}).catch(function(){M359LOAD=2})}catch(e){M359LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v359){
  allD().forEach(function(d){var i=MAIN359.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE13B0+i);M359KEY[k]={c:d.c,old:d.e};CEIDX[k]=3420+i;d.e=k;});
  var _ce359=cePic;
  var _w359=function(em,cls){var k=M359KEY[em];if(!k)return _ce359(em,cls);
   var h=m359Img(k.c,cls);if(h)return h;
   if(M359LOAD===2)return _ce359(k.old,cls);
   m359Load();return '<span class="m359" data-m359="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce359(k.old,cls)+'</span>';};
  _w359._v359=true;cePic=_w359;window.CEPIC=_w359;
 }
}catch(e){}
try{if(window.P308)window.P308._v359=function(){return {main:MAIN359,mainLoad:M359LOAD,has:function(c){return !!m359Img(c)}}}}catch(e){}
/* ===== v3.60 P16剩60主圖60字（main360.json）。照例句情境圖，真格線裁切；CEIDX 3480+/E13EC+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN360='薇薯薔薰醃醉羹饈饗釀鹽螞蟻鱗鷸鋁槳箱橇篷鋼櫛鍥籌欄閣廚廠樁嶼縣巔廳緬緯縷襬纏纖賺購瑩璀璨嬉摯憊尷懿驕戀幟豎儘窸霍默覆鬆爆';
var M360B=null,M360LOAD=0,M360KEY={};
function m360Img(c,cls){var u=b326src(M360B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m360Load(){if(M360LOAD)return;M360LOAD=1;
 try{fetch('main360.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M360LOAD=2;if(j&&typeof j==='object')M360B=j;
   document.querySelectorAll('.m360[data-m360]').forEach(function(x){var h=m360Img(x.getAttribute('data-m360'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m360');if(h)x.innerHTML=h})}).catch(function(){M360LOAD=2})}catch(e){M360LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v360){
  allD().forEach(function(d){var i=MAIN360.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE13EC+i);M360KEY[k]={c:d.c,old:d.e};CEIDX[k]=3480+i;d.e=k;});
  var _ce360=cePic;
  var _w360=function(em,cls){var k=M360KEY[em];if(!k)return _ce360(em,cls);
   var h=m360Img(k.c,cls);if(h)return h;
   if(M360LOAD===2)return _ce360(k.old,cls);
   m360Load();return '<span class="m360" data-m360="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce360(k.old,cls)+'</span>';};
  _w360._v360=true;cePic=_w360;window.CEPIC=_w360;
 }
}catch(e){}
try{if(window.P308)window.P308._v360=function(){return {main:MAIN360,mainLoad:M360LOAD,has:function(c){return !!m360Img(c)}}}}catch(e){}
/* ===== v3.61 SUP頭60主圖60字（main361.json）。照例句情境圖，真格線裁切；CEIDX 3540+/E1428+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN361='知賽什幹正紹記那重頁克劃受句它完楚省科篇績靠亂任創化升古另奇始屬極概況礎範落證需頓顯神精福清湖拿拔膝聞休息床套挺短犬蛙龜';
var M361B=null,M361LOAD=0,M361KEY={};
function m361Img(c,cls){var u=b326src(M361B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m361Load(){if(M361LOAD)return;M361LOAD=1;
 try{fetch('main361.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M361LOAD=2;if(j&&typeof j==='object')M361B=j;
   document.querySelectorAll('.m361[data-m361]').forEach(function(x){var h=m361Img(x.getAttribute('data-m361'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m361');if(h)x.innerHTML=h})}).catch(function(){M361LOAD=2})}catch(e){M361LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v361){
  allD().forEach(function(d){var i=MAIN361.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE1428+i);M361KEY[k]={c:d.c,old:d.e};CEIDX[k]=3540+i;d.e=k;});
  var _ce361=cePic;
  var _w361=function(em,cls){var k=M361KEY[em];if(!k)return _ce361(em,cls);
   var h=m361Img(k.c,cls);if(h)return h;
   if(M361LOAD===2)return _ce361(k.old,cls);
   m361Load();return '<span class="m361" data-m361="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce361(k.old,cls)+'</span>';};
  _w361._v361=true;cePic=_w361;window.CEPIC=_w361;
 }
}catch(e){}
try{if(window.P308)window.P308._v361=function(){return {main:MAIN361,mainLoad:M361LOAD,has:function(c){return !!m361Img(c)}}}}catch(e){}
/* ===== v3.62 SUP剩28主圖28字（main362.json）。照例句情境圖，真格線裁切；CEIDX 3600+/E1464+，bundle 失敗 fallback 舊圖。 ===== */
var MAIN362='點辣漢油筷酒青餃啡啤蘋琴演劍牢刀舅您咱婚郵票加溫導訂農香';
var M362B=null,M362LOAD=0,M362KEY={};
function m362Img(c,cls){var u=b326src(M362B,c);return u?'<img class="'+(cls||'ceimg')+'" src="'+u+'" alt="">':''}
function m362Load(){if(M362LOAD)return;M362LOAD=1;
 try{fetch('main362.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){M362LOAD=2;if(j&&typeof j==='object')M362B=j;
   document.querySelectorAll('.m362[data-m362]').forEach(function(x){var h=m362Img(x.getAttribute('data-m362'),x.getAttribute('data-cls')||'ceimg');x.removeAttribute('data-m362');if(h)x.innerHTML=h})}).catch(function(){M362LOAD=2})}catch(e){M362LOAD=2}}
try{
 if(typeof cePic==='function'&&typeof CEIDX!=='undefined'&&!cePic._v362){
  allD().forEach(function(d){var i=MAIN362.indexOf(d.c);if(i<0)return;
   var k=d.e+String.fromCodePoint(0xE1464+i);M362KEY[k]={c:d.c,old:d.e};CEIDX[k]=3600+i;d.e=k;});
  var _ce362=cePic;
  var _w362=function(em,cls){var k=M362KEY[em];if(!k)return _ce362(em,cls);
   var h=m362Img(k.c,cls);if(h)return h;
   if(M362LOAD===2)return _ce362(k.old,cls);
   m362Load();return '<span class="m362" data-m362="'+k.c+'" data-cls="'+(cls||'ceimg')+'">'+_ce362(k.old,cls)+'</span>';};
  _w362._v362=true;cePic=_w362;window.CEPIC=_w362;
 }
}catch(e){}
try{if(window.P308)window.P308._v362=function(){return {main:MAIN362,mainLoad:M362LOAD,has:function(c){return !!m362Img(c)}}}}catch(e){}
})();

/* v3.64：圖 bundle 唔再背景預載（刪 39 個 setTimeout Load）；cePic／字卡用到先 fetch，SW 載完快取，失敗照出舊圖。 */
/* v3.74：dict374 聽寫外部修復在 rpg374 前首次載入。 v3.73：why373 喺 story371 之後、rec371／unify371 之前（逐句高亮同動態分類篇數）。 v3.72：fix372 喺 back370 之後（朗讀登記包 show、版面最後生效）。 v3.71 loader：async=false 保證動態插入次序（動態 script 預設 async，唔寫就邊個到先行先）。
   entry368→feat363→science369→img371→sports371→story371→rec371（rec 喺 story 後；
   unify 家長掣畫殼嗰陣查 ZZ371_REC，所以 rec 喺 unify 前）→unify371→back370（最後包 show）。
   任何一檔載唔到，其餘照行、舊功能 fallback，唔白頁。 */
/* v174：模組載入與重試已移至 index.html，令本檔失敗時仍可補載及關閉家長區。 */

/* ===== v199 工作紙掣標籤統一修補（Wing 2026-12-20 建置 12 真機回報：打印頁中英對照漏英文） =====
   根因：decP 按設計唔入 #v2zone（v2.6 保護包裝），工作紙級別掣英文一直靠逐級修補函數
   （wsP1Label219 等，只包 V210.wsHome／togEB）逐粒補；V210.wsSrcSet／wsLevelSet 行內部
   home() 重畫，繞過晒所有包裝——切一嚟來源，進階二至十七即刻冇英文（EB=2 直情留中文）。
   「常用補充」掣（SUP_wsBtn）同樣只包 wsHome，重畫後成粒消失；「級別」來源掣喺真機
   亦冇英文（各補譯層字典／時序覆蓋唔到）。修法：一個修補函數按 EB 重寫全部來源／級別掣
   標籤（譯名跟 ZONE_UI215／PEN／wsP1Label219 既有用法），包齊 wsHome／wsSrcSet／
   wsLevelSet／wsGenerate／togEB，再加 #v2zone 觀察器兜底；判定用「包含」而非全等，
   其他補譯層加咗等價英文就唔重寫，避免觀察器互鬥。SUP 掣缺失時按 SUP_wsBtn 原寫法補返。 */
(function(){
 'use strict';
 /* 同批抽查補漏：家長頁 parentExtras 區（#pg，decP 入得到）幾個掣喺 EB=1 冇英文，
    只因 PEN 冇條目；譯名與該區 EB=2 分支原文一致。按 index 內既有慣例 Object.assign 補入。 */
 try{if(typeof PEN!=='undefined')Object.assign(PEN,{
  '⬇️ 匯出備份':'⬇️ Export backup','匯出備份':'Export backup',
  '⬆️ 匯入備份':'⬆️ Import backup','匯入備份':'Import backup',
  '👀 預覽列印版':'👀 Preview print version','預覽列印版':'Preview print version',
  '👀 預覽':'👀 Preview','預覽':'Preview',
  '🖨️ 列印 / 分享 PDF':'🖨️ Print / share PDF','列印 / 分享 PDF':'Print / share PDF',
  '全選':'Select all','清除':'Clear'});}catch(e){}
 var SRC199={level:['📚 級別','Level'],bad:['🔁 錯字','Mistakes'],fav:['⭐ 收藏','Favorites']};
 var LV199={N:['牙牙班 N','Nursery (N)'],K:['低班 K1','K1 (lower class)'],K2:['中班 K2','K2 (middle class)'],
  K3:['高班 K3','K3 (upper class)'],ALL:['全部','All'],SUP:['常用補充','Everyday Extras']};
 var ZHN199=['一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七'];
 var ADV199={};['A','P1','P2','P3','P4','P5','P6','P7','P8','P9','P10','P11','P12','P13','P14','P15','P16']
  .forEach(function(k,i){ADV199[k]=['進階'+ZHN199[i],'Advanced '+(i+1)]});
 function eb199(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
 function enFull199(pair){var m=pair[0].match(/^([^\u3400-\u9fffA-Za-z0-9]+)\s*/);return (m?m[1]+' ':'')+pair[1]}
 function zhCore199(pair){return pair[0].replace(/[^\u3400-\u9fff]/g,'')}
 function fixWs199(){
  try{
   var z=document.getElementById('v2zone');if(!z)return;
   var eb=eb199();
   /* SUP 掣重畫後消失：按 SUP_wsBtn 原寫法補返（已有就唔郁） */
   if(z.querySelector('button[onclick*="wsLevelSet(\'P16\')"]')
      &&!z.querySelector('button[onclick*="wsLevelSet(\'SUP\')"]')){
    var ref=z.querySelector('button[onclick*="wsLevelSet(\'P16\')"]');
    ref.insertAdjacentHTML('afterend',' <button class="btn l" onclick="V210.wsLevelSet(\'SUP\')">常用補充</button>');
   }
   z.querySelectorAll('button[onclick*="wsSrcSet("],button[onclick*="wsLevelSet("]').forEach(function(b){
    var oc=b.getAttribute('onclick')||'';
    var m=oc.match(/wsSrcSet\('([a-z]+)'\)/)||oc.match(/wsLevelSet\('([A-Z0-9]+)'\)/);
    if(!m)return;
    var pair=SRC199[m[1]]||LV199[m[1]]||ADV199[m[1]];if(!pair)return;
    var t=(b.textContent||'').trim();if(!t)return;
    if(eb===1){
     if(t.indexOf(pair[0])>=0&&t.indexOf(pair[1])>=0)return;      /* 已有齊中英（任何層加都認） */
     b.textContent=pair[0]+' · '+pair[1];
    }else if(eb===2){
     if(t.indexOf(pair[1])>=0&&t.indexOf(zhCore199(pair))<0)return; /* 已純英文 */
     b.textContent=enFull199(pair);
    }else{
     if(t===pair[0])return;
     if(/[A-Za-z]{3,}/.test(t.replace(pair[0],'')))b.textContent=pair[0]; /* EB=0 清走殘留英文 */
    }
   });
  }catch(e){}
 }
 function wrap199(obj,name){
  try{
   var f=obj&&obj[name];if(typeof f!=='function'||f._v199)return false;
   var w=function(){var r=f.apply(this,arguments);try{fixWs199()}catch(e){}return r};
   w._v199=true;obj[name]=w;return true;
  }catch(e){return false}
 }
 function arm199(){
  var ok=false;
  if(window.V210){ok=wrap199(V210,'wsHome')||ok;wrap199(V210,'wsSrcSet');wrap199(V210,'wsLevelSet');wrap199(V210,'wsGenerate')}
  if(typeof togEB==='function')wrap199(window,'togEB');
  return ok;
 }
 (function wait199(n){if(arm199()||n>40)return;setTimeout(function(){wait199(n+1)},150)})(0);
 try{
  var z0=document.getElementById('v2zone');
  if(z0){var t199=null;
   new MutationObserver(function(){if(t199)return;t199=setTimeout(function(){t199=null;fixWs199()},40)})
    .observe(z0,{childList:true,subtree:true});}
 }catch(e){}
 window.WS199={fix:fixWs199};
})();
