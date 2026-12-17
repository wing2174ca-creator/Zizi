/* 《字字有故事》v3.71 統一版面殼（子任務 A：版面殼，未整合／未推送）
   只畫小朋友主頁今日區＋七區、家長六區殼、點解小百科分類殼，同呼叫現有
   函數；唔複製內容、唔改進度／星星／PIN／儲存鍵／格式、滿星唔鎖入口。
   載入次序要求（見 接駁說明-版面.md）：entry368→feat363→science369→
   unify371→back370。區頁用現有 #v2zone＋穩定唯一 h2；家長保留
   V222.ptab('prog|plan|rec|print|ca|set') onclick 格式，俾 back370 還原。
   圖：按 最終圖片目標清單.json 門面鍵（D01–D51），base64 JSON bundle
   按區懶載入＋重試；圖未齊／載唔到出漸變底＋文字，唔白頁、照撳得。
   新文案一律 [粵,國,EN]；EB2 介面英文（學緊嘅中文字本身保留）。
   預留 hooks：ZZ371_SPORTS.open()、ZZ371_STORY.open()、ZZ371_REC.open()。
   唔做：寵物小屋／雙人／節日住／點解新 46 篇（空分類唔顯示）。 */
(function(){
'use strict';
if(window.ZZ371)return;
function el(id){return document.getElementById(id)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function zh(a){return cmn()?a[1]:a[0]}
function T(a){var e=eb();if(e===2)return esc(a[2]);
 if(e===1)return esc(zh(a))+' <span class="u371-en">· '+esc(a[2])+'</span>';
 return esc(zh(a))}
function Ts(a){return eb()===2?a[2]:zh(a)}
function prof(){try{var P0=V2.getProfiles();if(!P0||!P0.profiles||!P0.profiles.length)return null;
 for(var i=0;i<P0.profiles.length;i++)if(P0.profiles[i].id===P0.current)return P0.profiles[i];
 return P0.profiles[0]}catch(e){return null}}
function chosen(){var c=null;try{c=sessionStorage.getItem('v2chosen')}catch(e){}
 if(!c){try{c=localStorage.getItem('v2chosen')}catch(e){}}return !!c}

var U={
 today:['今日','今天','Today'],lesson:['今日課堂','今天的課堂',"Today's lesson"],
 lessonD:['複習、學新字、玩遊戲、描紅，約 10 分鐘','複習、學新字、玩遊戲、描紅，約 10 分鐘','Review, new characters, a game and tracing — about 10 minutes'],
 done:['今日完成咗喇','今天完成了','Done for today'],
 daily:['今日一字','今天一個字','Character of the day'],
 challenge:['挑戰','挑戰','Try it'],seeChar:['睇睇個字','看看這個字','See the character'],
 review:['到期複習','到期複習','Review due'],
 reviewN:['有字等你溫一溫','有字等你複習','Characters waiting for review'],
 review0:['今日冇到期字，好叻','今天沒有到期字，很棒','Nothing due today — well done'],
 plan:['今日任務','今天的任務',"Today's plan"],
 mission:['今日親子小任務','今天的親子小任務','Family mini mission'],
 learned:['已學','已學','Learned'],chars:['字','字','characters'],
 parent:['家長','家長','Parents'],home:['主頁','主頁','Home'],back:['返回','返回','Back'],
 zones:['去邊度玩？','去哪裡玩？','Where to?'],
 soon:['呢度好快就開，玩住其他先啦。','這裡很快就開，先玩其他的吧。','This opens soon — try something else for now.'],
 missing:['呢個功能而家開唔到，玩住其他先啦。','這個功能現在開不了，先玩其他的吧。','That is not available just now — try something else.'],
 pickLevel:['揀級別','選級別','Choose a level'],
 sent:['例句','例句','Sentences'],wordG:['組詞','組詞','Word building'],rad:['部首','部首','Radicals'],
 writeFirst:['先揀一隻字，先至描紅','先選一個字，再描紅','Pick a character first, then trace it'],
 general:['通用','通用','General'],
 why:['點解小百科','為什麼小百科','Why, Why, Why?'],
 nature:['自然與天氣','自然與天氣','Nature and weather'],
 natureD:['雪、彩虹、極光等18篇','雪、彩虹、極光等18篇','Snow, rainbows, northern lights — 18 stories'],
 parea:['家長區','家長區','Parent area'],
 child:['現時小朋友','目前的小朋友','Current child'],
 shared:['錄音全機共用，唔跟小朋友檔案走。','錄音全機共用，不跟小朋友檔案走。','Recordings are shared on this device, not tied to one child.'],
 recOpen:['打開家長錄音','打開家長錄音','Open parent recording'],
 recIdiom:['錄成語同寓言故事','錄成語和寓言故事','Record idiom and fable stories'],
 recN:['已錄','已錄','Recorded'],
 lessonAuto:['今日課堂由 App 按到期複習同進度自動編排，而家冇家長設定項目；想自己揀字，用下面嘅自訂字表。','今天的課堂由 App 按到期複習和進度自動編排，現在沒有家長設定項目；想自己選字，用下面的自訂字表。',"Today's lesson is built automatically from review due and progress; there are no parent settings for it yet. To choose characters yourself, use a custom word list below."],
 langSound:['語言與聲音','語言與聲音','Language and sound'],
 sound:['音效開關','音效開關','Sound on/off'],voice:['粵語／國語','粵語／國語','Cantonese / Mandarin'],
 iface:['介面語言','介面語言','Interface language'],phon:['讀音顯示','讀音顯示','Pronunciation display'],
 profiles:['小朋友檔案','小朋友檔案','Child profiles'],
 switchTo:['轉去呢個小朋友','切換到這個小朋友','Switch to this child'],
 switchNote:['轉檔案會重新載入，之後入家長區要再打家長密碼。','切換檔案會重新載入，之後進家長區要再輸入家長密碼。','Switching reloads the app; the parent PIN is needed again afterwards.'],
 addChild:['去入口加小朋友','到入口新增小朋友','Add a child at the entrance'],
 privacy:['私隱政策','隱私政策','Privacy Policy'],
 privacyD:['喺新分頁打開完整私隱政策（privacy.html）。','在新分頁開啟完整的隱私政策（privacy.html）。','Open the full privacy policy (privacy.html) in a new tab.'],
 danger:['危險操作','危險操作','Danger zone'],
 dangerD:['以下操作唔可以還原。做之前，建議先匯出備份。','以下操作不可以還原。進行之前，建議先匯出備份。','These actions cannot be undone. Export a backup first.'],
 clearD:['清除紀錄要撳兩次先會清除。','清除紀錄要按兩次才會清除。','Clearing records takes two taps.'],
 importD:['匯入備份會覆蓋而家所有小朋友嘅進度同設定；揀好檔案後會再請你確認，取消就唔會改任何資料。','匯入備份會覆蓋目前所有小朋友的進度和設定；選好檔案後會再請你確認，取消就不會更改任何資料。','Importing a backup overwrites all children’s progress and settings on this device. You will be asked to confirm after choosing a file; cancelling changes nothing.'],
 delChild:['刪除現時小朋友檔案','刪除目前的小朋友檔案','Delete the current child profile'],
 sportsSticker:['🏅 得到新貼紙：加拿大主要運動','🏅 得到新貼紙：加拿大主要運動','🏅 New sticker: Canadian sports'],
 diversitySticker:['🏅 得到新貼紙：我們不同，也能做朋友','🏅 得到新貼紙：我們不同，也能做朋友','🏅 New sticker: Different and Friends'],
 printNote:['列印同工作紙喺下面；自訂字表列印喺「學習安排」嘅字表入面。','列印和工作紙在下面；自訂字表列印在「學習安排」的字表裡。','Printing and worksheets are below; custom list printing is inside the word lists under Learning plan.']
};
/* 七區：[id, 名, 說明, 圖（bundle:鍵；''=動態造型）] */
var ZONES=[
 ['z1',['學中文字','學中文字','Learn Chinese'],['字卡、寫字、偵探','字卡、寫字、偵探','Cards, writing, detective'],'home:zone-chinese'],
 ['z2',['故事書房','故事書房','Story room'],['故事、成語、寓言、童謠','故事、成語、寓言、童謠','Stories, idioms, fables, rhymes'],'home:zone-stories'],
 ['z3',['遊戲樂園','遊戲樂園','Games'],['聽音、配對、氣球','聽音、配對、氣球','Listening, matching, balloons'],'home:zone-games'],
 ['z4',['加拿大小鎮','加拿大小鎮','Canada town'],['地圖、唐人街、朋友、運動','地圖、唐人街、朋友、運動','Map, Chinatown, friends, sports'],'home:zone-canada'],
 ['z5',['生活探索','生活探索','Explore'],['安全、常識、點解','安全、常識、為什麼','Safety, health, why'], 'home:zone-life'],
 ['z6',['英文與數學','英文與數學','English and maths'],['English、數學、曲奇','English、數學、餅乾','English, maths, cookies'],'home:zone-enmath'],
 ['z7',['我的造型與收藏','我的造型與收藏','My look and collection'],['造型、星星、貼紙','造型、星星、貼紙','Look, stars, stickers'],'']
];
function C(img,t,d,act){return {img:img,t:t,d:d,act:act}}
var CARDS={
 z1:[
  C('z1:door-z1-cards',['分級字卡','分級字卡','Character cards'],['由牙牙班到進階十七','由牙牙班到進階十七','Nursery to Advanced 17'],'cards'),
  C('z1:door-z1-write',['寫字描紅','寫字描紅','Tracing'],['跟住筆順慢慢寫','跟著筆順慢慢寫','Write stroke by stroke'],'write'),
  C('z1:door-z1-search',['搵字搜尋','找字搜尋','Find a character'],['打字、粵拼、英文都得','打字、拼音、英文都可以','Type a character, sound or English'],'search'),
  C('z1:door-z1-fav',['收藏字','收藏字','Favourites'],['我鍾意嘅字','我喜歡的字','Characters I like'],'fav'),
  C('z1:door-z1-mistakes',['錯字複習','錯字複習','Tricky characters'],['再溫一溫較難嘅字','再複習較難的字','Review the tricky ones'],'mistakes'),
  C('z1:door-z1-wordlist',['我的字表','我的字表','My word lists'],['家長揀俾我嘅字','家長選給我的字','Lists made for me'],'wordlist'),
  C('z1:door-z1-zhuyin',['注音符號','注音符號','Zhuyin'],['認下注音符號','認識注音符號','Learn the zhuyin symbols'],'zhuyin'),
  C('z1:door-z1-radical',['部首家族','部首家族','Radical families'],['同一個家族嘅字','同一個家族的字','Characters in the same family'],'radical'),
  C('z1:door-z1-strokes',['筆順規則','筆順規則','Stroke order'],['邊一筆先？','哪一筆先？','Which stroke first?'],'strokes'),
  C('z1:door-detective',['形近字偵探','形近字偵探','Look-alike detective'],['分得清似樣嘅字','分清長得像的字','Spot look-alike characters'],'detective'),
  C('z1:door-z1-contrast',['字形對比','字形對比','Character contrast'],['兩個字有咩唔同','兩個字有什麼不同','How are they different?'],'contrast'),
  C('z1:door-z1-workshop',['造字工房','造字工房','Character workshop'],['合體、加一點、秘密','合體、加一點、秘密','Build and discover characters'],'workshop')],
 z2:[
  C('z2:door-storybook',['我嘅故事書','我的故事書','My storybook'],['自己作一本書','自己作一本書','Make your own book'],'storybook'),
  C('z2:door-z2-stories',['分級小故事','分級小故事','Stories by level'],['慢慢讀，答一題','慢慢讀，答一題','Read and answer'],'stories'),
  C('fab391t:door-idioms',['四字成語 113 句','四字成語 113 句','113 idioms'],['成語圖書館：故事同動畫','成語圖書館：故事和動畫','Idiom library: stories and animation'],'idioms'),
  C('fab391t:door-fables',['寓言故事 13 則','寓言故事 13 則','13 fables'],['龜兔賽跑同動物小故事','龜兔賽跑和動物小故事','The tortoise, the hare and more'],'fables'),
  C('z2:door-z2-rhymes',['兒歌童謠','兒歌童謠','Songs and rhymes'],['兩組童謠都在','兩組童謠都在','Both rhyme sets'],'rhymes'),
  C('z2:door-z2-reading',['短句閱讀','短句閱讀','Short reading'],['讀一小段','讀一小段','Read a short passage'],'reading'),
  C('z2:door-z2-talk',['情境對話','情境對話','Role-play'],['動物同安全對話','動物和安全對話','Animal and safety role-play'],'talk')],
 z3:[
  C('rpg374t:entry',['雪地文字冒險','雪地文字冒險','Snowy Word Adventure'],['完成 K2 後，五區 100 關','完成 K2 後，五區 100 關','After K2 — 100 stages in five zones'],'rpg'),
  C('z3:door-z3-listen',['聽音揀字','聽音選字','Listen and choose'],['聽到邊隻字？','聽到哪個字？','Which character did you hear?'],'listen'),
  C('z3:door-z3-match',['圖字配對','圖字配對','Picture match'],['圖畫配中文字','圖畫配中文字','Match pictures and characters'],'match'),
  C('z3:door-z3-balloon',['氣球捉字','氣球捉字','Balloon catch'],['捉住啱嘅氣球','捉住對的氣球','Catch the right balloon'],'balloon'),
  C('z3:door-z3-blocks',['字積木','字積木','Character blocks'],['砌下中文字','砌中文字','Build characters'],'blocks'),
  C('z3:door-z3-words',['組詞＋量詞','組詞＋量詞','Words and measure words'],['兩個字做朋友','兩個字做朋友','Characters make friends'],'words'),
  C('z3:door-z3-opposite',['相反詞配對','相反詞配對','Opposites'],['大同小、快同慢','大和小、快和慢','Big and small, fast and slow'],'opposite'),
  C('z3:door-z3-direction',['方向小遊戲','方向小遊戲','Directions'],['上落左右','上下左右','Up, down, left, right'],'direction'),
  C('z3:door-z3-dictation',['聽寫','聽寫','Dictation'],['聽完寫出嚟','聽完寫出來','Listen and write'],'dictation'),
  C('z3:door-z3-reorder',['重組句子','重組句子','Sentence building'],['排返好一句說話','排好一句話','Put the sentence in order'],'reorder'),
  C('z3:door-fm',['小肌肉訓練','小肌肉訓練','Fine motor'],['手指做運動','手指做運動','Finger exercises'],'fm'),
  C('z3:door-race',['動物賽跑','動物賽跑','Animal race'],['數學比賽','數學比賽','A maths race'],'race')],
 z4:[
  C('z4:door-map',['加拿大冒險地圖','加拿大冒險地圖','Canada adventure map'],['去小鎮唔同地方','去小鎮不同地方','Visit places in town'],'map'),
  C('z4:door-chinatown',['唐人街生活任務','唐人街生活任務','Chinatown missions'],['餐牌、市場、書店','餐牌、市場、書店','Menus, market, bookshop'],'missions'),
  C('z4:door-kindergarten',['加拿大幼稚園','加拿大幼稚園','Canadian kindergarten'],['上學、情緒、大自然','上學、情緒、大自然','School, feelings, nature'],'kindergarten'),
  C('div386t:door-diversity',['我們不同，也能做朋友','我們不同，也能做朋友','Different and Friends'],['同學、節日、尊重','同學、節日、尊重','Classmates, celebrations, respect'],'diversity'),
  C('z4:door-sports',['加拿大主要運動','加拿大主要運動','Canadian sports'],['冰球、滑雪、冰壺','冰球、滑雪、冰壺','Hockey, skiing, curling'],'sports'),
  C('z4:door-winter',['冬天點著衫','冬天怎麼穿衣服','Dressing for winter'],['凍唔凍，著幾多？','冷不冷，穿多少？','How cold, how many layers?'],'winter')],
 z5:[
  C('z5:door-safety',['安全','安全','Safety'],['動物、陌生人、迷路','動物、陌生人、迷路','Animals, strangers, getting lost'],'safety'),
  C('z5:door-hygiene',['常識與衛生','常識與衛生','Health and hygiene'],['洗手、刷牙、過馬路','洗手、刷牙、過馬路','Handwashing, teeth, roads'],'hygiene'),
  C('z5:door-why',U.why,U.natureD,'why')],
 z6:[
  C('z6:door-z6-english',['English','English','English'],['字母同英文字','字母和英文字','Letters and English words'],'english'),
  C('z6:door-z6-vocab',['英文生字','英文生字','English words'],['學校、食物、動物','學校、食物、動物','School, food, animals'],'vocab'),
  C('z6:door-z6-phonics',['Phonics 角落','Phonics 角落','Phonics corner'],['聽下英文聲音','聽聽英文聲音','Hear English sounds'],'phonics'),
  C('z6:door-z6-maths',['數學','數學','Maths'],['數數、加減、形狀','數數、加減、形狀','Counting, sums, shapes'],'maths'),
  C('z6:door-z6-tenframe',['十格板','十格板','Ten frame'],['加幾多先至係 10？','加多少才是 10？','How many more make 10?'],'tenframe'),
  C('z6:door-z6-mth6',['小六數學','小六數學','Grade 6 maths'],['大個啲嘅數學','大一點的數學','Maths for older kids'],'mth6'),
  C('z6:door-cookies',['貓貓賣曲奇','貓貓賣餅乾','The cookie cat'],['故事數學','故事數學','Story maths'],'cookies'),
  C('z3:door-race',['動物賽跑','動物賽跑','Animal race'],['數學比賽','數學比賽','A maths race'],'race')],
 z7:[
  C('',['我的造型','我的造型','My look'],['換衫、眼鏡、寵物','換衣服、眼鏡、寵物','Clothes, glasses, pets'],'avatar'),
  C('z7:door-stickers',['貼紙簿','貼紙簿','Sticker book'],['貼紙同連續獎勵','貼紙和連續獎勵','Stickers and streak rewards'],'stickers'),
  C('z1:door-z1-fav',['收藏字','收藏字','Favourites'],['我鍾意嘅字','我喜歡的字','Characters I like'],'fav')]
};
/* v175：按 act 代號查找卡（不再寫死索引，加卡不會令兒歌／對話／重組句子標題錯位） */
function cardT(zone,act){var a=CARDS[zone]||[];
 for(var i=0;i<a.length;i++)if(a[i].act===act)return a[i].t;
 return ['','','']}
var LEVELS=[['N',['牙牙班 N','牙牙班 N','Nursery N']],['K',['低班 K1','低班 K1','Lower K1']],
 ['K2',['中班 K2','中班 K2','Middle K2']],['K3',['高班 K3','高班 K3','Upper K3']],
 ['A',['進階一','進階一','Advanced 1']]];
(function(){var zhN='二三四五六七八九十'.split('');
 for(var i=1;i<=16;i++){var n=i+1,nm=n<=10?zhN[n-2]:('十'+(n===10?'':zhN[n-11]||''));
  if(n===11)nm='十一';if(n===12)nm='十二';if(n===13)nm='十三';if(n===14)nm='十四';
  if(n===15)nm='十五';if(n===16)nm='十六';if(n===17)nm='十七';
  LEVELS.push(['P'+i,['進階'+nm,'進階'+nm,'Advanced '+n]])}
 LEVELS.push(['SUP',['常用補充','常用補充','Common extras']])})();
/* 進階 例句/組詞/部首 現有模組（對照表 104–154，唔捏造） */
var ADV={A:'V248',P1:'V219',P2:'V223',P3:'V224',P4:'V225',P5:'V236',P6:'V237',P7:'V238',
 P8:'V239',P9:'V240',P10:'V241',P11:'V242',P12:'V243',P13:'V244',P14:'V245',P15:'V246',P16:'V247'};
var PZONES=[
 ['prog',['學習進度','學習進度','Progress'],'parent:parent-progress'],
 ['plan',['學習安排','學習安排','Learning plan'],'parent:parent-plan'],
 ['rec',['家長錄音','家長錄音','Parent recording'],'parent:parent-recording'],
 ['print',['列印工作紙','列印工作紙','Print worksheets'],'parent:parent-print'],
 ['ca',['加拿大與錦囊','加拿大與錦囊','Canada and tips'],'parent:parent-canada'],
 ['set',['設定與資料','設定與資料','Settings and data'],'parent:parent-settings']];

/* ---------- 圖 bundle：按區懶載入、重試、漸變文字 fallback ---------- */
var BUNDLES={home:'unify371-home-img.json',z1:'unify371-z1-img.json',z2:'unify371-z2-img.json',
 z3:'unify371-z3-img.json',z4:'unify371-z4-img.json',z5:'unify371-z5-img.json',
 z6:'unify371-z6-img.json',z7:'unify371-z7-img.json',parent:'unify371-parent-img.json',
 why372t:'why372t-img.json',why373t:'why373t-img.json',rpg374t:'rpg374t-img.json',
 div386t:'diversity393t-img.json',fab391t:'fables391t-img.json'};
var B={};
function loadB(k){
 if(!BUNDLES[k])return;var b=B[k]||(B[k]={s:0,d:null,n:0});
 if(b.s===1||b.s===2)return;b.s=1;
 (function go(){
  fetch(BUNDLES[k]).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){if(!j||typeof j!=='object'||Array.isArray(j))throw new Error('bad');
   b.d=j;b.s=2;b.n=0;fillImgs()})
  .catch(function(){var n=b.n;b.n=n+1;
   if(n<3)setTimeout(go,[1200,3500,8000][n]);
   else{b.n=0;b.s=0} /* 漸變底照用；下次入區再試，永遠唔鎖死 */});
 })();
}
function imgUrl(spec){var p=String(spec||'').split(':'),b=B[p[0]];
 var u=b&&b.d&&b.d[p.slice(1).join(':')];
 return (typeof u==='string'&&/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(u))?u:''}
function fillImgs(){try{
 document.querySelectorAll('[data-u371img]').forEach(function(s){
  var u=imgUrl(s.getAttribute('data-u371img'));
  if(u&&!s.querySelector('img'))s.innerHTML='<img src="'+u+'" alt="" draggable="false">'});
}catch(e){}}
function media(spec,label,cls){
 if(!spec)return '<span class="u371-media '+(cls||'')+'">'+avatarHTML()+'</span>';
 loadB(spec.split(':')[0]);var u=imgUrl(spec);
 return '<span class="u371-media '+(cls||'')+'" data-u371img="'+esc(spec)+'">'
  +(u?'<img src="'+u+'" alt="" draggable="false">'
     :'<span class="u371-fb" aria-hidden="true">'+esc(Ts(label))+'</span>')+'</span>';
}
function avatarHTML(){try{
  var p=prof(),A=window.AV259&&AV259._297,W=window.ENTRY368&&ENTRY368._test&&ENTRY368._test.wornOf;
  if(p&&A&&A.stage&&W)return A.stage(W(p),{});
 }catch(e){}
 return '<span class="u371-fb" aria-hidden="true">'+esc(Ts(ZONES[6][1]))+'</span>'}

/* ---------- CSS（規格：entry368 基準，唔硬編白底，唔全域擴 body） ---------- */
try{
 var st=document.createElement('style');
 st.textContent=
  '#u371legacy{display:none!important}'
 +'.u371{max-width:880px;margin:0 auto;padding:14px 2px 36px;box-sizing:border-box}'
 +'.u371-p{max-width:920px}'
 +'.u371-en{font-size:12px;font-weight:400;color:var(--acc2)}'
 +'.u371 h2{font-size:28px;font-weight:900;color:var(--ink);margin:8px 0 4px}'
 +'.u371 h3.u371-sec{font-size:20px;font-weight:900;color:var(--ink);margin:20px 0 10px}'
 +'.u371-top{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:var(--card);border:2px solid var(--line);border-radius:22px;padding:10px 14px;box-shadow:0 5px 14px rgba(155,95,43,.14)}'
 +'.u371-av{width:72px;height:72px;flex:0 0 auto;border-radius:18px;overflow:hidden;position:relative;background:linear-gradient(180deg,#ffe9cf,#fdf3dc)}'
 +'.u371-who{flex:1;min-width:120px}.u371-who b{font-size:21px;font-weight:900;color:var(--ink)}'
 +'.u371-who small{display:block;font-size:14px;color:var(--sub);margin-top:2px}'
 +'.u371-pill{min-height:46px;border-radius:999px;border:2px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-weight:800;font-size:15px;padding:6px 14px;cursor:pointer}'
 +'.u371-bar{display:flex;align-items:center;gap:10px;margin:4px 0 8px}'
 +'.u371-bar .u371-pill{min-height:52px}.u371-bar .sp{flex:1}'
 +'.u371-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}'
 +'@media(min-width:640px) and (max-width:899px){.u371-grid{grid-template-columns:repeat(3,1fr)}}'
 +'@media(min-width:900px){.u371-grid{grid-template-columns:repeat(4,1fr)}}'
 +'.u371-card{font:inherit;text-align:left;padding:0;overflow:hidden;cursor:pointer;border:2px solid var(--line);border-radius:22px;background:var(--card);color:var(--ink);display:flex;flex-direction:column;box-shadow:0 5px 14px rgba(155,95,43,.14);-webkit-tap-highlight-color:transparent;min-height:56px}'
 +'.u371-card:active{transform:scale(.98)}'
 +'.u371-imgbtn{display:block;width:100%;padding:0;border:0;background:none;cursor:pointer;font:inherit;-webkit-tap-highlight-color:transparent}'
 +'.u371-imgbtn:focus-visible{outline:3px solid var(--acc,#e07a2f);outline-offset:-3px}'
 +'.u371-wide{grid-column:1/-1}'
 +'@media(min-width:640px){.u371-wide{grid-column:auto}}'
 +'.u371-media{position:relative;display:block;aspect-ratio:4/3;overflow:hidden;background:linear-gradient(180deg,#bfe6f5 0,#ffe3c2 58%,#cde8b8 100%)}'
 +'.u371-media.hero{aspect-ratio:2/1}'
 +'.u371-media>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}'
 +'.u371-fb{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:12px;font-size:20px;font-weight:900;color:#7a4a1e}'
 +'.u371-meta{flex:1;display:flex;flex-direction:column;gap:3px;padding:10px 12px 13px;min-height:76px;box-sizing:border-box}'
 +'.u371-meta b{font-size:19px;font-weight:900;line-height:1.25}'
 +'.u371-meta small{font-size:14px;color:var(--sub);line-height:1.4}'
 +'.u371-big{width:100%;border-radius:24px;margin:14px 0}'
 +'.u371-big .u371-meta b{font-size:23px}'
 +'.u371-chips{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}'
 +'.u371-chip{min-height:52px;border-radius:999px;border:2px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-weight:800;font-size:16px;padding:8px 18px;cursor:pointer}'
 +'.u371-chip.on{background:var(--acc);border-color:var(--acc);color:#fff}'
 +'.u371-btn{min-height:54px;border:0;border-radius:16px;background:var(--acc);color:#fff;font:inherit;font-size:17px;font-weight:900;cursor:pointer;padding:8px 18px;margin:4px 6px 4px 0}'
 +'.u371-btn2{min-height:54px;border:2px solid var(--line);border-radius:16px;background:var(--card);color:var(--ink);font:inherit;font-size:16px;font-weight:800;cursor:pointer;padding:8px 18px;margin:4px 6px 4px 0}'
 +'.u371-note{background:var(--card);border:2px solid var(--line);border-radius:20px;padding:14px 16px;margin:12px 0;color:var(--ink);line-height:1.6}'
 +'.u371-danger{border:2px solid var(--no);border-radius:20px;padding:14px 16px;margin:22px 0 8px;background:var(--card)}'
 /* 家長青色殼 */
 +'.u371-ptop{background:linear-gradient(180deg,#d3efe9,var(--card));border:2px solid #1f7a6d}'
 +'.u371-ptabs{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}'
 +'.u371-ptabs button{min-height:52px;border-radius:999px;border:2px solid #1f7a6d;background:var(--card);color:#14594f;font:inherit;font-weight:900;font-size:16px;padding:8px 16px;cursor:pointer}'
 +'.u371-ptabs button.on{background:#1f7a6d;color:#fff}'
 +'.u371-p .u371-btn{background:#1f7a6d}'
 +'.u371-p a.u371-btn2{display:inline-flex;align-items:center;box-sizing:border-box;text-decoration:none}'
 +'.u371-p select,.u371-p input{min-height:50px;font:inherit;font-size:16px;border:2px solid var(--line);border-radius:14px;background:var(--bg);color:var(--ink);padding:8px 12px;max-width:100%}'
 +'#pg .story,#pg .warn{border-radius:20px}'
 +'.u371-hid{display:none!important}'
 +'#u371pshell{display:block!important}' /* V222 applyP 遲到都唔可以收埋殼 */
 +'#pg [data-u371pg].v222hid:not(.u371-hid){display:block!important}'
 /* PIN：只改畫風，AUD364 邏輯／id／鍵盤不變；數字鍵原有 72px */
 +'#a364page{border:3px solid #1f7a6d!important;border-radius:24px!important;background:linear-gradient(180deg,#d3efe9 0,var(--card) 180px)!important;box-shadow:0 6px 18px rgba(20,89,79,.18);padding:20px 16px}'
 +'#a364pad button{min-height:64px!important;border-radius:18px!important}'
 +'#a364dots span{border-color:#1f7a6d!important}'
 /* 子工作D 真瀏覽器截圖修復（2026-12-15）：
    浮動頭像喺新殼會遮語言／主頁掣（新殼已有頭像同主頁掣，舊學習頁照留）；
    平板新殼俾 body 560px 夾住（規格 880/920，只喺新殼／運動／點解／家長頁放寬，
    舊遊戲頁不變）；造型舞台係正方形，入 4:3 圖位要成身入鏡唔裁腰；
    幼稚園／常識新圖唔好縮到 58px 縮圖；點解朗讀掣夠觸控尺寸；
    今日課堂固定列唔遮返回掣；深色家長青色要有對比。 */
 +'body:has(#home:not(.hide) .u371) #avcorner,body:has(#v2zone:not(.hide) .u371) #avcorner{display:none!important}'
 +'@media(min-width:640px){body:has(#home:not(.hide) .u371),body:has(#v2zone:not(.hide) .u371),body:has(#v2zone:not(.hide) #sp371root),body:has(#nw:not(.hide) #sp371root),body:has(#v2zone:not(.hide) #sci369root){max-width:908px}body:has(#parent:not(.hide)){max-width:948px}}'
 +'.u371-media>.avstage297{position:absolute;inset:0;margin:auto;height:100%;width:auto;aspect-ratio:1/1}'
 +'@media(max-width:639px){.u371-wide .u371-media{aspect-ratio:2/1}}'
 +'.u371-p .u371-meta{min-height:0}'
 +'#parent>.bar #pe{display:none}'
 +'#nw .grid .tileimg,#hy .grid .tileimg{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;display:block;border-radius:14px}'
 +'#nw .grid .cell .e,#hy .grid .cell .e{height:auto;min-height:0}'
 +'#nw .topimg,#hy .topimg{width:min(100%,340px);height:auto;aspect-ratio:4/3;object-fit:cover}'
 +'#hy .ceimg{width:64px;height:64px;object-fit:cover;border-radius:12px}'
 +'#sci369root .btn.l{min-height:46px;min-width:52px}'
 +'body:has(#v267bar[style*="display: flex"]){padding-top:88px!important}'
 /* 子工作E 截圖缺陷修復（2026-12-15）：
    雙語詞卡列印／預覽／21 組主題勾選喺家長列印區（PIN 後）已有同一套
    V2.printCards／previewPrint／printAll／printTog 控制，兒童幼稚園頁唔再重複顯示；
    舊科目分頁換行唔截斷；手機幼稚園入口兩欄大卡；平板幼稚園／常識入口放寬，
    內頁放寬至 680px 閱讀闊度（運動頁不變）；今日課堂同幼稚園／常識入口隱藏
    浮動頭像，唔遮題數同分頁，其他學習頁照舊常駐。 */
 +'#nw>p:has(.v2printbtn),#nw>.v2printsel{display:none!important}'
 +'#nw>.tabs,#hy>.tabs{flex-wrap:wrap;overflow-x:visible;row-gap:6px}'
 +'@media(max-width:639px){#nw:has(>.tabs)>.grid{grid-template-columns:repeat(2,1fr)}}'
 +'@media(min-width:640px){body:has(#nw:not(.hide)),body:has(#hy:not(.hide)){max-width:908px}'
 +'#nw:not(:has(>.tabs)):not(:has(#sp371root)):not(:has(#dv386root)),#hy:not(:has(>.tabs)){max-width:680px;margin-left:auto;margin-right:auto}}'
 +'body:has(#v267bar[style*="display: flex"]) #avcorner,body:has(#nw:not(.hide)>.tabs) #avcorner,body:has(#hy:not(.hide)>.tabs) #avcorner{display:none!important}'
 +'@media(prefers-color-scheme:dark){.u371-ptop{background:linear-gradient(180deg,#17463e,var(--card))}'
 +'.u371-ptabs button{color:#8fe0d1;border-color:#2f8a7a}'
 +'#a364page{background:linear-gradient(180deg,#17463e 0,var(--card) 180px)!important}}';
 document.head.appendChild(st);
}catch(e){}

/* ---------- 舊錨點：搬入隱藏 legacy 保留，唔雙重顯示 ---------- */
function legacy(){
 var h=el('home');if(!h)return null;
 var l=el('u371legacy');
 if(!l){
  l=document.createElement('div');l.id='u371legacy';l.setAttribute('aria-hidden','true');
  Array.prototype.slice.call(h.children).forEach(function(c){l.appendChild(c)});
  h.appendChild(l);
 }
 if(!el('u371home')){var s=document.createElement('div');s.id='u371home';h.insertBefore(s,l)}
 return l;
}
function rescue(){ /* 重畫前救返會再用嘅現有節點，唔俾 innerHTML 食咗 */
 var l=legacy();if(!l)return;
 ['grid','v2searchwrap','ms308tile'].forEach(function(id){
  var e=el(id);if(e&&e.parentNode!==l&&!l.contains(e))l.appendChild(e)});
}
function ensureAnchors(){ /* 舊模組成版換 #v2zone 可能食咗搬過去嘅節點：補返空錨點，draw 會重填 */
 var l=legacy();if(!l)return;
 /* back370 還原 innerHTML 可能出重複 id：留第一個 */
 ['grid','due','daily','v2searchwrap'].forEach(function(id){
  var all=document.querySelectorAll('#'+id);
  for(var i=1;i<all.length;i++)all[i].parentNode&&all[i].parentNode.removeChild(all[i])});
 ['daily','due','grid'].forEach(function(id){
  if(!el(id)){var d=document.createElement('div');d.id=id;l.appendChild(d)}});
 if(!el('stars')){var p=document.createElement('p');
  p.innerHTML='<span id="stars">0</span><span id="tot">0</span><span id="avwallet"></span>'
   +'<button id="sb"></button><button id="vm"></button>'
   +['N','K','K2','K3'].map(function(x){return '<button id="t'+x+'"></button>'}).join('');
  l.appendChild(p)}
}
function cardHTML(c,wide){
 return '<button type="button" class="u371-card'+(wide?' u371-wide':'')+'" data-u371act="'+esc(c.act)+'" '
  +'onclick="ZZ371.go(\''+esc(c.act)+'\')">'+media(c.img,c.t)
  +'<span class="u371-meta"><b>'+T(c.t)+'</b><small>'+T(c.d)+'</small></span></button>';
}
function langBtns(){
 return '<button type="button" class="u371-pill" onclick="togEB()">'
  +['🌐 中文','🌐 中＋EN','🌐 EN'][eb()]+'</button>'
  +'<button type="button" class="u371-pill" onclick="togVM()">'+(eb()===2?(cmn()?'Mandarin':'Cantonese'):(cmn()?'國語':'粵語'))+'</button>';
}
var VIEW=null,SRC=null; /* SRC：舊內頁來源（記憶體 only，唔加儲存鍵）；{t:'zone',id}|{t:'cards',lv} */ /* {t:'home'}|{t:'zone',id}|{t:'cards',lv}|{t:'page',id}；舊內頁 = null */

/* ---------- 小朋友主頁 ---------- */
function renderHome(){
 ensureAnchors();
 var s=el('u371home');if(!s)return;
 var p=prof();if(!p)return; /* 攞唔到檔案唔白頁：留返舊內容喺 legacy 都唔郁殼 */
 rescue();
 var dueN=0,daily=null,planS=null,lessonDone=false;
 try{dueN=(typeof dueList==='function'?dueList():[]).length}catch(e){}
 try{daily=(typeof dailyChar==='function')?dailyChar():null}catch(e){}
 try{planS=window.V222&&V222.state&&V222.state()}catch(e){}
 try{lessonDone=!!(window.V267&&V267.doneToday&&V267.doneToday())}catch(e){}
 var learned=(el('stars')||{}).textContent||'0',wallet=(el('avwallet')||{}).textContent||'';
 var warn=el('warn'),warnH=(warn&&!warn.classList.contains('hide'))
  ?'<div class="u371-note">'+esc(warn.textContent)+'</div>':'';
 var name=eb()===2?String(p.name||'').replace(/^孩子\s*(\d+)$/,'Child $1'):(p.name||'');
 s.innerHTML='<div class="u371">'
  +'<div class="u371-top"><span class="u371-av">'+avatarHTML()+'</span>'
  +'<span class="u371-who"><b>'+esc(name)+'</b><small>'+T(U.learned)+' '+esc(learned)+' '+T(U.chars)
  +(wallet?'　<span style="white-space:nowrap">'+esc(wallet)+'</span>':'')+'</small></span>'+langBtns()
  +'<button type="button" class="u371-pill" onclick="gate()">🔒 '+T(U.parent)+'</button></div>'
  +warnH
  +'<h3 class="u371-sec">'+T(U.today)+'</h3>'
  +'<button type="button" class="u371-card u371-big" data-u371act="lesson" onclick="ZZ371.go(\'lesson\')">'
  +media('home:door-today',U.lesson,'hero')
  +'<span class="u371-meta"><b>'+T(U.lesson)+(lessonDone?' ✓ '+T(U.done):'')+'</b>'
  +'<small>'+T(U.lessonD)+'</small></span></button>'
  +'<div class="u371-grid">'
  +'<div class="u371-card" data-u371act="daily">'
  /* v3.73 真機：大圖本身係主要操作「挑戰」；「睇睇個字」留獨立次要按鈕 */
  +'<button type="button" class="u371-imgbtn" data-u371imgact="dailyQuiz" onclick="ZZ371.go(\'dailyQuiz\')" aria-label="'+esc(Ts(U.daily)+' · '+Ts(U.challenge))+'">'+media('home:door-daily',U.daily)+'</button>'
  +'<span class="u371-meta"><b>'+T(U.daily)+(daily?'　'+esc(daily.c):'')+'</b>'
  +'<span><button type="button" class="u371-btn" onclick="ZZ371.go(\'dailyQuiz\')">'+T(U.challenge)+'</button>'
  +'<button type="button" class="u371-btn2" onclick="ZZ371.go(\'dailySee\')">'+T(U.seeChar)+'</button></span></span></div>'
  +cardHTML(C('home:door-review',U.review,
      dueN?['有 '+dueN+' 隻字等你溫一溫','有 '+dueN+' 個字等你複習',dueN+' characters waiting for review']:U.review0,'review'))
  +cardHTML(C('home:door-mission',U.mission,
      ['同屋企人一齊做','和家人一起做','Do it with your family'],'mission'))
  +cardHTML(C('home:door-plan',U.plan,
      planS&&planS.total?[planS.done+' / '+planS.total,planS.done+' / '+planS.total,planS.done+' / '+planS.total]:U.plan,'plan'))
  +'</div><div id="u371missionslot"></div>'
  +'<h3 class="u371-sec">'+T(U.zones)+'</h3><div class="u371-grid">'
  +ZONES.map(function(z,i){
     return '<button type="button" class="u371-card'+(i===6?' u371-wide':'')+'" data-u371zone="'+z[0]+'" '
      +'onclick="ZZ371.zone(\''+z[0]+'\')">'+media(z[3],z[1])
      +'<span class="u371-meta"><b>'+T(z[1])+'</b><small>'+T(z[2])+'</small></span></button>'}).join('')
  +'</div></div>';
 /* 親子小任務：現有 #ms308tile 原節點搬入（文字／朗讀／完成／星星邏輯不變） */
 var mt=el('ms308tile'),slot=el('u371missionslot');
 if(mt&&slot)slot.appendChild(mt);
 if(!el('home').classList.contains('hide')){VIEW={t:'home'};SRC=null}
 fillImgs();
}

/* ---------- 區頁（#v2zone＋穩定 h2，back370 先分得開層） ---------- */
function showZone(html){
 rescue();
 var z=el('v2zone');
 if(!z){z=document.createElement('div');z.id='v2zone';document.body.appendChild(z)}
 z.innerHTML=html;
 try{show('v2zone')}catch(e){z.classList.remove('hide')}
 try{window.scrollTo(0,0)}catch(e){}
 fillImgs();
}
function bar(backAct){
 return '<div class="u371-bar"><button type="button" class="u371-pill" onclick="'+backAct+'">← '+T(U.back)+'</button>'
  +'<span class="sp"></span>'+langBtns()
  +'<button type="button" class="u371-pill" onclick="show(\'home\')" aria-label="'+esc(Ts(U.home))+'">🏠</button></div>';
}
function zonePage(id){
 var z=ZONES.filter(function(x){return x[0]===id})[0];if(!z)return;
 VIEW={t:'zone',id:id};SRC={t:'zone',id:id};
 showZone('<div class="u371">'+bar("show('home')")
  +'<h2>'+T(z[1])+'</h2><p class="sub">'+T(z[2])+'</p>'
  +'<div class="u371-grid">'+(CARDS[id]||[]).map(function(c){return cardHTML(c)}).join('')+'</div></div>');
}
function cardsPage(lv){
 lv=lv||(prof()&&prof().level)||'N';
 VIEW={t:'cards',lv:lv};
 var adv=ADV[lv];
 showZone('<div class="u371">'+bar("ZZ371.zone('z1')")
  +'<h2>'+T(cardT('z1','cards'))+'</h2><p class="sub">'+T(U.pickLevel)+'</p>'
  +'<div class="u371-chips">'+LEVELS.map(function(l){
     return '<button type="button" class="u371-chip'+(l[0]===lv?' on':'')+'" data-u371lv="'+l[0]+'" '
      +'onclick="ZZ371.cards(\''+l[0]+'\')">'+T(l[1])+'</button>'}).join('')+'</div>'
  +(adv?'<div class="u371-chips">'
     +[['sent',U.sent],['word',U.wordG],['rad',U.rad]].map(function(x){
        return '<button type="button" class="u371-chip" onclick="ZZ371.adv(\''+lv+'\',\''+x[0]+'\')">'+T(x[1])+'</button>'}).join('')
     +'</div>':'')
  +'<div id="u371gridslot"></div></div>');
 /* 現有 #grid 原節點＋tab()/draw()：字卡、摺疊、語言、open(i) 全部照舊 */
 ensureAnchors();
 var g=el('grid'),slot=el('u371gridslot');
 if(g&&slot)slot.appendChild(g);
 try{ if(typeof tab==='function')tab(lv); }catch(e){}
 /* tab→draw 會重畫隱藏主頁殼並 rescue #grid：搬返入嚟 */
 g=el('grid');slot=el('u371gridslot');
 if(g&&slot&&g.parentNode!==slot)slot.appendChild(g);
 VIEW={t:'cards',lv:lv};SRC={t:'cards',lv:lv};
}
function searchPage(){
 VIEW={t:'page',id:'search'};SRC={t:'zone',id:'z1'};
 showZone('<div class="u371">'+bar("ZZ371.zone('z1')")
  +'<h2>'+T(cardT('z1','search'))+'</h2><div id="u371searchslot"></div></div>');
 var w=el('v2searchwrap'),slot=el('u371searchslot');
 if(!w){ /* 節點俾舊模組食咗：用返現有 V210.doSearch 同原 id 重建輸入框 */
  w=document.createElement('div');w.id='v2searchwrap';
  w.innerHTML='<input id="v2search" type="search" autocomplete="off" style="width:100%;box-sizing:border-box;min-height:54px;font:inherit;font-size:17px;padding:10px 14px;border:2px solid var(--line);border-radius:16px;background:var(--card);color:var(--ink)">'
   +'<div id="v2searchres"></div>';
  var inp=w.querySelector('#v2search');
  if(inp)inp.addEventListener('input',function(){try{V210.doSearch(inp.value)}catch(e){}});
 }
 if(slot)slot.appendChild(w);
}
function subPage(id,title,backZone,inner){
 VIEW={t:'page',id:id};SRC={t:'zone',id:backZone};
 showZone('<div class="u371" data-u371page="'+esc(id)+'">'+bar("ZZ371.zone('"+backZone+"')")
  +'<h2>'+T(title)+'</h2>'+inner+'</div>');
}
/* 點解小百科：自然與天氣 18 篇（SCI369）＋ why373 六類 46 篇。篇數、分類名同
   說明直接讀 WHY373，唔寫死第二份；模組載唔到時六類 items:0 自動唔顯示，
   唔會出死卡，自然與天氣照舊。feelings 卡圖喺 why373t，其餘首篇圖喺 why372t。 */
function why373Cat(id,img,act){
 var c=((window.WHY373&&WHY373.cats)||[]).filter(function(x){return x.id===id})[0];
 var n=0;try{n=window.WHY373?WHY373.counts()[id]||0:0}catch(e){}
 return {id:id,t:c?c.t:[id,id,id],d:c?c.d:['','',''],items:n,img:img,act:act};
}
var WHY_CATS=[
 {id:'nature',t:U.nature,d:U.natureD,items:18,img:'z5:door-why',act:'whyNature'},
 why373Cat('body','why372t:sleep','whyBody'),
 why373Cat('animals','why372t:butterfly','whyAnimals'),
 why373Cat('plants','why372t:seed','whyPlants'),
 why373Cat('home','why372t:mirror','whyAtHome'),
 why373Cat('town','why372t:plane','whyTown'),
 why373Cat('feelings','why373t:angry','whyFeelings')];
function whyPage(){
 var cats=WHY_CATS.filter(function(c){return c.items>0});
 subPage('why',U.why,'z5','<div class="u371-grid">'
  +cats.map(function(c){return cardHTML(C(c.img,c.t,c.d,c.act))}).join('')+'</div>');
}

/* ---------- 動作：全部呼叫現有函數，冇就安全 fallback ---------- */
function note(a){try{if(typeof toast==='function'){toast(Ts(a));return}}catch(e){}try{alert(Ts(a))}catch(e){}}
function need(ok,fn){if(!ok){note(U.missing);return false}VIEW=null;fn();return true}
function caCount(){ /* v170：37 基礎（V212.topics，不寫死）＋sports＋diversity＝39；冬天不在 topics，不計。
   產品決定（diversity-topic/說明.md 較低風險做法，整合報告記錄）：多元主題計入加拿大主題，
   「全部」徽章門檻 38→39；舊已完成鍵不動，已集齊 38 者顯示 38/39，完成新主題即回復全部徽章。 */
 try{
  if(window.V212&&V212.topics){var ks=Object.keys(V212.topics()||{}).filter(function(k){return k!=='sports'&&k!=='diversity'});
   var np=(V212.readNP&&V212.readNP())||{},d=0;ks.forEach(function(k){if(np[k]>0)d++});
   var sp=np.sports>0?1:0,dv=np.diversity>0?1:0;
   return {done:d+sp+dv,total:ks.length+2,baseDone:d,baseTotal:ks.length,
    sportsDone:!!sp,diversityDone:!!dv,allDone:(d+sp+dv)===(ks.length+2)};}
 }catch(e){} return null}
function fixCanadaCount(){ /* unify 擁有 39 顯示：NW.hub 舊層只計基礎主題（✅ d/37 或更舊 /30），
   這裏把幼稚園入口 p.sub 的完成計數改回 caCount，不改儲存 */
 try{var c=caCount();
  if(!c)return;
  var root=el('nw');if(!root)return;
  root.querySelectorAll('p.sub').forEach(function(p){
   var w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),n;
   while((n=w.nextNode())){
    if(/✅\s*\d+\s*\/\s*\d+/.test(n.nodeValue))
     n.nodeValue=n.nodeValue.replace(/✅\s*\d+\s*\/\s*\d+/,'✅ '+c.done+' / '+c.total);
    else if(/\/\s*30\b/.test(n.nodeValue))
     n.nodeValue=n.nodeValue.replace(/\d+\s*\/\s*30\b/,c.done+' / '+c.total).replace(/\/\s*30\b/,'/ '+c.total);
   }});
 }catch(e){}}

