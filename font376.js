/* 《字字有故事》v3.76 字體比例與卡片標題修復（獨立外部檔，須在 lang375.js 之後載入）。
   成因（真瀏覽器延遲圖片包重現）：純英文模式圖片未到時，unify371 的圖片後備
   文字（.u371-fb，aria-hidden）與卡片標題相同；lang375 的「同一按鈕重複英文
   只留一份」先看見後備文字，遂把真正的標題 <b> 以行內 display:none 隱藏。
   圖片到達後後備文字被圖片取代，但標題仍被隱藏，只剩 14px 說明，故重新載入
   後看來「字變得很細」。實測 768×1024 純英文主頁 12 張卡有 10 張標題被隱藏；
   「Character of the day　日」因標題含中文字不合英文去重規則而倖存，與真機
   截圖一致。中文及中英對照不受該去重影響。
   修復一：主殼卡片標題與說明永遠顯示（!important 勝過行內 display:none）。
   修復二：通用守衛——按鈕／格子內被行內隱藏的英文文字，若同按鈕內已無另一份
   可見相同文字，即還原顯示；真正重複者（後備文字仍在）維持隱藏。涵蓋
   img371 的 .zz371-fbtext 等同類後備標籤。
   修復三：字體隨視窗放大。原設計全部固定像素：手機與平板同為標題 19px、
   說明 14px、中英對照英文 12px，但平板圖片由 168px 放大至 232px（主圖
   354px 至 732px），比例失衡。手機只輕微加大（絕不變細），640px 以上
   共用版型整體放大；卡片改自然高度，消除等高格內大量空白。
   全部規則限 @media screen：列印不變。學習大字（.big .c、.cell .c、.opt）、
   描紅畫布、遊戲場景固定尺寸一律不碰。不改內容、進度、星星、密碼、錄音、
   備份格式、返回行為或應用程式版本。 */
