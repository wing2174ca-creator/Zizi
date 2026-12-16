/* 《字字有故事》龍捲風安全圖修復層（art381t）
   v161 安全審查：點解小百科（science369 自然篇）龍捲風首兩格及列表縮圖，
   小朋友與貓在戶外草原、接近風暴，與「跟大人留在室內、遠離窗戶、
   不要出去看」不一致。本層以版本化新圖包 art381t-img.json 取代：
   第 1 格遠遠的草原雷雨雲和雨、第 2 格遠處漏斗形空氣柱碰到地面，
   兩格均無人物、無動物；第 3 格原圖無人物、第 4 格原圖小朋友與
   可信任的大人在室內、遠離窗戶，均保留不動。縮圖同步更換。
   做法跟隨 art380c：攔截舊圖包 fetch 後合併，不原地覆蓋 sci369b／
   sci369t 舊圖包。安全優先：新圖包載入失敗時刪除舊龍捲風首兩格及
   縮圖鍵，畫面顯示文字與佔位，永遠不退回戶外舊圖；其餘圖不受影響。
   圖包按需載入（只在舊圖包被請求時），不改進度、星星、密碼、錄音、
   備份、字序、題目或答案，無任何儲存寫入。
   載入次序：print308 載入表最後（safety377 之後），確保包住當時
   現行的 window.fetch；science369 的圖包 fetch 只在進入列表／篇章
   時發生，遲於全部模組載入。 */
(function(){
'use strict';
if(window.ART381T)return;
var B=null,LOAD=0,PENDING=null;
var _fetch=window.fetch.bind(window);
function loadBundle(){
 if(PENDING)return PENDING;
 LOAD=1;
 PENDING=_fetch('art381t-img.json').then(function(r){
  if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){LOAD=2;
   if(j&&typeof j==='object'&&!Array.isArray(j))B=j;
   return B})
  .catch(function(){LOAD=2;return null});
 return PENDING;
}
var TARGETS={'sci369b-img.json':[['tornado-1','tornado-1'],['tornado-2','tornado-2']],
             'sci369t-img.json':[['tornado','tornado-thumb']]};
try{
 window.fetch=function(input,init){
  var url=String((input&&input.url)||input||'');
  var name=url.split('?')[0].split('/').pop();
  if(!TARGETS[name])return _fetch(input,init);
  return Promise.all([_fetch(input,init),loadBundle()]).then(function(p){
   var r=p[0];if(!r.ok)return r;
   return r.clone().json().then(function(j){
    if(!j||typeof j!=='object'||Array.isArray(j))return r;
    TARGETS[name].forEach(function(pair){
     delete j[pair[0]]; /* 新圖缺失也不退回戶外舊圖 */
     if(p[1]&&typeof p[1][pair[1]]==='string')j[pair[0]]=p[1][pair[1]];
    });
    return new Response(JSON.stringify(j),
     {status:200,headers:{'Content-Type':'application/json'}});
   }).catch(function(){return r});
  });
 };
}catch(e){}
window.ART381T={load:loadBundle,_test:{
 state:function(){return LOAD},
 keys:function(){return B?Object.keys(B).sort():[]},
 src:function(k){return B&&typeof B[k]==='string'?B[k]:''}}};
})();
