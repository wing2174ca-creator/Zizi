/* 《字字有故事》v3.04 成語動畫故事「對牛彈琴」／v3.07 JS 連續時間軸 — 外部模組
   v3.06 教訓：真機上 CSS cqw keyframe 移動冇生效／被重啟（音樂家卡左邊緣原地踏步），
   加每幕 innerHTML 重建舞台令轉幕跳接、旁白短句一講完就跳幕。v3.07 改為：
   ①同一場景 DOM 只建一次，所有圖層／姿勢齊，opacity 控制姿勢，轉段只更新字幕／圓點；
   ②JS requestAnimationFrame 逐格 set style（left/top/bottom % ＋ transform，冇 cqw、冇 CSS 動畫）；
   ③推進閘門＝旁白 onend（或看門狗）同該段最短動作時間兩樣都完先去下一段；
   旁白短就等動作做完，旁白長就停喺完成狀態繼續細動作（彈琴／食草循環，行路唔重覆）。
   雲／蝴蝶／落葉用全域時鐘，轉段唔重置；雀飛入樹之後全程留喺樹。
   分層原創圖 idiom-anim304.json 懶載入。旁白經中央朗讀 say()（粵 zh-HK／國 zh-TW；EB=2 英文），
   onend 唔嚟就用按字數計、留足餘量嘅看門狗。播完先出理解題（日落完成狀態，
   中央星星 +1，每日每題一次，封頂照玩唔燒旗標）。暫停凍結／繼續該段由頭讀／由頭播；
   離開停 rAF、停聲、停計時。字幕／意思照 CY_DATA 原文；旁白冇「數」字，避 TTS 誤讀。 */
