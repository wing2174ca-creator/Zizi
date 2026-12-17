/* v3.64 按需載入：首次只預載核心細檔；大圖 bundle 用到先 fetch，載完入快取，
   唔背景下載百幾 MB。舊版快取唔清晒：有版本號嘅圖 bundle（main3xx/comic3xx/feat363 等，
   內容唔會原地改）保留照查，舊用家唔使重新下載；核心檔同無版本號 bundle 由舊快取剔走，
   免得舊 index／舊圖遮住新版（無版本號 bundle 用到先重新載一次）。
   斷網：導航出快取 index；未載過嘅 bundle 回 504，App 本身 fallback 舊圖／emoji／文字，唔白頁。 */
/* v3.74：dict374.js、rpg374.js 入核心；雪地冒險圖包按需，KEEP 保留。 v3.73：why373.js 入核心；why372／why373 圖包按需載入，KEEP 保留已載版本化圖包。 v3.71：五個 371 JS 入核心；unify371-*-img.json 圖 bundle 唔預載，fetch handler 用到先入 IMG 快取（非核心檔），KEEP 令升級時舊快取嗰啲唔清。 */
/* v3.76：font376.js、voice376.js 入核心；voice376 錄音包按需載入，KEEP 保留已載。 */
/* v3.80：story380-a.js、story380-b.js（5/7/10頁故事書內容）入核心。 */
/* v173：進階十一、十二真人錄音各 214/214，版本化 voice389-p10.json／voice389-p11.json 按需載入、KEEP 保留，核心不預載音包。 v172：進階三真人錄音補齊 218/218，版本化 voice388-p2.json 按需載入、KEEP 保留，核心不預載音包；舊 voice387-p2 不再請求。 v171：進階一至十真人錄音 voice387 音包按需載入、KEEP 保留，核心不預載音包；進階三只含可用 192 段，其餘 26 段保留系統朗讀。 v170：多元尊重主題「我們不同，也能做朋友」diversity386.js 入核心，diversity386t／a／b 圖包按需載入、KEEP 保留，核心不預載圖包。 v169：成語 66→114 句；idioms385-data.js／idioms385.js 入核心，idioms385a／b 圖包按需載入、KEEP 保留，核心不預載圖包。 v168：移除一首版本及版權待決定的童謠。 v167：核心快取更新。 v166：songs384.js 兒歌童謠合併入核心。 v164：lesson382.js 入核心。 v165：K3 真人錄音 voice383-k3.json 按需載入、KEEP 保留，核心不預載音包。 */
/* v163：ens686.js、art380c.js 入核心；art380c 圖包按需載入，KEEP 保留已載。 */
/* v175：成語 113 句／寓言 13 則分區；fables391-data.js／fables391.js 入核心，fables391a／b／t 圖包按需載入、KEEP 保留，核心不預載圖包。 */
var V='zzyg-v175',IMG='zzyg-img';
/* v174：內容變更用新版本化檔名；明確廢棄包清理；無版本小包先用快取、背景重新驗證；
   大型圖／錄音不全量重下載。圖片快取最多 220 項，核心與入口不在此快取淘汰。 */
var OBSOLETE=/(?:voice376-k1|voice383-k3|voice387-p2)\.json$/;
var UNVERSIONED=/(?:avatar-boy|avatar-img|body-img|idioms-img|inside-img|jobs-img|olx|sx|tiles-img|topics-img)\.json$/;
function trimImg(){return caches.open(IMG).then(function(c){return c.keys().then(function(k){
 if(k.length<=220)return;return Promise.all(k.slice(0,k.length-220).map(function(r){return c.delete(r)}))})}).catch(function(){})}
