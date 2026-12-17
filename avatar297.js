/* v3.28 Wing 真機（日常紅草帽露成個頭頂、耳罩帶壓額）：根因唔係旋轉——
   帽高一律 w*.72 推算，但逐套頭頂離帽邊錨點差好遠；草帽帽冠再矮過冷帽
   3.4、闊只係 .78w，所以黑髮拱出嚟。耳罩帶用 Q 曲線，控制點唔係弧頂
   （真弧頂得一半），再俾 v3.19 1.18 放大推大推開。可戴帽 33 套加第 11 欄
   ＝像素量頭頂 y（馬尾幾套量頭唔量馬尾）；帽冠高跟頭頂、草帽帽冠加闊到
   .94w 兼帽簷收高唔壓眼；耳罩改真橢圓弧過頭頂、唔再放大，耳罩縮細兼
   按眼距對耳。本身有帽／兜帽款冇頭頂欄，耳罩帶用髮飾錨點上 3，唔浮上頭盔。
   v3.03：女孩13套短髮資產重畫孖辮/馬尾，錨點逐套重測（頭水平，旋轉<2度）。
   《字字有故事》v2.97 眼鏡／帽飾／相框／小寵物疊加圖（純畫圖，冇數據）
   分開一個檔係因為 index.html 已貼近 GitHub 推送大細上限（413）；
   sw.js 會一齊快取，離線照有。錨點說明見 index 入面 v2.97 註解。
   v3.02：錨點加第 10 欄＝頭傾斜角度（度，負數＝右眼高啲；冇呢欄＝0，
   舊錨點照行）。男女 68 套由 live 圖包逐套像素量左右眼（眼形框＋眼珠
   雙法，連住頭髮／眼罩嗰啲格線圖手量）再親自睇圖覆核；細過 2 度當 0
   唔寫。最勁係女孩日常紅 -10.9 度（Wing 真機：眼鏡同草帽水平唔跟側頭）。
   眼鏡、帽、頭箍耳罩、皇冠生日帽成組繞雙眼中點轉（頭頂自然跟住側）；
   髮夾錨點本身係喺側緊嘅頭上面量嘅實位，所以繞髮夾自己中心原地轉，
   方向跟頭、位置唔走。順手修明顯錯位：女孩芭蕾／人魚／獨角獸／熊貓／
   貓貓／冬裝眼 y（+0.7~1.1）、雪裝／警察眼半距；男孩警察／彩虹眼 y
   同半距、貓貓／科學家眼 y。 */