(function(){
'use strict';
var SC=[
 {
  y:'有位音樂家見到一隻牛，',w:'有位音樂家看到一頭牛，',e:'A musician saw an ox in the field.'},
 {
  y:'好用心咁彈琴畀佢聽。',w:'很用心地彈琴給它聽。',e:'He played his finest music for the ox.'},
 {
  y:'隻牛呢？淨係顧住食草，',w:'那頭牛怎麼樣？只顧著吃草，',e:'But the ox just kept eating grass.'},
 {
  y:'頭都冇抬過。',w:'頭都沒有抬過。',e:'It never even looked up.'},
 {
  y:'對住唔明你講咩嘅人講道理，就好似「對牛彈琴」咁白費心機。',
  w:'對著不明白你說什麼的人講道理，就好像『對牛彈琴』一樣白費心機。',
  e:'Explaining something to someone who cannot understand it is like playing music to an ox.',
  my:'形容同唔明事理嘅人講道理，講咗都冇用；要揀啱聽嘅人講，唔好對牛彈琴。',
  mw:'形容跟不明白事理的人講道理，講了都沒有用；要選對聽的人來說，不要對牛彈琴。',
  me:'Playing music to an ox — explaining something to someone who cannot understand it.'}
];
var QUIZ=[
 {y:'佢淨係顧住食草，唔明啲音樂',w:'它只顧著吃草，不明白那些音樂',e:'It just kept eating grass and did not understand the music',ok:1},
 {y:'佢瞓著咗',w:'它睡著了',e:'It fell asleep'},
 {y:'佢走咗去第二度',w:'它走到別的地方去了',e:'It walked away somewhere else'}
];
var S={run:0,i:0,quiz:false,idx:-1,on:false,answered:false,playing:false,started:false,seq:0,t1:0,t2:0,obs:null,
 raf:0,t0:0,gStart:0,frozen:null,voiceDone:false,voiceT:null,playEpoch:null,grazeEpoch:null,lastState:null};
var IMG=null,LOAD=0,EL={};
function el(id){return document.getElementById(id)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function T(zh,en){var e=eb();if(e===2)return en;
 if(e===1)return zh+' <span style="font-size:13px;font-weight:400;color:var(--acc2)">· '+en+'</span>';
 return zh}
function pick(o,k){ /* k:'' 主文 / 'm' 意思 */
 if(eb()===2)return o[k+'e']||o.e;
 return cmn()?(o[k+'w']||o[k+'y']):o[k+'y'];}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function imgUrl(id){var u=IMG&&IMG[id];
 return (typeof u==='string'&&/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(u))?u:null}
function loadImg(){
 if(LOAD)return; LOAD=1;
 try{
  fetch('idiom-anim304.json')
   .then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
   .then(function(j){LOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j)){IMG=j;
     if(S.on&&el('i304Stage')&&!EL.bg){buildStage();
      if(S.lastState)applyState(S.lastState);else showPoster()}}})
   .catch(function(){LOAD=2;IMG=null});
 }catch(e){LOAD=2}
}
function stopSay(){
 try{if(window.SPK272)SPK272.last=null}catch(e){}
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
}
function sceneText(sc){
 var t=pick(sc,'');
 if(sc.my)t+=(eb()===2?' ':(cmn()?'意思：':'意思係：'))+pick(sc,'m');
 return t;
}
/* normal＝冇 TTS 時嘅閱讀時間；watch＝onend 唔嚟先用嘅看門狗，
   特登計得寬鬆（連引擎冷啟動／SPK272 重試都包得住），唔會旁白未講完就跳。 */
function timing(t){
 if(eb()===2){
  var w=t.trim().split(/\s+/).filter(Boolean).length;
  return {normal:700+w*480,watch:3000+w*850};
 }
 var c=(t.match(/[\u3400-\u9fff]/g)||[]).length;
 var q=(t.match(/[，。？！；：、]/g)||[]).length;
 return {normal:700+c*300+q*250,watch:3000+c*500+q*400};
}
function earn(tk){
 try{
  var today=new Date().toDateString(),st={};
  var pid='';try{pid=':'+V2.getProfiles().current}catch(e){}
  try{st=JSON.parse(localStorage.getItem('idiom304d'+pid)||'{}')}catch(e){st={}}
  if(st.d!==today)st={d:today};
  var mem=earn._done||(earn._done={}),mk=pid+'|'+today; /* 旗標寫入失敗時的記憶體副本，避免同日重複入賬 */
  if(st.dnq||mem[mk])return false;
  var ok=window.AV259Earn?window.AV259Earn(tk):false;
  if(ok===true){st.dnq=1;mem[mk]=1;
   try{localStorage.setItem('idiom304d'+pid,JSON.stringify(st));
    if(localStorage.getItem('idiom304d'+pid)!==JSON.stringify(st))throw new Error('readback');
   }catch(e){try{console.warn('[idiom304] daily flag could not be saved; kept in memory for this session')}catch(x){}}
   return true}
  return false;
 }catch(e){return false}
}
/* ================= v3.07 連續時間軸（純函數，DOM 同驗證共用同一套數字） =================
   座標：x/w＝舞台闊 %；y＝舞台高 %（top）；mus/cow 嘅 b＝bottom %。t＝該段秒數，g＝全域秒數。
   ctx.playT／grazeT＝彈琴／食草已進行秒數（真播放入實數，跨段循環唔跳格；
   冇傳就按最短時間推算，方便模擬）。ctx.reduced＝減少動態，直接各段完成狀態。 */
var MIN=[3.0,3.8,3.6,3.2,6.0]; /* 每段最短動作時間（秒） */
var NOTES=[[33,64,'#e8833a',30,9,-13,19,-9,'♪'],[30,68,'#4c9a4c',24,8,-8,17,-3,'♫'],
 [36,62,'#3a7bd5',27,7,-16,15,-13,'♩'],[32,66,'#d55a8a',22,10,-10,20,-6,'♪'],
 [35,63,'#8a5fc0',26,8,-14,18,-11,'♫']];
var LEAF0=[[76,16],[86,10],[68,22],[92,20],[80,6]];
var SWEAT0=[[16.5,50],[27.5,48],[21,45]];
function cl(v,a,b){return v<a?a:(v>b?b:v)}
function lp(a,b,p){return a+(b-a)*p}
function sm(p){p=cl(p,0,1);return p*p*(3-2*p)} /* ease-in-out */
function s01(t,a,b){return sm((t-a)/(b-a))}     /* t 由 a 到 b 平滑 0→1 */
function stateAt(seg,t,g,ctx){
 ctx=ctx||{};
 if(ctx.reduced){t=MIN[seg];g=[3,6.8,10.4,13.6,19.6][seg];ctx={reduced:1}}
 var playT=(ctx.playT!=null)?ctx.playT:(seg===1?t-0.7:(seg===2?3.1+t:(seg===3?6.7+t:0)));
 var grazeT=(ctx.grazeT!=null)?ctx.grazeT:(seg===2?t:(seg===3?3.6+t:(seg===4?6.8+t:0)));
 var st={seg:seg,t:t,g:g,
  mus:{x:7,b:7,rot:0,op:{mus_walk1:0,mus_walk2:0,mus_play1:0,mus_play2:0,mus_surprise:0,mus_tired:0}},
  cow:{x:53.5,b:7,scaleY:1+0.012*(0.5-0.5*Math.cos(g*2*Math.PI/2.4)),
       op:{cow_up:0,cow_graze1:0,cow_graze2:0}},
  bird:{x:65,y:13,w:11,rot:Math.sin(g*2*Math.PI/2.2)*5,op:{bird1:0,bird2:1}},
  clouds:[5*(0.5-0.5*Math.cos(g*2*Math.PI/24)),42-4*(0.5-0.5*Math.cos(g*2*Math.PI/30))],
  bfly:{x:43.5+4.5*Math.sin(g*2*Math.PI/7),y:53+5.5*Math.sin(g*2*Math.PI/3.5+1),
        op:{butterfly1:0,butterfly2:0}},
  notes:[],leaves:[],sweat:[],
  droop:{x:36,y:58,op:0,rot:0},bang:{op:0,scale:1},
  sun:{y:15,op:0},warm:0,sunset:0,fgSkew:Math.sin(g*2*Math.PI/5.2)*0.7};
 st.bfly.op[Math.floor(g/0.19)%2?'butterfly2':'butterfly1']=1;
 var playFrame=(Math.floor(Math.max(playT,0)/0.425)%2)?'mus_play2':'mus_play1';
 var sway=Math.sin(Math.max(playT,0)*2*Math.PI/0.85)*1.3;
 var grazeFrame=(Math.floor(Math.max(grazeT,0)/0.75)%2)?'cow_graze2':'cow_graze1';
 /* ---- 音樂家 ---- */
 if(seg===0){
  var p=sm(t/2.2); /* 約2.2秒由場外行入一次，ease-in-out，到位停定 */
  st.mus.x=lp(-35,7,p);
  if(t<2.2){ /* 腳步格跟行咗嘅距離交替（10 步），步速同移動夾；到位企好唔踏步 */
   st.mus.op[Math.floor(p*10)%2?'mus_walk2':'mus_walk1']=1;
   st.mus.b=7+Math.abs(Math.sin(p*Math.PI*10))*1.0;
  }else st.mus.op.mus_walk1=1;
 }else if(seg===1){
  var q=s01(t,0.12,0.7); /* 頭0.7秒蹲低過渡：下沉＋淡入淡出坐低 */
  st.mus.op.mus_walk1=1-q; st.mus.op[playFrame]=q;
  st.mus.b=7-2.6*Math.sin(cl(t/0.7,0,1)*Math.PI);
  st.mus.rot=sway*q;
 }else if(seg===2){
  st.mus.op[playFrame]=1; st.mus.rot=sway; /* 位置唔郁，繼續彈 */
 }else if(seg===3){
  var a=s01(t,0,0.35),b=s01(t,1.2,1.7); /* 彈琴→驚訝→攰，全部淡入淡出 */
  st.mus.op[playFrame]=1-a; st.mus.op.mus_surprise=a*(1-b); st.mus.op.mus_tired=b;
  st.mus.rot=sway*(1-a)+(1.5+Math.sin(g*2*Math.PI/3.6))*b;
 }else{
  st.mus.op.mus_tired=1; st.mus.rot=1.5+Math.sin(g*2*Math.PI/3.6);
 }
 /* ---- 牛 ---- */
 if(seg<2)st.cow.op.cow_up=1;
 else if(seg===2){var c=s01(t,0,0.6);st.cow.op.cow_up=1-c;st.cow.op[grazeFrame]=c}
 else st.cow.op[grazeFrame]=1;
 /* ---- 雀：段0飛入樹枝，之後全程留喺樹 ---- */
 if(seg===0&&t<2.4){
  var fp=sm(t/2.4);
  st.bird.x=lp(-13,65,fp); st.bird.y=lp(14,13,fp)-Math.sin(fp*Math.PI)*7;
  st.bird.w=lp(13,11,fp); st.bird.rot=Math.sin(fp*Math.PI*2)*4;
  st.bird.op={bird1:0,bird2:0};
  st.bird.op[Math.floor(t/0.22)%2?'bird2':'bird1']=1;
 }
 /* ---- 音符：段1由琴飛向牛；段2半路散；段3頭0.4秒散走 ---- */
 var nf=1,na=0;
 if(seg===1)na=1;
 else if(seg===2){nf=lp(1,0.55,s01(t,0,0.6));na=lp(1,0.8,s01(t,0,0.6))}
 else if(seg===3){nf=0.55;na=1-s01(t,0,0.4)}
 NOTES.forEach(function(n,k){
  var o={x:n[0],y:n[1],op:0,rot:-10,scale:n[3]/30,ch:n[8],color:n[2]},lt=playT-k*0.55;
  if(na>0&&lt>=0&&!ctx.reduced){
   var u=(lt%2.9)/2.9,pp=sm(u);
   var cx=n[0]+n[4]*nf,cy=n[1]+n[5]*4/3*nf,ex=n[0]+n[6]*nf,ey=n[1]+n[7]*4/3*nf;
   o.x=(1-pp)*(1-pp)*n[0]+2*(1-pp)*pp*cx+pp*pp*ex;
   o.y=(1-pp)*(1-pp)*n[1]+2*(1-pp)*pp*cy+pp*pp*ey;
   o.op=na*cl(u/0.12,0,1)*cl((1-u)/0.18,0,1);
   o.rot=lp(-10,-6,pp)+Math.sin(pp*Math.PI)*19;
   o.scale=(n[3]/30)*(0.7+0.38*Math.sin(cl(u,0,1)*Math.PI));
  }
  st.notes.push(o);
 });
 /* ---- 段3：感嘆、垂下音符、汗 ---- */
 if(seg===3&&!ctx.reduced){
  if(t>0.05&&t<1.25){st.bang.op=cl((t-0.05)/0.12,0,1)*cl((1.25-t)/0.25,0,1);
   st.bang.scale=lp(0.5,1.15,s01(t,0.05,0.3))-0.15*s01(t,0.3,0.55)}
  var du=cl((t-0.2)/1.6,0,1);
  if(t>0.2&&t<1.8)st.droop={x:36+3*du,y:58+17*du*du,
   op:0.9*cl(du/0.15,0,1)*cl((1-du)/0.25,0,1),rot:38*du};
 }
 SWEAT0.forEach(function(s,k){
  var o={x:s[0],y:s[1],op:0};
  if(seg===3&&t>1.5&&!ctx.reduced){
   var u=(((t-1.5-k*0.4)%1.15)+1.15)%1.15/1.15;
   if(t-1.5-k*0.4>=0){o.x=s[0]+3*u;o.y=s[1]+7*u;o.op=Math.sin(u*Math.PI)*s01(t,1.5,1.9)}
  }
  st.sweat.push(o);
 });
 /* ---- 落葉（全域時鐘，轉段唔重置） ---- */
 LEAF0.forEach(function(s,k){
  var dur=5.5+k*0.7,u=((g+k*1.7)%dur)/dur;
  st.leaves.push({x:s[0]-9*u+Math.sin(u*9+k)*1.5,y:s[1]+42*u,
   op:ctx.reduced?0:0.9*cl(u/0.12,0,1)*cl((1-u)/0.15,0,1),rot:lp(-20,120,u)});
 });
 /* ---- 天色 ---- */
 if(seg===3)st.warm=s01(t,0,1.2);
 if(seg===4){var sp=s01(t,0,5);
  st.warm=1-s01(t,0,3); st.sunset=sp;
  st.sun={y:lp(15,35,sp),op:s01(t,0,1)}}
 return st;
}
function reducedMotion(){
 try{return !!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)}
 catch(e){return false}
}
/* ================= 舞台：只建一次，之後淨係改 style ================= */
function lay(id,cls){var u=imgUrl(id);
 return u?'<img class="i306 '+cls+'" data-l="'+id+'" alt="" src="'+u+'">':''}
