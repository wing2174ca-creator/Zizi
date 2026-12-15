/* 《字字有故事》v3.73 列印圖片修復（Wing 2026-12-15 真機：列印工作紙入面的圖未換）
   盤點結果：雙語詞卡仲行舊 JOB／TOPIC／CE 圖，仲有 33 張淨係表情符號；
   剪貼配對嘅舊圖問題喺 print308.js 本身修（等現行字卡主圖包）；
   迷宮只有牆線／箭咀／字，描紅同自訂字表只有格線／字形，功能線條保留；
   自製故事書已經係現行繪本圖，但舊版唔等圖包同解碼就列印。
   本檔只喺列印／預覽嗰陣按需載入現有圖包，唔增加首次載入，唔改任何
   進度、檔案、星星、家長密碼、錄音或備份格式。 */
(function(){
'use strict';
if(window.PRINT373)return;
var RETRY=[600,1500,3000],B={};
function el(id){return document.getElementById(id)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function tx(y,w,e){return eb()===2?e:(cmn()?w:y)}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
 .replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function bundle(name){
 if(B[name])return B[name];
 var p=(function attempt(n){
  return fetch(name).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){if(!j||typeof j!=='object'||Array.isArray(j))throw new Error('bad bundle');return j})
  .catch(function(){
   if(n<RETRY.length)return new Promise(function(res){setTimeout(res,RETRY[n])})
    .then(function(){return attempt(n+1)});
   delete B[name];return null; /* 下次預覽／列印可以再試，唔鎖死 */
  });
 })(0);
 B[name]=p;return p;
}
function urlOf(v){
 if(typeof v!=='string')return '';
 if(/^data:image\/(webp|png|jpeg|svg\+xml);base64,[A-Za-z0-9+/=]+$/.test(v))return v;
 if(/^[A-Za-z0-9+/=]{100,}$/.test(v))return 'data:image/webp;base64,'+v;
 return '';
}
function decodeImg(img){
 return new Promise(function(res){
  var done=false;function fin(ok){if(!done){done=true;res(!!ok&&img.naturalWidth>0)}}
  try{
   if(img.complete&&img.naturalWidth>0){fin(true);return}
   if(img.decode)img.decode().then(function(){fin(true)},function(){fin(false)});
   else{img.onload=function(){fin(true)};img.onerror=function(){fin(false)}}
  }catch(e){fin(false)}
  setTimeout(function(){fin(img.naturalWidth>0)},8000);
 });
}
function decodeSrc(src){
 return new Promise(function(res){
  var i=new Image();i.onload=function(){res(i.naturalWidth>0)};
  i.onerror=function(){res(false)};i.src=src;
  setTimeout(function(){res(i.naturalWidth>0)},8000);
 });
}

/* ---------- 雙語詞卡：逐組逐詞對返 img371 現行專區圖 ---------- */
var TOPICS=[
 ['野外動物','wildlife'],['寵物','wildlife'],['社區地方','community'],
 ['社區人物','help'],['加拿大動物','animal'],['衣著','dress'],
 ['上學英文','vocab'],['求助句子','phrase'],['健康餐盤','food'],
 ['冷靜小技巧','calm'],['情緒','emo'],['安全','safety'],
 ['天氣','weather'],['四季','season'],['種子長大','plant'],
 ['節日','fest'],['國歌','anthem'],['五感','senses'],
 ['身體部位','body'],['交通','transport'],['家人','family']
];
function topicFor(group){
 for(var i=0;i<TOPICS.length;i++)if(String(group).indexOf(TOPICS[i][0])>=0)return TOPICS[i][1];
 return '';
}
function slotFor(group,label){
 if(!window.ZZ371_IMG)return null;
 var topic=topicFor(group),slots=ZZ371_IMG.slots();
 var hit=slots.filter(function(s){return s.label===label&&(!topic||s.topic===topic)});
 if(!hit.length)hit=slots.filter(function(s){return s.label===label});
 if(!hit.length)return null;
 var rank={C:0,V:1,P:2,A:3,I:4,O:5,E:6};
 hit.sort(function(a,b){return (rank[a.kind]==null?9:rank[a.kind])-(rank[b.kind]==null?9:rank[b.kind])});
 return hit[0];
}
function slotsFor(group,label){
 if(label==='醫生、護士')return ['醫生','護士'].map(function(x){return slotFor(group,x)}).filter(Boolean);
 var s=slotFor(group,label);return s?[s]:[];
}
function fallbackHTML(label){
 return '<span class="p373-fallback" data-p373-fallback="1"><b>'+esc(label)+'</b><small>'
  +esc(tx('圖畫載入唔到，連返上網再試','圖畫未能載入，連上網路再試',
          'Picture unavailable — reconnect and try again'))+'</small></span>';
}
function setNote(root,text){
 var n=root.querySelector('.p373-note');
 if(!text){if(n)n.remove();return}
 if(!n){n=document.createElement('p');n.className='p373-note';root.insertBefore(n,root.firstChild)}
 n.textContent=text;
}
function upgradeCards(root){
 root=root||el('v2print');
 if(!root||!root.querySelector('.v2card'))return Promise.resolve({cards:0,images:0,failed:0});
 setNote(root,tx('正在載入列印圖畫……','正在載入列印圖畫……','Loading pictures for printing…'));
 var group='',jobs=[];
 Array.prototype.forEach.call(root.querySelectorAll('.v2print-sec,.v2card'),function(node){
  if(node.classList.contains('v2print-sec')){
   group=node.textContent||'';
   node.textContent=group.replace(/^[^㐀-鿿]+/,''); /* 紙本唔用表情符號做內容標記 */
   return;
  }
  var label=(node.querySelector('.v2card-c')||{}).textContent||'';
  var host=node.querySelector('.v2card-e');
  if(!host)return;
  jobs.push({group:group,label:label.trim(),host:host,slots:slotsFor(group,label.trim())});
 });
 var names={};
 jobs.forEach(function(j){j.slots.forEach(function(s){
  var t=ZZ371_IMG.target(s.target);if(t)names[t.bundle]=1})});
 return Promise.all(Object.keys(names).map(function(n){
  return bundle(n).then(function(j){return [n,j]})}))
 .then(function(pairs){
  var data={};pairs.forEach(function(p){data[p[0]]=p[1]});
  var failed=0,images=0,checks=[];
  jobs.forEach(function(j){
   var pics=j.slots.map(function(s){
    var t=ZZ371_IMG.target(s.target),u=t&&data[t.bundle]?urlOf(data[t.bundle][t.bundleKey]):'';
    return u?{s:s,t:t,u:u}:null;
   }).filter(Boolean);
   if(!pics.length||pics.length!==j.slots.length){failed++;j.host.innerHTML=fallbackHTML(j.label);return}
   j.host.innerHTML=pics.map(function(p){
    return '<img class="p373-img'+(pics.length>1?' p373-pair':'')+'" data-p373-slot="'+esc(p.s.id)
     +'" data-p373-target="'+esc(p.t.id)+'" src="'+p.u+'" alt="'+esc(p.s.label)+'">';
   }).join('');
   images+=pics.length;
   Array.prototype.forEach.call(j.host.querySelectorAll('img'),function(img){
    checks.push(decodeImg(img).then(function(ok){
     if(!ok){failed++;images--;j.host.innerHTML=fallbackHTML(j.label)}
    }));
   });
  });
  return Promise.all(checks).then(function(){
   if(root.isConnected!==false)setNote(root,failed
    ?tx('有 '+failed+' 張圖重試後仍載入唔到，已清楚標明；連返上網再預覽就會再試。',
        '有 '+failed+' 張圖重試後仍未能載入，已清楚標明；連上網路再預覽就會再試。',
        failed+' picture(s) could not load after retrying and are clearly labelled. Reconnect and preview again to retry.')
    :'');
   return {cards:jobs.length,images:images,failed:failed,bundles:Object.keys(names)};
  });
 });
}

/* 原列印函數會自己排程 window.print；截住嗰一次，等圖解碼完先真印。 */
function gatePrint(build,prep){
 return new Promise(function(resolve){
  var real=window.print,called=false;
  var timer=setTimeout(function(){finish(false)},20000);
  function finish(requested){
   if(called)return;called=true;clearTimeout(timer);window.print=real;
   Promise.resolve().then(prep).catch(function(){return null}).then(function(r){
    if(requested){try{real.call(window)}catch(e){}}
    resolve(r);
   });
  }
  window.print=function(){finish(true)};
  try{build()}catch(e){finish(false)}
 });
}
function prepPrintDOM(){
 var root=el('v2print');if(!root)return Promise.resolve({images:0,failed:0});
 var imgs=Array.prototype.slice.call(root.querySelectorAll('img'));
 var svgs=Array.prototype.slice.call(root.querySelectorAll('svg image'));
 return Promise.all(imgs.map(decodeImg).concat(svgs.map(function(n){
  return decodeSrc(n.getAttribute('href')||n.getAttribute('xlink:href')||'')})))
 .then(function(oks){
  return {images:oks.length,failed:oks.filter(function(x){return !x}).length,
   noart:root.querySelectorAll('.f363c-noart').length};
 });
}

function install(){
 try{
  if(window.V2&&!V2._p373){
   var origPreview=V2.previewPrint,origTog=V2.printTog,origAll=V2.printAll;
   V2.previewPrint=function(){
    var r=origPreview.apply(this,arguments);
    if(document.body.classList.contains('v2showprint'))upgradeCards();
    return r;
   };
   V2.printCards=function(){
    var was=document.body.classList.contains('v2showprint');
    origPreview(); /* 只借原 builder 砌 #v2print，之後還原預覽狀態 */
    document.body.classList.toggle('v2showprint',was);
    return upgradeCards().then(function(r){
     try{window.print()}catch(e){}
     return r;
    });
   };
   V2.printTog=function(){var r=origTog.apply(this,arguments);
    if(document.body.classList.contains('v2showprint'))upgradeCards();return r};
   V2.printAll=function(){var r=origAll.apply(this,arguments);
    if(document.body.classList.contains('v2showprint'))upgradeCards();return r};
   V2._p373=true;
  }
 }catch(e){}
 try{
  if(window.P308&&!P308._p373print){
   var origSheetPrint=P308.print;
   P308.print=function(){return gatePrint(function(){origSheetPrint()},prepPrintDOM)};
   P308._p373print=true;
  }
 }catch(e){}
 try{
  if(window.FEAT363&&!FEAT363._p373){
   var origBook=FEAT363.printBook;
   FEAT363.printBook=function(){
    var t=FEAT363._test||{};
    var loaders=[t.loadImg,t.loadImgC,t.loadImgC2,t.loadImg367].filter(function(f){return typeof f==='function'});
    return Promise.all(loaders.map(function(f){
     return new Promise(function(res){try{f(res)}catch(e){res()}})}))
    .then(function(){
     return gatePrint(function(){origBook()},function(){
      return prepPrintDOM().then(function(r){
       var root=el('v2print');
       if(root&&(r.failed||r.noart)){
        var n=document.createElement('p');n.className='p373-note';
        n.textContent=tx('有圖畫重試後仍載入唔到，呢幾頁會出文字卡；連返上網再列印就會再試。',
         '有圖畫重試後仍未能載入，這幾頁會顯示文字卡；連上網路再列印就會再試。',
         'Some pictures could not load after retrying, so those pages show a text card. Reconnect and print again to retry.');
        root.insertBefore(n,root.firstChild);
       }
       return r;
      });
     });
    });
   };
   FEAT363._p373=true;
  }
 }catch(e){}
}
try{
 var st=document.createElement('style');
 st.textContent=
  '.p373-note{background:#fff3d6;border:2px solid #e6b93d;border-radius:12px;padding:10px 12px;'
 +'font-size:15px;font-weight:700;color:#4a3800}'
 +'.v2card-e .p373-img{display:inline-block;width:100%;height:150px;object-fit:contain;'
 +'border-radius:10px;vertical-align:middle;background:#fff8ec}'
 +'.v2card-e .p373-pair{width:49%}'
 +'.p373-fallback{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;'
 +'height:150px;border:2px dashed #999;border-radius:10px;background:#f4f4f4;color:#333;padding:8px;box-sizing:border-box}'
 +'.p373-fallback b{font-size:24px}.p373-fallback small{font-size:13px;line-height:1.4}'
 +'@media print{'
 +'.v2card-e .p373-img{height:36mm;print-color-adjust:exact;-webkit-print-color-adjust:exact}'
 +'.p373-fallback{height:36mm;print-color-adjust:exact;-webkit-print-color-adjust:exact}'
 +'#v2print .f363c-art>img{object-fit:contain}'
 +'}';
 document.head.appendChild(st);
}catch(e){}
install();
window.PRINT373={_test:{RETRY:RETRY,upgradeCards:upgradeCards,slotFor:slotFor,
 slotsFor:slotsFor,prepPrintDOM:prepPrintDOM,bundle:bundle,install:install}};
})();
