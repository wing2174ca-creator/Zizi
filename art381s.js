/* art381s 次要卡舊圖修復層（隔離 staging，未整合）。
   攻擊類別：主場景已換 art376 新繪本圖，但 fix372 按 onclick 裝飾的
   入口／再玩卡與 unify371 專區門面仍用舊圖。
   曲奇：fix372-act-img.json:cookies 及 unify371-z6-img.json:door-cookies
   （同一淡色攤檔圖）→ art376-img.json:open（同一青圍巾橘貓、紅頸圈
   小狗、同一小屋）。賽跑：fix372-act-img.json:race 及
   unify371-z3-img.json:door-race（有不在遊戲內的松鼠，缺小馬／烏龜）
   → art376 track＋cat/dog/bunny/pony/turtle 原角色合成，不生成新圖。
   只換圖片節點與完成頁底部留白；不改題目、答案、星星、進度、密碼、
   錄音、備份、字序或返回。圖包按需載入，失敗保留原卡，不阻互動。
   載入次序建議：art376.js 之後（整合者先核對最新編號與載入表）。 */
(function(){'use strict';
if(window.ART381S)return;
var B=null,loading=null;
function load(){if(B)return Promise.resolve(B);if(loading)return loading;
 loading=fetch('art376-img.json').then(function(r){if(!r.ok)throw 0;return r.json()})
 .then(function(j){B=j;apply();return j}).catch(function(){loading=null;return null});
 return loading}
var st=document.createElement('style');st.id='art381scss';
st.textContent='@media screen{'
+'.art381s-race{position:relative;display:block;overflow:hidden;background-size:100% 100%;background-position:center}'
+'.c372-card>.art381s-race{width:100%;aspect-ratio:4/3;border-radius:14px;margin:0 0 8px}'
+'.u371-media>.art381s-race{position:absolute;inset:0}'
+'.art381s-race img{position:absolute;object-fit:contain;filter:drop-shadow(0 3px 2px rgba(80,48,16,.35))}'
/* 完成頁捲到底：浮動導覽約 70px＋下距，body 已有 132px（routes376），
   再給控制區明確底部留白與 scroll-margin，真機字體放大亦可完整按到 */
+'#ck285Ctl,#race290Ctl{padding-bottom:28px;scroll-margin-bottom:150px}'
+'}';
document.head.appendChild(st);
function raceNode(){
 var s=document.createElement('span');s.className='art381s-race';
 s.dataset.art381s='race';s.style.backgroundImage='url("'+B.track+'")';
 [['pony',2,38,24],['bunny',20,58,20],['cat',38,34,24],['dog',60,56,22],['turtle',80,40,20]]
 .forEach(function(a){var i=document.createElement('img');i.alt='';i.src=B[a[0]];
  i.dataset.art381sAnimal=a[0];
  i.style.left=a[1]+'%';i.style.top=a[2]+'%';i.style.width=a[3]+'%';i.style.height='34%';
  s.appendChild(i)});
 return s}
function swapImg(im,kind){
 if(!im||im.dataset.art381s)return;
 if(kind==='cookies'){im.src=B.open;im.dataset.art381s='cookies'}
 else im.replaceWith(raceNode())}
function apply(){if(!B)return;try{
 document.querySelectorAll('[data-u371img="z6:door-cookies"] img')
  .forEach(function(i){swapImg(i,'cookies')});
 document.querySelectorAll('[data-u371img="z3:door-race"] img')
  .forEach(function(i){if(!i.closest('.art381s-race'))swapImg(i,'race')});
 document.querySelectorAll('button[onclick="CK285_open()"] .c372-img')
  .forEach(function(i){swapImg(i,'cookies')});
 document.querySelectorAll('button[onclick="RACE290_open()"] .c372-img')
  .forEach(function(i){swapImg(i,'race')});
}catch(e){}}
function need(){
 return !!document.querySelector('[data-u371img="z6:door-cookies"],'
  +'[data-u371img="z3:door-race"],button[onclick="CK285_open()"],'
  +'button[onclick="RACE290_open()"]')}
function scan(){if(B)apply();else if(need())load()}
var t=null;
new MutationObserver(function(){if(t)return;
 t=setTimeout(function(){t=null;scan()},40)})
 .observe(document.body,{childList:true,subtree:true});
scan();
window.ART381S={load:load,apply:apply,ready:function(){return !!B},
 _test:{keys:function(){return B?Object.keys(B):[]}}};
})();