function pose(id){var u=imgUrl(id);
 return u?'<img class="i306-f" data-l="'+id+'" alt="" src="'+u+'" style="opacity:0">':''}
function buildStage(){
 var st=el('i304Stage'); if(!st)return; EL={};
 if(!imgUrl('bg')){
  st.innerHTML='<div id="i304Miss" style="display:flex"><div class="i306-load">♪</div></div>';return;
 }
 var h='<div class="i306-world">'+lay('bg','i306-bg')
  +'<div class="i306-sun" data-l="sun" style="opacity:0"></div>'
  +lay('cloud','i306-cloud').replace('data-l="cloud"','data-l="cloud1"')
  +lay('cloud','i306-cloud2').replace('data-l="cloud"','data-l="cloud2"')
  +'<div class="i306 i306-bird" data-l="bird">'+pose('bird1')+pose('bird2')+'</div>'
  +'<div class="i306 i306-cow" data-l="cow">'+pose('cow_up')+pose('cow_graze1')+pose('cow_graze2')+'</div>'
  +'<div class="i306 i306-mus" data-l="mus">'
  +['mus_walk1','mus_walk2','mus_play1','mus_play2','mus_surprise','mus_tired'].map(pose).join('')+'</div>';
 NOTES.forEach(function(n,k){
  h+='<span class="i306-note" data-l="note'+k+'" style="color:'+n[2]+';opacity:0">'+n[8]+'</span>'});
 h+='<span class="i306-note" data-l="droop" style="color:#9a8f7a;opacity:0">♪</span>'
  +'<span class="i306-bang" data-l="bang" style="opacity:0">!</span>';
 SWEAT0.forEach(function(s,k){h+='<span class="i306-sweat" data-l="sweat'+k+'" style="opacity:0"></span>'});
 LEAF0.forEach(function(s,k){h+='<span class="i306-leaf" data-l="leaf'+k+'" style="opacity:0"></span>'});
 h+='<div class="i306 i306-bfly" data-l="bfly">'+pose('butterfly1')+pose('butterfly2')+'</div>'
  +'<div class="i306-warm3" data-l="warm" style="opacity:0"></div>'
  +'<div class="i306-sunset" data-l="sunset" style="opacity:0"></div>'
  +lay('foreground','i306-fg')+'</div>';
 st.innerHTML=h;
 var all=st.querySelectorAll('[data-l]');
 for(var j=0;j<all.length;j++)EL[all[j].getAttribute('data-l')]=all[j];
}
function pct(v){return v.toFixed(3)+'%'}
function setOp(map){for(var k in map)if(EL[k])EL[k].style.opacity=map[k].toFixed(3)}
function applyState(st){
 S.lastState=st; if(!EL.bg)return;
 if(EL.mus){EL.mus.style.left=pct(st.mus.x);EL.mus.style.bottom=pct(st.mus.b);
  EL.mus.style.transform='rotate('+st.mus.rot.toFixed(2)+'deg)'}
 if(EL.cow){EL.cow.style.left=pct(st.cow.x);EL.cow.style.bottom=pct(st.cow.b);
  EL.cow.style.transform='scaleY('+st.cow.scaleY.toFixed(4)+')'}
 if(EL.bird){EL.bird.style.left=pct(st.bird.x);EL.bird.style.top=pct(st.bird.y);
  EL.bird.style.width=pct(st.bird.w);
  EL.bird.style.transform='rotate('+st.bird.rot.toFixed(2)+'deg)'}
 if(EL.cloud1)EL.cloud1.style.left=pct(st.clouds[0]);
 if(EL.cloud2)EL.cloud2.style.left=pct(st.clouds[1]);
 if(EL.bfly){EL.bfly.style.left=pct(st.bfly.x);EL.bfly.style.top=pct(st.bfly.y)}
 setOp(st.mus.op);setOp(st.cow.op);setOp(st.bird.op);setOp(st.bfly.op);
 st.notes.forEach(function(n,k){var e=EL['note'+k];if(!e)return;
  e.style.left=pct(n.x);e.style.top=pct(n.y);e.style.opacity=n.op.toFixed(3);
  e.style.transform='rotate('+n.rot.toFixed(1)+'deg) scale('+n.scale.toFixed(3)+')'});
 if(EL.droop){EL.droop.style.left=pct(st.droop.x);EL.droop.style.top=pct(st.droop.y);
  EL.droop.style.opacity=st.droop.op.toFixed(3);
  EL.droop.style.transform='rotate('+st.droop.rot.toFixed(1)+'deg)'}
 if(EL.bang){EL.bang.style.opacity=st.bang.op.toFixed(3);
  EL.bang.style.transform='scale('+st.bang.scale.toFixed(3)+')'}
 st.sweat.forEach(function(s,k){var e=EL['sweat'+k];if(!e)return;
  e.style.left=pct(s.x);e.style.top=pct(s.y);e.style.opacity=s.op.toFixed(3)});
 st.leaves.forEach(function(s,k){var e=EL['leaf'+k];if(!e)return;
  e.style.left=pct(s.x);e.style.top=pct(s.y);e.style.opacity=s.op.toFixed(3);
  e.style.transform='rotate('+s.rot.toFixed(1)+'deg)'});
 if(EL.sun){EL.sun.style.top=pct(st.sun.y);EL.sun.style.opacity=st.sun.op.toFixed(3)}
 if(EL.warm)EL.warm.style.opacity=st.warm.toFixed(3);
 if(EL.sunset)EL.sunset.style.opacity=st.sunset.toFixed(3);
 if(EL.foreground)EL.foreground.style.transform='skewX('+st.fgSkew.toFixed(2)+'deg)';
}
function ctxFor(g){
 return {reduced:reducedMotion(),
  playT:(S.playEpoch==null)?null:g-S.playEpoch,
  grazeT:(S.grazeEpoch==null)?null:g-S.grazeEpoch};
}
function showPoster(){ /* 未撳播放：音樂家企定海報；撳播放先由場外行入 */
 S.frozen={t:MIN[0],g:MIN[0]};
 applyState(stateAt(0,MIN[0],MIN[0],{reduced:reducedMotion()}));
}
/* ================= 頁面骨架（舞台以外先可以重寫） ================= */
function dotsHTML(){
 var h='<div class="i304-dots">';
 SC.forEach(function(_,k){h+='<span class="i304-dot'+(!S.quiz&&k===S.i?' on':'')+'"></span>'});
 h+='<span class="i304-step">'+(S.quiz?T('理解題','Question')
   :T('第 '+(S.i+1)+' 幕／共 '+SC.length+' 幕','Scene '+(S.i+1)+' of '+SC.length))+'</span></div>';
 return h;
}
function controlsHTML(){
 return '<div class="i304-row">'
  +'<button class="i304-btn i304-go" style="flex:1.6" onclick="IDIOM304_toggle()">'
  +(S.playing?'⏸ '+T('暫停','Pause')
    :'▶ '+(S.started?T('繼續播放','Keep playing'):T('播放成段故事','Play the story')))+'</button>'
  +'<button class="i304-btn" style="flex:1" onclick="IDIOM304_replay()">↻ '+T('由頭播','Start over')+'</button></div>';
}
function updateBar(){
 var b=el('i304Back'),t=el('i304Title');
 if(b)b.innerHTML='← '+T('返回成語','Back to idiom');
 if(t)t.innerHTML='🎬 '+T('對牛彈琴 · 動畫故事','Playing music to an ox · Animated story');
}
function buildPage(){
 var z=el('v2zone');if(!z)return;
 try{show('v2zone')}catch(e){}
 z.innerHTML='<div class="bar"><button class="btn l" id="i304Back" onclick="IDIOM304_exit()"></button>'
  +'<span class="sub" id="i304Title"></span></div>'
  +'<div class="i304-wrap"><div id="i304Dots"></div><div class="i304-stage" id="i304Stage"></div>'
  +'<div id="i304Below"></div></div>';
 updateBar(); buildStage();
 try{window.scrollTo(0,0)}catch(e){}
}
function sceneBelow(){
 var d=el('i304Dots'),b=el('i304Below'),sc=SC[S.i]; if(!b)return;
 if(d)d.innerHTML=dotsHTML();
 b.innerHTML='<div class="i304-cap"><p class="i304-sub">'+esc(pick(sc,''))+'</p>'
  +(sc.my?'<p class="i304-mean"><b>💡 '+T('意思：','Meaning: ')+'</b>'+esc(pick(sc,'m'))+'</p>':'')
  +'</div><div id="i304Controls" style="margin-top:8px">'+controlsHTML()+'</div>';
}
function quizBelow(){
 var d=el('i304Dots'),b=el('i304Below'); if(!b)return;
 if(d)d.innerHTML=dotsHTML();
 b.innerHTML='<p class="i304-q">🤔 '+esc(eb()===2?'Why did the ox ignore the musician?'
      :(cmn()?'那頭牛為什麼沒有理音樂家？':'隻牛點解冇理音樂家？'))+'</p>'
  +'<div id="i304Opts" style="display:flex;flex-direction:column;gap:8px;margin-top:8px">'
  +QUIZ.map(function(o,k){
     return '<button class="i304-btn i304-opt" onclick="IDIOM304_ans('+k+',this)">'
      +esc(eb()===2?o.e:(cmn()?o.w:o.y))+'</button>'}).join('')
  +'</div><p id="i304Feed" class="i304-feed"></p>'
  +'<button class="i304-btn i304-go" style="width:100%" onclick="IDIOM304_again()">↻ '+T('再睇一次','Watch again')+'</button>';
}
/* ================= 播放／推進閘門 ================= */
function nowMs(){return (window.performance&&performance.now)?performance.now():Date.now()}
function clearTimers(){if(S.t1)clearTimeout(S.t1);if(S.t2)clearTimeout(S.t2);S.t1=S.t2=0}
function curTG(){
 if(S.playing){var t=(nowMs()-S.t0)/1000;return {t:t,g:S.gStart+t}}
 return S.frozen||{t:0,g:0};
}
function halt(say){
 if(S.playing)S.frozen=curTG(); /* 凍結喺當下畫面 */
 S.seq++;S.playing=false;clearTimers();
 if(S.raf){try{cancelAnimationFrame(S.raf)}catch(e){}S.raf=0}
 if(say)stopSay();
}
function stopPlayback(){halt(true)}
function valid(seq){return S.on&&S.playing&&!S.quiz&&seq===S.seq&&!!el('i304Stage')}
function finishQuiz(t,g){
 halt(false); /* 旁白已講完；舞台留喺段4日落完成狀態，唔跳返日頭 */
 S.frozen={t:t,g:g}; S.quiz=true; S.answered=false;
 applyState(stateAt(4,Math.max(t,MIN[4]),g,ctxFor(g)));
 quizBelow();
}
function playScene(gStart){
 if(gStart==null)gStart=(S.started&&S.frozen)?S.frozen.g:0;
 S.playing=true;S.started=true;S.quiz=false;clearTimers();
 if(S.raf){try{cancelAnimationFrame(S.raf)}catch(e){}S.raf=0}
 var seq=++S.seq,sc=SC[S.i],txt=sceneText(sc),tm=timing(txt);
 S.t0=nowMs(); S.gStart=gStart; S.voiceDone=false; S.voiceT=null;
 if(S.i===1)S.playEpoch=gStart+0.7;
 if(S.i===2){if(S.playEpoch==null)S.playEpoch=gStart;S.grazeEpoch=gStart}
 if(S.i>=3&&S.grazeEpoch==null)S.grazeEpoch=gStart-(S.i===3?3.6:6.8);
 sceneBelow(); /* 淨係字幕／圓點／掣，舞台 DOM 唔郁 */
 applyState(stateAt(S.i,0,gStart,ctxFor(gStart)));
 function voiceEnd(){
  if(S.voiceDone||!valid(seq))return;
  S.voiceDone=true; S.voiceT=curTG().t; clearTimers();
 }
 var before=null; try{before=window.SPK272?SPK272.last:null}catch(e){}
 try{
  if(eb()===2){if(typeof spk==='function')spk(txt,'en')}
  else if(typeof say==='function')say(txt); /* say() 跟 VM：粵 zh-HK／國 zh-TW，經 SPK272 */
 }catch(e){}
 var u=null; try{u=window.SPK272?SPK272.last:null}catch(e){}
 if(u&&u!==before){
  /* 包住中央朗讀嗰句嘅 onend（SPK272 之後先包／重試複製 onend，兩種次序都接得住） */
  var oe=u.onend;
  u.onend=function(ev){try{if(oe)oe.call(this,ev)}catch(e){}voiceEnd()};
  S.t1=setTimeout(voiceEnd,tm.watch); /* 看門狗：onend 唔嚟都唔卡死 */
 }else{
  /* 部機冇 TTS／朗讀開唔到：按正常閱讀時間當講完，仍然要過最短動作時間 */
  S.t1=setTimeout(voiceEnd,tm.normal);
 }
 function tick(){
  if(!valid(seq))return;
  var c=curTG();
  applyState(stateAt(S.i,c.t,c.g,ctxFor(c.g)));
  /* 閘門：旁白完（＋0.3秒氣口）同最短動作時間，兩樣都過先推進 */
  if(S.voiceDone&&c.t>=MIN[S.i]&&c.t>=S.voiceT+0.3){
   S.raf=0;
   if(S.i<SC.length-1){S.i++;playScene(c.g)}else finishQuiz(c.t,c.g);
   return;
  }
  S.raf=requestAnimationFrame(tick);
 }
 S.raf=requestAnimationFrame(tick);
}
function pausePlay(){
 stopPlayback(); /* 停 rAF＋停聲，畫面凍結當下 */
 var c=el('i304Controls');if(c)c.innerHTML=controlsHTML();
}
/* 離開頁面（畫面俾人換走／收埋）即刻停 rAF、停聲、停計時，唔靠返回掣一個入口 */
function watchZone(){
 var z=el('v2zone');if(!z||S.obs||typeof MutationObserver==='undefined')return;
 S.obs=new MutationObserver(function(){
  if(S.on&&(!el('i304Stage')||z.classList.contains('hide'))){
   stopPlayback();S.on=false;document.body.classList.remove('idiom304-on');
  }
 });
 S.obs.observe(z,{childList:true,attributes:true,attributeFilter:['class']});
}
window.IDIOM304_open=function(i){
 try{if(window.AV259Full&&window.AV259Full()&&window.AV259CapNotice)window.AV259CapNotice(false)}catch(e){}
 S.idx=(typeof i==='number')?i:((window.CY&&CY.found)?CY.found('對牛彈琴'):-1);
 stopPlayback();S.run++;S.i=0;S.on=true;S.started=false;S.quiz=false;
 S.playEpoch=S.grazeEpoch=null;S.lastState=null;
 try{if(window.CY)CY._page=null}catch(e){} /* 轉 EB 唔好俾 CY 搶返個畫面 */
 document.body.classList.add('idiom304-on');
 loadImg(); watchZone(); buildPage(); sceneBelow(); showPoster();
};
window.IDIOM304_exit=function(){
 S.run++;stopPlayback();S.on=false;
 document.body.classList.remove('idiom304-on');
 try{if(S.idx>=0&&window.CY)CY.detail(S.idx);else if(window.CY)CY.open()}catch(e){}
};
window.IDIOM304_toggle=function(){
 if(!S.on||S.quiz)return;
 if(S.playing)pausePlay();
 else playScene(); /* 繼續＝該段由頭讀過，視覺返該段起點；唔靠唔可靠嘅 TTS pause/resume */
};
window.IDIOM304_replay=function(){
 if(!S.on)return; stopPlayback();
 S.i=0;S.quiz=false;S.playEpoch=S.grazeEpoch=null;S.frozen=null;
 playScene(0);
};
window.IDIOM304_again=function(){window.IDIOM304_replay()};
window.IDIOM304_ans=function(k,b){
 if(S.answered)return;
 var f=el('i304Feed');
 if(QUIZ[k].ok){
  S.answered=true;b.classList.add('i304-right');
  var bs=document.querySelectorAll('.i304-opt');for(var j=0;j<bs.length;j++)bs[j].disabled=true;
  try{if(typeof sfx==='function')sfx('ok')}catch(e){}
  earn(b); /* 入賬先有中央 ⭐+1 浮字；封頂/今日答過就冇假星 */
  if(f)f.textContent='✅ '+(eb()===2?'That is right! The ox did not understand the music and just kept eating grass.'
    :(cmn()?'答對了！那頭牛不明白那些音樂，只顧著吃草。':'啱晒！隻牛唔明啲音樂，淨係顧住食草。'));
 }else{
  b.classList.add('i304-wrong');b.disabled=true;
  try{if(typeof sfx==='function')sfx('no')}catch(e){}
  if(f)f.textContent=eb()===2?'Not that one. Think about what the ox was doing, and try again.'
    :(cmn()?'不是這個，想想那頭牛在做什麼，再選一次。':'唔係呢個喎，諗下隻牛做緊咩，再揀過啦。');
 }
};
/* 細 debug／驗證 hook：而家狀態＋純時間軸函數 */
window.IDIOM304_state=function(){
 var c=curTG();
 return {i:S.i,playing:S.playing,quiz:S.quiz,started:S.started,t:c.t,g:c.g,
  voiceDone:S.voiceDone,voiceT:S.voiceT,min:MIN.slice(),state:S.lastState};
};
window.IDIOM304_state.at=stateAt;
window.IDIOM304_state.min=MIN.slice();
/* 入口：包 CYdetailPage（CY.detail 同轉 EB 重畫兩條路都覆蓋） */
try{
 var _d=window.CYdetailPage;
 if(typeof _d==='function'&&!_d._idiom304){
  var _w=function(i){
   var r=_d.apply(null,arguments);
   try{
    var it=(typeof CY_DATA!=='undefined')?CY_DATA[i]:null, z=el('v2zone');
    if(it&&it.idiom==='對牛彈琴'&&z&&!el('idiom304Entry')){
     var h='<button id="idiom304Entry" class="i304-entry" onclick="IDIOM304_open('+i+')">🎬 '
      +T('動畫故事','Animated story')+'</button>';
     var bar=z.querySelector('.bar');
     if(bar)bar.insertAdjacentHTML('afterend',h);else z.insertAdjacentHTML('beforeend',h);
     loadImg();
    }
   }catch(e){}
   return r;
  };
  _w._idiom304=true; window.CYdetailPage=_w;
 }
}catch(e){}
/* 動畫進行中轉 EB：停聲停計時，淨係重寫文字，舞台凍結當下（唔自動出聲） */
try{
 var _t=window.togEB;
 if(typeof _t==='function'&&!_t._idiom304){
  var _tw=function(){var r=_t.apply(null,arguments);
   try{if(S.on&&el('i304Stage')){var q=S.quiz;stopPlayback();S.quiz=q;updateBar();
    if(q)quizBelow();else sceneBelow()}}catch(e){}
   return r};
  _tw._idiom304=true; window.togEB=_tw;
 }
}catch(e){}
try{
 var st=document.createElement('style');
 st.textContent=
  'body.idiom304-on #avcorner{display:none!important}'
 +'.i304-entry{display:block;width:100%;margin:10px 0;padding:14px;border:0;border-radius:16px;'
 +'background:#4c9a4c;color:#fff;font:inherit;font-size:19px;font-weight:800;cursor:pointer;'
 +'box-shadow:0 3px 10px rgba(60,110,60,.3)}'
 +'.i304-wrap{max-width:520px;margin:0 auto;display:flex;flex-direction:column;gap:8px;padding:4px 2px 12px}'
 +'.i304-dots{display:flex;gap:6px;justify-content:center;align-items:center}'
 +'.i304-dot{width:10px;height:10px;border-radius:50%;background:#d8cfba}'
 +'.i304-dot.on{background:#4c9a4c;transform:scale(1.25)}'
 +'.i304-step{font-size:13px;color:#7a7263;margin-left:6px}'
 +'.i304-stage{position:relative;width:100%;aspect-ratio:4/3;overflow:hidden;border-radius:18px;'
 +'background:#dcefd2;box-shadow:0 4px 16px rgba(80,70,40,.18)}'
 +'.i306-world{position:absolute;left:0;bottom:0;width:100%;aspect-ratio:4/3}'
 +'.i306{position:absolute;display:block}'
 +'.i306-bg{inset:0;width:100%;height:100%;object-fit:cover}'
 +'.i306-f{position:absolute;inset:0;width:100%;height:100%}'
 +'.i306-mus{left:7%;bottom:7%;width:38%;aspect-ratio:1;z-index:4;transform-origin:50% 96%}'
 +'.i306-cow{left:53.5%;bottom:7%;width:42%;aspect-ratio:480/380;z-index:3;transform-origin:50% 96%}'
 +'.i306-cloud{left:0;top:1.5%;width:37%;z-index:1}'
 +'.i306-cloud2{left:42%;top:9%;width:20%;opacity:.85;transform:scaleX(-1);z-index:1}'
 +'.i306-bird{left:65%;top:13%;width:11%;aspect-ratio:240/210;z-index:2}'
 +'.i306-bfly{width:9.5%;aspect-ratio:220/210;z-index:5}'
 +'.i306-fg{left:-2%;bottom:-27%;width:104%;z-index:7;transform-origin:50% 100%;pointer-events:none}'
 +'#i304Miss{position:absolute;inset:0;align-items:center;justify-content:center;background:linear-gradient(180deg,#bfe3f5 55%,#cfe8b8 56%)}'
 +'.i306-load{font-size:44px;color:#4c9a4c}'
 +'.i306-note{position:absolute;z-index:5;opacity:0;font-weight:800;line-height:1;pointer-events:none;'
 +'font-size:clamp(22px,7.5vw,34px);text-shadow:0 1px 0 rgba(255,255,255,.85)}'
 +'.i306-bang{position:absolute;left:29%;top:44.5%;z-index:6;color:#e05a2a;font-weight:900;line-height:1;'
 +'font-size:clamp(24px,8vw,36px);text-shadow:0 1px 0 #fff;opacity:0}'
 +'.i306-sweat{position:absolute;z-index:6;width:2.1%;aspect-ratio:1;background:#6fc3ef;opacity:0;'
 +'border-radius:0 60% 60% 60%;transform:rotate(45deg)}'
 +'.i306-leaf{position:absolute;z-index:5;width:2.6%;aspect-ratio:1.7;background:#7cb95c;opacity:0;'
 +'border-radius:100% 4% 100% 4%}'
 +'.i306-sun{position:absolute;left:39%;top:15%;width:14%;aspect-ratio:1;border-radius:50%;z-index:0;'
 +'background:radial-gradient(circle,#fff0bc 0,#ffcf7a 42%,rgba(255,160,70,.5) 62%,rgba(255,150,60,0) 78%)}'
 +'.i306-warm3{position:absolute;inset:0;z-index:6;pointer-events:none;'
 +'background:linear-gradient(180deg,rgba(255,170,80,.13),rgba(200,110,50,.07))}'
 +'.i306-sunset{position:absolute;inset:0;z-index:6;pointer-events:none;'
 +'background:linear-gradient(180deg,rgba(120,80,160,.20) 0,rgba(255,140,60,.34) 42%,rgba(220,110,50,.20) 68%,rgba(160,90,50,.14) 100%)}'
 +'.i304-cap{background:#fffdf7;border:2px solid #f0e3c2;border-radius:16px;padding:12px 14px;min-height:80px;'
 +'display:flex;flex-direction:column;justify-content:center;gap:6px}'
 +'.i304-sub{font-size:20px;line-height:1.55;font-weight:600;margin:0}'
 +'.i304-mean{font-size:15px;line-height:1.6;color:#5d6b52;margin:0}'
 +'.i304-row{display:flex;gap:8px}'
 +'.i304-btn{font:inherit;cursor:pointer;border:0;border-radius:14px;padding:12px 10px;font-size:16px;'
 +'font-weight:700;background:#fff;color:#33302a;box-shadow:0 2px 6px rgba(80,70,40,.14)}'
 +'.i304-btn:disabled{opacity:.35;cursor:default}'
 +'.i304-go{background:#4c9a4c;color:#fff}'
 +'.i304-q{font-size:19px;font-weight:700;margin:2px 0 0;line-height:1.5}'
 +'.i304-opt{text-align:left;font-weight:600;line-height:1.45}'
 +'.i304-opt.i304-right{background:#dff2d8;outline:2px solid #4c9a4c;opacity:1}'
 +'.i304-opt.i304-wrong{background:#fde8e0;outline:2px solid #e0a184}'
 +'.i304-feed{min-height:24px;font-size:15px;line-height:1.5;margin:0}'
 +'@media (max-height:700px){.i304-sub{font-size:18px}.i304-cap{min-height:68px;padding:9px 12px}'
 +'.i304-btn{padding:10px 8px;font-size:15px}}';
 document.head.appendChild(st);
}catch(e){}
})();