function wrapCanadaHub(n){try{if(window.NW&&typeof NW.hub==='function'&&!NW.hub._u371){
  var f=NW.hub;NW.hub=function(){var r=f.apply(this,arguments);fixCanadaCount();return r};NW.hub._u371=true;return}
 }catch(e){} if((n||0)<40)setTimeout(function(){wrapCanadaHub((n||0)+1)},150)}
wrapCanadaHub(0);
/* 運動貼紙提示：V212 checkDone 只認 IIFE 內 37 個 CA_KEYS，sports 首次完成冇
   「得到新貼紙」。呢度包 sports371 嘅 pick，淨係睇 isDone() 由未完成變完成
   先出同其他主題一樣嘅貼紙 toast（延遲少少，唔即刻冚走滿星提示）。完成／星星
   全部留返 sports371：滿星照完成、唔呼叫入賬、唔寫 star 日期、冇 +1 假星，
   本包裝唔寫任何儲存。連續日數／logDay 係 V212 IIFE 內部（v212OnTopicDone
   冇匯出），唔喺度複製一份 streak 邏輯，免兩套計法打架。 */
function wrapSportsPick(n){try{var s=window.ZZ371_SPORTS;
  if(s&&typeof s.pick==='function'&&!s.pick._u371){
   var f=s.pick;
   s.pick=function(){var was=false;try{was=!!s.isDone()}catch(e){}
    var r=f.apply(this,arguments);
    try{if(!was&&s.isDone())setTimeout(function(){note(U.sportsSticker)},800)}catch(e){}
    return r};
   s.pick._u371=true;return}
 }catch(e){} if((n||0)<40)setTimeout(function(){wrapSportsPick((n||0)+1)},150)}
