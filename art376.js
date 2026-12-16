/* art376 內頁圖畫一致：貓貓賣曲奇＋動物賽跑繪本視覺覆蓋。
   只換圖畫資產與場景樣式；不改題目、計分、星星、朗讀、返回或欄數邏輯。
   原邏輯錨點：index.html CK285_*（約21352行）、RACE290_*（約21654行）。
   圖片按需載入 art376-img.json（開啟任一遊戲時才抓，失敗保留原版不阻玩）。 */
(function(){'use strict';
var B=null,loading=null,AN=['cat','dog','bunny','pony','turtle'];
function load(){if(B)return Promise.resolve(B);if(loading)return loading;
 loading=fetch('art376-img.json').then(function(r){if(!r.ok)throw 0;return r.json()})
 .then(function(j){B=j;apply();return j}).catch(function(){loading=null;return null});return loading}
var st=document.createElement('style');st.id='art376css';
st.textContent=
'.ck285-stage.art376{height:auto;aspect-ratio:4/3;max-width:560px;background-size:cover;background-position:center;border-color:#d9b380;box-shadow:0 6px 18px rgba(122,78,32,.22)}'
+'.ck285-stage.art376 .ck285-house,.ck285-stage.art376 .ck285-roof,.ck285-stage.art376 .ck285-door,.ck285-stage.art376 .ck285-dog,.ck285-stage.art376 .ck285-cat,.ck285-stage.art376 .ck285-mini,.ck285-stage.art376 .ck285-phone{display:none!important}'
+'.ck285-stage.art376 .ck285-tray{background:repeating-linear-gradient(0deg,rgba(255,250,238,.94) 0 12px,rgba(226,96,63,.28) 12px 24px),repeating-linear-gradient(90deg,rgba(255,250,238,.94) 0 12px,rgba(226,96,63,.28) 12px 24px);border:2px solid rgba(168,111,44,.75);box-shadow:0 4px 10px rgba(80,48,16,.35);bottom:6px}'
+'.ck285-stage.art376 .ck285-stack{bottom:4px;gap:5px}'
+'.ck285-stage.art376 .ck285-ck{width:58px;height:58px}'
+'.ck285-stage.art376 .ck285-stack .ck285-ck{width:48px;height:48px}'
+'.ck285-stage.art376 .ck285-ck img.art376cookie{width:100%;height:100%;object-fit:contain;display:block;filter:drop-shadow(0 2px 2px rgba(80,48,16,.4));pointer-events:none}'
+'.ck285-stage.art376.art376tray{height:clamp(420px,124vw,570px);aspect-ratio:auto;background-size:100% auto;background-position:center top;background-repeat:no-repeat;background-color:#e9c891}'
+'.ck285-stage.art376 .ck285-cnt{background:rgba(255,250,238,.95);border:3px solid #e2603f;box-shadow:0 3px 8px rgba(80,48,16,.3)}'
+'.race290-stage.art376{max-width:560px;background-size:100% 100%;background-position:center top;border-color:#d9b380;box-shadow:0 6px 18px rgba(122,78,32,.22);padding:92px 8px 10px}'
+'.race290-stage.art376 .race290-pickbtn{background:transparent;border:0;min-width:100px;padding:4px 6px}'
+'.race290-stage.art376 .race290-pickanw{width:112px;height:92px}'
+'.race290-stage.art376 .race290-pickanw img{width:112px;height:92px;object-fit:contain;filter:drop-shadow(0 4px 3px rgba(80,48,16,.35))}'
+'.race290-stage.art376 .race290-pickname{background:rgba(255,250,238,.95);border:2px solid #d9b380;border-radius:999px;padding:1px 14px}'
+'.race290-stage.art376 .race290-lane{height:76px;border-bottom:3px dashed rgba(255,250,238,.9)}'
+'.race290-stage.art376 .race290-lane.me{background:rgba(255,213,79,.38);box-shadow:inset 0 0 0 2px rgba(226,96,63,.55)}'
+'.race290-stage.art376 .race290-lane.me .race290-anw{box-shadow:none;background:none;border-radius:0}'
+'.race290-stage.art376 .race290-run{top:12px}'
+'.race290-stage.art376 .race290-anw{width:52px;height:62px}'
+'.race290-stage.art376 .race290-anw img{width:52px;height:62px;object-fit:contain;filter:drop-shadow(0 3px 2px rgba(80,48,16,.4))}'
+'.race290-stage.art376 .race290-fin{box-shadow:0 0 0 2px rgba(68,68,68,.6)}'
+'@media(max-width:430px){.race290-stage.art376 .race290-pickanw,.race290-stage.art376 .race290-pickanw img{width:98px;height:82px}.ck285-stage.art376 .ck285-ck{width:52px;height:52px}}';
document.head.appendChild(st);
function strip(root){if(!root)return;var w=document.createTreeWalker(root,4),n,ns=[];
 while(n=w.nextNode())ns.push(n);
 ns.forEach(function(n){var v=n.nodeValue.replace(/🐱|🏃|🚪|🎉|🤔|📞|🏁|🔁/g,'').replace(/🏆/g,'★').replace(/❌/g,'✕').replace(/⭐/g,'★');
  if(v!==n.nodeValue)n.nodeValue=v})}
function cookie(){var s=document.getElementById('ck285Stage');if(!s||!B)return;
 var door=s.querySelector('.ck285-door'),scene;
 if(door)scene=door.classList.contains('open')?'open':'knock';
 else if(s.querySelector('.ck285-phone'))scene='phone';
 else scene='kitchen'; /* 5塊/+4/結尾共用同一廚房同一貓狗，曲奇數量由程式盤面顯示 */
 s.classList.add('art376');s.classList.toggle('art376tray',!!s.querySelector('.ck285-tray'));
 if(s.dataset.art376!==scene){s.dataset.art376=scene;s.style.backgroundImage='url("'+B[scene]+'")'}
 s.querySelectorAll('.ck285-ck').forEach(function(c){var svg=c.querySelector('svg');
  if(svg){var i=document.createElement('img');i.className='art376cookie';i.alt='';i.src=B.cookie;svg.replaceWith(i)}});
 strip(s.parentElement)}
function race(){var s=document.getElementById('race290Stage');if(!s||!B)return;
 s.classList.add('art376');
 if(s.dataset.art376!=='track'){s.dataset.art376='track';s.style.backgroundImage='url("'+B.track+'")'}
 s.querySelectorAll('.race290-pickbtn').forEach(function(b,i){setAnimal(b.querySelector('.race290-pickanw'),i)});
 s.querySelectorAll('.race290-lane').forEach(function(l,i){setAnimal(l.querySelector('.race290-anw'),i)});
 strip(s.parentElement)}
function setAnimal(w,i){if(!w||!AN[i]||w.dataset.art376===AN[i])return;w.dataset.art376=AN[i];
 w.innerHTML='<img alt="" src="'+B[AN[i]]+'">'}
function apply(){try{cookie();race()}catch(e){}}
var t=null,ob=new MutationObserver(function(){if(!B)return;if(t)return;t=setTimeout(function(){t=null;apply()},20)});
function watch(){var e=document.getElementById('sj');if(e)ob.observe(e,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})}
['CK285_open','RACE290_open'].forEach(function(name){var f=window[name];
 if(typeof f==='function'&&!f._art376){var w=function(){var a=arguments,self=this;
   if(B){var r=f.apply(self,a);apply();return r}
   load().then(function(){f.apply(self,a);apply()})};
  w._art376=1;w._art376orig=f;window[name]=w}});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
window.ART376={load:load,apply:apply,ready:function(){return !!B}};
})();
