/* 《字字有故事》v3.75 語言修復層（外部程式，不改大型主檔）。
   原則：純英文操作、指示、回饋、安全答案用英文；正在學習或作答的
   繁體字詞句、故事與童謠原文保留。文案表按普查缺陷逐項建立，
   不是機器逐字翻譯；未列入的舊內容不會被猜測翻譯。
   不改進度、星星、密碼、錄音、備份、付費牆或課程字序。 */
(function(){
'use strict';
if(window.LANG375)return;
function eb(){try{return EB}catch(e){return 0}}
function vm(){try{return VM}catch(e){return 'yue'}}
/* K1 至 K3 缺英文短解釋的 43 字：按現行字義、詞語與例句逐字校對 */
var ENS43={
'多':'Many means a lot — too many to count quickly. How many fingers do you have?',
'少':'Few means only a little. One candy is few.',
'紫':'Purple is red and blue together. Grapes can be purple.',
'橙':'Orange is the colour of an orange. The sky can turn orange at sunset.',
'家':'Home is where we live, with the people in our family.',
'她':'This character means she or her, for a girl or a woman.',
'眼':'Eyes help us see the world. Blink, blink!',
'腳':'Feet are at the bottom of our body. We walk, run and dance on them.',
'車':'A car can take us far away. Buses and trains are vehicles too.',
'球':'A ball is round. You can kick it, throw it and roll it.',
'星':'Stars twinkle in the night sky, one by one.',
'雲':'White clouds float in the sky. Dark clouds can bring rain.',
'土':'Soil is on the ground. Flowers and trees grow in soil.',
'石':'Stones are hard. Small stones can be stacked; big ones can form a hill.',
'樹':'A big tree has a trunk and leaves. It gives shade in summer.',
'雞':'A chick has yellow fluff and peeps as it walks.',
'鴨':'A duck can swim. It has a flat bill and waddles.',
'豬':'A piglet is round, with a big nose, and likes to roll in the mud.',
'兔':'A rabbit has long ears, hops along, and loves carrots.',
'象':'An elephant is the biggest land animal. Its long trunk can pick things up and spray water.',
'紙':'You can write and draw on paper, or fold it into a plane or a boat.',
'飯':'Cooked rice is made from white rice. Eating gives us energy to play.',
'蛋':'An egg is round, with a yolk inside. Fried and boiled eggs are tasty.',
'跳':'To jump is to leave the ground with both feet. You can also dance!',
'聽':'To listen is to hear with your ears — a story, music, or someone speaking.',
'門':'A door opens and closes. We go through the front door to get in and out.',
'窗':'A window is the clear part of a wall. Open it and look outside.',
'包':'A schoolbag holds your books so you can carry them on your shoulders.',
'麵':'Noodles are long and thin. Cook them, add soup, and you have a warm bowl.',
'肉':'Meat comes from animals. Pork is meat. Eat some, but not too much.',
'菜':'Green vegetables help our bodies stay healthy.',
'瓜':'There are many kinds of melons. Watermelon is big and sweet in summer.',
'吃':'To eat is to put food in your mouth, chew it and swallow. Sit well and eat slowly.',
'喝':'To drink is to swallow water or soup, one sip at a time.',
'唱':'To sing is to make a tune with your voice. Sing when you are happy!',
'畫':'To draw is to make a picture with a pen — the sun, a house, anything you like.',
'寫':'To write is to make characters with a pen, like your name.',
'哭':'To cry is to shed tears. After crying, telling a grown-up can help.',
'坐':'Please sit down on a chair, and listen to a story.',
'立':'To stand is to stand up straight, not bending.',
'鼻':'Your nose is in the middle of your face. You breathe and smell with it.',
'身':'Your body is all of you — head, hands and feet together.',
'面':'Your face has eyes, ears, a mouth and a nose. It looks best when you smile.'};
/* 字卡 8 字國語書面例句（原無 sw 而例句含口語） */
var SW8={'頁':'這本書有五十頁，我看到第十頁。','劃':'放假之前，我們計劃去農場玩。',
'句':'老師教我們讀這個句子。','篇':'老師叫我們寫一篇故事。',
'古':'古代的人沒有電燈，用蠟燭照明。','範':'他是我們班的模範生。',
'挺':'站好的時候，要挺直腰板。','導':'導遊帶我們參觀博物館。'};
try{ if(typeof ENS!=='undefined')Object.keys(ENS43).forEach(function(k){if(!ENS[k])ENS[k]=ENS43[k]}); }catch(e){}
try{ (window.D||[]).forEach(function(d){if(SW8[d.c]&&!d.sw)d.sw=SW8[d.c]}); }catch(e){}

/* 精確文案表：中文（粵語及自動轉換後的國語變體）→ 英文 */
var M={
'合體變身':'Combine and transform','加一點變新字':'Add a stroke, make a new character',
'偏旁偵探':'Radical detective','字字有秘密':'Character secrets',
'點點樂':'Tap the dots','分豆豆':'Sort the beans','十格板':'Ten frame',
'跟住做':'Follow along','跟著做':'Follow along','砌字遊戲':'Build the character',
'🧩 砌字遊戲':'🧩 Build the character','讀一次':'Read it once','🔊 讀一次':'🔊 Read it once',
'再睇一次':'Watch again','再看一次':'Watch again','▶ 再睇一次':'▶ Watch again','▶ 再看一次':'▶ Watch again','🔁 再看一次':'🔁 Watch again','🔁 再睇一次':'🔁 Watch again',
'返回列表':'Back to the list','常用補充':'Common extras','打印':'Print','🖨️ 打印':'🖨️ Print',
'揀兩個字合埋：':'Choose two characters to combine:','選擇兩個字合起來：':'Choose two characters to combine:',
'呢個字一半教你點讀，一半教你意思。':'One half of this character hints at the sound; the other half hints at the meaning.',
'撳一幅圖，再撳佢嘅字（先撳字都得）！':'Tap a picture, then tap its character. You can tap the character first too!',
'按一幅圖，再按他的字（先按字也可以）！':'Tap a picture, then tap its character. You can tap the character first too!',
'揀啱量詞：':'Choose the right measure word:','選對量詞：':'Choose the right measure word:',
'方向小遊戲':'Direction game','相反詞配對':'Opposite words','聽音選符號':'Listen and choose the symbol',
'🎧 聽音選符號':'🎧 Listen and choose the symbol',
'組詞：給一個字，選對另一個字':'Word building: choose the other character',
'量詞配對：一 __ ＋名詞，選對量詞':'Measure words: one __ + a noun',
'穿冬衣':'Winter clothes','天氣':'Weather','一日上學流程':'A school day','動物安全':'Animal safety',
'冷天':'Cold day','熱天':'Hot day','雨天':'Rainy day',
'毛線帽':'Warm hat','連指手套':'Mittens','圍巾':'Scarf','雪靴':'Snow boots','雪褲':'Snow pants',
'太陽帽':'Sun hat','雨靴':'Rain boots','冬衣':'Winter coat','手套':'Gloves',
'⚠️ 大肌肉運動必須由大人陪同，小朋友不可以自行嘗試。請先清空四周雜物，確保地面唔滑。':'',
'大肌肉運動必須由大人陪同，小朋友不可以自行嘗試。請先清空四周雜物，確保地面唔滑。':'',
'2–12 · 背熟佢，計數快好多':'2–12 · Learn them well and count faster',
'2–12 · 背熟他，計數快好多':'2–12 · Learn them well and count faster',
'17 ÷ 5 = 3 餘 2':'17 ÷ 5 = 3 remainder 2',
'3.47 嘅十分位？$5 搵幾多？':'The tenths digit in 3.47? Change from $5?',
'3.47 的十分位？$5 找多少？':'The tenths digit in 3.47? Change from $5?',
'1/2 = 2/4，邊個大啲？':'1/2 = 2/4 — which is bigger?','1/2 = 2/4，哪個大一點？':'1/2 = 2/4 — which is bigger?',
'245 + 137、502 − 168':'245 + 137, 502 − 168',
/* 安全及動物情境：答案與題目全部英文（安全題英文取自既有資料欄位） */
'收起食物，行開':'Put the food away and walk away','餵佢':'Feed it','摸佢':'Touch it',
'追佢':'Chase it','追他':'Chase it','餵佢食嘢':'Feed it','餵他吃東西':'Feed it',
'靜靜地望，唔好追':'Watch quietly. Do not chase it','靜靜地望，不要追':'Watch quietly. Do not chase it',
'跑走佢':'Run away','跑走':'Run away','張開雙手，大聲嗌，慢慢行開':'Make yourself big, shout loudly, and back away slowly',
'行埋去摸佢':'Go up and touch it','唔好跑，慢慢行開，話俾大人知':'Do not run. Back away slowly and tell a grown-up',
'大聲笑佢':'Laugh at it loudly','跑開':'Run away','望住佢，慢慢行開':'Keep looking at it and back away slowly',
'追佢走':'Chase it away','行埋去影佢':'Go close to take a photo','企開啲，靜靜地望':'Stand back and watch quietly',
'大聲嗌佢走':'Shout at it to go away','企定定好似一棵樹，望住地下':'Stand still like a tree and look at the ground',
'唔好自己摸，先問大人':'Do not touch it yourself. Ask a grown-up first','拉佢條尾':'Pull its tail',
'企開啲，等佢食完':'Stand back and wait until it finishes eating','搶佢啲嘢食':'Take its food',
'公園見到郊狼，點算？':'You see a coyote in the park. What do you do?',
'行山見到熊，點算？':'You see a bear on a hike. What do you do?',
'春天有隻鵝向住你行過嚟，點算？':'In spring, a goose walks toward you. What do you do?',
'見到兔仔喺草地食草，點算？':'You see a rabbit eating grass. What do you do?',
'松鼠走埋嚟，想食你手上嘅嘢，點算？':'A squirrel comes close for your food. What do you do?',
'見到鹿喺路邊，點算？':'You see a deer by the path. What do you do?',
'有隻唔識嘅狗狗向住你跑埋嚟，點算？':'A dog you do not know runs toward you. What do you do?',
'鄰居隻貓行埋嚟，點算？':'A neighbour\'s cat comes close. What do you do?',
'狗狗食緊嘢，點算？':'A dog is eating. What do you do?',
'不要走開，大聲說媽媽。':'Stay where you are and call out "Mum!" loudly.',
'快快跑去找媽媽。':'Run around looking for your mum.',
'跟一個不認得的人去找媽媽。':'Go with a person you do not know to look for your mum.',
'快快跟他走。':'Go with them right away.',
'說「不要，我要問家裡的話」，去找老師。':'Say "No, I need the family code word," and go find a teacher.',
'幫他找他的小狗。':'Help them look for their little dog.',
'幫他一起去找。':'Go and look with them.',
'說「大人要找大人，我去找我媽媽」，快快走開。':'Say "Grown-ups should ask grown-ups. I am going to find my mum," then walk away.',
'不出聲，跟他走。':'Say nothing and go with them.',
'放在心裡，不說給人聽。':'Keep it to yourself and tell nobody.',
'大聲說「不要」，走開，快快說給爸爸媽媽和老師聽。':'Say "No!" loudly, walk away, and tell your mum, dad and teacher right away.',
'自己走開，不說話。':'Just walk away and say nothing.',
'在人多的地方找不到媽媽，要怎樣？':'You cannot find your mum in a crowded place. What do you do?',
'有人說：「你媽媽要我來找你。」要怎樣？':'Someone says: "Your mum sent me to find you." What do you do?',
'有一個大人說：「幫我找我的小狗。」要怎樣？':'A grown-up says: "Help me find my little dog." What do you do?',
'有人做了一件事，你不開心，要怎樣？':'Someone does something that makes you feel unhappy. What do you do?',
/* 筆順六規則 */
'先橫後豎':'Across first, then down','先撇後捺':'Left stroke first, then right',
'從上到下':'Top to bottom','從左到右':'Left to right','先外後內':'Outside first, then inside',
'先中間後兩邊':'Middle first, then the sides',
'寫「十」：先寫一橫，再寫一豎。橫要寫平，豎要寫直。':'For the character for ten: write the across stroke first, then the down stroke. Keep both straight.',
'十有 2 筆：先橫，後豎。':'The character for ten has 2 strokes: across, then down.',
'人有 2 筆：先撇，後捺。':'The character for person has 2 strokes: left, then right.',
'三有 3 筆：由上到下。':'The character for three has 3 strokes, top to bottom.',
'左右結構嘅字，永遠先左後右。':'For left-and-right characters, always write the left side first.',
'左右結構的字，永遠先左後右。':'For left-and-right characters, always write the left side first.',
'小有 3 筆，水有 4 筆：中間先，兩邊後。':'The character for small has 3 strokes and the character for water has 4: middle first, then the sides.',
/* 童謠及短句閱讀英文標題（保留中文原文標題在後） */
'月光光':'Moonlight（月光光）','排排坐，吃果果':'Sit in a Row（排排坐，吃果果）',
'小星星':'Little Star（小星星）','兩隻老虎':'Two Tigers（兩隻老虎）','🎵 兩隻老虎':'🎵 Two Tigers（兩隻老虎）',
'找朋友':'Finding a Friend（找朋友）','有隻雀仔跌落水':'A Little Bird Fell in the Water（有隻雀仔跌落水）',
'有隻雀仔掉下水':'A Little Bird Fell in the Water（有隻雀仔掉下水）',
'凼凼轉，菊花園':'Round and Round the Chrysanthemum Garden（凼凼轉，菊花園）',
'🌼 凼凼轉，菊花園':'🌼 Round and Round the Chrysanthemum Garden（凼凼轉，菊花園）',
'河邊有隻羊':'A Sheep by the River（河邊有隻羊）','🐑 河邊有隻羊':'🐑 A Sheep by the River（河邊有隻羊）',
'打開蚊帳':'Open the Mosquito Net（打開蚊帳）','月光光，照地堂':'Moonlight on the Ground（月光光，照地堂）',
'落雨大':'Heavy Rain（落雨大）','下雨大':'Heavy Rain（落雨大）','點蟲蟲':'Counting Little Bugs（點蟲蟲）',
'🐛 點蟲蟲':'🐛 Counting Little Bugs（點蟲蟲）','何家公雞何家猜':'Whose Rooster Is It?（何家公雞何家猜）',
'🐓 何家公雞何家猜':'🐓 Whose Rooster Is It?（何家公雞何家猜）','賣懶':'Selling Laziness（賣懶）','🧧 賣懶':'🧧 Selling Laziness（賣懶）',
'日頭':'The Sun（日頭）','小貓小狗':'Kitten and Puppy（小貓小狗）','紅黃藍':'Red, Yellow, Blue（紅黃藍）',
'一二三':'One, Two, Three（一二三）','我愛媽媽':'I Love Mum（我愛媽媽）','大家玩':'Everyone Plays（大家玩）',
'食飯':'Eating Rice（食飯）','吃飯':'Eating Rice（食飯）','畫畫':'Drawing（畫畫）','公園一日':'A Day at the Park（公園一日）',
'分享':'Sharing（分享）','我最喜歡':'My Favourite（我最喜歡）',
'最出名嘅廣東童謠，學過嘅字：月、地、堂、年、三、十。':'The most famous Cantonese nursery rhyme. Characters you have learned: 月、地、堂、年、三、十.',
'全部字都係學過嘅字。':'Every character here is one you have learned.',
'最多 6 個小朋友。':'Up to 6 children.'
};
/* 故事 26 篇及短句閱讀 12 篇理解問題（新增題及短句內置題；中文選項保留） */
var Q={
'邊樣喺故事入面？':'Which one is in the story?','邊樣係人身上有嘅？':'Which one is part of a person?',
'弟弟有邊個球？':'Which ball does the little brother have?','邊個有大手？':'Who has big hands?',
'邊樣球最多？':'Which balls are there most of?','邊樣球係紫色？':'Which ball is purple?',
'邊個聽風？':'Who listens to the wind?','邊個識跳？':'Who can jump?','天上有邊樣？':'What is in the sky?',
'邊樣長在土裡？':'What grows in the soil?','邊樣係白色？':'Which one is white?',
'我在學校做邊樣？':'What do I do at school?','邊個愛我？':'Who loves me?',
'大家一齊做邊樣？':'What does everyone do together?','我同你一齊看邊樣？':'What do you and I look at together?',
'雨下，邊個跑？':'When it rains, who runs?','我食邊樣？':'What do I eat?',
'我和邊個看雪？':'Who do I watch the snow with?','冬天，我有邊樣？':'What do I have in winter?',
'公園裡面有邊樣？':'What is in the park?','我同朋友在公園做邊樣？':'What do my friend and I do in the park?',
'小貓係咩顏色？':'What colour is the kitten?','小貓在外面做邊樣？':'What does the kitten do outside?',
'邊個季節放風箏？':'In which season do we fly a kite?','風箏飛去邊度？':'Where does the kite fly?',
'我在家裡看邊樣？':'What do I look at at home?','媽媽煮邊樣給我吃？':'What does Mum cook for me?',
'我們一起做邊樣？':'What do we do together?','放學後我們做邊樣？':'What do we do after school?',
'邊個陪我游水？':'Who swims with me?','幾時我們回家？':'When do we go home?',
'大白鵝在邊度游？':'Where does the big white goose swim?','大白鵝走路點樣？':'How does the big white goose walk?',
'新同學有一個點樣嘅書包？':'What kind of schoolbag does the new classmate have?',
'下課後，我們一起玩邊樣？':'After class, what do we play together?',
'媽媽幫我圍好邊樣？':'What does Mum help me put on?','回到家，我們喝邊樣？':'What do we drink when we get home?',
'邊樣水果很酸？':'Which fruit is very sour?','媽媽買了幾多水果？':'How much fruit did Mum buy?',
'皇帝住在哪裡？':'Where does the emperor live?','邊個開車帶皇帝去商店？':'Who drives the emperor to the shop?',
'小鳥爸爸出去找邊樣？':'What does Father Bird go out to find?','雨停了，大家做邊樣？':'When the rain stops, what does everyone do?',
'我幫媽媽做邊樣？':'What do I help Mum do?','爸爸做邊樣？':'What does Dad do?',
'爸爸提著邊樣？':'What is Dad carrying?','弟弟在旁邊做邊樣？':'What is the little brother doing nearby?',
'我吃完早餐做邊樣？':'What do I do after breakfast?','我練習寫邊樣？':'What do I practise writing?',
'小鹿在草地上做邊樣？':'What does the deer do on the grass?',
'小鹿聽見聲音之後做邊樣？':'What does the deer do after hearing the sound?',
'邊個跳？':'Who jumps?','故事入面有邊樣？':'What is in the story?','邊個聽？':'Who listens?',
'故事入面有邊隻動物？':'Which animal is in the story?','邊樣係紅色？':'Which one is red?',
'故事由邊個數字開始數？':'Which number does the story start counting from?',
'我愛邊個？':'Who do I love?','邊個愛爸爸？':'Who loves Dad?','邊個跑？':'Who runs?',
'邊個飲水？':'Who drinks water?','媽媽做邊樣？':'What does Mum do?','我畫邊樣？':'What do I draw?',
'你畫邊樣？':'What do you draw?','你畫邊個？':'What do you draw?','我同邊個到公園？':'Who do I go to the park with?',
'我和媽媽看邊樣？':'What do Mum and I look at?','我有一個邊樣？':'What do I have?',
'分了一半之後，大家點樣？':'After sharing half, how does everyone feel?',
'媽媽在家做邊樣？':'What does Mum do at home?','今日天氣點樣？':'What is the weather like today?',
'我最喜歡做邊樣？':'What do I like doing most?','我喜歡飲邊樣？':'What do I like to drink?',
'邊個紅？':'Which one is red?','邊個藍？':'Which one is blue?','邊個玩？':'Who plays?',
'邊個食飯？':'Who eats rice?','公園有邊個？':'What is in the park?','我分一半給邊個？':'Who do I give half to?',
'邊個在家看書？':'Who reads at home?','我不喜歡食邊樣？':'What do I not like to eat?'};
Object.keys(Q).forEach(function(k){M[k]=Q[k]});
/* 國語自動轉換改壞的已知書面語：只在國語模式還原正確寫法 */
var CMN={'哪樣在故事入面？':'哪一樣在故事裡？','冬天落雪':'冬天下雪',
'你的手今天做過什麼這？':'你的手今天做過什麼？'};
function tr(s){
 var t=s.trim();if(!t)return s;
 if(eb()===2){
  if(M.hasOwnProperty(t))return s.replace(t,M[t]);
  var r=s;
  r=r.replace(/第\s*(\d+)\s*\/\s*(\d+)\s*個：聽一聽，撳啱嗰個氣球！/g,'Balloon $1 / $2: listen, then tap the right balloon!');
  r=r.replace(/第\s*(\d+)\s*\/\s*(\d+)\s*題：邊個字砌得出「(.)」？/g,'Question $1 / $2: which character builds 「$3」?');
  r=r.replace(/「(.)」加邊個字，先組成一個詞？/g,'Which character goes with 「$1」 to make a word?');
  r=r.replace(/邊個字係「(.)」部家族？/g,'Which character belongs to the 「$1」 radical family?');
  r=r.replace(/哪個字是「(.)」部家族？/g,'Which character belongs to the 「$1」 radical family?');
  r=r.replace(/❓\s*哪個字是「(.)」部家族？/g,'❓ Which character belongs to the 「$1」 radical family?');
  r=r.replace(/(\d+)\s*\/\s*(\d+)：/g,'$1 / $2: ');
  r=r.replace(/Question:/g,'Question: ');
  r=r.replace(/(\d+\/\d+)\s*定\s*(\d+\/\d+)？/g,'$1 or $2?');
  r=r.replace(/(\d+)畫/g,'$1 strokes').replace(/共\s*(\d+)\s*筆/g,'$1 strokes in total');
  r=r.replace(/已生成\s*(\d+)\s*隻字，共\s*(\d+)\s*頁。/g,'Made $1 characters, $2 pages.');
  r=r.replace(/✅ 今天做了（做過 (\d+) 次）/g,'✅ Done today (done $1 times)');
  r=r.replace(/✅ 今日做咗（做過 (\d+) 次）/g,'✅ Done today (done $1 times)');
  r=r.replace(/方向小遊戲/g,'Direction game').replace(/相反詞配對/g,'Opposite words');
  /* 重複英文：Animals· Animals、School School、scarf scarf */
  r=r.replace(/\b([A-Za-z]{3,})(?:\s*[·|]\s*|\s+)\1\b/g,'$1');
  /* 問題可能與編號在同一文字節點 */
  Object.keys(Q).forEach(function(k){if(r.indexOf(k)>=0)r=r.split(k).join(Q[k])});
  ['日頭','小貓小狗','紅黃藍','一二三','我愛媽媽','大家玩','食飯','畫畫','公園一日','分享','我最喜歡','月光光','小星星','找朋友'].forEach(function(k){if(r.indexOf('· '+k)>=0)r=r.split('· '+k).join('· '+M[k]);if(r.indexOf(k+' ·')>=0)r=r.split(k+' ·').join(M[k]+' ·')});
  return r;
 }
 if(vm()==='cmn'&&CMN[t])return s.replace(t,CMN[t]);
 if(eb()===1){ /* 中英對照：已知操作只補一份英文；重複英文摺疊 */
  var u=s.replace(/\b([A-Za-z]{3,})(?:\s*[·|]\s*|\s+)\1\b/g,'$1');
  return u;
 }
 return s;
}
var busy=false;
/* v190：字卡頁靜態按鈕標籤校正。模式切換後 decP 寫入的雙語／英文後綴會
   殘留在上下頁與聽一聽按鈕（該等按鈕的文字節點被換出後 decP 的還原表失效，
   decL 又只處理首個符合元素且不涵蓋上下頁）。每次 apply 按當前 EB 統一
   重設三個按鈕的標準標籤；文字已正確時不觸碰，避免無謂觸發觀察器。
   英文形態與 decP／decL 既有輸出一致（EB=1 中文 · 英文、EB=2 英文）。 */
function navLbl390(){
 try{
  var d=document.getElementById('detail');if(!d)return;
  var e=eb();
  var jobs=[
   ['button[onclick="sayB()"]',['🔊 聽一聽','🔊 聽一聽 · Listen','🔊 Listen'],/聽一聽|Listen/],
   ['button[onclick="nav(-1)"]',['← 上一個','← 上一個 · Previous','← Previous'],/上一個|Previous/],
   ['button[onclick="nav(1)"]',['下一個 →','下一個 → · Next','Next →'],/下一個|Next/]
  ];
  jobs.forEach(function(j){
   var b=d.querySelector(j[0]);if(!b)return;
   var t=(b.textContent||'').replace(/\s+/g,' ').trim();
   if(!j[2].test(t))return;
   if(t!==j[1][e])b.textContent=j[1][e];
  });
 }catch(err){}
}
window.ZZNAV390=navLbl390;
function apply(root){
 if(busy)return;busy=true;
 try{
  root=root||document.body;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false),a=[],n;
  while((n=w.nextNode()))a.push(n);
  a.forEach(function(n){
   var p=n.parentNode;if(!p||/SCRIPT|STYLE|TEXTAREA/.test(p.nodeName))return;
   if(ZZORIG(n)||(p.closest&&p.closest('[data-lang375]')))return;
   var v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;
  });
  /* 中英對照已知按鈕補英文一次；純英文已由文案表處理 */
  if(eb()===1)root.querySelectorAll&&root.querySelectorAll('button').forEach(function(b){
   var t=(b.textContent||'').trim();
   if(M[t]&&!/[A-Za-z]{3,}/.test(t)&&!b.dataset.lang375en){
    b.dataset.lang375en='1';
    var s=document.createElement('span');s.setAttribute('data-lang375','1');
    s.style.cssText='display:block;font-size:.82em;font-weight:400';s.textContent=M[t];b.appendChild(s);
   }});
  /* 圖示及圖片可按區英文無障礙標籤 */
  if(root.querySelectorAll)root.querySelectorAll('button,a,[onclick],[role="button"],input,select').forEach(function(e){
   if(e.getAttribute('aria-label'))return;
   var t=(e.textContent||'').trim(),oc=e.getAttribute('onclick')||'';
   if(t&&e.tagName!=='INPUT')return;
   var lab=/tapIt/.test(oc)?'Listen to the picture':/zZt/.test(oc)?'Place the stroke here':
    e.tagName==='INPUT'?'Search':/^tc\(/.test(oc)?'Maths choice':'Open';
   e.setAttribute('aria-label',eb()===2?lab:(eb()===1?lab+' / 操作':'操作'));
  });
  detail();idiom();navLbl390();
 }catch(e){}
 busy=false;
}
/* 字卡：純英文以英文為主要解釋；缺短解釋時顯示既有單字義、詞語義及讀音，
   不宣稱完整，不只留中文解釋。中文例句標示為學習句。 */
function detail(){
 try{
  var d=document.getElementById('detail');if(!d||d.classList.contains('hide')||!window.cur)return;
  var old=document.getElementById('lang375-detail');
  if(eb()!==2){if(old)old.remove();var mp0=document.getElementById('lang375-main');if(mp0)mp0.remove();['ds','sc','rh'].forEach(function(id){var e=document.getElementById(id);if(e)e.style.display=''});return}
  var c=cur.c,ens=(typeof ENS!=='undefined'&&ENS[c])||'',
      en=(window.EN&&EN[c])||'',enw=(window.ENW&&(ENW[cur.w]||ENW[String(cur.w).split('／')[0]]))||'',
      pron=(typeof rj==='function')?rj(cur):(cur.j||'');
  var key=c+'|'+vm()+'|'+pron;
  /* 純英文主圖：有演化圖的字 #evo 本身可見；其餘字原本主圖在 #sc 場景內，
     #sc 同時含中文場景說明，故不重開 #sc，改經 cePic 中央路徑（量詞／主圖包
     攔截、延遲佔位及失敗後備全部沿用），在原場景位置放專用主圖，中文說明不洩入。 */
  try{
   var mp=document.getElementById('lang375-main'),sc0=document.getElementById('sc');
   if(cur.p||typeof cePic!=='function'){if(mp)mp.remove()}
   else if(!mp||mp.dataset.c!==c){
    if(mp)mp.remove();
    mp=document.createElement('div');mp.id='lang375-main';mp.className='lang375-main';
    mp.setAttribute('data-lang375','1');mp.dataset.c=c;mp.innerHTML=cePic(cur.e);
    if(sc0)sc0.insertAdjacentElement('afterend',mp);else d.insertBefore(mp,d.children[1]||null);
   }
  }catch(e){}
  if(old&&old.dataset.key===key){['sc','dse','ds'].forEach(function(id){var e=document.getElementById(id);if(e)e.style.display='none'});return}
  if(old)old.remove();
  var x=document.createElement('div');x.id='lang375-detail';x.setAttribute('data-lang375','1');x.dataset.key=key;
  x.style.cssText='margin:8px auto;max-width:560px;text-align:left;line-height:1.55';
  x.innerHTML='<p><b>'+c+'</b> · '+pron+(en?' · '+en:'')+(enw?' · '+cur.w+' = '+enw:'')+'</p>'+
   (ens?'<p>'+ens+'</p>':'<p class="sub">English meaning and pronunciation are shown above. A longer English explanation for this character is still being prepared.</p>')+
   '<p class="sub">Chinese learning sentence: '+(vm()==='cmn'?(cur.sw||cur.s):cur.s)+'</p>';
  var ds2=document.getElementById('ds');
  ['sc','dse'].forEach(function(id){var e=document.getElementById(id);if(e)e.style.display='none'});
  if(ds2){ds2.style.display='none';ds2.insertAdjacentElement('afterend',x)}else d.appendChild(x);
 }catch(e){}
}
/* 成語純英文：先顯示既有英文意思及英文故事；中文成語本身保留 */
function idiom(){
 try{
  if(eb()!==2||!window.CY_DATA)return;
  var z=document.getElementById('v2zone');if(!z||z.classList.contains('hide'))return;
  /* v169：只在成語詳情頁、按詳情索引取句；級別清單／圖書館直接返回，不再以頁面文字猜句誤插 */
  var pg=window.CY&&CY._page;
  if(!pg||pg.kind!=='detail')return;
  var it=CY_DATA[pg.arg]; if(!it||!it.enStory)return;
  var old=document.getElementById('lang375-idiom');
  if(old){if(old.getAttribute('data-idiom')===it.idiom)return;old.remove()}
  var x=document.createElement('div');x.id='lang375-idiom';x.setAttribute('data-lang375','1');
  x.setAttribute('data-idiom',it.idiom);
  x.style.cssText='margin:8px auto;max-width:620px;line-height:1.6;text-align:left';
  x.innerHTML='<h3>'+it.idiom+'</h3><p><b>'+(it.en||'')+'</b></p><p>'+it.enStory+'</p>';
  z.insertBefore(x,z.children[1]||null);
 }catch(e){}
}

/* 字卡中文按鈕只讀中文；明確英文喇叭（enS）才讀英文 */
try{ window.sayB=function(){try{say(cur.c+'，'+cur.w)}catch(e){}}; }catch(e){}
/* 切換發音後完整重畫目前字卡，英文義不消失；不搶其他畫面 */
try{
 var _vm=window.togVM;
 if(typeof _vm==='function'&&!_vm._lang375){
  var wv=function(){var r=_vm.apply(this,arguments);
   try{var d=document.getElementById('detail');
    if(d&&!d.classList.contains('hide')&&window.cur&&typeof open==='function'&&typeof idx!=='undefined')open(idx);
   }catch(e){}
   setTimeout(function(){apply()},60);return r};
  wv._lang375=true;window.togVM=wv;
 }
 var _eb=window.togEB;
 if(typeof _eb==='function'&&!_eb._lang375){
  var we=function(){var r=_eb.apply(this,arguments);setTimeout(function(){apply()},60);return r};
  we._lang375=true;window.togEB=we;
 }
}catch(e){}
/* 純英文常識操作指示：既有英文字典有對應時用英文聲線；中文目標不改 */
try{
 var _say=window.say;
 if(typeof _say==='function'&&!_say._lang375){
  var ws=function(t){
   try{
    if(eb()===2&&typeof t==='string'&&window.PEN&&(PEN[t]||(window.PENM&&PENM[t]))&&
       document.querySelector('#hy:not(.hide),#fm:not(.hide)')&&typeof enS==='function')
      return enS(PEN[t]||PENM[t]);
   }catch(e){}
   return _say.apply(this,arguments)};
  ws._lang375=true;window.say=ws;
 }
}catch(e){}
/* 硬編碼彈窗三語化（已知句） */
try{
 var _al=window.alert;
 window.alert=function(t){if(eb()===2&&M[String(t).trim()])t=M[String(t).trim()];return _al.call(window,t)};
}catch(e){}
/* 手機寬度：乘數表橫向捲動、貼紙及長英文不爆版 */
try{
 var st=document.createElement('style');
 st.textContent='*{box-sizing:border-box}img{max-width:100%}'+
  '#sj table{display:block;overflow-x:auto;max-width:100%;-webkit-overflow-scrolling:touch}'+
  '.stk{max-width:100%;overflow-wrap:anywhere}button,.btn,.cell,.card{overflow-wrap:anywhere}'+
  'body{overflow-x:hidden}'+'#detail .lang375-main{text-align:center;margin:4px auto 10px;font-size:96px;line-height:1.1}'+'#detail .lang375-main img{width:min(80vw,310px);height:184px;object-fit:contain;display:block;margin:0 auto}';
 document.head.appendChild(st);
}catch(e){}
var timer=null;
try{
 /* 節流而非防抖：其他層連續改動時防抖會被餓死，修復永遠不執行 */
 new MutationObserver(function(){if(timer)return;timer=setTimeout(function(){timer=null;apply()},90)})
  .observe(document.body,{childList:true,subtree:true});
 setInterval(function(){apply()},1500);
}catch(e){}
window.LANG375={apply:apply,map:M,questions:Q,ens43:ENS43,sw8:SW8,
 missingENS:function(){try{return D.filter(function(d){return !ENS[d.c]}).length}catch(e){return -1}}};
setTimeout(function(){apply()},100);
})();