wrapSportsPick(0);
/* v170 多元主題貼紙提示：同運動模式，只看 isDone() 由未完成變完成才出 toast，本包裝不寫儲存。 */
function wrapDiversityPick(n){try{var s=window.DIVERSITY386;
  if(s&&typeof s.pick==='function'&&!s.pick._u371){
   var f=s.pick;
   s.pick=function(){var was=false;try{was=!!s.isDone()}catch(e){}
    var r=f.apply(this,arguments);
    try{if(!was&&s.isDone())setTimeout(function(){note(U.diversitySticker)},800)}catch(e){}
    return r};
   s.pick._u371=true;return}
 }catch(e){} if((n||0)<40)setTimeout(function(){wrapDiversityPick((n||0)+1)},150)}
wrapDiversityPick(0);
/* 貼紙簿＋徽章 38（2026-12-15 staging 修）：V212 v212AddStk／v212AddBadges 只認
   IIFE 內 CA_KEYS(37)，unify 喺 drawStk／drawP 之後補運動貼紙、重寫三個加拿大
   徽章門檻（1／10／全部＝38）。只改顯示，唔改儲存；冬天唔計。badges215 轉語言
   會還原舊 37 文字，所以 togEB／togVM 之後再叫一次（見下面語言包裝）。 */
function fixCanadaSticker(){
 try{var box=el('v212stk'),c=caCount();if(!box||!c)return;
  function addCell(id,key,done,nm,emoji,locked){
   var cell=el(id);
   if(!cell){var g=box.querySelector('.grid');if(!g)return;
    cell=document.createElement('button');cell.id=id;cell.setAttribute('data-k',key);g.appendChild(cell)}
   cell.className='stk'+(done?'':' lock');
   cell.innerHTML='<span class="e">'+(done?emoji:'❓')+'</span><span class="c">'+(done?T(nm):'')+'</span>';
   cell.onclick=function(){if(done){try{if(typeof burst==='function')burst(cell,6)}catch(e){}}
    else{try{if(typeof toast==='function')toast(Ts(locked))}catch(e){}}};}
  var nmS=['加拿大主要運動','加拿大主要運動','Canadian sports'];
  try{var st=window.ZZ371_SPORTS&&ZZ371_SPORTS.sticker&&ZZ371_SPORTS.sticker();if(st&&st.name)nmS=st.name}catch(e){}
  addCell('u371sportstk','sports',
   !!(c.sportsDone||(window.ZZ371_SPORTS&&ZZ371_SPORTS.isDone&&ZZ371_SPORTS.isDone())),nmS,'🏒',
   ['完成「加拿大主要運動」呢個主題，就有貼紙！','完成「加拿大主要運動」這個主題，就有貼紙！','Finish the Canadian sports topic to earn this sticker!']);
  var nmD=['我們不同，也能做朋友','我們不同，也能做朋友','Different and Friends'];
  try{var sd=window.DIVERSITY386&&DIVERSITY386.sticker&&DIVERSITY386.sticker();if(sd&&sd.name)nmD=sd.name}catch(e){}
  addCell('u371divstk','diversity',
   !!(c.diversityDone||(window.DIVERSITY386&&DIVERSITY386.isDone&&DIVERSITY386.isDone())),nmD,'🤝',
   ['完成「我們不同，也能做朋友」呢個主題，就有貼紙！','完成「我們不同，也能做朋友」這個主題，就有貼紙！','Finish the Different and Friends topic to earn this sticker!']);
  var p=box.querySelector('p.sub');
  if(p)p.textContent=p.textContent.replace(/\d+\s*\/\s*\d+/,c.done+' / '+c.total);
 }catch(e){}}

