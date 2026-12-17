/* 《字字有故事》v168 兒歌童謠：一個專區共 18 首（廣東話童謠 8、中文兒歌 4、英文兒歌 6）；一首版本及版權待決定的童謠已移除。
   只攔截舊兒歌入口並映射舊索引；不寫任何儲存，不改進度、星星、造型、家長密碼、
   錄音、故事書或備份格式。系統只朗讀歌詞，不聲稱唱歌；無真人錄音或音樂。
   歌詞版本、節錄標示與來源限制見隔離工作報告；受版權或譯詞來源未明的現代版本
   沒有由網上補入。其餘廣東話原文不改寫。 */
(function(){
'use strict';
if(window.SONGS384)return;
function el(id){return document.getElementById(id)}
function eb(){try{return typeof EB!=='undefined'?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
/* [繁體中文書面語, English]；中英對照同時顯示，純英文只顯示英文操作文字 */
function T(a){if(eb()===2)return esc(a[1]);
 if(eb()===1)return esc(a[0])+' <span class="s384-en">· '+esc(a[1])+'</span>';return esc(a[0])}
function Ts(a){return eb()===2?a[1]:a[0]}
/* 歌名、歌詞逐字獨立節點：國語自動轉詞器跳過單字節點，廣東話原文不會被改寫 */
function prot(s){return String(s).split('').map(function(c){
 return c===' '?' ':'<span class="s384-ch">'+esc(c)+'</span>'}).join('')}

var COMMON=['常用版','Common version'],SHORT=['常用短版','Common short version'],
 EXCERPT=['節錄','Excerpt'],PASSAGE=['常用段落','Common verses'],VARIANT=['流傳版本','Traditional variant'];
var GROUPS=[
 {id:'yue',t:['廣東話童謠','Cantonese rhymes'],d:['以粵語朗讀，保留原來用字','Read in Cantonese, with the original words']},
 {id:'zh',t:['中文兒歌','Chinese songs'],d:['可選粵語或國語朗讀','Choose Cantonese or Mandarin']},
 {id:'en',t:['英文兒歌','English songs'],d:['以英文朗讀','Read in English']}];
var SONG_META={"bird": {"source": ["粵語歌詞作者及年代未明；一般配英國傳統曲調《倫敦橋》。本程式只朗讀歌詞。", "Cantonese lyricist and date unknown; usually sung to the traditional “London Bridge” tune. Lyrics only."], "evidence": "C", "checked": "2026-12-17", "refs": ["https://zh.wikipedia.org/wiki/%E4%BC%A6%E6%95%A6%E6%A1%A5_(%E5%84%BF%E6%AD%8C)", "https://kdmofa.tnua.edu.tw/mod/exhibition/index.php?REQUEST_ID=e1626ae68798853bcff9a390f902a9df3292189f3693a0ab15fa726213eab7f0&pn=5"]}, "garden": {"source": ["廣東民間童謠素材有多個版本；現行風車結尾與韋然 1970 年代改編主張重疊，授權未確認。", "Cantonese folk material in many versions; this pinwheel ending overlaps Wai Yin's 1970s adaptation claim. Permission not confirmed."], "evidence": "D", "checked": "2026-12-17", "refs": ["https://zh-yue.wikipedia.org/wiki/%E6%B0%B9%E6%B0%B9%E8%BD%89%EF%BC%8C%E8%8F%8A%E8%8A%B1%E5%9C%92", "https://zh.wikipedia.org/wiki/%E9%9F%8B%E7%84%B6", "https://hkopenpage.com/pdf/9789888694136.pdf"]}, "riversheep": {"source": ["粵語遊戲歌短版，作者及年代未明；各地用字不同。", "Short Cantonese game rhyme; author and date unknown, with regional variants."], "evidence": "C", "checked": "2026-12-17", "refs": ["http://www.icm.gov.mo/rc/viewer/pdfViewerParts/10045/3506", "https://chord4.com/zh-hant/tabs/32999"]}, "net": {"source": ["粵語兒歌，一般認為 19 世紀已流傳；曲調源自法國傳統輪唱 Frère Jacques。", "Cantonese rhyme reported from the 19th century; tune from the traditional French round “Frère Jacques.”"], "evidence": "B", "checked": "2026-12-17", "refs": ["https://zh.wikipedia.org/wiki/%E9%9B%85%E5%85%8B%E5%BC%9F%E5%85%84", "https://zh-yue.wikipedia.org/wiki/%E6%89%93%E9%96%8B%E8%9A%8A%E5%B8%B3"]}, "rain": {"source": ["廣東傳統童謠流傳版本；1928 年已有相近記錄，各地用字不同。", "Traditional Cantonese variant; a similar version was recorded in 1928. Wording varies."], "evidence": "B", "checked": "2026-12-17", "refs": ["https://www.gznf.net/column/6377.html"]}, "bugs": {"source": ["粵語童謠節錄；現行大帽山版本出處及作者未明。", "Cantonese excerpt; source and author of this Tai Mo Shan version are unknown."], "evidence": "C", "checked": "2026-12-17", "refs": ["https://hkopenpage.com/pdf/9789888694136.pdf", "https://blogs.ubc.ca/tidesandvoices/files/2021/04/Worksheet-Elle-Counting-Bugs.pdf"]}, "rooster": {"source": ["韋然 1976 年《何家小雞何家猜》相關短引；授權未確認。", "Short excerpt associated with Wai Yin's 1976 song. Permission not confirmed."], "evidence": "D", "checked": "2026-12-17", "refs": ["https://zh.wikipedia.org/wiki/%E9%9F%8B%E7%84%B6", "https://8925099c-4cd8-4884-8b44-f1b7f8f820e5.filesusr.com/ugd/9f78da_368ed32bcec54db98494a28a10d8e2ee.pdf"]}, "lazy": {"source": ["嶺南除夕傳統習俗短謠；1927 年地方志已記錄「賣懶」儀式。", "Traditional Lunar New Year’s Eve rhyme; the custom was recorded in a 1927 gazetteer."], "evidence": "B", "checked": "2026-12-17", "refs": ["https://zh.wikipedia.org/wiki/%E8%B3%A3%E6%87%B6", "https://www.ourchinastory.com/zh/3367/賣懶！賣懶！賣到年三十晚"]}, "fruit": {"source": ["中文常用短謠，作者及年代未明；亦有 1970 年代整理／改編主張。", "Common Chinese short rhyme; author and date unknown, with a 1970s adaptation claim."], "evidence": "C", "checked": "2026-12-17", "refs": ["https://children.moc.gov.tw/book/217659", "https://news.gznf.net/column/1001.html", "https://hsu.edu.hk/old/common/doc/SCOM/Enlightenment%20Post_201604%20Issue%20v11.pdf"]}, "starzh": {"source": ["中文譯詞，譯者及年代未明；英文原詩 Jane Taylor，1806 年。", "Chinese lyrics by an unknown translator; English poem by Jane Taylor, 1806."], "evidence": "C", "checked": "2026-12-17", "refs": ["http://en.wikipedia.org/wiki/Twinkle_Twinkle_Little_Star", "https://uptogo.com.tw/%e6%ad%b7%e5%8f%b2/%e6%ad%90%e6%b4%b2%e6%ad%b7%e5%8f%b2/%e5%b0%8f%e6%98%9f%e6%98%9f/"]}, "tiger": {"source": ["中文歌詞作者未明；曲調源自法國傳統輪唱 Frère Jacques。", "Chinese lyricist unknown; tune from the traditional French round “Frère Jacques.”"], "evidence": "C", "checked": "2026-12-17", "refs": ["https://zh.wikipedia.org/wiki/%E9%9B%85%E5%85%8B%E5%BC%9F%E5%85%84", "https://www.chinaalbums.com/chinese-lullabies-childrens-songs/"]}, "friends": {"source": ["20 世紀中葉現代兒歌，作者說法不一；授權未確認。", "Mid-20th-century children’s song; authorship is disputed. Permission not confirmed."], "evidence": "D", "checked": "2026-12-17", "refs": ["https://zh.wikipedia.org/wiki/%E6%89%BE%E6%9C%8B%E5%8F%8B"]}, "twinkle": {"source": ["Jane Taylor《The Star》，1806 年；法國曲調 1761 年已出版。", "“The Star” by Jane Taylor, 1806; French tune published in 1761."], "evidence": "A", "checked": "2026-12-17", "refs": ["http://en.wikipedia.org/wiki/Twinkle_Twinkle_Little_Star"]}, "row": {"source": ["美國傳統輪唱；歌詞 1852 年已印刷，現行曲調 1881 年出版。", "Traditional American round; words printed in 1852, current tune published in 1881."], "evidence": "A", "checked": "2026-12-17", "refs": ["https://en.wikipedia.org/wiki/Row,_Row,_Row_Your_Boat"]}, "spider": {"source": ["作者不明；1910 年已有較早版本，兒童現代版本 1948 年見於歌集。", "Author unknown; an earlier version appeared in 1910 and a modern children’s version in 1948."], "evidence": "C", "checked": "2026-12-17", "refs": ["https://en.wikipedia.org/wiki/The_Itsy_Bitsy_Spider", "https://www.mentalfloss.com/literature/nursery-rhymes/itsy-bitsy-spider-nursery-rhyme-history"]}, "farm": {"source": ["英文傳統農場歌，接近現代格式 1917 年已見；中文一節譯者未明。", "Traditional English farm song, in near-modern form by 1917; Chinese translator unknown."], "evidence": "B", "checked": "2026-12-17", "refs": ["https://en.m.wikipedia.org/wiki/Old_MacDonald_Had_a_Farm", "https://zh.wikipedia.org/wiki/%E7%8E%8B%E8%80%81%E5%85%88%E7%94%9F%E6%9C%89%E5%A1%8A%E5%9C%B0"], "zhSource": ["中文一節譯者及年代未明。", "Chinese translator and date unknown."]}, "baa": {"source": ["英國傳統童謠，1744 年已有早期版本；現行用字為後來流傳版本。", "Traditional British rhyme, first known in 1744; current wording is a later variant."], "evidence": "B", "checked": "2026-12-17", "refs": ["https://en.wikipedia.org/wiki/List_of_nursery_rhymes", "https://www.thoughtco.com/classic-nursery-rhymes-4158623"]}, "mary": {"source": ["Sarah Josepha Hale，1830 年；本程式收常用前段。", "Sarah Josepha Hale, 1830; common opening verses."], "evidence": "A", "checked": "2026-12-17", "refs": ["https://en.wikipedia.org/wiki/List_of_nursery_rhymes", "https://www.thoughtco.com/classic-nursery-rhymes-4158623"]}};
function S(id,g,title,img,st,lines,meaning,action,kw,extra){var m=SONG_META[id]||{};
 if(m.zhSource){extra=extra||{};extra.zhSource=m.zhSource}
 return {id:id,g:g,title:title,img:img,st:st,lines:lines,meaning:meaning,action:action,kw:kw,extra:extra||null,source:m.source,evidence:m.evidence,checked:m.checked,refs:m.refs}}
var SONGS=[
/* ---------- 廣東話童謠 8（原文不改寫） ---------- */
S('bird','yue','有隻雀仔跌落水','art377:bird',SHORT,
 ['有隻雀仔跌落水，跌落水，跌落水，','有隻雀仔跌落水，被水沖去。'],
 ['一隻小鳥掉進水裏，被水沖走了。','A little bird falls into the water and is carried away by the current.'],
 ['雙手模仿小鳥飛翔；讀到掉進水裏時，雙手向下擺動。','Flap your hands like a bird; when it falls in the water, wave your hands down.'],'雀仔、跌落水、沖去'),
S('garden','yue','凼凼轉，菊花園','ce:菊',VARIANT,
 ['凼凼轉，菊花園；炒米餅，糯米團；亞媽佢叫我去睇龍船；','我唔睇，要去睇雞仔；雞仔大，搦去賣；賣咗幾文錢；','我買隻風車仔，佢轉得好好睇，睇佢凼凼轉啊菊花園，','睇佢凼凼轉啊凼凼轉啊轉。'],
 ['小朋友看龍船和小雞，又買了一個小風車，看它不停轉動。','A child watches dragon boats and chicks, buys a little pinwheel, and watches it spin round and round.'],
 ['慢慢原地轉圈，雙手張開模仿風車。','Turn slowly in a circle with your arms out like a pinwheel.'],'菊花園、龍船、風車仔'),
S('riversheep','yue','河邊有隻羊','ce:羊',SHORT,
 ['河邊有隻羊，羊邊有隻象，','象邊有隻馬騮仔，好似你咁樣。'],
 ['河邊有羊，羊旁邊有大象，大象旁邊有小猴子，是一首有趣的繞口令。','A sheep by the river, an elephant beside it, and a monkey beside the elephant — a fun tongue twister.'],
 ['依次模仿羊、大象和小猴子。','Pretend to be a sheep, an elephant, and a monkey.'],'羊、象、馬騮仔'),
S('net','yue','打開蚊帳','net',COMMON,
 ['打開蚊帳、打開蚊帳','有隻蚊、有隻蚊','快啲攞把扇嚟、快啲攞把扇嚟','撥走佢、撥走佢'],
 ['打開蚊帳，看見一隻蚊子，趕快拿扇子把牠撥走。','Open the mosquito net. There is a mosquito! Quickly get a fan and shoo it away.'],
 ['雙手向兩邊拉開，再用手模仿扇子。','Open your arms wide, then wave one hand like a fan.'],'蚊帳、蚊、扇'),
S('rain','yue','落雨大','rainDay',VARIANT,
 ['落雨大，水浸街，','阿哥擔柴上街賣，','阿嫂擔凳出街睇。'],
 ['下大雨，街道水浸；哥哥擔柴去賣，嫂嫂擔着凳子出來看。','Rain is falling hard and the street is flooded. Brother carries firewood to sell; sister-in-law carries a stool out to watch.'],
 ['雙手由上而下擺動模仿下雨，再模仿擔柴走路。','Wiggle your hands downward like rain, then pretend to carry firewood.'],'落雨、水浸街、擔柴'),
S('bugs','yue','點蟲蟲','ce:蟲',EXCERPT,
 ['點蟲蟲，蟲蟲飛，','飛去邊，飛去大帽山，','大帽山，冇柴燒…'],
 ['輕輕點一點小蟲，小蟲便飛走，一直飛到大帽山。','Point at the little bugs and they fly away, all the way to Tai Mo Shan.'],
 ['用食指輕輕點一點，再用雙手模仿小蟲飛走。','Point gently with one finger, then flap your hands like little bugs.'],'蟲蟲、飛、大帽山'),
S('rooster','yue','何家公雞何家猜','art377:chicken',EXCERPT,
 ['何家公雞何家猜，','何家猜，何家猜。'],
 ['這是猜拳遊戲用的短句，也可練習清楚發音。','A short chant for a guessing game, and good practice for clear pronunciation.'],
 ['雙手模仿雞翼，慢慢讀清楚，再試試讀快一點。','Flap your arms like wings. Say it clearly, then try a little faster.'],'公雞、何家'),
S('lazy','yue','賣懶','ce:懶',SHORT,
 ['賣懶，賣懶，賣到年三十晚，','人哋懶，我唔懶。'],
 ['除夕的傳統習俗：把懶惰「賣走」，新一年勤力做事。','A Lunar New Year’s Eve custom: “sell away” your laziness and start the new year ready to work.'],
 ['先伸一個懶腰，再雙手向前推，模仿把懶惰送走。','Stretch like you feel lazy, then push your hands forward to send the laziness away.'],'賣懶、年三十晚'),
/* ---------- 中文兒歌 4 ---------- */
S('fruit','zh','排排坐，吃果果','fruit',['常用短謠','Common short rhyme'],
 ['排排坐，吃果果，','你一個，我一個，','妹妹睡著了，留一個。'],
 ['大家排排坐分享水果，也記得為睡著的妹妹留一個。','Everyone sits in a row and shares the fruit, saving one for the sleeping little sister.'],
 ['伸出手指，輪流數「你一個、我一個」。','Point in turn as you count: one for you, one for me.'],'排、坐、吃、果、你、一、個、我、妹、睡、留'),
S('starzh','zh','小星星','star',PASSAGE,
 ['一閃一閃小星星，','滿天都是小星星。','掛在天上放光明，','好像許多小眼睛。'],
 ['天上的小星星一閃一閃，好像許多小眼睛。','The little stars twinkle in the sky like many small eyes.'],
 ['雙手張開再合上，模仿星星閃爍。','Open and close your hands like twinkling stars.'],'一、小、星、天、都、是、在、明、好、多、眼',
 {note:['這是英文兒歌 Twinkle, Twinkle, Little Star 同一曲調的中文版；英文版在「英文兒歌」。','This is the Chinese version of “Twinkle, Twinkle, Little Star.” The English version is in English songs.']}),
S('tiger','zh','兩隻老虎','ce:虎',COMMON,
 ['兩隻老虎，兩隻老虎，','跑得快，跑得快。','一隻沒有耳朵，','一隻沒有尾巴，','真奇怪！真奇怪！'],
 ['兩隻老虎跑得很快，一隻沒有耳朵，一隻沒有尾巴，真是奇怪。','Two tigers run very fast. One has no ears and one has no tail — how strange!'],
 ['原地小跑，再摸摸耳朵和身後。','Run gently on the spot, then touch your ears and look behind you.'],'隻、老、跑、快、一、沒、有、耳、巴、真'),
S('friends','zh','找朋友','playTogether',['現代兒歌','Modern children’s song'],
 ['找呀找呀找朋友，','找到一個好朋友。','敬個禮呀握握手，','你是我的好朋友。'],
 ['找到一位好朋友，敬禮又握手。','Find a good friend, salute, and shake hands.'],
 ['和身邊的人揮手，再輕輕握手。','Wave to someone nearby, then shake hands gently.'],'找、呀、朋、友、到、一、個、好、禮、手、你、是、我、的'),
/* ---------- 英文兒歌 6 ---------- */
S('twinkle','en','Twinkle, Twinkle, Little Star','star',['常用第一節','Common first verse'],
 ['Twinkle, twinkle, little star,','How I wonder what you are!','Up above the world so high,','Like a diamond in the sky.','Twinkle, twinkle, little star,','How I wonder what you are!'],
 ['小星星掛在高高的天上，好像鑽石一樣閃閃發光。','Little star, I wonder what you are. You hang high in the sky, sparkling like a diamond.'],
 ['雙手張開再合上，模仿星星閃爍。','Open and close your hands like twinkling stars.'],'star, sky, diamond',
 {note:['中文版《小星星》是同一曲調的不同語言版，在「中文兒歌」；這裏只收英文版，不重複中文歌詞。','The Chinese version uses the same tune and is in Chinese songs. This page has the English words only.']}),
S('row','en','Row, Row, Row Your Boat','ce:船',COMMON,
 ['Row, row, row your boat,','Gently down the stream.','Merrily, merrily, merrily, merrily,','Life is but a dream.'],
 ['輕輕划小船，順着小溪往下漂，開開心心。','Paddle your boat gently down the stream, happily and merrily.'],
 ['兩個人面對面坐，拉着手前後搖，模仿划船。','Sit facing a partner, hold hands, and rock back and forth like rowing.'],'boat, stream'),
S('spider','en','The Itsy Bitsy Spider','spider',COMMON,
 ['The itsy bitsy spider climbed up the waterspout.','Down came the rain and washed the spider out.','Out came the sun and dried up all the rain,','And the itsy bitsy spider climbed up the spout again.'],
 ['小蜘蛛爬上水管，雨水把牠沖下來；太陽曬乾雨水，牠又再爬上去。','A tiny spider climbs up the spout. Rain washes it down, the sun dries the rain, and it climbs up again.'],
 ['手指輪流向上爬；雙手向下擺動模仿下雨；雙手畫圓模仿太陽。','Climb your fingers upward; wiggle your hands down for rain; draw a big circle for the sun.'],'spider, rain, sun'),
S('farm','en','Old MacDonald Had a Farm','farm',['選唱三節','Three verses'],
 ['Old MacDonald had a farm, E-I-E-I-O!','And on that farm he had a cow, E-I-E-I-O!','With a moo moo here and a moo moo there,','Here a moo, there a moo, everywhere a moo moo.','Old MacDonald had a farm, E-I-E-I-O!',
  'Old MacDonald had a farm, E-I-E-I-O!','And on that farm he had a duck, E-I-E-I-O!','With a quack quack here and a quack quack there,','Here a quack, there a quack, everywhere a quack quack.','Old MacDonald had a farm, E-I-E-I-O!',
  'Old MacDonald had a farm, E-I-E-I-O!','And on that farm he had a pig, E-I-E-I-O!','With an oink oink here and an oink oink there,','Here an oink, there an oink, everywhere an oink oink.','Old MacDonald had a farm, E-I-E-I-O!'],
 ['農場裏有牛、鴨子和小豬，到處都聽到牠們的叫聲。這首歌可以繼續換其他動物。','The farm has a cow, a duck, and a pig, and their sounds are everywhere. You can keep adding other animals.'],
 ['輪流模仿牛、鴨子和小豬的叫聲。','Take turns making the cow, duck, and pig sounds.'],'farm, cow, duck, pig',
 {zhLines:['王老先生有塊地，咿呀咿呀喲！','他在農場養小雞，咿呀咿呀喲！','嘰嘰這裡，嘰嘰那裡，到處都是嘰嘰嘰。','王老先生有塊地，咿呀咿呀喲！'],
  zhTitle:['中文版一節：《王老先生有塊地》','One Chinese verse']}),
S('baa','en','Baa, Baa, Black Sheep','blacksheep',COMMON,
 ['Baa, baa, black sheep, have you any wool?','Yes sir, yes sir, three bags full.','One for the master, one for the dame,','And one for the little boy who lives down the lane.'],
 ['黑綿羊有三大袋羊毛，分給三個人。','The black sheep has three bags of wool to share.'],
 ['每讀到一袋，就伸出一隻手指，數到三。','Hold up one more finger for each bag, and count to three.'],'sheep, wool, bags'),
S('mary','en','Mary Had a Little Lamb','ce:羊',PASSAGE,
 ['Mary had a little lamb,','Its fleece was white as snow,','And every where that Mary went','The lamb was sure to go;',
  'He followed her to school one day—','That was against the rule,','It made the children laugh and play,','To see a lamb at school.',
  'And so the Teacher turned him out,','But still he lingered near,','And waited patiently about,','Till Mary did appear;',
  'And then he ran to her, and laid','His head upon her arm,','As if he said—“I’m not afraid—','You’ll keep me from all harm.”'],
 ['瑪莉的小綿羊羊毛像雪一樣白，跟着她去學校，在外面耐心等她出來。','Mary’s lamb, white as snow, follows her to school and waits patiently for her.'],
 ['用手指在空中畫一個圓圓的羊毛雲。','Draw a round, fluffy wool cloud in the air.'],'lamb, fleece, snow, school')
];
function byId(id){for(var i=0;i<SONGS.length;i++)if(SONGS[i].id===id)return SONGS[i];return null}

/* ---------- 圖片：重用現有故事圖包／字卡主圖，失敗保留文字卡 ---------- */
var packs={},packPs={};
function loadPack(name){name=name||'fix372-story-img.json';
 if(packs[name])return Promise.resolve(packs[name]);
 if(!packPs[name])packPs[name]=fetch(name).then(function(r){if(!r.ok)throw 0;return r.json()})
  .then(function(j){packs[name]=j;return j}).catch(function(){packs[name]={};return packs[name]});
 return packPs[name]}
function fillImages(root){
 if(!root)return;
 [].forEach.call(root.querySelectorAll('[data-s384img]'),function(slot){
  if(slot.firstChild)return;var key=slot.getAttribute('data-s384img');
  if(key.indexOf('ce:')===0){
   try{var d=(window.D||[]).find(function(x){return x.c===key.slice(3)});
    if(d&&typeof cePic==='function')slot.innerHTML=cePic(d.e)}catch(e){}
   return}
  var file='fix372-story-img.json';
  if(key.indexOf('art377:')===0){file='art377-img.json';key=key.slice(7)}
  loadPack(file).then(function(j){if(!j[key]||!slot.isConnected||slot.firstChild)return;
   var im=document.createElement('img');im.alt='';im.src=j[key];slot.appendChild(im)})})}

try{var st=document.createElement('style');st.id='s384css';
 st.textContent='@media screen{'
 +'.s384-en{font-size:.82em;color:var(--acc2,#7a6a55)}'
 +'.s384-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:10px 0 22px}'
 +'.s384-card{background:var(--card);color:var(--ink);border:2px solid var(--line);border-radius:20px;padding:10px;text-align:left;font:inherit;box-shadow:0 5px 14px rgba(155,95,43,.14);min-height:44px;box-sizing:border-box}'
 +'.s384-pic{display:block;font-size:0;line-height:0;margin:0 0 8px;min-height:60px}'
 +'.s384-pic img{display:block;width:100%!important;height:auto!important;aspect-ratio:4/3;object-fit:cover;border-radius:14px;background:#f3e3cb}'
 +'.s384-title{display:block;font-size:18px;font-weight:900;line-height:1.35;overflow-wrap:anywhere}'
 +'.s384-badge{display:inline-block;margin-top:6px;padding:2px 9px;border-radius:999px;background:#fff1d6;border:1px solid #ecd2a4;font-size:13px;font-weight:700}'
 +'.s384-hero{max-width:560px}.s384-hero img{border-radius:20px}'
 +'.s384-line{display:flex;gap:10px;align-items:center;font-size:21px;line-height:1.55;padding:7px 0;border-bottom:1px solid rgba(160,120,70,.14)}'
 +'.s384-line button{flex:0 0 auto;min-width:48px;min-height:48px}'
 +'.s384-acts{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}.s384-acts button{min-height:48px}'
 +'.s384-end{height:24px}'
 +'@media(min-width:700px){.s384-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}'
 +'}';document.head.appendChild(st)}catch(e){}

var cur=null; /* null=不在兒歌頁；''=專區；id=歌曲 */
function bar(onclick){return '<div class="bar"><button type="button" class="btn l" onclick="'+onclick+'">← '
 +T(['返回','Back'])+'</button></div>'}
function showPage(pageId,html){
 var z=el('v2zone');if(!z)return;
 z.innerHTML='<div class="u371 s384" data-u371page="'+esc(pageId)+'" data-lang375="1" data-lang377="1">'+html+'</div>';
 try{show('v2zone')}catch(e){}
 try{window.scrollTo(0,0)}catch(e){}
 fillImages(z);
}
function list(){
 cur='';
 var h=bar("SONGS384.backZone()")+'<h2>'+T(['兒歌童謠','Songs and rhymes'])+'</h2>'
  +'<p class="sub">'+T(['共 18 首：廣東話童謠 8 首、中文兒歌 4 首、英文兒歌 6 首。電話只會朗讀歌詞，不會唱歌。',
    '18 songs: 8 Cantonese rhymes, 4 Chinese songs, and 6 English songs. The device reads the words aloud; it does not sing.'])+'</p>';
 GROUPS.forEach(function(g){
  h+='<h3 class="sec" data-s384group="'+g.id+'">'+T(g.t)+'</h3><p class="sub">'+T(g.d)+'</p><div class="s384-grid">';
  SONGS.filter(function(s){return s.g===g.id}).forEach(function(s){
   h+='<button type="button" class="s384-card" data-s384card="'+s.id+'" onclick="SONGS384.open(\''+s.id+'\')">'
    +'<span class="s384-pic" data-s384img="'+esc(s.img)+'"></span>'
    +'<span class="s384-title" data-zz-original="all">'+(s.g==='en'?esc(s.title):prot(s.title))+'</span>'
    +'<span class="s384-badge">'+T(s.st)+'</span></button>'});
  h+='</div>'});
 h+='<div class="s384-end"></div>';
 showPage('rhymes',h);
}
function lineLang(s){return s.g==='en'?'en-CA':s.g==='yue'?'zh-HK':(cmn()?'zh-TW':'zh-HK')}
function linesHTML(s,lines,part){
 return lines.map(function(l,i){
  return '<div class="s384-line" data-s384line="'+part+':'+i+'">'
   +'<button type="button" class="btn l" aria-label="'+esc(Ts(['朗讀這一行','Read this line']))
   +'" onclick="SONGS384.line(\''+s.id+'\',\''+part+'\','+i+')">🔊</button><span data-zz-original="all">'
   +(part==='en'||s.g==='en'?esc(l):prot(l))+'</span></div>'}).join('')}
function openSong(id){
 var s=byId(id);if(!s){list();return}cur=id;
 var g=GROUPS.filter(function(x){return x.id===s.g})[0];
 var h=bar("SONGS384.list()")
  +'<h2 data-zz-original="all">'+(s.g==='en'?esc(s.title):prot(s.title))+'</h2>'
  +'<p><span class="s384-badge">'+T(g.t)+'</span> <span class="s384-badge">'+T(s.st)+'</span></p>'
  +'<span class="s384-pic s384-hero" data-s384img="'+esc(s.img)+'"></span>';
 if(s.st===EXCERPT||/節錄/.test(s.st[0]))
  h+='<p class="sub">'+T(['這裏收錄常用的一段，不是全首。','This is a commonly used excerpt, not the whole song.'])+'</p>';
 h+=linesHTML(s,s.lines,'main');
 h+='<div class="s384-acts">';
 if(s.g==='zh'){
  h+='<button type="button" class="btn" onclick="SONGS384.all(\''+s.id+'\',\'main\',\'zh-HK\')">🔊 '+T(['粵語朗讀全部歌詞','Read all the lyrics in Cantonese'])+'</button>'
   +'<button type="button" class="btn l" onclick="SONGS384.all(\''+s.id+'\',\'main\',\'zh-TW\')">🔊 '+T(['國語朗讀全部歌詞','Read all the lyrics in Mandarin'])+'</button>';
 }else{
  h+='<button type="button" class="btn" onclick="SONGS384.all(\''+s.id+'\',\'main\',\''+lineLang(s)+'\')">🔊 '
   +T(s.g==='yue'?['粵語朗讀全部歌詞','Read all the lyrics in Cantonese']:['英文朗讀全部歌詞','Read all the lyrics'])+'</button>';
 }
 h+='<button type="button" class="btn l" onclick="SONGS384.stop()">'+T(['停止朗讀','Stop reading'])+'</button></div>';
 if(s.extra&&s.extra.zhLines){
  h+='<h3 class="sec">'+T(s.extra.zhTitle)+'</h3>'+linesHTML(s,s.extra.zhLines,'zh')
   +'<div class="s384-acts"><button type="button" class="btn" onclick="SONGS384.all(\''+s.id+'\',\'zh\',\'zh-HK\')">🔊 '+T(['粵語朗讀','Read in Cantonese'])+'</button>'
   +'<button type="button" class="btn l" onclick="SONGS384.all(\''+s.id+'\',\'zh\',\'zh-TW\')">🔊 '+T(['國語朗讀','Read in Mandarin'])+'</button>'
   +'<button type="button" class="btn l" onclick="SONGS384.stop()">'+T(['停止朗讀','Stop reading'])+'</button></div>';
 }
 if(s.extra&&s.extra.note)h+='<div class="story">'+T(s.extra.note)+'</div>';
 h+='<div class="story"><b>'+T(['大意','What it means'])+'</b><br>'+T(s.meaning)+'</div>'
  +'<div class="story"><b>'+T(['一起做動作','Actions'])+'</b><br>'+T(s.action)+'</div>'
  +'<p class="sub">'+T(['學過的字和生字：','Characters and key words: '])
  +'<span data-zz-original="all">'+(s.g==='en'&&!/[\u3400-\u9fff]/.test(s.kw)?esc(s.kw):prot(s.kw))+'</span></p>'
  +'<p class="sub">'+T(['電話只會朗讀歌詞，不會唱歌。','The device reads the words aloud; it does not sing.'])+'</p>'
  +'<p class="sub" style="font-size:13px">'+T(['來源：','Source: '])+T(s.source)+'</p>'
  +'<div class="s384-end"></div>';
 showPage('rhymes-'+s.id,h);
}
/* 明確聲線：不經會按模式改聲線或轉詞的一般 say() */
function speak(text,lang){
 if(!window.speechSynthesis||!text)return;
 try{
  if(window.ZZ371_STORY&&ZZ371_STORY.state&&ZZ371_STORY.state().active)ZZ371_STORY.stop();
  var u=new SpeechSynthesisUtterance(String(text).replace(/…/g,''));
  u.lang=lang;u.rate=lang==='en-CA'?.82:.8;u.pitch=1.05;
  if(window.SPK272)SPK272.speak(u);else{speechSynthesis.cancel();speechSynthesis.speak(u)}
 }catch(e){}
}
function stop(){try{if(window.SPK272){SPK272.last=null;SPK272.lastEn=null}}catch(e){}
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}}

window.SONGS384={
 list:list,open:openSong,stop:stop,
 backZone:function(){cur=null;stop();try{ZZ371.zone('z2')}catch(e){try{show('home')}catch(x){}}},
 line:function(id,part,i){var s=byId(id);if(!s){list();return}
  if(part==='zh')speak(s.extra.zhLines[i],cmn()?'zh-TW':'zh-HK');
  else speak(s.lines[i],lineLang(s))},
 all:function(id,part,lang){var s=byId(id);if(!s){list();return}
  var lines=part==='zh'?s.extra.zhLines:s.lines;
  speak(lines.join(lang==='en-CA'?' ':''),lang)},
 _test:{songs:SONGS,groups:GROUPS,current:function(){return cur}}
};

/* ---------- 入口攔截與舊索引映射 ---------- */
var OLD26=['moon','fruit','starzh','tiger','friends'];
var OLD230=['twinkle','row','spider','farm','baa','mary','bird','garden','riversheep','net','moon','rain','bugs','rooster','lazy'];
function install(){
 try{if(window.ZZ371&&typeof ZZ371.go==='function'&&!ZZ371.go._s384){
  var go=ZZ371.go;
  var wgo=function(a){
   if(a==='rhymes'||a==='rhymesA'||a==='rhymesB'){
    go.call(this,'rhymes'); /* 先讓 routes376 記錄 z2/rhymes 脈絡，再同步換成統一頁 */
    list();return}
   cur=null;return go.apply(this,arguments)};
  wgo._s384=true;ZZ371.go=wgo}}catch(e){}
 try{if(window.V26&&typeof V26.open==='function'&&!V26.open._s384){
  var vo=V26.open;
  var wvo=function(k){if(k==='song'){list();return}cur=null;return vo.apply(this,arguments)};
  wvo._s384=true;V26.open=wvo}}catch(e){}
 try{if(window.V26&&!V26.songPage._s384){
  var sp=function(i){openSong(OLD26[i]||'')};sp._s384=true;V26.songPage=sp}}catch(e){}
 try{if(window.V230){
  V230.rhymes=list;
  V230.song=function(i){openSong(OLD230[i]||'')};
  /* 舊直達朗讀亦改用合併後歌詞，不保留舊版入口 */
  V230.line=function(i,j){window.SONGS384.line(OLD230[i]||'','main',j)};
  V230.all=function(i){var s=byId(OLD230[i]||'');if(s)window.SONGS384.all(s.id,'main',lineLang(s));else list()};
  V230.zh=function(i,m){var id=OLD230[i]||'',lang=m===1?'zh-TW':'zh-HK';if(!byId(id)){list();return}
   if(id==='farm')window.SONGS384.all('farm','zh',lang);
   else if(id==='twinkle')window.SONGS384.all('starzh','main',lang);
   else{var s=byId(id);if(s&&s.g!=='en')window.SONGS384.all(id,'main',s.g==='yue'?'zh-HK':lang)}};
  V230.count=function(){return SONGS.length};
 }}catch(e){}
}
install();
/* 故事書房卡舊說明「兩組童謠都在」改為合併後說明 */
function fixDoor(){
 try{var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
  while((n=w.nextNode())){
   if(n.nodeValue.indexOf('兩組童謠都在')>=0)n.nodeValue=n.nodeValue.replace('兩組童謠都在','廣東話、中文和英文兒歌');
   else if(n.nodeValue.indexOf('Both rhyme sets')>=0)n.nodeValue=n.nodeValue.replace('Both rhyme sets','Cantonese, Chinese and English songs');
  }}catch(e){}
}
var t=0;
try{new MutationObserver(function(){if(t)return;t=setTimeout(function(){t=0;install();fixDoor()},120)})
 .observe(document.body,{childList:true,subtree:true})}catch(e){}
fixDoor();
/* 語言／聲線切換後，如仍在兒歌頁便以新模式重畫 */
['togEB','togVM'].forEach(function(k){
 try{var f=window[k];if(typeof f==='function'&&!f._s384){
  var w=function(){var r=f.apply(this,arguments);
   setTimeout(function(){var z=el('v2zone');
    if(cur!==null&&z&&!z.classList.contains('hide')&&z.querySelector('.s384')){
     if(cur)openSong(cur);else list()}},80);
   return r};
  w._s384=true;window[k]=w}}catch(e){}
});
function parentTable(){
 try{
  if(!window.AUD364||!AUD364._ok||!AUD364._ok())return;
  var p=el('v217pp');if(!p||!p.parentNode)return;
  var old=el('s384-parent-sources'),sig=eb()+'|'+cmn();
  if(old&&old.dataset.sig===sig)return;if(old)old.remove();
  var d=document.createElement('div');d.id='s384-parent-sources';d.dataset.sig=sig;
  d.innerHTML='<h3 class="sec">'+T(['關於與授權：兒歌來源','About and licences: song sources'])+'</h3><p class="sub">'+
   T(['查核日期：2026-12-17。來源未明或授權未確認的項目已如實標示。','Checked: 2026-12-17. Unknown sources and unconfirmed permissions are shown as such.'])+'</p>'+
   SONGS.map(function(s){return '<div class="story"><b data-zz-original="all">'+esc(s.title)+'</b><br>'+T(s.source)+
    (s.extra&&s.extra.zhSource?'<br>'+T(s.extra.zhSource):'')+'</div>'}).join('');
  p.parentNode.insertBefore(d,p.nextSibling);
 }catch(e){}
}
try{new MutationObserver(parentTable).observe(document.body,{childList:true,subtree:true})}catch(e){}
})();
