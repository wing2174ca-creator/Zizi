/* 《字字有故事》v3.71 故事逐句高亮＋親子傾偈卡（dec15 重整子任務 C，未推送）
   範圍：分級小故事 26 篇、成語 66 句（由來＋意思＋English）、點解小百科現有 18 篇。
   朗讀：成句底色高亮（純文字 span，唔逐字磚、唔改字體大細）、自動下一句、
   捲到該句、停止掣；離頁／返回（popstate）／撳其他掣／開新一段／切去背景即停，
   經中央 SPK272（佢會 cancel 上一句）所以唔疊聲。粵 zh-HK、國 zh-TW、英 en-US，
   同中央 say() 一樣淨 set lang 唔 set voice，fallback 交返系統同 SPK272 重試。
   唔掂進度／星星／理解題／儲存格式：本檔零 localStorage、零 AV259Earn。
   傾偈卡：小故事＋成語每篇 2 條開放式（冇啱錯、唔俾星、唔阻返回），
   小百科每篇 1 句生活提示；文案 [粵語, 國語書面, English] 三版齊（逐篇寫，唔係罐頭）。
   接駁非侵入：包 V220.openStory／CYdetailPage（如有）＋ #v2zone MutationObserver
   兜底（小百科重畫、back370 innerHTML 還原都覆蓋）；掣用 onclick 屬性指返本檔，
   innerHTML 還原後照用得；data-zz371 標記防雙重注入。詳見 接駁說明-高亮傾偈.md。
   真聲／真機未驗：onend 時機、SPK272 重試、捲動手感要 Wing 真機試。 */