function fixCanadaBadges(){
 try{var box=el('v2badges'),c=caCount();if(!box||!c)return;
  var chips=box.querySelectorAll('.v212cabadge');if(chips.length!==3)return;
  var defs=[
   [['加拿大初體驗','加拿大初體驗','Canada first try'],['完成 1 個加拿大主題','完成 1 個加拿大主題','Finish 1 Canada topic'],1],
   [['加拿大通','加拿大通','Canada explorer'],['完成 10 個加拿大主題','完成 10 個加拿大主題','Finish 10 Canada topics'],10],
   [['加拿大全部完成','加拿大全部完成','Canada complete'],
    ['完成全部 '+c.total+' 個加拿大主題','完成全部 '+c.total+' 個加拿大主題','Finish all '+c.total+' Canada topics'],c.total]];
  defs.forEach(function(x,i){var ok=c.done>=x[2],chip=chips[i];
   chip.classList.toggle('off',!ok);
   var prog=eb()===2?(c.done+' / '+x[2]+' '+(x[2]===1?'topic':'topics')):(c.done+' / '+x[2]+' 個主題');
   chip.innerHTML='🍁 '+T(x[0])+(ok?' ✅':'<br><small style="font-size:12px">'+T(x[1])+'（'+prog+'）</small>')});
 }catch(e){}}
