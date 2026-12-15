/* 《字字有故事》v3.71「加拿大主要運動」— 10 項運動卡（第 38 個加拿大主題 sports）
   每項：大圖、英文名、短介紹（點玩／裝備或季節）、安全句、朗讀、一題理解題。
   文案一律 [粵,國,EN]；EB0 中文＋英文名、EB1 中英、EB2 介面同內容全英文。
   圖按需載入：開呢個主題先 fetch bundle（預設 unify371-sports-img.json，
   鍵 sport-01…sport-10，值係 data URI），失敗自動重試，之後漸變底＋文字
   照讀照答，唔白頁。bundle 檔名可由殼經 ZZ371_SPORTS.setBundle(url) 改，
   或者載入本檔之前 set window.ZZ371_SPORTS_BUNDLE。
   完成：答啱任何一題即 V212.markDone('sports')（同規格「睇卡＋一題小測驗
   完成」一致，其餘 9 題照玩）；唔存逐項進度、唔開 hzn 子鍵。
   星星：中央 AV259Earn(token)，成個運動主題每日最多 1 粒。AV259 嘅 token
   去重只記 session（avEarnKey295），重開 App 會唔記得，所以跟 science369
   模式喺 profile 落盤一個日期 sports371.star（淨係日期，唔係逐項進度／
   貼紙）；滿星（AV259Full）唔呼叫入賬、唔寫日期、唔派假星，照玩照完成，
   聽日答啱仍可攞嗰日嗰粒。唔另起經濟。
   38 主題 hub／貼紙／徽章顯示由殼（unify371）擁有；呢度只提供 count helpers。
   容器：預設 #nw（加拿大主題現有容器，back370 認得），每頁穩定唯一 h2；
   殼可經 open({container:'…',back:fn}) 指定容器同返回去向。 */
