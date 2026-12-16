/* 《字字有故事》量詞場景圖（art380c，隔離未推送）
   普查：main329 共 60 字，量詞 12 字（隻條張本支枝塊片雙對群排）加數量字
   百千（萬原圖已是滿版星空場景，保留），另同級單件淺底圖顆、堆、幅、杯，
   共 18 字場景化。量詞配對遊戲本身只顯示文字題目、沒有取圖；圖字配對、
   字卡、測驗、今日課堂經 cePic／ANYPIC 中央攔截，列印經舊圖包 fetch
   合併（main329／main333／main342），跟隨 art379 先例。圖包按需載入；
   失敗一律保留原圖，不改進度、星星、密碼、錄音、備份、字序、答案或
   象形小圖。載入次序：art379.js 之後、lang377.js 之前（整合者須核對
   當時最新編號與載入表）。 */
(function(){
'use strict';
if(window.ART380C)return;
var CHARS='隻條張本支枝塊片雙對群排百千顆堆幅杯';
var B=null,LOAD=0,PENDING=null,KEY={};
function srcOf(c){var u=B&&B[c];if(typeof u!=='string')return null;
 if(/^data:image\//.test(u))return u;
 return /^[A-Za-z0-9+/=]+$/.test(u)?'data:image/webp;base64,'+u:null}
var _fetch=window.fetch.bind(window);
function loadBundle(){
 if(PENDING)return PENDING;
 LOAD=1;
 PENDING=_fetch('art380c-img.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))B=j;
   document.querySelectorAll('.art380c[data-art380c]').forEach(function(x){
    var c=x.getAttribute('data-art380c'),u=srcOf(c);
    x.removeAttribute('data-art380c');
    if(u)x.innerHTML='<img class="'+(x.getAttribute('data-cls')||'ceimg')+' art380cimg" src="'+u+'" alt="">'});
   return B})
  .catch(function(){LOAD=2;return null});
 return PENDING;
}
var MERGE={'main329.json':1,'main333.json':1,'main342.json':1};
try{
 window.fetch=function(input,init){
  var url=String((input&&input.url)||input||'');
  var name=url.split('?')[0].split('/').pop();
  if(!MERGE[name])return _fetch(input,init);
  return Promise.all([_fetch(input,init),loadBundle()]).then(function(p){
   var r=p[0];if(!p[1]||!r.ok)return r;
   return r.clone().json().then(function(j){
    if(!j||typeof j!=='object')return r;
    for(var c in j){if(B[c])j[c]=B[c]}
    return new Response(JSON.stringify(j),{status:200,headers:{'Content-Type':'application/json'}});
   }).catch(function(){return r});
  });
 };
}catch(e){}
try{
 if(typeof cePic==='function'&&typeof D!=='undefined'&&!cePic._art380c){
  D.forEach(function(d){if(CHARS.indexOf(d.c)>=0)KEY[d.e]=d.c});
  var _ce=cePic;
  var _w=function(em,cls){
   var c=KEY[em];if(!c)return _ce(em,cls);
   var u=srcOf(c);
   if(u)return '<img class="'+(cls||'ceimg')+' art380cimg" src="'+u+'" alt="">';
   if(LOAD===2)return _ce(em,cls);
   loadBundle();
   return '<span class="art380c" data-art380c="'+c+'" data-cls="'+(cls||'ceimg')+'">'+_ce(em,cls)+'</span>';
  };
  _w._art380c=true;cePic=_w;window.CEPIC=_w;
  if(typeof window.ANYPIC==='function'&&!window.ANYPIC._art380c){
   var _any=window.ANYPIC;
   var _aw=function(em,ctx,cls){if(!ctx&&KEY[em])return _w(em,cls);return _any(em,ctx,cls)};
   _aw._art380c=true;window.ANYPIC=_aw;
  }
 }
}catch(e){}
window.ART380C={chars:CHARS,load:loadBundle,_test:{keys:function(){return Object.keys(KEY).length},
 has:function(c){return !!srcOf(c)},state:function(){return LOAD}}};
})();