['drawStk','drawP'].forEach(function(k){
 try{var f=window[k];
  if(typeof f==='function'&&!f._u371ca){
   var w=function(){var r=f.apply(this,arguments);
    if(k==='drawStk')fixCanadaSticker();else{fixCanadaBadges();try{organizeParent()}catch(e){}} /* 同步砌殼：drawP 沖走 shell 後唔等 170ms observer，back370 300ms 快照先見到 ptab .on */
    return r};
   w._u371ca=true;window[k]=w;}
 }catch(e){}
});
/* 舊內頁「← 返回」返所屬區（2026-12-15 staging，謹慎版）：只攔截 onclick 確切係
   show('home')、文字含返回／Back、唔喺新殼 .u371／家長／入口、而且有來源區嘅掣。
   🏠／首頁掣、舊模組自己嘅父層返回（NW.hub、hyM 等）、JS 派嘅 onclick 全部唔掂，
   照舊行。來源只存記憶體 SRC，主頁可見即清；浮動舊導航跳頁亦清，免 stale。 */
try{document.addEventListener('click',function(e){
 var b=e.target&&e.target.closest?e.target.closest('button'):null;if(!b)return;
 if(b.closest('#v231nav,#avcorner')){SRC=null;return}
 if(!SRC)return;
 if((b.getAttribute('onclick')||'').trim()!=="show('home')")return;
 if(!/返回|Back/.test(b.textContent||''))return;
 if(b.closest('.u371,#parent,#v2start,#home'))return;
 e.preventDefault();e.stopPropagation();
 var s=SRC;
 if(s.t==='cards')cardsPage(s.lv);else zonePage(s.id);
},true)}catch(e){}
var ACT={
 lesson:function(){need(window.V267&&V267.start,function(){V267.start()})},
 dailyQuiz:function(){need(typeof startQuiz==='function'&&typeof dailyChar==='function',function(){startQuiz([dailyChar()])})},
 dailySee:function(){need(typeof dailyChar==='function'&&typeof D!=='undefined',function(){
   var d=dailyChar();if(typeof tab==='function')tab(d.L);window.open(D.indexOf(d))})},
 review:function(){var l=[];try{l=dueList()}catch(e){}
   if(!l.length){note(U.review0);return}
   need(typeof startQuiz==='function',function(){startQuiz(dueList())})},
 plan:function(){need(window.V222&&V222.plan,function(){V222.plan()})},
 mission:function(){var t=el('ms308tile'); /* 任務原卡就喺主頁下面，捲過去 */
   if(t&&t.scrollIntoView)t.scrollIntoView({block:'center'});else note(U.missing)},
 cards:function(){cardsPage()},
 write:function(){if(window.cur&&cur.c&&typeof openWrite==='function'){VIEW=null;openWrite()}
   else{note(U.writeFirst);cardsPage()}},
 search:searchPage,
 fav:function(){need(window.V210&&V210.showFav,function(){V210.showFav()})},
 mistakes:function(){need(window.V210&&V210.renderReview,function(){V210.renderReview()})},
 wordlist:function(){need(window.V268&&V268.kidHome,function(){V268.kidHome()})},
 zhuyin:function(){need(window.V26&&V26.open,function(){V26.open('zhu')})},
 radical:function(){need(window.V26&&V26.open,function(){V26.open('rad')})},
 strokes:function(){need(window.V26&&V26.open,function(){V26.open('rule')})},
 detective:function(){need(window.FEAT363&&FEAT363.detective,function(){FEAT363.detective()})},
 contrast:function(){need(window.V227&&V227.contrast,function(){V227.contrast()})},
 workshop:function(){need(typeof zfM==='function',function(){zfM()})},
 storybook:function(){need(window.FEAT363&&FEAT363.storybook,function(){FEAT363.storybook()})},
 stories:function(){ /* ZZ371_STORY 如有 open() 就經佢（逐句高亮版），冇就現有清單 */
   if(window.ZZ371_STORY&&typeof ZZ371_STORY.open==='function'){VIEW=null;ZZ371_STORY.open();return}
   need(window.V220&&V220.storyList,function(){V220.storyList()})},
 idioms:function(){need(window.CY&&CY.open,function(){CY.open()})}, /* 對牛彈琴動畫在成語詳情內 */
 fables:function(){need(window.FAB391&&FAB391.list,function(){FAB391.list()})}, /* 龜兔賽跑動畫在寓言詳情內 */
 rhymes:function(){subPage('rhymes',cardT('z2','rhymes'),'z2',
   '<p><button type="button" class="u371-btn" onclick="ZZ371.go(\'rhymesA\')">'+T(['兒歌童謠一','兒歌童謠一','Rhymes 1'])+'</button>'
  +'<button type="button" class="u371-btn" onclick="ZZ371.go(\'rhymesB\')">'+T(['兒歌童謠二','兒歌童謠二','Rhymes 2'])+'</button></p>')},
 rhymesA:function(){need(window.V26&&V26.open,function(){V26.open('song')})},
 rhymesB:function(){need(window.V230&&V230.rhymes,function(){V230.rhymes()})},
 reading:function(){need(window.V26&&V26.open,function(){V26.open('read')})},
 talk:function(){subPage('talk',cardT('z2','talk'),'z2',
   '<p><button type="button" class="u371-btn" onclick="ZZ371.go(\'talkWild\')">'+T(['動物對話','動物對話','Animal role-play'])+'</button>'
  +'<button type="button" class="u371-btn" onclick="ZZ371.go(\'talkSafety\')">'+T(['安全對話','安全對話','Safety role-play'])+'</button></p>')},
 talkWild:function(){need(window.V220&&V220.wildTalk,function(){V220.wildTalk('wild')})},
 talkSafety:function(){need(window.V221&&V221.safetyTalk,function(){V221.safetyTalk()})},
 rpg:function(){if(window.RPG374&&typeof RPG374.open==='function'){VIEW=null;RPG374.open()}
   else note(U.missing)},
 listen:function(){need(typeof startQuiz==='function',function(){startQuiz()})},
 match:function(){need(typeof gMatch==='function',function(){gMatch()})},
 balloon:function(){need(typeof gBalloon==='function',function(){gBalloon()})},
 blocks:function(){need(typeof gBlocks==='function',function(){gBlocks()})}, /* gBuild 喺字積木內 */
 words:function(){need(window.V26&&V26.open,function(){V26.open('word')})},
 opposite:function(){need(window.V26&&V26.oppHome,function(){V26.oppHome()})},
 direction:function(){need(window.V221&&V221.dirHome,function(){V221.dirHome()})},
 dictation:function(){need(window.V227&&V227.dict,function(){V227.dict()})},
 reorder:function(){subPage('reorder',cardT('z3','reorder'),'z3','<div class="u371-chips">'
   +'<button type="button" class="u371-chip" onclick="ZZ371.reorder(null)">'+T(U.general)+'</button>'
   +LEVELS.filter(function(l){return /^P\d+$/.test(l[0])}).map(function(l){
      return '<button type="button" class="u371-chip" onclick="ZZ371.reorder(\''+l[0]+'\')">'+T(l[1])+'</button>'}).join('')
   +'</div>')},
 fm:function(){need(typeof fmM==='function',function(){fmM()})},
 race:function(){need(typeof RACE290_open==='function',function(){RACE290_open()})},
 map:function(){need(window.FEAT363&&FEAT363.map,function(){FEAT363.map()})},
 missions:function(){need(window.FEAT363&&FEAT363.missions,function(){FEAT363.missions()})},
 kindergarten:function(){need(window.NW&&NW.hub,function(){NW.hub();fixCanadaCount()})},
 diversity:function(){if(window.DIVERSITY386&&typeof DIVERSITY386.open==='function'){VIEW=null;DIVERSITY386.open({back:function(){zonePage('z4')}})}
   else note(U.soon)},
 sports:function(){if(window.ZZ371_SPORTS&&typeof ZZ371_SPORTS.open==='function'){VIEW=null;ZZ371_SPORTS.open({back:function(){zonePage('z4')}})}
   else note(U.soon)},
 winter:function(){need(window.NW&&NW.winter,function(){NW.winter()})},
 safety:function(){subPage('safety',cardT('z5','safety'),'z5',
   '<p><button type="button" class="u371-btn" onclick="ZZ371.go(\'safetyWild\')">'+T(['動物安全','動物安全','Animal safety'])+'</button>'
  +'<button type="button" class="u371-btn" onclick="ZZ371.go(\'safetySchool\')">'+T(['校園、陌生人、迷路','校園、陌生人、迷路','School, strangers, getting lost'])+'</button></p>')},
 safetyWild:function(){need(window.NW&&NW.go,function(){NW.go('wildlife')})},
 safetySchool:function(){need(window.NW&&NW.go,function(){NW.go('safety')})},
 hygiene:function(){need(typeof hyM==='function',function(){hyM()})},
 why:whyPage,
 whyNature:function(){need(window.SCI369&&SCI369.list,function(){SCI369.list()})},
 whyBody:function(){need(window.WHY373&&WHY373.category,function(){WHY373.category('body')})},
 whyAnimals:function(){need(window.WHY373&&WHY373.category,function(){WHY373.category('animals')})},
 whyPlants:function(){need(window.WHY373&&WHY373.category,function(){WHY373.category('plants')})},
 whyAtHome:function(){need(window.WHY373&&WHY373.category,function(){WHY373.category('home')})},
 whyTown:function(){need(window.WHY373&&WHY373.category,function(){WHY373.category('town')})},
 whyFeelings:function(){need(window.WHY373&&WHY373.category,function(){WHY373.category('feelings')})},
 english:function(){need(typeof sjH==='function',function(){sjH('e')})},
 vocab:function(){need(typeof EN2_M==='function',function(){EN2_M()})},
 phonics:function(){need(window.V221&&V221.phonicsHome,function(){V221.phonicsHome()})},
 maths:function(){need(typeof sjH==='function',function(){sjH('m')})},
 tenframe:function(){need(window.V221&&V221.tenFrame,function(){V221.tenFrame()})},
 mth6:function(){need(typeof MTH6_menu==='function',function(){MTH6_menu()})},
 cookies:function(){need(typeof CK285_open==='function',function(){CK285_open()})},
 avatar:function(){need(window.AV259&&AV259.open,function(){AV259.open()})},
 stickers:function(){need(typeof drawStk==='function',function(){show('stk');drawStk()})}
};

