/* 《字字有故事》髮色（Wing 2026-12-17 拍板）
   六色：黑色／深啡／淺啡／金免費，粉紅／紫各 30 星；每名兒童各自擁有選擇，
   解鎖一次全部造型共用；造型永不收真錢，星星不足不出現付費提示。
   做法：版本化遮罩包 hair392-masks.json（按需載入）＋裝置內即時重著色＋
   記憶體快取；遮罩包／遮罩缺失、計算失敗、不支援畫布，一律顯示原圖。
   集中入口：index 的 avStage297 在男孩後備判斷之後呼叫 tag() 標記主角圖，
   所以遮罩跟實際顯示圖片；雪地冒險換去背圖後標記保留（標記放在 src 之後），
   有 data-rpgimg 時以去背包的實際性別／服裝選遮罩。眼鏡帽飾相框寵物是
   疊加層，本模組只換主角圖 src，錨點不改。

   遮罩包格式（遮罩工作者介面規格）：
   {"version":1,"masks":{
     "girl:out_daily2":{"m":"data:image/webp;base64,....","orig":"hc_black"},
     "girl:out_princess":{"m":"data:image/webp;base64,....","orig":"hc_brown",
                          "lum":[30,170]}}}
   - 鍵：<girl|boy>:<outfit id>，共 68（亦接受 girl-out_daily2 寫法）。
   - m：與原圖同尺寸的灰階遮罩完整 data URI（webp 或 png），255＝頭髮、
     0＝不是頭髮，邊緣羽化請預先烘焙入灰階；亦接受值直接是字串（當作 m）。
   - orig：原圖髮色編號。選中色等於 orig 時直接用原圖；女孩太空員／英雄／
     公主原啡髮標 hc_orig_brown（非可選色），六色全部真重著色，黑色不會拿
     啡髮原圖冒充（黑色調色盤見 PAL）。缺 orig 當作 hc_black。比較須直接比
     字串，不可經 valid()（會把 hc_orig_brown 誤映射為黑色）。
   - 羽化：審查遮罩為二值，審查圖以高斯模糊半徑 0.65 羽化；打包時同一參數
     烘焙入灰階，裝置不重複模糊。lum 不提供：審查公式用原明暗，原啡髮明暗
     範圍與黑髮重疊，正規化反而偏離已實看效果。
   - lum：可選 [暗,光] 原圖頭髮明暗範圍，原啡髮等明暗與黑髮差遠的資產
     請提供，執行時先正規化明暗再套調色盤，保留髮絲與高光。 */
window.HAIR392=(function(){
'use strict';
var COLS=[
 {id:'hc_black',price:0, sw:'#33302e',y:'黑色',m:'黑色',e:'Black'},
 {id:'hc_dbrown',price:0,sw:'#5a3a24',y:'深啡色',m:'深棕色',e:'Dark brown'},
 {id:'hc_brown',price:0, sw:'#a8743f',y:'淺啡色',m:'淺棕色',e:'Light brown'},
 {id:'hc_gold',price:0,  sw:'#e3b94e',y:'金色',m:'金色',e:'Gold'},
 {id:'hc_pink',price:30, sw:'#f28bb4',y:'粉紅色',m:'粉紅色',e:'Pink'},
 {id:'hc_purple',price:30,sw:'#9b7ed9',y:'紫色',m:'紫色',e:'Purple'}];
var MAP={}; COLS.forEach(function(c){MAP[c.id]=c});
/* 調色盤沿用 2026-12-17 樣本（陰影／主色／高光）；黑色盤供原啡髮造型用 */
var PAL={
 hc_black:[[20,18,17],[48,44,42],[118,108,98]],
 hc_dbrown:[[34,20,14],[84,51,33],[150,106,74]],
 hc_brown:[[72,43,25],[150,98,59],[212,165,118]],
 hc_gold:[[108,74,26],[209,162,74],[248,219,150]],
 hc_pink:[[128,63,94],[228,138,178],[252,198,222]],
 hc_purple:[[56,39,94],[128,94,178],[194,164,228]]};
function eb(){ try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0} }
function cmn(){ try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false} }
function T(y,m,e){ var b=eb(),z=cmn()?m:y; return b===2?e:(b===1?z+' · '+e:z); }
function name(c){ return T(c.y,c.m,c.e); }
function valid(id){ return MAP[id]?id:'hc_black'; }
function owned(d,id){ var c=MAP[id]; if(!c) return false;
 return c.price===0||(Array.isArray(d.ownedColors)&&d.ownedColors.indexOf(id)>=0); }