window.AV297LIB=(function(){
'use strict';
var AVA297={
 out_daily1:[47.2,32,7.3,21.5,18.5,1,1,58.5,14.5,-10.9,5], out_daily2:[50,39,10,24.5,21,1,1,65,16,0,5.2],
 out_daily3:[50,43.3,7,0,0,0,1,63,25,-2.8], out_sport:[51,42.2,8.8,26,21,1,1,67,13.5,0,11],
 out_chef:[50.8,46.2,8.6,0,0,0,1,65,34], out_fire:[49.9,40.5,8.4,0,0,0,1,64.5,29.5],
 out_doctor:[49.5,40.4,9.3,25,21,1,1,65,17,0,7.5], out_hockey:[49.7,37.9,8.7,0,0,0,1,66,26.5],
 out_snow:[50,41,8.2,0,0,0,1,68,18], out_dino:[46.7,36,6.6,0,0,0,1,63,24],
 out_hero:[50.1,39.9,9.7,25,22,1,0,67,18,0,6.9], out_astro:[49.8,40.4,9.3,0,0,0,1,67,19],
 out_princess:[50.1,39.6,9.4,24.5,21.5,1,1,67,18,-2.6,7.3], out_teacher:[49.8,39.4,9.6,25,22.5,1,0,68,17,-2.1,7.1],
 out_farmer:[50.4,41.2,8.7,0,0,0,1,68,20], out_nurse:[49.9,45,10.6,0,0,0,1,66,23],
 out_artist:[49.9,38.8,8.8,0,0,0,1,64,21], out_police:[49.9,41.7,9.9,0,0,0,1,66,20],
 out_worker:[50.7,38.4,8.3,0,0,0,1,66,20], out_gold:[50.2,37.6,10.2,25,22,1,1,66,15,-2.5,4.8],
 out_rainbow:[50.2,34,8.5,23.5,20,1,1,63,17,-2.9,5.2], out_star:[50.7,35.9,7.4,24.5,19.5,1,1,61,20,-2.5,10.2],
 out_ballet:[50,42.8,7.5,29.5,20,1,1,62,24,-2.4,16.5], out_mermaid:[50,42.6,7.5,29,19.5,1,1,62,24,0,16.5],
 out_unicorn:[50,42.4,7.5,0,0,0,1,64,26,-2.3], out_panda:[50,42.3,7.5,0,0,0,1,64,26],
 out_cat:[50,42.6,7,0,0,0,1,64,26,-2], out_winter:[50,41.7,7.5,28,19.5,1,1,63,24,-2.2,16],
 out_rain:[50,43,7.5,0,0,0,1,63,25,-2.5], out_musician:[50,43,7.5,0,0,0,1,63,25],
 out_scientist:[50,42.5,7.5,0,0,0,1,63,25,-2.1], out_ski:[49.5,41.5,7.5,0,0,0,1,62,24,-2.5],
 out_wizard:[50,43,7.5,0,0,0,1,63,25], out_lunar:[50,43,7.5,0,0,0,1,63,25,-2.4]};
/* v3.00 男孩錨點：逐張 visual grounding＋像素覆核＋真實合成睇過（anchors-a/b） */
var AVABOY300={
 out_daily1:[50.3,34.2,7.2,21.5,18.5,1,1,65,13,-2.9,7.5], out_daily2:[49.7,33.9,7.1,21,18.5,1,1,64.5,12.5,-3,7.1],
 out_daily3:[49.7,35.3,7.4,22.5,19,1,1,65,13.5,-2.8,7.5], out_sport:[49.6,36.2,7.2,22.5,18.5,1,1,65,13,-2.2,8.5],
 out_chef:[50.3,39,6.6,0,0,0,1,66,24.5,-2.4], out_fire:[49.8,35,6.9,0,0,0,1,67.5,22.5,-2.8],
 out_doctor:[50.2,34.1,7.1,21.5,18.5,1,1,65,13,-3,7.5], out_hockey:[50,33.8,7,0,0,0,1,66,20,-3],
 out_snow:[50.2,35.4,6.5,0,0,0,1,66,22,-3.4], out_dino:[49.4,35.4,6.8,0,0,0,1,67,24,-2],
 out_hero:[50,34,7.1,21.5,18.5,1,0,64.5,13,0,7.3], out_astro:[49.9,40.1,8.4,0,0,0,1,68,19],
 out_princess:[50,38.3,8.4,0,0,0,1,67,18,-4], out_teacher:[49.9,39.4,8.6,25,22,1,0,68,14,-2.2,4.6],
 out_farmer:[50.2,41,8.7,0,0,0,1,68,22], out_nurse:[49.8,40,8.5,24.5,21.5,1,1,67,14,-3,7.5],
 out_artist:[50.3,38.5,8.2,0,0,0,1,68,19], out_police:[49.9,41.3,9,0,0,0,1,66,20],
 out_worker:[50.4,38,9,0,0,0,1,64,19], out_gold:[49.5,37,10.3,25.5,22.5,1,1,65,17,-2.3,5.2],
 out_rainbow:[49.9,35.3,7.6,24.5,20.5,1,1,63,17,-3.2,6.2], out_star:[49.8,36.6,8.4,25.5,20.5,1,1,62.5,18,-2.7,8.5],
 out_ballet:[49.3,37.3,8.3,25.5,21,1,1,62,18,-2.4,8.3], out_mermaid:[49.4,37.3,8.2,25.5,21,1,1,62,18,-2.4,8.1],
 out_unicorn:[49.3,38.5,7.7,0,0,0,1,63,25,-3.2], out_panda:[49.5,36.3,7.7,0,0,0,1,64,24,-2.6],
 out_cat:[49.5,37.1,8.1,0,0,0,1,63,23,-2.4], out_winter:[49.5,36.7,8.2,25.5,21,1,1,62,18,-2.6,8.1],
 out_rain:[49.4,37.1,8.2,25.5,21,1,1,62,18,-2.2,8.1], out_musician:[49.3,37.3,8.3,25.5,21,1,1,62,18,-3.8,8.1],
 out_scientist:[49.6,37.5,8.2,25.5,21,1,1,62,18,-2.9,8.1], out_ski:[49.4,36.7,8.1,25.5,21,1,1,62,18,-2.1,8.1],
 out_wizard:[49.4,37.1,8.3,25.5,21,1,1,62,18,-3.1,8.3], out_lunar:[49.4,37,8.2,25.5,21,1,1,62,18,-2.2,8.1]};
var AVCLIP297={acc_bow:1,acc_bowrb:1,acc_flower:1,acc_starclip:1,acc_maple:1,acc_crown:1,acc_bday:1,acc_antler:1,acc_catears:1,acc_bunny:1,acc_earmuff:1};
function avA297(id,g){ var M=(g==='boy')?AVABOY300:AVA297; return M[id]||M.out_daily2; }
function avShowGlass297(w){ return w.glass&&w.glass!=='glass_none'&&!!avA297(w.outfit,w.gender)[6]; }
function avShowAcc297(w){ if(!w.acc||w.acc==='acc_none') return false; return !!AVCLIP297[w.acc]||!!avA297(w.outfit,w.gender)[5]; }
function avN297(n){ return Math.round(n*10)/10; }
function avStar297(cx,cy,r,c,o){ var p='',i,a,rr; for(i=0;i<10;i++){ a=-Math.PI/2+i*Math.PI/5; rr=i%2?r*.48:r; p+=avN297(cx+rr*Math.cos(a))+','+avN297(cy+rr*Math.sin(a))+' '; } return '<polygon points="'+p+'" fill="'+c+'"'+(o||'')+'/>'; }
function avHeart297(cx,cy,r,c,o){ return '<path d="M'+cx+','+(cy+r*.85)+' C'+(cx-r*1.15)+','+(cy+r*.1)+' '+(cx-r*1.05)+','+(cy-r*.95)+' '+(cx-r*.42)+','+(cy-r*.95)+' C'+(cx-r*.12)+','+(cy-r*.95)+' '+cx+','+(cy-r*.6)+' '+cx+','+(cy-r*.42)+' C'+cx+','+(cy-r*.6)+' '+(cx+r*.12)+','+(cy-r*.95)+' '+(cx+r*.42)+','+(cy-r*.95)+' C'+(cx+r*1.05)+','+(cy-r*.95)+' '+(cx+r*1.15)+','+(cy+r*.1)+' '+cx+','+(cy+r*.85)+' Z" fill="'+c+'"'+(o||'')+'/>'; }
function avFlower297(cx,cy,r,c){ var s='',i,a; for(i=0;i<6;i++){ a=i*Math.PI/3; s+='<circle cx="'+avN297(cx+r*.62*Math.cos(a))+'" cy="'+avN297(cy+r*.62*Math.sin(a))+'" r="'+avN297(r*.55)+'" fill="'+c+'" stroke="#3b2a1a" stroke-width=".7"/>'; } return s+'<circle cx="'+cx+'" cy="'+cy+'" r="'+avN297(r*.42)+'" fill="#ffd93d" stroke="#3b2a1a" stroke-width=".7"/>'; }
function avBow297(cx,cy,s,c,d){ d=d||'#c93a5e';
 return '<path d="M'+cx+','+cy+' C'+(cx-s*1.2)+','+(cy-s*.9)+' '+(cx-s*1.5)+','+(cy-s*.2)+' '+(cx-s*1.35)+','+cy+' C'+(cx-s*1.5)+','+(cy+s*.25)+' '+(cx-s*1.2)+','+(cy+s*.9)+' '+cx+','+cy+' Z" fill="'+c+'" stroke="#3b2a1a" stroke-width=".8"/>'
 +'<path d="M'+cx+','+cy+' C'+(cx+s*1.2)+','+(cy-s*.9)+' '+(cx+s*1.5)+','+(cy-s*.2)+' '+(cx+s*1.35)+','+cy+' C'+(cx+s*1.5)+','+(cy+s*.25)+' '+(cx+s*1.2)+','+(cy+s*.9)+' '+cx+','+cy+' Z" fill="'+c+'" stroke="#3b2a1a" stroke-width=".8"/>'
 +'<path d="M'+(cx-s*.25)+','+(cy+s*.2)+' L'+(cx-s*.75)+','+(cy+s*1.15)+' L'+(cx-s*.2)+','+(cy+s*1.05)+' Z M'+(cx+s*.25)+','+(cy+s*.2)+' L'+(cx+s*.75)+','+(cy+s*1.15)+' L'+(cx+s*.2)+','+(cy+s*1.05)+' Z" fill="'+d+'" stroke="#3b2a1a" stroke-width=".7"/>'
 +'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+avN297(s*.34)+'" ry="'+avN297(s*.42)+'" fill="'+d+'" stroke="#3b2a1a" stroke-width=".8"/>'
 +'<path d="M'+(cx-s*1.15)+','+(cy-s*.45)+' Q'+(cx-s*.7)+','+(cy-s*.6)+' '+(cx-s*.35)+','+(cy-s*.25)+'" stroke="#ffffff" stroke-width="1" fill="none" opacity=".7"/>'; }
function avRot302(s,a,x,y){ var d=+a[9]||0; if(!s||!d) return s;
 return '<g transform="rotate('+d+' '+(x===undefined?a[0]:x)+' '+(y===undefined?a[1]:y)+')">'+s+'</g>'; }
function avGlass297(id,a){
 var cx=a[0],y=a[1],d=a[2],L=cx-d,R=cx+d,r=d*.75+.4;
 var M={glass_round:['#3b2a1a','rgba(190,225,255,.18)','round'],glass_red:['#e0524a','rgba(255,220,220,.16)','round'],
  glass_pink:['#ff6b9d','rgba(255,200,225,.2)','round'],glass_square:['#2f6fd0','rgba(190,225,255,.16)','square'],
  glass_teal:['#12907e','rgba(190,245,235,.18)','square'],glass_cat:['#9b5de5','rgba(225,200,255,.2)','cat'],
  glass_gold:['#d99a12','rgba(255,240,190,.16)','oval'],glass_star:['#e8a013','rgba(255,217,61,.45)','star'],
  glass_heart:['#e0524a','rgba(255,107,157,.38)','heart'],glass_flower:['#ff6b9d','rgba(255,210,230,.22)','flower'],
  glass_sunb:['#263238','#33454f','shades'],glass_sunc:['#ffffff','#ff7e5f','shades'],
  glass_rainbow:['#ffffff','#7a5fd0','rainbow'],glass_ski:['#12907e','#2f74d6','ski']}[id];
 if(!M) return '';
 var c=M[0],f=M[1],k=M[2];
 var s='<path d="M'+(L-r+1)+','+(y-1)+' L'+(cx-d-8)+','+(y-3)+' M'+(R+r-1)+','+(y-1)+' L'+(cx+d+8)+','+(y-3)+'" stroke="'+(c==='#ffffff'?'#8a6f55':c)+'" stroke-width="1.7"/>';
 function shine(x){ return '<path d="M'+(x-r*.45)+','+(y+r*.55)+' L'+(x+r*.05)+','+(y-r*.6)+' M'+(x+r*.1)+','+(y+r*.6)+' L'+(x+r*.42)+','+(y-r*.1)+'" stroke="#ffffff" stroke-width=".8" opacity=".45"/>'; }
 function lens(x){
  if(k==='round') return '<circle cx="'+x+'" cy="'+y+'" r="'+avN297(r)+'" fill="'+f+'" stroke="'+c+'" stroke-width="1.9"/>'+shine(x);
  if(k==='oval') return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+avN297(r*1.08)+'" ry="'+avN297(r*.82)+'" fill="'+f+'" stroke="'+c+'" stroke-width="1.7"/>'+shine(x);
  if(k==='square') return '<rect x="'+avN297(x-r)+'" y="'+avN297(y-r*.85)+'" width="'+avN297(r*2)+'" height="'+avN297(r*1.7)+'" rx="3" fill="'+f+'" stroke="'+c+'" stroke-width="2"/>'+shine(x);
  if(k==='cat') return '<path d="M'+(x-r*1.1)+','+(y-r*.75)+' Q'+x+','+(y-r*.35)+' '+(x+r*1.1)+','+(y-r*.75)+' Q'+(x+r)+','+(y+r*.9)+' '+x+','+(y+r*.9)+' Q'+(x-r)+','+(y+r*.9)+' '+(x-r*1.1)+','+(y-r*.75)+' Z" fill="'+f+'" stroke="'+c+'" stroke-width="2"/>'+shine(x);
  if(k==='star') return avStar297(x,y,r*1.28,f,' stroke="'+c+'" stroke-width="1.8" stroke-linejoin="round"');
  if(k==='heart') return avHeart297(x,y,r*1.05,f,' stroke="'+c+'" stroke-width="1.8"');
  if(k==='flower'){ var g='',i,an; for(i=0;i<8;i++){ an=i*Math.PI/4; g+='<circle cx="'+avN297(x+r*.95*Math.cos(an))+'" cy="'+avN297(y+r*.95*Math.sin(an))+'" r="'+avN297(r*.34)+'" fill="#ffb3d1" stroke="'+c+'" stroke-width=".8"/>'; } return g+'<circle cx="'+x+'" cy="'+y+'" r="'+avN297(r*.88)+'" fill="'+f+'" stroke="'+c+'" stroke-width="1.6"/>'; }
  /* shades / rainbow / ski */
  var g2='<path d="M'+(x-r)+','+(y-r*.8)+' L'+(x+r)+','+(y-r*.8)+' Q'+(x+r*1.05)+','+(y+r*.5)+' '+x+','+(y+r*.95)+' Q'+(x-r*1.05)+','+(y+r*.5)+' '+(x-r)+','+(y-r*.8)+' Z" fill="'+f+'" stroke="'+c+'" stroke-width="1.8"/>';
  if(k==='rainbow') g2+='<path d="M'+(x-r*.92)+','+(y-r*.35)+' L'+(x+r*.92)+','+(y-r*.35)+' L'+(x+r*.85)+','+(y+r*.05)+' L'+(x-r*.85)+','+(y+r*.05)+' Z" fill="#ff6b9d"/><path d="M'+(x-r*.85)+','+(y+r*.05)+' L'+(x+r*.85)+','+(y+r*.05)+' Q'+(x+r*.7)+','+(y+r*.55)+' '+x+','+(y+r*.8)+' Q'+(x-r*.7)+','+(y+r*.55)+' '+(x-r*.85)+','+(y+r*.05)+' Z" fill="#ffd93d"/>';
  if(k==='ski') g2+='<path d="M'+(x-r*.9)+','+(y-r*.55)+' L'+(x+r*.9)+','+(y-r*.55)+' L'+(x+r*.85)+','+(y-r*.05)+' L'+(x-r*.85)+','+(y-r*.05)+' Z" fill="#7ec8f7" opacity=".9"/>';
  return g2+shine(x);
 }
 if(k==='ski') s='<path d="M'+(cx-d-12)+','+(y-4)+' L'+(cx+d+12)+','+(y-4)+'" stroke="#e0524a" stroke-width="4.5"/><path d="M'+(cx-d-12)+','+(y-4)+' L'+(cx+d+12)+','+(y-4)+'" stroke="#ffffff" stroke-width="1.4" stroke-dasharray="3 3"/>';
 return avRot302(s+lens(L)+lens(R)+'<path d="M'+(L+r*.8)+','+(y-1.5)+' Q'+cx+','+(y-3.6)+' '+(R-r*.8)+','+(y-1.5)+'" stroke="'+(c==='#ffffff'?'#8a6f55':c)+'" stroke-width="2" fill="none"/>',a);
}
function avAccDraw297(id,a){
 var cx=a[0],y=a[1],b=a[3],w=a[4],x=a[7],cy=a[8],IK2='#3b2a1a';
 function shadow(yy,ww){ return '<ellipse cx="'+cx+'" cy="'+yy+'" rx="'+ww+'" ry="2.2" fill="#3b2a1a" opacity=".16"/>'; }
 switch(id){
  case 'acc_bow': return avBow297(x,cy,5.8,'#ff7eb6');
  case 'acc_bowrb': return avBow297(x,cy,6,'#ff8a3d','#7a5fd0')+'<path d="M'+(x-6)+','+(cy-2.4)+' Q'+x+','+(cy-4.4)+' '+(x+6)+','+(cy-2.4)+'" stroke="#4d96ff" stroke-width="1.8" fill="none"/><path d="M'+(x-6)+','+(cy+2.6)+' Q'+x+','+(cy+.8)+' '+(x+6)+','+(cy+2.6)+'" stroke="#58b368" stroke-width="1.8" fill="none"/>';
  case 'acc_flower': return avFlower297(x,cy,5,'#ffb3d1')+avFlower297(x-6.5,cy+3.5,3.2,'#c9a7ff');
  case 'acc_starclip': return avStar297(x,cy,5,'#ffd93d',' stroke="'+IK2+'" stroke-width=".8" stroke-linejoin="round"')+avStar297(x-7,cy+4,3.2,'#7ec8f7',' stroke="'+IK2+'" stroke-width=".7" stroke-linejoin="round"')+avStar297(x+5,cy+6,2.6,'#ff9db8',' stroke="'+IK2+'" stroke-width=".7" stroke-linejoin="round"');
  case 'acc_maple': return '<g transform="translate('+x+' '+cy+') rotate(18)"><path d="M0,-7 L1.8,-3.4 L5,-5 L4,-1.4 L7,-1.6 L4.4,1.4 L6.4,3 L2.8,3.4 L3.4,6.4 L.8,4.6 L.8,8 L-.8,8 L-.8,4.6 L-3.4,6.4 L-2.8,3.4 L-6.4,3 L-4.4,1.4 L-7,-1.6 L-4,-1.4 L-5,-5 L-1.8,-3.4 Z" fill="#e0524a" stroke="'+IK2+'" stroke-width=".8" stroke-linejoin="round"/></g>';
  case 'acc_crown': return '<g transform="translate('+cx+' '+(a[5]?b-2:cy+2)+') rotate(-5)"><path d="M-10,3 L-9,-6 L-4,-1.5 L0,-8 L4,-1.5 L9,-6 L10,3 Q0,0 -10,3 Z" fill="#ffcf3f" stroke="'+IK2+'" stroke-width=".9" stroke-linejoin="round"/><path d="M-10,1 Q0,-2 10,1 L10,3 Q0,0 -10,3 Z" fill="#f2b01e"/><circle cx="-9" cy="-7" r="1.7" fill="#ff7eb6" stroke="'+IK2+'" stroke-width=".6"/><circle cx="0" cy="-9" r="1.9" fill="#e0524a" stroke="'+IK2+'" stroke-width=".6"/><circle cx="9" cy="-7" r="1.7" fill="#4d96ff" stroke="'+IK2+'" stroke-width=".6"/><ellipse cx="0" cy="-.5" rx="1.8" ry="2.4" fill="#e0524a"/><circle cx="-5.5" cy=".5" r="1.4" fill="#4d96ff"/><circle cx="5.5" cy=".5" r="1.4" fill="#58b368"/></g>';
  case 'acc_bday': return '<g transform="translate('+cx+' '+(a[5]?b-1:cy+3)+') rotate(7)"><path d="M-8,2 L0,-15 L8,2 Q0,-1 -8,2 Z" fill="#7ec8f7" stroke="'+IK2+'" stroke-width=".9" stroke-linejoin="round"/><path d="M-4.5,-6 L4.5,-6 L6,-2.5 L-6,-2.5 Z" fill="#ff7eb6"/><circle cx="-2" cy="-10" r="1.3" fill="#ffd93d"/><circle cx="-3.5" cy="0" r="1.3" fill="#ffd93d"/><circle cx="3.5" cy="0" r="1.3" fill="#ffffff"/>'+avStar297(0,-4.2,1.9,'#ffffff')+'<circle cx="0" cy="-16" r="2.8" fill="#ff7eb6" stroke="'+IK2+'" stroke-width=".7"/></g>';
  case 'acc_catears': case 'acc_bunny': case 'acc_antler': case 'acc_earmuff': {
   var top=a[5]?b-6:cy-2, hw=a[5]?w-2:Math.max(15,Math.min(22,a[2]*2.1)), /* v3.00：唔可戴帽款耳罩／頭箍半闊由眼半距推算（原寫死15會壓大頭面頰；細頭仍係15，女孩細頭款不變） */ s='<path d="M'+(cx-hw)+','+(top+7)+' Q'+cx+','+(top-4)+' '+(cx+hw)+','+(top+7)+'" stroke="'+(id==='acc_antler'?'#8b5a2b':'#3b2a1a')+'" stroke-width="2" fill="none"/>';
   if(id==='acc_catears') [-1,1].forEach(function(q){ var ex=cx+q*hw*.72; s+='<path d="M'+(ex-5*q)+','+(top+4)+' L'+(ex-3.4*q)+','+(top-7)+' Q'+(ex-2.6*q)+','+(top-8.6)+' '+(ex-.6*q)+','+(top-7.4)+' L'+(ex+5*q)+','+(top+1)+' Q'+ex+','+(top+5)+' '+(ex-5*q)+','+(top+4)+' Z" fill="#4a3a32" stroke="'+IK2+'" stroke-width=".9" stroke-linejoin="round"/><path d="M'+(ex-2.8*q)+','+(top+2)+' L'+(ex-2*q)+','+(top-4.6)+' L'+(ex+2.6*q)+','+(top+.4)+' Q'+ex+','+(top+3)+' '+(ex-2.8*q)+','+(top+2)+' Z" fill="#ffb3c2"/>'; });
   if(id==='acc_bunny') [-1,1].forEach(function(q){ var ex=cx+q*hw*.55; s+='<ellipse cx="'+ex+'" cy="'+(top-6)+'" rx="4" ry="8.5" fill="#ffffff" stroke="'+IK2+'" stroke-width=".9" transform="rotate('+(q*13)+' '+ex+' '+(top-6)+')"/><ellipse cx="'+ex+'" cy="'+(top-5.5)+'" rx="2" ry="6" fill="#ffb3c2" transform="rotate('+(q*13)+' '+ex+' '+(top-6)+')"/>'; });
   if(id==='acc_antler') [-1,1].forEach(function(q){ var ex=cx+q*hw*.7; s+='<path d="M'+ex+','+(top+4)+' Q'+(ex+q*4)+','+(top-4)+' '+(ex+q*3)+','+(top-12)+' M'+(ex+q*2.6)+','+(top-3)+' Q'+(ex+q*7)+','+(top-6)+' '+(ex+q*8)+','+(top-10)+' M'+(ex+q*3.4)+','+(top-7.5)+' Q'+(ex-q*1)+','+(top-10)+' '+(ex-q*1.4)+','+(top-14)+'" stroke="#a06a35" stroke-width="2.6" fill="none"/><circle cx="'+(ex-q*2)+'" cy="'+(top+3)+'" r="1.8" fill="#e0524a"/><circle cx="'+(ex+q*1.5)+'" cy="'+(top+5)+'" r="1.5" fill="#d43a31"/>'; });
   if(id==='acc_earmuff'){ var ey=y+1.2, mx=Math.max(15.5,Math.min(23,a[2]*2.25)), apex=(a[10]!==undefined?a[10]+2.5:cy-3); s='<path d="M'+(cx-mx)+','+ey+' A'+avN297(mx)+','+avN297(ey-apex)+' 0 0 1 '+(cx+mx)+','+ey+'" stroke="#ff6b9d" stroke-width="2.4" fill="none"/>'; [-1,1].forEach(function(q){ s+='<ellipse cx="'+(cx+q*mx)+'" cy="'+ey+'" rx="4.6" ry="6.2" fill="#ffb3d1" stroke="'+IK2+'" stroke-width=".9"/><ellipse cx="'+(cx+q*mx)+'" cy="'+ey+'" rx="2.6" ry="4.1" fill="#ff8fb8"/>'; }); }
   return s; }
 }
 if(!a[5]) return '';
 var h=w*.72;
 /* v3.28：有頭頂欄就令帽冠頂（經 v3.19 繞 b+2 放大 1.14 再落 2 之後）
    啱啱遮住頭頂上 0.8；巫師錐帽本身高，照舊。改 v3.19 帽放大要一齊改呢度。 */
 if(a[10]!==undefined&&id!=='acc_wizard'){ var T328=(b+2)+((a[10]-.8)-(b+4))/1.14; h=Math.max(w*.72,b-T328-2); }
 if(id==='acc_cap') return shadow(b+1.5,w)+'<path d="M'+(cx-w)+','+b+' C'+(cx-w)+','+(b-h)+' '+(cx-w*.45)+','+(b-h-2)+' '+cx+','+(b-h-2)+' C'+(cx+w*.45)+','+(b-h-2)+' '+(cx+w)+','+(b-h)+' '+(cx+w)+','+b+' Q'+cx+','+(b-4.5)+' '+(cx-w)+','+b+' Z" fill="#e0524a" stroke="'+IK2+'" stroke-width=".9"/>'
  +'<path d="M'+cx+','+(b-h-2)+' L'+cx+','+(b-4.5)+' M'+(cx-w*.55)+','+(b-h+.5)+' Q'+(cx-w*.4)+','+(b-h*.45)+' '+(cx-w*.42)+','+(b-3.5)+' M'+(cx+w*.55)+','+(b-h+.5)+' Q'+(cx+w*.4)+','+(b-h*.45)+' '+(cx+w*.42)+','+(b-3.5)+'" stroke="#b73a34" stroke-width=".9" fill="none"/>'
  +'<circle cx="'+cx+'" cy="'+(b-h-2.4)+'" r="1.8" fill="#b73a34" stroke="'+IK2+'" stroke-width=".6"/>'
  +'<path d="M'+(cx-w-2)+','+(b+.5)+' Q'+cx+','+(b-4)+' '+(cx+w+2)+','+(b+.5)+' Q'+(cx+w+3)+','+(b+5)+' '+(cx+w*.7)+','+(b+4.6)+' Q'+cx+','+(b+1.6)+' '+(cx-w*.7)+','+(b+4.6)+' Q'+(cx-w-3)+','+(b+5)+' '+(cx-w-2)+','+(b+.5)+' Z" fill="#c93a34" stroke="'+IK2+'" stroke-width=".8"/>'
  +'<circle cx="'+cx+'" cy="'+(b-h*.55)+'" r="3.6" fill="#ffffff"/><path d="M'+cx+','+(b-h*.55-2.6)+' L'+(cx+.8)+','+(b-h*.55-.8)+' L'+(cx+2.4)+','+(b-h*.55-1.4)+' L'+(cx+1.2)+','+(b-h*.55+.4)+' L'+(cx+2.2)+','+(b-h*.55+1.6)+' L'+(cx+.5)+','+(b-h*.55+1.2)+' L'+(cx+.5)+','+(b-h*.55+2.8)+' L'+(cx-.5)+','+(b-h*.55+2.8)+' L'+(cx-.5)+','+(b-h*.55+1.2)+' L'+(cx-2.2)+','+(b-h*.55+1.6)+' L'+(cx-1.2)+','+(b-h*.55+.4)+' L'+(cx-2.4)+','+(b-h*.55-1.4)+' L'+(cx-.8)+','+(b-h*.55-.8)+' Z" fill="#d6453d"/>'
  +'<path d="M'+(cx-w*.75)+','+(b-h*.72)+' Q'+(cx-w*.45)+','+(b-h-1)+' '+(cx-w*.2)+','+(b-h-1.2)+'" stroke="#ffffff" stroke-width="1.6" fill="none" opacity=".6"/>';
 if(id==='acc_toque'||id==='acc_toquep'){ var m=id==='acc_toque'?'#3fb3a2':'#ff8fb8',dk=id==='acc_toque'?'#2f8f80':'#e96a9c';
  return shadow(b+2,w)+'<path d="M'+(cx-w)+','+(b+1)+' C'+(cx-w)+','+(b-h-1)+' '+(cx-w*.45)+','+(b-h-3)+' '+cx+','+(b-h-3)+' C'+(cx+w*.45)+','+(b-h-3)+' '+(cx+w)+','+(b-h-1)+' '+(cx+w)+','+(b+1)+' Z" fill="'+m+'" stroke="'+IK2+'" stroke-width=".9"/>'
  +'<path d="M'+(cx-w*.92)+','+(b-h*.55)+' Q'+cx+','+(b-h*.78)+' '+(cx+w*.92)+','+(b-h*.55)+'" stroke="#ffffff" stroke-width="2.2" fill="none" opacity=".9"/>'
  +'<path d="M'+(cx-w)+','+(b-3.4)+' Q'+cx+','+(b-6.4)+' '+(cx+w)+','+(b-3.4)+' L'+(cx+w)+','+(b+1.6)+' Q'+cx+','+(b-1.4)+' '+(cx-w)+','+(b+1.6)+' Z" fill="'+dk+'" stroke="'+IK2+'" stroke-width=".8"/>'
  +[-.72,-.43,-.14,.14,.43,.72].map(function(q){ return '<path d="M'+avN297(cx+w*q)+','+(b-4.6+Math.abs(q)*2)+' L'+avN297(cx+w*q)+','+(b+.4+Math.abs(q)*2)+'" stroke="#3b2a1a" stroke-width=".9" opacity=".35"/>'; }).join('')
  +'<circle cx="'+cx+'" cy="'+(b-h-3.8)+'" r="3.5" fill="#ffffff" stroke="'+IK2+'" stroke-width=".8"/><path d="M'+(cx-2.2)+','+(b-h-5.2)+' Q'+cx+','+(b-h-6.5)+' '+(cx+2.2)+','+(b-h-5.2)+' M'+(cx-2.5)+','+(b-h-3)+' Q'+cx+','+(b-h-4.4)+' '+(cx+2.5)+','+(b-h-3)+'" stroke="#cfdde2" stroke-width=".9" fill="none"/>'; }
 if(id==='acc_straw') return shadow(b+.5,w+5)+'<path d="M'+(cx-w*.94)+','+b+' C'+(cx-w*.94)+','+(b-h*.82)+' '+(cx-w*.5)+','+(b-h-2)+' '+cx+','+(b-h-2)+' C'+(cx+w*.5)+','+(b-h-2)+' '+(cx+w*.94)+','+(b-h*.82)+' '+(cx+w*.94)+','+b+' Z" fill="#f2cf7e" stroke="'+IK2+'" stroke-width=".9"/>'
  +'<path d="M'+(cx-w*.94)+','+(b-3.4)+' Q'+cx+','+(b-5.6)+' '+(cx+w*.94)+','+(b-3.4)+' L'+(cx+w*.94)+','+b+' Q'+cx+','+(b-2.2)+' '+(cx-w*.94)+','+b+' Z" fill="#e0524a"/>'
  +'<ellipse cx="'+cx+'" cy="'+(b-.2)+'" rx="'+(w+7)+'" ry="4.3" fill="#f7dc9a" stroke="'+IK2+'" stroke-width=".9"/><ellipse cx="'+cx+'" cy="'+(b-.8)+'" rx="'+(w+3.5)+'" ry="2.8" fill="none" stroke="#d9b45f" stroke-width=".9"/><ellipse cx="'+cx+'" cy="'+(b-1.2)+'" rx="'+(w-.5)+'" ry="1.9" fill="none" stroke="#d9b45f" stroke-width=".8"/>'
  +avFlower297(cx+w*.68,b-3.2,3,'#ffb3d1');
 if(id==='acc_pirate') return shadow(b+2,w)+'<path d="M'+(cx-w-3)+','+(b-2)+' Q'+(cx-w)+','+(b-h-4)+' '+cx+','+(b-h-3)+' Q'+(cx+w)+','+(b-h-4)+' '+(cx+w+3)+','+(b-2)+' Q'+(cx+w*.55)+','+(b+2.5)+' '+cx+','+(b+.5)+' Q'+(cx-w*.55)+','+(b+2.5)+' '+(cx-w-3)+','+(b-2)+' Z" fill="#33454f" stroke="'+IK2+'" stroke-width=".9"/>'
  +'<path d="M'+(cx-w-3)+','+(b-2)+' Q'+(cx-w)+','+(b-h-4)+' '+cx+','+(b-h-3)+' Q'+(cx+w)+','+(b-h-4)+' '+(cx+w+3)+','+(b-2)+'" stroke="#ffcf3f" stroke-width="1.6" fill="none"/>'
  +'<circle cx="'+cx+'" cy="'+(b-h*.48)+'" r="4" fill="#ffffff"/><circle cx="'+(cx-1.5)+'" cy="'+(b-h*.48)+'" r="1.1" fill="#33454f"/><circle cx="'+(cx+1.5)+'" cy="'+(b-h*.48)+'" r="1.1" fill="#33454f"/><path d="M'+(cx-4.6)+','+(b-h*.48+5.4)+' L'+(cx+4.6)+','+(b-h*.48+2.6)+' M'+(cx+4.6)+','+(b-h*.48+5.4)+' L'+(cx-4.6)+','+(b-h*.48+2.6)+'" stroke="#ffffff" stroke-width="1.5"/>';
 if(id==='acc_wizard') return shadow(b+2,w+4)+'<path d="M'+(cx-w*.9)+','+b+' Q'+(cx-w*.35)+','+(b-h*1.15)+' '+(cx+3)+','+(b-h*1.55)+' Q'+(cx+8)+','+(b-h*1.7)+' '+(cx+7)+','+(b-h*1.3)+' Q'+(cx+w*.55)+','+(b-h*.8)+' '+(cx+w*.9)+','+b+' Q'+cx+','+(b-3)+' '+(cx-w*.9)+','+b+' Z" fill="#4a3a8a" stroke="'+IK2+'" stroke-width=".9"/>'
  +'<ellipse cx="'+cx+'" cy="'+(b+1)+'" rx="'+(w+6)+'" ry="4.2" fill="#5a48a8" stroke="'+IK2+'" stroke-width=".9"/>'
  +avStar297(cx-4,b-h*.7,2.6,'#ffd93d')+avStar297(cx+5,b-h*1.15,2,'#ffd93d')+avStar297(cx+1,b-h*.3,1.7,'#ffffff')
  +'<path d="M'+(cx-8)+','+(b-h*1.25)+' Q'+(cx-11)+','+(b-h*1.05)+' '+(cx-8)+','+(b-h*.88)+' Q'+(cx-10.4)+','+(b-h*1.06)+' '+(cx-8)+','+(b-h*1.25)+' Z" fill="#ffe9a3"/>';
 if(id==='acc_rainbowhat') return shadow(b+2,w)+['#e0524a','#ff8a3d','#ffd93d','#58b368','#4d96ff'].map(function(c,i){
   var q=1-i*.17; return '<path d="M'+avN297(cx-w*q)+','+(b+1)+' C'+avN297(cx-w*q)+','+avN297(b-h*q)+' '+avN297(cx-w*.45*q)+','+avN297(b-(h+2)*q)+' '+cx+','+avN297(b-(h+2)*q)+' C'+avN297(cx+w*.45*q)+','+avN297(b-(h+2)*q)+' '+avN297(cx+w*q)+','+avN297(b-h*q)+' '+avN297(cx+w*q)+','+(b+1)+' Z" fill="'+c+'" stroke="'+IK2+'" stroke-width=".6"/>'; }).join('')
  +'<circle cx="'+(cx-w+1)+'" cy="'+(b+1)+'" r="4" fill="#ffffff" stroke="'+IK2+'" stroke-width=".7"/><circle cx="'+(cx+w-1)+'" cy="'+(b+1)+'" r="4" fill="#ffffff" stroke="'+IK2+'" stroke-width=".7"/>';
 return '';
}
function avAcc297(id,a){
 var s=avAccDraw297(id,a);
 if(!s) return '';
 /* v3.19 Wing 真機：帽太細。錨點/旋轉不變，繞帽邊或飾物錨點放大：
    帽闊+24%高+14%並坐低2（避免浮頂/遮眼，帽邊仍遠高過眼）、皇冠+60%、
    生日帽+42%、髮夾蝴蝶結+35%、頭箍耳罩+18%。本身有帽套裝照舊唔疊商店帽。 */
 var sc=null;
 if({acc_cap:1,acc_toque:1,acc_toquep:1,acc_straw:1,acc_pirate:1,acc_wizard:1,acc_rainbowhat:1}[id]) sc=[a[0],a[3]+2,1.24,1.14,2];
 else if(id==='acc_crown') sc=a[5]?[a[0],a[3]+1,1.6,1.6,1]:[a[0],a[8]+5,1.25,1.25,-5];
 else if(id==='acc_bday') sc=a[5]?[a[0],a[3]+1,1.42,1.42,1]:[a[0],a[8]+5,1.2,1.2,-5];
 else if({acc_bow:1,acc_bowrb:1,acc_flower:1,acc_starclip:1,acc_maple:1}[id]) sc=[a[7],a[8],1.35,1.35,0];
 else if({acc_catears:1,acc_bunny:1,acc_antler:1}[id]) sc=[a[0],a[1],1.18,1.18,0]; /* v3.28 耳罩已按實大畫，唔放大 */
 if(sc) s='<g transform="translate(0 '+sc[4]+') translate('+sc[0]+' '+sc[1]+') scale('+sc[2]+' '+sc[3]+') translate('+(-sc[0])+' '+(-sc[1])+')">'+s+'</g>';
 /* 髮夾原地轉（錨點係實位）；其餘帽飾繞雙眼中點跟成個頭轉 */
 if({acc_bow:1,acc_bowrb:1,acc_flower:1,acc_starclip:1,acc_maple:1}[id]) return avRot302(s,a,a[7],a[8]);
 return avRot302(s,a);
}
function avFrame297(id){
 var M={frame_stars:['#4a3a8a','star'],frame_flowers:['#ffb3d1','flower'],frame_snow:['#7ec8f7','snow'],
  frame_maple:['#e0524a','leaf'],frame_rainbow:['#ff8a3d','rainbow'],frame_hearts:['#ff6b9d','heart'],
  frame_gold:['#d99a12','gold'],frame_sea:['#12907e','sea']}[id];
 if(!M) return '';
 var s='<rect x="2.2" y="2.2" width="95.6" height="95.6" rx="7" fill="none" stroke="'+M[0]+'" stroke-width="4.4"/><rect x="5.2" y="5.2" width="89.6" height="89.6" rx="5.5" fill="none" stroke="#ffffff" stroke-width="1.2" opacity=".85"/>';
 if(M[1]==='rainbow') s+='<rect x="2.2" y="2.2" width="95.6" height="95.6" rx="7" fill="none" stroke="#4d96ff" stroke-width="4.4" stroke-dasharray="12 24"/><rect x="2.2" y="2.2" width="95.6" height="95.6" rx="7" fill="none" stroke="#58b368" stroke-width="4.4" stroke-dasharray="12 24" stroke-dashoffset="-12"/><rect x="2.2" y="2.2" width="95.6" height="95.6" rx="7" fill="none" stroke="#ff6b9d" stroke-width="4.4" stroke-dasharray="12 24" stroke-dashoffset="-24"/>';
 var pts=[[8,8],[26,4],[50,4],[74,4],[92,8],[96,30],[96,70],[92,92],[74,96],[50,96],[26,96],[8,92],[4,70],[4,30]];
 pts.forEach(function(p,i){ var x=p[0],y=p[1];
  if(M[1]==='star'||M[1]==='gold') s+=avStar297(x,y,i%2?2.6:3.6,'#ffd93d',' stroke="#3b2a1a" stroke-width=".5" stroke-linejoin="round"');
  else if(M[1]==='flower') s+=avFlower297(x,y,3.2,i%2?'#ffffff':'#ffb3d1');
  else if(M[1]==='heart') s+=avHeart297(x,y,3.2,i%2?'#ffffff':'#ff8fb8',' stroke="#3b2a1a" stroke-width=".5"');
  else if(M[1]==='snow') s+='<g stroke="#ffffff" stroke-width="1.3"><path d="M'+(x-3.4)+','+y+' L'+(x+3.4)+','+y+' M'+x+','+(y-3.4)+' L'+x+','+(y+3.4)+' M'+(x-2.4)+','+(y-2.4)+' L'+(x+2.4)+','+(y+2.4)+' M'+(x+2.4)+','+(y-2.4)+' L'+(x-2.4)+','+(y+2.4)+'"/></g>';
  else if(M[1]==='leaf') s+='<g transform="translate('+x+' '+y+') rotate('+(i*37%70-35)+') scale(.55)"><path d="M0,-7 L1.8,-3.4 L5,-5 L4,-1.4 L7,-1.6 L4.4,1.4 L6.4,3 L2.8,3.4 L3.4,6.4 L.8,4.6 L.8,8 L-.8,8 L-.8,4.6 L-3.4,6.4 L-2.8,3.4 L-6.4,3 L-4.4,1.4 L-7,-1.6 L-4,-1.4 L-5,-5 L-1.8,-3.4 Z" fill="'+(i%2?'#ff8a3d':'#e0524a')+'" stroke="#3b2a1a" stroke-width="1"/></g>';
  else if(M[1]==='sea') s+='<circle cx="'+x+'" cy="'+y+'" r="'+(i%2?2:3)+'" fill="rgba(255,255,255,.75)" stroke="#ffffff" stroke-width=".8"/>';
 });
 if(M[1]==='gold') s+='<rect x="2.2" y="2.2" width="95.6" height="95.6" rx="7" fill="none" stroke="#ffe08a" stroke-width="1.4" stroke-dasharray="2 5"/>';
 return s;
}
function avPet297(id){
 if(!id||id==='pet_none') return '';
 var IK2='#3b2a1a',s='<circle cx="84" cy="84" r="14.5" fill="#ffffff" stroke="#f0c98a" stroke-width="1.6"/><circle cx="84" cy="84" r="12.8" fill="#eaf6ff"/>';
 function eyes(y){ return '<circle cx="80" cy="'+y+'" r="1.7" fill="'+IK2+'"/><circle cx="88" cy="'+y+'" r="1.7" fill="'+IK2+'"/><circle cx="79.4" cy="'+(y-.6)+'" r=".6" fill="#ffffff"/><circle cx="87.4" cy="'+(y-.6)+'" r=".6" fill="#ffffff"/><ellipse cx="76.5" cy="'+(y+3)+'" rx="2" ry="1.2" fill="#ff9d9d" opacity=".8"/><ellipse cx="91.5" cy="'+(y+3)+'" rx="2" ry="1.2" fill="#ff9d9d" opacity=".8"/>'; }
 if(id==='pet_cat') s+='<path d="M75,80 L74,71 L81,75 Z M93,80 L94,71 L87,75 Z" fill="#ffb35c" stroke="'+IK2+'" stroke-width=".8" stroke-linejoin="round"/><path d="M76.5,78 L76,73.5 L79.5,75.8 Z M91.5,78 L92,73.5 L88.5,75.8 Z" fill="#ffb3c2"/><ellipse cx="84" cy="86" rx="10" ry="9" fill="#ffc078" stroke="'+IK2+'" stroke-width=".9"/><path d="M80,78 L80.6,81 M84,77.4 L84,80.6 M88,78 L87.4,81" stroke="#e08a3c" stroke-width="1.4"/>'+eyes(85)+'<path d="M82.6,88.4 L85.4,88.4 L84,90 Z" fill="#e96a7a"/><path d="M84,90 Q82,92 80.4,90.6 M84,90 Q86,92 87.6,90.6 M72,87 L77,88 M72.5,90.5 L77,89.6 M96,87 L91,88 M95.5,90.5 L91,89.6" stroke="'+IK2+'" stroke-width=".8" fill="none"/>';
 else if(id==='pet_dog') s+='<ellipse cx="74.5" cy="84" rx="4" ry="8.5" fill="#8b5a2b" stroke="'+IK2+'" stroke-width=".8" transform="rotate(12 74.5 84)"/><ellipse cx="93.5" cy="84" rx="4" ry="8.5" fill="#8b5a2b" stroke="'+IK2+'" stroke-width=".8" transform="rotate(-12 93.5 84)"/><ellipse cx="84" cy="85.5" rx="10" ry="9.5" fill="#f2d3a7" stroke="'+IK2+'" stroke-width=".9"/><ellipse cx="88.5" cy="82" rx="4.6" ry="5.4" fill="#c98a4e"/>'+eyes(84)+'<ellipse cx="84" cy="89.5" rx="4.6" ry="3.4" fill="#ffffff"/><ellipse cx="84" cy="88" rx="2.2" ry="1.6" fill="'+IK2+'"/><path d="M84,89.6 L84,91.4 M84,91.4 Q81.6,93 80.4,91.8 M84,91.4 Q86.4,93 87.6,91.8" stroke="'+IK2+'" stroke-width=".8" fill="none"/><ellipse cx="84" cy="93.6" rx="2" ry="2.6" fill="#ff8fa3" stroke="'+IK2+'" stroke-width=".6"/>';
 else if(id==='pet_bunny') s+='<ellipse cx="78" cy="74" rx="3.4" ry="9" fill="#ffffff" stroke="'+IK2+'" stroke-width=".8" transform="rotate(-10 78 74)"/><ellipse cx="90" cy="74" rx="3.4" ry="9" fill="#ffffff" stroke="'+IK2+'" stroke-width=".8" transform="rotate(10 90 74)"/><ellipse cx="78" cy="74.5" rx="1.6" ry="6.4" fill="#ffb3c2" transform="rotate(-10 78 74)"/><ellipse cx="90" cy="74.5" rx="1.6" ry="6.4" fill="#ffb3c2" transform="rotate(10 90 74)"/><ellipse cx="84" cy="87" rx="9.6" ry="8.6" fill="#ffffff" stroke="'+IK2+'" stroke-width=".9"/>'+eyes(86)+'<path d="M82.8,89.2 L85.2,89.2 L84,90.6 Z" fill="#ff8fb8"/><rect x="82.4" y="91.4" width="3.2" height="3" rx=".8" fill="#ffffff" stroke="'+IK2+'" stroke-width=".6"/><path d="M84,91.4 L84,94.4" stroke="'+IK2+'" stroke-width=".6"/>';
 else if(id==='pet_panda') s+='<circle cx="75" cy="77" r="4.6" fill="#33454f" stroke="'+IK2+'" stroke-width=".8"/><circle cx="93" cy="77" r="4.6" fill="#33454f" stroke="'+IK2+'" stroke-width=".8"/><ellipse cx="84" cy="86" rx="10.4" ry="9.4" fill="#ffffff" stroke="'+IK2+'" stroke-width=".9"/><ellipse cx="79.6" cy="84.6" rx="3" ry="4" fill="#33454f" transform="rotate(18 79.6 84.6)"/><ellipse cx="88.4" cy="84.6" rx="3" ry="4" fill="#33454f" transform="rotate(-18 88.4 84.6)"/><circle cx="80" cy="84.4" r="1.3" fill="#ffffff"/><circle cx="88" cy="84.4" r="1.3" fill="#ffffff"/><ellipse cx="84" cy="89" rx="1.9" ry="1.3" fill="'+IK2+'"/><path d="M84,90.3 Q82,92.2 80.6,91 M84,90.3 Q86,92.2 87.4,91" stroke="'+IK2+'" stroke-width=".8" fill="none"/><ellipse cx="75.8" cy="89" rx="2" ry="1.2" fill="#ff9d9d" opacity=".8"/><ellipse cx="92.2" cy="89" rx="2" ry="1.2" fill="#ff9d9d" opacity=".8"/>';
 else if(id==='pet_penguin') s+='<ellipse cx="84" cy="85" rx="9.6" ry="11" fill="#33454f" stroke="'+IK2+'" stroke-width=".9"/><ellipse cx="84" cy="88" rx="6.8" ry="8" fill="#ffffff"/><circle cx="80.4" cy="82" r="1.7" fill="'+IK2+'"/><circle cx="87.6" cy="82" r="1.7" fill="'+IK2+'"/><circle cx="79.8" cy="81.4" r=".6" fill="#ffffff"/><circle cx="87" cy="81.4" r=".6" fill="#ffffff"/><path d="M81.4,85 L86.6,85 L84,88.4 Z" fill="#ff9f43" stroke="'+IK2+'" stroke-width=".6" stroke-linejoin="round"/><ellipse cx="77" cy="85.4" rx="2" ry="1.2" fill="#ff9d9d" opacity=".85"/><ellipse cx="91" cy="85.4" rx="2" ry="1.2" fill="#ff9d9d" opacity=".85"/><path d="M75,86 Q71.5,90 74,93.5 M93,86 Q96.5,90 94,93.5" stroke="'+IK2+'" stroke-width="2.4" fill="none"/><ellipse cx="79.5" cy="96.4" rx="3" ry="1.4" fill="#ff9f43"/><ellipse cx="88.5" cy="96.4" rx="3" ry="1.4" fill="#ff9f43"/>';
 else if(id==='pet_fox') s+='<path d="M74.6,81 L73,70.6 L81.4,75 Z M93.4,81 L95,70.6 L86.6,75 Z" fill="#f07f35" stroke="'+IK2+'" stroke-width=".8" stroke-linejoin="round"/><path d="M76.4,78.4 L75.6,73.6 L79.6,76 Z M91.6,78.4 L92.4,73.6 L88.4,76 Z" fill="#3b2a1a"/><path d="M73.6,84 Q74,76 84,76 Q94,76 94.4,84 Q93.4,92 84,96 Q74.6,92 73.6,84 Z" fill="#ff9a4d" stroke="'+IK2+'" stroke-width=".9"/><path d="M76,88.6 Q80,85.4 84,88 Q88,85.4 92,88.6 Q90,93.6 84,96 Q78,93.6 76,88.6 Z" fill="#ffffff"/>'+eyes(83.6)+'<ellipse cx="84" cy="90.4" rx="2" ry="1.4" fill="'+IK2+'"/><path d="M84,91.8 Q82.2,93.4 80.8,92.4 M84,91.8 Q85.8,93.4 87.2,92.4" stroke="'+IK2+'" stroke-width=".8" fill="none"/>';
 else if(id==='pet_chick') s+='<path d="M84,76 Q82,71 78.5,70.6 Q82,69 84,72 Q85,68.6 88.5,69.4 Q86,72 85.6,76 Z" fill="#ffd93d" stroke="'+IK2+'" stroke-width=".7"/><circle cx="84" cy="86" r="10.4" fill="#ffe066" stroke="'+IK2+'" stroke-width=".9"/><ellipse cx="75.4" cy="88" rx="3" ry="5" fill="#ffd93d" stroke="'+IK2+'" stroke-width=".7" transform="rotate(18 75.4 88)"/><ellipse cx="92.6" cy="88" rx="3" ry="5" fill="#ffd93d" stroke="'+IK2+'" stroke-width=".7" transform="rotate(-18 92.6 88)"/>'+eyes(84.4)+'<path d="M81,87.4 L87,87.4 L84,91 Z" fill="#ff9f43" stroke="'+IK2+'" stroke-width=".6" stroke-linejoin="round"/>';
 else return '';
 return s;
}

/* v184：雪地文字冒險裝備疊加層——同其他疊加一樣純 SVG 程序繪圖，錨點跟返
   現行服裝錨點 a（a[0] 眼中心 x、a[1] 眼 y、a[7]/a[8] 髮夾位、a[3] 帽頂 y）。
   只畫已穿戴嗰一件；擁有與否由 index 嘅 av259.owned + avSyncAdv 決定。 */
function avShowAdv297(w){ return !!(w&&w.adv&&w.adv!=='adv_none'); }
function avAdv297(id,a){
 var IK2='#3b2a1a';
 var cx=a[0], ey=a[1], topY=(a[3]!=null?a[3]+1:18), clipX=(a[7]!=null?a[7]:cx+10), clipY=(a[8]!=null?a[8]:14), shY=ey+15;
 switch(id){
  case 'adv_icecrown': return '<g transform="translate('+cx+' '+topY+')"><path d="M-9,4 L-8,-5 L-3.5,-.5 L0,-8 L3.5,-.5 L8,-5 L9,4 Q0,1.5 -9,4 Z" fill="#bfe8ff" stroke="'+IK2+'" stroke-width=".9" stroke-linejoin="round"/><path d="M-9,2.4 Q0,0 9,2.4 L9,4 Q0,1.5 -9,4 Z" fill="#8fd0f5"/><circle cx="0" cy="-1" r="1.5" fill="#fff"/><circle cx="-5.5" cy=".6" r="1" fill="#e8f7ff"/><circle cx="5.5" cy=".6" r="1" fill="#e8f7ff"/></g>';
  case 'adv_z2a': return '<g transform="translate('+cx+' '+topY+')"><path d="M-10,3 A10,8 0 0 1 10,3 L10,4.6 L-10,4.6 Z" fill="#e2572b" stroke="'+IK2+'" stroke-width=".9"/><path d="M-10,4.6 Q0,7.4 10,4.6" fill="none" stroke="'+IK2+'" stroke-width=".9"/><path d="M0,-4.4 L1.6,-1.8 L4,-2.2 L2.6,-.2 L3.6,1.8 L1.2,1.4 L.6,3.6 L-.6,1.6 L-3,2 L-2,-.2 L-3.6,-1.8 L-1.2,-1.6 Z" fill="#d43a2a"/></g>';
  case 'adv_z5a': return '<g transform="translate('+cx+' '+topY+')"><path d="M-10,4.6 A10,8 0 0 1 6,-3.4 Q13,-1 12.6,5.4" fill="#3a4a8c" stroke="'+IK2+'" stroke-width=".9"/><rect x="-10.6" y="3.4" width="21.2" height="3.4" rx="1.7" fill="#5a6fc0" stroke="'+IK2+'" stroke-width=".8"/><path d="M12.6,5.2 l1.1,2.3 2.5.3 -1.9,1.7 .5,2.5 -2.2,-1.3 -2.2,1.3 .5,-2.5 -1.9,-1.7 2.5,-.3 Z" fill="#ffd93d" stroke="'+IK2+'" stroke-width=".6" stroke-linejoin="round"/></g>';
  case 'adv_z3a': return '<g transform="translate('+clipX+' '+clipY+')"><ellipse cx="0" cy="1.6" rx="3.4" ry="4.2" fill="#e23b2e" stroke="'+IK2+'" stroke-width=".8"/><rect x="-1.8" y="-3.4" width="3.6" height="1.6" rx=".6" fill="#ffcf3f" stroke="'+IK2+'" stroke-width=".6"/><path d="M0,5.8 L0,8" stroke="'+IK2+'" stroke-width=".8"/><circle cx="0" cy="8.8" r="1" fill="#ffcf3f"/></g>';
  case 'adv_cape': return '<g><path d="M'+(cx-12)+','+(shY-3)+' Q'+cx+','+(shY+3)+' '+(cx+12)+','+(shY-3)+' L'+(cx+14)+',86 Q'+cx+',90 '+(cx-14)+',86 Z" fill="#d84f35" opacity=".92"/><path d="M'+(cx-12)+','+(shY-3)+' Q'+cx+','+(shY+3)+' '+(cx+12)+','+(shY-3)+' L'+(cx+11)+','+(shY+7)+' Q'+cx+','+(shY+11)+' '+(cx-11)+','+(shY+7)+' Z" fill="#e86a4a"/><path d="M'+cx+','+(shY+9)+' l1.5,2.4 2.7,-.4 -1.5,2.2 1,2.6 -2.6,-1 -.6,2.8 -1.2,-2.6 -2.8,.6 1.8,-2.2 -1.8,-2.1 2.8,.5 Z" fill="#ffb03a" stroke="'+IK2+'" stroke-width=".5" stroke-linejoin="round"/></g>';
  case 'adv_z4b': return '<g><path d="M'+(cx-13)+','+(shY-2)+' Q'+(cx-6.5)+','+(shY+3)+' '+cx+','+(shY-2)+' Q'+(cx+6.5)+','+(shY+3)+' '+(cx+13)+','+(shY-2)+' L'+(cx+13)+','+(shY+6)+' Q'+(cx+6.5)+','+(shY+11)+' '+cx+','+(shY+6)+' Q'+(cx-6.5)+','+(shY+11)+' '+(cx-13)+','+(shY+6)+' Z" fill="#57b7c9" stroke="'+IK2+'" stroke-width=".8"/><path d="M'+(cx-13)+','+(shY+2)+' Q'+(cx-6.5)+','+(shY+7)+' '+cx+','+(shY+2)+' Q'+(cx+6.5)+','+(shY+7)+' '+(cx+13)+','+(shY+2)+'" fill="none" stroke="#dff6fb" stroke-width="1.4"/></g>';
  case 'adv_maple': return '<g transform="translate('+(cx+11)+' '+(ey+27)+')"><path d="M0,-6 L5,-3.6 L5,1.6 Q5,5.4 0,7 Q-5,5.4 -5,1.6 L-5,-3.6 Z" fill="#e2572b" stroke="'+IK2+'" stroke-width=".8" stroke-linejoin="round"/><path d="M0,-3.6 L1, -1.4 L2.8,-1.8 L1.8,-.2 L2.6,1.4 L.8,1 L.4,3 L-.4,1.2 L-2.4,1.6 L-1.6,-.2 L-2.8,-1.6 L-.9,-1.2 Z" fill="#fff2d8"/></g>';
  case 'adv_z4a': return '<g transform="translate('+(cx-11)+' '+(ey+27)+')"><circle r="5.4" fill="#fdf6e0" stroke="#c98a2b" stroke-width="1.2"/><path d="M-3.4,.6 Q0,2.6 3.4,.6 L2.6,2.2 Q0,3.4 -2.6,2.2 Z" fill="#b06a28"/><path d="M-.6,.4 L-.6,-2.2 M-2,-1.4 L.8,-1.4" stroke="#b06a28" stroke-width=".8" fill="none"/></g>';
  case 'adv_z2b': return '<g transform="translate(87 '+(ey+16)+')"><path d="M0,-12 L0,-3" stroke="'+IK2+'" stroke-width=".8"/><path d="M-3.6,-3.4 Q0,-6.4 3.6,-3.4 L3,-.8 L-3,-.8 Z" fill="#a5672a" stroke="'+IK2+'" stroke-width=".7"/><ellipse cx="0" cy="3.4" rx="3.8" ry="4.6" fill="#ffca66" stroke="'+IK2+'" stroke-width=".8"/><ellipse cx="0" cy="3.4" rx="2" ry="2.8" fill="#ffe9a8"/></g>';
  case 'adv_z3b': return '<g transform="translate(86 '+(ey+30)+') rotate(16)"><path d="M0,6 L-8.6,-4.4 A10.4,10.4 0 0 1 8.6,-4.4 Z" fill="#f6c6d9" stroke="'+IK2+'" stroke-width=".8" stroke-linejoin="round"/><path d="M0,6 L-8.6,-4.4 M0,6 L-3,-6.8 M0,6 L3,-6.8 M0,6 L8.6,-4.4" stroke="#d98bb0" stroke-width=".7"/><circle cx="-2.6" cy="-1.6" r="1.2" fill="#e2557f"/><circle cx="2.4" cy="-2.6" r="1" fill="#e2557f"/><circle cx=".4" cy=".6" r=".9" fill="#e2557f"/></g>';
  case 'adv_z5b': return '<g transform="translate(13 '+(ey+16)+')"><path d="M0,-12 L0,-4" stroke="'+IK2+'" stroke-width=".8"/><circle r="6" fill="#ffe9a8" opacity=".55"/><path d="M2.6,-4.6 A5.4,5.4 0 1 0 2.6,4.6 A4.2,4.2 0 1 1 2.6,-4.6 Z" fill="#ffd93d" stroke="'+IK2+'" stroke-width=".7" stroke-linejoin="round"/></g>';
  case 'adv_aurora': return '<g opacity=".85"><path d="M6,10 Q28,2 50,8 Q72,14 94,5" fill="none" stroke="#59d98c" stroke-width="3.4"/><path d="M6,15 Q30,7 52,13 Q74,19 94,10" fill="none" stroke="#9b5de5" stroke-width="2.6" opacity=".75"/><path d="M18,4 l.9,1.9 2.1.3 -1.5,1.5 .4,2.1 -1.9,-1 -1.9,1 .4,-2.1 -1.5,-1.5 2.1,-.3 Z" fill="#fff3b0"/><path d="M80,14 l.8,1.7 1.9.3 -1.4,1.3 .3,1.9 -1.7,-.9 -1.7,.9 .3,-1.9 -1.4,-1.3 1.9,-.3 Z" fill="#fff3b0"/></g>';
 }
 return '';
}
return {AVA297:AVA297,AVABOY300:AVABOY300,AVCLIP297:AVCLIP297,avA297:avA297,avShowGlass297:avShowGlass297,avShowAcc297:avShowAcc297,avN297:avN297,avGlass297:avGlass297,avAcc297:avAcc297,avFrame297:avFrame297,avPet297:avPet297,avShowAdv297:avShowAdv297,avAdv297:avAdv297};
})();