(function(){
'use strict';
if(window.FONT376)return;
var EN='.u371-en,.e368-en,.zz371-en,.sci369-en,.why373-en,.why373-eninline,.sp371-en,.ms308-en,.pen';
var css='@media screen{'
/* 標題永遠顯示；對照英文隨母字縮放並加深顏色（原 --acc2 #4cb7a5 在白底對比約 2.4:1） */
+'.u371-meta>b{display:block!important}.u371-meta>small{display:block!important}'
+':root{--zz376en:#146b5c}'
+'@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--zz376en:#7fd8c6}}'
+':root[data-theme="dark"]{--zz376en:#7fd8c6}'
+EN+'{color:var(--zz376en)}'
+'.u371-en{font-size:max(13.5px,.8em)}'
+'[style*="font-size:12px"]{font-size:14px!important}'
+'[style*="font-size:13px"]{font-size:14.5px!important}'
/* 手機：只加大，不變細 */
+'.u371 h3.u371-sec{font-size:22px}'
+'.u371-meta b{font-size:20px;line-height:1.3}'
+'.u371-meta small{font-size:15px;line-height:1.45}'
+'.u371-big .u371-meta b{font-size:25px}'
+'.u371-meta{min-height:0;gap:4px;padding:11px 13px 14px}'
+'.u371-grid{align-items:start}'
+'.u371-who small{font-size:15px}'
+'.u371-pill{font-size:16px;min-height:50px}'
+'.sub{font-size:15px}'
+'.ms308-badge{font-size:13px}.ms308-safe{font-size:14px}.ms308-word{font-size:16px}'
+'.sci369-tiletx small,.f363-tiletx small,.zz371-card .zz371-sub,.why373-talksub,.sp371-meta{font-size:14px}'
+'.c372-grid{font-size:17px!important}.c372-big{font-size:20px!important}'
+'.tab{min-height:44px}'
+'#v231nav button{font-size:16px!important;min-height:50px!important}'
+'.avit,.avit .avpr,.avit .avown,.avit .avstk,.avcolname295,.avnote295{font-size:14px!important}'
+'.sci369-word small,.why373-word small{font-size:14px}'
+'body{padding-bottom:calc(104px + env(safe-area-inset-bottom,0px))}'
/* 平板及以上：圖片放大，文字同步放大 */
+'@media(min-width:640px){'
+'body{font-size:19px}'
+'h1{font-size:29px}.sub{font-size:17px}.sec{font-size:20px}.warn{font-size:16px}'
+'.tab{font-size:17.5px;min-height:50px;padding:8px 18px}'
+'.cell .j{font-size:15px}.tile small{font-size:15px}.sc .cap{font-size:17px}'
+'.btn{min-height:54px}.bar>.btn{font-size:17.5px}'
+'.u371 h3.u371-sec{font-size:27px;margin:24px 0 12px}'
+'.u371-meta b{font-size:24px}'
+'.u371-meta small{font-size:17.5px}'
+'.u371-big .u371-meta b{font-size:32px}'
+'.u371-big .u371-meta small{font-size:18.5px}'
+'.u371-meta{padding:13px 16px 17px;gap:5px}'
+'.u371-grid{gap:18px}'
+'.u371-who b{font-size:26px}.u371-who small{font-size:17px}'
+'.u371-pill{font-size:17.5px;min-height:54px;padding:8px 18px}'
+'.u371-btn{font-size:19px;min-height:58px}.u371-btn2{font-size:18.5px;min-height:58px}'
+'.u371-chip{font-size:18px;min-height:56px}'
+'.u371-ptabs button{font-size:18px;min-height:56px}'
+'.u371-p select,.u371-p input{font-size:17.5px;min-height:54px}'
+'.u371-note{font-size:19px}'
+'.ms308-title{font-size:22px}.ms308-text{font-size:20px}.ms308-safe{font-size:16px}'
+'.ms308-badge{font-size:14px}.ms308-word{font-size:17px}.ms308-en{font-size:16px}'
+'.e368-name,.e368-who{font-size:24px}.e368-whosub,.e368-full,.e368-form label{font-size:16.5px}'
+'.e368-title .tg{font-size:17px}.e368-rib,.e368-chip,.e368-dress{font-size:15.5px}.e368-go{font-size:19px}'
+'.sci369-tiletx b,.f363-tiletx b,.f363b-card b,.f363c-card b{font-size:22px}'
+'.sci369-tiletx small,.f363-tiletx small,.f363b-card small,.zz371-card .zz371-sub{font-size:16px}'
+'.sci369-text{font-size:22px}.why373-text,.sp371-text{font-size:20.5px}'
+'.sci369-q,.why373-q{font-size:21px}.sci369-opt,.sp371-opt{font-size:19px}'
+'.sci369-ct,.why373-ct{font-size:18px}.sci369-num,.why373-num{font-size:17px}'
+'.sci369-en,.why373-en{font-size:16.5px}.sci369-spk,.why373-spk{font-size:17px}'
+'.sci369-word small,.why373-word small{font-size:15px}'
+'.why373-talkq{font-size:20px}.why373-talksub{font-size:16px}'
+'.sp371-ct b{font-size:23px}.sp371-meta{font-size:16px}.sp371-enname{font-size:16.5px}'
+'.f363-desc,.f363-big,.f363-act,.f363c-big{font-size:20px}'
+'.f363b-task{font-size:22px}.f363b-say{font-size:16.5px}.f363b-msg,.f363c-msg{font-size:19px}'
+'.f363-nname{font-size:16px}.f363-star{font-size:15px}'
+'.i304-mean{font-size:17.5px}.i304-step{font-size:15.5px}.i304-btn{font-size:17.5px}.i304-feed{font-size:17.5px}'
+'.c372-grid{font-size:19px!important}.c372-big{font-size:22px!important}'
+'#rpg374root .stat span{font-size:15px}#rpg374root .stage b{font-size:19px}#rpg374root .zone b{font-size:22px}'
+'.avgbtn300{font-size:17px}'
+'.avit,.avit .avpr,.avit .avown,.avit .avstk,.avcolname295,.avnote295{font-size:15.5px!important}'
+'#v267bar button{font-size:17px}'
+'#v231nav button{font-size:17.5px!important;min-height:54px!important}'
+'.v222clamp{max-height:112px}.v222clamp.open{max-height:none}'
+'[style*="font-size:12px"]{font-size:15.5px!important}'
+'[style*="font-size:13px"]{font-size:16px!important}'
+'}'
+'@media(min-width:900px){.u371 h3.u371-sec{font-size:28px}.u371-big .u371-meta b{font-size:34px}}'
+'}';
try{var st=document.createElement('style');st.id='font376css';st.textContent=css;document.head.appendChild(st)}catch(e){}
/* 通用守衛：還原「後備文字已消失、卻仍被去重隱藏」的英文標題 */
function norm(s){return String(s||'').replace(/\s+/g,' ').trim()}
function guard(){
 try{
  document.querySelectorAll('button,.cell').forEach(function(e){
   var hid=[];
   e.querySelectorAll('span,small,b').forEach(function(x){
    if(x.style&&x.style.display==='none'&&/^[A-Za-z][A-Za-z '\-]{2,}$/.test(norm(x.textContent)))hid.push(x)});
   if(!hid.length)return;
   var vis={},w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,null,false),n;
   while((n=w.nextNode())){
    var p=n.parentNode,off=false,q=p;
    while(q&&q!==e){if(q.style&&q.style.display==='none'){off=true;break}q=q.parentNode}
    if(!off){var t=norm(n.nodeValue);if(t)vis[t]=1}}
   hid.forEach(function(x){if(!vis[norm(x.textContent)])x.style.display=''});
  });
 }catch(e){}
}
var t=null;
try{new MutationObserver(function(){if(t)return;t=setTimeout(function(){t=null;guard()},120)})
  .observe(document.body,{childList:true,subtree:true});
 setInterval(guard,700);}catch(e){}
setTimeout(guard,200);
window.FONT376={guard:guard};
})();