var F=['./','./index.html','./manifest.webmanifest','./avatar297.js','./idiom304.js','./mission308.js','./print308.js','./idiom310.js','./story380-a.js','./story380-b.js','./feat363.js','./entry368.js','./science369.js','./img371.js','./sports371.js','./diversity386.js','./story371.js','./why373.js','./rec371.js','./fables391-data.js','./fables391.js','./dict374.js','./rpg374.js','./unify371.js','./back370.js','./idioms385-data.js','./idioms385.js','./fix372.js','./print373.js','./lang375.js','./ens686.js','./font376.js','./voice376.js','./routes376.js','./art376.js','./art377.js','./art378.js','./art379.js','./art380c.js','./art381s.js','./lang377.js','./safety377.js','./art381t.js','./lesson382.js','./songs384.js'];
var F2=['./icon-192.png','./icon-512.png','./icon-maskable-512.png','./privacy.html','./ARPHICPL.TXT','./entry368-img.json'];
var KEEP=/(?:main3\d\d|comic3\d\d|feat363\w?-img|pic314|evo326|idiom-anim304|idiom-gt310|idioms365-img|idioms385[ab]-img|fables391[abt]-img|feat366-img|feat367-img|entry368-img|sci369\w-img|why37[23]\w-img|rpg374\w-img|unify371-[\w-]+-img|fix372-[\w-]+-img|voice376-(?:n|k1|k2)|voice383-k3|voice387-(?:k1|k3|a|p1|p2|p3|p4|p5|p6|p7|p8|p9)|voice388-p2|voice389-(?:p10|p11)|art376-img|art377-img|art378-img|art379-img|art380c-img|art381t-img|diversity386[abt]-img)\.json$/;
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(V).then(function(c){
  return c.addAll(F).then(function(){
   /* entry368-img（入口 hero＋家長圖，約 202KB）入 F2 預載：首次到訪 SW 未控制頁面，
      頁面自己 fetch 唔入 SW 快取，唔預載第二次斷網開 app 入口就冇圖；代價係首次安裝
      多下載約 202KB（相對按需載入慳返嘅百幾 MB 好細），而且 F2 逐檔 catch，缺檔唔礙安裝。
      圖示／私隱／授權逐個入：任何一檔缺失都唔好令成個 SW 裝唔到 */
   return Promise.all(F2.map(function(u){return c.add(u).catch(function(){})}));
  });
 }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(keys){
  return Promise.all(keys.filter(function(x){return x!==V&&x!==IMG}).map(function(name){
   return caches.open(name).then(function(c){
    return c.keys().then(function(reqs){
     return Promise.all(reqs.filter(function(r){return !KEEP.test(new URL(r.url).pathname)})
      .map(function(r){return c.delete(r)}));
    }).then(function(){return c.keys()}).then(function(left){
     if(!left.length)return caches.delete(name);
    });
   }).catch(function(){});
  }));
 }).then(function(){return caches.keys()}).then(function(keys){return Promise.all(keys.map(function(n){return caches.open(n).then(function(c){return c.keys().then(function(rs){return Promise.all(rs.filter(function(r){return OBSOLETE.test(new URL(r.url).pathname)}).map(function(r){return c.delete(r)}))})})}))})
 .then(trimImg).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 var url;
 try{url=new URL(e.request.url)}catch(err){return}
 if(url.origin!==self.location.origin)return;
 var core=/\.(?:html|js|webmanifest|txt)$/i.test(url.pathname)||url.pathname.endsWith('/');
 e.respondWith(
  caches.open(V).then(function(c){return c.match(e.request)}).then(function(r){
   if(r)return r;
   return caches.open(IMG).then(function(c){return c.match(e.request)});
  }).then(function(r){
   if(r)return r;
   return caches.match(e.request); /* 舊快取保留落嚟嘅版本化圖 bundle */
  }).then(function(r){
   if(r&&UNVERSIONED.test(url.pathname)){
    e.waitUntil(fetch(e.request).then(function(resp){if(resp&&resp.status===200)return caches.open(IMG).then(function(c){return c.put(e.request,resp)})}).catch(function(){}));
    return r}
   if(r)return r;
   return fetch(e.request).then(function(resp){
    if(resp&&resp.status===200){
     var cl=resp.clone();
     caches.open(core?V:IMG).then(function(c){return c.put(e.request,cl)}).then(function(){if(!core)return trimImg()}).catch(function(){});
    }
    return resp;
   }).catch(function(){
    if(e.request.mode==='navigate')return caches.match('./index.html');
    return new Response('',{status:504});
   });
  })
 );
});