/* v2.98：一次性星星說明（開戶轉換／收起造型退星）。金額只讀已落盤紀錄：
   initN298 係開戶嗰刻寫低，refund297 係 v2.97 退星金額；冇紀錄就唔估、唔提示。 */
window.AV298NOTE=function(d,B,cmn){
 'use strict';
 var lines=[],keys=[];
 var n=+d.initN298||0,r=+d.refund297||0;
 if(n>0&&!d.initNote298){ keys.push('initNote298');
  lines.push(B(cmn?('你之前學了 '+n+' 個字，變成 '+n+' 顆星星！'):('你之前學咗 '+n+' 隻字，變咗 '+n+' 顆星星！'),
   'You learned '+n+' characters before, so they became '+n+' stars!')); }
 if(r>0&&!d.refundNote298){ keys.push('refundNote298');
  lines.push(B(cmn?('收起來的造型，已經退回 '+r+' 顆星星給你。'):('收起咗嘅造型，已經退返 '+r+' 顆星星俾你。'),
   'The retired looks gave you back '+r+' stars.')); }
 if(!lines.length) return null;
 return {keys:keys,html:'<div class="avpcard"><div style="font-size:38px">⭐</div>'
  +'<h3 style="margin:6px 0">'+B(cmn?'你的星星':'你嘅星星','Your stars')+'</h3>'
  +lines.map(function(x){return '<p style="margin:8px 0">'+x+'</p>'}).join('')
  +'<div class="avpbtns"><button class="btn" onclick="AV259.noteOk298()">✨ '
  +B(cmn?'知道了':'知道喇','Got it')+'</button></div></div>'};
};