/* 舊存檔正規化：有效自然色保留；粉紅／紫未擁有或無效值（包括已退星的
   紅／藍）回黑色；不送出、不再退星、不扣星。金色不自動寫入擁有清單，
   免費以價格判斷，避免全新兒童被誤判為已有內容。冪等。 */
function normalize(d){
 if(!d||typeof d!=='object') return false;
 var ch=false;
 if(!Array.isArray(d.ownedColors)){ d.ownedColors=['hc_black','hc_dbrown','hc_brown']; ch=true; }
 var seen={},keep=[];
 d.ownedColors.forEach(function(id){ if(MAP[id]&&!seen[id]){ seen[id]=1; keep.push(id); } });
 if(keep.length!==d.ownedColors.length){ d.ownedColors=keep; ch=true; }
 var c=valid(d.hairColor);
 if(!owned(d,c)) c='hc_black';
 if(d.hairColor!==c){ d.hairColor=c; ch=true; }
 return ch;
}
function normalizeAll(cur){
 var ch=normalize(cur);
 try{ var P=window.V2&&V2.getProfiles&&V2.getProfiles();
  if(P&&Array.isArray(P.profiles)) P.profiles.forEach(function(p){
   if(p&&p.av259&&p.av259!==cur&&normalize(p.av259)) ch=true; });
 }catch(e){}
 return ch;
}