(function(){
'use strict';
if(window.ZZ371_SPORTS)return;
function el(id){return document.getElementById(id)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function zh(a){return cmn()?a[1]:a[0]}          /* a=[粵,國,EN] */
function T(a){var e=eb();if(e===2)return esc(a[2]);
 if(e===1)return esc(zh(a))+' <span style="font-size:12px;font-weight:400;color:var(--acc2)">· '+esc(a[2])+'</span>';
 return esc(zh(a))}
function P(a){ /* 長文：EB1 英文另起一行細字 */
 var e=eb();if(e===2)return esc(a[2]);
 if(e===1)return esc(zh(a))+'<span class="sp371-en">'+esc(a[2])+'</span>';
 return esc(zh(a))}
function nameHTML(a){ /* 英文名 EB0 都要見到（學英文名）；EB2 淨英文 */
 if(eb()===2)return esc(a[2]);
 return esc(zh(a))+' <span class="sp371-enname">'+esc(a[2])+'</span>'}
function prof(){try{var P0=V2.getProfiles();if(!P0||!P0.profiles||!P0.profiles.length)return null;
 for(var i=0;i<P0.profiles.length;i++)if(P0.profiles[i].id===P0.current)return P0.profiles[i];
 return P0.profiles[0]}catch(e){return null}}
function save(){try{V2.saveProfiles()}catch(e){}}
function todayStr(){try{if(typeof todayKey==='function')return todayKey()}catch(e){}
 var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
var U={
 title:['加拿大主要運動','加拿大主要運動','Sports in Canada'],
 sub:['冰面、雪山、草地……一齊睇吓加拿大小朋友玩咩運動！','冰面、雪山、草地……一起看看加拿大小朋友玩什麼運動！','Ice, snow and grass — let’s see what sports children play in Canada!'],
 back:['返回','返回','Back'],
 backList:['返回加拿大主要運動','返回加拿大主要運動','Back to Sports in Canada'],
 listen:['聽介紹','聽介紹','Hear about it'],
 listenEn:['聽英文名','聽英文名','Hear the name'],
 safety:['安全小提示','安全小提示','Safety tip'],
 quiz:['諗一諗，揀一個答案','想一想，選一個答案','Think, then choose an answer'],
 right:['啱喇，好叻！','對了，好棒！','That’s right — well done!'],
 try:['再諗諗，睇多次上面嘅介紹啦。','再想想，再看一次上面的介紹。','Try again — have another look at the words above.'],
 done:['主題完成','主題完成','Topic done'],
 next:['下一項','下一項','Next sport'],
 loading:['圖載入緊……','圖載入中……','Pictures are loading…'],
 noimg:['而家載唔到圖，文字照樣睇得；有網嗰陣再入嚟就有圖。','現在載不到圖，文字照樣可以看；有網路時再進來就有圖。','The pictures could not load just now, but you can still read the words. Come back when you are online.']
};
/* 圖鍵／檔名出自 最終圖片目標清單.json SP01–SP10（4:3 800×600） */
var DATA=[
{id:'hockey',sp:'SP01',img:'sport-01',file:'unify371-sport-01.webp',
 name:['冰球','冰球','Ice hockey'],
 meta:['冬天 · 冰面','冬天 · 冰面','Winter · On ice'],
 intro:['冰球係加拿大嘅冬季國球。球員著住冰鞋喺冰面滑行，用球桿傳送細細粒嘅冰球，諗辦法射入對方球門。好多小朋友喺室內冰場學溜冰同打冰球。',
  '冰球是加拿大的冬季國球。球員穿着冰鞋在冰面滑行，用球桿傳送小小的冰球，想辦法射進對方球門。很多小朋友在室內冰場學溜冰和打冰球。',
  'Ice hockey is Canada’s national winter sport. Players skate on the ice and use sticks to pass a small puck and try to shoot it into the other team’s net. Many children learn to skate and play hockey at indoor rinks.'],
 safety:['要戴啱尺寸嘅頭盔連面罩、手套同護具，跟教練嘅規則玩。','要戴合尺寸的頭盔連面罩、手套和護具，跟教練的規則玩。','Wear a well-fitting helmet with a face guard, gloves and pads, and follow the coach’s rules.'],
 quiz:{answer:1,q:['冰球喺邊度玩㗎？','冰球在哪裏玩？','Where is ice hockey played?'],
  options:[['草地上面','草地上面','On grass'],['冰面上面','冰面上面','On ice'],['泳池入面','泳池裏面','In a swimming pool']]}},
{id:'lacrosse',sp:'SP02',img:'sport-02',file:'unify371-sport-02.webp',
 name:['長曲棍球','長曲棍球','Lacrosse'],
 meta:['夏天 · 草地或室內','夏天 · 草地或室內','Summer · Field or indoors'],
 intro:['長曲棍球係加拿大嘅夏季國球，源於北美原住民社群；唔同社群有自己嘅名稱、歷史同傳統，我哋學習嗰陣要尊重。球員用頂部有網兜嘅球桿接波、傳波，再將細波射入球門。有喺草地玩嘅版本，亦有室內版本。',
  '長曲棍球是加拿大的夏季國球，源於北美原住民社群；不同社群有自己的名稱、歷史和傳統，我們學習時要尊重。球員用頂部有網兜的球桿接球、傳球，再把小球射進球門。有在草地玩的版本，也有室內版本。',
  'Lacrosse is Canada’s national summer sport. It comes from Indigenous peoples of North America, and different nations have their own names, histories and traditions, so we learn about it with respect. Players catch and pass a small ball with a stick that has a net pocket, then shoot at the goal. It can be played on a field or indoors.'],
 safety:['跟返所屬版本嘅規則戴頭盔或護目、手套同護具，球桿唔好亂揮。','按所屬版本的規則戴頭盔或護目、手套和護具，球桿不要亂揮。','Wear the helmet or eye protection, gloves and pads for the version you play, and never swing your stick carelessly.'],
 quiz:{answer:0,q:['長曲棍球嘅球桿頂部有咩？','長曲棍球的球桿頂部有什麼？','What is at the top of a lacrosse stick?'],
  options:[['一個網兜','一個網兜','A net pocket'],['一塊雪板','一塊雪板','A snowboard'],['一個籃框','一個籃框','A basketball hoop']]}},
{id:'curling',sp:'SP03',img:'sport-03',file:'unify371-sport-03.webp',
 name:['冰壺','冰壺','Curling'],
 meta:['冬天 · 室內冰面','冬天 · 室內冰面','Winter · Indoor ice'],
 intro:['冰壺喺長長嘅冰面上面玩。球員慢慢滑出，將圓圓嘅冰壺石推向遠處嘅圓圈目標；隊友會用掃掃冰面，幫手控制隻石滑幾遠。呢項運動要耐性，又要同隊友合作。',
  '冰壺在長長的冰面上面玩。球員慢慢滑出，把圓圓的冰壺石推向遠處的圓圈目標；隊友會用掃子掃冰面，幫忙控制石頭滑多遠。這項運動要耐性，也要和隊友合作。',
  'Curling is played on a long sheet of ice. A player slides out slowly and sends a round stone towards the circles at the far end. Teammates sweep the ice to help control how far the stone goes. It takes patience and teamwork.'],
 safety:['冰面好滑，要著啱嘅鞋、慢慢行，跟教練學點企穩，唔好跑。','冰面很滑，要穿合適的鞋、慢慢走，跟教練學怎樣站穩，不要跑。','The ice is slippery, so wear the right shoes, walk slowly, learn to balance with a coach, and never run.'],
 quiz:{answer:2,q:['冰壺隊友點解要掃冰面？','冰壺隊友為什麼要掃冰面？','Why do curling teammates sweep the ice?'],
  options:[['想掃走啲雪人','想掃走雪人','To sweep away snowmen'],['想令冰面變暖','想令冰面變暖','To make the ice warm'],['幫手控制隻石滑幾遠','幫忙控制石頭滑多遠','To help control how far the stone goes']]}},
{id:'skiing',sp:'SP04',img:'sport-04',file:'unify371-sport-04.webp',
 name:['滑雪','滑雪','Skiing'],
 meta:['冬天 · 雪山','冬天 · 雪山','Winter · Snowy hills'],
 intro:['冬天落雪之後，好多加拿大家庭去雪山滑雪。滑雪嘅人每隻腳踏住一塊長長嘅滑雪板，手拎雪杖，由斜坡慢慢滑落嚟，學轉彎同停低。',
  '冬天下雪之後，很多加拿大家庭去雪山滑雪。滑雪的人每隻腳踏着一塊長長的滑雪板，手拿雪杖，從斜坡慢慢滑下來，學轉彎和停下。',
  'After the winter snow falls, many Canadian families go skiing. A skier stands on one long ski under each foot, holds poles, and slides down a slope, learning to turn and stop.'],
 safety:['要戴頭盔、雪鏡同手套，跟教練學，留喺有標誌、啱自己程度嘅雪道。','要戴頭盔、雪鏡和手套，跟教練學，留在有標誌、合自己程度的雪道。','Wear a helmet, goggles and gloves, learn with an instructor, and stay on marked runs that match your level.'],
 quiz:{answer:1,q:['滑雪嗰陣，腳下面有幾多塊滑雪板？','滑雪時，腳下面有幾塊滑雪板？','How many skis are under a skier’s feet?'],
  options:[['一塊','一塊','One'],['兩塊，一隻腳一塊','兩塊，一隻腳一塊','Two, one under each foot'],['三塊','三塊','Three']]}},
{id:'snowboarding',sp:'SP05',img:'sport-05',file:'unify371-sport-05.webp',
 name:['雪板','雪板','Snowboarding'],
 meta:['冬天 · 雪山','冬天 · 雪山','Winter · Snowy hills'],
 intro:['雪板同滑雪唔同：兩隻腳一齊固定喺同一塊闊闊嘅雪板上面，側住身由雪坡滑落嚟。初學嗰陣會成日跌低，要慢慢學平衡同點樣安全停低。',
  '雪板和滑雪不同：兩隻腳一起固定在同一塊闊闊的雪板上面，側着身從雪坡滑下來。初學時會常常跌倒，要慢慢學平衡和怎樣安全停下。',
  'Snowboarding is different from skiing: both feet are fixed to the same wide board, and you ride sideways down the snowy slope. Beginners fall often, so they slowly learn to balance and stop safely.'],
 safety:['要戴頭盔、雪鏡、手套同護腕，跟教練學，唔好去太斜嘅雪道。','要戴頭盔、雪鏡、手套和護腕，跟教練學，不要去太斜的雪道。','Wear a helmet, goggles, gloves and wrist guards, learn with an instructor, and stay off slopes that are too steep.'],
 quiz:{answer:0,q:['玩雪板嗰陣，兩隻腳企喺邊度？','玩雪板時，兩隻腳站在哪裏？','Where are both feet when snowboarding?'],
  options:[['同一塊雪板上面','同一塊雪板上面','On the same board'],['兩塊滑雪板上面','兩塊滑雪板上面','On two skis'],['冰鞋入面','冰鞋裏面','In skates']]}},
{id:'figureskating',sp:'SP06',img:'sport-06',file:'unify371-sport-06.webp',
 name:['花式溜冰','花式溜冰','Figure skating'],
 meta:['冬天 · 冰場','冬天 · 冰場','Winter · Ice rink'],
 intro:['花式溜冰嘅人著住冰鞋，喺冰面上面跟住音樂滑行、轉彎同旋轉，好似喺冰上面跳舞咁。小朋友由企穩、慢慢滑開始學起，唔使急。',
  '花式溜冰的人穿着冰鞋，在冰面上面隨着音樂滑行、轉彎和旋轉，好像在冰上面跳舞。小朋友由站穩、慢慢滑開始學起，不用急。',
  'Figure skaters wear skates and glide, turn and spin on the ice to music, like dancing on ice. Children start by standing steady and gliding slowly. There is no need to hurry.'],
 safety:['小朋友練習嗰陣戴頭盔、著啱尺寸嘅冰鞋；跳躍動作要等教練教先好試。','小朋友練習時戴頭盔、穿合尺寸的冰鞋；跳躍動作要等教練教才試。','Children should wear a helmet and well-fitting skates while practising, and only try jumps when a coach teaches them.'],
 quiz:{answer:2,q:['花式溜冰好似喺冰上面做咩？','花式溜冰好像在冰上面做什麼？','What is figure skating like doing on ice?'],
  options:[['游水','游泳','Swimming'],['踢足球','踢足球','Playing soccer'],['跟住音樂跳舞','隨着音樂跳舞','Dancing to music']]}},
{id:'soccer',sp:'SP07',img:'sport-07',file:'unify371-sport-07.webp',
 name:['足球','足球','Soccer'],
 meta:['春天至秋天 · 草地','春天至秋天 · 草地','Spring to fall · Grass field'],
 intro:['天氣和暖嗰陣，加拿大好多小朋友喺草地踢足球。球員通常用腳傳波、帶波同射門，諗辦法將個波踢入對方球門。冬天亦有人喺室內玩。',
  '天氣和暖時，加拿大很多小朋友在草地踢足球。球員通常用腳傳球、帶球和射門，想辦法把球踢進對方球門。冬天也有人在室內玩。',
  'When the weather is warm, many children in Canada play soccer on grass. Players mostly use their feet to pass, dribble and shoot, trying to kick the ball into the other team’s goal. Some people play indoors in winter, too.'],
 safety:['要戴護脛、著啱嘅波鞋，熱身先玩，記得飲水。','要戴護脛、穿合適的球鞋，熱身才玩，記得喝水。','Wear shin guards and proper shoes, warm up first, and remember to drink water.'],
 quiz:{answer:1,q:['足球通常用身體邊部分傳波同射門？','足球通常用身體哪部分傳球和射門？','Which part of the body do soccer players mostly use to pass and shoot?'],
  options:[['手','手','Their hands'],['腳','腳','Their feet'],['膊頭','肩膀','Their shoulders']]}},
{id:'basketball',sp:'SP08',img:'sport-08',file:'unify371-sport-08.webp',
 name:['籃球','籃球','Basketball'],
 meta:['全年 · 室內或室外','全年 · 室內或室外','All year · Indoors or outdoors'],
 intro:['籃球可以喺室內體育館或者室外球場玩。球員一邊拍波一邊行，傳波俾隊友，再將個波射入高高嘅籃框。設計籃球嘅 James Naismith 喺加拿大出生，佢後來喺美國工作嗰陣設計咗呢項運動。',
  '籃球可以在室內體育館或者室外球場玩。球員一邊拍球一邊走，傳球給隊友，再把球射進高高的籃框。設計籃球的 James Naismith 在加拿大出生，他後來在美國工作時設計了這項運動。',
  'Basketball can be played in a gym or on an outdoor court. Players dribble the ball, pass it to teammates, and shoot it into a high hoop. James Naismith, who designed the game, was born in Canada and created it later while working in the United States.'],
 safety:['著啱嘅運動鞋、用啱年齡尺寸嘅波，唔好推撞隊友。','穿合適的運動鞋、用合年齡尺寸的球，不要推撞隊友。','Wear proper sports shoes, use a ball that fits your age, and never push other players.'],
 quiz:{answer:0,q:['籃球要將個波射入邊度？','籃球要把球射進哪裏？','Where do basketball players shoot the ball?'],
  options:[['高高嘅籃框','高高的籃框','A high hoop'],['草地嘅球門','草地的球門','A goal on the grass'],['冰面嘅圓圈','冰面的圓圈','Circles on the ice']]}},
{id:'baseball',sp:'SP09',img:'sport-09',file:'unify371-sport-09.webp',
 name:['棒球','棒球','Baseball'],
 meta:['和暖月份 · 球場','和暖月份 · 球場','Warm months · Ball field'],
 intro:['天氣和暖嗰陣，小朋友會喺球場打棒球。打擊手用球棒打走個波，跟住跑去壘包；守方就用手套接波，再傳俾隊友。小朋友通常由軟啲嘅兒童裝備開始學。',
  '天氣和暖時，小朋友會在球場打棒球。打擊手用球棒打走球，跟着跑去壘包；守方就用手套接球，再傳給隊友。小朋友通常由較軟的兒童裝備開始學。',
  'In warm weather, children play baseball at the ball field. The batter hits the ball with a bat and runs to a base, while the other team catches the ball with gloves and throws it to teammates. Children usually start with softer equipment made for kids.'],
 safety:['打擊嗰陣要戴打擊頭盔，揮棒之前望清楚周圍冇人企太近。','打擊時要戴打擊頭盔，揮棒之前看清楚周圍沒有人站太近。','Wear a batting helmet when batting, and check that nobody is standing too close before you swing.'],
 quiz:{answer:2,q:['打擊手打走個波之後，要跑去邊度？','打擊手打走球之後，要跑去哪裏？','After hitting the ball, where does the batter run?'],
  options:[['返屋企','回家','Home to the house'],['去泳池','去泳池','To the swimming pool'],['去壘包','去壘包','To a base']]}},
{id:'canadianfootball',sp:'SP10',img:'sport-10',file:'unify371-sport-10.webp',
 name:['加拿大式足球','加拿大式足球','Canadian football'],
 meta:['和暖月份 · 戶外球場','和暖月份 · 戶外球場','Warm months · Outdoor field'],
 intro:['加拿大式足球同足球好唔同：個波係橢圓形嘅，球員主要用手拋波、接波，或者抱住個波跑，諗辦法去到對方嘅得分區。佢有自己嘅加拿大規則，唔係照抄其他地方嘅版本。',
  '加拿大式足球和足球很不同：球是橢圓形的，球員主要用手拋球、接球，或者抱着球跑，想辦法去到對方的得分區。它有自己的加拿大規則，不是照抄其他地方的版本。',
  'Canadian football is very different from soccer: the ball is oval, and players mostly throw it, catch it, or run while carrying it, trying to reach the other team’s end zone. It has its own Canadian rules.'],
 safety:['小朋友要玩啱年齡嘅版本、跟教練規則；要著護具嘅版本就戴齊頭盔同護肩，唔好亂撞。','小朋友要玩合年齡的版本、跟教練規則；要穿護具的版本就戴齊頭盔和護肩，不要亂撞。','Children should play an age-appropriate version and follow the coach’s rules. In versions with pads, wear a helmet and shoulder pads, and never crash into people carelessly.'],
 quiz:{answer:1,q:['加拿大式足球嘅波係咩形狀？','加拿大式足球的球是什麼形狀？','What shape is a Canadian football?'],
  options:[['圓形','圓形','Round'],['橢圓形','橢圓形','Oval'],['正方形','正方形','Square']]}}
];
function byId(id){for(var i=0;i<DATA.length;i++)if(DATA[i].id===id)return DATA[i];return null}
/* ---- 圖 bundle（開主題先載；重試 3 次後歸 0，下次入頁再試，唔鎖死） ---- */
var BUNDLE_URL=(typeof window.ZZ371_SPORTS_BUNDLE==='string'&&window.ZZ371_SPORTS_BUNDLE)
 ||'unify371-sports-img.json';
var B={d:null,s:0,q:[],tried:false};   /* s: 0 未載／失敗 1 載緊 2 完成 */
function fetchBundle(n,ok,fail){
 fetch(BUNDLE_URL).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
 .then(function(j){
  if(!j||typeof j!=='object'||Array.isArray(j))throw new Error('bad bundle');
  ok(j)})
 .catch(function(){
  if(n<3)setTimeout(function(){fetchBundle(n+1,ok,fail)},[1200,3500,8000][n]);
  else fail()});
}
function loadImg(cb){
 if(cb)B.q.push(cb);
 function flush(){var q=B.q;B.q=[];q.forEach(function(f){try{f()}catch(e){}})}
 if(B.s===2){flush();return}
 if(B.s===1)return;
 if(B.tried){flush();return} /* 今次入主題已試過：唔好 render 回呼再觸發、無限重試 */
 B.tried=true;B.s=1;
 try{fetchBundle(0,function(j){B.s=2;B.d=j;flush()},
  function(){B.s=0;flush()})}catch(e){B.s=0;flush()}
}
function imgOf(e){var u=B.d&&B.d[e.img];
 return (typeof u==='string'&&/^data:image\/(webp|png|jpeg);base64,/.test(u))?u:''}
/* ---- CSS（entry368 基準變數，唔硬編白底） ---- */
(function css(){
 try{
  if(el('sp371css'))return;
  var s=document.createElement('style');s.id='sp371css';
  s.textContent=
   '#sp371root{max-width:880px;margin:0 auto;padding:14px;box-sizing:border-box}'
  +'#sp371root *{box-sizing:border-box}'
  +'.sp371-h{font-size:28px;font-weight:900;color:var(--ink);margin:10px 0 4px}'
  +'.sp371-en{display:block;font-size:12px;font-weight:400;color:var(--acc2);margin-top:3px}'
  +'.sp371-enname{font-size:14px;font-weight:700;color:var(--acc2)}'
  +'.sp371-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:14px}'
  +'@media(min-width:640px){.sp371-grid{grid-template-columns:repeat(3,1fr)}}'
  +'@media(min-width:900px){.sp371-grid{grid-template-columns:repeat(4,1fr)}}'
  +'.sp371-card{padding:0;overflow:hidden;text-align:left;cursor:pointer;background:var(--card);color:var(--ink);border:2px solid var(--line);border-radius:22px;box-shadow:0 5px 14px rgba(155,95,43,.14);font:inherit}'
  +'.sp371-card:active{transform:scale(.98)}'
  +'.sp371-card img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}'
  +'.sp371-ph{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:4/3;padding:10px;text-align:center;font-weight:900;color:var(--old);background:linear-gradient(160deg,#ffe9cf,var(--bg))}'
  +'.sp371-ct{display:block;padding:10px 12px 12px;min-height:76px}'
  +'.sp371-ct b{display:block;font-size:20px;font-weight:900;line-height:1.25}'
  +'.sp371-meta{display:block;font-size:13px;color:var(--sub);margin-top:3px}'
  +'.sp371-hero{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:24px;display:block;box-shadow:0 5px 14px rgba(155,95,43,.14)}'
  +'.sp371-text{font-size:18px;line-height:1.65;color:var(--ink)}'
  +'.sp371-safety{font-size:16px;line-height:1.6;color:var(--ink);background:var(--card);border:2px solid var(--line);border-radius:20px;padding:12px 14px}'
  +'.sp371-row{display:flex;flex-wrap:wrap;gap:12px;margin:12px 0}'
  +'.sp371-row .btn,.sp371-opt,.sp371-nav .btn{min-height:56px}'
  +'.sp371-opts{display:grid;gap:12px;margin:12px 0}'
  +'.sp371-opt{text-align:left;font-size:17px}'
  +'.sp371-ok{border-color:var(--ok)!important}'
  +'.sp371-no{border-color:var(--no)!important;opacity:.65}'
  +'.sp371-msg{min-height:30px;font-size:18px;font-weight:900}'
  +'.sp371-star{color:var(--old)}'
  +'.sp371-nav{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;margin-top:16px}';
  document.head.appendChild(s);
 }catch(e){}
})();
/* ---- 完成／計數（顯示由殼擁有，呢度俾數） ---- */
function readNP(){try{
  if(window.V212&&typeof V212.readNP==='function')return V212.readNP()||{};
 }catch(e){}return {}}
function isDone(){return readNP().sports>0}
function count(){
 /* 基礎主題以 live V212.topics() 為準（唔寫死 37），再加 sports 一個。
    V212 唔喺度就返 null，唔估數。 */
 try{
  if(!window.V212||typeof V212.topics!=='function')return null;
  var keys=Object.keys(V212.topics()||{}).filter(function(k){return k!=='sports'});
  var np=readNP(),base=0;
  keys.forEach(function(k){if(np[k]>0)base++});
  var sp=np.sports>0?1:0;
  return {done:base+sp,total:keys.length+1,baseDone:base,baseTotal:keys.length,
   sportsDone:!!sp,allDone:(base+sp)===(keys.length+1)};
 }catch(e){return null}
}
/* ---- 頁面 ---- */
var VIEW=null,CONTAINER=null,BACK=null;
function containerId(){
 if(CONTAINER&&el(CONTAINER))return CONTAINER;
 return el('nw')?'nw':'v2zone';
}
function showPage(html){
 var id=containerId(),z=el(id);
 if(!z){z=document.createElement('div');z.id=id;document.body.appendChild(z)}
 z.innerHTML=html;
 try{show(id)}catch(e){z.classList.remove('hide')}
 try{window.scrollTo(0,0)}catch(e){}
}
function imgHTML(e,cls){
 var u=imgOf(e);
 if(u)return '<img class="'+cls+'" src="'+esc(u)+'" alt="'+esc(eb()===2?e.name[2]:zh(e.name))+'">';
 return '<span class="sp371-ph">'+nameHTML(e.name)+'</span>';
}
function listPage(){
 VIEW={t:'list'};
 var h='<div id="sp371root"><div class="bar"><button class="btn l" onclick="ZZ371_SPORTS.exit()">← '+T(U.back)+'</button></div>'
  +'<h2 class="sp371-h">'+T(U.title)+'</h2><p class="sub">'+P(U.sub)
  +(isDone()?' · ✓ '+T(U.done):'')+'</p>';
 if(B.s!==2)h+='<p class="sub" id="sp371load">'+T(B.s===1?U.loading:U.noimg)+'</p>';
 h+='<div class="sp371-grid">'+DATA.map(function(e){
    return '<button class="sp371-card" data-sp371="'+e.id+'" onclick="ZZ371_SPORTS.detail(\''+e.id+'\')">'
     +imgHTML(e,'')
     +'<span class="sp371-ct"><b>'+nameHTML(e.name)+'</b>'
     +'<span class="sp371-meta">'+T(e.meta)+'</span></span></button>';
   }).join('')+'</div></div>';
 showPage(h);
 if(B.s!==2)loadImg(function(){if(VIEW&&el('sp371root'))render()});
}
function detailPage(){
 if(!VIEW||VIEW.t!=='detail')return;
 var e=byId(VIEW.id);if(!e){listPage();return}
 var h='<div id="sp371root"><div class="bar"><button class="btn l" onclick="ZZ371_SPORTS.list()">← '+T(U.backList)+'</button></div>'
  +'<h2 class="sp371-h">'+nameHTML(e.name)+'</h2>'
  +'<p class="sub">'+T(e.meta)+'</p>';
 if(B.s!==2)h+='<p class="sub" id="sp371load">'+T(B.s===1?U.loading:U.noimg)+'</p>';
 h+=imgHTML(e,'sp371-hero')
  +'<div class="sp371-row">'
  +'<button class="btn g" onclick="ZZ371_SPORTS.sayIntro()">🔊 '+T(U.listen)+'</button>'
  +'<button class="btn" onclick="ZZ371_SPORTS.sayName()">🔊 '+T(U.listenEn)+'</button></div>'
  +'<p class="sp371-text">'+P(e.intro)+'</p>'
  +'<p class="sp371-safety"><b>⚠ '+T(U.safety)+'</b><br>'+P(e.safety)+'</p>'
  +'<h3>'+T(U.quiz)+'</h3>'
  +'<p class="sp371-text">'+P(e.quiz.q)
  +' <button class="btn l" aria-label="'+esc(eb()===2?U.listen[2]:zh(U.listen))+'" onclick="ZZ371_SPORTS.sayQuiz()">🔊</button></p>'
  +'<div class="sp371-opts">'+e.quiz.options.map(function(o,i){
     var cls='btn sp371-opt';
     if(VIEW.answered&&i===e.quiz.answer)cls+=' sp371-ok';
     if(VIEW.no[i])cls+=' sp371-no';
     return '<button class="'+cls+'" data-sp371opt="'+i+'"'+(VIEW.answered?' disabled':'')
      +' onclick="ZZ371_SPORTS.pick('+i+',this)">'+P(o)+'</button>';
    }).join('')+'</div>'
  +'<p id="sp371msg" class="sp371-msg">'+(VIEW.answered?'✓ '+T(U.right)
      +(VIEW.got?' <span class="sp371-star">+1 ★</span>':''):'')+'</p>';
 var nx=DATA[(DATA.indexOf(e)+1)%DATA.length];
 h+='<div class="sp371-nav"><button class="btn" onclick="ZZ371_SPORTS.list()">← '+T(U.backList)+'</button>'
  +'<button class="btn g" onclick="ZZ371_SPORTS.detail(\''+nx.id+'\')">'+T(U.next)+' · '+nameHTML(nx.name)+' →</button></div></div>';
 showPage(h);
}
function pageVisible(){ /* 延遲重畫守衛：運動頁仍在可見容器內才可重畫。
   圖 bundle 遲到／重試失敗／轉語言時若使用者已去家長區或其他頁，
   絕不可 show() 搶回畫面（2026-12-15 子工作 B2 實測定位）。直接導航
   listPage/detailPage 不經 render()，不受影響。 */
 var rt=el('sp371root'),ct=el(containerId());
 if(!rt||!ct||!ct.contains(rt))return false;
 for(var n=rt;n&&n!==document.body;n=n.parentNode)
  if(n.classList&&n.classList.contains('hide'))return false;
 return true}
function render(){if(!VIEW||!pageVisible())return;if(VIEW.t==='list')listPage();else detailPage()}
function openDetail(id){
 if(!byId(id))return;
 VIEW={t:'detail',id:id,answered:false,got:false,no:{}};
 detailPage();
 if(B.s!==2)loadImg(function(){if(VIEW&&el('sp371root'))render()});
}
function sayText(t){ /* t=[粵,國,EN]；EB2 英文，其餘中央 say（國語模式讀書面語） */
 try{
  if(eb()===2){if(typeof spk==='function')spk(t[2].replace(/[一-鿿]+/g,'').replace(/\s+/g,' '),'en')}
  else if(typeof say==='function')say(zh(t));
 }catch(e){}
}
function pick(i,btn){
 if(!VIEW||VIEW.t!=='detail'||VIEW.answered)return;
 var e=byId(VIEW.id),msg=el('sp371msg');
 if(i!==e.quiz.answer){ /* 錯：提示、唔扣分、可以再揀 */
  VIEW.no[i]=1;
  try{if(typeof sfx==='function')sfx('no')}catch(x){}
  if(btn)btn.classList.add('sp371-no');
  if(msg)msg.innerHTML=T(U.try);
  return;
 }
 VIEW.answered=true;
 var got=false;
 try{ /* 完成同星分開：滿星照完成，星嗰日先唔入賬 */
  if(window.V212&&typeof V212.markDone==='function')V212.markDone('sports');
  if(window.V212&&typeof V212.checkDone==='function')V212.checkDone();
 }catch(x){}
 try{
  var p=prof();
  if(p){
   if(!p.sports371||typeof p.sports371!=='object'||Array.isArray(p.sports371))p.sports371={};
   if(p.sports371.star!==todayStr()){
    if(window.AV259Full&&window.AV259Full()){ /* 滿星：唔呼叫、唔寫日期、冇假星 */
     if(window.AV259CapNotice)window.AV259CapNotice(false);
    }else{
     got=!!(window.AV259Earn&&window.AV259Earn('sports371:'+p.id+':'+todayStr()+':sports'));
     if(got){p.sports371.star=todayStr();save()}
    }
   }
  }
 }catch(x){}
 VIEW.got=got;
 try{if(typeof sfx==='function')sfx('ok')}catch(x){}
 try{if(btn&&typeof burst==='function')burst(btn,8)}catch(x){}
 detailPage();
 var m=el('sp371msg');if(m&&m.scrollIntoView)try{m.scrollIntoView({block:'center'})}catch(x){}
}
function exit(){
 VIEW=null;
 if(typeof BACK==='function'){try{BACK();return}catch(e){}}
 try{if(window.NW&&typeof NW.hub==='function'){NW.hub();return}}catch(e){}
 try{show('home')}catch(e){}
}
window.ZZ371_SPORTS={
 open:function(opts){
  if(opts&&typeof opts==='object'){
   if(typeof opts.container==='string')CONTAINER=opts.container;
   if(typeof opts.back==='function')BACK=opts.back;
   if(typeof opts.bundle==='string'&&opts.bundle&&B.s!==2)BUNDLE_URL=opts.bundle;
  }
  if(B.s===0)B.tried=false; /* 重新入主題先再試載圖 */
  listPage();
 },
 list:listPage,detail:openDetail,pick:pick,exit:exit,
 data:DATA,title:U.title,
 count:count,
 countDone:function(){var c=count();return c?c.done:null},
 total:function(){var c=count();return c?c.total:null},
 isDone:isDone,
 sticker:function(){return {key:'sports',name:U.title.slice(),done:isDone()}},
 setBundle:function(url){if(typeof url==='string'&&url&&B.s===0){BUNDLE_URL=url;B.tried=false}},
 sayIntro:function(){var e=VIEW&&byId(VIEW.id);if(!e)return;
  /* 名＋介紹＋安全句合成一句 utterance，免中央語音逐句互相打斷 */
  sayText([0,1,2].map(function(i){
   return e.name[i]+(i===2?'. ':'。')+e.intro[i]+(i===2?' ':'')+e.safety[i]}))},
 sayName:function(){var e=VIEW&&byId(VIEW.id);if(!e)return;
  try{if(typeof spk==='function')spk(e.name[2],'en')}catch(x){}},
 sayQuiz:function(){var e=VIEW&&byId(VIEW.id);if(e)sayText(e.quiz.q)},
 _test:{U:U,B:B,byId:byId,loadImg:loadImg,imgOf:imgOf,
  bundleUrl:function(){return BUNDLE_URL},view:function(){return VIEW}}
};
/* 轉 EB／國語：睇緊嗰頁即刻換文案（同 science369 模式） */
['togEB','togVM'].forEach(function(k){
 try{
  var f=window[k];
  if(typeof f==='function'&&!f._sp371){
   var w=function(){var r=f.apply(this,arguments);
    /* 只喺運動頁真係顯示緊先重畫：root 留喺隱藏容器時 render 會 show() 返
       出嚟，喺家長區轉語言就會俾人踢返去運動頁（2026-12-15 子工作 B 實測） */
    try{render()}catch(e){} /* render() 內置 pageVisible() 守衛 */
    return r};
   w._sp371=true;window[k]=w;
  }
 }catch(e){}
});
})();