/* v2.99 全身寵物：地上右下、飛右上。
   v3.01 Wing 真機：肩上寵物浮喺面側（每套衫頭大細唔同，跟錨點加固定偏移
   企唔中肩）——唔逐張 68 組合對肩，貓頭鷹＋小鳥改天空飛（右上，避開頭同帽，
   農夫帽／廚師帽／太空盔／頭套都驗過），小雞唔識飛改坐地上（細隻啲）。
   蝴蝶順手推右，唔掂農夫帽邊。 */
window.AV299PET=function(id,a,u){
 var P={pet_cat:[81,83,32],pet_dog:[81,83,31],pet_bunny:[81,81,31],pet_panda:[81,83,32],pet_penguin:[81,88,22],pet_fox:[81,82,33],pet_chick:[81,85,26],pet_bird:[83,19,23],pet_owl:[83,19,24],pet_butterfly:[83,18,22],pet_bee:[84,18,21],pet_dino:[81,82,33],pet_cloud:[81,19,24],pet_unicorn:[81,82,33],pet_seahorse:[82,23,27],pet_firedragon:[80,81,35],pet_robot:[81,82,34]}[id]; /* v3.00 夢幻特別版；v3.02 動作圖：企鵝肚滑橫身改矮、兔仔跳起微離地 */
 if(!P||!u) return '';
 var x=P[0],y=P[1];
 return '<img class="avpet299" src="'+u+'" alt="" style="position:absolute;left:'+x+'%;top:'+y+'%;height:'+P[2]+'%;width:auto;transform:translate(-50%,-50%);pointer-events:none">';
};