(function(){
'use strict';
if(typeof window!=='undefined'&&window.ZZ371_STORY)return;

/* ---------- 親子傾偈卡：分級小故事 26 篇（鍵＝標題，同 STORIES220 對照） ---------- */
var STORY_CARDS={
"日月山水":[["山、水、日、月，你最鍾意邊樣？點解呀？","山、水、太陽、月亮，你最喜歡哪一樣？為什麼？","Mountains, water, the sun or the moon — which do you like best? Why?"],["你對手今日做過啲咩呀？","你的手今天做過什麼呢？","What have your hands done today?"]],
"爸爸媽媽":[["你屋企有邊個？邊個對手最大？","你家裡有誰？誰的手最大？","Who is in your family? Whose hands are the biggest?"],["如果有個紅球，你想同邊個一齊玩？","如果有一個紅球，你想和誰一起玩？","If you had a red ball, who would you play with?"]],
"紅黃藍綠":[["咁多顏色嘅球，你想揀邊個色？","這麼多顏色的球，你想選哪個顏色？","So many coloured balls — which colour would you pick?"],["望吓周圍，你搵唔搵到紅色同綠色嘅嘢？","看看周圍，你找得到紅色和綠色的東西嗎？","Look around — can you find something red and something green?"]],
"小貓跳":[["小貓、小狗、小兔都跳，你跳得有幾高？示範吓！","小貓、小狗、小兔都跳，你跳得有多高？示範一下！","The cat, dog and rabbit all jump. How high can you jump? Show me!"],["大牛、大馬、大象，邊隻你最想見到？","大牛、大馬、大象，你最想見到哪一隻？","A cow, a horse or an elephant — which would you most like to see?"]],
"天下雨":[["落雨嗰陣，你鍾意喺屋企做咩？","下雨的時候，你喜歡在家裡做什麼？","When it rains, what do you like doing at home?"],["白雲同黑雲，邊種雲會落雨呢？你點知？","白雲和黑雲，哪一種雲會下雨呢？你怎麼知道？","White clouds or dark clouds — which ones bring rain? How can you tell?"]],
"花草樹木":[["你見過咩顏色嘅花？喺邊度見到？","你見過什麼顏色的花？在哪裡見到的？","What colour flowers have you seen? Where did you see them?"],["如果你種一棵樹，你想佢生咩果？","如果你種一棵樹，你想它結什麼果？","If you planted a tree, what fruit would you want it to grow?"]],
"我上學":[["你喺學校最鍾意做咩？畫畫、睇書定跑跑跳跳？","你在學校最喜歡做什麼？畫畫、看書還是跑跑跳跳？","What do you like best at school — drawing, reading, or running and jumping?"],["你今日畫咗啲咩？或者你想畫啲咩？","你今天畫了什麼？或者你想畫什麼？","What did you draw today — or what would you like to draw?"]],
"好朋友":[["你同朋友一齊嗰陣，最鍾意玩咩？","你和朋友在一起的時候，最喜歡玩什麼？","What do you like playing most with your friends?"],["如果朋友唔開心，你會點樣氹佢？","如果朋友不開心，你會怎樣哄他？","If a friend felt sad, how would you cheer them up?"]],
"雨下":[["落雨嘅日子，小貓小狗跑去邊呢？你估吓。","下雨的日子，小貓小狗跑去哪裡呢？你猜猜。","On a rainy day, where do you think the cat and dog run to?"],["大樹小草飲雨水，你覺得佢哋開唔開心？點解？","大樹小草喝雨水，你覺得它們開心嗎？為什麼？","The trees and grass drink the rain. Do you think they are happy? Why?"]],
"雪天":[["如果我哋堆個雪人，你想幫佢戴咩帽、圍咩頸巾？","如果我們堆一個雪人，你想幫它戴什麼帽子、圍什麼圍巾？","If we built a snowman, what hat and scarf would you give it?"],["冬天凍冰冰，你出街要著啲咩先暖？","冬天冷冰冰的，你出門要穿什麼才暖？","Winter is freezing — what do you wear outside to stay warm?"]],
"公園":[["你去公園第一時間會跑去邊度玩？","你去公園第一時間會跑去哪裡玩？","At the park, where do you run to play first?"],["公園有大樹、小鳥、小花，你仲見過啲咩？","公園有大樹、小鳥、小花，你還見過什麼？","The park has trees, birds and flowers. What else have you seen there?"]],
"我家小貓":[["如果你有隻小貓，你會幫佢改咩名？","如果你有一隻小貓，你會幫它取什麼名字？","If you had a cat, what would you name it?"],["小貓大耳大眼，佢聽到啲咩、見到啲咩呢？","小貓大耳大眼，它聽到什麼、看到什麼呢？","The cat has big ears and big eyes. What might it hear and see?"]],
"放風箏":[["你想你隻風箏係咩樣？雀仔、龍定其他嘢？","你想你的風箏是什麼樣子？小鳥、龍還是別的？","What would your kite look like — a bird, a dragon, or something else?"],["風箏飛到好高好高，佢望落嚟會見到啲咩？","風箏飛得很高很高，它往下看會看到什麼？","The kite flies very high. What would it see looking down?"]],
"下雨天":[["雨滴打喺窗上面，係咩聲㗎？你扮吓。","雨滴打在窗上，是什麼聲音？你學學看。","What sound do raindrops make on the window? Can you copy it?"],["彩虹有好多顏色，你最鍾意邊隻色？","彩虹有很多顏色，你最喜歡哪一種？","A rainbow has many colours. Which is your favourite?"]],
"我的好朋友":[["你個好朋友有咩叻嘅地方？","你的好朋友有什麼厲害的地方？","What is your good friend really good at?"],["放學一齊行返屋企，你哋會傾啲咩？","放學一起走路回家，你們會聊什麼？","Walking home together after school, what would you talk about?"]],
"去海邊":[["海浪喺海上跳舞，你覺得佢哋跳緊咩舞？","海浪在海上跳舞，你覺得它們在跳什麼舞？","The waves dance on the sea. What dance do you think they are doing?"],["喺海邊你最想搵到啲咩？貝殼、小魚定其他寶物？","在海邊你最想找到什麼？貝殼、小魚還是別的寶物？","At the beach, what would you most like to find — a shell, a fish, or another treasure?"]],
"公園大白鵝":[["點解媽媽話見到大白鵝要行開啲？","為什麼媽媽說看見大白鵝要走開一點？","Why did Mum say to move away from the big white goose?"],["大白鵝慢慢行、慢慢游，你覺得佢去緊邊？","大白鵝慢慢走、慢慢游，你覺得它要去哪裡？","The goose walks and swims slowly. Where do you think it is going?"]],
"我的新朋友":[["如果班上面嚟咗個新同學，你會點同佢打招呼？","如果班上來了一個新同學，你會怎樣跟他打招呼？","If a new student joined your class, how would you say hello?"],["新同學由好遠嘅地方搬嚟，你想問佢啲咩？","新同學從很遠的地方搬來，你想問他什麼？","The new student moved from far away. What would you like to ask him?"]],
"冬天的早上":[["雪花喺手上面一下子唔見咗，你知唔知佢去咗邊？","雪花在手上一下子不見了，你知道它去了哪裡嗎？","The snowflake vanished in his hand. Do you know where it went?"],["凍冰冰返到屋企，你最想飲啲咩熱嘢？","冷冰冰回到家，你最想喝什麼熱的？","Coming home freezing cold, what hot drink would you want most?"]],
"水果市場":[["桃甜、檸檬酸，你食過最酸嘅嘢係咩？","桃子甜、檸檬酸，你吃過最酸的東西是什麼？","Peaches are sweet and lemons are sour. What is the sourest thing you have eaten?"],["如果籃水果由你揀，你會買啲咩返屋企？","如果那籃水果由你選，你會買什麼回家？","If you chose the basket of fruit, what would you bring home?"]],
"皇帝的新帽子":[["皇帝揀咗紅色帽，如果係你，你會揀咩色咩款？","皇帝選了紅色帽子，如果是你，你會選什麼顏色什麼款式？","The emperor chose a red hat. What colour and style would you choose?"],["你覺得皇帝住嘅皇宮入面會有啲咩？","你覺得皇帝住的皇宮裡會有什麼？","What do you think is inside the emperor's palace?"]],
"小鳥的家":[["落雨嗰陣小鳥媽媽用翅膀護住小鳥，邊個會咁樣保護你？","下雨時小鳥媽媽用翅膀護著小鳥，誰會這樣保護你？","The mother bird covers her babies with her wings in the rain. Who keeps you safe like that?"],["雨停咗小鳥開心唱歌，你開心嗰陣會唱咩歌？","雨停了小鳥開心唱歌，你開心的時候會唱什麼歌？","The birds sing when the rain stops. What song do you sing when you are happy?"]],
"我會幫忙":[["喺屋企你識幫手做啲咩？","在家裡你會幫忙做什麼？","What jobs can you help with at home?"],["媽媽辛苦嗰日，仲有咩方法可以令佢開心啲？","媽媽辛苦的那天，還有什麼方法可以讓她開心一點？","On a day when Mum is tired, what else could make her smile?"]],
"週末野餐":[["去野餐你最想帶咩嘢食？","去野餐你最想帶什麼食物？","What food would you most like to take on a picnic?"],["夕陽將個天染紅咗，你見過個天有咩顏色？","夕陽把天空染紅了，你見過天空有什麼顏色？","The sunset turned the sky red. What colours have you seen in the sky?"]],
"上學去":[["你朝早起身之後，會做邊幾樣嘢先出門？","你早上起床之後，會做哪幾件事才出門？","What do you do in the morning before leaving for school?"],["你練習寫自己個名，邊一筆最難寫？","你練習寫自己的名字，哪一筆最難寫？","When you practise writing your name, which stroke is hardest?"]],
"森林裡的動物":[["烏鴉大聲叫，小鹿即刻跑走——你覺得小鹿驚啲咩？","烏鴉大聲叫，小鹿馬上跑走——你覺得小鹿怕什麼？","The crow cawed loudly and the deer ran away. What do you think the deer was afraid of?"],["森林入面咁多動物，你最想做邊隻？點解？","森林裡這麼多動物，你最想做哪一隻？為什麼？","Of all the forest animals, which would you like to be? Why?"]]
};

/* ---------- 親子傾偈卡：成語 114 句（鍵＝成語，同 CY_DATA 對照） ---------- */
var IDIOM_CARDS={
"七手八腳":[["我哋屋企幾時會七手八腳？邊個做咩？","我們家什麼時候會七手八腳？誰做什麼？","When does our family get all hands on deck? Who does what?"],["如果你有八隻手，你會一齊做啲咩？","如果你有八隻手，你會同時做什麼？","If you had eight arms, what would you do all at once?"]],
"一石二鳥":[["有冇一件事，唔使掟石都做到兩個好處？諗吓。","有沒有一件事，不用丟石頭也能做到兩個好處？想想看。","Can you think of one thing that does two good jobs at once — no stones needed?"],["點解我哋唔應該掟石仔去打雀仔？","為什麼我們不應該丟石頭去打小鳥？","Why should we never throw stones at birds?"]],
"七上八下":[["你幾時試過心卜卜跳、七上八下？","你什麼時候試過心怦怦跳、七上八下？","When has your heart felt all jumpy and nervous?"],["緊張嗰陣，做啲咩可以令自己定啲？","緊張的時候，做什麼可以讓自己鎮定一點？","When you feel nervous, what helps you feel calmer?"]],
"十年樹木":[["一棵樹要十年先大，你十年之後會變成點？","一棵樹要十年才長大，你十年之後會變成怎樣？","A tree takes ten years to grow. What will you be like in ten years?"],["有咩嘢係要慢慢等、唔急得嘅？","有什麼是要慢慢等、急不來的？","What are some things you just have to wait for?"]],
"百年樹人":[["邊個教過你好多嘢？你最想多謝佢啲咩？","誰教過你很多東西？你最想謝謝他什麼？","Who has taught you a lot? What would you thank them for?"],["你大個想學識啲咩本事？","你長大想學會什麼本事？","What skills do you want to learn as you grow up?"]],
"風和日麗":[["風和日麗嘅日子，你最想去邊度玩？","風和日麗的日子，你最想去哪裡玩？","On a sunny, breezy day, where would you most like to play?"],["微風吹埋嚟係咩感覺？你形容吓。","微風吹過來是什麼感覺？你形容一下。","What does a gentle breeze feel like? Can you describe it?"]],
"九牛一毛":[["咩嘢細到好似九牛一毛，少咗都睇唔出？","什麼小得像九牛一毛，少了都看不出來？","What is so tiny you would never notice it missing?"],["沙灘上面一粒沙，係咪都係九牛一毛？點解？","沙灘上一粒沙，是不是也是九牛一毛？為什麼？","Is one grain of sand on a beach a drop in the ocean? Why?"]],
"五光十色":[["你見過最五光十色嘅地方係邊度？","你見過最五光十色的地方是哪裡？","What is the most colourful, sparkly place you have ever seen?"],["如果要整一盞燈籠，你會用邊幾隻色？","如果要做一盞燈籠，你會用哪幾種顏色？","If you made a lantern, which colours would you use?"]],
"心想事成":[["你心入面最想成真嘅一件事係咩？","你心裡最想成真的一件事是什麼？","What is one wish you most want to come true?"],["你想將「心想事成」送畀邊個？","你想把「心想事成」送給誰？","Who would you like to wish 'may all your wishes come true' to?"]],
"春暖花開":[["春天嚟咗，你點知？邊度唔同咗？","春天來了，你怎麼知道？哪裡不一樣了？","How can you tell spring has come? What changes?"],["蜜蜂喺花上面飛嚟飛去做緊咩？","蜜蜂在花上飛來飛去做什麼？","What are the bees doing as they fly from flower to flower?"]],
"花好月圓":[["中秋節一家人一齊，你最鍾意食咩、玩咩？","中秋節一家人一起，你最喜歡吃什麼、玩什麼？","At Mid-Autumn with family, what do you like eating and playing most?"],["月亮又大又圓嗰陣，你覺得佢似啲咩？","月亮又大又圓的時候，你覺得它像什麼？","When the moon is big and round, what does it look like to you?"]],
"一目了然":[["有冇啲嘢你一眼就明，唔使人教？","有沒有什麼你一眼就明白，不用人教？","Is there something you understood at one glance, with no one teaching you?"],["畫一幅一眼就明嘅圖，你會畫啲咩？","畫一幅一眼就明白的圖，你會畫什麼？","If you drew a picture anyone could understand at a glance, what would it show?"]],
"三思而行":[["做咩事之前要諗清楚先好做？舉個例。","做什麼事之前要想清楚才好做？舉個例子。","What should you think carefully about before doing? Give an example."],["如果諗都唔諗就衝出去，可能會點？","如果想都不想就衝出去，可能會怎樣？","What might happen if you rush off without thinking?"]],
"守口如瓶":[["有個驚喜要收秘密，你忍唔忍到唔講？點忍？","有個驚喜要保守秘密，你忍得住不說嗎？怎樣忍？","Could you keep a surprise secret? How would you stop yourself telling?"],["咩嘢係唔應該收秘密、一定要話畀大人知嘅？","什麼是不應該保密、一定要告訴大人的？","What should you never keep secret, and always tell a grown-up?"]],
"百發百中":[["你有咩嘢做得好準、好叻？","你有什麼做得很準、很厲害？","What are you really accurate or good at?"],["神射手射一百箭中一百箭，佢練咗幾耐呢？","神射手射一百箭中一百箭，他練了多久呢？","The archer never missed. How long do you think he practised?"]],
"一心一意":[["你做咩嗰陣會一心一意，連人叫你都聽唔到？","你做什麼的時候會一心一意，連別人叫你都聽不到？","What do you focus on so hard you don't even hear your name?"],["專心做完一件事之後，係咩感覺？","專心做完一件事之後，是什麼感覺？","How does it feel to finish something you really focused on?"]],
"三心二意":[["隻小馬騮點解最後咩都摘唔到？","小猴子為什麼最後什麼都摘不到？","Why did the little monkey end up with nothing?"],["你試過揀唔定要邊樣嗎？最後點揀？","你試過選不定要哪一樣嗎？最後怎樣選？","Have you ever not been able to choose? How did you decide in the end?"]],
"十全十美":[["你覺得有冇嘢真係十全十美？點解？","你覺得有沒有東西真的十全十美？為什麼？","Do you think anything is truly perfect? Why?"],["做嘢有少少唔完美，係咪都唔緊要？","做事有一點不完美，是不是也不要緊？","Is it okay if something you make isn't quite perfect?"]],
"萬事如意":[["過年嗰陣，你會同邊個講萬事如意？","過年的時候，你會跟誰說萬事如意？","At New Year, who would you wish good luck in everything?"],["今年你最希望邊件事順順利利？","今年你最希望哪件事順順利利？","What do you most hope goes smoothly this year?"]],
"一馬當先":[["跑步嗰陣，你鍾意跑最前定同朋友一齊跑？點解？","跑步的時候，你喜歡跑最前還是和朋友一起跑？為什麼？","When you run, do you like being in front or running with friends? Why?"],["做隊長帶住大家，要留意啲咩？","做隊長帶著大家，要留意什麼？","What should a leader watch out for when leading everyone?"]],
"指鹿為馬":[["明明係鹿，奸臣偏偏話係馬，啲大臣應該點做？","明明是鹿，奸臣偏偏說是馬，大臣們應該怎樣做？","It was clearly a deer, but he called it a horse. What should the ministers have done?"],["講真話有時好難，點解仲要講真話？","說真話有時很難，為什麼還要說真話？","Telling the truth can be hard. Why does it still matter?"]],
"一日千里":[["你有咩嘢進步得好快，一日比一日叻？","你有什麼進步得很快，一天比一天厲害？","What are you getting better at really fast?"],["千里馬一日跑咁遠，佢會經過啲咩地方？","千里馬一天跑那麼遠，牠會經過什麼地方？","The horse runs a thousand miles in a day. What places might it pass?"]],
"八仙過海":[["八位神仙各有辦法過海，如果係你，你會用咩寶物？","八位神仙各有辦法過海，如果是你，你會用什麼寶物？","Each immortal crossed the sea their own way. What magic treasure would you use?"],["你同朋友各有咩唔同嘅本事？","你和朋友各有什麼不同的本事？","What different talents do you and your friends have?"]],
"狐假虎威":[["啲動物其實驚狐狸定驚老虎？你點知？","動物們其實怕狐狸還是怕老虎？你怎麼知道？","Were the animals really afraid of the fox or the tiger? How do you know?"],["靠人哋嘅威風嚇人，點解唔好？","靠別人的威風嚇人，為什麼不好？","Why is it wrong to scare people using someone else's power?"]],
"六六大順":[["你最鍾意邊個數字？點解？","你最喜歡哪個數字？為什麼？","What is your favourite number? Why?"],["順順利利嘅一日，係點嘅一日？","順順利利的一天，是怎樣的一天？","What would a perfectly smooth day look like?"]],
"一言為定":[["你應承過人哋啲咩？有冇做到？","你答應過別人什麼？有沒有做到？","What have you promised someone? Did you keep it?"],["點解講出口嘅話要算數？","為什麼說出口的話要算數？","Why should a promise count once you say it?"]],
"大吉大利":[["過年枱上面擺大桔，你屋企仲會擺啲咩？","過年桌上擺大桔，你家還會擺什麼？","Oranges sit on the New Year table. What else does your family put out?"],["「吉」同「桔」讀音差唔多，你仲諗到邊啲字讀音似？","「吉」和「桔」讀音差不多，你還想到哪些字讀音相近？","Some characters sound almost the same. Can you think of another pair?"]],
"一帆風順":[["如果坐船去旅行，你想去邊度？","如果坐船去旅行，你想去哪裡？","If you sailed away on a boat, where would you go?"],["風幫隻船行，風仲幫到我哋啲咩？","風幫船航行，風還能幫我們什麼？","Wind pushes the boat along. What else can wind help us do?"]],
"守株待兔":[["農夫日日等兔仔，唔做田，你覺得佢傻喺邊？","農夫天天等兔子，不做田，你覺得他傻在哪裡？","The farmer waited for rabbits instead of farming. What was silly about that?"],["有冇嘢係等運到唔得、要自己努力先有？","有沒有什麼是等運氣不行、要自己努力才有的？","What can't you just wait for — you have to work for it?"]],
"愚公移山":[["九十歲嘅愚公都唔放棄，你有咩事想堅持做落去？","九十歲的愚公都不放棄，你有什麼事想堅持做下去？","The ninety-year-old never gave up. What do you want to keep trying at?"],["好大好難嘅事，點樣分開一小步一小步做？","很大很難的事，怎樣分成一小步一小步做？","How can a huge, hard job be split into small steps?"]],
"一知半解":[["睇書睇一半就以為識晒，會有咩問題？","看書看一半就以為全懂，會有什麼問題？","What goes wrong if you read half a book and think you know it all?"],["你有咩嘢識少少，想再學多啲？","你有什麼懂一點點，想再學多一點？","What do you know a little about and want to learn more?"]],
"六神無主":[["你試過嚇到唔知點算嗎？嗰陣邊個幫你？","你試過嚇得不知怎麼辦嗎？那時誰幫你？","Have you ever been so scared you didn't know what to do? Who helped?"],["慌嗰陣，深呼吸定搵大人，邊樣幫到你？","慌張的時候，深呼吸還是找大人，哪樣幫到你？","When you panic, what helps — deep breaths or finding a grown-up?"]],
"刻舟求劍":[["隻船行咗，把劍冇行——你明唔明點解搵唔返？講吓。","船走了，劍沒有走——你明白為什麼找不回來嗎？說說看。","The boat moved but the sword didn't. Can you explain why he couldn't find it?"],["唔見咗嘢嗰陣，你會點樣搵？","不見了東西的時候，你會怎樣找？","When you lose something, how do you look for it?"]],
"十拿九穩":[["有咩事你好有把握，十拿九穩？","有什麼事你很有把握，十拿九穩？","What are you almost certain you can do well?"],["點樣練習，先可以由唔識變到有把握？","怎樣練習，才可以由不懂變到有把握？","How does practice turn 'I can't' into 'I've got this'?"]],
"對牛彈琴":[["隻牛淨係顧住食草，佢鍾意啲咩多過音樂？","牛只顧著吃草，牠喜歡什麼多過音樂？","The ox just kept eating. What does it like more than music?"],["講嘢畀人聽之前，點知對方明唔明？","說話給別人聽之前，怎樣知道對方明不明白？","Before explaining something, how can you tell if the other person will understand?"]],
"拔苗助長":[["農夫拉高啲苗，點解反而害死佢哋？","農夫拉高禾苗，為什麼反而害死它們？","Why did pulling the seedlings taller kill them instead of helping?"],["心急嗰陣，有咩事係急唔嚟、要等佢慢慢大？","心急的時候，有什麼事是急不來、要等它慢慢長大的？","What things can't be hurried, even when you're impatient?"]],
"月明風清":[["月亮又光又圓嘅夜晚，你想喺出面做咩？","月亮又光又圓的夜晚，你想在外面做什麼？","On a bright, clear moonlit night, what would you like to do outside?"],["夜晚嘅天空，除咗月亮仲有啲咩？","夜晚的天空，除了月亮還有什麼？","Besides the moon, what else is in the night sky?"]],
"畫龍點睛":[["條龍點咗眼睛就飛走，你估佢飛去邊？","龍點了眼睛就飛走，你猜牠飛去哪裡？","The dragon flew away once its eyes were painted. Where do you think it went?"],["你畫畫嗰陣，加邊一筆會令幅畫即刻生動晒？","你畫畫的時候，加哪一筆會讓圖畫馬上生動起來？","What final touch makes your drawing come alive?"]],
"精衛填海":[["精衛咁細、海咁大，佢點解都唔放棄？","精衛那麼小、海那麼大，牠為什麼都不放棄？","The bird is tiny and the sea is huge. Why doesn't she give up?"],["你有冇試過一件事好難，但你都繼續做？","你有沒有試過一件事很難，但你都繼續做？","Have you ever kept going at something really hard?"]],
"胸有成竹":[["畫家日日睇竹先畫得咁靚，你想日日睇啲咩嚟學畫？","畫家天天看竹才畫得那麼美，你想天天看什麼來學畫？","The painter watched bamboo every day. What would you watch to learn to draw it?"],["做事之前預備好，係咩感覺？","做事之前準備好，是什麼感覺？","How does it feel to be well prepared before you start?"]],
"雞犬不寧":[["你聽過最嘈嘅聲音係咩？","你聽過最吵的聲音是什麼？","What is the noisiest sound you have ever heard?"],["屋企太嘈嗰陣，點樣可以靜返落嚟？","家裡太吵的時候，怎樣可以安靜下來？","When home gets too noisy, how can it quiet down again?"]],
"龍馬精神":[["你精神奕奕嗰日，通常做咗啲咩？","你精神奕奕的那天，通常做了什麼？","On days you feel full of energy, what have you usually done?"],["想身體健康有精神，每日要做啲咩？","想身體健康有精神，每天要做什麼？","What should we do every day to stay healthy and energetic?"]],
"五湖四海":[["你識唔識嚟自好遠地方嘅朋友？","你認識來自很遠地方的朋友嗎？","Do you know friends who come from far away?"],["加拿大有好多湖，你去過邊個湖或者邊條河？","加拿大有很多湖，你去過哪個湖或者哪條河？","Canada has so many lakes. Which lake or river have you visited?"]],
"水滴石穿":[["一滴水咁細，點解滴得穿大石頭？","一滴水那麼小，為什麼滴得穿大石頭？","A drop of water is so small. How can it wear through stone?"],["每日做少少、耐咗就好叻嘅事，你諗到咩？","每天做一點點、久了就很厲害的事，你想到什麼？","What could you do a little of every day to get really good?"]],
"程門立雪":[["楊時企喺雪地等老師，點解唔拍門？","楊時站在雪地等老師，為什麼不敲門？","Why didn't Yang Shi knock while he waited in the snow?"],["你等過最耐嘅一件事係咩？等嗰陣做咩？","你等過最久的一件事是什麼？等的時候做什麼？","What is the longest you have waited for something? What did you do while waiting?"]],
"坐井觀天":[["青蛙覺得個天得井口咁大，佢點先知個天好大？","青蛙覺得天只有井口那麼大，牠怎樣才知道天很大？","How could the frog learn the sky is much bigger than the well?"],["你去過邊度，令你覺得世界好大？","你去過哪裡，讓你覺得世界很大？","Where have you been that made the world feel huge?"]],
"聚沙成塔":[["一粒沙好細，聚埋就成塔——仲有咩係聚埋先勁？","一粒沙很小，聚起來就成塔——還有什麼是聚起來才厲害？","One grain is tiny, together they make a tower. What else is stronger together?"],["同朋友一齊合作做過最勁嘅事係咩？","和朋友一起合作做過最厲害的事是什麼？","What is the best thing you have built or done together with friends?"]],
"熟能生巧":[["賣油伯伯話「熟手啫」，你有咩係練到熟手嘅？","賣油伯伯說「熟手而已」，你有什麼是練到熟手的？","The oil seller said it was just practice. What have you practised until it's easy?"],["第一次做唔好，點解唔好即刻放棄？","第一次做不好，為什麼不要馬上放棄？","Why shouldn't you give up the first time something goes wrong?"]],
"學無止境":[["老先生讀咗咁多書都繼續學，你想學啲咩學一世？","老先生讀了那麼多書都繼續學，你想學什麼學一輩子？","The old teacher never stopped learning. What would you like to learn your whole life?"],["大人係咪都有唔識嘅嘢？你問吓身邊嘅大人。","大人是不是也有不懂的東西？你問問身邊的大人。","Are there things grown-ups don't know either? Ask one near you."]],
"紙上談兵":[["淨係識講、冇做過，同真係做過有咩唔同？","只會說、沒做過，和真的做過有什麼不同？","What is the difference between talking about something and really doing it?"],["你有咩嘢睇落易、做落先知難？","你有什麼看起來容易、做起來才知道難？","What looked easy but turned out hard when you tried?"]],
"草船借箭":[["諸葛亮一支箭都冇造，點解有十幾萬支？講返畀我聽。","諸葛亮一支箭都沒造，為什麼有十幾萬支？說給我聽。","Zhuge Liang made no arrows, yet got over a hundred thousand. Can you retell how?"],["大霧幫咗諸葛亮，佢點知嗰晚有霧呢？","大霧幫了諸葛亮，他怎麼知道那晚有霧呢？","The fog helped Zhuge Liang. How do you think he knew it would be foggy?"]],
"一鳴驚人":[["隻大鳥三年唔叫，一叫就嚇親人——佢等緊啲咩？","大鳥三年不叫，一叫就嚇到人——牠在等什麼？","The bird was silent for three years, then amazed everyone. What was it waiting for?"],["你有冇靜靜練習，之後嚇親大家嘅本事？","你有沒有靜靜練習，之後讓大家驚訝的本事？","Have you ever practised quietly, then surprised everyone?"]],
"葉公好龍":[["葉公鍾意畫嘅龍，見到真龍就走——點解？","葉公喜歡畫的龍，見到真龍就走——為什麼？","He loved painted dragons but ran from a real one. Why?"],["你有冇嘢係睇圖好鍾意、真嘅就有少少驚？","你有沒有什麼是看圖很喜歡、真的就有點怕？","Is there something you love in pictures but find a bit scary for real?"]],
"班門弄斧":[["喺大師傅面前威，點解旁人會笑？","在大師傅面前炫耀，為什麼旁人會笑？","Why did everyone laugh when he showed off in front of the master?"],["你叻嘅嘢，點樣分享先唔會變炫耀？","你厲害的東西，怎樣分享才不會變成炫耀？","How can you share what you're good at without showing off?"]],
"三顧茅廬":[["劉備去咗三次都唔放棄，你試過咁有誠意咁請人嗎？","劉備去了三次都不放棄，你試過這麼有誠意地邀請人嗎？","Liu Bei visited three times and never gave up. Have you ever asked someone that sincerely?"],["等諸葛亮瞓醒嗰陣，劉備心入面諗緊咩？","等諸葛亮睡醒的時候，劉備心裡想什麼？","While he waited for Zhuge Liang to wake, what might Liu Bei have been thinking?"]],
"負荊請罪":[["廉頗背住荊條去道歉，要幾大勇氣？","廉頗背著荊條去道歉，要多大勇氣？","How much courage did it take to go and say sorry like that?"],["你同朋友嗌過交嗎？之後點和好？","你和朋友吵過架嗎？之後怎樣和好？","Have you ever fallen out with a friend? How did you make up?"]],
"勤能補拙":[["記性唔好嘅小朋友點樣追返上嚟？","記性不好的小朋友怎樣追上來？","How did the child with a poor memory catch up?"],["你有咩科目或者本事，想勤力啲追返？","你有什麼科目或者本事，想勤力一點追上？","What subject or skill would you like to work harder at?"]],
"畫蛇添足":[["條蛇加咗腳，點解反而輸咗？","蛇加了腳，為什麼反而輸了？","Why did adding feet to the snake make him lose?"],["做完嘅嘢再加多樣，幾時會幫倒忙？","做完的東西再加一樣，什麼時候會幫倒忙？","When can adding one more thing spoil something finished?"]],
"掩耳盜鈴":[["小偷掩住自己對耳，點解全村都聽到？","小偷掩住自己的耳朵，為什麼全村都聽到？","He covered his own ears — so why did the whole village hear the bell?"],["自己唔知，係咪就等於冇發生過？","自己不知道，是不是就等於沒發生過？","If you don't know about something, does that mean it didn't happen?"]],
"笨鳥先飛":[["飛得慢嘅小鳥點解要天未光就練習？","飛得慢的小鳥為什麼要天未亮就練習？","Why did the slow bird start practising before dawn?"],["提早少少預備，有咩好處？舉個例。","提早一點準備，有什麼好處？舉個例子。","What is good about starting a little early? Give an example."]],
"聞雞起舞":[["雞啼就起身練劍，你朝早起身第一件事做咩？","雞啼就起床練劍，你早上起床第一件事做什麼？","They rose at cockcrow to practise. What is the first thing you do in the morning?"],["落雨落雪都唔停，你有咩習慣想日日堅持？","下雨下雪都不停，你有什麼習慣想天天堅持？","Rain or snow, they never stopped. What habit would you like to keep every day?"]],
"全神貫注":[["兩個學生同一個老師，點解一個學得好、一個學唔好？","兩個學生同一個老師，為什麼一個學得好、一個學不好？","Same teacher, two students — why did only one learn well?"],["上堂嗰陣咩嘢最易令你分心？點對付佢？","上課的時候什麼最容易讓你分心？怎樣對付它？","What distracts you most in class? How do you deal with it?"]],
"知錯能改":[["小明整爛筆盒之後做咗邊幾樣嘢？你覺得邊樣最難？","小明弄壞筆盒之後做了哪幾件事？你覺得哪樣最難？","What did Xiaoming do after breaking the pencil case? Which part was hardest?"],["講「對唔住」嗰陣，你心入面係咩感覺？","說「對不起」的時候，你心裡是什麼感覺？","How does it feel inside when you say sorry?"]],
"亡羊補牢":[["農夫第一次唔補羊圈，結果點？","農夫第一次不補羊圈，結果怎樣？","What happened when the farmer didn't fix the pen the first time?"],["做錯咗即刻補救，同唔理佢，有咩唔同？","做錯了馬上補救，和不理它，有什麼不同？","What is the difference between fixing a mistake right away and ignoring it?"]],
"井底之蛙":[["大海龜講嘅大海，青蛙想像到嗎？你想像吓。","大海龜說的大海，青蛙想像得到嗎？你想像一下。","Could the frog imagine the turtle's ocean? Try imagining it yourself."],["你去過最遠嘅地方係邊度？嗰度有咩唔同？","你去過最遠的地方是哪裡？那裡有什麼不同？","What is the farthest place you have been? What was different there?"]],
"龜兔賽跑":[["兔仔跑得快，點解最後烏龜贏？","兔子跑得快，為什麼最後烏龜贏？","The rabbit was faster, so why did the tortoise win?"],["你似兔仔定烏龜多啲？點解？","你像兔子還是烏龜多一點？為什麼？","Are you more like the rabbit or the tortoise? Why?"]],
"自相矛盾":[["小販點解答唔出嗰條問題？","小販為甚麼答不出那條問題？","Why could the seller not answer the question?"],["講嘢之前諗清楚，有咩好處？","說話之前想清楚，有甚麼好處？","Why is it helpful to think before you speak?"]],
"塞翁失馬":[["老人家唔見咗馬，點解仲咁平靜？","老人家不見了馬，為甚麼仍這樣平靜？","Why did the old man stay calm after losing his horse?"],["你有冇試過壞事後來變成好事？","你有沒有遇過壞事後來變成好事？","Has something disappointing ever turned out well for you?"]],
"未雨綢繆":[["小鳥點解唔等落雨先補巢？","小鳥為甚麼不等下雨才補巢？","Why did the bird not wait for the rain before fixing its nest?"],["返學前一晚，你可以先準備啲咩？","上學前一晚，你可以先準備甚麼？","What can you prepare the night before school?"]],
"杯弓蛇影":[["杯入面真正有冇蛇？","杯裏真正有沒有蛇？","Was there really a snake in the cup?"],["見到奇怪嘅影，可以點樣查清楚？","看見奇怪的影子，可以怎樣查清楚？","How can you check a strange shadow safely?"]],
"望梅止渴":[["士兵點解突然有力繼續行？","士兵為甚麼突然有力繼續走？","Why could the soldiers keep walking?"],["想像幫唔幫到你捱過辛苦嘅時候？","想像能不能幫助你度過辛苦的時候？","Can imagining something nice help you through a hard moment?"]],
"杞人憂天":[["嗰個人擔心緊咩？","那個人正在擔心甚麼？","What was the man worried about?"],["好擔心嗰陣，可以搵邊個傾？","很擔心的時候，可以找誰談？","Who can you talk to when you feel very worried?"]],
"朝三暮四":[["三加四同四加三，邊個多啲？","三加四和四加三，哪一個較多？","Which is more, three plus four or four plus three?"],["成日改主意，會令朋友點樣？","常常改變主意，會令朋友怎樣？","How might friends feel if someone keeps changing plans?"]],
"濫竽充數":[["南郭先生點解要離開樂隊？","南郭先生為甚麼要離開樂隊？","Why did Mr Nanguo leave the orchestra?"],["唔識做一件事嗰陣，點做先好？","不會做一件事的時候，怎樣做才好？","What can you do when you have not learned something yet?"]],
"半途而廢":[["妻子用塊布想話畀樂羊子知咩？","妻子用那塊布想告訴樂羊子甚麼？","What did the unfinished cloth help Yue Yangzi understand?"],["想放棄嗰陣，咩可以幫你繼續？","想放棄的時候，甚麼可以幫助你繼續？","What helps you keep going when you want to give up?"]],
"磨杵成針":[["老婆婆做緊一件點樣嘅難事？","老婆婆正在做一件怎樣的難事？","What difficult job was the old woman doing?"],["你想每日練習邊樣嘢？","你想每天練習哪一樣事情？","What would you like to practise a little every day?"]],
"螳螂捕蟬":[["螳螂冇留意到邊個喺後面？","螳螂沒有留意到誰在後面？","Who was behind the mantis?"],["做事之前，點解要看清楚四周？","做事之前，為甚麼要看清楚四周？","Why should you look around before you act?"]],
"鷸蚌相爭":[["鷸同蚌邊個都唔肯讓，結果點？","鷸和蚌誰也不肯讓，結果怎樣？","What happened because neither animal would let go?"],["同朋友都想要同一件玩具，可以點商量？","和朋友都想要同一件玩具，可以怎樣商量？","How can friends share when both want the same toy?"]],
"驚弓之鳥":[["點解冇箭，大雁都咁驚？","為甚麼沒有箭，大雁還是那麼害怕？","Why was the goose so frightened when there was no arrow?"],["有人好驚嘅時候，我哋可以點樣幫佢安心？","有人很害怕的時候，我們可以怎樣幫助他安心？","How can we help someone feel safe when they are frightened?"]],
"老馬識途":[["老馬點解記得條路？","老馬為甚麼記得那條路？","Why did the old horses remember the road?"],["你識邊個人好有經驗，可以教你一件事？","你認識誰很有經驗，可以教你一件事？","Who do you know with lots of experience who could teach you something?"]],
"夜郎自大":[["夜郎國王點解以為自己嘅國家最大？","夜郎國王為甚麼以為自己的國家最大？","Why did the ruler of Yelang think his kingdom was the largest?"],["點樣先可以見識多啲，又唔驕傲？","怎樣才可以增廣見識，又不驕傲？","How can we learn more about the world without becoming proud?"]],
"鄭人買履":[["佢其實可以點做，就買到鞋？","他其實可以怎樣做，就買到鞋？","What could he have done to buy the shoes?"],["幾時要跟規矩，幾時要睇實際情況？","甚麼時候要跟隨規矩，甚麼時候要看實際情況？","When should we follow a rule, and when should we look at the real situation?"]],
"買櫝還珠":[["個盒同珍珠，邊樣先係最寶貴？","盒子和珍珠，哪一樣才是最寶貴的？","Which was more precious, the box or the pearl?"],["你揀嘢嗰陣，點樣分清外表同真正用途？","你選東西時，怎樣分清外表和真正用途？","When you choose something, how can you tell looks from real use?"]],
"一諾千金":[["點解一句承諾可以比黃金更寶貴？","為甚麼一句承諾可以比黃金更寶貴？","Why can a promise be more valuable than gold?"],["答應人之前，要先諗清楚啲乜？","答應別人之前，要先想清楚甚麼？","What should we think about before making a promise?"]],
"臨渴掘井":[["點解口渴先掘井會太遲？","為甚麼口渴才掘井會太遲？","Why is it too late to dig a well only when you are thirsty?"],["有咩事你可以早啲準備？","有甚麼事你可以早一點準備？","What is something you can prepare for early?"]],
"虎頭蛇尾":[["張海報邊度睇得出後面冇用心？","海報哪裏看得出後面沒有用心？","What shows that the end of the poster was done carelessly?"],["做到攰嘅時候，點樣休息完再好好完成？","做到累的時候，怎樣休息完再好好完成？","When you get tired, how can you rest and then finish well?"]],
"囫圇吞棗":[["成粒棗唔咬，點解唔知係咩味？","整顆棗不咬，為甚麼不知道是甚麼味道？","Why would you not know the taste if you did not chew the date?"],["讀書嗰陣點樣慢慢諗清楚？","讀書時怎樣慢慢想清楚？","How can you slow down and think clearly while reading?"]],
"再接再厲":[["跌低之後，佢做咗啲乜先再試？","跌倒之後，他做了甚麼才再試？","What did the child do after falling before trying again?"],["你有咩事想休息完再努力？","你有甚麼事想休息完再努力？","What would you like to rest from and then try again?"]],
"人山人海":[["你去過邊度好多人？","你去過哪裏有很多人？","Where have you seen a very large crowd?"],["人好多嘅地方，點樣先安全？","人很多的地方，怎樣才安全？","How can we stay safe in a crowded place?"]],
"車水馬龍":[["點解車會好似流水，馬會好似長龍？","為甚麼車會好像流水，馬會好像長龍？","Why are the vehicles like flowing water and the horses like a long dragon?"],["街上好多車嗰陣，過馬路要留意啲乜？","街上很多車時，過馬路要留意甚麼？","What should we watch for when crossing a busy street?"]],
"走馬看花":[["你有冇試過睇得太快，漏咗重要嘅嘢？","你有沒有試過看得太快，漏了重要的東西？","Have you ever looked so quickly that you missed something important?"],["點樣可以睇一本書睇得清楚啲？","怎樣可以把一本書看得更清楚？","How can you look at a book more carefully?"]],
"魚目混珠":[["真嘢同假嘢好似嘅時候，可以點分？","真的和假的很像時，可以怎樣分辨？","How can you tell real and fake things apart when they look alike?"],["點解用假嘢呃人唔啱？","為甚麼用假的東西騙人不對？","Why is it wrong to fool people with something fake?"]],
"完璧歸趙":[["藺相如點解要咁勇敢？","藺相如為甚麼要這樣勇敢？","Why did Lin Xiangru need to be so brave?"],["借咗人哋嘅嘢，點樣先算好好歸還？","借了別人的東西，怎樣才算好好歸還？","What does it mean to return something you borrowed properly?"]],
"孟母三遷":[["你身邊嘅環境會點影響你學嘢？","你身邊的環境會怎樣影響你學習？","How does the place around you affect what you learn?"],["屋企邊個角落最適合你睇書？","家裏哪個角落最適合你看書？","Which corner at home is best for reading?"]],
"推己及人":[["你唔開心嗰陣，希望朋友點對你？","你不開心時，希望朋友怎樣對你？","How would you like a friend to treat you when you feel sad?"],["見到新同學一個人，你可以點做？","看見新同學一個人，你可以怎樣做？","What could you do if a new classmate is all alone?"]],
"守望相助":[["落大雪嗰陣，鄰居可以點互相幫忙？","下大雪時，鄰居可以怎樣互相幫忙？","How can neighbours help each other after heavy snow?"],["你屋企附近有冇人需要多啲照應？","你家附近有沒有人需要多些照應？","Is there someone near your home who might need extra care?"]],
"同舟共濟":[["點解船上面嘅人唔可以淨係顧自己？","為甚麼船上的人不可以只顧自己？","Why can't people in the same boat think only of themselves?"],["你同朋友一齊解決過咩困難？","你和朋友一起解決過甚麼困難？","What problem have you solved together with friends?"]],
"眾志成城":[["咩事一個人做唔到，好多人一齊就做到？","甚麼事一個人做不到，許多人一起就做得到？","What can many people do together that one person cannot do alone?"],["合作嗰陣，點先可以同心？","合作時，怎樣才可以同心？","How can a team work with one purpose?"]],
"溫故知新":[["有冇一本書，你再睇嗰陣發現新嘢？","有沒有一本書，你再看時發現新東西？","Have you ever reread a book and noticed something new?"],["點解溫習唔係浪費時間？","為甚麼溫習不是浪費時間？","Why is reviewing not a waste of time?"]],
"日積月累":[["你想每日練習少少咩嘢？","你想每天練習一點甚麼？","What would you like to practise a little every day?"],["點解少少咁累積，最後可以變好多？","為甚麼一點一點累積，最後可以變成很多？","Why can small amounts become a lot over time?"]],
"腳踏實地":[["有個大目標嗰陣，第一小步可以係咩？","有一個大目標時，第一小步可以是甚麼？","When you have a big goal, what could the first small step be?"],["淨係諗唔做，會有咩問題？","只想不做，會有甚麼問題？","What happens if we only dream and never act?"]],
"飲水思源":[["你飲嘅水可能由邊度嚟？","你喝的水可能從哪裏來？","Where might your drinking water come from?"],["邊個幫過你，你想點多謝佢？","誰幫過你，你想怎樣感謝他？","Who has helped you, and how would you like to thank them?"]],
"不恥下問":[["你有冇試過唔識做一件事，要請別人教你？","你有沒有試過不懂做一件事，要請別人教你？","Have you ever asked someone to teach you something you did not know?"],["點解問問題唔係一件羞恥嘅事？","為甚麼問問題不是一件羞恥的事？","Why is asking a question nothing to be embarrassed about?"]],
"循序漸進":[["你學過邊樣嘢，係要一步一步嚟嘅？","你學過甚麼，是要一步一步來的？","What have you learned that took one step at a time?"],["如果一開始就做最難嗰步，會點樣？","如果一開始便做最難的那一步，會怎樣？","What might happen if you started with the hardest step?"]],
"萬紫千紅":[["你最鍾意邊種顏色嘅花？","你最喜歡哪種顏色的花？","What colour of flower do you like best?"],["春天仲有邊啲嘢會變得好多顏色？","春天還有甚麼會變得色彩豐富？","What else becomes colourful in spring?"]],
"歡天喜地":[["邊一次你開心到不得了？發生咩事？","哪一次你高興極了？發生了甚麼事？","When were you overjoyed? What happened?"],["你開心嘅時候，鍾意同邊個分享？","你高興的時候，喜歡和誰分享？","Who do you like to share your happiness with?"]],
"津津有味":[["邊樣食物你食到津津有味？","哪種食物你吃得津津有味？","What food do you enjoy so much that you savour every bite?"],["除咗食嘢，仲有咩可以睇到津津有味？","除了吃東西，還有甚麼可以看得津津有味？","Besides food, what can you enjoy watching or reading in the same way?"]],
"眉開眼笑":[["咩事會令你即刻笑出嚟？","甚麼事會令你立刻笑出來？","What makes you smile right away?"],["你點樣睇得出一個人好開心？","你怎樣看得出一個人很高興？","How can you tell that someone is happy?"]],
"有備無患":[["去遠足之前，你會帶邊三樣嘢？","去遠足之前，你會帶哪三樣東西？","What three things would you pack before a hike?"],["返學前一晚執好書包，有咩好處？","上學前一晚收拾好書包，有甚麼好處？","Why is it helpful to pack your school bag the night before?"]],
"一舉兩得":[["你諗唔諗到一件一舉兩得嘅事？","你想得到一件一舉兩得的事嗎？","Can you think of something that gives two good results at once?"],["幫手做家務，可以有邊兩個好處？","幫忙做家務，可以有哪兩個好處？","What two good things can come from helping with housework?"]],
"千方百計":[["遇到難題嗰陣，你會先試邊個方法？","遇到難題的時候，你會先試哪個方法？","When you meet a hard problem, what do you try first?"],["一個方法唔得，點解可以再諗另一個？","一個方法不行，為甚麼可以再想另一個？","If one idea does not work, why can you think of another?"]],
"開卷有益":[["你喺書入面學過邊樣新知識？","你在書裏學過哪樣新知識？","What new thing have you learned from a book?"],["如果可以揀一本書嚟睇，你想睇咩題目？","如果可以選一本書來看，你想看甚麼題目？","If you could choose one book, what would it be about?"]],
"夸父逐日":[["夸父點解追極都追唔到太陽？","夸父為甚麼怎樣追也追不到太陽？","Why could Kuafu never catch the sun?"],["你有咩大目標？可以點樣一步一步做到？","你有甚麼大目標？可以怎樣一步一步做到？","What big goal do you have, and how could you reach it step by step?"]],
"黔驢技窮":[["老虎點解起初驚隻驢？","老虎為甚麼起初害怕那頭驢？","Why was the tiger scared of the donkey at first?"],["想有多啲本事，平時可以點樣練習？","想有多些本事，平時可以怎樣練習？","How can you practise so you have more skills to use?"]]
};

/* ---------- 生活提示：點解小百科 18 篇（鍵＝science369 id，每篇 1 句） ---------- */
var SCI_TIPS={
"snowwhite":["下次落雪，拎塊深色布接住雪花，近近哋睇吓冰晶嘅形狀。","下次下雪，拿一塊深色布接住雪花，近距離看冰晶的形狀。","Next time it snows, catch snowflakes on dark cloth and look closely at the crystals."],
"snowfall":["落雪嗰陣，空氣通常接近零度或者凍過零度。出門前可以睇吓溫度。","下雪時，空氣通常接近零度或比零度冷。出門前可以看看溫度。","When it snows, the air is usually near zero or colder. You can check the temperature before going out."],
"rain":["落雨出街著雨靴、撐雨傘，返到屋企記得抹乾對腳。","下雨出門穿雨靴、撐雨傘，回到家記得擦乾腳。","Wear boots and take an umbrella in the rain, and dry your feet when you get home."],
"frost":["霜朝早嘅草地滑潺潺，行路慢慢行，唔好跑。","有霜的早上草地很滑，走路慢慢走，不要跑。","Frosty grass is slippery in the morning — walk slowly, don't run."],
"ice":["湖面嘅冰唔好自己行上去，要跟住大人、去大人確認開放、有人檢查過冰面嘅地方。","湖面的冰不要自己走上去，要跟著大人、只去大人確認開放、有人檢查過冰面的地方。","Never walk on lake ice alone — stay with a grown-up only where a grown-up has confirmed it is open and the ice has been checked."],
"thunder":["聽到雷聲就入室內，唔好企喺大樹下面。","聽到雷聲就進室內，不要站在大樹下面。","When thunder roars, go indoors — never stand under a tall tree."],
"typhoon":["打風嗰陣留喺屋入面，閂好窗，唔好去海邊睇浪。","颱風來的時候留在屋裡，關好窗，不要去海邊看浪。","In a big storm, stay inside, close the windows, and keep away from the shore."],
"tornado":["天氣警告叫我哋留喺室內嗰陣，跟住大人去冇窗嘅房。","天氣警告叫我們留在室內的時候，跟著大人去沒有窗的房間。","When a weather warning says stay inside, go with a grown-up to a room without windows."],
"sunrise":["朝早睇吓天空顏色同影子點變，傍晚再睇。唔好直望太陽。","早上看看天空的顏色和影子怎樣變，傍晚再看。不要直望太陽，看天空的顏色和影子便可以。","Look at the colours of the sky and the shadows in the morning and evening. Do not look straight at the sun."],
"rainbow":["雨停出太陽嗰陣，背住太陽望，較易見到彩虹。","雨停出太陽的時候，背著太陽看，比較容易見到彩虹。","When rain stops and sun comes out, look with your back to the sun for a rainbow."],
"clouds":["瞓喺草地睇雲，講吓每舊雲似啲咩。","躺在草地看雲，說說每朵雲像什麼。","Lie on the grass and say what each cloud looks like."],
"fog":["起霧嗰陣行路要拖實大人，過馬路更加要睇清楚。","起霧的時候走路要牽緊大人，過馬路更加要看清楚。","In fog, hold a grown-up's hand and look extra carefully before crossing."],
"wind":["大風嗰日戴實頂帽，放風箏要去空曠、冇電線嘅地方。","大風那天戴緊帽子，放風箏要去空曠、沒有電線的地方。","Hold onto your hat on windy days, and fly kites in open places away from wires."],
"seasons":["影低同一棵樹四季嘅樣，比較吓有咩唔同。","拍下同一棵樹四季的樣子，比較一下有什麼不同。","Photograph the same tree in all four seasons and compare."],
"moon":["連續幾晚畫低月亮嘅形狀，睇吓佢點變。","連續幾晚畫下月亮的形狀，看看它怎樣變。","Draw the moon for several nights and watch how it changes."],
"shadow":["朝早同中午各度一次自己個影有幾長。","早上和中午各量一次自己的影子有多長。","Measure your shadow in the morning and again at noon."],
"maple":["秋天執幾塊唔同顏色嘅楓葉，夾喺書入面留念。","秋天撿幾片不同顏色的楓葉，夾在書裡留念。","In autumn, press a few different-coloured maple leaves in a book."],
"aurora":["想睇極光要天清夠黑，同大人著暖啲、去少燈嘅地方等。","想看極光要天清夠黑，和大人穿暖一點、去少燈的地方等。","For northern lights you need a clear dark sky — dress warmly and wait with a grown-up away from lights."]
};

/* ---------- 共用 ---------- */
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function el(id){return document.getElementById(id)}
function all(root,sel){return root?Array.prototype.slice.call(root.querySelectorAll(sel)):[]}
var U={
 stop:['⏹ 停止','⏹ 停止','⏹ Stop'],
 talk:['👪 親子傾偈卡','👪 親子聊天卡','👪 Talk together'],
 talkSub:['讀完一齊傾吓啦——冇啱錯，講咩都得。','讀完一起聊聊吧——沒有對錯，說什麼都可以。','Chat about it together — there are no wrong answers.'],
 tip:['🌱 生活小提示','🌱 生活小提示','🌱 Try this in real life']
};
function pick(a){return eb()===2?a[2]:(cmn()?a[1]:a[0])}   /* a=[粵,國,EN] */
function lineHTML(a){ /* EB1：中文＋英文細字另行；EB2 全英；其餘中文 */
 if(eb()===2)return esc(a[2]);
 var zh=cmn()?a[1]:a[0];
 return esc(zh)+(eb()===1?'<span class="zz371-en">'+esc(a[2])+'</span>':'');
}
/* 切句：中英句號／問號／感嘆號／分號／省略號，連尾引號括號一齊；小數點唔切。
   逗號唔切（成句高亮，唔係逐短語）；冇標點嘅尾巴自成一句。原字元一個唔漏。 */
function splitSentences(text){
 var s=String(text==null?'':text),out=[],cur='',i,c;
 for(i=0;i<s.length;i++){
  c=s[i];cur+=c;
  if(c==='…'&&s[i+1]==='…')continue;                       /* …… 當一個 */
  var end='。！？；…!?;'.indexOf(c)>=0||
    (c==='.'&&!(/\d/.test(s[i-1]||'')&&/\d/.test(s[i+1]||'')));
  if(!end)continue;
  while(i+1<s.length&&'」』）)"\'”’'.indexOf(s[i+1])>=0)cur+=s[++i];
  if(cur.trim())out.push(cur);else if(out.length)out[out.length-1]+=cur;
  cur='';
 }
 if(cur.trim())out.push(cur);else if(cur&&out.length)out[out.length-1]+=cur;
 return out;
}
function css(){
 if(typeof document==='undefined'||el('zz371sty'))return;
 var st=document.createElement('style');st.id='zz371sty';
 st.textContent=
  '.zz371-sent{border-radius:6px;padding:1px 2px;transition:background .18s;'+
  '-webkit-box-decoration-break:clone;box-decoration-break:clone}'+
  '.zz371-on{background:#ffe08a;color:#3d2c00;box-shadow:0 0 0 2px #f2b63c inset}'+
  '.zz371-card{background:var(--card,#fff8ec);border:2px dashed var(--acc2,#4db6ac);'+
  'border-radius:14px;padding:12px 16px;margin:14px 0}'+
  '.zz371-card h3{margin:0 0 2px}.zz371-card .zz371-sub{font-size:13px;color:var(--sub,#777);margin:0 0 8px}'+
  '.zz371-q{font-size:18px;line-height:1.65;margin:8px 0;padding-left:30px;position:relative}'+
  '.zz371-q b.zz371-n{position:absolute;left:0;top:1px;width:22px;height:22px;line-height:22px;'+
  'text-align:center;border-radius:50%;background:var(--acc2,#4db6ac);color:#fff;font-size:13px}'+
  '.zz371-en{display:block;font-size:13px;font-weight:400;color:var(--sub,#777);line-height:1.45}'+
  '.zz371-stop{margin-left:6px}'+
  '@media (prefers-reduced-motion:reduce){.zz371-sent{transition:none}}';
 document.head.appendChild(st);
}

/* ---------- 朗讀引擎（可注入 stub 測試） ---------- */
var LANG={yue:'zh-HK',mand:'zh-TW',en:'en-US'};
var S={epoch:0,active:false,items:[],i:-1,timer:0,cancelFn:null,stopEl:null,onDone:null,lang:'yue'};
function clearHi(){if(typeof document==='undefined')return;all(document,'.zz371-on').forEach(function(e){e.classList.remove('zz371-on')})}
function stop(){
 if(!S.active){clearHi();return false}
 S.epoch++;S.active=false;S.i=-1;
 if(S.timer){clearInterval(S.timer);clearTimeout(S.timer);S.timer=0}
 if(S.cancelFn){try{S.cancelFn()}catch(e){}S.cancelFn=null}
 else try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
 if(S.stopEl)S.stopEl.style.display='none';
 S.stopEl=null;S.onDone=null;clearHi();return true;
}
function estimateMs(text,lang){ /* 睇門狗上限，唔係節奏：正常靠 onend */
 return lang==='en'?2500+text.length*140:3000+text.length*520;
}
function speakDefault(text,lang,done){
 var ss=window.speechSynthesis;
 if(!ss||typeof SpeechSynthesisUtterance==='undefined'){
  /* 冇 TTS：高亮照行，節奏放慢畀家長跟住讀，唔會一閃而過 */
  var t=setTimeout(done,Math.min(6000,1200+text.length*200));
  return function(){clearTimeout(t)};
 }
 var u=new SpeechSynthesisUtterance(text);
 u.lang=LANG[lang]||'zh-HK';u.rate=.8;u.pitch=1.1;   /* 同中央 say/spk 一致，唔 set voice */
 var finished=false,t0=Date.now(),cap=estimateMs(text,lang)+8000;
 function fin(){if(finished)return;finished=true;clearInterval(S.timer);S.timer=0;done()}
 u.onend=fin;
 /* onerror 唔即刻跳句：SPK272 會重試一次（保留 onend）；重試都冇聲就由下面睇門狗收尾 */
 S.timer=setInterval(function(){
  var el2=Date.now()-t0;
  if(el2>cap){fin();return}
  /* SPK272 最遲約 90+2500+150ms 先重試；4 秒後引擎仲係閒＝呢句已經完／冇聲，行下一句 */
  if(el2>4000&&!ss.speaking&&!ss.pending)fin();
 },500);
 if(window.SPK272&&SPK272.speak)SPK272.speak(u);   /* 中央：cancel 上一句、冷啟動重試、冇聲橫額 */
 else{try{if(ss.speaking||ss.pending)ss.cancel()}catch(e){}ss.speak(u)}
 return null;   /* 停聲交 stop() 嘅 speechSynthesis.cancel() */
}
var engine=null;   /* 測試 stub：function(text,lang,done){...; return cancelFn?} */
function step(epoch){
 if(epoch!==S.epoch||!S.active)return;
 S.i++;
 if(S.i>=S.items.length){var cb=S.onDone;stop();if(cb)try{cb()}catch(e){}return}
 var it=S.items[S.i];
 if(it.el&&it.el.isConnected===false){stop();return}   /* 頁面重畫／離頁：即停，唔讀空氣 */
 clearHi();
 if(it.el){
  it.el.classList.add('zz371-on');
  try{it.el.scrollIntoView({block:'center',
   behavior:(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)?'auto':'smooth'})}
  catch(e){try{it.el.scrollIntoView()}catch(e2){}}
 }
 var called=false;
 function done(){if(called||epoch!==S.epoch)return;called=true;S.cancelFn=null;step(epoch)}
 try{S.cancelFn=(engine||speakDefault)(it.speak||it.text,S.lang,done)||null}
 catch(e){done()}
}
/* items：字串，或 {text, el?, speak?}；opts：{lang:'yue'|'mand'|'en', stopEl?, onDone?} */
function readSentences(items,opts){
 opts=opts||{};stop();css();
 S.items=(items||[]).map(function(x){
  return typeof x==='string'?{text:x}:x;
 }).filter(function(x){return x&&String(x.text||'').trim()});
 if(!S.items.length)return 0;
 S.lang=LANG[opts.lang]?opts.lang:'yue';
 S.stopEl=opts.stopEl||null;S.onDone=opts.onDone||null;
 S.active=true;S.i=-1;var epoch=++S.epoch;
 if(S.stopEl)S.stopEl.style.display='';
 step(epoch);return S.items.length;
}

/* ---------- DOM：包句、卡、停止掣 ---------- */
function sentSpans(text){
 return splitSentences(text).map(function(s){
  var sp=document.createElement('span');sp.className='zz371-sent';sp.textContent=s;return sp;
 });
}
function setSentences(elm,text){
 elm.textContent='';
 sentSpans(text).forEach(function(sp){elm.appendChild(sp)});
 return all(elm,'.zz371-sent');
}
function wrapTextNodes(elm){ /* 只包直接文字節點，唔掂標籤／掣／英文細字 span */
 Array.prototype.slice.call(elm.childNodes).forEach(function(n){
  if(n.nodeType!==3||!n.nodeValue.trim())return;
  var frag=document.createDocumentFragment();
  sentSpans(n.nodeValue).forEach(function(sp){frag.appendChild(sp)});
  elm.replaceChild(frag,n);
 });
}
function itemsOf(spans){return spans.map(function(sp){return {text:sp.textContent,el:sp}})}
function stopBtn(after){
 var p=after&&after.parentNode;if(!p)return null;
 var b=p.querySelector('.zz371-stop');
 if(b)return b;
 b=document.createElement('button');b.className='btn l zz371-stop';
 b.style.display='none';b.textContent=pick(U.stop);
 b.setAttribute('onclick','ZZ371_STORY.stop()');   /* onclick 屬性：innerHTML 還原照用得 */
 p.insertBefore(b,after.nextSibling);return b;
}
function talkCardHTML(kind,key){
 if(kind==='sci'){
  var tip=SCI_TIPS[key];if(!tip)return '';
  return '<div class="zz371-card" data-zz371-card="sci:'+esc(key)+'"><h3>'+esc(pick(U.tip))+'</h3>'
   +'<p class="zz371-q" style="padding-left:0">'+lineHTML(tip)+'</p></div>';
 }
 var qs=(kind==='idiom'?IDIOM_CARDS:STORY_CARDS)[key];if(!qs)return '';
 return '<div class="zz371-card" data-zz371-card="'+kind+':'+esc(key)+'"><h3>'+esc(pick(U.talk))+'</h3>'
  +'<p class="zz371-sub">'+lineHTML(U.talkSub)+'</p>'
  +qs.map(function(q,i){
     return '<p class="zz371-q"><b class="zz371-n">'+(i+1)+'</b>'+lineHTML(q)+'</p>'}).join('')
  +'</div>';
}
function addCard(zone,kind,key,before){
 if(!key||zone.querySelector('[data-zz371-card]'))return;
 var h=talkCardHTML(kind,key);if(!h)return;
 var d=document.createElement('div');d.innerHTML=h;
 if(before&&before.parentNode)before.parentNode.insertBefore(d.firstChild,before);
 else zone.appendChild(d.firstChild);
}
function rebind(btn,code){
 if(!btn||btn.dataset.zz371)return btn;
 btn.dataset.zz371='1';btn.classList.add('zz371-read');
 btn.setAttribute('onclick',code);return btn;
}

/* ---------- 分級小故事（V220，.v2z-pass 純文字段） ---------- */
function storyTitle(z){
 var h=z.querySelector('h3.sec'),t=h?h.textContent.split('·')[0].trim():'';
 if(STORY_CARDS[t])return t;
 try{ /* 標題俾國語轉換改過等情況：用全域數據＋而家頁碼兜底 */
  var p=window.V220&&V220._page;
  if(p&&p.kind==='story'&&typeof STORIES220!=='undefined'&&STORIES220[p.arg])return STORIES220[p.arg].t;
 }catch(e){}
 return t;
}
function attachStory(z){
 /* .v2z-pass 仲用喺 V26 短句／重組句子 #r220ans／兒歌（入面有掣）：
    必須見到分級故事自己嘅朗讀掣先郁，唔係一見 class 就包 */
 var yue=null,mand=null;
 all(z,'button').forEach(function(b){
  var oc=b.getAttribute('onclick')||'';
  if(oc.indexOf('V220.sayYue(')>=0)yue=b;
  else if(oc.indexOf('V220.sayMand(')>=0)mand=b;
  else if(oc.indexOf("readStory('yue'")>=0)yue=b;
  else if(oc.indexOf("readStory('mand'")>=0)mand=b;
 });
 if(!yue&&!mand)return false;
 var passes=all(z,'.v2z-pass').filter(function(p){return !p.id&&!p.querySelector('button')});
 if(!passes.length)return false;
 passes.forEach(function(p){if(!p.querySelector('.zz371-sent'))setSentences(p,p.textContent)});
 rebind(yue,"ZZ371_STORY.readStory('yue',this)");
 rebind(mand,"ZZ371_STORY.readStory('mand',this)");
 if(mand||yue)stopBtn(mand||yue);
 addCard(z,'story',storyTitle(z),null);   /* 故事＋理解題之後，唔阻答題／返回 */
 return true;
}
function readStory(lang,btn){
 var z=el('v2zone');if(!z)return;
 if(!z.querySelector('.v2z-pass .zz371-sent'))attachStory(z);
 var spans=[];
 all(z,'.v2z-pass').filter(function(p){return !p.id}).forEach(function(p){spans=spans.concat(all(p,'.zz371-sent'))});
 readSentences(itemsOf(spans),{lang:lang,stopEl:btn&&btn.parentNode&&btn.parentNode.querySelector('.zz371-stop')});
}

/* ---------- 成語（CY 詳情：由來／意思／English） ---------- */
function cyData(i){try{return (typeof CY_DATA!=='undefined')?CY_DATA[i]:null}catch(e){return null}}
function cySection(z,which){return z.querySelector('[data-zz371-cy="'+which+'"]')}
function attachIdiom(z){
 var idx=-1,found=false;
 all(z,'button').forEach(function(b){
  var oc=b.getAttribute('onclick')||'',m;
  if((m=oc.match(/CY\.sayStory\((\d+),'(yue|mand)'\)/))){
   idx=+m[1];found=true;
   var d=b.closest('.story');if(d&&!d.dataset.zz371Cy){d.dataset.zz371Cy='story';d.dataset.zz371Idx=idx}
   rebind(b,"ZZ371_STORY.readIdiom("+idx+",'story','"+m[2]+"',this)");
   if(m[2]==='mand')stopBtn(b);
  }else if((m=oc.match(/CY\.sayExplain\((\d+),'(yue|mand)'\)/))){
   idx=+m[1];found=true;
   var d2=b.closest('.story');if(d2&&!d2.dataset.zz371Cy){d2.dataset.zz371Cy='explain';d2.dataset.zz371Idx=idx}
   rebind(b,"ZZ371_STORY.readIdiom("+idx+",'explain','"+m[2]+"',this)");
   if(m[2]==='mand')stopBtn(b);
  }else if((m=oc.match(/CY\.sayEnIdx\((\d+)\)/))){
   idx=+m[1];found=true;
   var d3=b.closest('.story');
   if(d3&&d3.querySelector('b')&&!d3.dataset.zz371Cy){d3.dataset.zz371Cy='en';d3.dataset.zz371Idx=idx}
   rebind(b,'ZZ371_STORY.readIdiomEn('+idx+',this)');
   if(d3)stopBtn(b);
  }else if((m=oc.match(/readIdiom(?:En)?\((\d+)/))){idx=+m[1];found=true}
 });
 if(!found||idx<0)return false;
 ['story','explain'].forEach(function(w){
  var d=cySection(z,w),sp=d&&d.querySelector('span');
  if(sp&&!sp.querySelector('.zz371-sent'))setSentences(sp,sp.textContent);
 });
 var en=cySection(z,'en');
 if(en&&!en.querySelector('.zz371-sent'))wrapTextNodes(en);
 var it=cyData(idx);
 var nav=all(z,'button').filter(function(b){
  return /CY\.detail\(/.test(b.getAttribute('onclick')||'')})[0];
 addCard(z,'idiom',it?it.idiom:null,nav?nav.closest('p'):null);  /* 上一句／下一句之前 */
 return true;
}
function readIdiom(i,which,lang,btn){
 var z=el('v2zone');if(!z)return;
 var d=cySection(z,which),sp=d&&d.querySelector('span');if(!sp)return;
 var it=cyData(i),spans;
 if(it){ /* 顯示跟返把聲：粵語掣顯示粵文、國語掣顯示書面語，先對得準逐句 */
  var txt=which==='story'?(lang==='mand'?(it.storyW||it.story):it.story)
                         :(lang==='mand'?(it.explainW||it.explain):it.explain);
  spans=setSentences(sp,txt);
 }else spans=all(sp,'.zz371-sent');
 readSentences(itemsOf(spans),{lang:lang,stopEl:d.querySelector('.zz371-stop')});
}
function readIdiomEn(i,btn){
 var z=el('v2zone');if(!z)return;
 var d=cySection(z,'en');if(!d)return;
 if(!d.querySelector('.zz371-sent'))wrapTextNodes(d);
 var items=[],b=d.querySelector('b');
 if(b&&b.textContent.trim())items.push({text:b.textContent,el:b});  /* 意思一句，再逐句故事 */
 items=items.concat(itemsOf(all(d,'.zz371-sent')));
 readSentences(items,{lang:'en',stopEl:d.querySelector('.zz371-stop')});
}

/* ---------- 點解小百科（SCI369 詳情；重畫頻密，靠 observer 再接） ---------- */
function sciData(){
 try{return (window.SCI369&&SCI369._test&&SCI369._test.DATA)||[]}catch(e){return []}
}
function sciEntry(root){
 var h=root.querySelector('.sci369-h'),t=h?h.textContent:'',best=null;
 sciData().forEach(function(e){
  e.title.forEach(function(x){
   if(x&&t.indexOf(x)>=0&&(!best||x.length>best._n)){best=e;best._n=x.length}});
 });
 if(best)delete best._n;
 return best;
}
function sciLang(){return eb()===2?'en':(cmn()?'mand':'yue')}
function attachSci(z){
 var root=el('sci369root');
 if(!root||!root.querySelector('.sci369-panel'))return false;
 all(root,'.sci369-text,.sci369-safety').forEach(function(p){
  if(!p.querySelector('.zz371-sent'))wrapTextNodes(p);
 });
 all(root,'button').forEach(function(b){
  var oc=b.getAttribute('onclick')||'',m;
  if(oc.indexOf('SCI369.sayAll()')>=0){rebind(b,'ZZ371_STORY.readSci(this)');stopBtn(b)}
  else if((m=oc.match(/SCI369\.sayPanel\((\d+)\)/)))
   rebind(b,'ZZ371_STORY.readSciPanel('+m[1]+',this)');
 });
 var e=sciEntry(root);
 addCard(root,'sci',e?e.id:null,root.querySelector('.sci369-nav')); /* 題目之後、導航之前 */
 return true;
}
function sciItems(root,onlyPanel){
 var items=[],lang=sciLang(),e=sciEntry(root);
 if(onlyPanel==null){
  var h=root.querySelector('.sci369-h');
  if(h)items.push({text:e?e.title[lang==='en'?2:(lang==='mand'?1:0)]:h.textContent,el:h});
 }
 all(root,'.sci369-panel').forEach(function(p,i){
  if(onlyPanel!=null&&i!==onlyPanel)return;
  items=items.concat(itemsOf(all(p,'.sci369-text .zz371-sent')));
 });
 if(onlyPanel==null){
  var s=root.querySelector('.sci369-safety');
  if(s)items=items.concat(itemsOf(all(s,'.zz371-sent')).map(function(x){
   x.speak=x.text.replace(/^\s*⚠\s*/,'');return x}));
 }
 return items;
}
function readSci(btn){
 var root=el('sci369root');if(!root)return;
 attachSci(el('v2zone'));
 readSentences(sciItems(root,null),
  {lang:sciLang(),stopEl:root.querySelector('.zz371-stop')});
}
function readSciPanel(i,btn){
 var root=el('sci369root');if(!root)return;
 attachSci(el('v2zone'));
 readSentences(sciItems(root,i),
  {lang:sciLang(),stopEl:root.querySelector('.zz371-stop')});
}

/* ---------- 接駁：包 render（如有）＋ observer 兜底，全部防雙重 ---------- */
var scanning=false;
function scan(){
 if(scanning||typeof document==='undefined')return;
 var z=el('v2zone');if(!z)return;
 scanning=true;
 try{css();if(!attachSci(z)&&!attachStory(z))attachIdiom(z)}catch(e){}
 scanning=false;
}
function hook(){
 try{ /* v165 真機修復：主檔第一題 storyAnswer220／zLockMsg 會 disabled
        #v2zone 全部 .opt，連下方「再諗諗」(V270) 一併鎖死，點按都冇反應。
        答第一題前記下 #v270qbody 選項 disabled 狀態，答後原樣還原：
        未答照按得、已答錯嗰個／已鎖嗰題照鎖，唔重複計分，唔改進度格式。 */
  [[window.V220,'storyAnswer'],[window.V26,'readAnswer']].forEach(function(pr){
   var o=pr[0],k=pr[1];if(!o||typeof o[k]!=='function'||o[k]._v165q)return;
   var f=o[k],w=function(){
    var body=el('v270qbody'),saved=[];
    if(body)Array.prototype.forEach.call(body.querySelectorAll('.opt'),function(b){saved.push([b,b.disabled])});
    var r=f.apply(this,arguments);
    saved.forEach(function(x){x[0].disabled=x[1]});
    return r};
   w._v165q=true;o[k]=w;
  });
 }catch(e){}
 try{ /* 分級小故事：包最外層 openStory（v222／v270 包裝之後先載本檔，見說明） */
  if(window.V220&&typeof V220.openStory==='function'&&!V220.openStory._zz371){
   var o=V220.openStory,w=function(i){stop();var r=o.apply(this,arguments);scan();return r};
   w._zz371=true;V220.openStory=w;
  }
 }catch(e){}
 try{ /* 成語：同 idiom304／310 一樣包全域 CYdetailPage（CY.detail＋轉語言重畫都經佢） */
  if(typeof window.CYdetailPage==='function'&&!window.CYdetailPage._zz371){
   var d=window.CYdetailPage,w2=function(i){stop();var r=d.apply(this,arguments);scan();return r};
   w2._zz371=true;window.CYdetailPage=w2;
  }
 }catch(e){}
 try{ /* 小百科冇公開 render hook：open／list 包一包，重畫（圖到／答題）靠 observer */
  if(window.SCI369&&!SCI369._zz371){
   ['open','list'].forEach(function(k){
    var f=SCI369[k];if(typeof f!=='function')return;
    SCI369[k]=function(){stop();var r=f.apply(this,arguments);scan();return r};
   });
   SCI369._zz371=true;
  }
 }catch(e){}
}
function init(){
 if(typeof document==='undefined')return;
 hook();scan();
 /* 模組載入次序唔保證（print308 動態載 science369）：短時間重試接駁，接齊就停 */
 var n=0,t=setInterval(function(){
  hook();n++;
  if(n>40||(window.V220&&V220.openStory&&V220.openStory._zz371&&
     window.CYdetailPage&&window.CYdetailPage._zz371&&window.SCI369&&SCI369._zz371))
   clearInterval(t);
 },500);
 var z=el('v2zone');
 if(z&&window.MutationObserver){
  var pending=0;
  new MutationObserver(function(){
   if(scanning||pending)return;
   pending=setTimeout(function(){pending=0;scan()},60);
  }).observe(z,{childList:true,subtree:true});
 }
 /* 離頁／返回／開新段即停唔疊聲：
    撳任何唔係本檔朗讀／停止嘅掣（導航、答題、其他朗讀）先停，之後原掣照行 */
 document.addEventListener('click',function(ev){
  if(!S.active)return;
  var b=ev.target&&ev.target.closest&&ev.target.closest('button,a');
  if(b&&!b.classList.contains('zz371-read')&&!b.classList.contains('zz371-stop'))stop();
 },true);
 window.addEventListener('popstate',function(){stop()});
 window.addEventListener('pagehide',function(){stop()});
 document.addEventListener('visibilitychange',function(){if(document.hidden)stop()});
}

var api={
 readSentences:readSentences,stop:stop,splitSentences:splitSentences,
 talkCardHTML:talkCardHTML,
 cards:{story:STORY_CARDS,idiom:IDIOM_CARDS,sci:SCI_TIPS},
 attach:scan,attachStory:attachStory,attachIdiom:attachIdiom,attachSci:attachSci,
 readStory:readStory,readIdiom:readIdiom,readIdiomEn:readIdiomEn,
 readSci:readSci,readSciPanel:readSciPanel,
 state:function(){return {active:S.active,i:S.i,total:S.items.length,lang:S.lang}},
 _setEngine:function(fn){engine=fn||null},   /* TTS stub：fn(text,lang,done) */
 _estimateMs:estimateMs
};
if(typeof window!=='undefined'){window.ZZ371_STORY=api;init()}
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();
