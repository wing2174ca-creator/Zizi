/* 《字字有故事》早期字卡主圖繪本化（art379，隔離未推送）
   普查：全部 2,236 字主圖來源中，早期粗線平面奶油底世代共 111 字——
   main326 58 字、pic314 42 字、只用共用舊圖的動物 11 字；main327 起
   （天雨雪花書等）已是繪本場景，不動。字源象形小圖（p 欄位教學向量
   及 evo326 第一格）不經 cePic 主圖路徑，本模組完全不觸碰。
   中央攔截兩路：①包 cePic（字卡／測驗／配對／今日課堂等所有主圖
   顯示）；②攔截 main326.json／pic314.json／chars-img-1.json 三個舊
   圖包的 fetch 並合併新圖，令列印剪貼（print308 內部直接取圖包）
   與字卡一致。圖包按需載入；失敗一律保留原圖，不空白、不改進度、
   星星、題目邏輯或任何儲存格式。載入次序：art378.js 之後。 */
(function(){
'use strict';
if(window.ART379)return;
var CHARS='日月山水火木口目手四五六七八九紅黃藍綠白黑紫橙爸媽哥姐弟妹家她多少車球中人大田一二三十頭耳牙足心眼腳雲跳坐開睡前都也魚鳥牛羊馬狗貓雞鴨豬兔桌尾架缸籠板筒巢柱堤軸管毯斗印爐葫粽粿頸額臍眉胸腹胃腰杏荊鼎檳井盪庫盤吸盞核梭筋器屑';
var CE_ANIMALS={'52':'魚','53':'鳥','54':'牛','55':'羊','56':'馬','57':'狗','58':'貓','91':'雞','92':'鴨','93':'豬','94':'兔'};
var B=null,LOAD=0,PENDING=null,KEY={};
function srcOf(c){var u=B&&B[c];if(typeof u!=='string')return null;
 if(/^data:image\//.test(u))return u;
 return /^[A-Za-z0-9+/=]+$/.test(u)?'data:image/webp;base64,'+u:null}
var _fetch=window.fetch.bind(window);
function loadBundle(){
 if(PENDING)return PENDING;
 LOAD=1;
 PENDING=_fetch('art379-img.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))B=j;
   document.querySelectorAll('.art379[data-art379]').forEach(function(x){
    var c=x.getAttribute('data-art379'),u=srcOf(c);
    x.removeAttribute('data-art379');
    if(u)x.innerHTML='<img class="'+(x.getAttribute('data-cls')||'ceimg')+' art379img" src="'+u+'" alt="">'});
   return B})
  .catch(function(){LOAD=2;return null});
 return PENDING;
}
/* ② 列印圖包合併：只攔三個舊圖包，其餘 fetch 原封不動 */
var MERGE={'main326.json':1,'pic314.json':1,'chars-img-1.json':1};
try{
 window.fetch=function(input,init){
  var url=String((input&&input.url)||input||'');
  var name=url.split('?')[0].split('/').pop();
  if(!MERGE[name])return _fetch(input,init);
  return Promise.all([_fetch(input,init),loadBundle()]).then(function(p){
   var r=p[0];if(!p[1]||!r.ok)return r;
   return r.clone().json().then(function(j){
    if(!j||typeof j!=='object')return r;
    if(name==='chars-img-1.json'){for(var id in CE_ANIMALS){if(B[CE_ANIMALS[id]])j[id]=B[CE_ANIMALS[id]]}}
    else{for(var c in j){if(B[c])j[c]=B[c]}}
    return new Response(JSON.stringify(j),{status:200,headers:{'Content-Type':'application/json'}});
   }).catch(function(){return r});
  });
 };
}catch(e){}
/* ① cePic 中央攔截：以現行 d.e（含舊批次變體選擇符）對回字 */
try{
 if(typeof cePic==='function'&&typeof D!=='undefined'&&!cePic._art379){
  D.forEach(function(d){if(CHARS.indexOf(d.c)>=0)KEY[d.e]=d.c});
  var _ce=cePic;
  var _w=function(em,cls){
   var c=KEY[em];if(!c)return _ce(em,cls);
   var u=srcOf(c);
   if(u)return '<img class="'+(cls||'ceimg')+' art379img" src="'+u+'" alt="">';
   if(LOAD===2)return _ce(em,cls);
   loadBundle();
   return '<span class="art379" data-art379="'+c+'" data-cls="'+(cls||'ceimg')+'">'+_ce(em,cls)+'</span>';
  };
  _w._art379=true;cePic=_w;window.CEPIC=_w;
  /* 測驗經 ANYPIC：無情境時動物舊圖（INMAP）會先攔走，導回主圖；
     有情境（ctx）的專區圖不動 */
  if(typeof window.ANYPIC==='function'&&!window.ANYPIC._art379){
   var _any=window.ANYPIC;
   var _aw=function(em,ctx,cls){if(!ctx&&KEY[em])return _w(em,cls);return _any(em,ctx,cls)};
   _aw._art379=true;window.ANYPIC=_aw;
  }
 }
}catch(e){}
window.ART379={chars:CHARS,load:loadBundle,_test:{keys:function(){return Object.keys(KEY).length},
 has:function(c){return !!srcOf(c)},state:function(){return LOAD},animals:CE_ANIMALS}};
})();