/* ===== v3.00：男孩主角＋夢幻特別版寵物 =====
   Wing：「特別版都是跟特別衣服一樣限定，不能換」——6 隻夢幻寵物全部連續
   限定（price 9999 sentinel＋streak，購買路徑一律排除 streak），星星換唔到：
   4 週小恐龍＋雲朵精靈、8 週獨角獸BB＋小海馬、12 週小火龍＋小機械人。
   男孩圖獨立 avatar-boy.json 懶載入；未到／載入失敗就用女孩圖＋女孩錨點，
   唔會空白、唔會用錯錨點。性別存喺 profile 嘅 av259.gender（備份成個 av259
   保留，舊備份冇欄位＝女孩）。 */
window.AV300=(function(){
'use strict';
var BOY=null,LOAD=0,CB=null;
function cmn(){ try{ return typeof VM!=='undefined'&&VM==='cmn'; }catch(e){ return false; } }
function L(y,m){ return cmn()?m:y; }
try{ var st=document.createElement('style');
 st.textContent='.avlocked295 .avpet299{opacity:.55;filter:saturate(.75)}'
 +'.avgrow300{display:flex;gap:6px;align-items:center;justify-content:center;margin:6px 0 2px;font-weight:700}'
 +'.avgbtn300{border:2px solid #f0dfc2;background:#fff;border-radius:14px;padding:7px 16px;font:inherit;font-weight:700;font-size:15px;cursor:pointer}'
 +'.avgbtn300.on{background:#ff8a3d;color:#fff;border-color:#ff8a3d}'
 +'.avceltwo300{display:flex;gap:6px;justify-content:center}.avceltwo300>div{flex:1 1 0;min-width:0}'
 /* v3.09 Wing 真機：角落頭像（fixed 右上）擋主頁分頁掣同星星數。窄屏主頁頂部留 68px 右位
    （頭像 66+right8，內容右邊距 14，實際侵入 60）；分頁照左右碌、碌到尾加拿大掣完整喺頭像左邊。
    左右兩欄配對（圖字／社區）進行中收起頭像，唔擋第一行掣（同曲奇／賽跑做法）；
    只認未隱藏嘅畫面，離開即刻返嚟。舊 Chrome 唔識 :has 就照舊顯示，唔會壞。 */
 +'@media (max-width:700px){#home>div:nth-child(2){margin-right:68px!important}#home>p.sub{padding-right:68px}}'
 +'body:has(#gm:not(.hide) .gm) #avcorner,body:has(#nw:not(.hide) .gm) #avcorner{display:none!important}';
 document.head.appendChild(st); }catch(e){}
function items(AVI){
 [['pet_dino','小恐龍',null,'Baby Dino',4],['pet_cloud','雲朵精靈',null,'Cloud Sprite',4],
  ['pet_unicorn','獨角獸BB','小獨角獸','Baby Unicorn',8],['pet_seahorse','小海馬',null,'Seahorse',8],
  ['pet_firedragon','小火龍',null,'Baby Fire Dragon',12],['pet_robot','小機械人','小機器人','Robot',12]
 ].forEach(function(x){ AVI.push({id:x[0],cat:'pet',zh:x[1],zm:x[2],en:x[3],price:9999,streak:x[4]}); });
}
function name(it,g,B){
 if(it.id==='out_princess'&&g==='boy') return B('王子裝','Prince outfit');
 return B((cmn()&&it.zm)?it.zm:it.zh,it.en);
}
function row(g,B){
 function btn(v,em,y,m,en){ return '<button class="avgbtn300'+(g===v?' on':'')+'" onclick="AV259.gender300(\''+v+'\')">'+em+' '+B(L(y,m),en)+'</button>'; }
 return '<div class="avgrow300"><span>'+B('主角','Character')+'</span>'
  +btn('girl','👧','女仔','女孩','Girl')+btn('boy','👦','男仔','男孩','Boy')+'</div>';
}
function boyImg(id){
 var u=BOY&&BOY[id];
 return (typeof u==='string'&&/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(u))?u:null;
}
function loadBoy(cb){
 if(cb) CB=cb;
 if(LOAD) return;
 LOAD=1;
 try{
  fetch('avatar-boy.json').then(function(r){ if(!r.ok) throw new Error('http '+r.status); return r.json(); })
  .then(function(j){ LOAD=2; if(j&&typeof j==='object'&&!Array.isArray(j)){ BOY=j; if(CB) CB(); } })
  .catch(function(){ LOAD=2; BOY=null; });
 }catch(e){ LOAD=2; }
}
function eff(w,cb){
 if(!w||w.gender!=='boy') return w;
 loadBoy(cb);
 if(boyImg(w.outfit)) return w;
 var c={}; for(var k in w) c[k]=w[k]; c.gender='girl'; return c;
}
function boyHtml(id,alt,esc){
 var u=boyImg(id);
 return u?'<img class="avimg295" src="'+u+'" alt="'+esc(alt)+'" draggable="false">':'';
}
function note(w,a,t,clips){
 var n=[],boy=(w.gender==='boy');
 if(w.glass&&w.glass!=='glass_none'&&!a[6]) n.push(w.outfit==='out_hero'
  ?t(L('超級英雄已經有眼罩，唔使戴眼鏡啦。','超級英雄已經有眼罩，不用戴眼鏡了。'),'The superhero already has a mask, so no glasses here.')
  :t(L('老師本身已經戴咗眼鏡啦。','老師本來就戴著眼鏡了。'),'The teacher is already wearing glasses.'));
 if(w.acc&&w.acc!=='acc_none'&&!clips[w.acc]&&!a[5]){
  if(boy&&w.outfit==='out_princess') n.push(t(L('王子已經戴住皇冠，帽會留返俾其他衫戴；髮飾就照戴得。','王子已經戴著皇冠，帽子留給其他衣服戴；髮飾照樣可以戴。'),'The prince already has a crown. Your hat is saved for other outfits, and hair clips still work.'));
  else if(!boy&&['out_daily3','out_rain','out_musician','out_scientist','out_ski','out_wizard','out_lunar'].indexOf(w.outfit)>=0) n.push(t(L('呢套衫紮咗高馬尾，帽會留返俾其他衫戴；髮飾就照戴得。','這套衣服綁了高馬尾，帽子留給其他衣服戴；髮飾照樣可以戴。'),'This look has a high ponytail. Your hat is saved for other outfits, and hair clips still work.'));
  else n.push(t(L('呢套衫本身已經有帽，帽會留返俾其他衫戴；髮飾就照戴得。','這套衣服本來就有帽子，帽子留給其他衣服戴；髮飾照樣可以戴。'),'This outfit already has its own hat. Your hat is saved for other outfits, and hair clips still work.'));
 }
 return n.length?'<p class="avnote295">'+n.join('<br>')+'</p>':'';
}
function locked(d,w,itemFn,ownedFn){
 var r=[];
 ['glass','outfit','acc','frame','pet'].forEach(function(c){ var it=itemFn(w[c]); if(it&&it.streak&&!ownedFn(d,it.id)) r.push(it); });
 return r;
}
function lockHtml(locks,cur,nameFn,t){
 return locks.map(function(it){
  return '<p style="margin:4px 0">🏆 '+nameFn(it)+'：'
   +t(L('連續獎勵——要連續 '+it.streak+' 星期、每星期玩 5 日先解鎖，星星換唔到（而家連續 '+cur+' 週）',
        '連續獎勵——要連續 '+it.streak+' 星期、每星期玩 5 天才會解鎖，星星換不到（現在連續 '+cur+' 週）'),
      'Streak reward — play 5 days a week for '+it.streak+' weeks in a row to unlock; stars cannot buy it (you are at '+cur+')')+'</p>';
 }).join('');
}
function cele(it,pets,m,stage,worn,nameFn,t,B){
 var figs;
 if(pets.length>1){
  figs='<div class="avceltwo300">'+pets.map(function(p){
   var w={}; for(var k in worn) w[k]=worn[k]; w.pet=p.id;
   return '<div>'+stage(w)+'</div>'; }).join('')+'</div>';
 } else {
  var w1={}; for(var k2 in worn) w1[k2]=worn[k2]; if(pets[0]) w1.pet=pets[0].id;
  figs='<div class="avcelfig">'+stage(w1)+'</div>';
 }
 return '<div class="avcelcard"><div style="font-size:34px">🎉🏆🎉</div>'
  +'<h3 style="margin:6px 0 2px">'+B(L('解鎖特別版！','解鎖特別版！'),'Special edition unlocked!')+'</h3>'
  +figs
  +'<p style="margin:6px 0"><b>'+[it].concat(pets).map(function(x){ return nameFn(x); }).join('、')+'</b><br>'
  +t(L('你連續 '+m+' 星期、每星期玩足 5 日，好叻！呢啲特別版淨係堅持先有，星星換唔到。',
       '你連續 '+m+' 星期、每星期玩滿 5 天，真棒！這些特別版只有堅持才有，星星換不到。'),
     'You played 5 days a week for '+m+' weeks in a row — these special editions are only for those who keep going!')+'</p>'
  +'<div class="avcelbtns"><button class="btn" onclick="AV259.celGo()">🎨 '+B(L('去著佢','去穿上'),'Wear it')+'</button>'
  +'<button class="btn l" onclick="AV259.celLater()">'+B(L('之後先啦','之後再說'),'Later')+'</button></div></div>';
}
return {items:items,name:name,row:row,boyImg:boyImg,loadBoy:loadBoy,eff:eff,boyHtml:boyHtml,
 note:note,locked:locked,lockHtml:lockHtml,cele:cele,
 _state:function(){ return {load:LOAD,boy:BOY?Object.keys(BOY).length:0}; }};
})();