/* ---------- 家長六區：殼＋現有 render 節點，PIN 守衛完全唔掂 ---------- */
var pCur='prog',pTimer=0,pSig='';
/* 穩定 id 先；無 id 卡用 V222 已標嘅 data-pg，再按已知標題修正新區歸屬 */
var P_ID={v222top:'prog',v222rep:'prog',v266mastery:'prog',v2badges:'prog',
 v268lists:'plan',v221tips:'ca',p308wrap:'print',v217voice:'set',
 v217ppsec:'set',v222about:'set',v249aplsec:'set',v2weekly:'prog',v2wsentry:'print'};
function pZoneOf(e,carry){
 if(e.id&&P_ID[e.id])return P_ID[e.id];
 if(/^v2(p\d+|adv|sup)row$/.test(e.id||''))return 'prog'; /* 各級進度行穩定 id */
 var h=e.tagName==='H3'?e:(e.querySelector&&e.querySelector('h3'));
 var t=h?h.textContent:'';
 if(/自訂字表|Custom word lists?|下一批可以玩嘅字|Next characters/i.test(t))return 'plan';
 if(/家長錦囊|Parent tips|Tips for parents/i.test(t))return 'ca';
 if(/打印工作紙|雙語詞卡|迷宮|Print|worksheet|Bilingual/i.test(t))return 'print';
 var g=e.getAttribute&&e.getAttribute('data-pg');
 if(g==='tips')return t?(/下一批|Next characters/i.test(t)?'plan':'ca')
   :((carry==='plan'||carry==='ca')?carry:'ca'); /* 無標題內容行跟上一張卡（下一批三行曾跌去 ca，2026-12-15 DOM 核對） */
 if(g&&['prog','ca','print','set'].indexOf(g)>=0)return g;
 return carry||'prog';
}
function pItems(pg){
 var out=[];
 Array.prototype.forEach.call(pg.children,function(e){
  if(e.id==='v222tabs'||e.id==='u371pshell'||e.id==='u371danger')return;
  if(e.id==='v2parentextras')Array.prototype.forEach.call(e.children,function(c){out.push(c)});
  else out.push(e)});
 return out;
}
function pExtra(){
 var p=prof(),h='';
 if(pCur==='plan'){h+='<div class="u371-note"><b>'+T(U.lesson)+'</b><br>'+T(U.lessonAuto)+'</div>';
  /* v3.74 雪地冒險家長開啟：只喺過咗密碼嘅學習安排出現，逐兒童 */
  try{if(window.RPG374&&RPG374.parentHTML)h+=RPG374.parentHTML()}catch(e){}}
 if(pCur==='rec'){
  var n=0;try{n=Object.keys(V271._idx()).length}catch(e){}
  h+='<div class="u371-note"><b>'+T(PZONES[2][1])+'</b>　'+T(U.recN)+' '+n+'<br>'+T(U.shared)
   +'<p><button type="button" class="u371-btn" onclick="ZZ371.rec()">'+T(U.recOpen)+'</button>'
   +((window.ZZ371_REC&&(ZZ371_REC.openIdiom||ZZ371_REC.open||ZZ371_REC.idiom))
      ?'<button type="button" class="u371-btn" onclick="ZZ371.recIdiom()">'+T(U.recIdiom)+'</button>':'')
   +'</p></div>';
 }
 if(pCur==='print')h+='<div class="u371-note">'+T(U.printNote)+'</div>';
 if(pCur==='set'){
  var ps=[];try{ps=V2.getProfiles().profiles||[]}catch(e){}
  h+='<div class="u371-note"><b>'+T(U.langSound)+'</b><p>'
   +'<button type="button" class="u371-btn2" onclick="togEB()">'+T(U.iface)+'</button>'
   +'<button type="button" class="u371-btn2" onclick="togVM()">'+T(U.voice)+'</button>'
   +'<button type="button" class="u371-btn2" onclick="ZZ371.snd()">'+T(U.sound)+'</button>'
   +'<button type="button" class="u371-btn2" onclick="ZZ371.phon()">'+T(U.phon)+'</button></p></div>'
   +'<div class="u371-note"><b>'+T(U.profiles)+'</b>'
   +(p?'　'+esc(p.name||''):'')+'<p><select id="u371psel">'
   +ps.map(function(x){return '<option value="'+esc(x.id)+'"'+(p&&x.id===p.id?' selected':'')+'>'+esc(x.name||x.id)+'</option>'}).join('')
   +'</select> <button type="button" class="u371-btn2" onclick="ZZ371.switchChild()">'+T(U.switchTo)+'</button>'
   +'<button type="button" class="u371-btn2" onclick="ZZ371.addChild()">'+T(U.addChild)+'</button></p>'
   +'<small>'+T(U.switchNote)+'</small></div>'
   /* 私隱直達（對照表 299）：只喺 organizeParent 過咗 PIN、#parent 可見時砌嘅 set 殼出現。
      _blank＋noopener：privacy.html 係獨立文件，同頁跳會卸載 SPA、唔見 back370 記憶體
      歷史棧同 PIN 解鎖狀態，返回要重載；新分頁（TWA Custom Tab／iOS 內置分頁）閂咗／
      返回就返原 App 畫面，back370 唔受影響。privacy.html 已喺 sw F2 預載，斷網開得到。 */
   +'<div class="u371-note"><b>'+T(U.privacy)+'</b><br>'+T(U.privacyD)+'<p>'
   +'<a id="u371privacy" class="u371-btn2" href="privacy.html" target="_blank" rel="noopener">'+T(U.privacy)+'</a></p></div>';
  /* 危險卡唔放殼頂：ensureDanger() 喺 organizeParent 尾搬去 set 區底部（規格） */
 }
 return h;
}
/* 危險卡（規格：各區底部獨立紅邊卡，唔當眼、保留確認）：只搬現有按鈕節點，
   唔複製／唔重寫功能——清除紀錄 rs(this) 兩撳、匯入 V2.importBackup() 揀檔後
   confirm（取消零改動，隱藏 file input 同訊息留喺原備份卡，id 查找照行）、
   刪檔案 V2.deleteCurrent() 自帶 confirm＋最少留一個。逐項破壞性操作留原處：
   刪錄音（V271／rec371 全畫面，兩撳）、刪自訂字表（V268，兩撳）要對住嗰一項先
   有意義，搬走會失去對象。冪等：節點已就位就唔郁 DOM，免 MutationObserver 循環；
   部分重畫（轉語言換 extras）出新匯入掣時以新節點為準、清走舊掣，唔雙重。
   轉去其他家長區只隱藏唔刪除，免搬走咗嘅掣跟住唔見。 */