/* v3.75 第二層（2026-12-15 續做）：逐字拆分節點（v2z-char）元素級替換、
   深層內文（造字四子頁全部資料、字積木 12、部首 10、筆順 6、小六 5 模組、
   英文生字周邊、注音、列印表頭、故事 26 英文簡介）、常識英文聲、
   注音 zh-TW、國語自動轉換事後守衛。教學中文（字詞句成語選項、原文）保留。 */
(function(){
'use strict';
if(!window.LANG375||window.LANG375.part2)return;
function eb(){try{return EB}catch(e){return 0}}
function vm(){try{return VM}catch(e){return 'yue'}}
var M=LANG375.map;
Object.assign(M,{
/* 造字工房：合體 7、加一點 5、偏旁偵探 8、秘密 4（資料全量） */
'日頭同月光企埋一齊，光上加光，變成……':'The sun and the moon together — light plus light makes…',
'媽媽抱住孩子，好開心！':'A mother holding her child — how good!',
'人靠住大樹，坐低休息吓。':'A person leaning on a tree, having a rest.',
'兩棵樹企埋一齊，變成一片……':'Two trees standing together make a…',
'上面細，下面大，尖尖哋。':'Small on top, big below — pointy!',
'喺田度出力做嘢嘅人。':'A person working hard in the field.',
'手搭涼棚，望遠啲。':'A hand over the eyes, looking far away.',
'下一個 ➜':'Next ➜','下一個':'Next',
'樹根喺邊度？點一點！':'Where are the tree roots? Tap!',
'樹尖喺邊度？點一點！':'Where is the top of the tree? Tap!',
'樹心喺邊度？點一點！':'Where is the heart of the tree? Tap!',
'點喺條線嘅上面！':'Tap above the line!','點喺條線嘅下面！':'Tap below the line!',
'樹根加一點，就係「本」。':'A dot at the roots makes 「本」.',
'樹尖加一點，就係「末」。':'A dot at the top makes 「末」.',
'樹心加一點，就係「朱」（紅心嘅樹）。':'A dot at the heart makes 「朱」, the red-hearted tree.',
'線上面加點，就係「上」。':'A dot above the line makes 「上」.',
'線下面加點，就係「下」。':'A dot below the line makes 「下」.',
'邊一半教你讀音？':'Which half hints at the sound?',
'呢半邊講意思呀，試吓另一邊～':'This half tells the meaning. Try the other side!',
'女＝同女性有關':'女 = to do with women','水＝同水有關':'水 = to do with water',
'日＝同太陽有關':'日 = to do with the sun','言＝同說話有關':'言 = to do with speaking',
'心＝同心情有關':'心 = to do with feelings','手＝同手有關':'手 = to do with the hand',
'口＝同口有關':'口 = to do with the mouth',
'呢啲字本來係咩？撳一撳睇秘密':'What were these characters long ago? Tap to see the secret',
'撳個字，睇佢本來係咩～':'Tap a character to see what it used to be.',
'「我」本來係一種有鋸齒嘅兵器（一說），後來借咗嚟講「我自己」。':'「我」 may once have been a saw-toothed weapon; later it was borrowed to mean "me".',
'「來」本來係麥穗，後來借咗個音，講「行過嚟」。':'「來」 was once an ear of wheat; later its sound was borrowed for "to come".',
'「自」本來係鼻嘅樣，指住鼻哥就係「自己」。':'「自」 was once a nose — pointing at your nose means "myself".',
'「其」本來係簸箕，後來借咗嚟用。':'「其」 was once a winnowing basket; later it was borrowed for other uses.',
/* 字積木 12 + 選單 */
'字可以拆開，又可以砌返埋一齊。撳一個睇睇！':'Characters can come apart and go back together. Tap one!',
'日同月一齊光，天地就光明。':'Sun and moon shine together, and the world is bright.',
'兩棵樹企埋一齊，就係樹林。':'Two trees together make a wood.',
'三棵樹，大大片森林。':'Three trees — a great big forest.',
'人靠喺樹下，休息一吓。':'A person rests under a tree.',
'兩團火燒埋一齊，好炎熱。':'Two fires together — very hot!',
'手遮住眼，向遠處望，就係看。':'A hand over the eyes, looking far away: to look.',
'「大」字頂上加一橫，天空最高。':'A line over 「大」 — the sky is highest of all.',
'人企直、手張開，就係大。':'A person standing tall with arms wide: big.',
'口同木，發呆呆。':'A mouth and a tree — daydreaming.',
'女同子放埋一齊，好幸福。':'A woman and a child together — how good.',
'兩個月亮企埋一齊，好朋友。':'Two moons side by side — good friends.',
/* 部首 10 詳情 */
'同口有關：食嘢、飲嘢、講嘢都用口。':'To do with the mouth: eating, drinking and talking all use the mouth.',
'張開口，食飯飲水唱歌仔。':'Open your mouth to eat, drink and sing.',
'問係門部，但入面有個口；嗎、呢、吧、啊、呀都有口字旁。':'問 belongs to the door radical, but there is a 口 inside; 嗎, 呢, 吧, 啊 and 呀 all have 口 at the side.',
'木即係樹，樹上面生果，樹枝都係木。':'木 is a tree. Fruit grows on it, and branches are wood too.',
'一棵大樹，上面有樹枝，下面有樹根。':'A big tree: branches above, roots below.',
'校、樂都係木部（樂字底係木）。':'校 and 樂 are both in the wood family (樂 has 木 at the bottom).',
'日即係太陽，時間都係靠太陽嚟分。':'日 is the sun. We tell the time of day by the sun.',
'太陽出嚟，天光喇。':'The sun comes out and it is bright.',
'是、昨、最都係日部（日字頭），但意思唔係直接講太陽；間、書都有日／曰形。':'是, 昨 and 最 are in the sun family, though they are not directly about the sun; 間 and 書 also contain a 日 shape.',
'月即係月亮，夜晚先見到。':'月 is the moon, which we see at night.',
'彎彎月牙船，夜晚喺天上游。':'A curved moon boat sails across the night sky.',
'明係日部，但係由日＋月組成；前、有、腳都有月字旁。':'明 is in the sun family but is made of 日 + 月; 前, 有 and 腳 also contain 月.',
'女即係女仔，媽媽、姐姐、妹妹都係女仔。':'女 means a girl or woman: mothers, big sisters and little sisters.',
'媽媽抱住小朋友，好開心。':'Mum holds her child, feeling happy.',
'心即係心入面嘅感覺，開心、鍾意、諗嘢都係心。':'心 is feelings in the heart: happiness, liking and thinking.',
'心跳心跳，我鍾意你。':'Thump, thump goes my heart. I like you.',
'怕、驚、懶都係心部（忄）。':'怕, 驚 and 懶 are all in the heart family (忄).',
'土即係泥土，我哋企喺地上面。':'土 is soil. We stand on the ground.',
'泥土上面起屋企。':'Houses are built on the soil.',
'坐、塊、在都係土部；士唔係土，唔好撈亂。':'坐, 塊 and 在 are in the soil family. 士 is not 土 — do not mix them up!',
'足即係腳，跑步、跳高都用腳。':'足 is the foot. Running and jumping use our feet.',
'跑跑跑，跳跳跳。':'Run, run, run! Jump, jump, jump!',
'言即係講嘢，說話、講故事、讀書都用口講出嚟。':'言 is speaking: talking, telling stories and reading aloud.',
'慢慢講，唔好急。':'Speak slowly. There is no hurry.',
'糸即係絲線，布上面染嘅顏色都係糸部。':'糸 is silk thread. Colours dyed on cloth belong to this family.',
'紅紅綠綠紫紫，靚靚布。':'Red, green and purple — pretty cloth!',
/* 筆順 6 全部解釋及小結 */
'寫「人」：先寫一撇（向左下），再寫一捺（向右下）。兩筆分開，好似人行緊路。':'For the character for person: left stroke first (down to the left), then right stroke (down to the right), like a person walking.',
'寫「三」：由上面寫到下面，一橫、二橫、三橫，上面短、下面長。':'For the character for three: top to bottom — one, two, three lines, short on top and long below.',
'寫「明」：先寫左邊嘅「日」，再寫右邊嘅「月」。寫「好」：先寫左邊嘅「女」，再寫右邊嘅「子」。':'For the character for bright: write the sun part on the left first, then the moon part. For the character for good: the woman part first, then the child part.',
'寫「日」：先寫外框（左邊一豎、上面加右邊一折），再寫中間一橫，最後寫底下一橫封口。寫「田」一樣：外框先，中間後，底橫封口。':'For the character for sun: outside frame first, then the middle line, and close the bottom last. The character for field works the same way.',
'日有 4 筆，田有 5 筆：外框先，入面後，最後封口。':'The character for sun has 4 strokes and the character for field has 5: outside first, inside next, close it last.',
'寫「小」：先寫中間一筆（豎鉤），再寫左邊一點，最後寫右邊一點。寫「水」一樣：中間先，左右後。':'For the character for small: middle stroke first, then the left dot, then the right dot. The character for water is the same: middle first, sides after.',
/* 小六數學 5 模組學習句 */
'• 7 × 8 = 56（記住：7 同 8 做好朋友，答案 56）':'• 7 × 8 = 56 (remember: 7 and 8 are good friends, the answer is 56)',
'• 調轉都得：3 × 7 = 7 × 3 = 21':'• Either way works: 3 × 7 = 7 × 3 = 21',
'• 12 × 7 = 84：先計 10 × 7 = 70，再加 2 × 7 = 14':'• 12 × 7 = 84: first 10 × 7 = 70, then add 2 × 7 = 14',
'• 17 ÷ 5 = 3 餘 2：5 × 3 = 15，17 − 15 = 2，剩低 2':'• 17 ÷ 5 = 3 remainder 2: 5 × 3 = 15, 17 − 15 = 2 left over',
'• 24 ÷ 6 = 4 餘 0：啱啱除得晒，冇嘢剩':'• 24 ÷ 6 = 4 remainder 0: it divides exactly, nothing left',
'• 245 + 137 = 382：個位 5 + 7 = 12，寫 2、進 1':'• 245 + 137 = 382: ones 5 + 7 = 12, write 2 and carry 1',
'• 502 − 168 = 334：個位唔夠減，要向十位借':'• 502 − 168 = 334: the ones are not enough, so borrow from the tens',
'• 做完可以倒轉驗算：382 − 137 = 245':'• Check by working backwards: 382 − 137 = 245',
'• 3.47：4 係十分位（0.4），7 係百分位（0.07）':'• 3.47: 4 is in the tenths place (0.4), 7 is in the hundredths place (0.07)',
'• 買嘢：$3.50 + $2.25 = $5.75；俾 $5 買 $3.25，搵返 $1.75':'• Shopping: $3.50 + $2.25 = $5.75; pay $5 for $3.25 and get $1.75 back',
'• 半個蘋果 = 1/2；四分一個蘋果 = 1/4':'• Half an apple = 1/2; a quarter of an apple = 1/4',
'• 1/2 大過 1 / 4: 切嘅份數越多，每份越細':'• 1/2 is bigger than 1/4: the more pieces you cut, the smaller each piece',
'• 1/2 大過 1/4：切嘅份數越多，每份越細':'• 1/2 is bigger than 1/4: the more pieces you cut, the smaller each piece',
/* 英文生字周邊（中文對譯本身保留作對照） */
'🔠 英文生字 English Words':'🔠 English Words',
'揀一個主題，撳生字睇吓、聽吓點讀。':'Choose a topic, then tap a word to see and hear it.',
'大自然':'Nature','🌳 大自然 Nature':'🌳 Nature',
'🔊 聽句型':'🔊 Hear the pattern','聽句型':'Hear the pattern',
'← 上一個句型':'← Previous pattern','下一個句型 →':'Next pattern →',
'上一個句型':'Previous pattern','下一個句型':'Next pattern',
/* 注音周邊 */
'聲母':'Initial','韻母':'Final','介音':'Medial','筆順：':'Strokes:','一筆寫成':'Written in one stroke',
/* 收藏／搜尋／貼紙 */
'⭐ 我的收藏':'⭐ My favorites','我的收藏':'My favorites','搵唔到':'Not found',
'☆ 收藏':'☆ Favourite','★ 收藏':'★ Favourite','★ 已收藏':'★ Saved','收藏':'Favourite','🔊 中文':'🔊 Chinese',
'唔係呀，再諗諗～':'Not that one. Think again!','唔係呢度呀～':'Not here. Try again!',
'追他走':'Chase it away','大聲嗌他走':'Shout at it to go away','站開些，靜靜地望':'Stand back and watch quietly','行埋去影他':'Go close to take a photo','望住他，慢慢行開':'Keep looking at it and back away slowly','大聲笑他':'Laugh at it loudly','站定定好似一棵樹，望住地下':'Stand still like a tree and look at the ground','看住他，慢慢走開':'Keep looking at it and back away slowly',
'🛠️ 去造字工房玩':'🛠️ Play in the character workshop','去造字工房玩':'Play in the character workshop',
'回收':'Recycling','廚餘':'Food scraps','垃圾':'Garbage','蔬果':'Vegetables and fruit',
'穀物':'Grains','蛋白質':'Protein','少吃':'Eat less','浮':'Floats','沉':'Sinks',
'吸得住':'A magnet sticks','吸不住':'A magnet does not stick','硬幣':'coin','防曬霜':'sunscreen',
'1．先橫後豎':'1. Across first, then down','2．先撇後捺':'2. Left stroke first, then right',
'3．從上到下':'3. Top to bottom','4．從左到右':'4. Left to right',
'5．先外後內':'5. Outside first, then inside','6．先中間後兩邊':'6. Middle first, then the sides',
/* 列印表頭及說明（雙語詞卡內容本身雙語保留） */
'字字有故事 · 雙語詞卡':'Zi Zi Story · Bilingual word cards',
'下面就係列印預覽（同印出嚟一樣）。':'Print preview below (the same as it will print).',
'每字：1個示範，3個描紅，2個自己寫':'Each character: 1 model, 3 to trace, 2 to write alone',
'姓名 ________　日期 ________':'Name ________  Date ________',
'字形及筆順資料來源：Hanzi Writer Data（Make Me a Hanzi）· Arphic Public License；冇筆順資料嘅字用字體灰字顯示 · Zi Zi Story':'Character and stroke data: Hanzi Writer Data (Make Me a Hanzi) · Arphic Public License; characters without stroke data are shown in grey · Zi Zi Story',
'字形及筆順資料來源：Hanzi Writer Data（Make Me a Hanzi）· Arphic Public License；冇筆順資料嘅字用字體灰字顯示 · 字字有故事':'Character and stroke data: Hanzi Writer Data (Make Me a Hanzi) · Arphic Public License; characters without stroke data are shown in grey · Zi Zi Story',
'牙牙班 N 寫字表':'Nursery N writing sheet',
'字字有故事 · 加拿大華人家庭的繁體中文啟蒙 · 家長可以剪開每張卡，貼喺雪櫃、門口或者書包。':'Zi Zi Story · Traditional Chinese for Chinese families in Canada · Cut out the cards and stick them on the fridge, the door or a schoolbag.'
});
/* 國語自動轉換變體：主檔轉換層先改字，英文表精確對照會漏（佢→他、行開→走開等）。
   由既有文案表機械生成變體鍵，不新增翻譯內容。 */
Object.keys(M).forEach(function(k){
 var v=k.replace(/佢/g,'他').replace(/唔好/g,'不要').replace(/行開/g,'走開')
  .replace(/話俾大人知/g,'告訴大人知').replace(/企開啲/g,'站開些').replace(/企定定/g,'站定定')
  .replace(/等他食完/g,'等他吃完').replace(/啲嘢食/g,'些東西吃').replace(/嘢食/g,'東西');
 if(v!==k&&!M.hasOwnProperty(v))M[v]=M[k];
 var v2=v.replace(/望住/g,'看住');if(v2!==v&&!M.hasOwnProperty(v2))M[v2]=M[k];});
/* 故事 26 篇英文簡介（原文保留，簡介在標題後） */
var INTRO={
'Sun, Moon, Hills and Water':'Big hills, big water, a big sun and moon — first nature characters.',
'Mom and Dad':'Dad, Mum, brothers and sisters, and their coloured balls.',
'Red, Yellow, Blue, Green':'Balls and cars in many colours, counting one to ten.',
'The Kitten Jumps':'Kittens, puppies and rabbits jump; big cows, horses and elephants too.',
'It Rains':'White clouds, black clouds, big rain and little rain.',
'Flowers, Grass and Trees':'Flowers, grass and trees growing in the soil.',
'I Go to School':'Going to school: reading, drawing, eating and playing.',
'Good Friends':'Friends who run, draw, eat and watch birds together.',
'Rain Falls':'A rainy day of books, drawing and running kittens.',
'Snowy Day':'Winter snow, warm clothes and a beautiful snowman.',
'The Park':'Trees, birds and flowers, and playing with a friend in the park.',
'Our Kitten':'Our white kitten with big ears and big eyes.',
'Flying a Kite':'Spring in the park, flying a kite high in the blue sky.',
'A Rainy Day':'A storybook, hot noodles, and a rainbow after the rain.',
'My Good Friend':'Drawing and singing with a good friend, then walking home.',
'Going to the Beach':'Summer at the beach: blue sea, waves and swimming with Dad.',
'The Big White Goose':'A big white goose swims and walks slowly in the park.',
'My New Friend':'A new classmate with a big schoolbag becomes a friend.',
'A Winter Morning':'Thick clothes, a scarf, and a snowflake that vanishes.',
'The Fruit Market':'Sweet peaches, sour lemons and a big basket of fruit.',
"The Emperor's New Hat":'An emperor in a beautiful palace goes out for a new hat.',
"The Little Birds' Home":'A bird family in a big tree, and rain in the forest.',
'I Can Help':'Helping Mum on Sunday, because she works so hard.',
'Weekend Picnic':'A picnic on a fine weekend day.',
'Off to School':'Getting up, making the bed and getting ready for school.',
'Animals in the Forest':'A deer, a fox, a tiger and a crow in the forest.'};
function pat(s){
 if(eb()===2){
  s=s.replace(/安全補充\s*2\s*·\s*第\s*(\d+)\s*\/\s*(\d+)\s*題/g,'Safety extra 2 · Question $1 / $2')
     .replace(/第\s*(\d+)\s*\/\s*(\d+)\s*題/g,'Question $1 / $2')
     .replace(/🎉\s*「(.)」係合埋變出嚟嘅！/g,'🎉 You combined them to make 「$1」!')
     .replace(/🎉\s*(.)＝讀音（([^）]{1,12})）/g,'🎉 $1 = the sound ($2)')
     .replace(/(.)：(.)＝同([一-鿿]{1,4})有關/g,function(a,x,y,z){return x+' = to do with '+({女性:'women',水:'water',太陽:'the sun',說話:'speaking',心情:'feelings',手:'the hand',口:'the mouth'}[z]||z)})
     .replace(/同「(.)」一家：/g,'In the 「$1」 family: ')
     .replace(/(\d+)\s*餘\s*(\d+)/g,'$1 remainder $2')
     .replace(/1\/2 means 一半/g,'1/2 means one half')
     .replace(/1\/4 means 四分一/g,'1/4 means one quarter')
     .replace(/^([一-鿿]{2,3})\s+([A-Za-z]+)（(\d+)\s*個）$/g,'$2 ($3 words)')
     .replace(/1 strokes\b/g,'1 stroke')
     .replace(/聲母\s*·/g,'Initial ·').replace(/韻母\s*·/g,'Final ·').replace(/介音\s*·/g,'Medial ·')
     .replace(/([一-鿿]{2,6})\s+(K\d|N|P\d)\s*寫字表/g,'$2 writing sheet')
     .replace(/加拿大華人家庭的繁體中文啟蒙\s*·\s*剪出嚟，貼喺屋企或者放喺書包/g,'Traditional Chinese for Chinese families in Canada · Cut them out for home or the schoolbag')
     .replace(/再想一想～答案係：/g,'Think again — the answer is: ')
     .replace(/再想一想～/g,'Think again! ').replace(/答案是：/g,'The answer is: ').replace(/啱！\s*/g,'')
     .replace(/答啱喇！?/g,'That is right!').replace(/好叻！/g,'Well done!')
     .replace(/搵到\s*(\d+)\s*隻字：/g,'Found $1 characters:')
     .replace(/搵唔到「([^」]{1,30})」，試吓打第二個字或者粵拼。/g,'No match for "$1". Try another character or Jyutping.')
     .replace(/唔係呀，再諗諗～/g,'Not that one. Think again!')
     .replace(/唔係呢度呀～/g,'Not here. Try again!').replace(/(\d+)\s*格/g,'$1 cells');
  Object.keys(M).forEach(function(k){if(k.length<6||s.indexOf(k)<0||s.trim()===k)return;
   var v=M[k];
   if(v.indexOf(k)>=0){ /* 英文標題加中文原名：替換值含原鍵，必須冪等，否則每次觀察器重跑再巢狀一層 */
    var nested=v.split(k).join(v),guard=0;
    while(s.indexOf(nested)>=0&&guard++<12)s=s.split(nested).join(v);
    if(s.indexOf(v)>=0)return;}
   s=s.split(k).join(v)});
 }
 if(vm()==='cmn'){ /* 自動轉換事後守衛：已寫好的書面語被改壞的固定模式 */
  s=s.replace(/哪樣/g,'哪一樣').replace(/入面/g,'裡面').replace(/這？/g,'？')
     .replace(/冬天落雪/g,'冬天下雪').replace(/什麼這/g,'什麼');
 }
 return s;
}
var busy2=false;
function apply2(){
 if(busy2||!document.body)return;busy2=true;
 try{
  if(eb()===2){
   /* 元素級：逐字拆分（v2z-char）或精確文案，容器精確比對才替換 */
   document.querySelectorAll('button,p,h2,h3,h4,li,td,small,label,div,span').forEach(function(e){
    if(ZZORIG(e)||(e.closest&&e.closest('[data-lang375]')))return;
    var t=(e.textContent||'').replace(/\s+/g,' ').trim();
    if(!t||t.length>220)return;
    if(M.hasOwnProperty(t)&&(e.querySelector('.v2z-char')||e.children.length===0||/BUTTON|P|H2|H3|H4|LI|TD|SMALL|LABEL/.test(e.tagName))){
     if(e.textContent.trim()!==M[t])e.textContent=M[t];return;
    }
    var u=pat(t);
    if(u!==t&&e.children.length===0)e.textContent=u;
    else if(u!==t&&/再想一想|安全補充|合埋變出|讀音（|一家：/.test(t)&&e.querySelectorAll('button').length===0&&t.length<160)e.textContent=u;
   });
   document.querySelectorAll('button').forEach(function(e){var t=(e.textContent||'').trim();
    if(t.length>22&&/[A-Za-z]{4,}/.test(t)&&parseFloat(getComputedStyle(e).fontSize)>23){
     e.style.fontSize='18px';e.style.lineHeight='1.35';e.style.fontFamily='inherit';}});
   /* 字卡中文記憶提示：純英文隱藏（英文解釋已在上方） */
   var d=document.getElementById('detail');
   if(d&&!d.classList.contains('hide'))d.querySelectorAll('div,p').forEach(function(e){
    var t=e.textContent||'';
    if(/點記呢個字|點用：/.test(t)&&t.length<400)e.style.display='none';});
   /* 故事英文簡介 */
   var z=document.getElementById('v2zone')||document.body;
   if(!document.getElementById('lang375-intro')){
    var h=[...document.querySelectorAll('h2,h3')].filter(function(e){return e.getBoundingClientRect().height>0})[0];
    var ht=h?(h.textContent||''):'';
    var key=Object.keys(INTRO).filter(function(k){return ht.indexOf(k)>=0})[0];
    if(h&&key){var x=document.createElement('p');x.id='lang375-intro';x.setAttribute('data-lang375','1');
     x.className='sub';x.textContent=INTRO[key];h.insertAdjacentElement('afterend',x);}
   }
  }
  if(eb()===2){ /* 純英文同一按鈕內相同英文文字節點只留一份（School School／scarf scarf）；
     加拿大測驗選項與英文選項混排者補英文，中文作答字卡不受影響 */
   document.querySelectorAll('button,.cell').forEach(function(e){
    var seen={},w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,null,false),ns=[],n;
    while((n=w.nextNode()))ns.push(n);
    ns.forEach(function(n){var t=n.nodeValue.replace(/\s+/g,' ').trim();
     if(/^[A-Za-z][A-Za-z '\-]{2,}$/.test(t)){if(seen[t]){var par=n.parentNode;
     if(par&&/SPAN|SMALL|B/.test(par.nodeName)&&par!==e)par.style.display='none';else n.nodeValue=''}else seen[t]=1}});});
   document.querySelectorAll('button,[onclick]').forEach(function(e){
    if(!/NW\.ans/.test(e.getAttribute('onclick')||''))return;
    var t=(e.textContent||'').trim();
    var en={'雨衣':'Raincoat'}[t]||(window.PEN&&PEN[t]);
    if(en&&/[一-鿿]/.test(t))e.textContent=en;});
  }
  if(eb()===1){ /* 中英對照重複英文：同一標題內相同英文 span 只留一份 */
   document.querySelectorAll('b,h2,h3,h4,button').forEach(function(e){
    var seen={};
    e.querySelectorAll(':scope > span, :scope > b > span').forEach(function(x){
     var t=(x.textContent||'').replace(/[·|\s]+/g,' ').trim();
     if(t&&/[A-Za-z]{3,}/.test(t)){if(seen[t])x.remove();else seen[t]=1}});});
  }
  if(vm()==='cmn'||eb()===2){
   var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false),a=[],n;
   while((n=w.nextNode()))a.push(n);
   a.forEach(function(n){var p=n.parentNode;if(!p||/SCRIPT|STYLE|TEXTAREA/.test(p.nodeName))return;
    if(ZZORIG(n)||(p.closest&&p.closest('[data-lang375]')))return;
    var v=pat(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;});
  }
 }catch(e){}
 busy2=false;
}
/* 聲音：常識／小肌肉步驟英文聲、小六回饋英文；中文目標字詞不改 */
try{
 var _say=window.say;
 if(typeof _say==='function'&&!_say._lang375b){
  var ws=function(t){
   try{
    if(eb()===2&&typeof t==='string'&&typeof enS==='function'){
     var m=t.match(/^第\s*(\d+)\s*步。(.+)$/);
     if(m&&window.PEN&&(PEN[m[2]]||(window.PENM&&PENM[m[2]])))return enS('Step '+m[1]+'. '+(PEN[m[2]]||PENM[m[2]]));
     if(window.PEN&&(PEN[t]||(window.PENM&&PENM[t]))&&t.length>=6&&document.querySelector('#hy:not(.hide),#fm:not(.hide)'))return enS(PEN[t]||PENM[t]);
     var u=t.replace(/(\d+)乘(\d+)等於(\d+)/g,'$1 times $2 equals $3')
       .replace(/(\d+)除以(\d+)等於(\d+)(?:餘(\d+))?/g,function(a,x,y,z,r){return x+' divided by '+y+' equals '+z+(r?', remainder '+r:'')})
       .replace(/(\d+)加(\d+)等於(\d+)/g,'$1 plus $2 equals $3')
       .replace(/(\d+)減(\d+)等於(\d+)/g,'$1 minus $2 equals $3')
       .replace(/十分位係(\d)/g,'The tenths digit is $1').replace(/百分位係(\d)/g,'The hundredths digit is $1')
       .replace(/(\d+\/\d+)等於(\d+\/\d+)/g,'$1 equals $2').replace(/餘(\d+)/g,', remainder $1');
     if(u!==t&&!/[一-鿿]/.test(u))return enS(u);
    }
   }catch(e){}
   return _say.apply(this,arguments)};
  ws._lang375b=true;window.say=ws;
 }
}catch(e){}
/* 注音／國語聲線統一台灣國語，不用 zh-CN */
try{
 var ss=window.speechSynthesis;
 if(ss&&ss.speak&&!ss.speak._lang375){
  var _sp=ss.speak.bind(ss);
  var sp=function(u){try{if(u&&u.lang==='zh-CN')u.lang='zh-TW'}catch(e){}return _sp(u)};
  sp._lang375=true;ss.speak=sp;
 }
}catch(e){}
/* 貼紙格不撐闊視窗 */
try{var st=document.createElement('style');
 st.textContent='[class*=stk],[class*=sticker]{max-width:100%}.stk{max-width:31vw!important;min-width:0!important}div{max-width:100vw}table{max-width:100%}';
 document.head.appendChild(st);}catch(e){}
var t2=null;
try{new MutationObserver(function(){if(t2)return;t2=setTimeout(function(){t2=null;apply2()},40)})
  .observe(document.body,{childList:true,subtree:true,characterData:true});
 setInterval(apply2,500);}catch(e){}
LANG375.part2={apply:apply2,intro:INTRO,pat:pat};
setTimeout(apply2,150);
})();