/* ===== 由 index 搬過嚟嘅長註解（v3.00，index 貼 413 上限） ===== */
/* ===== v2.95：SVG 頭像全面升級（C 混合・靚圖同畫風簡化版） =====
   直接替換 v2.59 script 入面 avArms/avLegs/avTorso/avOutfit/avHair/avGlass/
   avAcc/avAccBack/avFace/avSVG 一段（由 function avArms 到 avSVG 結尾）。
   前置依賴（原檔保留、唔使改）：SK、AVBL、IK、AVCOLM、AVSKINM。
   新增：AVHAIRHL 髮色高光 map＋%%HL%% 佔位符（跟 %%HC%%/%%HD%% 一齊換）、
   幾個小 helper、服裝多一層 B.over（髮帶／皇冠仔／太空盔環／道具，畫喺頭髮
   之上，唔再俾頭髮遮住）。avOutfit 多個可選第二參數 hairId（俾兜帽／帽底
   嘅瀏海知光頭／平頭唔好亂生頭髮），舊叫法 avOutfit(id) 仍然行到。
   冇用 gradient／clipPath／id：漸變感用分層半透明高光做，同一頁幾多個
   SVG 都唔會 id 撞。SVG 入面冇 emoji、冇文字。
   v2.93 對位保留：孖辮紅蝴蝶結綁辮尾 y=160、公主裙手喺裙前、冰球棍經
   右手 (151,198) 而且手畫喺棍面、畫家調色盤右手托住、背包面板喺後、
   背帶喺前。雙眼中心 (78,84)/(122,84)，眼鏡全部對正呢兩個中心。
   誠實邊界：SVG 係向量簡化版，冇 AI 靚圖嘅水彩質感。 */