function ensureDanger(pg){
 var card=el('u371danger');
 if(!card){
  card=document.createElement('div');card.id='u371danger';card.className='u371-danger';
  card.setAttribute('data-u371pg','set');
  card.innerHTML='<b data-u371d="t"></b><p data-u371d="d"></p>'
   +'<p data-u371d="clear"></p><p id="u371d-clear"></p>'
   +'<p data-u371d="import"></p><p id="u371d-import"></p>'
   +'<p><button type="button" id="u371d-del" class="u371-btn2" onclick="ZZ371.delChild()"></button></p>';
 }
 var sig=eb()+'|'+(cmn()?'cmn':'yue');
 if(card.getAttribute('data-sig')!==sig){
  card.setAttribute('data-sig',sig);
  card.querySelector('[data-u371d="t"]').innerHTML=T(U.danger);
  card.querySelector('[data-u371d="d"]').innerHTML=T(U.dangerD);
  card.querySelector('[data-u371d="clear"]').innerHTML=T(U.clearD);
  card.querySelector('[data-u371d="import"]').innerHTML=T(U.importD);
  card.querySelector('#u371d-del').innerHTML=T(U.delChild);
 }
 function adopt(sel,slotId){
  var slot=card.querySelector('#'+slotId);if(!slot)return;
  var all=Array.prototype.slice.call(pg.querySelectorAll(sel));if(!all.length)return;
  var keep=all.filter(function(b){return !card.contains(b)})[0]||all[0];
  all.forEach(function(b){if(b!==keep&&b.parentNode)b.parentNode.removeChild(b)});
  if(keep.parentNode!==slot)slot.appendChild(keep);
 }
 adopt('button[onclick="rs(this)"]','u371d-clear');
 adopt('button[onclick="V2.importBackup()"]','u371d-import');
 if(pg.lastChild!==card)pg.appendChild(card);
 card.classList.remove('v222hid');
 card.classList.toggle('u371-hid',pCur!=='set');
}
function organizeParent(){
 var pg=el('pg'),par=el('parent');
 if(!pg||!par||par.classList.contains('hide'))return;
 /* PIN 守衛下 #parent 必定 hide（PIN 頁喺 #v2zone，過咗 PIN 節點仍喺 DOM，唔可以靠 #a364page 存在判斷） */
 var items=pItems(pg);
 if(!items.length)return;
 var shell=el('u371pshell');
 if(!shell){shell=document.createElement('div');shell.id='u371pshell'}
 /* 舊注入器（本週重點／語音測試）可能後到插喺殼前面：殼同分頁永遠第一（子工作D截圖實測） */
 if(pg.firstChild!==shell)pg.insertBefore(shell,pg.firstChild);
 /* 舊進階行 pbar 闊度漏咗 %（width:2.7 無效＝全滿）：只補返單位，唔改數字 */
 pg.querySelectorAll('.pbar i').forEach(function(i){var a=i.getAttribute('style')||'';
  var m=a.match(/width:\s*([0-9]+(?:\.[0-9]+)?)\s*(;|$)/);if(m)i.style.width=m[1]+'%'});
 var p=prof(),z=PZONES.filter(function(x){return x[0]===pCur})[0]||PZONES[0];
 var sig=[pCur,eb(),cmn()?'cmn':'yue',p&&p.id,p&&p.name,!!window.ZZ371_REC].join('|');
 if(sig!==pSig){
  pSig=sig;
  shell.innerHTML='<div class="u371 u371-p" style="padding-bottom:0">'
   +'<div class="u371-top u371-ptop"><span class="u371-who"><b>'+T(U.parea)+'</b>'
   +'<small>'+T(U.child)+'：'+esc(p?p.name||'':'')+(p&&p.level?'　'+esc(p.level):'')+'</small></span>'
   +langBtns()+'</div>'
   +'<div class="u371-ptabs">'+PZONES.map(function(x){
      /* onclick 格式照 back370 合約，唔可以改寫法 */
      return '<button type="button" class="'+(x[0]===pCur?'on':'')+'" onclick="V222.ptab(\''+x[0]+'\')">'+T(x[1])+'</button>'}).join('')
   +'</div>'
   +'<div class="u371-card" style="cursor:default">'+media(z[2],z[1],'hero')
   +'<span class="u371-meta"><b>'+T(z[1])+'</b></span></div>'
   +pExtra()+'</div>';
 }
 shell.classList.remove('v222hid','u371-hid'); /* V222 applyP 會當殼係普通卡隱藏 */
 var old=el('v222tabs');
 if(old){old.classList.add('u371-hid');
  old.querySelectorAll('button.on').forEach(function(b){b.classList.remove('on')})}
 var carry='prog';
 items.forEach(function(e){
  var g=pZoneOf(e,carry);
  if(e.tagName==='H3'||(e.querySelector&&e.querySelector('h3'))||P_ID[e.id])carry=g;
  e.setAttribute('data-u371pg',g);
  e.classList.remove('v222hid');
  e.classList.toggle('u371-hid',g!==pCur);
 });
 var ex=el('v2parentextras');if(ex)ex.classList.remove('u371-hid','v222hid');
 try{ensureDanger(pg)}catch(e){}
 fillImgs();
}
/* 唔好每次 mutation 都重計時：家長區多個舊注入器密密改 DOM，debounce 會俾人
   餓死（實測轉語言後 extras 重畫、危險卡唔再整理，匯入掣雙重）。已有排程就
   等佢行，行完之後嘅 mutation 會再排下一次。 */