/* ---------- 中央標記（avStage297 呼叫；標記放在 src 之後） ---------- */
function tag(img,w){
 try{
  if(!img||!w||!/^out_[a-z0-9_]+$/.test(w.outfit||'')) return img;
  var g392=w.gender==='boy'?'boy':'girl',c392=valid(w.hc);
  var a=' data-hair392="'+g392+'|'+w.outfit+'|'+c392+'"';
  try{ var cu=(typeof CACHE!=='undefined')&&CACHE['n|'+g392+'|'+w.outfit+'|'+c392];
   if(cu) img=img.replace(/src="[^"]{0,2000000}"/,'src="'+cu+'"'); }catch(e2){}
  if(img.indexOf(' draggable')>=0) return img.replace(' draggable',a+' draggable');
  return img.replace(/>$/,a+'>');
 }catch(e){ return img; }
}

/* ---------- 遮罩包＋重著色 ---------- */
var PACK=null,LOAD=0,WAIT=[],CACHE={},MASKIMG={},QUEUE=[],BUSY=false;
function loadPack(cb){
 if(LOAD===2){ cb(PACK); return; }
 WAIT.push(cb); if(LOAD===1) return; LOAD=1;
 function done(p){ PACK=p; LOAD=2; var q=WAIT; WAIT=[]; q.forEach(function(f){try{f(PACK)}catch(e){}}); }
 try{
  fetch('hair392-masks.json').then(function(r){ if(!r.ok) throw new Error('http'); return r.json(); })
  .then(function(j){ done(j&&typeof j==='object'&&j.masks&&typeof j.masks==='object'?j:null); })
  .catch(function(){ done(null); });
 }catch(e){ done(null); }
}
function maskOf(g,out){
 if(!PACK) return null;
 var v=PACK.masks[g+':'+out]||PACK.masks[g+'-'+out];
 if(typeof v==='string') v={m:v};
 if(!v||typeof v.m!=='string'||!/^data:image\/(webp|png);base64,[A-Za-z0-9+/=]+$/.test(v.m)) return null;
 return v;
}
function imgOf(src,cb){
 var i=new Image();
 i.onload=function(){ cb(i); }; i.onerror=function(){ cb(null); };
 i.src=src;
}
function clamp(x,a,b){ return x<a?a:(x>b?b:x); }
function recolor(src,mk,col,cb){
 imgOf(src,function(im){
  if(!im||!im.naturalWidth){ cb(null); return; }
  var key=mk.m.length+':'; for(var q=0;q<mk.m.length;q+=97) key+=mk.m.charCodeAt(q)+','; key+=mk.m.slice(-48);
  function go(mi){
   if(!mi){ cb(null); return; }
   try{
    var w=im.naturalWidth,h=im.naturalHeight;
    var cv=document.createElement('canvas'); cv.width=w; cv.height=h;
    var cx=cv.getContext('2d'); if(!cx){ cb(null); return; }
    cx.drawImage(im,0,0);
    var mc=document.createElement('canvas'); mc.width=w; mc.height=h;
    var mx=mc.getContext('2d'); if(!mx){ cb(null); return; }
    mx.drawImage(mi,0,0,w,h);
    var D=cx.getImageData(0,0,w,h),M=mx.getImageData(0,0,w,h).data,d=D.data;
    var pal=PAL[col],lum=Array.isArray(mk.lum)&&mk.lum.length===2?mk.lum:null;
    for(var i=0;i<d.length;i+=4){
     var a=M[i]/255; if(a<=0||d[i+3]===0) continue;
     var L=(d[i]+d[i+1]+d[i+2])/3;
     if(lum&&lum[1]>lum[0]) L=14+(L-lum[0])*146/(lum[1]-lum[0]);
     var t1=clamp((L-14)/44,0,1),t2=clamp((L-62)/98,0,1);
     var tex=1+clamp((L-65)/220,-.12,.18);
     for(var k=0;k<3;k++){
      var c=pal[0][k]*(1-t1)+pal[1][k]*t1;
      c=clamp((c*(1-t2)+pal[2][k]*t2)*tex,0,255);
      d[i+k]=d[i+k]*(1-a)+c*a;
     }
    }
    cx.putImageData(D,0,0);
    cb(cv.toDataURL('image/webp',0.92));
   }catch(e){ cb(null); }
  }
  if(MASKIMG[key]) go(MASKIMG[key]);
  else imgOf(mk.m,function(mi){ if(mi) MASKIMG[key]=mi; go(mi); });
 });
}
function apply(el){
 try{
  var spec=(el.getAttribute('data-hair392')||'').split('|');
  if(spec.length!==3) return;
  var g=spec[0],out=spec[1],col=valid(spec[2]),variant='n';
  var rpg=el.getAttribute('data-rpgimg');
  if(rpg){ /* 雪地去背圖：以實際圖包為準 */
   var m=/^rpg374([gh]):(out_[a-z0-9_]+)$/.exec(rpg);
   if(!m) return; g=m[1]==='h'?'boy':'girl'; out=m[2]; variant='r';
  }
  var src=el.getAttribute('src')||'';
  if(src.length<1000||src.indexOf('data:image/gif')===0) return; /* 佔位圖，等真圖 */
  if(el._h392done===src) return;
  var key=variant+'|'+g+'|'+out+'|'+col;
  if(CACHE[key]){ el._h392done=CACHE[key]; if(src!==CACHE[key]) el.src=CACHE[key]; return; }
  if(el._h392pend===key+'|'+src.length) return;
  el._h392pend=key+'|'+src.length;
  QUEUE.push(function(next){
   loadPack(function(){
    var mk=maskOf(g,out);
    if(!mk||(mk.orig||'hc_black')===col){ next(); return; } /* 原圖即選中色／缺遮罩：原圖 */
    recolor(src,mk,col,function(u){
     if(u){ CACHE[key]=u;
      /* 同一造型在畫面所有位置一併換 */
      try{ document.querySelectorAll('img[data-hair392]').forEach(function(x){
        var s=(x.getAttribute('data-hair392')||'').split('|'),rp=x.getAttribute('data-rpgimg');
        var gg=s[0],oo=s[1],vv='n';
        if(rp){ var mm=/^rpg374([gh]):(out_[a-z0-9_]+)$/.exec(rp); if(mm){ gg=mm[1]==='h'?'boy':'girl'; oo=mm[2]; vv='r'; } }
        if(vv+'|'+gg+'|'+oo+'|'+valid(s[2])===key&&(x.getAttribute('src')||'').length>=1000){
         x._h392done=u; x.src=u; }
       }); }catch(e){}
     }
     next();
    });
   });
  });
  pump();
 }catch(e){}
}
function pump(){
 if(BUSY||!QUEUE.length) return; BUSY=true;
 var job=QUEUE.shift();
 /* 逐張讓出主執行緒：造型清單多張重著色不卡畫面 */
 setTimeout(function(){ try{ job(function(){ BUSY=false; pump(); }); }
  catch(e){ BUSY=false; pump(); } },0);
}
function scan(root){
 try{
  if(root&&root.tagName==='IMG'&&root.getAttribute('data-hair392')) apply(root);
  if(root&&root.querySelectorAll) root.querySelectorAll('img[data-hair392]').forEach(apply);
 }catch(e){}
}
try{
 if(typeof MutationObserver!=='undefined'){
  var mo=new MutationObserver(function(rs){
   rs.forEach(function(r){
    if(r.type==='attributes'){ if(r.target.getAttribute&&r.target.getAttribute('data-hair392')) apply(r.target); }
    else if(r.addedNodes) r.addedNodes.forEach(function(n){ if(n.nodeType===1) scan(n); });
   });
  });
  var start=function(){ mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src']}); scan(document.body); };
  if(document.body) start(); else document.addEventListener('DOMContentLoaded',start);
 }
}catch(e){}

/* ---------- 造型頁介面（三語；色塊有標籤與選中狀態，不只靠顏色） ---------- */
try{ var st=document.createElement('style');
 st.textContent='.h392{margin:10px 0 2px;text-align:center}'
 +'.h392h{font-weight:800;margin-bottom:6px}'
 +'.h392row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}'
 +'.h392b{border:3px solid #f0dfc2;background:#fff;border-radius:16px;padding:8px 6px 6px;width:86px;font:inherit;cursor:pointer;color:inherit}'
 +'.h392b.on{border-color:#ff8a3d;box-shadow:0 0 0 2px #ff8a3d inset}'
 +'.h392b:focus-visible{outline:3px solid #2f74d6;outline-offset:2px}'
 +'.h392sw{display:block;width:38px;height:38px;border-radius:50%;margin:0 auto 4px;border:2px solid #3b2a1a}'
 +'.h392n{display:block;font-weight:700;font-size:14px;line-height:1.25}'
 +'.h392t{display:block;font-size:13px;line-height:1.3;min-height:17px}'
 +'#hair392conf{position:fixed;inset:0;background:rgba(59,42,26,.45);display:none;align-items:center;justify-content:center;z-index:9999;padding:18px}'
 +'#hair392conf.on{display:flex}'
 +'.h392card{background:#fff;border-radius:20px;padding:20px;max-width:340px;text-align:center;font-size:17px}';
 document.head.appendChild(st); }catch(e){}
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }
function totalStars(){
 var n=60; /* 粉紅＋紫 */
 try{ var it=window.AV259&&AV259._297&&AV259._297.items;
  if(Array.isArray(it)) it.forEach(function(x){ if(x&&x.price>0&&x.price<9999&&!x.streak) n+=x.price; });
 }catch(e){}
 return n;
}
function ui(d,prev){
 if(!d) return '';
 var cur=valid(d.hairColor);
 var h='<div class="h392" role="group" aria-label="'+esc(T('髮色','髮色','Hair colour'))+'">'
  +'<div class="h392h">💇 '+esc(T('髮色','髮色','Hair colour'))+'</div><div class="h392row">';
 COLS.forEach(function(c){
  var own=owned(d,c.id),on=cur===c.id;
  var t=on?('✓ '+T('使用中','使用中','In use'))
    :(own?(c.price===0?T('免費','免費','Free'):('✅ '+T('已擁有','已擁有','Owned')))
         :('⭐ '+c.price));
  h+='<button type="button" class="h392b'+(on?' on':'')+'" aria-pressed="'+(on?'true':'false')+'"'
   +' aria-label="'+esc(name(c)+(eb()===2?', ':'，')+t.replace(/[✓✅]/g,'').trim())+'"'
   +' onclick="HAIR392.pick(\''+c.id+'\')">'
   +'<span class="h392sw" style="background:'+c.sw+'" aria-hidden="true"></span>'
   +'<span class="h392n">'+esc(name(c))+'</span>'
   +'<span class="h392t">'+esc(t)+'</span></button>';
 });
 var n=totalStars().toLocaleString('en-CA');
 h+='</div><p class="sub" style="margin:8px 0 0">'
  +esc(T('造型只用星星換，唔使用真錢。買齊全部付費造型共 '+n+' 星。',
         '造型只用星星換，不用真錢。買齊全部付費造型共 '+n+' 星。',
         'Looks are only for stars, never real money. All paid looks together: '+n+' stars.'))
  +'</p></div>';
 return h;
}

/* ---------- 選擇／購買（原子、防重複、不假成功） ---------- */
var ACTING=false,PENDING=null;
function say(m){ try{ if(typeof toast==='function') toast(m); }catch(e){} }
function A(){ return window.AV259&&AV259._297; }
function persist(d){
 var ok=false;
 try{ ok=window.V2&&V2.saveProfiles&&V2.saveProfiles()===true; }catch(e){ ok=false; }
 if(!ok) return false;
 try{ /* 讀回核對：目前兒童的星星／髮色／擁有與記憶體一致 */
  var P=JSON.parse(localStorage.getItem('hzprofiles')||'null');
  if(!P||!Array.isArray(P.profiles)) return false;
  var p=null; P.profiles.forEach(function(x){ if(x.id===P.current) p=x; });
  p=p||P.profiles[0];
  var a=p&&p.av259;
  return !!a&&a.stars===d.stars&&a.hairColor===d.hairColor
   &&JSON.stringify(a.ownedColors)===JSON.stringify(d.ownedColors);
 }catch(e){ return false; }
}
function commit(d,id,cost){
 var before={stars:d.stars,hairColor:d.hairColor,
  ownedColors:Array.isArray(d.ownedColors)?d.ownedColors.slice():d.ownedColors};
 if(cost>0){
  if(!isFinite(+d.stars)||d.stars<cost) return 'short';
  d.stars-=cost;
  if(d.ownedColors.indexOf(id)<0) d.ownedColors.push(id);
 }
 d.hairColor=id;
 if(!persist(d)){
  d.stars=before.stars; d.hairColor=before.hairColor; d.ownedColors=before.ownedColors;
  try{ if(window.V2&&V2.saveProfiles) V2.saveProfiles(); }catch(e){}
  return 'fail';
 }
 return 'ok';
}
function refresh(id){
 var a=A(); if(!a) return;
 try{ var p=a.prev&&a.prev(); if(p) p.hc=id; }catch(e){}
 try{ a.render&&a.render(); }catch(e){}
 try{ a.corner&&a.corner(); }catch(e){}
}
function confEl(){
 var e=document.getElementById('hair392conf');
 if(!e){ e=document.createElement('div'); e.id='hair392conf'; document.body.appendChild(e); }
 return e;
}
function pick(id){
 if(ACTING||!MAP[id]) return;
 var a=A(); if(!a||!a.data) return;
 var d=a.data(); if(!d) return;
 normalize(d);
 var c=MAP[id];
 if(owned(d,id)){
  if(d.hairColor===id){ refresh(id); return; }
  ACTING=true;
  var r=commit(d,id,0); ACTING=false;
  if(r!=='ok'){ say(T('儲存唔到，冇改到髮色，請再試一次。','儲存不到，沒有改髮色，請再試一次。','Could not save. Your hair colour was not changed. Please try again.')); refresh(d.hairColor); return; }
  refresh(id); return;
 }
 if(!isFinite(+d.stars)||d.stars<c.price){
  say('⭐ '+T('星星未夠呀，慢慢學習儲多啲，唔使急。','星星還不夠，慢慢學習儲多一點，不用急。','Not enough stars yet. Keep learning — no rush!'));
  return;
 }
 PENDING=id;
 var e=confEl();
 e.innerHTML='<div class="h392card" role="dialog" aria-modal="true">'
  +'<span class="h392sw" style="background:'+c.sw+';width:52px;height:52px" aria-hidden="true"></span>'
  +'<p><b>'+esc(name(c))+'</b></p><p>'
  +esc(T('用 '+c.price+' 顆星星換呢個髮色？換咗之後全部造型都用得。（你有 ⭐ '+d.stars+'）',
         '用 '+c.price+' 顆星星換這個髮色？換了之後全部造型都可以用。（你有 ⭐ '+d.stars+'）',
         'Use '+c.price+' stars for this hair colour? You can use it with every outfit. (You have ⭐ '+d.stars+')'))
  +'</p><button class="btn" onclick="HAIR392.confirm()">⭐ '
  +esc(T('好，換啦','好，換吧','Yes, get it'))+'</button> '
  +'<button class="btn l" onclick="HAIR392.cancel()">'
  +esc(T('唔住','先不要','Not now'))+'</button></div>';
 e.classList.add('on');
}
function confirm(){
 if(ACTING||!PENDING) return; /* 重複按：第二次直接拒絕 */
 var id=PENDING; PENDING=null; ACTING=true;
 try{ confEl().classList.remove('on'); }catch(e){}
 var a=A(),d=a&&a.data&&a.data();
 if(!d||!MAP[id]){ ACTING=false; return; }
 normalize(d);
 if(owned(d,id)){ /* 已擁有（重載／另一路徑已買）：只切換，不扣星 */
  var r0=commit(d,id,0); ACTING=false;
  refresh(r0==='ok'?id:d.hairColor); return;
 }
 var r=commit(d,id,MAP[id].price); ACTING=false;
 if(r==='short'){ say('⭐ '+T('星星未夠呀，慢慢學習儲多啲，唔使急。','星星還不夠，慢慢學習儲多一點，不用急。','Not enough stars yet. Keep learning — no rush!')); refresh(d.hairColor); return; }
 if(r!=='ok'){ say(T('儲存唔到，冇扣星星，請再試一次。','儲存不到，沒有扣星星，請再試一次。','Could not save. No stars were taken. Please try again.')); refresh(d.hairColor); return; }
 refresh(id);
 say('🎉 '+T('新髮色好靚！','新髮色很好看！','Great new hair colour!'));
 try{ if(typeof sfx==='function') sfx('win'); }catch(e){}
}
function cancel(){ PENDING=null; try{ confEl().classList.remove('on'); }catch(e){} }
try{ var P0=window.V2&&V2.getProfiles&&V2.getProfiles(),ch0=false;
 if(P0&&Array.isArray(P0.profiles)){ P0.profiles.forEach(function(p){
   if(p&&p.av259&&typeof p.av259==='object'&&normalize(p.av259)) ch0=true; });
  if(ch0&&V2.saveProfiles) V2.saveProfiles(); } }catch(e){}
return {tag:tag,ui:ui,pick:pick,confirm:confirm,cancel:cancel,valid:valid,
 normalize:normalize,normalizeAll:normalizeAll,
 _test:{COLS:COLS,PAL:PAL,owned:owned,commit:commit,totalStars:totalStars,
  cache:function(){return Object.keys(CACHE).length},pack:function(){return PACK?Object.keys(PACK.masks).length:0}}};
})();
