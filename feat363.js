/* 《字字有故事》feat363「加拿大冒險地圖」— 外部模組（內容全部原創）
   主線包裝，唔係新課程：小朋友自己頭像＋寵物企喺地圖上面，6 站
   （屋企／學校／圖書館／唐人街／楓葉公園／雪山）隨時入得，自由練習
   永遠唔鎖；每站接返現有今日課堂／到期複習／故事／遊戲／主題真函數。
   進度只係「去過／做過」貼紙式記錄（本地 profile p.feat363），唔倒數、
   唔懲罰、唔派星（星星照舊由活動本身經中央入賬，封頂規則不變）。
   圖：feat363-img.json（1 大地圖＋6 站場景，base64 webp）；bundle 失敗／
   斷網照有文字掣，唔白頁。語言 EB 0/1/2＋國語書面語（逐句驗過 c2m 唔變）。
   index 已近大小上限，呢個檔由 print308.js 尾動態載入，唔郁 index。 */
(function(){
'use strict';
function el(id){return document.getElementById(id)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function zh(a){return cmn()?a[1]:a[0]}          /* a=[粵,國,EN] */
function T(a){var e=eb();if(e===2)return esc(a[2]);
 if(e===1)return esc(zh(a))+' <span style="font-size:12px;font-weight:400;color:var(--acc2)">· '+esc(a[2])+'</span>';
 return esc(zh(a))}
function prof(){try{var P0=V2.getProfiles();if(!P0||!P0.profiles||!P0.profiles.length)return null;
 for(var i=0;i<P0.profiles.length;i++)if(P0.profiles[i].id===P0.current)return P0.profiles[i];
 return P0.profiles[0]}catch(e){return null}}
function save(){try{V2.saveProfiles()}catch(e){}}
function store(p){
 if(!p.feat363||typeof p.feat363!=='object'||Array.isArray(p.feat363))p.feat363={};
 var s=p.feat363;
 if(!s.vis||typeof s.vis!=='object'||Array.isArray(s.vis))s.vis={};
 if(!s.did||typeof s.did!=='object'||Array.isArray(s.did))s.did={};
 if(typeof s.cur!=='string')s.cur='home';
 return s;
}
var UI={
 title:['加拿大冒險地圖','加拿大冒險地圖','Canada Adventure Map'],
 sub:['帶住你嘅小寵物，去邊度玩都得！','帶著你的小寵物，去哪裡玩都可以！','Take your pet anywhere you like!'],
 go:['出發！','出發！','Let’s go!'],
 back:['返回地圖','返回地圖','Back to the map'],
 home:['返主頁','回主頁','Back home'],
 pick:['揀一樣嚟玩啦：','選一樣來玩吧：','Pick something to do:'],
 visited:['去過','去過','Visited'],
 sticker:['貼紙','貼紙','Sticker'],
 listen:['聽下呢度係邊','聽聽這裡是哪裡','Hear about this place'],
 here:['你喺呢度','你在這裡','You are here']
};
/* 活動：[id, 文案]；真正入口喺 ACT 度，全部係現有函數，撳唔到有 fallback */
var ST=[
 {id:'home',x:15,y:74,n:['屋企','家裡','Home'],
  d:['暖笠笠嘅屋企，有嫲嫲煮嘅湯同餃子。喺屋企上今日課堂，最舒服！','溫暖的家裡，有奶奶煮的湯和餃子。在家裡上今天的課，最舒服！','A warm home with Grandma’s soup and dumplings. The cosiest place for today’s lesson!'],
  a:[['lesson',['今日課堂','今天的課','Today’s lesson']],
     ['family',['我嘅家人','我的家人','My family']],
     ['cookies',['貓貓賣曲奇','貓貓賣餅乾','Cat’s cookie shop']],
     ['match',['圖字配對','圖字配對','Picture match']]]},
 {id:'school',x:14,y:43,n:['學校','學校','School'],
  d:['黃色校巴到喇！同朋友一齊返學，學新字、玩遊戲。','黃色校車到了！和朋友一起去學校，學新字、玩遊戲。','The yellow school bus is here! Learn new characters and play with friends.'],
  a:[['detective',['形近字偵探','形近字偵探','Character Detective']],
     ['schoolgo',['返學啦','上學了','Going to school']],
     ['quiz',['聽音揀字','聽音選字','Listen and choose']],
     ['balloon',['氣球捉字','氣球捉字','Balloon characters']],
     ['blocks',['字積木','字積木','Character blocks']]]},
 {id:'library',x:28,y:17,n:['圖書館','圖書館','Library'],
  d:['圖書館有好多好多書。揀個故事慢慢睇，仲可以溫習學過嘅字。','圖書館有好多好多書。選個故事慢慢看，還可以複習學過的字。','So many books! Read a story, and review the characters you know.'],
  a:[['storybook',['我嘅故事書','我的故事書','My Storybook']],
     ['stories',['分級小故事','分級小故事','Stories']],
     ['review',['今日複習','今天的複習','Review today']],
     ['idioms',['成語圖書館','成語圖書館','Idiom library']],
     ['read',['閱讀練習','閱讀練習','Reading']]]},
 {id:'chinatown',x:57,y:40,n:['唐人街','唐人街','Chinatown'],
  d:['紅燈籠高高掛！同爺爺嫲嫲買餸、食點心，周圍都係中文字。','紅燈籠高高掛！和爺爺奶奶買菜、吃點心，到處都是中文字。','Red lanterns everywhere! Shop and eat dim sum with Grandpa and Grandma — Chinese characters all around.'],
  a:[['missions',['唐人街生活任務','唐人街生活任務','Chinatown Missions']],
     ['food',['食物','食物','Food']],
     ['community',['社區嘅人','社區的人','People in our community']],
     ['match',['圖字配對','圖字配對','Picture match']],
     ['quiz',['聽音揀字','聽音選字','Listen and choose']]]},
 {id:'park',x:82,y:62,n:['楓葉公園','楓葉公園','Maple Park'],
  d:['楓葉紅晒喇！松鼠同野雁都喺公園入面，我哋遠遠睇，睇下四季有咩唔同。','楓葉都紅了！松鼠和野雁也在公園裏，我們遠遠看，看看四季有什麼不同。','The maples are red! Squirrels and Canada geese are in the park too. We watch from far away and see how the seasons change.'],
  a:[['season',['四季','四季','The seasons']],
     ['wild',['動物安全','動物安全','Animal safety']],
     ['plant',['植物','植物','Plants']],
     ['balloon',['氣球捉字','氣球捉字','Balloon characters']]]},
 {id:'snow',x:79,y:18,n:['雪山','雪山','Snowy Mountains'],
  d:['白雪雪嘅大山！著夠暖衫，堆個雪人，睇下冬天嘅天氣。','白雪雪的大山！穿夠暖衣服，堆個雪人，看看冬天的天氣。','Big snowy mountains! Dress warmly, build a snowman, and check the winter weather.'],
  a:[['weather',['天氣','天氣','Weather']],
     ['dress',['穿冬衣','穿冬衣','Winter clothes']],
     ['animal',['加拿大動物','加拿大動物','Canadian animals']],
     ['race',['動物賽跑','動物賽跑','Animal race']]]}
];
function byId(id){for(var i=0;i<ST.length;i++)if(ST[i].id===id)return ST[i];return ST[0]}
/* 現有入口（真函數）；回傳 false＝而家開唔到，呼叫者做 fallback */
var ACT={
 lesson:function(){if(!window.V267)return false;V267.start();return true},
 review:function(){
   if(window.V266&&V266.reviewList&&V266.reviewList().length){V266.startReview();return true}
   if(window.V210&&V210.renderReview){V210.renderReview();return true} /* 冇到期字都有錯字頁，唔白頁 */
   return false},
 stories:function(){if(!window.V220)return false;V220.storyList();return true},
 idioms:function(){if(!window.CY)return false;CY.open();return true},
 read:function(){if(!window.V26)return false;V26.open('read');return true},
 family:function(){if(!window.V221)return false;V221.topicGo('family');return true},
 community:function(){if(!window.V221)return false;V221.topicGo('community');return true},
 schoolgo:function(){if(!window.V212)return false;V212.schoolGo();return true},
 wild:function(){if(!window.V220||!V220.wildlifeGo)return false;V220.wildlifeGo();return true},
 cookies:function(){if(!window.CK285_open)return false;CK285_open();return true},
 race:function(){if(!window.RACE290_open)return false;RACE290_open();return true},
 quiz:function(){if(typeof startQuiz!=='function')return false;startQuiz();return true},
 match:function(){if(typeof gMatch!=='function')return false;gMatch();return true},
 balloon:function(){if(typeof gBalloon!=='function')return false;gBalloon();return true},
 blocks:function(){if(typeof gBlocks!=='function')return false;gBlocks();return true},
 missions:function(){loadImgB(function(){missionsPage()});if(IMGBLOAD!==2)missionsPage();return true},
 storybook:function(){shelfPage();loadStory366();return true},
 detective:function(){loadImgD(function(){detectivePage()});if(IMGDLOAD!==2)detectivePage();return true},
 food:function(){return nw('food')},season:function(){return nw('season')},
 plant:function(){return nw('plant')},weather:function(){return nw('weather')},
 dress:function(){return nw('dress')},animal:function(){return nw('animal')}
};
function nw(k){if(!window.NW||!NW.go)return false;NW.go(k);return true}
/* ---- 圖 bundle（懶載入；失敗照用文字掣） ---- */
/* feat367 載入修復（Wing 真機：feat366 成個 bundle 冇圖，4 新主角同其他新圖全空白）：
   遠端檔／路徑／JSON／SW KEEP 全部核實冇事，SW 亦只快取 200（504／404 唔會入快取）；
   個鑊係舊 loader 一失敗（新版啱啱推、Pages 未傳播齊回 404，或者手機網絡一下斷
   經 SW 回 504）就 LOAD=2 成個 session 永久鎖死，唔重試、唔刷新，要重開 App 先有。
   而家失敗自動重試 3 次（1.2／3.5／8 秒，pending 回調保留），重試晒都唔得就
   LOAD 歸 0，下次入頁再試，永遠唔鎖死；圖到咗自動重畫仲睇緊嗰頁（見 storyRefresh367）。 */
var bundleTry367={};
function fetchBundle367(key,url,ok,fail){
 fetch(url).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
 .then(function(j){
  if(!j||typeof j!=='object'||Array.isArray(j))throw new Error('bad bundle');
  bundleTry367[key]=0;ok(j)})
 .catch(function(){
  var n=bundleTry367[key]||0;bundleTry367[key]=n+1;
  if(n<3)setTimeout(function(){fetchBundle367(key,url,ok,fail)},[1200,3500,8000][n]);
  else{bundleTry367[key]=0;fail()} /* 文字卡照用；LOAD 歸 0，下次入頁再試 */});
}
var IMG=null,IMGLOAD=0,pending=[];
function loadImg(cb){
 if(cb)pending.push(cb);
 if(IMGLOAD===2){flush();return}
 if(IMGLOAD===1)return;
 IMGLOAD=1;
 try{fetchBundle367('map','feat363-img.json',function(j){IMGLOAD=2;IMG=j;flush()},
  function(){IMGLOAD=0;flush()})}catch(e){IMGLOAD=0;flush()}
}
function flush(){var p=pending;pending=[];p.forEach(function(f){try{f()}catch(e){}})}
function img(id){return (IMG&&typeof IMG[id]==='string')?IMG[id]:''}
/* ---- 頭像＋寵物（現有系統；攞唔到就用屋企場景縮圖，唔用 emoji） ---- */
function avatarInner(){
 try{
  var A=window.AV259&&AV259._297;
  if(A&&A.data&&A.worn&&A.stage){
   var d=A.data();
   if(d)return A.stage(A.worn(d),{});
  }
 }catch(e){}
 var u=img('home');
 return u?'<img src="'+u+'" alt="">':'';
}
var _avInner365=null;
function avatarHTML(px){
 var h=avatarInner();_avInner365=h;
 return h?'<div class="f363-av" data-f363av="1" style="width:'+px+'px">'+h+'</div>':'';
}
/* v3.65 Wing 真機：角落頭像青衫孖辮、地圖上面黃衫高馬尾，造型唔同步。
   根因唔係用錯 profile／預設——地圖同角落都係 AV259._297.stage(worn(data()))，
   新開頁一定啱；但造型頁係疊喺現有頁上面嘅 overlay，換衫／買嘢／轉男仔女仔
   只會 avCornerUpd() 更新角落，底下已經畫好嘅地圖／站頁／故事書頭像係靜態
   HTML，冇人叫佢重畫（男孩圖／頭像圖懶載入完都一樣，只換角落同造型頁）。
   修法：睇住 #avcorner——造型系統每一次更新（換衫、買、性別、圖到、閂頁）
   都會重寫角落，嗰陣將頁面所有 [data-f363av] 就地換做現時造型；內內容冇變
   （例：淨係星星數變）就唔郁，唔閃。閂造型頁再同步多一次做保險。 */
function refreshAvatars365(){
 try{
  var list=document.querySelectorAll('[data-f363av]');
  if(!list.length)return;
  var h=avatarInner();
  if(!h||h===_avInner365)return;
  _avInner365=h;
  list.forEach(function(e){e.innerHTML=h});
 }catch(e){}
}
try{
 var _corner365=el('avcorner');
 if(_corner365&&window.MutationObserver)
  new MutationObserver(refreshAvatars365).observe(_corner365,{childList:true,subtree:true});
 if(window.AV259&&typeof AV259.close==='function'&&!AV259.close._f365){
  var _avClose365=AV259.close;
  var _wClose365=function(){var r=_avClose365.apply(this,arguments);refreshAvatars365();return r};
  _wClose365._f365=true;AV259.close=_wClose365;
 }
}catch(e){}
function chosen(){
 var c=null;try{c=sessionStorage.getItem('v2chosen')}catch(e){}
 if(!c){try{c=localStorage.getItem('v2chosen')}catch(e){}}
 return !!c;
}
function showPage(html){
 var z=el('v2zone');
 if(!z){z=document.createElement('div');z.id='v2zone';document.body.appendChild(z)}
 /* 讀曬成本進行中而今次重畫唔係朗讀鏈自己翻頁 → 即停鏈（離頁／轉頁／開其他頁都唔准殘留聲音） */
 try{if(typeof BK!=='undefined'&&BK&&BK.active&&!BK.nav)bkStop(true)}catch(e){}
 z.innerHTML=html;
 try{show('v2zone')}catch(e){z.classList.remove('hide')}
 try{window.scrollTo(0,0)}catch(e){}
}
function stickers(s,st){
 var h='';
 if(s.vis[st.id])h+='<span class="f363-tag">✓ '+T(UI.visited)+'</span>';
 if(s.did[st.id])h+='<span class="f363-tag f363-tag2">★ '+T(UI.sticker)+'</span>';
 return h;
}
function mapPage(){
 var p=prof();if(!p)return;
 var s=store(p),cur=byId(s.cur),u=img('map');
 var nodes=ST.map(function(st){
  var t=img(st.id);
  return '<button class="f363-node'+(st.id===cur.id?' f363-cur':'')+'" style="left:'+st.x+'%;top:'+st.y+'%" '
   +'onclick="FEAT363.station(\''+st.id+'\')" aria-label="'+esc(eb()===2?st.n[2]:zh(st.n))+'">'
   +(t?'<img src="'+t+'" alt="">':'')
   +'<span class="f363-nname">'+T(st.n)+'</span>'
   +(s.did[st.id]?'<span class="f363-star">★</span>':(s.vis[st.id]?'<span class="f363-star f363-star2">✓</span>':''))
   +'</button>';
 }).join('');
 var h='<div class="bar"><button class="btn l" onclick="show(\'home\')">← '+T(UI.home)+'</button></div>'
  +'<h2 class="f363-h">'+T(UI.title)+'</h2><p class="sub">'+T(UI.sub)+'</p>';
 if(u){
  h+='<div class="f363-map" id="f363map"><img class="f363-mapimg" src="'+u+'" alt="'+esc(eb()===2?UI.title[2]:zh(UI.title))+'">'
   +nodes
   +'<div class="f363-me'+(cur.y<35?' f363-mebelow':'')+'" style="left:'+cur.x+'%;top:'+cur.y+'%" title="'+esc(eb()===2?UI.here[2]:zh(UI.here))+'">'+avatarHTML(74)+'</div>'
   +'</div>';
 }else{
  /* 斷網／bundle 失敗：文字站掣照用 */
  h+='<div class="f363-list">'+ST.map(function(st){
    return '<button class="btn f363-big" onclick="FEAT363.station(\''+st.id+'\')">'+T(st.n)+' '+stickers(s,st)+'</button>';
   }).join('')+'</div>';
 }
 h+='<div class="f363-list">'+ST.map(function(st){
   return '<button class="btn" onclick="FEAT363.station(\''+st.id+'\')">'+T(st.n)+(s.did[st.id]?' ★':(s.vis[st.id]?' ✓':''))+'</button>';
  }).join('')+'</div>';
 showPage(h);
}
function stationPage(id){
 var p=prof();if(!p)return;
 var s=store(p),st=byId(id);
 s.cur=st.id;s.vis[st.id]=1;save();
 var u=img(st.id);
 var h='<div class="bar"><button class="btn l" onclick="FEAT363.map()">← '+T(UI.back)+'</button></div>'
  +'<h2 class="f363-h">'+T(st.n)+' '+stickers(s,st)+'</h2>'
  +(u?'<div class="f363-scene"><img src="'+u+'" alt="'+esc(eb()===2?st.n[2]:zh(st.n))+'">'
      +'<div class="f363-me2">'+avatarHTML(92)+'</div></div>':'')
  +'<p class="f363-desc">'+T(st.d)+'</p>'
  +'<p><button class="btn l" onclick="FEAT363.say(\''+st.id+'\')">🔊 '+T(UI.listen)+'</button></p>'
  +'<p class="sub">'+T(UI.pick)+'</p>'
  +'<div class="f363-acts">'+st.a.map(function(a){
     return '<button class="btn g f363-act" data-f363="'+st.id+':'+a[0]+'" onclick="FEAT363.act(\''+st.id+'\',\''+a[0]+'\')">'+T(a[1])+'</button>';
    }).join('')+'</div>';
 showPage(h);
}
function snapshot(){
 var ids=['home','detail','quiz','write','parent','stk','gm','zf','sj','hy','fm','nw','v2zone'],o='';
 ids.forEach(function(i){var e=el(i);o+=i+':'+(e&&!e.classList.contains('hide')?'1':'0')+':'+(e?e.innerHTML.length:0)+'|'});
 return o;
}
/* ================= 第2步：唐人街生活任務（feat363b） =================
   三關多回合隨機：餐牌點餸／超市清單／圖書館搵書。字喺真實排版入面搵
   （HTML 餐牌／貨架標籤／書脊，AI 圖零文字）；圖＋字或挑戰純字任揀。
   錯咗俾提示唔扣分；答啱經中央 AV259Earn 入星（每題最多 1 粒、token
   去重），每日封頂 30 滿星照玩——唔呼叫入賬、唔派假星、唔落完成旗標。
   圖：feat363b-img.json（3 場景＋10 食物＋10 貨品＋8 書封），入關先懶載入；
   斷網／bundle 失敗自動變純字版照玩，唔白頁。詞語：多數用字喺 D 字庫，
   蝦餃／小籠包／腸粉／滷肉飯／珍珠奶茶係餐牌真詞（實測只有蝦腸滷珍珠 5 字未入字庫）。 */
var IMGB=null,IMGBLOAD=0,pendingB=[];
function loadImgB(cb){
 if(cb)pendingB.push(cb);
 if(IMGBLOAD===2){flushB();return}
 if(IMGBLOAD===1)return;
 IMGBLOAD=1;
 try{
  fetch('feat363b-img.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){IMGBLOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))IMGB=j;flushB()})
  .catch(function(){IMGBLOAD=2;flushB()});
 }catch(e){IMGBLOAD=2;flushB()}
}
function flushB(){var p=pendingB;pendingB=[];p.forEach(function(f){try{f()}catch(e){}})}
function imgB(id){return (IMGB&&typeof IMGB[id]==='string')?IMGB[id]:''}
var U2={
 title:['唐人街生活任務','唐人街生活任務','Chinatown Missions'],
 sub:['幫爺爺嫲嫲睇餐牌、買餸、搵書，全部都係中文字！','幫爺爺奶奶看菜單、買菜、找書，全部都是中文字！','Read menus, shop and find books — Chinese characters everywhere!'],
 back:['返唐人街任務','回唐人街任務','Back to missions'],
 pic:['圖＋字','圖＋字','Pictures + words'],
 txt:['挑戰純字','挑戰純字','Words only'],
 listen:['聽下任務','聽聽任務','Hear the mission'],
 next:['下一樣','下一樣','Next'],
 done:['完成喇！你好叻！','完成了！你好棒！','All done! Great job!'],
 again:['再玩一次','再玩一次','Play again'],
 right:['答啱喇！','答對了！','That’s right!'],
 star:['粒星星','顆星星','stars'],
 got:['今次搵到：','這次找到：','You found:'],
 try:['唔緊要，慢慢睇清楚再試吓。','沒關係，慢慢看清楚再試試。','No worries — look carefully and try again.'],
 first:['小提示：第一個字係「','小提示：第一個字是「','Hint: the first character is “'],
 listhint:['小提示：睇下清單上面仲有邊樣未搵到。','小提示：看看清單上還有哪一樣沒找到。','Hint: check what is still on the list.'],
 list:['購物清單','購物清單','Shopping list'],
 menuhead:['茶樓餐牌','茶樓菜單','Tea House Menu'],
 shelfhead:['超市貨架','超市貨架','Supermarket shelves'],
 bookhead:['圖書館書架','圖書館書架','Library shelves']
};
/* 項目 [圖id, 中文詞, English]；英文寫成可以接 the 嘅名詞短語 */
var MISSIONS={
 menu:{scene:'teahouse',n:5,
  name:['餐牌點餸','菜單點菜','Order from the Menu'],
  d:['同嫲嫲飲茶！喺餐牌搵出嫲嫲想要嘅點心。','和奶奶喝茶！在菜單上找出奶奶想吃的東西。','Dim sum with Grandma! Find what she would like on the menu.'],
  items:[['f_hargow','蝦餃','shrimp dumplings'],['f_siumai','燒賣','siu mai'],
   ['f_tea','熱茶','hot tea'],['f_bao','小籠包','soup dumplings'],
   ['f_cheungfun','腸粉','rice noodle rolls'],['f_beefnoodle','牛肉麵','beef noodle soup'],
   ['f_porkrice','滷肉飯','braised pork rice'],['f_bubbletea','珍珠奶茶','bubble milk tea'],
   ['f_panfried','煎餃','pan-fried dumplings'],['f_tofusoup','豆腐湯','tofu soup']]},
 market:{scene:'market',n:4,any:1,
  name:['超市清單','超市清單','Supermarket List'],
  d:['跟爺爺去超市，照住清單搵齊要買嘅嘢。','跟爺爺去超市，照著清單找齊要買的東西。','Shop with Grandpa and find everything on the list.'],
  items:[['g_milk','牛奶','milk'],['g_eggs','雞蛋','eggs'],['g_apple','蘋果','apples'],
   ['g_banana','香蕉','bananas'],['g_bokchoy','小白菜','bok choy'],['g_tofu','豆腐','tofu'],
   ['g_rice','白米','rice'],['g_bread','麵包','bread'],['g_fish','鮮魚','fresh fish'],
   ['g_orange','橙','oranges']]},
 books:{scene:'libscene',n:5,
  name:['圖書館搵書','圖書館找書','Find the Book'],
  d:['圖書館書架上面有好多書，幫手搵出嗰一本啦！','圖書館書架上有好多書，幫忙找出那一本吧！','So many books on the shelves — find the right one!'],
  items:[['b_tortoise','龜兔賽跑','The Tortoise and the Rabbit'],
   ['b_buffalo','對牛彈琴','Music for an Ox'],
   ['b_stump','守株待兔','Waiting by the Stump'],
   ['b_snake','畫蛇添足','The Snake with Feet'],
   ['b_cat','小貓去學校','Kitten Goes to School'],
   ['b_snowman','雪人的帽子','The Snowman’s Hat'],
   ['b_moon','星星和月亮','Stars and the Moon'],
   ['b_squirrel','松鼠找松果','Squirrel and the Pinecones']]}
};
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function todayStr(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
var G=null; /* 而家玩緊嗰局 */
function taskText(){ /* [顯示HTML, TTS文字, TTS語言]；口語句避開「數」字 */
 var m=G.m;
 if(m==='market'){
  var left=G.targets.filter(function(t){return !G.found[t[0]]});
  if(!left.length)return U2.done;
  var words=left.map(function(t){return t[1]}).join('、');
  var a=['照住清單，喺貨架搵齊：'+words,'照著清單，在貨架上找齊：'+words,
         'Find everything on the list: '+left.map(function(t){return t[1]+' ('+t[2]+')'}).join(', ')];
  return a;
 }
 var t=G.targets[G.i];
 if(m==='menu')return ['嫲嫲想要「'+t[1]+'」，喺餐牌搵出嚟啦！',
  '奶奶想要「'+t[1]+'」，在菜單上找出來吧！',
  'Find '+t[1]+' — the '+t[2]+' — on the menu for Grandma!'];
 return ['幫手搵《'+t[1]+'》呢本書啦！','請找《'+t[1]+'》這本書！',
  'Find the book '+t[1]+' — “'+t[2]+'”!'];
}
function sayTask(){
 if(!G)return;var a=taskText();
 try{
  if(eb()===2){if(typeof spk==='function')spk(a[2].replace(/[一-鿿]+/g,'').replace(/\s+/g,' '),'en')}
  else if(typeof say==='function')say(zh(a));
 }catch(e){}
}
function missionsPage(){
 var p=prof();if(!p)return;
 var s=store(p);if(!s.missions||typeof s.missions!=='object')s.missions={};
 var h='<div class="bar"><button class="btn l" onclick="show(\'home\')">← '+T(UI.home)+'</button>'
  +'<button class="btn l" onclick="FEAT363.station(\'chinatown\')">'+T(byId('chinatown').n)+'</button></div>'
  +'<h2 class="f363-h">'+T(U2.title)+'</h2><p class="sub">'+T(U2.sub)+'</p><div class="f363b-cards">';
 Object.keys(MISSIONS).forEach(function(k){
  var m=MISSIONS[k],u=imgB(m.scene);
  h+='<div class="f363b-card">'+(u?'<button type="button" class="f363-imgbtn" data-f363imgact="mission:'+k+':pic" onclick="FEAT363.mission(\''+k+'\',\'pic\')" aria-label="'+esc((eb()===2?m.name[2]:zh(m.name))+' · '+(eb()===2?U2.pic[2]:zh(U2.pic)))+'"><img src="'+u+'" alt="'+esc(eb()===2?m.name[2]:zh(m.name))+'"></button>':'')
   +'<b>'+T(m.name)+(s.missions[k]?' <span class="f363-tag f363-tag2">★</span>':'')+'</b>'
   +'<small>'+T(m.d)+'</small><span class="f363b-modes">'
   +'<button class="btn g" onclick="FEAT363.mission(\''+k+'\',\'pic\')">'+T(U2.pic)+'</button>'
   +'<button class="btn" onclick="FEAT363.mission(\''+k+'\',\'txt\')">'+T(U2.txt)+'</button>'
   +'</span></div>';
 });
 showPage(h+'</div>');
}
function startMission(k,mode){
 var m=MISSIONS[k];if(!m||!prof())return;
 var board=shuffle(m.items);
 G={m:k,mode:(mode==='txt'||!IMGB)?'txt':'pic',board:board,
    targets:shuffle(m.items).slice(0,m.n),i:0,found:{},wrong:0,lock:0,earned:0,fullHit:0};
 renderGame('');
}
var SPINE=['#c0392b','#2471a3','#1e8449','#b7950b','#7d3c98','#ca6f1e','#117a65','#a9325a'];
function renderGame(feedback){
 var m=MISSIONS[G.m],u=imgB(m.scene);
 var doneN=Object.keys(G.found).length;
 var dots=G.targets.map(function(t,i){
  var on=G.m==='market'?!!G.found[t[0]]:i<G.i||(i===G.i&&!!G.found[t[0]]);
  return '<span class="f363b-dot'+(on?' f363b-doton':'')+'"></span>'}).join('');
 var h='<div class="bar"><button class="btn l" onclick="FEAT363.missions()">← '+T(U2.back)+'</button></div>'
  +'<h2 class="f363-h">'+T(m.name)+' <span class="f363b-dots">'+dots+'</span></h2>'
  +(u?'<div class="f363b-banner"><img src="'+u+'" alt=""></div>':'');
 if(G.m==='market'){
  h+='<div class="f363b-list"><b>'+T(U2.list)+'</b>'+G.targets.map(function(t){
   return '<span class="f363b-chip'+(G.found[t[0]]?' f363b-chipdone':'')+'">'+(G.found[t[0]]?'✓ ':'')+esc(t[1])+'</span>';
  }).join('')+'</div>';
 }
 h+='<p class="f363b-task" id="f363btask">'+T(taskText())
  +' <button class="btn l f363b-say" onclick="FEAT363.sayTask()">🔊 '+T(U2.listen)+'</button></p>'
  +'<div class="f363b-msg" id="f363bmsg">'+(feedback||'')+'</div>';
 var head=G.m==='menu'?U2.menuhead:(G.m==='market'?U2.shelfhead:U2.bookhead);
 h+='<div class="f363b-board f363b-'+G.m+'"><div class="f363b-head">'+T(head)+'</div><div class="f363b-grid">';
 G.board.forEach(function(t,idx){
  var found=!!G.found[t[0]],pic=G.mode==='pic'?imgB(t[0]):'';
  var spine=(G.m==='books'&&!pic);
  h+='<button class="f363b-item'+(found?' f363b-found':'')+(spine?' f363b-spine':'')+'" data-f363b="'+t[0]+'"'
   +(spine?' style="background:'+SPINE[idx%SPINE.length]+'"':'')
   +(found?' disabled':'')+' onclick="FEAT363.pick(\''+t[0]+'\',this)">'
   +(pic?'<img src="'+pic+'" alt="">':'')
   +'<span class="f363b-word">'+esc(t[1])+'</span>'
   +(found?'<span class="f363b-tick">✓</span>':'')+'</button>';
 });
 showPage(h+'</div></div>');
}
function earnStar(itemId){ /* 中央入賬；滿星唔呼叫（唔燒 token）、唔派假星 */
 try{
  if(window.AV259Full&&window.AV259Full()){
   G.fullHit=1;
   if(window.AV259CapNotice)window.AV259CapNotice(false);
   return false;
  }
  var p=prof();
  var token='f363b:'+(p?p.id:'p')+':'+todayStr()+':'+G.m+':'+itemId;
  return !!(window.AV259Earn&&window.AV259Earn(token));
 }catch(e){return false}
}
function pickItem(id,btn){
 if(!G||G.lock||G.found[id])return;
 var target=null;
 if(G.m==='market'){
  G.targets.forEach(function(t){if(t[0]===id&&!G.found[id])target=t});
 }else if(G.targets[G.i]&&G.targets[G.i][0]===id)target=G.targets[G.i];
 var msg=el('f363bmsg');
 if(!target){ /* 錯：提示、唔扣分；錯兩次正確嗰格輕輕發光 */
  G.wrong++;
  try{if(typeof sfx==='function')sfx('no')}catch(e){}
  if(btn){btn.classList.add('f363b-no');setTimeout(function(){try{btn.classList.remove('f363b-no')}catch(e){}},600)}
  var hint;
  if(G.m==='market')hint=T(U2.listhint);
  else hint=esc((eb()===2?U2.first[2]:zh(U2.first))+G.targets[G.i][1].charAt(0)+(eb()===2?'”.':'」。'));
  if(msg)msg.innerHTML='<span class="f363b-hint">'+T(U2.try)+' '+hint+'</span>';
  if(G.wrong>=2&&G.m!=='market'){
   var c=document.querySelector('[data-f363b="'+G.targets[G.i][0]+'"]');
   if(c)c.classList.add('f363b-glow');
  }
  return;
 }
 G.lock=1;G.found[id]=1;G.wrong=0;
 var got=earnStar(id);if(got)G.earned++;
 try{if(typeof sfx==='function')sfx('ok')}catch(e){}
 try{if(btn&&typeof burst==='function')burst(btn,8)}catch(e){}
 try{if(eb()!==2&&typeof say==='function')say(target[1])}catch(e){}
 var all=Object.keys(G.found).length>=G.targets.length;
 renderGame('<span class="f363b-ok">✓ '+T(U2.right)+' <b>'+esc(target[1])+'</b>'
  +(got?' <span class="f363b-star">+1 ★</span>':'')+'</span> '
  +'<button class="btn g" id="f363bnext" onclick="FEAT363.next()">'+(all?T(U2.done):T(U2.next))+' →</button>');
 G.lock=1; /* renderGame 後保持鎖住，撳下一樣先解，防連撳 */
}
function nextStep(){
 if(!G)return;
 if(Object.keys(G.found).length>=G.targets.length){finishMission();return}
 if(G.m!=='market')G.i++;
 G.lock=0;G.wrong=0;
 renderGame('');
}
function finishMission(){
 var m=MISSIONS[G.m],p=prof();
 if(p&&!G.fullHit){ /* 滿星嗰局唔落完成旗標，唔燒一次性完成 */
  var s=store(p);if(!s.missions||typeof s.missions!=='object')s.missions={};
  s.missions[G.m]=todayStr();s.did.chinatown=1;s.vis.chinatown=1;save();
 }
 try{if(typeof sfx==='function')sfx('win')}catch(e){}
 var h='<div class="bar"><button class="btn l" onclick="FEAT363.missions()">← '+T(U2.back)+'</button></div>'
  +'<div class="f363b-fin">'+avatarHTML(120)
  +'<h2 class="f363-h">'+T(U2.done)+'</h2>'
  +'<p class="f363-desc">'+T(m.name)
  +(G.earned?' · <span class="f363b-star">+'+G.earned+' ★</span> '+T(U2.star):'')+'</p>'
  +'<p class="sub">'+T(U2.got)+'</p><div class="f363b-got">'
  +G.targets.map(function(t){var u=imgB(t[0]);
     return '<span class="f363b-gotitem">'+(u?'<img src="'+u+'" alt="">':'')+'<b>'+esc(t[1])+'</b></span>'}).join('')
  +'</div><div class="f363-acts" style="justify-content:center">'
  +'<button class="btn g f363-act" onclick="FEAT363.mission(\''+G.m+'\',\''+G.mode+'\')">'+T(U2.again)+'</button>'
  +'<button class="btn f363-act" onclick="FEAT363.missions()">'+T(U2.back)+'</button>'
  +'<button class="btn l f363-act" onclick="show(\'home\')">'+T(UI.home)+'</button>'
  +'</div></div>';
 G=null;
 showPage(h);
}

/* ================= 第3步：我嘅故事書（feat363c） =================
   砌故事，唔係 AI 生成文字：全部預寫句式。12 個模板（4 開頭＋4 事件
   專屬兩頁＋4 結局）＋地方專屬景物句＋朋友專屬出場句；事件／結局逐個
   寫死自己嘅句子，唔係亂咁拼名詞，所以任何組合都通順（驗證逐類抽查
   全部組合：4 主角×6 地方×4 朋友×4 事件×4 結局）。主角「我」用現有
   頭像＋寵物系統，集體代名詞跟主角變（我哋／佢哋，英文過去式避開
   I goes 問題）。5 頁故事＋封面；今日到期字（V272.todayList）有嘅話
   加一頁「作者嘅話」自然帶出嗰隻字，冇就唔加，唔為做而怪句。
   創作唔派星（唔係答題，派星只會變刷星；星星照舊由學習活動中央入賬）。
   書存本地 profile p.feat363.books（最多 12 本，入備份，零雲端零上傳）。
   圖：feat363c-img.json（3 主角＋4 朋友＋4 事件＋4 結局＋湖邊＋故事書），
   地方另外 5 個重用已審計嘅地圖站圖；斷網／bundle 失敗文字卡照砌照讀。
   feat366 擴充：主角 8／地方 13（加屋企重用地圖站圖）／朋友 8／事件 8／
   結局 8／開頭 8（舊開頭 0-3 原封不動）；新圖 feat366-img.json 入故事書
   先按需載入（同 C 並行，主頁唔載）；每本書可自訂書名（b.title，入
   profile 備份）；書架上限 12→30（書只存 id 唔存圖，實測見 verify366）。
   新事件／結局唔提天氣同室內外，任何組合都通順。 */
var IMGC=null,IMGCLOAD=0,pendingC=[];
function loadImgC(cb){
 if(cb)pendingC.push(cb);
 if(IMGCLOAD===2){flushC();return}
 if(IMGCLOAD===1)return;
 IMGCLOAD=1;
 try{fetchBundle367('c','feat363c-img.json',function(j){IMGCLOAD=2;IMGC=j;flushC()},
  function(){IMGCLOAD=0;flushC()})}catch(e){IMGCLOAD=0;flushC()}
}
function flushC(){var p=pendingC;pendingC=[];p.forEach(function(f){try{f()}catch(e){}})}
function imgC(id){return (IMGC&&typeof IMGC[id]==='string')?IMGC[id]:''}
/* feat366 新圖 bundle：入故事書先載，同 C 並行；主頁縮圖唔觸發佢 */
var IMGC2=null,IMGC2LOAD=0,pendingC2=[];
function loadImgC2(cb){
 if(cb)pendingC2.push(cb);
 if(IMGC2LOAD===2){flushC2();return}
 if(IMGC2LOAD===1)return;
 IMGC2LOAD=1;
 try{fetchBundle367('c2','feat366-img.json',function(j){IMGC2LOAD=2;IMGC2=j;flushC2()},
  function(){IMGC2LOAD=0;flushC2()})}catch(e){IMGC2LOAD=0;flushC2()}
}
function flushC2(){var p=pendingC2;pendingC2=[];p.forEach(function(f){try{f()}catch(e){}})}
function imgC2(id){return (IMGC2&&typeof IMGC2[id]==='string')?IMGC2[id]:''}
/* feat367 圖層修復：8 事件＋8 結局舊圖自帶場景／季節／室內背景，疊場景會衝突
   （Wing 真機：雪山＋秋天圍巾圖）。feat367-img.json 16 張同名中性奶油底貼紙
   優先級最高覆蓋舊圖；入故事書先按需載，載唔到就 fallback 舊圖，唔白頁。
   書只存 id，所以舊書自動出新圖。 */
var IMG367=null,IMG367LOAD=0,pending367=[];
function loadImg367(cb){
 if(cb)pending367.push(cb);
 if(IMG367LOAD===2){flush367();return}
 if(IMG367LOAD===1)return;
 IMG367LOAD=1;
 try{fetchBundle367('f367','feat367-img.json',function(j){IMG367LOAD=2;IMG367=j;flush367()},
  function(){IMG367LOAD=0;flush367()})}catch(e){IMG367LOAD=0;flush367()}
}
function flush367(){var p=pending367;pending367=[];p.forEach(function(f){try{f()}catch(e){}})}
function img367(id){return (IMG367&&typeof IMG367[id]==='string')?IMG367[id]:''}
function imgS(id){return img367(id)||imgC2(id)||imgC(id)} /* 故事書圖：367 貼紙優先，其餘新舊 key 唔撞 */
var storyView366='',storyMsg367=''; /* bundle 遲到只重畫仲睇緊嗰頁，唔好搶走小朋友已經去咗嘅頁 */
/* 圖遲到／重試成功：自動補返仲睇緊嗰頁（書架／選擇卡／閱讀頁都得，舊版閱讀頁
   根本冇回調、快手揀完入咗閱讀頁就永遠唔補），唔使重開；改名／刪書確認唔重畫，
   免食咗小朋友打緊嘅字；保留捲動位置，唔跳返頂。 */
function storyRefresh367(){
 var y=0;try{y=window.scrollY||0}catch(e){}
 if(storyView366==='shelf')shelfPage(storyMsg367);
 else if(storyView366==='step'&&SB&&SB.step!=null)stepPage();
 else if(storyView366==='reader'&&SB&&SB.b){
  /* 讀曬成本進行中：圖遲到補畫只准換圖，唔准停朗讀鏈（經 BK.nav 放行 showPage 守衛） */
  if(typeof BK!=='undefined'&&BK&&BK.active){BK.nav=true;try{readerPage()}finally{BK.nav=false}}
  else readerPage();
 }
 else return;
 try{if(y)window.scrollTo(0,y)}catch(e){}
}
function loadStory366(cb){var f=cb||storyRefresh367;loadImg(f);loadImgC(f);loadImgC2(f);loadImg367(f)} /* 地圖站圖＋C＋366＋367 並行，邊個到先補邊個 */
var U3={
 title:['我嘅故事書','我的故事書','My Storybook'],
 sub:['揀主角、地方同朋友，砌一本屬於你嘅故事書！','選主角、地方和朋友，做出一本屬於你的故事書！','Pick a hero, a place and a friend — make a storybook that is all yours!'],
 make:['砌一本新書','做一本新書','Make a new book'],
 shelf:['我嘅書架','我的書架','My bookshelf'],
 empty:['書架仲係空嘅，砌第一本書啦！','書架還是空的，做第一本書吧！','Your shelf is empty — make your first book!'],
 back:['返故事書','回故事書','Back to storybooks'],
 prev:['上一頁','上一頁','Back'],
 nextp:['下一頁','下一頁','Next'],
 readpage:['讀呢一頁','讀這一頁','Read this page'],
 readall:['讀晒成本','讀完整本','Read the whole book'],
 save:['存入書架','存入書架','Save to my shelf'],
 saved:['已經存入書架喇！','已經存入書架了！','Saved to your shelf!'],
 full:['書架滿喇（30 本）。刪走一本舊書，先可以存新書。','書架滿了（30 本）。刪掉一本舊書，才可以存新書。','Your shelf is full (30 books). Delete an old book to save a new one.'],
 again:['再砌一本','再做一本','Make another'],
 print:['列印呢本書','列印這本書','Print this book'],
 del:['刪書','刪書','Delete'],
 delq:['真係要刪走呢本書？刪咗就冇喇。','真的要刪掉這本書？刪了就沒有了。','Really delete this book? It will be gone.'],
 yes:['係，刪走佢','是，刪掉它','Yes, delete it'],
 no:['唔刪','不刪','Keep it'],
 open:['打開嚟睇','打開來看','Open'],
 cover:['封面','封面','Cover'],
 author:['作者嘅話','作者的話','From the author'],
 nostar:['砌書係創作，唔派星星；星星留返俾學習活動。','做書是創作，不派星星；星星留給學習活動。','Making books is for fun — stars come from learning activities.'],
 rename:['改書名','改書名','Rename'],
 renameq:['俾呢本書一個新名啦！','給這本書一個新名字吧！','Give this book a new name!'],
 renamehint:['最多 20 個字，唔可以係空嘅。','最多 20 個字，不可以是空的。','Up to 20 characters, and it cannot be empty.'],
 confirm:['確定','確定','Done'],
 cancel:['取消','取消','Cancel'],
 defname:['回復預設名','恢復預設名字','Use the default name'],
 emptyname:['書名唔可以係空嘅，寫個名啦！','書名不可以是空的，寫個名字吧！','The name cannot be empty — please write a name!'],
 toolong:['書名最多 20 個字，寫短少少啦！','書名最多 20 個字，寫短一點吧！','Names can be up to 20 characters — please make it a little shorter!'],
 renamed:['書名改好喇！','書名改好了！','Name saved!'],
 step:['第','第','Step '],
 q_hero:['邊個做主角？','誰做主角？','Who is the hero?'],
 q_place:['故事喺邊度發生？','故事在哪裡發生？','Where does the story happen?'],
 q_friend:['遇見邊個朋友？','遇見哪個朋友？','Which friend appears?'],
 q_act:['之後發生咩事？','後來發生什麼事？','What happens next?'],
 q_end:['故事點樣完？','故事怎樣結束？','How does it end?']
};
/* 主角：name 入句用；w=句首集體代名詞，u=受詞（我→我哋；其他→佢哋） */
var HEROES=[
 {id:'me',img:'',label:['我自己','我自己','Me!'],name:['我','我','I'],
  w:['我哋','我們','We'],u:['我哋','我們','us']},
 {id:'cat',img:'h_cat',label:['小貓咪咪','小貓咪咪','Mimi the kitten'],name:['咪咪','咪咪','Mimi'],
  w:['佢哋','他們','They'],u:['佢哋','他們','them']},
 {id:'beaver',img:'h_beaver',label:['海狸木木','海狸木木','Mumu the beaver'],name:['木木','木木','Mumu'],
  w:['佢哋','他們','They'],u:['佢哋','他們','them']},
 {id:'squirrel',img:'h_squirrel',label:['松鼠跳跳','松鼠跳跳','Tiu Tiu the squirrel'],name:['跳跳','跳跳','Tiu Tiu'],
  w:['佢哋','他們','They'],u:['佢哋','他們','them']},
 {id:'rabbit',img:'h_rabbit',label:['小兔蹦蹦','小兔蹦蹦','Bengbeng the bunny'],name:['蹦蹦','蹦蹦','Bengbeng'],
  w:['佢哋','他們','They'],u:['佢哋','他們','them']},
 {id:'penguin',img:'h_penguin',label:['小企鵝冰冰','小企鵝冰冰','Bingbing the penguin'],name:['冰冰','冰冰','Bingbing'],
  w:['佢哋','他們','They'],u:['佢哋','他們','them']},
 {id:'fox',img:'h_fox',label:['小狐狸橙橙','小狐狸橙橙','Chengcheng the fox'],name:['橙橙','橙橙','Chengcheng'],
  w:['佢哋','他們','They'],u:['佢哋','他們','them']},
 {id:'turtle',img:'h_turtle',label:['小烏龜慢慢','小烏龜慢慢','Manman the turtle'],name:['慢慢','慢慢','Manman'],
  w:['佢哋','他們','They'],u:['佢哋','他們','them']}
];
/* 地方：lake 喺 C bundle，其餘重用地圖站圖；loc 入句，det 地方專屬景物句 */
var PLACES=[
 {id:'snow',src:'map',label:['雪山','雪山','Snowy Mountains'],loc:['白雪雪嘅雪山','雪白的雪山','the snowy mountains'],
  det:['雪花輕輕咁飄落嚟，木屋嘅煙囪冒住白煙。','雪花輕輕地飄下來，木屋的煙囪冒著白煙。','Snowflakes drifted down softly, and white smoke curled from the cabin chimney.']},
 {id:'chinatown',src:'map',label:['唐人街','唐人街','Chinatown'],loc:['熱鬧嘅唐人街','熱鬧的唐人街','busy Chinatown'],
  det:['紅燈籠高高掛，空氣入面有熱茶同點心嘅香味。','紅燈籠高高掛，空氣裡有熱茶和點心的香味。','Red lanterns hung high above, and the air smelled of hot tea and dim sum.']},
 {id:'library',src:'map',label:['圖書館','圖書館','Library'],loc:['安靜嘅圖書館','安靜的圖書館','the quiet library'],
  det:['一排排書架企得整整齊齊，周圍靜靜地，好舒服。','一排排書架站得整整齊齊，四周安安靜靜，很舒服。','Row after row of bookshelves stood neat and tall, and everything was calm and cosy.']},
 {id:'park',src:'map',label:['楓葉公園','楓葉公園','Maple Park'],loc:['紅葉滿地嘅楓葉公園','紅葉滿地的楓葉公園','Maple Park with its red leaves'],
  det:['楓葉紅晒，風一吹，好似落緊一場紅色嘅雨。','楓葉都紅了，風一吹，好像下著一場紅色的雨。','The maples were all red, and when the wind blew it was like red rain falling.']},
 {id:'lake',src:'c',label:['湖邊','湖邊','The Lake'],loc:['閃閃發光嘅湖邊','閃閃發光的湖邊','the sparkling lake'],
  det:['湖水閃閃發光，紅色小船喺碼頭旁邊輕輕搖。','湖水閃閃發光，紅色小船在碼頭旁邊輕輕搖。','The water sparkled, and a little red canoe rocked gently by the dock.']},
 {id:'school',src:'map',label:['學校','學校','School'],loc:['充滿笑聲嘅學校','充滿笑聲的學校','the happy school'],
  det:['黃色校巴停喺門口，遊樂場傳嚟小朋友嘅笑聲。','黃色校車停在門口，遊樂場傳來小朋友的笑聲。','The yellow school bus waited at the door, and laughter floated over from the playground.']},
 {id:'home',src:'map',label:['屋企','家裡','Home'],loc:['暖笠笠嘅屋企','溫暖的家','the warm home'],
  det:['廚房暖笠笠，枱上面有一碟熱辣辣嘅餃子，香噴噴。','廚房暖暖的，桌子上有一盤熱呼呼的餃子，香噴噴的。','The kitchen was warm, and a plate of hot dumplings on the table smelled wonderful.']},
 {id:'farm',src:'c2',img:'p_farm',label:['農場','農場','The Farm'],loc:['青青草地旁邊嘅農場','青青草地旁邊的農場','the farm by the green fields'],
  det:['草地青青，柵欄一排排，遠處傳嚟小動物嘅叫聲。','草地青青，柵欄一排排，遠處傳來小動物的叫聲。','The fields were green, the fences stood in rows, and little animal sounds drifted over from far away.']},
 {id:'festival',src:'c2',img:'p_festival',label:['節日市集','節日市集','Festival Market'],loc:['熱鬧又多彩嘅節日市集','熱鬧又多彩的節日市集','the bright and busy festival market'],
  det:['小攤檔一檔接一檔，周圍有笑聲，空氣入面有小食嘅香味。','小攤位一個接一個，四周有笑聲，空氣裡有小吃的香味。','Little stalls stood side by side, laughter was all around, and the air smelled of tasty snacks.']},
 {id:'forest',src:'c2',img:'p_forest',label:['森林小路','森林小路','Forest Path'],loc:['高高大樹之間嘅森林小路','高高大樹之間的森林小路','the forest path among the tall trees'],
  det:['大樹高高，葉仔沙沙響，小路慢慢伸向前。','大樹高高，葉子沙沙響，小路慢慢伸向前。','The trees stood tall, the leaves rustled softly, and the little path stretched on ahead.']},
 {id:'train',src:'c2',img:'p_train',label:['火車站','火車站','Train Station'],loc:['有長長路軌嘅火車站','有長長鐵軌的火車站','the train station with the long tracks'],
  det:['路軌伸到好遠，火車靜靜咁等緊，車站入面有輕輕嘅人聲。','鐵軌伸到好遠，火車靜靜地等著，車站裡有輕輕的人聲。','The tracks stretched far away, a train waited quietly, and soft voices filled the station.']},
 {id:'rink',src:'c2',img:'p_rink',label:['溜冰場','溜冰場','Skating Rink'],loc:['平平滑滑嘅溜冰場','平平滑滑的溜冰場','the smooth skating rink'],
  det:['冰面平平滑滑，閃住輕輕嘅光，溜冰鞋劃出一條條彎彎嘅線。','冰面平平滑滑，閃著輕輕的光，溜冰鞋劃出一條條彎彎的線。','The ice was smooth and shining softly, and skates had drawn curving lines all over it.']},
 {id:'bakery',src:'c2',img:'p_bakery',label:['麵包店','麵包店','The Bakery'],loc:['香噴噴嘅麵包店','香噴噴的麵包店','the sweet-smelling bakery'],
  det:['架上面排滿麵包同小蛋糕，成間店都係暖暖嘅香味。','架子上排滿麵包和小蛋糕，整間店都是暖暖的香味。','Bread and little cakes filled the shelves, and the whole shop smelled warm and sweet.']}
];
var FRIENDS=[
 {id:'grandma',img:'f_grandma',label:['嫲嫲','奶奶','Grandma'],name:['嫲嫲','奶奶','Grandma'],
  intro:['嫲嫲笑住揮手：「嚟得啱啱好！」','奶奶笑著揮手：「來得正好！」','Grandma waved and smiled. “Just in time!”']},
 {id:'puppy',img:'f_puppy',label:['小狗豆豆','小狗豆豆','Doudou the puppy'],name:['豆豆','豆豆','Doudou'],
  intro:['豆豆搖住尾巴跑過嚟，開心到跳起。','豆豆搖著尾巴跑過來，開心得跳起來。','Doudou came running with a wagging tail, jumping for joy.']},
 {id:'goose',img:'f_goose',label:['野雁飛飛','野雁飛飛','Feifei the goose'],name:['飛飛','飛飛','Feifei'],
  intro:['飛飛拍住翼，輕輕咁降落喺旁邊。','飛飛拍著翅膀，輕輕地降落在旁邊。','Feifei flapped down and landed softly nearby.']},
 {id:'owl',img:'f_owl',label:['貓頭鷹老師','貓頭鷹老師','Teacher Owl'],name:['貓頭鷹老師','貓頭鷹老師','Teacher Owl'],
  intro:['貓頭鷹老師推一推眼鏡，笑住點頭。','貓頭鷹老師推一推眼鏡，笑著點頭。','Teacher Owl pushed up those round glasses and nodded with a smile.']},
 {id:'grandpa',img:'f_grandpa',label:['爺爺','爺爺','Grandpa'],name:['爺爺','爺爺','Grandpa'],
  intro:['爺爺笑住揮手，眼睛彎彎：「見到你真開心！」','爺爺笑著揮手，眼睛彎彎：「見到你真開心！」','Grandpa waved with a smile. “I am so happy to see you!”']},
 {id:'deer',img:'f_deer',label:['小鹿花花','小鹿花花','Huahua the little deer'],name:['花花','花花','Huahua'],
  intro:['花花輕輕行近，耳朵郁一郁，好奇咁眨眨眼。','花花輕輕走近，耳朵動一動，好奇地眨眨眼。','Huahua stepped closer, ears twitching, and blinked with curiosity.']},
 {id:'panda',img:'f_panda',label:['熊貓團團','熊貓團團','Tuantuan the panda'],name:['團團','團團','Tuantuan'],
  intro:['團團抱住圓圓嘅肚，笑到眼睛彎彎。','團團抱著圓圓的肚子，笑得眼睛彎彎。','Tuantuan hugged that round tummy and smiled with happy eyes.']},
 {id:'robot',img:'f_robot',label:['小機械人叮叮','小機器人叮叮','Dingding the little robot'],name:['叮叮','叮叮','Dingding'],
  intro:['叮叮眨下閃閃嘅眼睛，開心咁講：「叮！一齊玩啦！」','叮叮眨眨閃閃的眼睛，開心地說：「叮！一起玩吧！」','Dingding blinked bright eyes. “Ding! Let us play together!”']}
];
/* 8 個開頭模板（0-3 係舊嘅，原封不動，舊書唔變）{H}主角 {L}地方；之後接地方景物句 */
var OPENINGS=[
 ['有一日，{H}去到{L}。','有一天，{H}來到{L}。','One day, {H} went to {L}.'],
 ['太陽啱啱升起，{H}已經嚟到{L}喇。','太陽剛剛升起，{H}已經來到{L}了。','The sun had just come up, and {H} was already at {L}.'],
 ['{H}最鍾意去{L}，今日又嚟玩喇。','{H}最喜歡去{L}，今天又來玩了。','{H} loved {L} best of all, and today was a perfect day to visit.'],
 ['今日天氣好好，{H}決定去{L}探險。','今天天氣很好，{H}決定去{L}探險。','The weather was lovely, so {H} decided to explore {L}.'],
 ['{H}帶住大大嘅微笑，嚟到{L}。','{H}帶著大大的微笑，來到{L}。','{H} arrived at {L} with a great big smile.'],
 ['今日係特別嘅一日，{H}去{L}玩。','今天是特別的一天，{H}去{L}玩。','Today was a special day, and {H} went to {L}.'],
 ['{H}行呀行，終於嚟到{L}喇。','{H}走呀走，終於來到{L}了。','{H} walked and walked, and at last reached {L}.'],
 ['故事開始喇！{H}喺{L}周圍望，準備迎接新奇事。','故事開始了！{H}在{L}四周看，準備迎接新奇的事。','The story had begun! {H} looked around {L}, ready for something new.']
];
/* 4 個事件：逐個專屬兩頁，邊個主角／朋友／地方都成立（唔提天氣、室內外） */
var EVENTS=[
 {id:'scarf',img:'a_scarf',label:['唔見咗紅圍巾','紅圍巾不見了','The lost red scarf'],pages:[
  ['{F}細細聲講：「我條紅色圍巾唔見咗！」{H}即刻話：「唔使驚，我哋一齊搵！」',
   '{F}小聲說：「我的紅色圍巾不見了！」{H}馬上說：「別怕，我們一起找！」',
   '{F} whispered, “My red scarf is lost!” {H} said at once, “Do not worry. We will find it together!”'],
  ['{W}左睇右睇，終於喺一個角落搵到紅色圍巾喇！{F}開心到笑唔停。',
   '{W}左看右看，終於在一個角落找到紅色圍巾了！{F}開心得笑個不停。',
   '{W} looked here and there, and at last found the red scarf in a corner! {F} could not stop smiling.']]},
 {id:'paint',img:'a_paint',label:['畫一幅大畫','畫一幅大畫','A great big painting'],pages:[
  ['{H}攞出水彩同畫紙，話：「我哋畫一幅大畫啦！」{F}即刻點頭。',
   '{H}拿出水彩和畫紙，說：「我們畫一幅大畫吧！」{F}馬上點頭。',
   '{H} took out paints and paper. “Let us paint a big picture!” {F} nodded right away.'],
  ['{W}畫咗大山、紅楓葉，仲畫咗一個大大嘅太陽。幅畫靚到好似真嘅一樣！',
   '{W}畫了大山、紅楓葉，還畫了一個大大的太陽。這幅畫美得好像真的一樣！',
   '{W} painted mountains, red maple leaves and a great big sun. The picture looked almost real!']]},
 {id:'book',img:'a_book',label:['神奇嘅書','神奇的書','The magical book'],pages:[
  ['{F}打開一本神奇嘅書，書入面飛出好多金色星星！{H}睇到眼都唔眨。',
   '{F}打開一本神奇的書，書裡飛出好多金色星星！{H}看得眼睛都不眨。',
   '{F} opened a magical book, and golden stars flew out of the pages! {H} watched without blinking.'],
  ['星星圍住{u}跳舞，仲帶{u}睇咗好多好遠好遠嘅地方。',
   '星星圍著{u}跳舞，還帶{u}看了好多好遠好遠的地方。',
   'The stars danced around {u} and showed {u} places far, far away.']]},
 {id:'music',img:'a_music',label:['美妙嘅音樂','美妙的音樂','Lovely music'],pages:[
  ['突然，遠處傳嚟美妙嘅音樂。{F}跟住音樂輕輕咁搖，{H}都忍唔住跳起舞嚟。',
   '突然，遠處傳來美妙的音樂。{F}跟著音樂輕輕地搖，{H}也忍不住跳起舞來。',
   'Suddenly, lovely music drifted over from far away. {F} swayed gently, and {H} just had to dance.'],
  ['{W}跳呀跳，笑呀笑，連風都好似跟住一齊唱歌。',
   '{W}跳呀跳，笑呀笑，連風都好像跟著一起唱歌。',
   '{W} danced and laughed, and even the wind seemed to sing along.']]},
 {id:'key',img:'a_key',label:['彩色鑰匙','彩色鑰匙','The colourful key'],pages:[
  ['{H}發現一個小盒，旁邊有一條彩色鑰匙，閃住紅、黃、藍嘅光。{F}細細聲講：「呢條鑰匙會開咩呢？」',
   '{H}發現一個小盒子，旁邊有一把彩色鑰匙，閃著紅、黃、藍的光。{F}小聲說：「這把鑰匙會打開什麼？」',
   '{H} found a little box with a colourful key beside it, shining red, yellow and blue. {F} whispered, “What will this key open?”'],
  ['{W}用鑰匙輕輕一扭，小盒打開喇，入面有好多閃閃嘅貼紙！',
   '{W}用鑰匙輕輕一轉，小盒子打開了，裡面有好多閃閃的貼紙！',
   '{W} turned the key gently, and the little box opened — inside were lots of sparkly stickers!']]},
 {id:'plane',img:'a_plane',label:['紙飛機','紙飛機','The paper plane'],pages:[
  ['{F}摺咗一隻紙飛機。{H}輕輕拎住，笑住講：「準備好喇！」',
   '{F}摺了一架紙飛機。{H}輕輕拿著，笑著說：「準備好了！」',
   '{F} folded a paper plane. {H} held it gently and smiled. “Ready!”'],
  ['紙飛機輕輕飛起，轉咗一個大圈，又慢慢落返嚟。{W}拍手笑起嚟。',
   '紙飛機輕輕飛起來，轉了一個大圈，又慢慢落下來。{W}拍手笑起來。',
   'The paper plane flew up gently, made a big circle, and floated slowly down. {W} clapped and laughed.']]},
 {id:'lantern',img:'a_lantern',label:['小燈籠','小燈籠','The little lantern'],pages:[
  ['{F}拎出一盞小燈籠，燈籠上面畫住小花。{H}好奇咁望住。',
   '{F}拿出一盞小燈籠，燈籠上面畫著小花。{H}好奇地看著。',
   '{F} brought out a little lantern painted with small flowers. {H} looked on with curiosity.'],
  ['燈籠亮起暖暖嘅光，照住{u}嘅笑臉。{W}覺得心入面都暖笠笠。',
   '燈籠亮起暖暖的光，照著{u}的笑臉。{W}覺得心裡也暖暖的。',
   'The lantern shone warm light around {u}. {W} felt warm and happy inside.']]},
 {id:'bubbles',img:'a_bubbles',label:['彩虹泡泡','彩虹泡泡','Rainbow bubbles'],pages:[
  ['{H}輕輕一吹，好多彩虹泡泡飛起嚟，每個都閃住唔同嘅顏色。',
   '{H}輕輕一吹，好多彩虹泡泡飛起來，每一個都閃著不同的顏色。',
   '{H} blew gently, and lots of rainbow bubbles rose up, each shining with different colours.'],
  ['{F}輕輕掂一掂一個泡泡，「卜」一聲，泡泡變成閃閃嘅小光點。{W}笑到停唔到。',
   '{F}輕輕碰一碰一個泡泡，「卜」一聲，泡泡變成閃閃的小光點。{W}笑個不停。',
   '{F} touched one bubble ever so gently. Pop! It turned into tiny sparkles. {W} could not stop laughing.']]}
];
var ENDINGS=[
 {id:'picnic',img:'e_picnic',label:['分享小食','分享小吃','Share a snack'],
  t:['玩到攰喇，{W}坐低分享小食：熱辣辣嘅包、蘋果同曲奇。分享嘅食物特別好味！',
     '玩累了，{W}坐下分享小吃：熱呼呼的包子、蘋果和餅乾。分享的食物特別好吃！',
     '{W} sat down to share a snack: warm buns, apples and cookies. Shared food tastes best of all!']},
 {id:'photo',img:'e_photo',label:['影大合照','拍大合照','A big photo'],
  t:['{W}影咗一張大大嘅合照，大家都笑得好開心。呢一日，{H}永遠都記得。',
     '{W}拍了一張大大的合照，大家都笑得很開心。這一天，{H}永遠都記得。',
     '{W} took a big photo together, and everyone was smiling. {H} would remember this day forever.']},
 {id:'promise',img:'e_promise',label:['約定聽日再玩','約定明天再玩','Tomorrow again'],
  t:['{F}話：「聽日我哋再一齊玩啦！」{H}用力點頭，心入面暖笠笠。',
     '{F}說：「明天我們再一起玩吧！」{H}用力點頭，心裡暖暖的。',
     '{F} said, “Let us play together again tomorrow!” {H} nodded hard, with a warm, happy heart.']},
 {id:'gohome',img:'e_home',label:['笑住返屋企','笑著回家','Home with a smile'],
  t:['天色慢慢暗落嚟，{H}帶住大大嘅微笑返屋企。今日真係開心嘅一日！',
     '天色慢慢暗下來，{H}帶著大大的微笑回家。今天真是開心的一天！',
     'Slowly the sky grew dark, and {H} went home with a great big smile. What a happy day!']},
 {id:'dance',img:'e_dance',label:['一齊跳舞','一起跳舞','Dance together'],
  t:['最後，{W}跟住輕輕嘅拍子一齊跳舞，轉呀轉，笑呀笑。呢個係最開心嘅結尾！',
     '最後，{W}跟著輕輕的拍子一起跳舞，轉呀轉，笑呀笑。這是最開心的結尾！',
     '{W} danced together to a gentle beat, turning and laughing. It was the happiest ending!']},
 {id:'gift',img:'e_gift',label:['小禮物','小禮物','A little gift'],
  t:['{F}攞出一份小禮物，{H}輕輕打開，入面有一張畫住心心嘅小卡。{H}笑住講：「多謝你！」',
     '{F}拿出一份小禮物，{H}輕輕打開，裡面有一張畫著愛心的小卡。{H}笑著說：「謝謝你！」',
     '{F} brought out a little gift. {H} opened it gently and found a card with a heart on it. {H} smiled. “Thank you!”']},
 {id:'stars',img:'e_stars',label:['睇星星','看星星','Watch the stars'],
  t:['{W}靜靜咁一齊睇閃閃嘅星星。{H}輕輕講：「星星好靚呀。」',
     '{W}靜靜地一起看閃閃的星星。{H}輕輕說：「星星好美呀。」',
     '{W} watched the twinkling stars together, ever so quietly. {H} whispered, “The stars are so pretty.”']},
 {id:'story',img:'e_story',label:['溫暖故事','溫暖故事','A warm story'],
  t:['{F}講咗一個溫暖嘅故事，{H}聽到心入面暖笠笠。故事完喇，{W}仲笑緊。',
     '{F}說了一個溫暖的故事，{H}聽得心裡暖暖的。故事說完了，{W}還在笑。',
     '{F} told a warm story, and {H} listened with a happy heart. {W} were still smiling when the story ended.']}
];
/* ================= story380：5／7／10 頁完整故事線 =================
   內容資料在 story380-a.js／story380-b.js（STORY380_A／STORY380_B，
   由 print308 載入器排在 feat363 之前；每事件完整故事線＋結局由事件
   衍生＋劇情選擇）。本引擎只管相容規則、創作流程、頁面對映與圖片
   組合。舊書（無 v:2／len）完全走舊 bookPages／pageArt，資料不改寫。
   新書欄位：既有 hero/place/friend/act/end/open/date/ch（booksOf 舊
   驗證照過）＋可選 len、choices:{clue,method,celebrate}、v:2；全部
   在 profile 物件內，備份匯出整份 profile、匯入 cleanBackup292 逐鍵
   複製檔案額外鍵（feat363 整份保留），不剝新欄位。
   頁面對映（正文實際頁數＝len，封面／作者頁另計不編號）：
   5 頁：到達／遇見／問題／方法＋成功／結局（1 次選擇：方法）
   7 頁：到達／遇見／問題＋目標／線索／嘗試／方法＋成功／結局
         （2 次選擇：線索、方法）
   10 頁：到達＋遇見／問題＋目標／線索／嘗試／小困難／朋友幫忙／
         方法／成功／慶祝／回想＋結局（3 次選擇：線索、方法、慶祝）
   內容檔缺失或事件資料不完整時，新書安全退回舊 5 頁砌法、創作退回
   舊流程，不白頁（正式整合必須確認兩內容檔已載入，見說明）。 */
var U380={
 q_len:['想要幾長嘅故事？','想要多長的故事？','How long should your story be?'],
 len5:['5 頁故事','5 頁故事','5-page story'],
 len7:['7 頁故事','7 頁故事','7-page story'],
 len10:['10 頁故事','10 頁故事','10-page story'],
 len5d:['簡單短故事，有 1 次劇情選擇。','簡單短故事，有 1 次劇情選擇。','A short, simple story with 1 story choice.'],
 len7d:['多啲線索同嘗試，有 2 次劇情選擇。','多一點線索和嘗試，有 2 次劇情選擇。','More clues and trying, with 2 story choices.'],
 len10d:['完整大故事，有 3 次劇情選擇。','完整大故事，有 3 次劇情選擇。','A big, complete story with 3 story choices.'],
 lennote:['封面同作者頁唔計入故事頁數。','封面和作者頁不算進故事頁數。','The cover and author page do not count as story pages.'],
 q_clue:['先睇邊條線索？','先看哪條線索？','Which clue should we look at first?'],
 q_method:['用邊個方法？','用哪個方法？','Which way should we try?'],
 q_celebrate:['點樣慶祝好呢？','怎樣慶祝好呢？','How should we celebrate?'],
 prevstep:['上一步','上一步','Previous step']
};
/* {C} 地方專屬線索（名詞短語；對該地方全部允許事件都可作線索起點） */
var CLUE380={
 snow:['雪地上嘅小腳印','雪地上的小腳印','the little footprints in the snow'],
 chinatown:['紅燈籠下面嘅小路','紅燈籠下面的小路','the little path under the red lanterns'],
 library:['書架上面嘅小書籤','書架上面的小書籤','the little bookmark by the bookshelf'],
 park:['紅楓葉之間嘅小路','紅楓葉之間的小路','the little path among the red maple leaves'],
 lake:['碼頭嘅木板路','碼頭的木板路','the wooden boards by the dock'],
 school:['遊樂場邊嘅長椅','遊樂場邊的長椅','the bench by the playground'],
 home:['廚房枱邊嘅小籃','廚房桌邊的小籃子','the little basket by the kitchen table'],
 farm:['柵欄邊嘅乾草堆','柵欄邊的乾草堆','the haystack by the fence'],
 festival:['小攤檔之間嘅彩色旗仔','小攤位之間的彩色小旗','the colourful flags between the little stalls'],
 forest:['大樹下面嘅小樹洞','大樹下面的小樹洞','the little hollow under the tall tree'],
 train:['月台上面嘅長椅','月台上面的長椅','the bench on the platform'],
 rink:['冰面邊嘅長椅','冰面邊的長椅','the bench at the edge of the ice'],
 bakery:['麵包架邊嘅小籃','麵包架邊的小籃子','the little basket by the bread shelves']
};
/* {A} 朋友能力（動詞短語，接在 {F} 之後；英文原形，配合 decided to／could 句式） */
var ABILITY380={
 grandma:['憑多年經驗慢慢諗到好辦法','憑多年經驗慢慢想出好辦法','use years of experience to think of a good idea'],
 grandpa:['記起以前學過嘅好辦法','想起以前學過的好辦法','remember a good trick from long ago'],
 puppy:['用靈敏嘅鼻子周圍聞','用靈敏的鼻子到處聞','sniff all around with a clever nose'],
 goose:['飛到高處周圍望','飛到高處四周看','fly up high and look all around'],
 owl:['推一推眼鏡，慢慢諗辦法','推一推眼鏡，慢慢想辦法','push up those glasses and think carefully'],
 deer:['踏住輕輕嘅腳步慢慢行近','踏著輕輕的腳步慢慢走近','step closer ever so softly'],
 panda:['用有力嘅手臂幫手扶穩','用有力的手臂幫忙扶穩','hold everything steady with strong arms'],
 robot:['開著小燈照亮周圍','開著小燈照亮四周','switch on a little light to brighten the way']
};
/* 朋友－地方相容：野雁只戶外（唐人街街道擠迫不入）；小鹿只安靜戶外
   （市集／唐人街太擠不入）；小狗不入圖書館／麵包店／溜冰場（冰面）；
   熊貓戶外為主；貓頭鷹老師不入麵包店（食物衛生）；嫲嫲／爺爺／
   小機械人全地方。每地方最少 3 位朋友（麵包店 3、圖書館 4）。
   主角全部係幻想故事角色，全部地方允許。 */
var FRIEND_PLACES380={
 grandma:null,grandpa:null,robot:null, /* null＝全部地方 */
 owl:['snow','chinatown','library','park','lake','school','home','farm','festival','forest','train','rink'],
 puppy:['snow','chinatown','park','lake','school','home','farm','festival','forest','train'],
 goose:['snow','park','lake','farm','festival','forest'],
 deer:['snow','park','lake','farm','forest'],
 panda:['snow','chinatown','park','lake','farm','festival','forest']
};
function data380(){
 var a=[],x=null,y=null;
 try{x=(typeof STORY380_A!=='undefined')?STORY380_A:window.STORY380_A}catch(e){}
 try{y=(typeof STORY380_B!=='undefined')?STORY380_B:window.STORY380_B}catch(e){}
 [x,y].forEach(function(s){if(Array.isArray(s))s.forEach(function(e){
  if(e&&e.id&&Array.isArray(e.places)&&e.choices)a.push(e)})});
 return a;
}
function event380(id){var d=data380();for(var i=0;i<d.length;i++)if(d[i].id===id)return d[i];return null}
function friends380(place){return FRIENDS.filter(function(f){
 var s=FRIEND_PLACES380[f.id];return !s||s.indexOf(place)>=0})}
function acts380(place){return EVENTS.filter(function(a){
 var e=event380(a.id);return e&&e.places.indexOf(place)>=0})}
function places380(){return PLACES.filter(function(p){return acts380(p.id).length>0})}
function flow380(len){return ['len','hero','place','friend','act']
 .concat(len===10?['clue','method','celebrate']:(len===7?['clue','method']:['method']))}
function lenLabel380(len){return U380['len'+len]||U380.len5}
function join380(a,b){return [a[0]+b[0],a[1]+b[1],a[2]+' '+b[2]]}
function choice380(ev,b,k){
 var s=ev.choices&&ev.choices[k];
 if(!Array.isArray(s)||s.length<2)return null;
 return s[(b.choices&&b.choices[k]===1)?1:0];
}
function bookPages380(b){
 if(!b||b.v!==2||[5,7,10].indexOf(b.len)<0)return null;
 var ev=event380(b.act);if(!ev)return null;
 var need=['problem','goal','clueLead','attempt','difficulty','help','success','reflect','ending'];
 for(var i=0;i<need.length;i++)if(!Array.isArray(ev[need[i]]))return null;
 var clue=choice380(ev,b,'clue'),method=choice380(ev,b,'method'),cel=choice380(ev,b,'celebrate');
 if(!method||(b.len>5&&!clue)||(b.len===10&&!cel))return null;
 var P=pickBy(PLACES,b.place),F=pickBy(FRIENDS,b.friend),A=pickBy(EVENTS,b.act);
 var oi=(typeof b.open==='number'&&isFinite(b.open))?Math.floor(b.open):0;
 var o=fillT(OPENINGS[((oi%OPENINGS.length)+OPENINGS.length)%OPENINGS.length],b);
 var arrival=[o[0]+P.det[0],o[1]+P.det[1],o[2]+' '+P.det[2]];
 var m=fillT(['喺嗰度，{H}遇見咗{F}。','在那裡，{H}遇見了{F}。','There, {H} met {F}.'],b);
 var meet=[m[0]+F.intro[0],m[1]+F.intro[1],m[2]+' '+F.intro[2]];
 function F3(t){var r=fillT(t,b); /* {W} 英文係 We/They，句中改小寫（只限新書，舊書不動） */
  r[2]=r[2].replace(/([a-z,;] )(We|They)\b/g,function(m,a,w){return a+w.toLowerCase()});return r}
 function pg(spec,t){return {art:'s380',s380:spec,t:t}}
 var pArrival=pg({main:'scene',h:128},arrival),
     pMeet=pg({main:'scene',h:128,f:128},meet),
     pArrMeet=pg({main:'scene',h:118,f:118},join380(arrival,meet)),
     pProblem=pg({main:'event',h:104,f:104},F3(ev.problem)),
     pProbGoal=pg({main:'event',h:104,f:104},join380(F3(ev.problem),F3(ev.goal))),
     pClue=clue?pg({main:'scene',h:104,stk:clue.img,stkPx:160},join380(F3(ev.clueLead),F3(clue.text))):null,
     pAttempt=pg({main:'scene',h:118,f:118,stk:A.img,stkPx:150},F3(ev.attempt)),
     pDiff=pg({main:'event',h:88,f:140},F3(ev.difficulty)),
     pHelp=pg({main:'scene',h:96,fC:170},F3(ev.help)),
     pMethod=pg({main:'scene',h:104,f:104,stk:method.img,stkPx:160},F3(method.text)),
     pSolve=pg({main:'scene',h:104,f:104,stk:method.img,stkPx:160},join380(F3(method.text),F3(ev.success))),
     pSuccess=pg({main:'event',h:88,f:88,stk:method.img,stkPx:128},F3(ev.success)),
     pCel=cel?pg({main:'scene',h:132,f:132,stk:cel.img,stkPx:138},F3(cel.text)):null, /* 慶祝構圖與方法頁不同（人物放大），同貼紙都唔會兩頁一樣 */
     pEnd=pg({main:'end',h:104,f:104},F3(ev.ending)),
     pReflectEnd=pg({main:'end',h:118,f:118},join380(F3(ev.reflect),F3(ev.ending)));
 var body=(b.len===5)?[pArrival,pMeet,pProblem,pSolve,pEnd]
  :(b.len===7)?[pArrival,pMeet,pProbGoal,pClue,pAttempt,pSolve,pEnd]
  :[pArrMeet,pProbGoal,pClue,pAttempt,pDiff,pHelp,pMethod,pSuccess,pCel,pReflectEnd];
 body.forEach(function(p,i){p.num=i+1});
 var pages=[{art:'cover',t:bookTitle(b)}].concat(body);
 if(b.ch&&typeof b.ch==='string'&&b.ch.length<=2)
  pages.push({art:'author',t:['呢個故事係我砌㗎！今日嘅字係「'+b.ch+'」。',
   '這個故事是我做的！今天的字是「'+b.ch+'」。','I made this story! Today’s character is '+b.ch+'.']});
 return pages;
}
function img380(id){ /* 選項圖：故事貼紙／地圖站圖／地方圖都認得 */
 if(!id)return '';
 var u=imgS(id)||img(id);if(u)return u;
 for(var i=0;i<PLACES.length;i++)if(PLACES[i].id===id)return placeImg(id);
 return '';
}
function pageArt380(b,pg,big){
 var s=pg.s380||{},scene=placeImg(b.place),F=imgS(pickBy(FRIENDS,b.friend).img),
     A=imgS(pickBy(EVENTS,b.act).img),E=imgS(pickBy(ENDINGS,b.end).img);
 var main=(s.main==='event')?(A||scene):(s.main==='end')?(E||scene):(scene||A);
 if(!main)return '<div class="f363c-noart">'+heroHTML(b,120)+stkHTML(F,120)
   +'<b>'+T(pickBy(PLACES,b.place).label)+'</b></div>';
 var over='';
 if(s.h)over+='<div class="f363c-o1">'+heroHTML(b,s.h)+'</div>';
 if(s.fC)over+='<div class="f363c-oc">'+stkHTML(F,s.fC)+'</div>';
 else if(s.stk)over+='<div class="f363c-oc">'+stkHTML(img380(s.stk)||A,s.stkPx||150)+'</div>';
 if(s.f)over+='<div class="f363c-o2">'+stkHTML(F,s.f)+'</div>';
 return '<div class="f363c-art"><img src="'+main+'" alt="">'+over+'</div>';
}
function stepPage380(){
 storyView366='step';
 var b=SB.b,flow=SB.flow380,key=flow[SB.step],opts=[],q=null;
 if(key==='len'){q=U380.q_len;
  opts=[5,7,10].map(function(n,i){return {id:String(n),label:lenLabel380(n),
   sub:U380['len'+n+'d'],u:[imgC('bookcover'),img('library'),img('map')][i]}});}
 else if(key==='hero'){q=U3.q_hero;opts=HEROES.map(function(o){
   return {id:o.id,label:o.label,u:cardImg('hero',o),me:o.id==='me'}});}
 else if(key==='place'){q=U3.q_place;opts=places380().map(function(o){
   return {id:o.id,label:o.label,u:placeImg(o.id)}});}
 else if(key==='friend'){q=U3.q_friend;opts=friends380(b.place).map(function(o){
   return {id:o.id,label:o.label,u:imgS(o.img)}});}
 else if(key==='act'){q=U3.q_act;opts=acts380(b.place).map(function(o){
   return {id:o.id,label:o.label,u:imgS(o.img)}});}
 else{q=U380['q_'+key];var ev=event380(b.act);
  opts=((ev&&ev.choices&&ev.choices[key])||[]).slice(0,2).map(function(o,i){
   return {id:String(i),label:o.label,u:img380(o.img)||imgS(pickBy(EVENTS,b.act).img)}});}
 var total=(b.len&&key!=='len')?flow.length:0;
 var h='<div class="bar"><button class="btn l" onclick="FEAT363.storybook()">← '+T(U3.back)+'</button>'
  +(SB.step?'<button class="btn l" onclick="FEAT363.pickBack380()">'+T(U380.prevstep)+'</button>':'')
  +'</div>'
  +'<h2 class="f363-h">'+T(U3.title)+(total?' <span class="f363b-dots">'
  +flow.map(function(s,i){return '<span class="f363b-dot'+(i<=SB.step?' f363b-doton':'')+'"></span>'}).join('')
  +'</span>':'')+'</h2>'
  +'<p class="f363b-task">'+esc(eb()===2?U3.step[2]+(SB.step+1)+(total?' / '+total:'')+' · '
     :zh(U3.step)+(SB.step+1)+(total?' / '+total:'')+' · ')
  +T(q)+'</p>'
  +(key==='len'?'<p class="sub">'+T(U380.lennote)+'</p>':'')
  +'<div class="f363c-cards">'
  +opts.map(function(o){
    var art=o.me?('<div class="f363c-mecard">'+avatarHTML(150)+'</div>')
      :(o.u?'<img src="'+o.u+'" alt="">':'');
    return '<button class="f363c-card" data-f363c="'+key+':'+o.id+'" onclick="FEAT363.pickCard(\''+o.id+'\')">'
     +art+'<b>'+T(o.label)+'</b>'
     +(o.sub?'<small style="display:block;margin-top:4px;line-height:1.35">'+T(o.sub)+'</small>':'')
     +'</button>';
   }).join('')+'</div>';
 showPage(h);
}
function pickCard380(id){
 var b=SB.b,key=SB.flow380[SB.step];
 if(key==='len'){b.len=parseInt(id,10)||5;b.v=2;b.choices={};SB.flow380=flow380(b.len)}
 else if(key==='place'){b.place=id;delete b.friend;delete b.act;delete b.end;b.choices={}}
 else if(key==='act'){b.act=id;var ev=event380(id);b.end=(ev&&ev.end)||'promise';b.choices={}}
 else if(key==='clue'||key==='method'||key==='celebrate'){
  if(!b.choices)b.choices={};b.choices[key]=(id==='1')?1:0}
 else b[key]=id; /* hero／friend */
 try{if(typeof sfx==='function')sfx('ok')}catch(e){}
 SB.step++;
 if(SB.step<SB.flow380.length){stepPage();return}
 SB.step=null;SB.page=0;SB.draft=1;
 try{if(typeof sfx==='function')sfx('win')}catch(e){}
 readerPage();
}
function pickBy(a,id){for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return a[0]}
function fillT(t,b){ /* t=[粵,國,EN] 模板 → 填好嘅 [粵,國,EN] */
 var H=pickBy(HEROES,b.hero),P=pickBy(PLACES,b.place),F=pickBy(FRIENDS,b.friend);
 var C=CLUE380[b.place]||['','',''],A=ABILITY380[b.friend]||['','',''];
 return t.map(function(s,i){
  return s.split('{H}').join(H.name[i]).split('{L}').join(P.loc[i])
          .split('{F}').join(F.name[i]).split('{W}').join(H.w[i]).split('{u}').join(H.u[i])
          .split('{C}').join(C[i]).split('{A}').join(A[i]);
 });
}
function defaultTitle(b){
 var H=pickBy(HEROES,b.hero),F=pickBy(FRIENDS,b.friend);
 return [H.name[0]+'同'+F.name[0]+'嘅一日',H.name[1]+'和'+F.name[1]+'的一天','A Happy Day with '+F.name[2]];
}
function customTitle(b){ /* 自訂名：trim、空當冇、上限 20 字（舊書冇 title 照預設） */
 if(!b||typeof b.title!=='string')return '';
 var t=b.title.trim();
 return t?t.slice(0,20):'';
}
function bookTitle(b){var t=customTitle(b);return t?[t,t,t]:defaultTitle(b)}
function titleHTML(b){ /* 自訂名係小朋友自己寫嘅：跳脫後原樣出一次，EB1 唔重複顯示 */
 var t=customTitle(b);
 return t?esc(t):T(defaultTitle(b));
}
function bookPages(b){ /* → [{art:'cover'|'place'|'meet'|'act'|'act2'|'end'|'author', t:[粵,國,EN]}] */
 var n380=bookPages380(b);if(n380)return n380; /* story380 新書；舊書照以下舊砌法 */
 var P=pickBy(PLACES,b.place),F=pickBy(FRIENDS,b.friend),
     A=pickBy(EVENTS,b.act),E=pickBy(ENDINGS,b.end);
 var oi=(typeof b.open==='number'&&isFinite(b.open))?Math.floor(b.open):0;
 var o=fillT(OPENINGS[((oi%OPENINGS.length)+OPENINGS.length)%OPENINGS.length],b);
 var pages=[
  {art:'cover',t:bookTitle(b)},
  {art:'place',t:[o[0]+P.det[0],o[1]+P.det[1],o[2]+' '+P.det[2]]},
  {art:'meet',t:(function(){var m=fillT(['喺嗰度，{H}遇見咗{F}。','在那裡，{H}遇見了{F}。','There, {H} met {F}.'],b);
     return [m[0]+F.intro[0],m[1]+F.intro[1],m[2]+' '+F.intro[2]]})()},
  {art:'act',t:fillT(A.pages[0],b)},
  {art:'act2',t:fillT(A.pages[1],b)},
  {art:'end',t:fillT(E.t,b)}
 ];
 if(b.ch&&typeof b.ch==='string'&&b.ch.length<=2)
  pages.push({art:'author',t:['呢個故事係我砌㗎！今日嘅字係「'+b.ch+'」。',
   '這個故事是我做的！今天的字是「'+b.ch+'」。','I made this story! Today’s character is '+b.ch+'.']});
 return pages;
}
function booksOf(p){var s=store(p);
 if(!Array.isArray(s.books))s.books=[];
 s.books=s.books.filter(function(b){return b&&typeof b==='object'&&b.hero&&b.place&&b.friend&&b.act&&b.end}).slice(0,30);
 return s.books}
function placeImg(id){var P=pickBy(PLACES,id);return P.src==='c2'?imgC2(P.img||id):(P.src==='c'?imgC(id):img(id))}
function heroHTML(b,px){
 if(b.hero==='me')return avatarHTML(px);
 var u=imgS(pickBy(HEROES,b.hero).img);
 return u?'<div class="f363c-stk" style="width:'+px+'px"><img src="'+u+'" alt=""></div>':'';
}
function stkHTML(u,px){return u?'<div class="f363c-stk" style="width:'+px+'px"><img src="'+u+'" alt=""></div>':''}
/* 每頁大圖：場景做底＋角色貼紙組合；斷網冇圖就出文字卡，唔白頁 */
function pageArt(b,art,big,pg){
 if(pg&&pg.s380)return pageArt380(b,pg,big);
 var scene=placeImg(b.place),F=imgS(pickBy(FRIENDS,b.friend).img),
     A=imgS(pickBy(EVENTS,b.act).img),E=imgS(pickBy(ENDINGS,b.end).img),main='',over='';
 if(art==='cover'){main=scene;over='<div class="f363c-o1">'+heroHTML(b,big?150:118)+'</div><div class="f363c-o2">'+stkHTML(F,big?150:118)+'</div>'}
 else if(art==='place'){main=scene;over='<div class="f363c-o1">'+heroHTML(b,128)+'</div>'}
 else if(art==='meet'){main=scene;over='<div class="f363c-o1">'+heroHTML(b,128)+'</div><div class="f363c-o2">'+stkHTML(F,128)+'</div>'}
 else if(art==='act'){main=A||scene;over='<div class="f363c-o1">'+heroHTML(b,104)+'</div><div class="f363c-o2">'+stkHTML(F,104)+'</div>'}
 else if(art==='act2'){main=scene;over='<div class="f363c-o1">'+heroHTML(b,118)+'</div><div class="f363c-oc">'+stkHTML(A,150)+'</div><div class="f363c-o2">'+stkHTML(F,118)+'</div>'}
 else if(art==='end'){main=E||scene;over='<div class="f363c-o1">'+heroHTML(b,104)+'</div><div class="f363c-o2">'+stkHTML(F,104)+'</div>'}
 else{main=imgC('bookcover');over='<div class="f363c-o1">'+avatarHTML(118)+'</div>'
   +(b.ch?'<div class="f363c-bigch">'+esc(b.ch)+'</div>':'')}
 if(!main)return '<div class="f363c-noart">'+heroHTML(b,120)+stkHTML(F,120)
   +'<b>'+T(pickBy(PLACES,b.place).label)+'</b></div>';
 return '<div class="f363c-art"><img src="'+main+'" alt="">'+over+'</div>';
}
var SB=null; /* 砌緊／睇緊：{b:書, page, saved, draft, step} */
function shelfPage(msg){
 storyView366='shelf';storyMsg367=msg||'';
 var p=prof();if(!p)return;
 var books=booksOf(p);
 var h='<div class="bar"><button class="btn l" onclick="show(\'home\')">← '+T(UI.home)+'</button>'
  +'<button class="btn l" onclick="FEAT363.station(\'library\')">'+T(byId('library').n)+'</button></div>'
  +'<h2 class="f363-h">'+T(U3.title)+'</h2><p class="sub">'+T(U3.sub)+'</p>'
  +(msg?'<p class="f363c-msg">'+msg+'</p>':'')
  +'<p><button class="btn g f363c-big" onclick="FEAT363.makeBook()">📖 '+T(U3.make)+'</button></p>'
  +'<h3>'+T(U3.shelf)+'（'+books.length+' / 30）</h3>';
 if(!books.length)h+='<p class="sub">'+T(U3.empty)+'</p>';
 h+='<div class="f363c-shelf">'+books.map(function(b,i){
   var u=placeImg(b.place);
   return '<div class="f363c-book"><button class="f363c-cover" onclick="FEAT363.readBook('+i+')">'
    +(u?'<img src="'+u+'" alt="">':'<span class="f363c-noart2">📖</span>')
    +'<b>'+titleHTML(b)+'</b><small>'+esc(b.date||'')+((b.v===2&&b.len)?' · '+T(lenLabel380(b.len)):'')+'</small></button>'
    +'<span class="f363c-row"><button class="btn" onclick="FEAT363.readBook('+i+')">'+T(U3.open)+'</button>'
    +'<button class="btn l" data-f363c-rename="'+i+'" onclick="FEAT363.renameShelf('+i+')">✏️ '+T(U3.rename)+'</button>'
    +'<button class="btn l" onclick="FEAT363.delBook('+i+')">'+T(U3.del)+'</button></span></div>';
  }).join('')+'</div><p class="sub">'+T(U3.nostar)+'</p>';
 showPage(h);
}
var STEPS=[['hero',function(){return HEROES},'q_hero'],['place',function(){return PLACES},'q_place'],
 ['friend',function(){return FRIENDS},'q_friend'],['act',function(){return EVENTS},'q_act'],
 ['end',function(){return ENDINGS},'q_end']];
function cardImg(key,o){
 if(key==='place')return placeImg(o.id);
 if(key==='hero'&&o.id==='me')return '';
 return imgS(o.img);
}
function stepPage(){
 if(SB&&SB.flow380)return stepPage380();
 storyView366='step';
 var st=STEPS[SB.step],key=st[0],opts=st[1]();
 var h='<div class="bar"><button class="btn l" onclick="FEAT363.storybook()">← '+T(U3.back)+'</button></div>'
  +'<h2 class="f363-h">'+T(U3.title)+' <span class="f363b-dots">'
  +STEPS.map(function(s,i){return '<span class="f363b-dot'+(i<=SB.step?' f363b-doton':'')+'"></span>'}).join('')
  +'</span></h2><p class="f363b-task">'+esc(eb()===2?U3.step[2]+(SB.step+1)+' / 5 · ':zh(U3.step)+(SB.step+1)+' / 5 · ')
  +T(U3[st[2]])+'</p><div class="f363c-cards">'
  +opts.map(function(o){
    var u=cardImg(key,o);
    var art=(key==='hero'&&o.id==='me')?('<div class="f363c-mecard">'+avatarHTML(150)+'</div>')
      :(u?'<img src="'+u+'" alt="">':'');
    return '<button class="f363c-card" data-f363c="'+key+':'+o.id+'" onclick="FEAT363.pickCard(\''+o.id+'\')">'
     +art+'<b>'+T(o.label)+'</b></button>';
   }).join('')+'</div>';
 showPage(h);
}
/* 作者頁隻字（feat367 修：Wing 砌 2 本都係「肩」——舊版永遠攞 todayList()[0]）。
   而家每本輪換：優先今日到期 → 最近初學（fd 新至舊）→ 合級別字（D 順序）；
   避開已存書用過＋今次 session 用過（逐個小朋友計），字池夠就唔重複；
   全池用晒先退而求其次避 session、再唔得先重用。揀咗即刻寫死入 b.ch，
   存書跟書走，重讀唔會變；舊書本來就存 b.ch，照舊相容。 */
var chUsed367={};
function todayChar(){
 try{
  var p=prof(),pid=p?p.id:'_',sess=chUsed367[pid]||(chUsed367[pid]=[]),used={};
  sess.forEach(function(c){used[c]=1});
  if(p)booksOf(p).forEach(function(b){if(b.ch)used[b.ch]=1});
  var pool=[],have={};
  function add(c){if(typeof c==='string'&&c&&c.length<=2&&!have[c]){have[c]=1;pool.push(c)}}
  try{var l=window.V272&&V272.todayList&&V272.todayList();
   if(l)l.forEach(function(d){if(d)add(d.c)})}catch(e){}
  if(typeof D!=='undefined'&&typeof P!=='undefined'){
   var fdN=function(c){var f=P[c]&&P[c].fd;if(!f)return 0;
    var a=String(f).split('-');return (+a[0]||0)*10000+(+a[1]||0)*100+(+a[2]||0)};
   D.filter(function(d){return P[d.c]&&P[d.c].seen>0})
    .sort(function(a,b){return fdN(b.c)-fdN(a.c)})
    .forEach(function(d){add(d.c)});
   var lv=p&&p.level;
   if(lv)D.forEach(function(d){if(d.L===lv)add(d.c)});
  }
  if(!pool.length)return '';
  var pick=null,i;
  for(i=0;i<pool.length;i++)if(!used[pool[i]]){pick=pool[i];break}
  if(!pick)for(i=0;i<pool.length;i++)if(sess.indexOf(pool[i])<0){pick=pool[i];break}
  if(!pick)pick=pool[0];
  sess.push(pick);
  return pick;
 }catch(e){return ''}
}
function readerPage(){
 storyView366='reader';
 var b=SB.b,pages=bookPages(b);
 SB.page=Math.max(0,Math.min(SB.page,pages.length-1));
 var pg=pages[SB.page],last=SB.page===pages.length-1;
 var h='<div class="bar"><button class="btn l" onclick="FEAT363.storybook()">← '+T(U3.back)+'</button></div>'
  +'<h2 class="f363-h">'+titleHTML(b)+'</h2>'
  +'<p class="sub">'+(SB.page===0?T(U3.cover):(pg.art==='author'?T(U3.author):(pg.num?(pg.num+' / '+b.len):(SB.page+' / '+(pages.length-1)))))+'</p>'
  +pageArt(b,pg.art,1,pg)
  +(SB.page===0?'':'<p class="f363c-text" id="f363ctext">'+T(pg.t)+'</p>')
  +'<div class="f363c-nav">'
  +'<button class="btn" '+(SB.page?'':'disabled ')+'onclick="FEAT363.turnPage(-1)">← '+T(U3.prev)+'</button>'
  +'<button class="btn l" onclick="FEAT363.sayPage()">🔊 '+T(U3.readpage)+'</button>'
  +'<button class="btn l" id="f363csaybook" onclick="FEAT363.sayBook()">🔊 '+T(U3.readall)+'</button>'
  +'<button class="btn g" '+(last?'disabled ':'')+'onclick="FEAT363.turnPage(1)">'+T(U3.nextp)+' →</button></div>'
  +'<div class="f363c-nav f363c-nav2">'
  +(SB.draft?'<button class="btn g f363c-big" id="f363csave" onclick="FEAT363.saveBook()">💾 '+T(U3.save)+'</button>':'')
  +'<button class="btn l" id="f363crename" onclick="FEAT363.renameBook()">✏️ '+T(U3.rename)+'</button>'
  +'<button class="btn" onclick="FEAT363.printBook()">🖨️ '+T(U3.print)+'</button>'
  +'<button class="btn l" onclick="FEAT363.makeBook()">'+T(U3.again)+'</button>'
  +'<button class="btn l" onclick="FEAT363.storybook()">'+T(U3.shelf)+'</button></div>'
  +(SB.msg?'<p class="f363c-msg" id="f363cmsg">'+SB.msg+'</p>':'');
 showPage(h);
}
/* ---- 改書名（feat366）：reader（draft／已存都得）同書架都有入口；
   大輸入框預填現名、確定／取消／回復預設名；上限 20 字、trim、空名唔收；
   自訂名存 b.title（profile 入面，跟備份），顯示一律經 titleHTML 跳脫 ---- */
var RN=null; /* {b:書, back:'reader'|'shelf'} */
function renamePage(msg,val){
 if(!RN||!RN.b)return;
 storyView366='rename';
 var cur=customTitle(RN.b)||(eb()===2?defaultTitle(RN.b)[2]:zh(defaultTitle(RN.b)));
 var h='<div class="bar"><button class="btn l" onclick="FEAT363.renameCancel()">← '+T(U3.cancel)+'</button></div>'
  +'<h2 class="f363-h">✏️ '+T(U3.rename)+'</h2>'
  +'<p class="f363c-text">'+T(U3.renameq)+'</p>'
  +'<p class="sub">'+T(U3.renamehint)+'</p>'
  +'<p><input class="f363c-titlein" id="f363ctitle" type="text" maxlength="20" autocomplete="off" value="'+esc(val==null?cur:val)+'"></p>'
  +(msg?'<p class="f363c-msg" id="f363crnmsg">'+msg+'</p>':'')
  +'<div class="f363c-nav f363c-nav2">'
  +'<button class="btn g f363c-big" id="f363crnyes" onclick="FEAT363.renameYes()">'+T(U3.confirm)+'</button>'
  +'<button class="btn l" id="f363crncancel" onclick="FEAT363.renameCancel()">'+T(U3.cancel)+'</button>'
  +'<button class="btn l" id="f363crndef" onclick="FEAT363.renameDefault()">'+T(U3.defname)+'</button></div>';
 showPage(h);
 try{var i=el('f363ctitle');if(i&&i.focus)i.focus()}catch(e){}
}
function renamePersist(){ /* 已存嘅書先即刻存 profile；draft 跟存書嗰陣一齊入 */
 if(RN&&(RN.back==='shelf'||(SB&&!SB.draft&&RN.b===SB.b)))save();
}
function renameDone(msg){
 var back=RN?RN.back:'shelf';RN=null;
 if(back==='reader'&&SB){if(msg)SB.msg=msg;readerPage()}
 else shelfPage(msg||'');
}
function sayText(t){ /* t=[粵,國,EN]；EB2 英文（剔走中文字元，例：今日字），其餘中央 say */
 try{
  if(eb()===2){if(typeof spk==='function')spk(t[2].replace(/[一-鿿]+/g,'').replace(/\s+/g,' '),'en')}
  else if(typeof say==='function')say(zh(t));
 }catch(e){}
}
/* ---- 讀曬成本（逐頁同步版）：舊版 sayBook 將全書每頁文字併成一句 sayText，
   畫面由頭到尾唔翻頁，同朗讀完全脫節（Wing 2026-12-17 實報）。
   新版跟 story371 朗讀引擎範式：由封面起逐頁翻頁＋逐頁一句朗讀，
   u.onend 接下一頁；睇門狗兜底（個別聲線／引擎唔觸發 onend 都唔會掛死）；
   epoch 令舊鏈失效；離開閱讀頁、轉去其他頁、撳上一／下一頁或讀呢一頁即停，
   唔殘留聲音。讀完停喺最後一頁。揀聲跟 sayText 完全一致（EB2 英文、
   國語 zh-TW、廣東話 zh-HK；rate／pitch 同中央 say）。 ---- */
var BK={epoch:0,active:false,i:-1,book:null,timer:0,nav:false};
function bkStop(cancel){
 BK.epoch++;BK.active=false;BK.i=-1;BK.book=null;
 if(BK.timer){clearInterval(BK.timer);clearTimeout(BK.timer);BK.timer=0}
 if(cancel){try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}}
}
function bkPair(t){ /* 回 [文字, lang]，揀法同 sayText */
 if(eb()===2)return [String((t&&t[2])||'').replace(/[一-鿿]+/g,'').replace(/\s+/g,' ').trim(),'en-CA'];
 return [String(zh(t)||'').trim(),cmn()?'zh-TW':'zh-HK'];
}
function bkGone(){ /* 已離開閱讀頁／本區被隱藏／閱讀頁已被其他畫面取代 → 真 */
 try{
  if(!SB||SB.b!==BK.book||storyView366!=='reader')return true;
  var z=el('v2zone');
  if(!z||z.classList.contains('hide'))return true;
  if(!el('f363csaybook'))return true;
 }catch(e){return true}
 return false;
}
function bkStart(){
 bkStop(false);
 if(!SB||!SB.b)return;
 BK.book=SB.b;BK.i=-1;BK.active=true;
 bkStep(BK.epoch);
}
function bkStep(ep){
 if(ep!==BK.epoch||!BK.active)return;
 if(bkGone()){bkStop(true);return}
 var ps=bookPages(BK.book);
 BK.i++;
 if(BK.i>=ps.length){bkStop(false);return} /* 讀完：SB.page 停喺最後一頁 */
 SB.page=BK.i;SB.msg='';
 BK.nav=true;try{readerPage()}finally{BK.nav=false}
 if(bkGone()){bkStop(true);return}
 bkSpeak(ps[BK.i].t,ep);
}
function bkSpeak(t,ep){
 var pr=bkPair(t),text=pr[0];
 if(!text){bkStep(ep);return} /* 空文字頁即跳下一頁，唔好掛死 */
 var ss=window.speechSynthesis;
 if(!ss||typeof SpeechSynthesisUtterance==='undefined'){
  BK.timer=setTimeout(function(){bkStep(ep)},Math.min(6000,1500+text.length*200));return;
 }
 var u=new SpeechSynthesisUtterance(text);
 u.lang=pr[1];u.rate=.8;u.pitch=1.1; /* 同中央 say／spk 一致，唔 set voice */
 var finished=false,t0=Date.now(),
     cap=(pr[1]==='en-CA'?2500+text.length*140:3000+text.length*520)+8000;
 function fin(){if(finished)return;finished=true;
  if(BK.timer){clearInterval(BK.timer);BK.timer=0}
  bkStep(ep)}
 u.onend=fin;
 u.onerror=function(ev){
  if(ev&&(ev.error==='canceled'||ev.error==='interrupted')){finished=true;
   if(BK.timer){clearInterval(BK.timer);BK.timer=0}return}
  /* 其他錯誤唔即刻跳頁：SPK272 會保留 onend 重試一次；再唔得由睇門狗收尾 */
 };
 BK.timer=setInterval(function(){
  if(ep!==BK.epoch){if(BK.timer){clearInterval(BK.timer);BK.timer=0}return}
  if(bkGone()){bkStop(true);return} /* 中途離頁：500ms 內察覺即停聲 */
  var el2=Date.now()-t0;
  if(el2>cap){fin();return}
  /* SPK272 最遲約 90+2500+150ms 先重試；4 秒後引擎仲係閒＝呢頁已經完／冇聲，行下一頁 */
  if(el2>4000&&!ss.speaking&&!ss.pending)fin();
 },500);
 if(window.SPK272&&SPK272.speak)SPK272.speak(u); /* 中央：cancel 上一句、冷啟動重試、冇聲橫額 */
 else{try{if(ss.speaking||ss.pending)ss.cancel()}catch(e){}ss.speak(u)}
}
function printBook(){
 if(!SB||!SB.b)return;
 var b=SB.b,pages=bookPages(b),pr=el('v2print');
 if(!pr)return;
 /* 跟 print308 做法：紙放 #v2print（@media print 只出佢），暫時 @page 唔逼紙度，
    A4／Letter 都得；封面＋每頁圖加文字，逐頁唔切開 */
 pr.innerHTML='<div class="f363c-print"><h1>'+titleHTML(b)+'</h1>'
  +'<p class="f363c-pdate">'+T(U3.title)+' · '+esc(b.date||todayStr())+'</p>'
  +pages.map(function(pg,i){
    return '<div class="f363c-ppage">'+pageArt(b,pg.art,1,pg)
     +(pg.num?'<p class="sub">'+pg.num+' / '+b.len+'</p>':'')
     +(i?'<p class="f363c-ptext">'+T(pg.t)+'</p>':'')+'</div>';
   }).join('')+'</div>';
 var st=el('f363cpage');
 if(!st){st=document.createElement('style');st.id='f363cpage';
  st.textContent='@media print{@page{size:auto;margin:12mm}}';
  document.head.appendChild(st)}
 var clean=function(){var x=el('f363cpage');if(x)x.remove();
  try{window.removeEventListener('afterprint',clean)}catch(e){}};
 try{window.addEventListener('afterprint',clean)}catch(e){}
 setTimeout(clean,60000);
 setTimeout(function(){try{window.print()}catch(e){}},120);
}


/* ================= 第4步：形近字偵探（feat363d） =================
   人手揀 52 組形近字（初級 26／進階 26，每隻字 jsdom 核實喺 D 2,236，
   詞語優先用 D 字卡詞語），唔係自動亂配。字永遠係 HTML 文字渲染，
   AI 圖只有偵探場景／角色／放大鏡，零文字。兩種玩法溝埋一局八題：
   A 揀啱字入句（句子填空＋詞語＋聽讀音）；B 偵探搵唔同（兩隻大字
   並排，搵目標字）。答啱後兩隻字放大並排＋文字講明唔同之處——
   唔做假高亮（筆劃位置跟字體變，圈錯仲衰過唔圈）。唔同之處逐組
   人手寫、對過字形（唔肯定嘅用「睇清楚上面／下面」安全講法）。
   錯咗俾提示唔扣分；星經中央 AV259Earn（每題最多 1 粒、token 去重），
   每日封頂 30 滿星照玩——唔入賬、唔派假星、唔落完成旗標。
   圖 feat363d-img.json（5 張）；斷網／bundle 失敗文字版照玩。 */
var IMGD=null,IMGDLOAD=0,pendingD=[];
function loadImgD(cb){
 if(cb)pendingD.push(cb);
 if(IMGDLOAD===2){flushD();return}
 if(IMGDLOAD===1)return;
 IMGDLOAD=1;
 try{
  fetch('feat363d-img.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){IMGDLOAD=2;if(j&&typeof j==='object'&&!Array.isArray(j))IMGD=j;flushD()})
  .catch(function(){IMGDLOAD=2;flushD()});
 }catch(e){IMGDLOAD=2;flushD()}
}
function flushD(){var p=pendingD;pendingD=[];p.forEach(function(f){try{f()}catch(e){}})}
function imgD(id){return (IMGD&&typeof IMGD[id]==='string')?IMGD[id]:''}
var U4={
 title:['形近字偵探','形近字偵探','Character Detective'],
 sub:['兩隻字生得好似！拎起放大鏡，睇清楚邊一筆唔同。','兩個字長得好像！拿起放大鏡，看清楚哪一筆不同。','Two characters look alike! Use your magnifying glass and spot the different stroke.'],
 back:['返偵探俱樂部','回偵探俱樂部','Back to the clubhouse'],
 easy:['初級偵探','初級偵探','Junior Detective'],
 easyd:['人同入、大同太……常見字，每局八題。','人和入、大和太……常見字，每局八題。','Everyday characters that look alike. Eight cases a game.'],
 hard:['進階偵探','進階偵探','Senior Detective'],
 hardd:['末同未、買同賣……要睇得再仔細啲，每局八題。','末和未、買和賣……要慢慢看清楚，每局八題。','Trickier look-alikes — look very carefully. Eight cases a game.'],
 fill:['邊隻字啱放入句入面？','哪個字適合放進句子裡？','Which character belongs in the sentence?'],
 spot:['偵探要搵呢個詞入面唔見咗嗰隻字：','偵探要找這個詞裡不見了的那個字：','Find the missing character in this word:'],
 word:['詞語','詞語','Word'],
 hear:['聽下個詞','聽聽這個詞','Hear the word'],
 try:['唔緊要，拎放大鏡再睇清楚啲，或者聽多次個詞。','沒關係，用放大鏡再看清楚一點，或再聽一次這個詞。','No worries — look again with your magnifying glass, or hear the word once more.'],
 clue:['線索：','線索：','Clue: '],
 right:['破案喇！','破案了！','Case solved!'],
 diff:['唔同之處：','不同之處：','The difference: '],
 next:['下一件案','下一件案','Next case'],
 done:['八件案全部破晒，你係叻偵探！','八件案全部破了，你是厲害的偵探！','All eight cases solved — great detective work!'],
 again:['再玩一局','再玩一局','Play again'],
 got:['今次睇清楚嘅字：','這次看清楚的字：','Characters you cracked:'],
 star:['粒星星','顆星星','stars']
};
/* [級別 0初/1進, [字,詞,EN,例句], [字,詞,EN,例句], 唔同之處粵, 國, EN]
   例句書面語（粵國共用，逐句驗過 c2m 唔變）；句子一定有目標字、冇另一隻 */
var PAIRS363=[
[0,['人','人人','everyone','公園裡人人都在笑。'],['入','入口','entrance','超級市場的入口在那邊。'],
 '「人」左邊一撇去到最高；「入」就右邊嗰筆去到最高。','「人」左邊那一撇到最高；「入」是右邊那一筆到最高。','In 人 the left stroke reaches the top; in 入 the right stroke does.'],
[0,['大','大象','elephant','動物園裡有一隻大象。'],['太','太多','too many','盒子裡的餅乾太多了。'],
 '「太」下面多一點，「大」冇嗰一點。','「太」下面多一點，「大」沒有那一點。','太 has an extra dot underneath; 大 does not.'],
[0,['日','日出','sunrise','早上我們一起看日出。'],['目','目光','gaze','貓頭鷹的目光很銳利。'],
 '「日」中間得一橫；「目」中間有兩橫。','「日」中間只有一橫；「目」中間有兩橫。','日 has one line in the middle; 目 has two.'],
[0,['山','山頂','mountain top','山頂上有白雪。'],['出','出門','go out','我們穿好外套才出門。'],
 '「山」得一層；「出」上下有兩層。','「山」只有一層；「出」上下有兩層。','山 is one layer; 出 has two layers, top and bottom.'],
[0,['上','上面','on top','書在桌子上面。'],['下','下面','under','小貓在椅子下面。'],
 '「上」長嗰一橫喺下面；「下」長嗰一橫喺上面，仲有一點。','「上」長的那一橫在下面；「下」長的那一橫在上面，還有一點。','In 上 the long line is at the bottom; in 下 it is at the top, with a dot.'],
[0,['手','洗手','wash hands','吃飯前要洗手。'],['毛','毛筆','writing brush','爺爺用毛筆寫字。'],
 '睇最下面：「手」支豎直直落帶個鈎；「毛」下面彎彎哋向右。','看最下面：「手」的豎直直落下帶個鈎；「毛」下面彎彎的向右。','Look at the bottom: 手 ends in a straight hook; 毛 curves away to the right.'],
[0,['小','小心','be careful','過馬路要小心。'],['少','多少','how many','你有多少枝鉛筆？'],
 '「少」下面多一撇長長哋，「小」冇。','「少」下面多一撇長長的，「小」沒有。','少 has an extra long stroke at the bottom; 小 does not.'],
[0,['牛','牛奶','milk','早餐我喝牛奶。'],['生','生氣','angry','弟弟生氣了。'],
 '睇橫線：「牛」有兩橫，「生」有三橫。','看橫線：「牛」有兩橫，「生」有三橫。','Count the horizontal lines: 牛 has two, 生 has three.'],
[0,['田','田野','fields','田野裡有金黃的麥子。'],['由','自由','free','小鳥自由地飛。'],
 '「由」支豎喺上面出咗頭；「田」冇出頭。','「由」的豎在上面出了頭；「田」沒有出頭。','In 由 the vertical stroke pokes out at the top; in 田 it does not.'],
[0,['白','白色','white','雪是白色的。'],['百','一百','one hundred','盒子裡有一百顆星星貼紙。'],
 '「百」最上面多一橫。','「百」最上面多一橫。','百 has an extra line right at the top.'],
[0,['王','王子','prince','故事裡的王子很勇敢。'],['玉','玉石','jade','這塊玉石是綠色的。'],
 '「玉」右邊多一點，「王」冇。','「玉」右邊多一點，「王」沒有。','玉 has an extra dot on the right; 王 does not.'],
[0,['口','開口','open the mouth','小狗張開口喝水。'],['回','回家','go home','放學後我們回家。'],
 '「回」係一個大框包住一個小口；「口」得一個框。','「回」是一個大框包住一個小口；「口」只有一個框。','回 is a big box around a small box; 口 is just one box.'],
[0,['門','大門','front door','學校的大門開了。'],['問','問問題','ask a question','我想問老師一個問題。'],
 '「問」嘅門入面有個「口」；「門」入面係空嘅。','「問」的門裡面有個「口」；「門」裡面是空的。','問 has a 口 inside the door; 門 is empty inside.'],
[0,['朋','朋友','friend','我的朋友住在附近。'],['明','明天','tomorrow','明天我們去公園。'],
 '「朋」係兩個「月」並排；「明」左邊「日」、右邊「月」。','「朋」是兩個「月」並排；「明」左邊「日」、右邊「月」。','朋 is two moons side by side; 明 is sun plus moon.'],
[0,['左','左手','left hand','我用左手拿書。'],['右','右手','right hand','我用右手畫畫。'],
 '睇下面：「左」下面係「工」；「右」下面係「口」。','看下面：「左」下面是「工」；「右」下面是「口」。','Look below: 左 has 工 underneath; 右 has 口.'],
[0,['兩','兩個','two','我有兩個蘋果。'],['雨','下雨','raining','今天下雨了。'],
 '「雨」下面有四點雨點；「兩」入面冇四點。','「雨」下面有四點雨點；「兩」裡面沒有四點。','雨 has four raindrops underneath; 兩 does not.'],
[0,['子','孩子','child','孩子在雪地裡玩。'],['字','寫字','write characters','姐姐在紙上寫字。'],
 '「字」上面多個屋頂，冚住個「子」。','「字」上面多個屋頂，蓋住「子」。','字 has a roof on top of 子.'],
[0,['本','一本','one book','我看一本故事書。'],['木','木頭','wood','這張桌子是木頭做的。'],
 '「本」下面多一短橫，「木」冇。','「本」下面多一短橫，「木」沒有。','本 has an extra short line near the bottom; 木 does not.'],
[0,['早','早上','morning','早上太陽升起來。'],['草','草地','grass','小狗在草地上跑。'],
 '「草」上面有草頭；「早」冇。','「草」上面有草頭；「早」沒有。','草 has grass growing on top; 早 does not.'],
[0,['兔','兔子','rabbit','兔子愛吃紅蘿蔔。'],['免','免費','free of charge','在圖書館借書是免費的。'],
 '「兔」下面多一點，似兔仔條尾；「免」冇嗰一點。','「兔」下面多一點，像兔子的尾巴；「免」沒有那一點。','兔 has an extra dot below, like a tail; 免 does not.'],
[0,['他','他們','they (boys)','哥哥和弟弟來了，他們在公園玩。'],['她','她們','they (girls)','姐姐和妹妹來了，她們一起唱歌。'],
 '「他」左邊係人；「她」左邊係「女」。','「他」左邊是人；「她」左邊是「女」。','他 has a person on the left; 她 has 女.'],
[0,['池','水池','pond','水池裡有鴨子。'],['地','地方','place','公園是玩耍的好地方。'],
 '「池」左邊三點水，多數同水有關；「地」左邊係「土」。','「池」左邊三點水，多數和水有關；「地」左邊是「土」。','池 has water on the left; 地 has earth.'],
[0,['怕','害怕','afraid','小貓不害怕下雪。'],['拍','拍手','clap','我們一起拍手唱歌。'],
 '「怕」左邊係心；「拍」左邊係手，拍手要用手。','「怕」左邊是心；「拍」左邊是手，拍手要用手。','怕 has a heart on the left; 拍 has a hand.'],
[0,['冰','冰塊','ice cube','杯子裡有冰塊。'],['水','水杯','water cup','我用水杯喝茶。'],
 '「冰」左邊多兩點，凍到水都結冰。','「冰」左邊多兩點，冷得水都結冰。','冰 has two extra icy dots on the left of 水.'],
[0,['媽','媽媽','mum','媽媽煮了熱湯。'],['馬','馬車','horse cart','農場裡有一輛馬車。'],
 '「媽」左邊有「女」；「馬」冇。','「媽」左邊有「女」；「馬」沒有。','媽 has 女 on the left; 馬 does not.'],
[0,['爸','爸爸','dad','爸爸在門口鏟雪。'],['巴','巴士','bus','黃色的巴士來了。'],
 '「爸」上面多咗一部分，冚住個「巴」。','「爸」上面多了一部分，蓋住「巴」。','爸 has an extra part on top of 巴.'],
[1,['末','末尾','the end','故事的末尾很感人。'],['未','未來','future','未來的世界一定很精彩。'],
 '「末」上面嗰一橫長啲；「未」下面嗰一橫長啲。','「末」上面那一橫長一點；「未」下面那一橫長一點。','In 末 the top line is longer; in 未 the bottom line is longer.'],
[1,['買','買菜','buy groceries','媽媽去超市買菜。'],['賣','賣菜','sell vegetables','婆婆在市場賣菜。'],
 '「賣」最上面多咗一小部分；「買」冇。','「賣」最上面多了一小部分；「買」沒有。','賣 has an extra small part right at the top; 買 does not.'],
[1,['己','自己','myself','我自己穿外套。'],['已','已經','already','校車已經到了。'],
 '睇中間：「己」有個開口；「已」中間差唔多封埋。','看中間：「己」有個開口；「已」中間差不多封住了。','Look in the middle: 己 is open; 已 is nearly closed.'],
[1,['士','勇士','brave warrior','故事裡的勇士很勇敢。'],['土','泥土','soil','花園的泥土很鬆軟。'],
 '「士」上面一橫長、下面短；「土」啱啱相反。','「士」上面一橫長、下面短；「土」剛剛相反。','士 is long on top and short below; 土 is the other way round.'],
[1,['千','一千','one thousand','圖書館裡有一千本書。'],['午','中午','noon','中午我們一起吃飯。'],
 '「千」得一橫；「午」有兩橫。','「千」只有一橫；「午」有兩橫。','千 has one horizontal line; 午 has two.'],
[1,['見','見面','meet','我們在圖書館見面。'],['貝','貝殼','shell','湖邊有一隻貝殼。'],
 '睇下面：「見」下面有兩隻腳；「貝」下面係兩點。','看下面：「見」下面有兩隻腳；「貝」下面是兩點。','Look below: 見 has two feet; 貝 has two dots.'],
[1,['天','天空','sky','天空中有白雲。'],['夫','農夫','farmer','農夫在田裡工作。'],
 '「夫」支豎喺上面出咗頭；「天」冇出頭。','「夫」的豎在上面出了頭；「天」沒有出頭。','In 夫 the vertical stroke pokes out at the top; in 天 it does not.'],
[1,['坐','坐下','sit down','請在椅子上坐下。'],['座','座位','seat','這是我的座位。'],
 '「座」上面多個屋頂；「坐」冇。','「座」上面多個屋頂；「坐」沒有。','座 has a roof on top; 坐 does not.'],
[1,['弟','弟弟','little brother','弟弟在學騎單車。'],['第','第一','first','她第一個到學校。'],
 '「第」上面有竹頭；「弟」冇。','「第」上面有竹頭；「弟」沒有。','第 has bamboo on top; 弟 does not.'],
[1,['哥','哥哥','big brother','哥哥教我溜冰。'],['歌','歌聲','singing','鳥兒的歌聲真好聽。'],
 '「歌」右邊多咗一部分；「哥」冇。','「歌」右邊多了一部分；「哥」沒有。','歌 has an extra part on the right; 哥 does not.'],
[1,['跳','跳舞','dance','妹妹喜歡跳舞。'],['桃','桃子','peach','桃子又甜又多汁。'],
 '「跳」左邊係足，跳要用腳；「桃」左邊係「木」，桃喺樹上面生。','「跳」左邊是足，跳要用腳；「桃」左邊是「木」，桃在樹上生。','跳 has a foot on the left; 桃 has a tree.'],
[1,['喝','喝水','drink water','運動後要喝水。'],['渴','口渴','thirsty','跑完步，我覺得很口渴。'],
 '「喝」左邊係「口」；「渴」左邊三點水，多數同水有關。','「喝」左邊是「口」；「渴」左邊三點水，多數和水有關。','喝 has a mouth on the left; 渴 has water.'],
[1,['河','小河','river','小河的水很清。'],['何','如何','how','你知道如何綁鞋帶嗎？'],
 '「河」左邊三點水；「何」左邊係人。','「河」左邊三點水；「何」左邊是人。','河 has water on the left; 何 has a person.'],
[1,['晴','晴天','sunny day','晴天我們去野餐。'],['睛','眼睛','eyes','她的眼睛很大。'],
 '「晴」左邊係「日」，同天氣有關；「睛」左邊係「目」，同眼睛有關。','「晴」左邊是「日」，和天氣有關；「睛」左邊是「目」，和眼睛有關。','晴 has the sun on the left; 睛 has an eye.'],
[1,['清','清水','clear water','湖裡的清水很乾淨。'],['請','請問','excuse me','請問圖書館在哪裡？'],
 '「清」左邊三點水；「請」左邊係「言」，多數同講嘢有關。','「清」左邊三點水；「請」左邊是「言」，多數和說話有關。','清 has water on the left; 請 has speech.'],
[1,['園','公園','park','公園裡有楓樹。'],['圓','圓圓','round','月亮圓圓的。'],
 '兩個都係大框，睇清楚框入面嗰部分，完全唔同。','兩個都是大框，看清楚框裡面那部分，完全不同。','Both are big boxes — look carefully inside the box.'],
[1,['近','附近','nearby','學校附近有公園。'],['進','進來','come in','請進來坐。'],
 '兩個下面都係行路嗰部分，睇清楚上面嗰部分。','兩個下面都是走路那部分，看清楚上面那部分。','Both have the walking part below — look carefully at the top.'],
[1,['遠','遠方','far away','遠方有雪山。'],['運','運動','sport','運動令身體健康。'],
 '兩個下面都係行路嗰部分，睇清楚上面嗰部分。','兩個下面都是走路那部分，看清楚上面那部分。','Both have the walking part below — look carefully at the top.'],
[1,['歡','喜歡','like','我喜歡下雪天。'],['觀','觀看','watch','我們觀看冰球比賽。'],
 '左邊一樣，睇右邊：「歡」右邊同「歌」右邊一樣；「觀」右邊係「見」。','左邊相同，看右邊：「歡」右邊和「歌」右邊相同；「觀」右邊是「見」。','The left sides match — look right: 觀 ends with 見.'],
[1,['課','上課','in class','上課時我們讀故事。'],['棵','一棵','one tree','公園裡有一棵楓樹。'],
 '「課」左邊係「言」，多數同講嘢有關；「棵」左邊係「木」。','「課」左邊是「言」，多數和說話有關；「棵」左邊是「木」。','課 has speech on the left; 棵 has a tree.'],
[1,['跑','跑步','running','早上我去跑步。'],['抱','擁抱','hug','妹妹擁抱洋娃娃。'],
 '「跑」左邊係足，跑要用腳；「抱」左邊係手，抱要用手。','「跑」左邊是足，跑要用腳；「抱」左邊是手，抱要用手。','跑 has a foot on the left; 抱 has a hand.'],
[1,['菜','青菜','greens','晚餐有青菜和魚。'],['採','採蘋果','pick apples','秋天我們去果園採蘋果。'],
 '「菜」上面有草頭；「採」左邊係手，採要用手摘。','「菜」上面有草頭；「採」左邊是手，採要用手摘。','菜 has grass on top; 採 has a hand on the left.'],
[1,['鳥','小鳥','bird','小鳥在樹上唱歌。'],['島','小島','island','湖中間有一個小島。'],
 '「島」下面有座「山」；「鳥」下面係四點。','「島」下面有座「山」；「鳥」下面是四點。','島 has a mountain underneath; 鳥 has four dots.'],
[1,['羊','小羊','lamb','小羊在草地上吃草。'],['洋','海洋','ocean','海洋裡有鯨魚。'],
 '「洋」左邊三點水，多數同水有關；「羊」冇。','「洋」左邊三點水，多數和水有關；「羊」沒有。','洋 has water on the left; 羊 does not.'],
[1,['魚','金魚','goldfish','缸裡有金魚。'],['漁','漁夫','fisherman','漁夫在湖上工作。'],
 '「漁」左邊三點水；「魚」冇。','「漁」左邊三點水；「魚」沒有。','漁 has water on the left; 魚 does not.'],
[1,['雪','雪人','snowman','我們堆了一個雪人。'],['雲','白雲','white cloud','天上有白雲。'],
 '兩個上面都係「雨」，睇清楚下面嗰部分。','兩個上面都是「雨」，看清楚下面那部分。','Both start with 雨 on top — look carefully below.']
];
var DG=null; /* 而家玩緊嗰局偵探 */
function detectivePage(){
 var p=prof();if(!p)return;
 var s=store(p);if(!s.detective||typeof s.detective!=='object')s.detective={};
 var h='<div class="bar"><button class="btn l" onclick="show(\'home\')">← '+T(UI.home)+'</button>'
  +'<button class="btn l" onclick="FEAT363.station(\'school\')">'+T(byId('school').n)+'</button></div>'
  +'<h2 class="f363-h">'+T(U4.title)+'</h2><p class="sub">'+T(U4.sub)+'</p>'
  +(imgD('hero')?'<div class="f363-scene"><img src="'+imgD('hero')+'" alt="'+esc(eb()===2?U4.title[2]:zh(U4.title))+'"></div>':'')
  +'<div class="f363b-cards">';
 [[0,'easy',U4.easy,U4.easyd],[1,'hard',U4.hard,U4.hardd]].forEach(function(c){
  var u=imgD(c[1]);
  h+='<div class="f363b-card f363d-card">'+(u?'<button type="button" class="f363-imgbtn" data-f363imgact="detective:'+c[0]+'" onclick="FEAT363.detectiveStart('+c[0]+')" aria-label="'+esc((eb()===2?c[2][2]:zh(c[2]))+' · '+(eb()===2?UI.go[2]:zh(UI.go)))+'"><img src="'+u+'" alt=""></button>':'')
   +'<b>'+T(c[2])+(s.detective[c[0]]?' <span class="f363-tag f363-tag2">★</span>':'')+'</b>'
   +'<small>'+T(c[3])+'</small>'
   +'<button class="btn g f363c-big" data-f363d-lvl="'+c[0]+'" onclick="FEAT363.detectiveStart('+c[0]+')">'+T(UI.go)+'</button></div>';
 });
 showPage(h+'</div>');
}
function startDetective(lvl){
 if(!prof())return;
 var pool=shuffle(PAIRS363.filter(function(p){return p[0]===lvl})).slice(0,8);
 /* 一局八題隨機唔重複組：四題填空＋四題搵唔同，再洗牌 */
 var types=shuffle(['fill','fill','fill','fill','spot','spot','spot','spot']);
 DG={lvl:lvl,i:0,lock:0,wrong:0,earned:0,fullHit:0,done:[],
  qs:pool.map(function(p,i){return {p:p,ti:Math.floor(Math.random()*2),
   type:types[i],order:shuffle([0,1])}})};
 renderDetective('');
}
function blankOf(text,c){ /* 目標字全部變空格（媽媽嗰類兩隻一樣都空） */
 return esc(text).split(esc(c)).join('<span class="f363d-blank">？</span>');
}
function renderDetective(feedback){
 var q=DG.qs[DG.i],t=q.p[1+q.ti];
 var dots=DG.qs.map(function(x,i){
  return '<span class="f363b-dot'+(i<DG.i||(i===DG.i&&DG.lock)?' f363b-doton':'')+'"></span>'}).join('');
 var h='<div class="bar"><button class="btn l" onclick="FEAT363.detective()">← '+T(U4.back)+'</button></div>'
  +'<h2 class="f363-h">'+T(DG.lvl?U4.hard:U4.easy)+' <span class="f363b-dots">'+dots+'</span></h2>'
  +(imgD('tools')?'<div class="f363b-banner f363d-banner"><img src="'+imgD('tools')+'" alt=""></div>':'');
 if(q.type==='fill'){
  h+='<p class="f363b-task">'+T(U4.fill)+'</p>'
   +'<p class="f363d-sentence" id="f363dsentence">'+blankOf(t[3],t[0])+'</p>'
   +'<p class="f363d-word">'+T(U4.word)+'：<b>'+blankOf(t[1],t[0])+'</b>'
   +(eb()>0?' <small>('+esc(t[2])+')</small>':'')+'</p>';
 }else{
  h+='<p class="f363b-task">'+T(U4.spot)+'</p>'
   +'<p class="f363d-sentence" id="f363dsentence">'+blankOf(t[1],t[0])
   +(eb()>0?' <small class="f363d-en">('+esc(t[2])+')</small>':'')+'</p>';
 }
 h+='<p><button class="btn l" onclick="FEAT363.detectiveSay()">🔊 '+T(U4.hear)+'</button></p>'
  +'<div class="f363b-msg" id="f363dmsg">'+(feedback||'')+'</div>'
  +'<div class="f363d-opts">'
  +q.order.map(function(k){
     var c=q.p[1+k][0];
     return '<button class="f363d-opt'+(DG.lock&&k===q.ti?' f363d-win':'')+'" data-f363d="'+esc(c)+'"'
      +(DG.lock?' disabled':'')+' onclick="FEAT363.detectivePick(\''+c+'\',this)">'+esc(c)+'</button>';
    }).join('')
  +'</div><div id="f363dreveal"></div>';
 showPage(h);
}
function detectiveSay(){ /* 讀音係線索本身：EB2 都讀中文詞（中央 say 跟粵／國） */
 if(!DG)return;
 try{var _t=DG.qs[DG.i].p[1+DG.qs[DG.i].ti];if(typeof say==='function')say(window.ZZ375?ZZ375.choose(_t[0],_t[1]):_t[1])}catch(e){}
}
function pickDetective(c,btn){
 if(!DG||DG.lock)return;
 var q=DG.qs[DG.i],t=q.p[1+q.ti],msg=el('f363dmsg');
 if(c!==t[0]){ /* 錯：唔扣分；第一次叫佢再睇／再聽，第二次先俾唔同之處線索 */
  DG.wrong++;
  try{if(typeof sfx==='function')sfx('no')}catch(e){}
  if(btn){btn.classList.add('f363b-no');setTimeout(function(){try{btn.classList.remove('f363b-no')}catch(e){}},600)}
  if(msg)msg.innerHTML='<span class="f363b-hint">'+T(U4.try)
   +(DG.wrong>=2?' '+T(U4.clue)+T([q.p[3],q.p[4],q.p[5]]):'')+'</span>';
  return;
 }
 DG.lock=1;DG.done.push(q.p);
 var got=false;
 try{
  if(window.AV259Full&&window.AV259Full()){ /* 滿星照玩：唔呼叫入賬、唔燒 token、冇假星 */
   DG.fullHit=1;if(window.AV259CapNotice)window.AV259CapNotice(false);
  }else{
   var p=prof();
   got=!!(window.AV259Earn&&window.AV259Earn('f363d:'+(p?p.id:'p')+':'+todayStr()+':'+DG.lvl+':'+q.p[1][0]+q.p[2][0]+':'+q.type));
  }
 }catch(e){}
 if(got)DG.earned++;
 try{if(typeof sfx==='function')sfx('ok')}catch(e){}
 try{if(btn&&typeof burst==='function')burst(btn,8)}catch(e){}
 try{if(typeof say==='function')say(t[1])}catch(e){}
 var last=DG.i>=DG.qs.length-1;
 renderDetective('<span class="f363b-ok">✓ '+T(U4.right)+' <b>'+esc(t[1])+'</b>'
  +(got?' <span class="f363b-star">+1 ★</span>':'')+'</span>');
 /* 兩隻字放大並排＋文字講明唔同之處（唔圈假高亮：筆劃位置跟字體變） */
 var r=el('f363dreveal');
 if(r)r.innerHTML='<div class="f363d-reveal"><div class="f363d-pair">'
  +[0,1].map(function(k){var x=q.p[1+k];
     return '<span class="f363d-big'+(k===q.ti?' f363d-win':'')+'"><b>'+esc(x[0])+'</b><small>'+esc(x[1])
      +(eb()>0?' · '+esc(x[2]):'')+'</small></span>'}).join('')
  +'</div><p class="f363d-diff">'+T(U4.diff)+T([q.p[3],q.p[4],q.p[5]])+'</p>'
  +'<p class="f363d-full">'+esc(t[3])+'</p>'
  +'<button class="btn g f363c-big" id="f363dnext" onclick="FEAT363.detectiveNext()">'
  +(last?T(U4.done):T(U4.next))+' →</button></div>';
}
function nextDetective(){
 if(!DG)return;
 if(DG.i>=DG.qs.length-1){finishDetective();return}
 DG.i++;DG.lock=0;DG.wrong=0;renderDetective('');
}
function finishDetective(){
 var p=prof();
 if(p&&!DG.fullHit){ /* 滿星嗰局唔落完成旗標 */
  var s=store(p);if(!s.detective||typeof s.detective!=='object')s.detective={};
  s.detective[DG.lvl]=todayStr();s.did.school=1;s.vis.school=1;save();
 }
 try{if(typeof sfx==='function')sfx('win')}catch(e){}
 var h='<div class="bar"><button class="btn l" onclick="FEAT363.detective()">← '+T(U4.back)+'</button></div>'
  +(imgD('win')?'<div class="f363-scene"><img src="'+imgD('win')+'" alt=""></div>':'')
  +'<div class="f363b-fin">'+avatarHTML(110)
  +'<h2 class="f363-h">'+T(U4.done)+'</h2>'
  +'<p class="f363-desc">'+T(DG.lvl?U4.hard:U4.easy)
  +(DG.earned?' · <span class="f363b-star">+'+DG.earned+' ★</span> '+T(U4.star):'')+'</p>'
  +'<p class="sub">'+T(U4.got)+'</p><div class="f363d-got">'
  +DG.done.map(function(x){return '<span class="f363d-gotitem"><b>'+esc(x[1][0])+'</b><i>·</i><b>'+esc(x[2][0])+'</b></span>'}).join('')
  +'</div><div class="f363c-nav f363d-nav">'
  +'<button class="btn g f363c-big" onclick="FEAT363.detectiveStart('+DG.lvl+')">'+T(U4.again)+'</button>'
  +'<button class="btn" onclick="FEAT363.detective()">'+T(U4.back)+'</button>'
  +'<button class="btn l" onclick="show(\'home\')">'+T(UI.home)+'</button>'
  +'</div></div>';
 showPage(h);
}

window.FEAT363={
 map:function(){loadImg(function(){mapPage()});if(IMGLOAD!==2)mapPage()},
 station:function(id){stationPage(id)},
 say:function(id){
  var st=byId(id);
  try{
   if(eb()===2){if(typeof spk==='function')spk(st.n[2]+'. '+st.d[2],'en')}
   else if(typeof say==='function')say(zh(st.n)+'。'+zh(st.d));
  }catch(e){}
 },
 act:function(sid,aid){
  var p=prof();
  if(p){var s=store(p);s.cur=sid;s.vis[sid]=1;s.did[sid]=1;save()} /* 貼紙：做過就貼，唔計分唔派星 */
  var before=snapshot(),ok=false;
  try{ok=!!(ACT[aid]&&ACT[aid]())}catch(e){ok=false}
  if(!ok||snapshot()===before){
   /* 入口唔喺度／冇嘢發生（例：今日課堂冇步驟）→ 最接近嘅現有頁，唔白頁唔死企 */
   try{if(typeof startQuiz==='function'&&aid!=='quiz'){startQuiz();return}}catch(e){}
   try{if(window.NW&&NW.hub){NW.hub();return}}catch(e){}
   stationPage(sid);
  }
 },
 missions:function(){loadImgB(function(){missionsPage()});if(IMGBLOAD!==2)missionsPage()},
 mission:function(k,mode){loadImgB(function(){startMission(k,mode)})},
 pick:pickItem,next:nextStep,sayTask:sayTask,
 storybook:function(){shelfPage();loadStory366()},
 detective:function(){loadImgD(function(){detectivePage()});if(IMGDLOAD!==2)detectivePage()},
 makeBook:function(){if(!prof())return;var n380=data380().length>0;
  SB={step:0,b:{open:n380?[0,4,5,7][Math.floor(Math.random()*4)]:Math.floor(Math.random()*OPENINGS.length),date:todayStr(),ch:todayChar()},page:0,draft:1,msg:''};
  if(n380)SB.flow380=['len','hero','place','friend','act','method'];
  stepPage();loadStory366()},
 pickBack380:function(){if(!SB||!SB.flow380||!SB.step)return;SB.step--;stepPage()},
 pickCard:function(id){if(!SB||SB.step==null)return;
  if(SB.flow380)return pickCard380(id);
  SB.b[STEPS[SB.step][0]]=id;
  try{if(typeof sfx==='function')sfx('ok')}catch(e){}
  SB.step++;
  if(SB.step<STEPS.length){stepPage();return}
  SB.step=null;SB.page=0;SB.draft=1;
  try{if(typeof sfx==='function')sfx('win')}catch(e){}
  readerPage()},
 readBook:function(i){var p=prof();if(!p)return;var b=booksOf(p)[i];if(!b)return;
  SB={b:b,page:0,draft:0,step:null,msg:'',idx:i};readerPage();loadStory366()},
 turnPage:function(n){if(!SB)return;bkStop(true);SB.page+=n;SB.msg='';readerPage()},
 sayPage:function(){if(!SB)return;bkStop(false);sayText(bookPages(SB.b)[SB.page].t)},
 sayBook:function(){if(!SB||!SB.b)return;bkStart()},
 saveBook:function(){var p=prof();if(!p||!SB||!SB.draft)return;
  var books=booksOf(p);
  if(books.length>=30){SB.msg=T(U3.full);readerPage();return}
  books.unshift(SB.b);store(p).books=books;store(p).did.library=1;store(p).vis.library=1;save();
  SB.draft=0;SB.msg=T(U3.saved);readerPage()},
 delBook:function(i){var p=prof();if(!p)return;var b=booksOf(p)[i];if(!b)return;storyView366='del';
  showPage('<div class="bar"><button class="btn l" onclick="FEAT363.storybook()">\u2190 '+T(U3.back)+'</button></div>'
   +'<h2 class="f363-h">'+titleHTML(b)+'</h2>'+pageArt(b,'cover',1)
   +'<p class="f363c-text">'+T(U3.delq)+'</p><div class="f363c-nav">'
   +'<button class="btn" id="f363cdelyes" onclick="FEAT363.delBookYes('+i+')">'+T(U3.yes)+'</button>'
   +'<button class="btn g" onclick="FEAT363.storybook()">'+T(U3.no)+'</button></div>')},
 delBookYes:function(i){var p=prof();if(!p)return;var books=booksOf(p);
  if(i>=0&&i<books.length)books.splice(i,1);store(p).books=books;save();shelfPage()},
 renameBook:function(){if(!SB||!SB.b||SB.step!=null)return;RN={b:SB.b,back:'reader'};renamePage()},
 renameShelf:function(i){var p=prof();if(!p)return;var b=booksOf(p)[i];if(!b)return;
  RN={b:b,back:'shelf'};renamePage()},
 renameYes:function(){if(!RN||!RN.b)return;
  var i=el('f363ctitle'),v=i?String(i.value||'').trim():'';
  if(!v){renamePage(T(U3.emptyname),'');return}
  if(v.length>20){renamePage(T(U3.toolong),v);return}
  /* 寫返預設名（任何語言）就當冇自訂，轉語言照跟預設走 */
  if(defaultTitle(RN.b).indexOf(v)>=0)delete RN.b.title;else RN.b.title=v;
  renamePersist();renameDone(T(U3.renamed))},
 renameDefault:function(){if(!RN||!RN.b)return;delete RN.b.title;renamePersist();renameDone(T(U3.renamed))},
 renameCancel:function(){renameDone('')},
 printBook:printBook,
 detectiveStart:function(l){loadImgD(function(){startDetective(l?1:0)})},
 detectivePick:pickDetective,detectiveNext:nextDetective,detectiveSay:detectiveSay,
 render:renderTile,
 _test:{ST:ST,UI:UI,ACT:ACT,img:img,loadImg:loadImg,store:store,U2:U2,MISSIONS:MISSIONS,imgB:imgB,loadImgB:loadImgB,game:function(){return G},taskText:taskText,U3:U3,HEROES:HEROES,PLACES:PLACES,FRIENDS:FRIENDS,OPENINGS:OPENINGS,EVENTS:EVENTS,ENDINGS:ENDINGS,bookPages:bookPages,bookTitle:bookTitle,booksOf:booksOf,imgC:imgC,loadImgC:loadImgC,imgC2:imgC2,loadImgC2:loadImgC2,img367:img367,loadImg367:loadImg367,todayChar:todayChar,imgS:imgS,placeImg:placeImg,cardImg:cardImg,pageArt:pageArt,defaultTitle:defaultTitle,customTitle:customTitle,titleHTML:titleHTML,sb:function(){return SB},U4:U4,PAIRS363:PAIRS363,imgD:imgD,loadImgD:loadImgD,dg:function(){return DG},U380:U380,CLUE380:CLUE380,ABILITY380:ABILITY380,FRIEND_PLACES380:FRIEND_PLACES380,data380:data380,event380:event380,friends380:friends380,acts380:acts380,places380:places380,flow380:flow380,bookPages380:bookPages380,img380:img380}
};
/* ---- 主頁入口（地圖縮圖，唔係 emoji 圖） ---- */
function tileHTML(){
 var u=img('map');
 return '<button class="f363-tile" onclick="FEAT363.map()">'
  +(u?'<img src="'+u+'" alt="">':'')
  +'<span class="f363-tiletx"><b>'+T(UI.title)+'</b><small>'+T(UI.sub)+'</small></span>'
  +'<span class="f363-gobtn">'+T(UI.go)+'</span></button>';
}
function tile2HTML(){ /* 縮圖用已載入嘅唐人街站圖，主頁唔使多載一個 bundle */
 var u=img('chinatown');
 return '<button class="f363-tile f363b-tile" onclick="FEAT363.missions()">'
  +(u?'<img src="'+u+'" alt="">':'')
  +'<span class="f363-tiletx"><b>'+T(U2.title)+'</b><small>'+T(U2.sub)+'</small></span>'
  +'<span class="f363-gobtn">'+T(UI.go)+'</span></button>';
}
function tile3HTML(){
 var u=imgC('bookcover')||img('library');
 return '<button class="f363-tile f363c-tile" onclick="FEAT363.storybook()">'
  +(u?'<img src="'+u+'" alt="">':'')
  +'<span class="f363-tiletx"><b>'+T(U3.title)+'</b><small>'+T(U3.sub)+'</small></span>'
  +'<span class="f363-gobtn">'+T(UI.go)+'</span></button>';
}
function tile4HTML(){
 var u=imgD('hero')||img('school');
 return '<button class="f363-tile f363d-tile" onclick="FEAT363.detective()">'
  +(u?'<img src="'+u+'" alt="">':'')
  +'<span class="f363-tiletx"><b>'+T(U4.title)+'</b><small>'+T(U4.sub)+'</small></span>'
  +'<span class="f363-gobtn">'+T(UI.go)+'</span></button>';
}
function renderTile(){
 try{
  if(!chosen())return;
  var anchor=el('ms308tile')||el('v267tile')||el('due');if(!anchor||!anchor.parentNode)return;
  var t=el('f363tile');
  if(!t){t=document.createElement('div');t.id='f363tile';
   anchor.parentNode.insertBefore(t,anchor.nextSibling)}
  t.innerHTML=tileHTML();
  var t2=el('f363btile');
  if(!t2){t2=document.createElement('div');t2.id='f363btile';
   t.parentNode.insertBefore(t2,t.nextSibling)}
  t2.innerHTML=tile2HTML();
  var t3=el('f363ctile');
  if(!t3){t3=document.createElement('div');t3.id='f363ctile';
   t2.parentNode.insertBefore(t3,t2.nextSibling)}
  t3.innerHTML=tile3HTML();
  var t4=el('f363dtile');
  if(!t4){t4=document.createElement('div');t4.id='f363dtile';
   t3.parentNode.insertBefore(t4,t3.nextSibling)}
  t4.innerHTML=tile4HTML();
  if(IMGLOAD!==2)loadImg(function(){var x=el('f363tile');if(x)x.innerHTML=tileHTML();
   var y=el('f363btile');if(y)y.innerHTML=tile2HTML();
   var z=el('f363ctile');if(z)z.innerHTML=tile3HTML()});
  if(IMGCLOAD!==2)loadImgC(function(){var z=el('f363ctile');if(z)z.innerHTML=tile3HTML()});
  if(IMGDLOAD!==2)loadImgD(function(){var q=el('f363dtile');if(q)q.innerHTML=tile4HTML()});
 }catch(e){}
}
try{
 var _draw=window.draw;
 if(typeof _draw==='function'&&!_draw._feat363){
  var _w=function(){var r=_draw.apply(this,arguments);renderTile();return r};
  _w._feat363=true;window.draw=_w;
 }
}catch(e){}
try{
 var _t=window.togEB;
 if(typeof _t==='function'&&!_t._feat363){
  var _tw=function(){var r=_t.apply(this,arguments);
   try{if(el('f363tile'))renderTile()}catch(e){}
   return r};
  _tw._feat363=true;window.togEB=_tw;
 }
}catch(e){}
try{
 var st=document.createElement('style');
 st.textContent=
  '.f363-tile{display:flex;align-items:center;gap:12px;width:100%;text-align:left;cursor:pointer;'
 +'background:linear-gradient(135deg,#e3f2fd,#cde8c2);border:2px solid #7fb069;border-radius:18px;'
 +'padding:10px 14px;margin:10px 0;box-shadow:0 3px 10px rgba(70,120,80,.20);font:inherit}'
 +'.f363-tile img{width:118px;height:79px;object-fit:cover;border-radius:12px;flex:0 0 auto}'
 +'.f363-tiletx{flex:1;display:flex;flex-direction:column;gap:2px}'
 +'.f363-tiletx b{font-size:19px}'
 +'.f363-tiletx small{font-size:13px;color:#4a5a44}'
 +'.f363-gobtn{background:#2e7d32;color:#fff;font-weight:800;border-radius:999px;padding:8px 14px;white-space:nowrap}'
 +'.f363-h{margin:6px 0 4px}'
 +'.f363-map{position:relative;border-radius:18px;overflow:hidden;box-shadow:0 4px 16px rgba(60,90,60,.25);margin:8px 0}'
 +'.f363-mapimg{display:block;width:100%;height:auto}'
 +'.f363-node{position:absolute;transform:translate(-50%,-50%);width:17%;max-width:118px;min-width:64px;'
 +'border:3px solid #fff;border-radius:16px;padding:0;overflow:hidden;cursor:pointer;background:#fff;'
 +'box-shadow:0 3px 10px rgba(0,0,0,.30);font:inherit;line-height:1.15}'
 +'.f363-node img{display:block;width:100%;height:52px;object-fit:cover}'
 +'.f363-nname{display:block;font-size:14px;font-weight:800;padding:3px 2px;background:#fff}'
 +'.f363-cur{border-color:#e2603f;box-shadow:0 0 0 3px #e2603f,0 3px 10px rgba(0,0,0,.30)}'
 +'.f363-star{position:absolute;top:2px;right:4px;background:#ffb300;color:#fff;border-radius:50%;'
 +'width:22px;height:22px;line-height:22px;font-size:13px;font-weight:900}'
 +'.f363-star2{background:#7fb069}'
 +'.f363-me{position:absolute;transform:translate(18%,-108%);pointer-events:none;z-index:3;'
 +'filter:drop-shadow(0 3px 5px rgba(0,0,0,.35))}'
 +'.f363-mebelow{transform:translate(18%,14%)}'
 +'.f363-av{border:3px solid #fff;border-radius:18px;overflow:hidden;background:#fdf3dc}'
 +'.f363-av>img{display:block;width:100%;height:100%;object-fit:cover}'
 +'.f363-scene{position:relative;border-radius:18px;overflow:hidden;box-shadow:0 4px 16px rgba(60,90,60,.25);margin:8px 0}'
 +'.f363-scene>img{display:block;width:100%;height:auto}'
 +'.f363-me2{position:absolute;left:10px;bottom:10px;pointer-events:none;filter:drop-shadow(0 3px 5px rgba(0,0,0,.35))}'
 +'.f363-desc{font-size:18px;line-height:1.6;font-weight:600}'
 +'.f363-tag{background:#e7f4df;color:#3d6b34;font-size:12px;font-weight:800;border-radius:999px;padding:2px 9px;vertical-align:3px}'
 +'.f363-tag2{background:#fff3cd;color:#8a6100}'
 +'.f363-list{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 70px}'
 +'.f363-big{font-size:18px;padding:14px 18px}'
 +'.f363-acts{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0 80px}'
 +'.f363-act{font-size:18px;padding:14px 20px}'
+'.f363b-tile{background:linear-gradient(135deg,#fde8e0,#fbe3b9);border-color:#d97b4f}'
  +'.f363-imgbtn{display:block;width:100%;padding:0;border:0;background:none;cursor:pointer;font:inherit;-webkit-tap-highlight-color:transparent}'
 +'.f363-imgbtn:focus-visible{outline:3px solid #e07a2f;outline-offset:-3px}'
+'.f363b-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px;margin:10px 0 80px}'
 +'.f363b-card{background:#fff8ee;border:2px solid #e8c39a;border-radius:18px;padding:10px;display:flex;flex-direction:column;gap:6px;box-shadow:0 3px 10px rgba(140,90,40,.15)}'
 +'.f363b-card img{width:100%;height:150px;object-fit:cover;border-radius:12px}'
 +'.f363b-card b{font-size:19px}.f363b-card small{font-size:14px;color:#6b5a44;line-height:1.5;flex:1}'
 +'.f363b-modes{display:flex;gap:8px;flex-wrap:wrap}'
 +'.f363b-banner{border-radius:16px;overflow:hidden;margin:6px 0;box-shadow:0 3px 12px rgba(140,90,40,.20)}'
 +'.f363b-banner img{display:block;width:100%;height:150px;object-fit:cover}'
 +'.f363b-dots{vertical-align:4px}.f363b-dot{display:inline-block;width:13px;height:13px;border-radius:50%;background:#e3d5c0;margin:0 2px}'
 +'.f363b-doton{background:#ffb300}'
 +'.f363b-list{background:#fffdf4;border:2px dashed #d9b26a;border-radius:14px;padding:8px 12px;margin:8px 0;display:flex;flex-wrap:wrap;gap:8px;align-items:center}'
 +'.f363b-chip{background:#fdeeda;border-radius:999px;padding:4px 14px;font-size:18px;font-weight:800}'
 +'.f363b-chipdone{background:#ddefd2;color:#3d6b34;text-decoration:line-through}'
 +'.f363b-task{font-size:20px;font-weight:800;line-height:1.6;margin:8px 0 2px}'
 +'.f363b-say{font-size:14px;vertical-align:2px}'
 +'.f363b-msg{min-height:44px;font-size:17px;margin:4px 0}'
 +'.f363b-hint{color:#8a5a00;font-weight:700}.f363b-ok{color:#2e7d32;font-weight:800;font-size:19px}'
 +'.f363b-star{color:#e08a00;font-weight:900}'
 +'.f363b-board{border-radius:18px;padding:12px;margin:6px 0 84px;box-shadow:0 4px 16px rgba(120,80,40,.22)}'
 +'.f363b-menu{background:linear-gradient(180deg,#7b2418,#96281b)}'
 +'.f363b-market{background:linear-gradient(180deg,#8a5a33,#a06a3c)}'
 +'.f363b-books{background:linear-gradient(180deg,#5d4037,#795548)}'
 +'.f363b-head{color:#ffe9b8;font-size:21px;font-weight:900;text-align:center;letter-spacing:4px;margin:2px 0 12px}'
 +'.f363b-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(138px,1fr));gap:10px}'
 +'.f363b-item{position:relative;background:#fff8ec;border:3px solid #e8c39a;border-radius:14px;padding:8px 6px;cursor:pointer;font:inherit;display:flex;flex-direction:column;align-items:center;gap:5px;min-height:64px;justify-content:center}'
 +'.f363b-item img{width:100%;height:104px;object-fit:cover;border-radius:10px}'
 +'.f363b-word{font-size:22px;font-weight:900;letter-spacing:2px}'
 +'.f363b-found{opacity:.62;border-color:#7fb069;background:#eaf5e2}'
 +'.f363b-tick{position:absolute;top:4px;right:6px;background:#2e7d32;color:#fff;border-radius:50%;width:24px;height:24px;line-height:24px;font-weight:900}'
 +'.f363b-no{animation:f363bshake .45s;border-color:#e0a100}'
 +'.f363b-glow{box-shadow:0 0 0 4px #ffcf4d,0 0 18px #ffcf4d}'
 +'.f363b-spine{color:#fff;border-color:rgba(255,255,255,.55);min-height:170px}'
 +'.f363b-spine .f363b-word{writing-mode:vertical-rl;font-size:24px;letter-spacing:5px;text-shadow:0 1px 2px rgba(0,0,0,.4)}'
 +'.f363b-fin{text-align:center}.f363b-fin .f363-av{margin:8px auto}'
 +'.f363b-got{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:8px 0 14px}'
 +'.f363b-gotitem{display:flex;flex-direction:column;align-items:center;gap:3px;background:#fff8ec;border:2px solid #e8c39a;border-radius:14px;padding:7px}'
 +'.f363b-gotitem img{width:92px;height:80px;object-fit:cover;border-radius:9px}'

 +'.f363c-tile{background:linear-gradient(135deg,#e8e3fb,#fde8f0);border-color:#9b8cd9}'
 +'.f363c-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:12px;margin:10px 0 84px}'
 +'.f363c-card{background:#fff8ec;border:3px solid #d9c8f0;border-radius:18px;padding:8px;cursor:pointer;font:inherit;display:flex;flex-direction:column;align-items:center;gap:6px;box-shadow:0 3px 10px rgba(110,90,170,.16)}'
 +'.f363c-card img{width:100%;height:150px;object-fit:cover;border-radius:12px}'
 +'.f363c-card b{font-size:19px}'
 +'.f363c-mecard{height:150px;display:flex;align-items:center}'
 +'.f363c-art{position:relative;border-radius:18px;overflow:hidden;box-shadow:0 4px 16px rgba(110,90,170,.25);margin:8px 0;background:#fdf3dc}'
 +'.f363c-art>img{display:block;width:100%;max-height:520px;object-fit:contain}'
 +'.f363c-o1{position:absolute;left:10px;bottom:10px;pointer-events:none;filter:drop-shadow(0 3px 6px rgba(0,0,0,.35))}'
 +'.f363c-o2{position:absolute;right:10px;bottom:10px;pointer-events:none;filter:drop-shadow(0 3px 6px rgba(0,0,0,.35))}'
 +'.f363c-oc{position:absolute;left:50%;transform:translateX(-50%);bottom:10px;pointer-events:none;filter:drop-shadow(0 3px 6px rgba(0,0,0,.35))}'
 +'.f363c-stk{border:3px solid #fff;border-radius:18px;overflow:hidden;background:#fdf3dc}'
 +'.f363c-stk img{display:block;width:100%;height:auto}'
 +'.f363c-bigch{position:absolute;right:16px;top:14px;background:#fff8ec;border:4px solid #d97b4f;border-radius:18px;font-size:76px;font-weight:900;line-height:1.15;padding:6px 18px}'
 +'.f363c-text{font-size:23px;line-height:1.75;font-weight:700;background:#fffdf4;border:2px solid #eadfc4;border-radius:16px;padding:14px 18px}'
 +'.f363c-nav{display:flex;flex-wrap:wrap;gap:9px;margin:10px 0;align-items:center}'
 +'.f363c-nav2{margin-bottom:84px}'
 +'.f363c-big{font-size:19px;padding:13px 20px}'
 +'.f363c-msg{font-size:18px;font-weight:800;color:#2e7d32}'
 +'.f363c-titlein{width:100%;box-sizing:border-box;font:inherit;font-size:25px;font-weight:800;padding:14px 16px;border:3px solid #9b8cd9;border-radius:16px;background:#fffdf4}'
 +'.f363c-shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px;margin:10px 0 20px}'
 +'.f363c-book{background:#fff8ec;border:2px solid #d9c8f0;border-radius:18px;padding:9px;display:flex;flex-direction:column;gap:7px}'
 +'.f363c-cover{background:none;border:0;cursor:pointer;font:inherit;display:flex;flex-direction:column;gap:5px;text-align:left;padding:0}'
 +'.f363c-cover img{width:100%;height:128px;object-fit:cover;border-radius:12px}'
 +'.f363c-cover b{font-size:18px}.f363c-cover small{color:#7a6a55}'
 +'.f363c-row{display:flex;gap:7px;flex-wrap:wrap}'
 +'.f363c-noart{display:flex;gap:12px;align-items:center;background:#fdf3dc;border:2px dashed #d9b26a;border-radius:18px;padding:16px;font-size:20px;margin:8px 0}'
 +'.f363c-noart2{font-size:56px;text-align:center}'
 +'.f363c-print h1{font-size:26px;margin:0 0 2px}.f363c-pdate{color:#555;margin:0 0 10px}'
 +'.f363c-ppage{break-inside:avoid;page-break-inside:avoid;margin:0 0 14px}'
 +'.f363c-ppage .f363c-art>img{max-height:88mm}'
 +'.f363c-ptext{font-size:19px;line-height:1.7;font-weight:600;margin:6px 2px}'
 +'@media print{#v2print .f363c-print{print-color-adjust:exact;-webkit-print-color-adjust:exact}}'
 +'.f363d-tile{background:linear-gradient(135deg,#d8f0ee,#fdeeda);border-color:#3a9a8c}'
 +'.f363d-banner img{height:112px}'
 +'.f363d-sentence{font-size:30px;font-weight:900;letter-spacing:3px;background:#fffdf4;border:3px solid #d9b26a;border-radius:16px;padding:16px 18px;text-align:center;margin:8px 0}'
 +'.f363d-sentence small{font-size:15px;letter-spacing:0;color:#7a6a55}'
 +'.f363d-blank{display:inline-block;min-width:1.1em;color:#c0392b;background:#fde8e0;border:2px dashed #d97b4f;border-radius:8px;margin:0 2px}'
 +'.f363d-word{font-size:20px;text-align:center;margin:4px 0}'
 +'.f363d-opts{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;margin:12px 0}'
 +'.f363d-opt{font:inherit;font-size:104px;font-weight:900;line-height:1.2;width:172px;padding:14px 0;cursor:pointer;background:#fff8ec;border:4px solid #3a9a8c;border-radius:20px;box-shadow:0 4px 14px rgba(40,110,100,.22)}'
 +'.f363d-opt:disabled{cursor:default;opacity:.92}'
 +'.f363d-win{border-color:#2e7d32!important;background:#eaf5e2!important;box-shadow:0 0 0 4px #7fb069}'
 +'.f363d-reveal{background:#fffdf4;border:2px solid #eadfc4;border-radius:18px;padding:14px;margin:10px 0 84px;text-align:center}'
 +'.f363d-pair{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}'
 +'.f363d-big{display:flex;flex-direction:column;align-items:center;background:#fff8ec;border:3px solid #d9c8a8;border-radius:16px;padding:8px 20px}'
 +'.f363d-big b{font-size:92px;line-height:1.2;font-weight:900}'
 +'.f363d-big small{font-size:18px;font-weight:800;color:#6b5a44}'
 +'.f363d-diff{font-size:20px;font-weight:800;line-height:1.65;margin:12px 4px 4px}'
 +'.f363d-full{font-size:20px;color:#4a5a44;margin:4px 0 12px}'
 +'.f363d-got{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:8px 0 14px}'
 +'.f363d-gotitem{background:#fff8ec;border:2px solid #3a9a8c;border-radius:14px;padding:6px 14px;font-size:34px;font-weight:900}'
 +'.f363d-gotitem i{color:#d97b4f;font-style:normal}'
 +'.f363d-nav{justify-content:center;margin-bottom:84px}'
 +'#f363dreveal{padding-bottom:84px}'
 +'@keyframes f363bshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}'
 +'@media (max-width:480px){.f363-node img{height:36px}.f363-nname{font-size:12px}.f363-tile img{width:88px;height:59px}}';
 document.head.appendChild(st);
}catch(e){}
try{
 var _sh=window.show;
 if(typeof _sh==='function'&&!_sh._feat363c){
  var _swc=function(id){try{var pr=el('v2print');
    if(pr&&pr.querySelector&&pr.querySelector('.f363c-print'))pr.innerHTML=''}catch(e){}
   return _sh.apply(this,arguments)};
  _swc._feat363c=true;window.show=_swc;
 }
}catch(e){}
renderTile();
})();

/* ===== v3.64 推版前審計修復＋家長 PIN（外部模組，index 唔郁） =====
   私隱文字同 privacy.html 逐點對齊（同一份 PP364）；國語漏網（SUP 書面語例句＋記字標籤）；
   循環解釋記憶提示人手修正；家長鎖改自設 4 位 PIN，單一 gate() 入口＋show('parent') 守衛。
   PIN 只存 salt＋SHA-256 雜湊（2000 次迭代），唔存明文，唔入備份（備份白名單本來冇呢條 key）。 */
(function(){
'use strict';
function el(id){return document.getElementById(id)}
function eb(){try{return EB}catch(e){return 0}}
function cmn(){try{return VM==='cmn'}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function T(a){var z=cmn()?a[1]:a[0];return eb()===2?a[2]:(eb()===1?z+'<span class="sub" style="display:block;font-weight:400">'+a[2]+'</span>':z)}
function Ts(a){var z=cmn()?a[1]:a[0];return eb()===2?a[2]:(eb()===1?z+' / '+a[2]:z)}

/* ---------- 1. 私隱政策（同 privacy.html 完全同一份文字） ---------- */
var PP364=[
{t:'我們收集什麼資料',te:'What information we collect',b:'我們不收集任何個人資料。App 不會要求你提供姓名、電郵、電話或任何其他可以識別你或你孩子的資料。',be:'We do not collect any personal information. The app does not ask for your name, email address, phone number, or any other information that could identify you or your child.'},
{t:'資料儲存在哪裏',te:'Where your data is stored',b:'所有學習進度、小朋友檔案（最多 6 個）及設定，只儲存在你部裝置的 localStorage 裡面；家長錄音儲存在裝置的 IndexedDB 裡面。家長密碼（PIN）只會以加鹽雜湊形式儲存在裝置，唔會儲存密碼本身，亦唔會包含喺備份檔。資料不會上傳到任何伺服器，也不會傳送給我們或其他人。',be:'All learning progress, child profiles (up to 6), and settings are stored only in your device\'s localStorage; parent voice recordings are stored in the device\'s IndexedDB. The parent PIN is stored on the device only as a salted hash — the PIN itself is never stored, and it is never included in a backup file. Data is never uploaded to any server, and is never sent to us or anyone else.'},
{t:'廣告、追蹤與分析',te:'Advertising, tracking and analytics',b:'App 內沒有廣告，沒有追蹤功能，也沒有使用任何分析工具（例如 Google Analytics）。我們不會追蹤你或你孩子如何使用 App。',be:'The app contains no advertising, no tracking, and no analytics tools (such as Google Analytics). We do not track how you or your child use the app.'},
{t:'帳戶與購買',te:'Accounts and purchases',b:'App 不需要開設帳戶或登入。目前版本亦沒有任何內購項目。',be:'The app does not require an account or sign-in. The current version has no in-app purchases.'},
{t:'語音功能',te:'Voice features',b:'發音功能使用你部裝置本身的文字轉語音（TTS）功能。家長亦可以選擇喺家長區錄低自己讀單字、四字成語同寓言故事嘅聲音，等小朋友㩒朗讀或者「聽屋企人讀」嗰陣聽返家長把聲；錄音只會儲存在你部裝置入面（IndexedDB），App 唔會上傳到任何伺服器，亦唔會傳送俾我哋或任何人，家長可以隨時喺家長區刪除錄音。家長匯出嘅備份檔可以包含錄音同學習進度；備份檔由家長自己保管同傳送，App 唔會上傳個檔，收到個檔嘅人可以聽到錄音、睇到進度，所以請小心保管。',be:'The pronunciation feature uses your device\'s own text-to-speech (TTS) function. Parents may also choose to record their own voice reading single characters, four-character idiom stories and fables in the Parent Zone, so their child hears the parent\'s voice when tapping read-aloud or "Hear my family read it". Recordings are stored only on your device (in IndexedDB); the app never uploads them to any server and never sends them to us or anyone else, and parents can delete recordings at any time in the Parent Zone. A backup file exported by a parent can include the recordings and learning progress; the parent keeps and transfers that file themselves, the app does not upload it, and anyone who receives it can hear the recordings and see the progress, so please keep it safe.'},
{t:'兒童私隱',te:'Children\'s privacy',b:'App 是為幼稚園及小學兒童而設，我們不會收集兒童的個人資料。家長頁由家長自設的 4 位數字密碼（PIN）保護，只有輸入正確密碼的家長才可以進入家長頁，使用設定及備份功能。',be:'The app is designed for kindergarten and primary-school children, and we do not collect children\'s personal information. The parent page is protected by a 4-digit PIN set by the parent, so only a parent who enters the correct PIN can access settings and backup features.'},
{t:'第三方服務',te:'Third-party services',b:'App 沒有使用任何第三方廣告、追蹤或分析服務。安全內容的資料來源只以純文字列出機構或文件名稱，App 內沒有可以撳的外部網站連結。家長專區的意見回報按鈕會開啟你自己裝置的電郵程式，俾你自己決定寫什麼和是否寄出；App 唔會自動傳送任何資料。',be:'The app uses no third-party advertising, tracking, or analytics services. Sources for safety content are listed as plain text (organisation or document names only), and the app contains no tappable links to external websites. The feedback button in the parent section opens your own device\'s email app so you can decide what to write and whether to send it; the app never sends any data automatically.'},
{t:'如何刪除你的資料',te:'How to delete your data',b:'因為所有資料只儲存在你部裝置上，只要清除瀏覽器或 App 的資料，就可以刪除全部學習進度、小朋友檔案、設定、家長密碼雜湊及家長錄音。清除 App 資料唔會刪除家長已經匯出嘅備份檔；備份檔要由家長自己刪除。',be:'Because all data is stored only on your device, you can delete all learning progress, child profiles, settings, the parent PIN hash, and parent recordings by clearing your browser or app data. Clearing app data does not delete a backup file a parent has already exported; that file must be deleted by the parent.'},
{t:'政策更新',te:'Changes to this policy',b:'如果我們更新本政策，會在這裡公佈更新後的版本。繼續使用 App，即表示你接受更新後的政策。',be:'If we update this policy, we will publish the updated version here. Continuing to use the app means you accept the updated policy.'},
{t:'聯絡我們',te:'Contact us',b:'如果你對本政策有任何問題，請聯絡我們：zizistoryca@gmail.com',be:'If you have any questions about this policy, please contact us at: zizistoryca@gmail.com'}
];
function policyHtml(){
 var e=eb();
 function L(zh,en){return e===2?en:(e===1?zh+' / '+en:zh)}
 function P(zh,en){return e===2?en:(e===1?zh+'<br><span class="sub">'+en+'</span>':zh)}
 var h='<h4>'+L('字字有故事 — 私隱政策','字字有故事 Zi Zi Story — Privacy Policy')+'</h4>';
 h+='<p class="sub">'+P('生效日期：2026 年 12 月 17 日','Effective Date: 17 December 2026')+'</p>';
 h+='<p class="sub">'+P('本政策適用於《字字有故事》應用程式。','This policy applies to the Zi Zi Story app.')+'</p>';
 PP364.forEach(function(s){h+='<h4>'+L(s.t,s.te)+'</h4><p>'+P(s.b,s.be)+'</p>'});
 return h;
}
function fixPrivacy(){
 var d=el('v217pp');if(!d)return;
 var sig='364:'+eb();
 if(d.getAttribute('data-a364')===sig)return;
 d.setAttribute('data-a364',sig);d.innerHTML=policyHtml();
}

/* ---------- 2. 國語漏網＋循環解釋（D 故事欄 / SUP 書面語） ---------- */
/* SUP 例句本來係粵語、冇 sw，c2m 機械轉換會改壞（「不對著」「休息息」等）：補人手書面語。
   P1–P16 例句本身係書面語，唔使 sw；N/K1/K2/K3/A 已有 sw。 */
var SW364={
'什':'你想吃什麼？我想吃餃子。','幹':'這棵大樹的樹幹很粗，要兩個人才抱得住。','正':'媽媽正在煮飯，很快就可以吃了。',
'紹':'老師向我們介紹一位新同學。','記':'我記得今天是媽媽的生日。','那':'那裡有一間圖書館，我們去借書吧。',
'重':'吃早餐很重要，才有力氣玩。','克':'遇到困難，我們要勇敢克服它。','受':'朋友送禮物給我，我很開心地接受了。',
'它':'我有兩隻小貓，它們很喜歡睡覺。','完':'我完成功課了，可以去玩了。','楚':'老師說得很清楚，我都聽得懂。',
'省':'我們要省錢，不要亂買東西。','科':'我最喜歡上科學課，做實驗很好玩。','績':'他這次考試成績很好。',
'靠':'不要靠近爐子，很燙。','亂':'房間裡很混亂，要收拾好。','創':'小朋友最會創造新遊戲。',
'升':'太陽升起，新的一天開始了。','另':'這件衣服不合身，我選另外一件。','奇':'我很好奇，盒子裡裝著什麼禮物？',
'屬':'這本書屬於我，我借給你看。','極':'北極熊住在北極，那裡很冷。','況':'有什麼情況，都要告訴老師。',
'礎':'把基礎學好，長大了就不怕難。','落':'秋天到了，樹葉變黃，落葉滿地。','證':'我的學生證上面有我的名字。',
'頓':'寫句子的時候，頓號是用來停一停的。','顯':'下完雪，地上白白的，很明顯。','休':'吃完午飯，我們會午休一會兒。',
'息':'玩了一整天，我們坐下來休息一下。','床':'我每天早上七點起床，刷牙洗臉。','短':'夏天很熱，我穿短褲出門。',
'漢':'我最喜歡吃漢堡。','油':'媽媽用食用油來炒菜。','筷':'我會用筷子夾餃子。',
'酒':'媽媽煮菜的時候會放一點米酒。','青':'多吃一點青菜，身體才會健康。','餃':'奶奶包的餃子最好吃。',
'啡':'爸爸早上喜歡喝咖啡。','啤':'啤酒是大人喝的，小朋友不可以喝。','蘋':'每天一個蘋果，身體很健康。',
'演':'學校表演那天，我上台唱歌。','牢':'這個書架很牢固，不會倒下來。','桌':'我在書桌上面做功課。',
'刀':'我用剪刀剪紙，做了一張卡片。','您':'看到老師，我們會說：「老師，您好！」','咱':'咱們一起去公園玩，好不好？',
'婚':'叔叔下個月結婚，我們去喝喜酒。','票':'坐公車之前，要先買車票。','加':'我們住在加拿大，冬天會下雪。',
'溫':'溫哥華在加拿大西邊，靠近太平洋。','農':'農場裡有牛、有馬，還有很多菜。','香':'香港是我爸爸媽媽長大的地方。',
'概':'我大概知道答案，讓我想一想。','福':'一家人平平安安在一起，就是幸福。',
/* 循環解釋故事（書面語版用隻字解釋隻字）：改做有畫面／對比 */
'吃':'把食物放進嘴巴，咬一咬、吞下去，就是「吃」。吃飯的時候要坐好，慢慢吃。',
'喝':'把水或者湯送進嘴巴，一口一口吞下去，就是「喝」。口渴的時候，喝一杯水就舒服了。',
'有':'「有」表示東西存在、找得到：「家裡有一隻貓。」沒有，就是找不到。',
'不':'「不」放在前面，表示不要或者沒有：「我不喜歡下雨。」「他不在家。」',
'也':'你喜歡畫畫，我跟你一樣喜歡，就可以說：「我也喜歡畫畫。」',
'很':'「很」表示程度高：今天很開心，就是開心得不得了。',
'在':'「在」告訴我們東西或者人在什麼地方：「媽媽在廚房。」「書在桌上。」',
'給':'把手裡的東西交到別人手裡，就是「給」：「媽媽給我一本書。」',
'氣':'「生氣」是心裡不舒服、臉都紅了的感覺：「他生氣了，因為玩具被人拿走了。」',
'害':'「害怕」是心裡緊張、想躲起來的感覺：「我害怕黑黑的房間。」',
'喜':'看到喜歡的人或者東西，心裡高興，就是「喜」：「我喜歡和朋友一起玩。」',
'漂':'裙子顏色好看、樣子好看，我們就說它很「漂亮」！',
'聰':'遇到問題會想辦法、學東西學得快，就是「聰明」。',
'規':'「規矩」是大家說好要一起守的做法，例如排隊不推人、上課先舉手。',
'矩':'「矩」和「規」放在一起，就是大家要一起守的做法：「守規矩，做一個好孩子。」',
'冷':'冬天風吹過來，手腳冰冰的、身體發抖，就是「冷」。出門多穿一件衣服，就暖和了。',
'兒':'爸爸媽媽的男孩子就是兒子。兒子長大了，就變成大人。',
'飛':'離開地面，在天上移動，就是「飛」。鳥拍著翅膀飛，飛機也可以載我們去很遠的地方。'
};
var S364={
'規':'「規矩」即係大家講好要一齊守嘅做法，例如排隊唔推人、上課先舉手。',
'矩':'「矩」同「規」放埋一齊，就係大家要一齊守嘅做法：「守規矩，做個好孩子。」',
'飛':'離開地面，喺天上面郁，就係「飛」。雀仔拍住翼飛，飛機可以載我哋去好遠嘅地方。'
};
/* 記憶提示（點記呢個字）真循環嗰啲：[e 或 null, u]。其餘候選有畫面／例子／對比，唔改。 */
var HOOK364={
'低':['左邊係人。想像一個人彎低腰，個頭向下、眼睛望住地下，就係「低」。','低頭即係將個頭向下垂，眼睛望住地下，好似小狗聞緊草地咁。'],
'做':[null,'做事即係動手完成一樣嘢，例如摺好張被、畫完一幅畫。'],
'放':[null,'放學即係今日嘅課上完，可以孭書包返屋企。'],
'應':[null,'答應即係同人講好「好呀，我會做」，之後要照住做。'],
'等':[null,'等等即係叫人企定定、唔好走住，等我追上嚟。'],
'歲':[null,'五歲即係由出世到而家，過咗五個生日。'],
'永':[null,'永遠即係好長好長時間都唔變，好似太陽每日都升起咁。'],
'頂':[null,'山頂即係座山最高嗰一點，企喺嗰度可以望到好遠。'],
'順':[null,'順利即係件事一步一步都啱，冇嘢阻住。'],
'倍':[null,'兩倍即係兩份咁多：你有三粒糖，兩倍就係六粒。'],
'既':[null,'既然即係「已經係咁」：既然落雨，我哋就留喺屋企玩啦。'],
'眨':[null,'眨眼即係眼皮好快咁合埋又打開，好似相機快門咁。'],
'深':[null,'深海即係離水面好遠好遠嘅海底，黑媽媽，住住大魚。'],
'塔':[null,'高塔即係一座又高又窄嘅建築，企喺好遠都望得到。'],
'聖':[null,'聖誕即係十二月尾嘅節日，有聖誕樹、燈飾同禮物。'],
'瘦':[null,'瘦小即係身體細細隻、冇乜肉，同肥嘟嘟啱啱相反。'],
'薄':[null,'薄餅即係一塊平平哋、好似紙咁薄嘅餅。'],
'煩':[null,'麻煩即係件事好多步驟、令人頭痛，例如條鞋帶打晒結。'],
'盞':[null,'一盞燈即係一支燈，「盞」係數燈嗰陣用嘅字。'],
'盒':[null,'盒子即係有蓋、可以將嘢收埋喺入面嘅容器。'],
'耶':[null,'耶穌係基督教入面好重要嘅人物，聖誕節就係紀念佢出世。'],
'歐':[null,'歐洲係一塊好大嘅陸地，喺加拿大東面、隔住大西洋，有法國、英國等國家。'],
'記':[null,'記得即係件事留喺腦入面，唔使人提都講得返出嚟。'],
'升':[null,'升起即係由低處向上去，好似朝早太陽爬上天空咁。']
};
try{
 if(typeof D!=='undefined')D.forEach(function(d){
  if(SW364[d.c])d.sw=SW364[d.c];
  if(S364[d.c])d.s=S364[d.c];
 });
}catch(e){}
function fixHook(){
 var box=el('v234ls');if(!box)return;
 var c=(window.cur&&cur.c)||'';
 var sig='364:'+c+':'+(cmn()?'m':'y');
 if(box.getAttribute('data-a364')===sig)return;
 box.setAttribute('data-a364',sig);
 var kids=box.children;if(!kids||kids.length<4)return;
 /* 國語標籤漏網：c2m 轉唔到「點記／點用」 */
 if(kids[0].firstChild&&kids[0].firstChild.nodeType===3)
  kids[0].firstChild.textContent=cmn()?'💡 怎麼記這個字 ':'💡 點記呢個字 ';
 var b=kids[3].querySelector('b');if(b)b.textContent=cmn()?'怎麼用：':'點用：';
 var f=HOOK364[c];if(!f)return;
 if(f[0])kids[2].textContent=f[0];
 kids[3].innerHTML='<b>'+(cmn()?'怎麼用：':'點用：')+'</b>'+esc(f[1]);
}
try{
 if(window.V234&&!V234._a364){
  var _say234=V234.say;
  V234.say=function(){
   var c=(window.cur&&cur.c)||'',f=HOOK364[c],box=el('v234ls');
   if(f&&box&&typeof say==='function'){say(box.children[2].textContent+' '+f[1]);return}
   return _say234.apply(this,arguments);
  };
  V234._a364=true;
 }
}catch(e){}
function fixGateText(){
 var g=el('v2start');if(!g)return;
 var subs=g.querySelectorAll('.sub');
 for(var i=0;i<subs.length;i++){
  var t=subs[i].textContent;
  if(t==='家長頁要計數驗證。')subs[i].textContent=cmn()?'家長頁需要家長密碼。':'家長頁要家長密碼。';
  else if(t==='Parent page needs a maths check.')subs[i].textContent='Parent page needs the parent PIN.';
 }
}

/* ---------- 3. 家長 PIN ---------- */
/* SHA-256（同步，唔靠 crypto.subtle：舊機／非安全環境／jsdom 都一致） */
function sha256(ascii){
 var rr=function(v,a){return (v>>>a)|(v<<(32-a))},m=Math.pow,mp=m(2,32),res='',words=[],ab=ascii.length*8;
 var hash=sha256.h=sha256.h||[],k=sha256.k=sha256.k||[],pc=k.length,i,j;
 var isC={};
 for(var cand=2;pc<64;cand++){
  if(!isC[cand]){
   for(i=0;i<313;i+=cand)isC[i]=cand;
   hash[pc]=(m(cand,.5)*mp)|0;k[pc++]=(m(cand,1/3)*mp)|0;
  }
 }
 ascii+='\x80';
 while(ascii.length%64-56)ascii+='\x00';
 for(i=0;i<ascii.length;i++){
  j=ascii.charCodeAt(i);if(j>>8)return '';
  words[i>>2]|=j<<((3-i)%4)*8;
 }
 words[words.length]=(ab/mp)|0;words[words.length]=ab;
 for(j=0;j<words.length;){
  var w=words.slice(j,j+=16),oh=hash;hash=hash.slice(0,8);
  for(i=0;i<64;i++){
   var w15=w[i-15],w2=w[i-2],a=hash[0],e=hash[4];
   var t1=hash[7]+(rr(e,6)^rr(e,11)^rr(e,25))+((e&hash[5])^((~e)&hash[6]))+k[i]+
    (w[i]=(i<16)?w[i]:(w[i-16]+(rr(w15,7)^rr(w15,18)^(w15>>>3))+w[i-7]+(rr(w2,17)^rr(w2,19)^(w2>>>10)))|0);
   var t2=(rr(a,2)^rr(a,13)^rr(a,22))+((a&hash[1])^(a&hash[2])^(hash[1]&hash[2]));
   hash=[(t1+t2)|0].concat(hash);hash[4]=(hash[4]+t1)|0;
  }
  for(i=0;i<8;i++)hash[i]=(hash[i]+oh[i])|0;
 }
 for(i=0;i<8;i++)for(j=3;j+1;j--){
  var by=(hash[i]>>(j*8))&255;res+=((by<16)?0:'')+by.toString(16);
 }
 return res;
}
var PINKEY='hzpin364';
function pinRec(){try{var o=JSON.parse(localStorage.getItem(PINKEY)||'null');
 return (o&&typeof o.s==='string'&&typeof o.h==='string'&&/^[0-9a-f]{64}$/.test(o.h))?o:null}catch(e){return null}}
function pinHash(salt,pin){var h=salt+':'+pin;for(var i=0;i<2000;i++)h=sha256(h+':'+salt);return h}
function pinSet(pin){
 var b=[];
 try{var u=new Uint8Array(16);crypto.getRandomValues(u);b=Array.prototype.slice.call(u)}catch(e){}
 if(!b.length)for(var i=0;i<16;i++)b.push(Math.floor(Math.random()*256));
 var salt=b.map(function(x){return ('0'+x.toString(16)).slice(-2)}).join('');
 return ZZSET(PINKEY,JSON.stringify({v:1,s:salt,h:pinHash(salt,pin)}));
}
function pinCheck(pin){var r=pinRec();return !!r&&pinHash(r.s,pin)===r.h}
/* 鎖定狀態寫入失敗（空間已滿等）時不得令鎖定失效：本次開啟期間以記憶體副本
   繼續執行計數／到期時間／級別，並留下紀錄（console 警告＋_test.plockLog）。
   記憶體副本只在寫入嘗試後才覆蓋儲存值；成功清除時亦同步歸零，
   避免儲存內舊值在清除後「復活」。重新開啟應用程式後仍以儲存值為準。 */
var _plockMem={fails:null,until:null,level:null},_plockLog=[];
function plockNote(what){_plockLog.push({t:Date.now(),what:what});
 if(_plockLog.length>20)_plockLog.shift();
 try{console.warn('[AUD364] parent lock state could not be saved:',what)}catch(e){}}
function fails(){if(_plockMem.fails!=null)return _plockMem.fails;
 try{return parseInt(localStorage.getItem('v2plock_fails')||'0',10)||0}catch(e){return 0}}
function setFails(n){_plockMem.fails=n;var ok=ZZSET('v2plock_fails',''+n);
 if(!ok)plockNote('fails');return ok}
function until(){if(_plockMem.until!=null)return _plockMem.until;
 try{return parseInt(localStorage.getItem('v2plock_until')||'0',10)||0}catch(e){return 0}}
function setUntil(v){_plockMem.until=v;var ok=ZZSET('v2plock_until',''+v);
 if(!ok)plockNote('until');return ok}
function setLevel(v){_plockMem.level=v;var ok=ZZSET('v2plock_level',''+v);
 if(!ok)plockNote('level');return ok}
/* 鎖定級別：每滿 3 次失敗依 10 分鐘／1 小時／24 小時遞增；鎖定期結束只移除到期時間，
   級別保留，成功輸入正確密碼（或完成重設並確認新密碼）才清除。這是家長門檻，
   不是身分驗證：裝置時間可被更改，年長兒童或計算機仍可能通過。 */
function lockLevel(){if(_plockMem.level!=null)return _plockMem.level;
 try{return Math.max(0,parseInt(localStorage.getItem('v2plock_level')||'0',10)||0)}catch(e){return 0}}
function clearLock(){setFails(0);_plockMem.until=0;_plockMem.level=0;
 try{localStorage.removeItem('v2plock_until');localStorage.removeItem('v2plock_level');
  if(localStorage.getItem('v2plock_until')!=null||localStorage.getItem('v2plock_level')!=null)plockNote('clear');
 }catch(e){plockNote('clear')}}

var U={
 back:['← 返回','← 返回','← Back'],
 title:['家長驗證','家長驗證','Parent check'],
 setupT:['設定家長密碼','設定家長密碼','Set a parent PIN'],
 setup:['請家長設定一個小朋友估唔到嘅 4 位數字密碼，之後每次入家長頁都要打。請記住密碼。','請家長設定一個小朋友猜不到的 4 位數字密碼，之後每次進入家長頁都要輸入。請記住密碼。','Please choose a 4-digit PIN your child will not guess. You will enter it each time you open the parent area. Please remember it.'],
 again:['請再打一次新密碼，確認冇打錯。','請再輸入一次新密碼，確認沒有打錯。','Please enter the new PIN again to confirm it.'],
 enter:['請家長打 4 位數字密碼。','請家長輸入 4 位數字密碼。','Parents: please enter your 4-digit PIN.'],
 mismatch:['兩次密碼唔同，請由頭設定過。','兩次密碼不同，請重新設定。','The two PINs did not match. Please start again.'],
 wrong:['密碼唔啱。','密碼不對。','That PIN is not right.'],
 forgot:['忘記密碼？','忘記密碼？','Forgot the PIN?'],
 math:['請家長答兩條問題，兩條都答啱先可以重新設定密碼。用下面嘅數字鍵打答案，冇選擇題。答錯任何一條都要由頭開始。','請家長回答兩道問題，兩道都答對才可以重新設定密碼。用下面的數字鍵輸入答案，沒有選擇題。答錯任何一道都要重新開始。','Parents: answer two questions. Both must be right before you can set a new PIN. Type each answer on the number pad below — there are no choices. A wrong answer starts again.'],
 hold:['重設密碼之前，請家長按住下面個掣 3 秒。放手就會取消。','重設密碼之前，請家長按住下面的按鈕 3 秒。放手就會取消。','Before resetting the PIN, please press and hold the button below for 3 seconds. Letting go cancels.'],
 holdBtn:['按住 3 秒','按住 3 秒','Press and hold for 3 seconds'],
 holdAlt:['輔助操作：按一次開始 3 秒倒數','輔助操作：按一次開始 3 秒倒數','Accessibility: tap once to start a 3-second countdown'],
 holdCancel:['取消倒數','取消倒數','Cancel countdown'],
 holdAgain:['未按夠 3 秒，請再試一次。','未按滿 3 秒，請再試一次。','That was less than 3 seconds. Please try again.'],
 q1:['第 1 題（共 2 題）','第 1 題（共 2 題）','Question 1 of 2'],
 q2:['第 2 題（共 2 題）','第 2 題（共 2 題）','Question 2 of 2'],
 mathWrong:['答案唔啱，再試一條新題目。','答案不對，再試一題新的。','That answer is not right. Here is a new question.'],
 confirm:['確定','確定','OK'],
 del:['刪除','刪除','Delete'],
 kid:['小朋友唔好撳，叫爸爸媽媽嚟。','小朋友不要按，請爸爸媽媽來。','Children: please ask a grown-up.'],
 locked:['家長頁已暫時鎖定：答錯太多次。其他功能唔受影響，可以照常使用。','家長頁已暫時鎖定：答錯太多次。其他功能不受影響，可以照常使用。','The parent area is temporarily locked after too many wrong answers. The rest of the app still works as usual.'],
 reset:['答啱喇。請設定一個新嘅 4 位數字密碼。','答對了。請設定一個新的 4 位數字密碼。','Correct. Please set a new 4-digit PIN.']
};
var S={mode:'enter',buf:'',first:'',msg:'',a:0,b:0,c:0,q:1,d:[0,0,0,0],sub:0};
var _hold=null;
var _parentOk=false;
function page(h){
 var z=el('v2zone');if(!z)return;
 z.innerHTML='<div class="bar"><button class="btn l" onclick="show(\'home\')">'+esc(Ts(U.back))+'</button><span class="sub">'+esc(Ts(U.title))+'</span></div>'+h;
 try{show('v2zone')}catch(e){}
}
function keypad(showOk){
 var h='<div id="a364pad" style="display:grid;grid-template-columns:repeat(3,84px);gap:10px;justify-content:center;margin:14px auto">';
 ['1','2','3','4','5','6','7','8','9'].forEach(function(n){
  h+='<button class="btn" data-a364k="'+n+'" onclick="AUD364.key(\''+n+'\')" style="font-size:30px;font-weight:800;min-height:72px;margin:0">'+n+'</button>'});
 h+='<button class="btn l" data-a364k="del" aria-label="'+esc(Ts(U.del))+'" onclick="AUD364.key(\'del\')" style="font-size:24px;min-height:72px;margin:0">⌫</button>';
 h+='<button class="btn" data-a364k="0" onclick="AUD364.key(\'0\')" style="font-size:30px;font-weight:800;min-height:72px;margin:0">0</button>';
 h+=showOk?'<button class="btn g" data-a364k="ok" onclick="AUD364.key(\'ok\')" style="font-size:19px;font-weight:800;min-height:72px;margin:0">'+esc(Ts(U.confirm))+'</button>':'<span></span>';
 return h+'</div>';
}
function dots(){
 var h='';for(var i=0;i<4;i++)h+='<span style="display:inline-block;width:20px;height:20px;border-radius:50%;margin:0 8px;border:3px solid var(--acc);background:'+(i<S.buf.length?'var(--acc)':'transparent')+'"></span>';
 return '<div id="a364dots" aria-hidden="true" style="text-align:center;margin:16px 0 4px">'+h+'</div>';
}
function render(){
 var now=Date.now(),un=until();
 if(un>now){
  var mins=Math.ceil((un-now)/60000),hrs=Math.floor(mins/60),rm=mins%60;
  var en=hrs?('Please try again in '+hrs+' hour'+(hrs===1?'':'s')+(rm?' '+rm+' minute'+(rm===1?'':'s'):'')+'.')
   :('Please try again in '+mins+' minute'+(mins===1?'':'s')+'.');
  var zhW=hrs?('請等 '+hrs+' 小時'+(rm?' '+rm+' 分鐘':'')+'後再試。'):('請等 '+mins+' 分鐘後再試。');
  var wait=eb()===2?en:zhW;
  if(eb()===1)wait+='<span class="sub" style="display:block">'+en+'</span>';
  page('<div class="big" id="a364page"><p style="font-size:40px">🔒</p><p>'+T(U.locked)+'</p><p>'+wait+'</p></div>');
  return;
 }
 if(un){_plockMem.until=0;try{localStorage.removeItem('v2plock_until')}catch(e){}} /* 級別保留，唔重置風險計數 */
 var head='',body='';
 if(S.mode==='hold'){
  head='<p>'+T(U.hold)+'</p>';
  body='<div style="text-align:center;margin:18px 0">'
   +'<button class="btn g" id="a364hold" style="font-size:20px;font-weight:800;min-height:72px;min-width:240px;touch-action:none;user-select:none;-webkit-user-select:none"'
   +' onpointerdown="AUD364.holdStart(event)" onpointerup="AUD364.holdCancel()" onpointerleave="AUD364.holdCancel()" onpointercancel="AUD364.holdCancel()"'
   +' onkeydown="AUD364.holdKey(event,true)" onkeyup="AUD364.holdKey(event,false)">'+esc(Ts(U.holdBtn))+'</button>'
   +'<div role="progressbar" aria-label="'+esc(Ts(U.holdBtn))+'" aria-valuemin="0" aria-valuemax="3" aria-valuenow="0" id="a364holdbar"'
   +' style="height:16px;max-width:300px;margin:14px auto;border:2px solid var(--acc);border-radius:10px;overflow:hidden">'
   +'<div id="a364holdfill" style="height:100%;width:0%;background:var(--acc)"></div></div>'
   +'<p class="sub" id="a364holdtxt" aria-live="polite">0.0 / 3.0</p>'
   +'<p><button class="btn l" id="a364holdalt" onclick="AUD364.holdAlt()">'+esc(Ts(_hold&&_hold.alt?U.holdCancel:U.holdAlt))+'</button></p></div>';
 }else if(S.mode==='math'){
  var qh='';
  if(S.q===1)qh='<p style="font-size:36px;font-weight:800;text-align:center">'+S.a+' × '+S.b+' + '+S.c+' = <span id="a364ans">'+esc(S.buf||'？')+'</span></p>';
  else{
   var d=S.d;
   var qt=[('一個四位數，千位係 '+d[0]+'、百位係 '+d[1]+'、十位係 '+d[2]+'、個位係 '+d[3]+'。呢個數減 '+S.sub+'，答案係幾多？'),
    ('一個四位數，千位是 '+d[0]+'、百位是 '+d[1]+'、十位是 '+d[2]+'、個位是 '+d[3]+'。這個數減 '+S.sub+'，答案是多少？'),
    ('A four-digit number has '+d[0]+' thousands, '+d[1]+' hundreds, '+d[2]+' tens and '+d[3]+' ones. What is that number minus '+S.sub+'?')];
   qh='<p style="font-size:21px;font-weight:700;text-align:center;line-height:1.6">'+T(qt)+'</p>'
    +'<p style="font-size:36px;font-weight:800;text-align:center">= <span id="a364ans">'+esc(S.buf||'？')+'</span></p>';
  }
  head='<p>'+T(U.math)+'</p><p class="sub" style="text-align:center;font-weight:800">'+T(S.q===1?U.q1:U.q2)+'</p>'+qh;
  body=keypad(true);
 }else{
  var txt=S.mode==='setup'?U.setup:(S.mode==='reset'?U.reset:(S.mode==='confirm'?U.again:U.enter));
  head=(S.mode==='setup'||S.mode==='reset'?'<h3 class="sec">🔐 '+T(U.setupT)+'</h3>':'')+'<p>'+T(txt)+'</p>'+dots();
  body=keypad(false);
  if(S.mode==='enter')body+='<p style="text-align:center"><button class="btn l" id="a364forgot" onclick="AUD364.forgot()">'+esc(Ts(U.forgot))+'</button></p>';
 }
 page('<div class="big" id="a364page">'+head+
  '<p id="a364msg" style="text-align:center;font-weight:700;min-height:28px">'+(S.msg?T(S.msg):'')+'</p>'+body+
  '<p class="sub" style="text-align:center">'+T(U.kid)+'</p></div><div style="height:84px"></div>');
}
function badTry(msg,next){
 var f=fails()+1;
 if(f>=3){
  var lv=lockLevel(),dur=[10*60*1000,60*60*1000,24*60*60*1000][Math.min(lv,2)];
  setLevel(lv+1);setUntil(Date.now()+dur);
  setFails(0);S.buf='';S.msg='';render();return;
 }
 setFails(f);S.buf='';S.msg=msg;if(next)next();render();
}
function enterParent(){
 clearLock();_parentOk=true;
 try{show('parent')}catch(e){}
 try{if(typeof drawP==='function')drawP()}catch(e){}
}
function newMath(){
 /* 兩題不同題型，答案只在記憶體計算，不寫入儲存或日誌 */
 S.q=1;
 S.a=14+Math.floor(Math.random()*76);if(S.a%10===0)S.a+=3;
 S.b=6+Math.floor(Math.random()*4);
 S.c=17+Math.floor(Math.random()*73);
 S.d=[2+Math.floor(Math.random()*8),Math.floor(Math.random()*10),
      Math.floor(Math.random()*10),Math.floor(Math.random()*10)];
 S.sub=128+Math.floor(Math.random()*749);
}
function mathAns(){
 return S.q===1?S.a*S.b+S.c:(S.d[0]*1000+S.d[1]*100+S.d[2]*10+S.d[3]-S.sub);
}
function holdStop(){
 if(_hold&&_hold.iv)clearInterval(_hold.iv);
 _hold=null;
}
function holdBegin(alt){
 if(_hold||S.mode!=='hold'||until()>Date.now())return;
 _hold={t0:Date.now(),alt:!!alt,iv:null};
 _hold.iv=setInterval(function(){
  if(!_hold)return;
  if(document.hidden||S.mode!=='hold'||!el('a364hold')){holdStop();return}
  var s=(Date.now()-_hold.t0)/1000;
  var fill=el('a364holdfill'),bar=el('a364holdbar'),txt=el('a364holdtxt');
  if(fill)fill.style.width=Math.min(100,s/3*100)+'%';
  if(bar)bar.setAttribute('aria-valuenow',''+Math.min(3,Math.round(s*10)/10));
  if(txt)txt.textContent=Math.min(3,s).toFixed(1)+' / 3.0';
  if(s>=3){
   holdStop();
   if(S.mode!=='hold'||until()>Date.now()){render();return}
   S.mode='math';S.buf='';S.msg='';newMath();render();
  }
 },50);
 if(alt)render();
}
var AUD364={
 gate:function(){
  _parentOk=false;try{window.PGOK=false}catch(e){}
  holdStop();
  S={mode:pinRec()?'enter':'setup',buf:'',first:'',msg:'',a:0,b:0,c:0,q:1,d:[0,0,0,0],sub:0};
  render();
 },
 forgot:function(){
  if(until()>Date.now()){render();return}
  if(!pinRec()){AUD364.gate();return}
  holdStop();S.mode='hold';S.buf='';S.msg='';render();
 },
 holdStart:function(e){if(e&&e.preventDefault)e.preventDefault();holdBegin(false)},
 holdCancel:function(){
  if(!_hold||_hold.alt)return;
  holdStop();S.msg=U.holdAgain;render();
 },
 holdAlt:function(){
  if(_hold&&_hold.alt){holdStop();S.msg=U.holdAgain;render();return}
  if(_hold)return;
  S.msg='';holdBegin(true);
 },
 holdKey:function(e,down){
  if(!e||(e.key!=='Enter'&&e.key!==' '))return;
  e.preventDefault();
  if(down){if(!e.repeat)holdBegin(false)}
  else AUD364.holdCancel();
 },
 key:function(k){
  if(until()>Date.now()){render();return}
  if(S.mode==='hold')return;
  if(k==='del'){S.buf=S.buf.slice(0,-1);render();return}
  if(S.mode==='math'){
   if(k==='ok'){
    if(!S.buf)return;
    if(parseInt(S.buf,10)===mathAns()){
     if(S.q===1){S.q=2;S.buf='';S.msg='';render()}
     else{S.mode='reset';S.buf='';S.first='';S.msg='';render()} /* 級別待新密碼確認後先清 */
    }
    else badTry(U.mathWrong,newMath);
    return;
   }
   if(/^[0-9]$/.test(k)&&S.buf.length<5){S.buf+=k;render()}
   return;
  }
  if(!/^[0-9]$/.test(k)||S.buf.length>=4)return;
  S.buf+=k;
  if(S.buf.length<4){render();return}
  var pin=S.buf;
  if(S.mode==='setup'||S.mode==='reset'){S.first=pin;S.buf='';S.mode='confirm';S.msg='';render();return}
  if(S.mode==='confirm'){
   if(pin===S.first){if(!pinSet(pin)){ZZSAVEWARN(false);S.msg=U.mismatch;S.buf='';render();return}S.buf='';S.first='';enterParent()}
   else{S.mode=pinRec()?'reset':'setup';S.buf='';S.first='';S.msg=U.mismatch;render()}
   return;
  }
  if(pinCheck(pin)){S.buf='';enterParent()}
  else badTry(U.wrong);
 },
 _test:{PP:PP364,SW:SW364,HOOK:HOOK364,U:U,sha256:sha256,state:function(){return S},
  hasPin:function(){return !!pinRec()},policyHtml:policyHtml,lockLevel:lockLevel,fails:fails,until:until,
  plockLog:function(){return _plockLog.slice()}}
};
AUD364._ok=function(){return _parentOk};
window.AUD364=AUD364;
/* 單一入口：gate() 全部家長路徑（主頁家長掣／揀小朋友頁／語音提示）都經呢度；
   show('parent') 未過 PIN 一律彈返 PIN 頁，離開家長頁即刻失效（每次入都要打）。 */
try{
 var _show364=window.show;
 if(typeof _show364==='function'&&!_show364._a364){
  var _w364=function(id){
   if(id==='parent'&&!_parentOk){AUD364.gate();return}
   if(id!=='parent')_parentOk=false;
   if(id!=='v2zone')holdStop();
   return _show364.apply(this,arguments);
  };
  _w364._a364=true;window.show=_w364;
 }
}catch(e){}
window.gate=function(){AUD364.gate()};
window.gate._a364=true;
try{
 document.addEventListener('keydown',function(e){
  if(!el('a364page')||!el('a364pad'))return;
  if(/^[0-9]$/.test(e.key))AUD364.key(e.key);
  else if(e.key==='Backspace')AUD364.key('del');
  else if(e.key==='Enter')AUD364.key('ok');
 });
}catch(e){}
/* 私隱／記字卡／揀小朋友頁都係重畫出嚟嘅：observer 補刀，signature 防循環 */
var _busy364=false;
function patchAll(){if(_busy364)return;_busy364=true;
 try{fixPrivacy()}catch(e){} try{fixHook()}catch(e){} try{fixGateText()}catch(e){}
 _busy364=false;
}
try{new MutationObserver(function(){patchAll()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
patchAll();
})();

/* ===== v3.65 家長錄音字卡掣（外部模組，index 唔郁，唔掂成語） =====
   現有 v2.71：家長區錄音存 IndexedDB「zizi-rec」（key＝隻字）、localStorage
   「hzrec」輕量索引（全裝置共用）；播放係包住 say／spk／V26.sayMand 最外層——
   朗讀文本啱啱好一隻字＋嗰隻字有錄音就播錄音，讀唔到／播唔到靜靜回落 TTS。
   但正常字卡開卡同「🔊 聽一聽」讀嘅都係「字，詞語」，唔係單字，所以錄音
   喺字卡永遠唔會觸發，小朋友根本冇掣聽返屋企人把聲。
   呢度補一個明顯嘅掣：hzrec 有嗰隻字先顯示，撳就 say(隻字)——行返 v2.71
   嗰條路（播錄音、blob 缺失自動 TTS fallback、停 TTS 唔撞聲），唔另開播放器。
   現有行為全部保留：開卡／聽一聽照舊 TTS 讀「字，詞語」（唔自動播錄音，
   免得詞語冇咗）；其他地方單字朗讀（遊戲等）照舊自動播錄音。 */
(function(){
'use strict';
function el(id){return document.getElementById(id)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var U365=['聽屋企人讀','聽家人讀','Hear my family read it'];
function label(){
 var z=cmn()?U365[1]:U365[0],e=eb();
 if(e===2)return esc(U365[2]);
 if(e===1)return esc(z)+' <span style="font-size:13px;font-weight:400">· '+esc(U365[2])+'</span>';
 return esc(z);
}
function curChar(){
 try{if(window.cur&&typeof cur.c==='string'&&cur.c)return cur.c}catch(e){}
 var d=el('dc'),t=d?(d.textContent||'').replace(/\s+/g,''):'';
 return t.length===1?t:'';
}
function hasRec(c){
 if(!c)return false;
 try{
  var o=JSON.parse(localStorage.getItem('hzrec')||'{}');
  return !!(o&&typeof o==='object'&&!Array.isArray(o)&&o[c]);
 }catch(e){return false}
}
function box(){
 var b=el('rec365');if(b)return b;
 var det=el('detail');if(!det)return null;
 b=document.createElement('div');b.id='rec365';
 b.style.cssText='text-align:center;margin:8px 0 2px';
 var sayBtn=det.querySelector('button[onclick*="sayB"]');
 if(sayBtn&&sayBtn.parentNode)sayBtn.parentNode.insertBefore(b,sayBtn.nextSibling);
 else det.appendChild(b);
 return b;
}
var _sig365=null;
function refresh(){
 var b=box();if(!b)return;
 var c=curChar(),show=hasRec(c);
 var sig=show?(c+'|'+eb()+'|'+(cmn()?1:0)):'';
 if(sig===_sig365)return; /* 冇變唔重畫，防 observer 循環／閃 */
 _sig365=sig;
 b.innerHTML=show
  ?'<button class="btn g" id="rec365btn" onclick="REC365.play()" '
   +'style="font-size:20px;font-weight:800;padding:12px 22px;border-radius:16px">🎧 '+label()+'</button>'
  :'';
}
window.REC365={
 play:function(){
  var c=curChar();
  if(!c)return;
  /* 單字 say＝v2.71 攔截播家長錄音；錄音唔見咗／播唔到就回落原本 TTS */
  try{if(typeof say==='function')say(c)}catch(e){}
 },
 refresh:refresh,
 _test:{U:U365,hasRec:hasRec}
};
/* 字卡點入都得：open() 之後補掣＋睇住 #dc 隻字變（nav／openChar 都經呢度）；
   轉 EB／國語即刻換文案。 */
try{
 if(typeof window.open==='function'&&!window.open._rec365){
  var _open365=window.open;
  var _wOpen365=function(){var r=_open365.apply(this,arguments);refresh();return r};
  _wOpen365._rec365=true;window.open=_wOpen365;
 }
 ['togEB','togVM'].forEach(function(k){
  if(typeof window[k]==='function'&&!window[k]._rec365){
   var f=window[k];
   var w=function(){var r=f.apply(this,arguments);refresh();return r};
   w._rec365=true;window[k]=w;
  }
 });
 var dc=el('dc');
 if(dc&&window.MutationObserver)
  new MutationObserver(refresh).observe(dc,{childList:true,characterData:true,subtree:true});
}catch(e){}
refresh();
})();

/* v3.65 成語介紹插圖升級：66 張新繪本圖（idioms365-img.json，版本化 bundle，
   入成語詳細頁先按需 fetch，SW 快取；唔原地覆寫 idioms-img.json）。
   覆蓋 window.IDPIC（index 唔郁）；新圖載唔到→回落原本 IDPIC 舊圖，
   舊圖都冇（斷網未載過）就淨文字，唔白頁。動畫故事（idiom304/310）唔經 IDPIC，冇郁。
   .idiomimg 本身 width:min(430px,88vw);height:auto，近正方形新圖照原比例，
   唔斬主體、唔拉伸，唔使改 CSS。 */
(function(){
'use strict';
var M365={"七手八腳":"qi-shou-ba-jiao","一石二鳥":"yi-shi-er-niao","七上八下":"qi-shang-ba-xia","十年樹木":"shi-nian-shu-mu","百年樹人":"bai-nian-shu-ren","風和日麗":"feng-he-ri-li","九牛一毛":"jiu-niu-yi-mao","五光十色":"wu-guang-shi-se","心想事成":"xin-xiang-shi-cheng","春暖花開":"chun-nuan-hua-kai","花好月圓":"hua-hao-yue-yuan","一目了然":"yi-mu-liao-ran","三思而行":"san-si-er-xing","守口如瓶":"shou-kou-ru-ping","百發百中":"bai-fa-bai-zhong","一心一意":"yi-xin-yi-yi","三心二意":"san-xin-er-yi","十全十美":"shi-quan-shi-mei","萬事如意":"wan-shi-ru-yi","一馬當先":"yi-ma-dang-xian","指鹿為馬":"zhi-lu-wei-ma","一日千里":"yi-ri-qian-li","八仙過海":"ba-xian-guo-hai","狐假虎威":"hu-jia-hu-wei","六六大順":"liu-liu-da-shun","一言為定":"yi-yan-wei-ding","大吉大利":"da-ji-da-li","一帆風順":"yi-fan-feng-shun","守株待兔":"shou-zhu-dai-tu","愚公移山":"yu-gong-yi-shan","一知半解":"yi-zhi-ban-jie","六神無主":"liu-shen-wu-zhu","刻舟求劍":"ke-zhou-qiu-jian","十拿九穩":"shi-na-jiu-wen","對牛彈琴":"dui-niu-tan-qin","拔苗助長":"ba-miao-zhu-zhang","月明風清":"yue-ming-feng-qing","畫龍點睛":"hua-long-dian-jing","精衛填海":"jing-wei-tian-hai","胸有成竹":"xiong-you-cheng-zhu","雞犬不寧":"ji-quan-bu-ning","龍馬精神":"long-ma-jing-shen","五湖四海":"wu-hu-si-hai","水滴石穿":"shui-di-shi-chuan","程門立雪":"cheng-men-li-xue","坐井觀天":"zuo-jing-guan-tian","聚沙成塔":"ju-sha-cheng-ta","熟能生巧":"shu-neng-sheng-qiao","學無止境":"xue-wu-zhi-jing","紙上談兵":"zhi-shang-tan-bing","草船借箭":"cao-chuan-jie-jian","一鳴驚人":"yi-ming-jing-ren","葉公好龍":"ye-gong-hao-long","班門弄斧":"ban-men-nong-fu","三顧茅廬":"san-gu-mao-lu","負荊請罪":"fu-jing-qing-zui","勤能補拙":"qin-neng-bu-zhuo","畫蛇添足":"hua-she-tian-zu","掩耳盜鈴":"yan-er-dao-ling","笨鳥先飛":"ben-niao-xian-fei","聞雞起舞":"wen-ji-qi-wu","全神貫注":"quan-shen-guan-zhu","知錯能改":"zhi-cuo-neng-gai","亡羊補牢":"wang-yang-bu-lao","井底之蛙":"jing-di-zhi-wa","龜兔賽跑":"gui-tu-sai-pao"};
var _old365=typeof window.IDPIC==='function'?window.IDPIC:null;
var B365=null,S365=0; /* 0未載 1載緊 2載完 3失敗 */
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function img365(slug,alt){
 var im=document.createElement('img');im.className='idiomimg';
 im.src='data:image/webp;base64,'+B365[slug];im.alt=alt||'';return im;
}
function swap365(){
 if(!B365)return;
 document.querySelectorAll('.idiompic365[data-idiom365]').forEach(function(e){
  var f=e.getAttribute('data-idiom365');
  if(B365[f])e.replaceWith(img365(f,e.getAttribute('data-alt')||''));
 });
 /* feat363 動態載入之前已開咗成語頁：舊佔位／舊圖都換新圖 */
 document.querySelectorAll('.idiompic[data-idiom]').forEach(function(e){
  var f=e.getAttribute('data-idiom');
  if(B365[f])e.replaceWith(img365(f,e.getAttribute('data-alt')||''));
 });
 document.querySelectorAll('img.idiomimg').forEach(function(e){
  var f=M365[e.alt];
  if(f&&B365[f]&&e.src.indexOf(B365[f].slice(0,64))<0)e.src='data:image/webp;base64,'+B365[f];
 });
}
function fail365(){
 S365=3;
 document.querySelectorAll('.idiompic365[data-idiom365]').forEach(function(e){
  var alt=e.getAttribute('data-alt')||'',h='';
  try{if(_old365)h=_old365({idiom:alt})||''}catch(err){}
  if(h){var t=document.createElement('span');t.innerHTML=h;
   if(t.firstChild){e.replaceWith(t.firstChild);return}}
  e.remove();
 });
}
function load365(){
 if(S365)return;S365=1;
 fetch('idioms365-img.json').then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){
   if(!j||typeof j!=='object'||!Object.keys(j).length)throw new Error('empty');
   B365=j;S365=2;swap365();
  }).catch(fail365);
}
window.IDPIC=function(it){
 var name=it&&it.idiom,f=name&&M365[name];
 if(!f)return _old365?_old365(it):'';
 if(B365&&B365[f])return '<img class="idiomimg" src="data:image/webp;base64,'+B365[f]+'" alt="'+esc(name)+'">';
 if(S365===3||S365===2)return _old365?_old365(it):''; /* 失敗／bundle 缺呢張→舊圖 */
 load365();
 return '<span class="idiompic365" data-idiom365="'+f+'" data-alt="'+esc(name)+'"></span>';
};
window.ID365={_test:{map:M365,state:function(){return S365},loaded:function(){return B365?Object.keys(B365).length:0}}};
try{if(document.querySelector('.idiompic[data-idiom],img.idiomimg'))load365()}catch(e){}
})();