function scheduleParent(){if(pTimer)return;pTimer=setTimeout(function(){pTimer=0;organizeParent()},170)}
/* 包 V222.ptab：舊鍵照行（V222 自己記分頁），新鍵 plan/rec 都交舊 applyP 行完
   先由 unify 顯示正確節點；back370 還原時叫 V222.ptab(m[1]) 一樣入到呢度。 */
function wrapPtab(){
 if(!window.V222||typeof V222.ptab!=='function'||V222.ptab._u371)return false;
 var _p=V222.ptab;
 var w=function(t){
  if(PZONES.some(function(x){return x[0]===t}))pCur=t;
  var r;try{r=_p.apply(this,arguments)}catch(e){}
  pSig='';organizeParent();scheduleParent();
  try{window.scrollTo(0,0)}catch(e){}
  return r};
 w._u371=true;V222.ptab=w;return true;
}

/* ---------- 接駁：包 draw／語言，睇住家長 render ---------- */
try{
 var _draw=window.draw;
 if(typeof _draw==='function'&&!_draw._u371){
  var _w=function(){ensureAnchors();var r=_draw.apply(this,arguments);
   try{renderHome()}catch(e){}return r};
  _w._u371=true;window.draw=_w;
 }
}catch(e){}
['togEB','togVM'].forEach(function(k){
 try{
  var f=window[k];
  if(typeof f==='function'&&!f._u371){
   var w=function(){var r=f.apply(this,arguments);
    try{
     if(el('v2zone')&&!el('v2zone').classList.contains('hide')&&el('v2zone').querySelector('[data-u371page="why"]'))whyPage(); /* back370 還原分類頁時 VIEW 可能已清：以畫面標記為準 */
     else if(VIEW&&VIEW.t==='zone'&&el('v2zone')&&!el('v2zone').classList.contains('hide'))zonePage(VIEW.id);
     else if(VIEW&&VIEW.t==='cards'&&el('v2zone')&&!el('v2zone').classList.contains('hide'))cardsPage(VIEW.lv);
     else if(VIEW&&VIEW.t==='page'&&VIEW.id==='why'&&el('v2zone')&&!el('v2zone').classList.contains('hide')&&el('v2zone').querySelector('[data-u371page="why"]'))whyPage(); /* 同類守衛：已離開點解頁不可搶回 */
     else if(el('home')&&!el('home').classList.contains('hide'))renderHome();
     /* 同步整理：轉語言內層會 drawP 之後再 refreshParentExtras 換走備份卡，
        淨排程會短暫（甚至俾注入器餓死）留低舊匯入掣同舊語言殼 */
     pSig='';try{organizeParent()}catch(e2){}scheduleParent();fixCanadaBadges();fixCanadaSticker();
    }catch(e){}
    return r};
   w._u371=true;window[k]=w;
  }
 }catch(e){}
});
try{
 var pg0=el('pg');
 if(pg0&&window.MutationObserver)
  new MutationObserver(scheduleParent).observe(pg0,{childList:true,subtree:true});
}catch(e){}
(function waitPtab(n){if(wrapPtab()||n>40)return;setTimeout(function(){waitPtab(n+1)},150)})(0);

window.ZZ371={
 home:renderHome,zone:zonePage,cards:cardsPage,why:whyPage,
 go:function(a){if(ACT[a])ACT[a]();else note(U.missing)},
 adv:function(lv,k){var m=window[ADV[lv]];
  need(m&&typeof m.open==='function',function(){m.open(k)})},
 reorder:function(lv){need(window.V220&&V220.reorderLv,function(){V220.reorderLv(lv)})},
 rec:function(){need(window.V271&&V271.open,function(){V271.open()})},
 recIdiom:function(){var r=window.ZZ371_REC;
  if(r&&typeof r.openIdiom==='function')r.openIdiom();
  else if(r&&typeof r.idiom==='function')r.idiom();
  else if(r&&typeof r.open==='function')r.open();
  else note(U.missing)},
 snd:function(){try{if(typeof togSnd==='function')togSnd()}catch(e){}},
 phon:function(){try{if(window.V2&&V2.cyclePhon)V2.cyclePhon()}catch(e){}},
 switchChild:function(){var s=el('u371psel');
  if(s&&window.V2&&V2.switchProfile)V2.switchProfile(s.value)},
 addChild:function(){try{show('home')}catch(e){} /* 先離開家長區上鎖 */ try{if(window.V2&&V2.showGate)V2.showGate()}catch(e){}},
 delChild:function(){try{if(window.V2&&V2.deleteCurrent)V2.deleteCurrent()}catch(e){}}, /* 原函數自帶 confirm＋最少留一個 */
 _test:{ZONES:ZONES,CARDS:CARDS,LEVELS:LEVELS,ADV:ADV,PZONES:PZONES,WHY_CATS:WHY_CATS,
  BUNDLES:BUNDLES,B:B,ACT:Object.keys(ACT),U:U,view:function(){return VIEW},
  pCur:function(){return pCur},organizeParent:organizeParent,fillImgs:fillImgs,
  cardT:cardT,ensureAnchors:ensureAnchors,caCount:caCount,fixCanadaBadges:fixCanadaBadges,
  fixCanadaSticker:fixCanadaSticker,src:function(){return SRC}}
};
try{ensureAnchors();renderHome()}catch(e){}
})();