/* v2.94 一次性救援：真機出現 daily 日期係今日但 qz 係尋日滿星（舊 todayKey 證實係本地日，成因未能由 code 重現）。每個 profile 升級第一次只清答題星額 qz，sec/got 唔郁所以 +5 唔會重派，總星/造型/連續唔郁；旗標落盤，重開唔會再刷。取捨：升級當日真係已賺星嘅人亦會攞返今日 30 額度一次（封測人少，救人優先） */
/* v2.95：服裝靚圖（avatar-img.json，id→完整 data URI）懶載入。
   入造型頁／有解鎖慶祝待播先 fetch，成個 session 最多一次（跟 jobs/idioms bundle 同一模式）。
   未載入、載入失敗、離線、JSON 壞：一律 fallback 現有 SVG，唔出錯、唔爛頁、唔彈提示。
   v2.97 起靚圖就係主角本身，眼鏡帽飾疊喺上面。 */
/* ===== v2.97：可愛圖做唯一主角＋眼鏡帽飾＋相框＋小寵物 =====
   Wing 個女問點解主角唔係可愛圖，Wing 拍板「做可愛主角加眼鏡帽飾」同
   「做多些可以換的選擇」。造型頁／角落／慶祝／揀小朋友卡全部係靚圖；
   SVG 公仔只係圖載唔到嘅後備。髮型／髮色／膚色收起（已買退星，見 avData），
   補更多眼鏡、帽／髮飾、相框、小寵物。錨點同疊加圖喺 avatar297.js
   （index 貼近推送上限）：22 套逐套量 [面x,眼y,眼半距,帽邊y,帽半闊,可戴帽,
   可戴眼鏡,髮飾x,髮飾y]；本身有帽／頭盔／兜帽唔疊帽（髮飾照戴），英雄眼罩
   同老師眼鏡唔疊眼鏡，頁面會講明。寵物係圓形貼紙，唔使透明底。 */
/* v2.95 防重複設計：每條題目「嗰一次出現」有自己嘅 token，唔係用題目內容／字／時間去估。
   token 通常係嗰題新畫出嚟嘅答題掣／訊息格 DOM 元素，或者嗰局新建嘅題目物件：
   同一題連撳、wrapper 重入、掣未鎖之前重複呼叫 -> 同一個 token，第二次直接拒絕；
   下一題、重玩一局、唔同活動連續答啱、甚至同一隻字再出現 -> DOM／物件都係新嘅，唔會誤殺。
   唔用時間窗（小朋友連續答啱兩題可以好快），唔用「字+活動」做 key（會誤殺合法重溫）。
   字串 token 只俾本身有持久旗標嘅事件用。token 喺第一次提交就消耗（包括撞封頂嗰次：
   嗰題已經答完，唔應該等到午夜後靠舊畫面補入；曲奇嘅每日旗標只喺真入賬先落盤，聽日重玩係新 token）。 */
