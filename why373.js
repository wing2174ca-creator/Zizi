/* 《字字有故事》v3.73「點解小百科」合併 46 篇 — 外部模組模板（隔離製作，未整合、未推送）
   由 why372.tpl.js 演化：首批 12 篇內容一字不改，加其餘 34 篇同 feelings 分類。
   次序綁死：body/animals/plants/home/town/feelings；分類內首批在前（保持首批相對次序，
   故 plants 係 seed、maplesyrup），之後新篇按 build.py CANON 清單次序。
   自然與天氣現有 18 篇仍屬 science369，本檔不讀、不改 p.sci369。
   每篇四格大圖（圖內無文字）＋ HTML 繁體純文字（不逐字磚）、學字、安全句（如有）、
   一題 3 選項、生活親子問題卡（開放式，無對錯、無星、不阻返回）。
   下一篇：同分類內按資料次序循環（齊 46 篇時每類最少 5 篇；測試缺篇只剩 1 篇先用全批次序）。
   圖按需載入，逐篇查 IMG：首批縮圖／大圖繼續 why372t/a/b-img.json（不複製、不改名、
   不原地覆蓋）；新縮圖 why373t-img.json，新大圖 why373a..f-img.json（6/6/6/6/6/4 篇，
   跟 build.py PACKS 一致）。分類列表只載該類真正需要的一至兩個縮圖包，逐包獨立
   重試同後備，一包失敗不會拖死另一包；入篇只載所屬大圖包。失敗自動重試 3 次，
   之後文字版照讀照答，不白頁；下次入頁再試，永遠不鎖死。
   星星：進度鍵繼續 p.why372（首批進度原封不動，新篇同鍵加 id），經中央 AV259Earn
   （token 繼續 why372:<pid>:<date>:<id>，免同日重刷首批）＋本地落盤日期，每篇每日
   最多 1 粒；AV259Full 滿星照玩、不入賬、不寫星日期、無假星。
   語言 EB 0/1/2＋國語書面語跟 science369 模式（EB2 介面全英文，只保留學字中文字
   和英文文案本身提到的中文學習字）。朗讀優先經 story371 的 ZZ371_STORY.readSentences
   逐句高亮（本檔自己包句子 span，分句優先用其 splitSentences），有停止按鈕；
   離頁、返回、開新頁、popstate、pagehide、visibility hidden 即停；無 ZZ371 時
   fallback 中央 say/spk。資料佔位由 build.py 注入。 */
(function(){
'use strict';
if(typeof window!=='undefined'&&window.WHY373)return;
function el(id){return document.getElementById(id)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function tri(a){ /* 固定 schema 係 [粵,國,EN]；純字串只作防守（EB2 不顯示中文殘留） */
 if(Array.isArray(a))return [String(a[0]==null?'':a[0]),String(a[1]==null?(a[0]==null?'':a[0]):a[1]),String(a[2]==null?'':a[2])];
 if(a==null||a==='')return null;
 return [String(a),String(a),''];
}
function zh(a){return cmn()?a[1]:a[0]}          /* a=[粵,國,EN] */
function cur(a){return eb()===2?a[2]:zh(a)}
function T(a){a=tri(a);if(!a)return '';var e=eb();if(e===2)return esc(a[2]);
 if(e===1)return esc(zh(a))+' <span class="why373-eninline" style="color:var(--acc2)">· '+esc(a[2])+'</span>';
 return esc(zh(a))}
function P(a){ /* 長文：EB1 英文另起一行細字，不塞在同一行 */
 a=tri(a);if(!a)return '';var e=eb();if(e===2)return esc(a[2]);
 if(e===1)return esc(zh(a))+'<span class="why373-en">'+esc(a[2])+'</span>';
 return esc(zh(a))}
function prof(){try{var P0=V2.getProfiles();if(!P0||!P0.profiles||!P0.profiles.length)return null;
 for(var i=0;i<P0.profiles.length;i++)if(P0.profiles[i].id===P0.current)return P0.profiles[i];
 return P0.profiles[0]}catch(e){return null}}
function save(){try{V2.saveProfiles()}catch(e){}}
function todayStr(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function store(p){ /* 只碰延續鍵 p.why372；p.sci369 同其他舊進度原封不動 */
 if(!p.why372||typeof p.why372!=='object'||Array.isArray(p.why372))p.why372={};
 var s=p.why372;
 ['read','ok','star'].forEach(function(k){
  if(!s[k]||typeof s[k]!=='object'||Array.isArray(s[k]))s[k]={}});
 return s;
}
var U={
 why:['點解小百科','為什麼小百科','Why, Why, Why?'],
 backWhy:['返回點解小百科','返回為什麼小百科','Back to Why, Why, Why?'],
 listenAll:['聽晒成篇','聽完整篇','Hear the whole story'],
 listen:['聽呢一格','聽這一格','Hear this panel'],
 stop:['停止','停止','Stop'],
 words:['學吓呢啲字','學學這些字','Characters to learn'],
 quiz:['諗一諗，揀一個答案','想一想，選一個答案','Think, then choose an answer'],
 right:['啱喇，好叻！','對了，好棒！','That’s right — well done!'],
 try:['再諗諗，睇多次上面啲圖啦。','再想想，再看一次上面的圖。','Try again — have another look at the pictures above.'],
 talk:['親子傾偈','親子聊聊','Talk together'],
 talkSub:['冇啱定錯，傾吓你嘅諗法就得。','沒有對或錯，聊聊你的想法就好。','There is no right or wrong answer — just share your ideas.'],
 done:['睇過','看過','Done'],
 next:['下一篇','下一篇','Next story'],
 count:['篇','篇','stories'],
 empty:['呢度好快就開，玩住其他先啦。','這裡很快就開，先玩其他的吧。','This opens soon — try something else for now.'],
 loading:['圖載入緊……','圖載入中……','Pictures are loading…'],
 noimg:['而家載唔到圖，文字照樣睇得；有網嗰陣再入嚟就有圖。','現在載不到圖，文字照樣可以看；有網路時再進來就有圖。','The pictures could not load just now, but you can still read the words. Come back when you are online.']
};
/* 分類名跟 unify371 WHY_CATS 對齊；說明只供本檔列表頁同整合時抄去 WHY_CATS 的 d */
var CATS=[
 {id:'body',t:['身體','身體','Body'],
  d:['瞓覺、牙齒、心跳同發夢……身體點解會咁？','睡覺、牙齒、心跳和做夢……身體為什麼會這樣？','Sleep, teeth, heartbeats and dreams — why does your body do that?']},
 {id:'animals',t:['動物','動物','Animals'],
  d:['蝴蝶、熊、鳥、魚同其他動物嘅秘密','蝴蝶、熊、鳥、魚和其他動物的秘密','Secrets of butterflies, bears, birds, fish and other animals']},
 {id:'plants',t:['植物食物','植物食物','Plants and food'],
  d:['種子、花、蘋果、麵包同牛奶點嚟','種子、花、蘋果、麵包和牛奶怎樣來','Where seeds, flowers, apples, bread and milk come from']},
 {id:'home',t:['屋企','家裡','At home'],
  d:['鏡、磁鐵、泡泡、聲音同屋企入面嘅小發現','鏡子、磁鐵、泡泡、聲音和家裡的小發現','Mirrors, magnets, bubbles, sounds and other discoveries at home']},
 {id:'town',t:['交通社區','交通社區','Transport and community'],
  d:['飛機、船、校巴、交通燈同社區入面嘅幫手','飛機、船、校車、交通燈和社區裡的幫手','Aeroplanes, ships, school buses, traffic lights and community helpers']},
 {id:'feelings',t:['情緒朋友','情緒朋友','Feelings and friends'],
  d:['嬲、朋友、排隊、講對唔住同大人點解要返工','生氣、朋友、排隊、說對不起和大人為什麼要上班','Anger, friends, queues, saying sorry and why grown-ups go to work']}
];
var DATA=[{"id":"sleep","cat":"body","title":["點解要瞓覺？","為什麼要睡覺？","Why do we sleep?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["夜晚到喇，眼皮慢慢合埋。點解玩咗一日，就要上床瞓覺呢？","夜晚到了，眼皮慢慢合上。為什麼玩了一天，就要上床睡覺？","Night is here, and your eyelids are closing. After a whole day of playing, why is it time for bed?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["瞓著嗰陣，我哋好似乜都冇做。其實身體入面仲忙緊。","睡著的時候，我們好像什麼都沒有做。其實身體裡還在忙碌。","When we are asleep, it looks as if we are doing nothing. But inside, our bodies are still busy."]},{"label":["諗一諗","想一想","Think"],"text":["瞓覺幫身體休息同成長，個腦亦會整理今日學過嘅嘢。","睡覺幫助身體休息和成長，大腦也會整理今天學過的事情。","Sleep helps our bodies rest and grow, and our brains sort out what we learned today."]},{"label":["明白喇","明白了","Now I see!"],"text":["瞓得夠，第二日就會精神啲，玩同學習都有力氣。","睡得足夠，第二天便會精神一點，玩耍和學習都有力氣。","After enough sleep, we feel brighter the next day and have energy to play and learn."]}],"safety":null,"words":[{"ch":"夜","en":"night","jyutping":"je6","pinyin":"yè"},{"ch":"夢","en":"dream","jyutping":"mung6","pinyin":"mèng"},{"ch":"床","en":"bed","jyutping":"cong4","pinyin":"chuáng"},{"ch":"睡","en":"sleep","jyutping":"seoi6","pinyin":"shuì"}],"quiz":{"q":["瞓覺對我哋有咩幫助？","睡覺對我們有什麼幫助？","How does sleep help us?"],"options":[["令鞋變大","讓鞋子變大","It makes our shoes bigger"],["幫身體休息同成長","幫助身體休息和成長","It helps our bodies rest and grow"],["令頭髮變色","讓頭髮變色","It changes our hair colour"]],"answer":1},"talk":["你瞓覺之前，最鍾意做咩安靜嘅事？","你睡覺之前，最喜歡做什麼安靜的事？","What quiet thing do you like to do before bed?"]},{"id":"sneeze","cat":"body","title":["點解會打乞嗤？","為什麼會打噴嚏？","Why do we sneeze?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["個鼻痕痕哋，跟住「乞嗤」一聲！點解會突然打乞嗤呢？","鼻子癢癢的，接著「哈啾」一聲！為什麼會突然打噴嚏？","Your nose feels tickly, and then — achoo! Why does a sneeze happen so suddenly?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["近啲睇，空氣入面有好細嘅灰塵同花粉，佢哋可能走入個鼻。","靠近看，空氣裡有很小的灰塵和花粉，它們可能走進鼻子。","Look closer. Tiny bits of dust and pollen float in the air, and some may get into your nose."]},{"label":["諗一諗","想一想","Think"],"text":["個鼻受到刺激，身體就叫空氣快快噴出嚟，想趕走令你唔舒服嘅嘢。","鼻子受到刺激，身體便讓空氣快速噴出來，想趕走令人不舒服的東西。","When your nose is irritated, your body sends air rushing out to push away what is bothering it."]},{"label":["明白喇","明白了","Now I see!"],"text":["打乞嗤唔使驚，用紙巾或者手肘遮住口鼻就得喇。","打噴嚏不用害怕，用紙巾或手肘遮住口鼻就可以了。","A sneeze is nothing to fear. Just cover your mouth and nose with a tissue or your elbow."]}],"safety":["打乞嗤要遮住口鼻，之後記得洗手。","打噴嚏要遮住口鼻，之後記得洗手。","Cover your mouth and nose when you sneeze, and wash your hands afterwards."],"words":[{"ch":"鼻","en":"nose","jyutping":"bei6","pinyin":"bí"},{"ch":"口","en":"mouth","jyutping":"hau2","pinyin":"kǒu"},{"ch":"手","en":"hand","jyutping":"sau2","pinyin":"shǒu"},{"ch":"紙","en":"paper","jyutping":"zi2","pinyin":"zhǐ"}],"quiz":{"q":["打乞嗤嗰陣，咩會快快噴出嚟？","打噴嚏的時候，什麼會快速噴出來？","What rushes out when you sneeze?"],"options":[["水花","水花","Splashes of water"],["星星","星星","Stars"],["空氣","空氣","Air"]],"answer":2},"talk":["你個鼻痕痕哋嗰陣，會有咩感覺？","你的鼻子癢癢的時候，會有什麼感覺？","How does your nose feel just before a sneeze?"]},{"id":"teeth","cat":"body","title":["牙點解會甩？","牙齒為什麼會掉？","Why do teeth fall out?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["有一隻牙搖下搖下，過幾日甩咗出嚟。係咪我做錯咗嘢呢？","有一顆牙搖來搖去，過幾天掉了出來。是不是我做錯了什麼？","One tooth wiggles and wiggles, and a few days later it falls out. Did you do something wrong?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["小朋友最初嘅牙叫乳齒，細細隻，啱細細個口。","小朋友最初的牙齒叫乳齒，小小的，適合小小的嘴巴。","A young child's first teeth are called baby teeth. They are small, just right for a small mouth."]},{"label":["諗一諗","想一想","Think"],"text":["你慢慢長大，大部分乳齒下面嘅恆齒亦慢慢長出嚟；後面嘅大臼齒會喺新位置長出，乳齒就會鬆，之後甩。","你慢慢長大，大部分乳齒下面都有恆齒慢慢長出來；後面的大臼齒會在新的位置長出，乳齒便會鬆動，之後掉下。","As you grow, permanent teeth grow under most baby teeth, and back molars grow in new places. The baby tooth gets loose, then falls out."]},{"label":["明白喇","明白了","Now I see!"],"text":["新牙會喺嗰個位長出嚟。日日刷牙，新牙就可以健健康康。","新牙會在那個位置長出來。每天刷牙，新牙便可以健健康康。","A new tooth grows in that spot. Brush every day to keep your new teeth healthy."]}],"safety":["牙鬆咗唔好自己搖或者拔，話俾大人知；唔舒服就搵牙醫幫手。","牙齒鬆了不要自己搖或拔，告訴大人；不舒服便找牙醫幫忙。","Do not wiggle or pull a loose tooth yourself. Tell a grown-up, and see a dentist if it hurts."],"words":[{"ch":"牙","en":"tooth","jyutping":"ngaa4","pinyin":"yá"},{"ch":"齒","en":"tooth","jyutping":"ci2","pinyin":"chǐ"},{"ch":"刷","en":"brush","jyutping":"caat3","pinyin":"shuā"},{"ch":"笑","en":"smile","jyutping":"siu3","pinyin":"xiào"}],"quiz":{"q":["乳齒甩咗之後，邊個會長出嚟？","乳齒掉了之後，什麼會長出來？","What grows after a baby tooth falls out?"],"options":[["恆齒","恆齒","A permanent tooth"],["羽毛","羽毛","A feather"],["樹葉","樹葉","A leaf"]],"answer":0},"talk":["你笑嗰陣，鍾唔鍾意俾人睇到你嘅牙？","你笑的時候，喜歡讓人看到你的牙齒嗎？","When you smile, do you like showing your teeth?"]},{"id":"tummy","cat":"body","title":["肚餓點解會咕咕叫？","肚子餓為什麼會咕咕叫？","Why does a hungry tummy rumble?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["未到食飯時間，個肚突然咕咕叫。入面係咪住咗一隻小怪獸呢？","還未到吃飯時間，肚子突然咕咕叫。裡面是不是住了一隻小怪獸？","It is not mealtime yet, but your tummy suddenly rumbles. Is a little monster living inside?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["近啲睇，個胃同腸好似軟軟嘅袋同彎彎嘅路，入面有空氣同水。","靠近看，胃和腸子好像軟軟的袋子和彎彎的路，裡面有空氣和水。","Look closer. Your stomach and intestines are like a soft bag and a winding road, with air and liquid inside."]},{"label":["諗一諗","想一想","Think"],"text":["肚餓嗰陣，佢哋會郁嚟郁去準備接收食物，空氣同水一齊郁，就有咕咕聲。","肚子餓的時候，它們會動來動去，準備接收食物。空氣和水一起動，便有咕咕聲。","When you are hungry, they squeeze and move to get ready for food. The air and liquid moving together make the rumbling sound."]},{"label":["明白喇","明白了","Now I see!"],"text":["原來咕咕聲係身體提你：係時候食啲嘢喇！","原來咕咕聲是身體提醒你：是時候吃一點東西了！","That rumble is your body reminding you: it is time to eat something!"]}],"safety":null,"words":[{"ch":"肚","en":"tummy","jyutping":"tou5","pinyin":"dù"},{"ch":"餓","en":"hungry","jyutping":"ngo6","pinyin":"è"},{"ch":"食","en":"eat","jyutping":"sik6","pinyin":"shí"},{"ch":"氣","en":"air","jyutping":"hei3","pinyin":"qì"}],"quiz":{"q":["肚餓咕咕叫，係咩喺入面郁？","肚子餓咕咕叫，是什麼在裡面動？","What moves inside when a hungry tummy rumbles?"],"options":[["一隻小怪獸","一隻小怪獸","A little monster"],["空氣同水","空氣和水","Air and liquid"],["一架小巴士","一輛小巴士","A little bus"]],"answer":1},"talk":["你肚餓嗰陣，最想食咩？","你肚子餓的時候，最想吃什麼？","What do you most want to eat when you are hungry?"]},{"id":"yawn","cat":"body","title":["點解會打喊露？","為什麼會打呵欠？","Why do we yawn?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["眼皮好重，個口慢慢張大——打咗個大喊露。點解會咁呢？","眼皮很重，嘴巴慢慢張大——打了一個大呵欠。為什麼會這樣？","Your eyelids feel heavy and your mouth opens wide — a big yawn! Why does that happen?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["攰、想瞓，或者啱啱瞓醒嗰陣，我哋都成日打喊露。","疲倦、想睡覺，或者剛睡醒的時候，我們都常常打呵欠。","We often yawn when we are tired, sleepy, or have just woken up."]},{"label":["諗一諗","想一想","Think"],"text":["科學家仲研究緊打喊露真正嘅原因，未有一個肯定嘅答案。見到人打喊露，我哋又會跟住打，好得意。","科學家還在研究打呵欠真正的原因，未有一個肯定的答案。看見別人打呵欠，我們又會跟著打，很有趣。","Scientists are still studying exactly why we yawn, and there is no certain answer yet. Seeing someone else yawn can make us yawn too!"]},{"label":["明白喇","明白了","Now I see!"],"text":["打喊露可能係身體話俾你知：我攰喇，想休息。","打呵欠可能是身體告訴你：我疲倦了，想休息。","A yawn may be your body telling you: I am tired and I want to rest."]}],"safety":null,"words":[{"ch":"口","en":"mouth","jyutping":"hau2","pinyin":"kǒu"},{"ch":"眼","en":"eye","jyutping":"ngaan5","pinyin":"yǎn"},{"ch":"累","en":"tired","jyutping":"leoi6","pinyin":"lèi"},{"ch":"睡","en":"sleep","jyutping":"seoi6","pinyin":"shuì"}],"quiz":{"q":["科學家知唔知打喊露肯定嘅原因？","科學家知不知道打呵欠肯定的原因？","Do scientists know for certain why we yawn?"],"options":[["仲研究緊，未有肯定答案","還在研究，未有肯定答案","They are still studying it"],["因為鞋太細","因為鞋子太小","Because our shoes are too small"],["因為月亮叫我哋打","因為月亮叫我們打","Because the moon tells us to"]],"answer":0},"talk":["你見到人打喊露，會唔會跟住打？","你看見別人打呵欠，會不會跟著打？","When you see someone yawn, do you yawn too?"]},{"id":"sweat","cat":"body","title":["點解會出汗？","為什麼會出汗？","Why do we sweat?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["跑完一圈，額頭同背脊都濕濕哋。點解身體會出汗呢？","跑完一圈，額頭和背部都濕濕的。為什麼身體會出汗？","After running around, your forehead and back feel wet. Why does your body sweat?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["近啲睇，皮膚上面有好多好細嘅小孔，汗就係由嗰度走出嚟。","靠近看，皮膚上面有很多很小的小孔，汗就是從那裡出來的。","Look closer. Your skin has many tiny holes, and sweat comes out through them."]},{"label":["諗一諗","想一想","Think"],"text":["身體太熱嗰陣會出汗。汗喺皮膚上面慢慢乾，就幫身體涼返落嚟。","身體太熱的時候會出汗。汗在皮膚上面慢慢變乾，便幫助身體涼下來。","When your body gets too hot, it sweats. As the sweat dries on your skin, it helps your body cool down."]},{"label":["明白喇","明白了","Now I see!"],"text":["出汗係身體自己嘅冷氣。記得飲返水，補返失去嘅水份。","出汗是身體自己的冷氣。記得喝水，補回失去的水分。","Sweating is your body's own cooling system. Remember to drink water to replace what you lost."]}],"safety":["天氣熱或者做完運動，記得飲水同去陰涼地方休息。","天氣熱或者做完運動，記得喝水和到陰涼的地方休息。","When it is hot or after exercise, drink water and rest in a shady place."],"words":[{"ch":"汗","en":"sweat","jyutping":"hon6","pinyin":"hàn"},{"ch":"水","en":"water","jyutping":"seoi2","pinyin":"shuǐ"},{"ch":"熱","en":"hot","jyutping":"jit6","pinyin":"rè"},{"ch":"跑","en":"run","jyutping":"paau2","pinyin":"pǎo"}],"quiz":{"q":["出汗對身體有咩幫助？","出汗對身體有什麼幫助？","How does sweating help your body?"],"options":[["幫身體涼返落嚟","幫助身體涼下來","It helps your body cool down"],["令頭髮長快啲","讓頭髮長得快一點","It makes hair grow faster"],["令鞋變乾淨","讓鞋子變乾淨","It cleans your shoes"]],"answer":0},"talk":["你做完運動，最鍾意飲咩？","你做完運動，最喜歡喝什麼？","What do you like to drink after exercise?"]},{"id":"heartbeat","cat":"body","title":["心點解會跳？","心為什麼會跳？","Why does your heart beat?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["將手放喺心口，卜卜、卜卜。個心點解不停跳呢？","把手放在胸口，撲通、撲通。心為什麼不停跳？","Put your hand on your chest: thump, thump. Why does your heart keep beating?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["個心係一舊好有力嘅肌肉，大約有你拳頭咁大，住喺心口入面。","心是一塊很有力量的肌肉，大約有你的拳頭那麼大，住在胸口裡面。","Your heart is a strong muscle about the size of your fist, inside your chest."]},{"label":["諗一諗","想一想","Think"],"text":["佢每跳一下，就將血液推去全身。血液帶住氧氣同營養，去到手指、腳趾同個腦。","它每跳一下，便把血液推到全身。血液帶著氧氣和營養，到手指、腳趾和大腦。","With every beat, it pushes blood all around your body. The blood carries oxygen and nutrients to your fingers, toes and brain."]},{"label":["明白喇","明白了","Now I see!"],"text":["跑步嗰陣身體要多啲氧氣，個心就會跳快啲；休息嗰陣又會慢返。","跑步的時候身體需要多一點氧氣，心便會跳得快一點；休息的時候又會慢下來。","When you run, your body needs more oxygen, so your heart beats faster. When you rest, it slows down again."]}],"safety":null,"words":[{"ch":"心","en":"heart","jyutping":"sam1","pinyin":"xīn"},{"ch":"跳","en":"beat / jump","jyutping":"tiu3","pinyin":"tiào"},{"ch":"血","en":"blood","jyutping":"hyut3","pinyin":"xuè"},{"ch":"力","en":"strength","jyutping":"lik6","pinyin":"lì"}],"quiz":{"q":["個心跳嗰陣，將咩推去全身？","心跳的時候，把什麼推到全身？","What does your heart push around your body?"],"options":[["星星","星星","Stars"],["血液","血液","Blood"],["牛奶","牛奶","Milk"]],"answer":1},"talk":["你跑完步，個心跳成點？","你跑完步，心跳得怎樣？","How does your heart feel after you run?"]},{"id":"blink","cat":"body","title":["點解要眨眼？","為什麼要眨眼？","Why do we blink?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["你有冇留意，眼皮成日自己合埋又打開？我哋點解要眨眼呢？","你有沒有留意，眼皮常常自己合上又打開？我們為什麼要眨眼？","Have you noticed your eyelids closing and opening all by themselves? Why do we blink?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["對眼表面要濕濕哋先舒服，乾咗就會唔舒服。","眼睛表面要濕濕的才舒服，乾了便會不舒服。","The surface of your eyes needs to stay moist to feel comfortable. Dry eyes do not feel good."]},{"label":["諗一諗","想一想","Think"],"text":["每眨一下，眼皮就將一層薄薄嘅淚水掃勻，滋潤對眼，又掃走細細嘅灰塵。","每眨一下，眼皮便把一層薄薄的淚水掃勻，滋潤眼睛，又掃走小小的灰塵。","Each blink spreads a thin layer of tears over your eyes, keeping them moist and sweeping away tiny dust."]},{"label":["明白喇","明白了","Now I see!"],"text":["眨眼仲好似一道快快閂埋嘅門，保護對眼。","眨眼還好像一道快速關上的門，保護眼睛。","Blinking is also like a door that closes quickly to protect your eyes."]}],"safety":null,"words":[{"ch":"眼","en":"eye","jyutping":"ngaan5","pinyin":"yǎn"},{"ch":"眨","en":"blink","jyutping":"zaap3","pinyin":"zhǎ"},{"ch":"淚","en":"tears","jyutping":"leoi6","pinyin":"lèi"},{"ch":"光","en":"light","jyutping":"gwong1","pinyin":"guāng"}],"quiz":{"q":["眨眼會將咩掃勻喺對眼上面？","眨眼會把什麼掃勻在眼睛上面？","What does blinking spread over your eyes?"],"options":[["一層薄薄嘅淚水","一層薄薄的淚水","A thin layer of tears"],["沙","沙","Sand"],["顏料","顏料","Paint"]],"answer":0},"talk":["有風吹埋嚟嗰陣，你對眼會點？","有風吹來的時候，你的眼睛會怎樣？","What do your eyes do when wind blows toward you?"]},{"id":"hairnails","cat":"body","title":["頭髮同指甲點解會長？","頭髮和指甲為什麼會長？","Why do hair and nails grow?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["剪完頭髮同指甲，過一陣又長返。佢哋點解會不停長呢？","剪完頭髮和指甲，過一會兒又長回來。它們為什麼會不停長？","After a haircut and nail trim, they grow back again. Why do they keep growing?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["頭髮由頭皮下面嘅根部生出嚟，指甲就由指甲根部慢慢推前。","頭髮從頭皮下面的根部長出來，指甲則從指甲根部慢慢向前推。","Hair grows from roots under your scalp, and nails slowly push forward from their roots."]},{"label":["諗一諗","想一想","Think"],"text":["身體不停造新嘅頭髮同指甲，舊嘅就俾新嘅推到越嚟越長。","身體不停製造新的頭髮和指甲，舊的便被新的推得越來越長。","Your body keeps making new hair and nails, and the new parts push the older parts longer and longer."]},{"label":["明白喇","明白了","Now I see!"],"text":["剪頭髮同指甲唔痛，因為剪走嗰部分冇感覺神經。記得請大人幫手剪。","剪頭髮和指甲不痛，因為剪走的部分沒有感覺神經。記得請大人幫忙剪。","Cutting hair and nails does not hurt, because the parts we trim have no feeling nerves. Always ask a grown-up to help."]}],"safety":["剪指甲要請大人幫手，唔好自己攞較剪。","剪指甲要請大人幫忙，不要自己拿剪刀。","Ask a grown-up to trim your nails. Do not use scissors by yourself."],"words":[{"ch":"髮","en":"hair","jyutping":"faat3","pinyin":"fǎ"},{"ch":"甲","en":"nail","jyutping":"gaap3","pinyin":"jiǎ"},{"ch":"長","en":"grow","jyutping":"zoeng2","pinyin":"zhǎng"},{"ch":"剪","en":"cut / trim","jyutping":"zin2","pinyin":"jiǎn"}],"quiz":{"q":["頭髮由邊度生出嚟？","頭髮從哪裡長出來？","Where does hair grow from?"],"options":[["髮尾","髮尾","The ends of the hair"],["根部","根部","The roots"],["帽入面","帽子裡面","Inside a hat"]],"answer":1},"talk":["你鍾意咩髮型？","你喜歡什麼髮型？","What hairstyle do you like?"]},{"id":"digestion","cat":"body","title":["食咗嘅嘢去咗邊？","吃下的東西去了哪裡？","Where does food go?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["食完一碗飯，啲飯去咗邊呢？佢哋喺身體入面去咗一個長長嘅旅程。","吃完一碗飯，飯去了哪裡？它們在身體裡面走了一段長長的旅程。","After you eat a bowl of rice, where does it go? It takes a long journey through your body."]},{"label":["近啲睇","靠近看","Look closer"],"text":["牙齒先咬碎食物，跟住食物落到個胃，俾個胃攪成軟軟嘅糊。","牙齒先咬碎食物，接著食物落到胃，被胃攪成軟軟的糊。","Your teeth chew the food first. Then it goes to your stomach, which churns it into a soft mush."]},{"label":["諗一諗","想一想","Think"],"text":["之後食物慢慢行過長長嘅腸。身體攞走有用嘅營養同水，俾你力氣成長。","之後食物慢慢走過長長的腸子。身體取走有用的營養和水，給你力氣成長。","Next, the food slowly travels through your long intestines. Your body takes the useful nutrients and water to help you grow."]},{"label":["明白喇","明白了","Now I see!"],"text":["身體唔需要嘅部分，就變成便便，喺廁所離開身體。咁就完成旅程喇。","身體不需要的部分，便變成便便，在廁所離開身體。這樣便完成旅程了。","The parts your body does not need become poop and leave your body in the toilet. Journey complete!"]}],"safety":["食嘢之前同去完廁所之後，記得洗手。","吃東西之前和去完廁所之後，記得洗手。","Wash your hands before eating and after using the toilet."],"words":[{"ch":"食","en":"eat","jyutping":"sik6","pinyin":"shí"},{"ch":"肚","en":"tummy","jyutping":"tou5","pinyin":"dù"},{"ch":"水","en":"water","jyutping":"seoi2","pinyin":"shuǐ"},{"ch":"廁","en":"toilet","jyutping":"ci3","pinyin":"cè"}],"quiz":{"q":["身體喺腸入面攞走咩？","身體在腸子裡面取走什麼？","What does your body take from food in the intestines?"],"options":[["有用嘅營養同水","有用的營養和水","Useful nutrients and water"],["星星","星星","Stars"],["玩具","玩具","Toys"]],"answer":0},"talk":["你最鍾意食咩俾身體力氣嘅食物？","你最喜歡吃什麼給身體力氣的食物？","What food that gives your body energy do you like best?"]},{"id":"dreams","cat":"body","title":["點解會發夢？","為什麼會做夢？","Why do we dream?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["瞓著嗰陣，你可能飛過彩虹，或者同小貓一齊玩。點解會發夢呢？","睡著的時候，你可能飛過彩虹，或者和小貓一起玩。為什麼會做夢？","While you sleep, you might fly over a rainbow or play with a kitten. Why do we dream?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["瞓覺嗰陣，個腦唔係完全停低。有一啲時間，佢仲好活躍。","睡覺的時候，大腦不是完全停下來。有一段時間，它還很活躍。","When you sleep, your brain does not switch off completely. At times, it is still very active."]},{"label":["諗一諗","想一想","Think"],"text":["科學家未完全知道點解會發夢。夢入面成日有我哋見過嘅人、地方同意想不到嘅事。","科學家未完全知道為什麼會做夢。夢裡常常有我們見過的人、地方和意想不到的事。","Scientists do not fully know why we dream. Dreams often mix people and places we know with surprising things."]},{"label":["明白喇","明白了","Now I see!"],"text":["有啲夢開心，有啲夢古怪。醒返嗰陣，你仲記唔記得發過咩夢？","有些夢開心，有些夢古怪。醒來的時候，你還記不記得做過什麼夢？","Some dreams are happy and some are strange. When you wake up, can you remember your dream?"]}],"safety":null,"words":[{"ch":"夢","en":"dream","jyutping":"mung6","pinyin":"mèng"},{"ch":"夜","en":"night","jyutping":"je6","pinyin":"yè"},{"ch":"想","en":"think / imagine","jyutping":"soeng2","pinyin":"xiǎng"},{"ch":"睡","en":"sleep","jyutping":"seoi6","pinyin":"shuì"}],"quiz":{"q":["科學家係咪已經完全知道點解會發夢？","科學家是不是已經完全知道為什麼會做夢？","Do scientists fully know why we dream?"],"options":[["係，乜都知晒","是，什麼都知道","Yes, everything"],["未完全知道","未完全知道","Not fully yet"],["因為月亮寫故事","因為月亮寫故事","Because the moon writes stories"]],"answer":1},"talk":["你記得最得意嘅一個夢係點嘅？","你記得最有趣的一個夢是怎樣的？","What is the funniest dream you remember?"]},{"id":"butterfly","cat":"animals","title":["毛蟲點變蝴蝶？","毛蟲怎樣變成蝴蝶？","How does a caterpillar become a butterfly?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["一條毛蟲喺葉上面慢慢爬，食咗好多葉。佢真係會變蝴蝶咩？","一條毛蟲在葉子上慢慢爬，吃了很多葉子。牠真的會變成蝴蝶嗎？","A caterpillar creeps along a leaf, eating and eating. Can it really become a butterfly?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["毛蟲長大之後，會停低，變成一個蛹，靜靜咁掛喺樹枝上面。","毛蟲長大之後，會停下來，變成一個蛹，靜靜掛在樹枝上。","When the caterpillar is grown, it stops and becomes a chrysalis, hanging quietly from a twig."]},{"label":["諗一諗","想一想","Think"],"text":["蛹入面，身體慢慢改變，長出翅膀同長長嘅腳。","蛹裡面，身體慢慢改變，長出翅膀和長長的腳。","Inside the chrysalis, its body slowly changes and grows wings and long legs."]},{"label":["明白喇","明白了","Now I see!"],"text":["有一日，蛹裂開，一隻蝴蝶出嚟，翅膀乾咗就飛去花度。","有一天，蛹裂開，一隻蝴蝶出來，翅膀乾了便飛到花那裡。","One day the chrysalis opens and a butterfly comes out. When its wings are dry, it flies to the flowers."]}],"safety":["見到毛蟲、蛹或者蝴蝶，靜靜睇就好，唔好捉住佢哋。","看到毛蟲、蛹或蝴蝶，靜靜看就好，不要捉住牠們。","If you see a caterpillar, chrysalis or butterfly, watch quietly and do not grab it."],"words":[{"ch":"蝶","en":"butterfly","jyutping":"dip6","pinyin":"dié"},{"ch":"蟲","en":"insect","jyutping":"cung4","pinyin":"chóng"},{"ch":"葉","en":"leaf","jyutping":"jip6","pinyin":"yè"},{"ch":"花","en":"flower","jyutping":"faa1","pinyin":"huā"}],"quiz":{"q":["毛蟲變蝴蝶之前，會先變成咩？","毛蟲變成蝴蝶之前，會先變成什麼？","What does a caterpillar become before it is a butterfly?"],"options":[["一隻雀","一隻鳥","A bird"],["一個蛹","一個蛹","A chrysalis"],["一條魚","一條魚","A fish"]],"answer":1},"talk":["如果你有翅膀，你最想飛去邊度睇？","如果你有翅膀，你最想飛到哪裡看？","If you had wings, where would you most like to fly?"]},{"id":"bear","cat":"animals","title":["熊點解要冬眠？","熊為什麼要冬眠？","Why do bears hibernate?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["冬天落大雪，熊走入洞入面，好耐都唔出嚟。佢做緊咩呢？","冬天下大雪，熊走進洞裡，很久都不出來。牠在做什麼？","Snow falls in winter, and a bear goes into its den for a long, long time. What is it doing?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["秋天嗰陣，熊食好多嘢，身體儲起厚厚嘅脂肪。","秋天的時候，熊吃很多東西，身體儲存厚厚的脂肪。","In autumn, the bear eats a lot and stores thick fat in its body."]},{"label":["諗一諗","想一想","Think"],"text":["冬天食物少，熊就瞓好多，心跳慢啲。有時佢會醒一陣，但好少活動，多數唔食嘢。","冬天食物少，熊便睡很多，心跳慢一點。有時牠會醒一會兒，但很少活動，多數不吃東西。","Food is hard to find in winter, so the bear sleeps a lot and its heart beats more slowly. It may wake for a little while, but it moves very little and usually does not eat."]},{"label":["明白喇","明白了","Now I see!"],"text":["春天到，雪溶咗，熊就出嚟搵新鮮食物。","春天到了，雪融化了，熊便出來尋找新鮮食物。","When spring comes and the snow melts, the bear comes out to find fresh food."]}],"safety":["見到熊要離遠啲，唔好行近，話俾大人知。","看到熊要離遠一點，不要走近，告訴大人。","If you see a bear, stay far away, do not go closer, and tell a grown-up."],"words":[{"ch":"熊","en":"bear","jyutping":"hung4","pinyin":"xióng"},{"ch":"冬","en":"winter","jyutping":"dung1","pinyin":"dōng"},{"ch":"雪","en":"snow","jyutping":"syut3","pinyin":"xuě"},{"ch":"洞","en":"den","jyutping":"dung6","pinyin":"dòng"}],"quiz":{"q":["熊冬眠之前，秋天會做咩？","熊冬眠之前，秋天會做什麼？","What does a bear do in autumn before hibernating?"],"options":[["學游水","學游泳","Learns to swim"],["起一間屋","蓋一間房子","Builds a house"],["食好多嘢儲起脂肪","吃很多東西儲存脂肪","Eats a lot and stores fat"]],"answer":2},"talk":["冬天你最鍾意喺屋企邊個暖笠笠嘅角落休息？","冬天你最喜歡在家中哪個溫暖的角落休息？","In winter, which cosy corner at home do you like best?"]},{"id":"geese","cat":"animals","title":["大雁點解排隊飛？","大雁為什麼排隊飛？","Why do geese fly in a line?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["天上面有一隊大雁，排成一個尖尖嘅形狀飛。點解唔各有各飛呢？","天上有一隊大雁，排成一個尖尖的形狀飛。為什麼不各自飛？","A flock of geese flies across the sky in a pointed shape. Why don't they each fly alone?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["前面隻雁拍翅膀，會令空氣郁動，後面嘅雁飛起嚟省力啲。","前面的雁拍翅膀，會讓空氣流動，後面的雁飛起來省力一點。","When the goose in front flaps its wings, it moves the air in a way that helps the geese behind."]},{"label":["諗一諗","想一想","Think"],"text":["排成咁嘅隊，成隊雁都飛得輕鬆啲。最前嗰隻攰咗，就會換另一隻領頭。","排成這樣的隊伍，整隊雁都飛得輕鬆一點。最前那隻累了，便會換另一隻領頭。","Flying in this shape saves energy for the whole flock. When the leader gets tired, another goose takes a turn in front."]},{"label":["明白喇","明白了","Now I see!"],"text":["秋天同春天，大雁就咁一隊飛好遠嘅路，去啱佢哋生活嘅地方。","秋天和春天，大雁就這樣一隊飛很遠的路，去適合牠們生活的地方。","In autumn and spring, geese travel a long way together to places where they can live well."]}],"safety":null,"words":[{"ch":"雁","en":"goose","jyutping":"ngaan6","pinyin":"yàn"},{"ch":"飛","en":"fly","jyutping":"fei1","pinyin":"fēi"},{"ch":"天","en":"sky","jyutping":"tin1","pinyin":"tiān"},{"ch":"隊","en":"team","jyutping":"deoi2/deoi6","pinyin":"duì"}],"quiz":{"q":["大雁排隊飛有咩好處？","大雁排隊飛有什麼好處？","How does flying in formation help geese?"],"options":[["飛得省力啲","飛得省力一點","It saves energy"],["翅膀變色","翅膀變色","Their wings change colour"],["唔使拍翅膀","不用拍翅膀","They never flap their wings"]],"answer":0},"talk":["你同朋友一齊做咩事，會覺得容易啲？","你和朋友一起做什麼事，會覺得容易一點？","What feels easier when you do it with a friend?"]},{"id":"beaver","cat":"animals","title":["海狸點解起水壩？","海狸為什麼築水壩？","Why do beavers build dams?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["河邊有一堆樹枝同泥，好似一幅牆咁擋住啲水。邊個起嘅呢？","河邊有一堆樹枝和泥，像一面牆那樣擋住水。是誰築的？","Branches and mud form a wall across the stream, holding back the water. Who built it?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["係海狸！佢用大牙咬斷樹枝，再用泥同石頭一層層砌起水壩。","是海狸！牠用大牙咬斷樹枝，再用泥和石頭一層層築起水壩。","A beaver did! It gnaws branches with its big teeth, then builds a dam with mud and stones."]},{"label":["諗一諗","想一想","Think"],"text":["水壩令水流慢啲、水深啲，變成一個平靜嘅池塘。","水壩讓水流慢一點、水深一點，變成一個平靜的池塘。","The dam slows the water and makes it deeper, forming a calm pond."]},{"label":["明白喇","明白了","Now I see!"],"text":["海狸嘅屋入口喺水下面，敵人好難入到去，屋企就安全好多。","海狸的家入口在水下面，敵人很難進去，家裡便安全很多。","The entrance to the beaver's lodge is under the water, so enemies cannot easily get in."]}],"safety":null,"words":[{"ch":"壩","en":"dam","jyutping":"baa3","pinyin":"bà"},{"ch":"水","en":"water","jyutping":"seoi2","pinyin":"shuǐ"},{"ch":"木","en":"wood","jyutping":"muk6","pinyin":"mù"},{"ch":"河","en":"river","jyutping":"ho4","pinyin":"hé"}],"quiz":{"q":["海狸嘅屋入口喺邊度？","海狸的家入口在哪裡？","Where is the entrance to a beaver's lodge?"],"options":[["樹頂","樹頂","At the top of a tree"],["水下面","水下面","Under the water"],["山上面","山上面","On top of a mountain"]],"answer":1},"talk":["如果你起一間小屋，你會用咩材料？","如果你蓋一間小屋，你會用什麼材料？","If you built a little house, what would you use?"]},{"id":"birdfly","cat":"animals","title":["雀仔點飛？","小鳥怎樣飛？","How do birds fly?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["雀仔喺樹枝上面拍兩下翼，就飛上天空。佢點做到呢？","小鳥在樹枝上拍兩下翅膀，便飛上天空。牠怎樣做到？","A little bird flaps its wings on a branch and rises into the sky. How does it do that?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["近啲睇，雀仔對翼有好多羽毛，又輕又闊，好似兩把扇。","靠近看，小鳥的翅膀有很多羽毛，又輕又寬，好像兩把扇子。","Look closer. A bird's wings are covered in feathers. They are light and wide, like two fans."]},{"label":["諗一諗","想一想","Think"],"text":["雀仔用力拍翼，將空氣向下推，空氣就會將佢托起。","小鳥用力拍翅膀，把空氣向下推，空氣便會把牠托起。","When a bird flaps hard, it pushes air down, and the air lifts the bird up."]},{"label":["明白喇","明白了","Now I see!"],"text":["飛到高處，雀仔可以張開對翼，乘住空氣滑行一陣。","飛到高處，小鳥可以張開翅膀，乘著空氣滑行一會兒。","High in the sky, a bird can spread its wings and glide on the air for a while."]}],"safety":null,"words":[{"ch":"鳥","en":"bird","jyutping":"niu5","pinyin":"niǎo"},{"ch":"羽","en":"feather","jyutping":"jyu5","pinyin":"yǔ"},{"ch":"翅","en":"wing","jyutping":"ci3","pinyin":"chì"},{"ch":"天","en":"sky","jyutping":"tin1","pinyin":"tiān"}],"quiz":{"q":["雀仔拍翼嗰陣，咩將佢托起？","小鳥拍翅膀的時候，什麼把牠托起？","What lifts a bird when it flaps?"],"options":[["空氣","空氣","Air"],["樹葉","樹葉","Leaves"],["雲入面嘅繩","雲裡的繩子","Strings in the clouds"]],"answer":0},"talk":["你張開雙手扮雀仔嗰陣，想飛去邊度？","你張開雙手扮小鳥的時候，想飛到哪裡？","If you spread your arms like a bird, where would you fly?"]},{"id":"fish","cat":"animals","title":["魚點喺水入面呼吸？","魚在水裡怎樣呼吸？","How do fish breathe in water?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["魚成日喺水入面游，唔使浮上嚟吸氣。佢點呼吸呢？","魚整天在水裡游，不用浮上來吸氣。牠怎樣呼吸？","A fish swims in the water all day without coming up for air. How does it breathe?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["水入面其實溶咗好細好細嘅氧氣，細到我哋睇唔到。","水裡其實溶解了很小很小的氧氣，小得我們看不見。","Water actually holds tiny, tiny bits of oxygen, far too small for us to see."]},{"label":["諗一諗","想一想","Think"],"text":["魚張開口吞水，水流過頭兩邊嘅鰓，鰓就攞走水入面嘅氧氣。","魚張開嘴吞水，水流過頭兩邊的鰓，鰓便取走水裡的氧氣。","A fish takes water into its mouth. The water flows over the gills on both sides of its head, and the gills take in the oxygen."]},{"label":["明白喇","明白了","Now I see!"],"text":["水再由鰓蓋邊流返出嚟，魚就可以繼續開心咁游。","水再從鰓蓋邊流出來，魚便可以繼續開心地游。","The water flows back out past the gill covers, and the fish can keep swimming happily."]}],"safety":null,"words":[{"ch":"魚","en":"fish","jyutping":"jyu4","pinyin":"yú"},{"ch":"水","en":"water","jyutping":"seoi2","pinyin":"shuǐ"},{"ch":"鰓","en":"gills","jyutping":"soi1","pinyin":"sāi"},{"ch":"口","en":"mouth","jyutping":"hau2","pinyin":"kǒu"}],"quiz":{"q":["魚用咩攞水入面嘅氧氣？","魚用什麼取水裡的氧氣？","What does a fish use to take oxygen from water?"],"options":[["尾巴","尾巴","Its tail"],["鰓","鰓","Its gills"],["眼睛","眼睛","Its eyes"]],"answer":1},"talk":["你喺湖邊或者水族館見過咩魚？","你在湖邊或水族館見過什麼魚？","What fish have you seen at a lake or an aquarium?"]},{"id":"spider","cat":"animals","title":["蜘蛛點織網？","蜘蛛怎樣織網？","How does a spider make a web?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["樹枝之間有一張閃閃下嘅網。咁細隻蜘蛛，點織到咁大張網？","樹枝之間有一張閃閃發亮的網。這麼小的蜘蛛，怎樣織出這麼大的網？","A shining web hangs between the branches. How can such a small spider make a web so big?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["蜘蛛身體入面可以整出幼幼嘅絲，絲由身體後面慢慢拉出嚟。","蜘蛛身體裡可以做出細細的絲，絲從身體後面慢慢拉出來。","A spider's body can make very fine silk, which is slowly drawn out from the back of its body."]},{"label":["諗一諗","想一想","Think"],"text":["佢先拉幾條長線做外框，再織一圈又一圈，慢慢變成一張網。","牠先拉幾條長線做外框，再織一圈又一圈，慢慢變成一張網。","First it stretches long lines for the frame, then it weaves round and round until a web takes shape."]},{"label":["明白喇","明白了","Now I see!"],"text":["織好之後，蜘蛛靜靜等細蟲飛埋嚟。張網係佢嘅屋企同餐枱。","織好之後，蜘蛛靜靜等待小蟲飛過來。網是牠的家和餐桌。","When the web is ready, the spider waits quietly for small insects. The web is its home and its table."]}],"safety":["遠遠睇蜘蛛網就好喇，唔好用手掂。","遠遠地看蜘蛛網就好了，不要用手碰。","Enjoy a spider web from a distance, and do not touch it."],"words":[{"ch":"蜘","en":"spider (first character)","jyutping":"zi1","pinyin":"zhī"},{"ch":"蛛","en":"spider (second character)","jyutping":"zyu1","pinyin":"zhū"},{"ch":"網","en":"web","jyutping":"mong5","pinyin":"wǎng"},{"ch":"絲","en":"silk","jyutping":"si1","pinyin":"sī"}],"quiz":{"q":["蜘蛛用咩織網？","蜘蛛用什麼織網？","What does a spider use to make its web?"],"options":[["毛冷","毛線","Wool"],["樹枝","樹枝","Twigs"],["自己身體整嘅絲","自己身體做的絲","Silk made by its own body"]],"answer":2},"talk":["你喺邊度見過蜘蛛網？朝早嘅網有冇水珠？","你在哪裡見過蜘蛛網？早上的網有沒有水珠？","Where have you seen a spider web? Did it hold dewdrops in the morning?"]},{"id":"squirrel","cat":"animals","title":["松鼠點解收埋堅果？","松鼠為什麼藏起堅果？","Why do squirrels hide nuts?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["秋天，松鼠捧住一粒堅果跑嚟跑去，又喺泥入面掘窿。佢做咩呢？","秋天，松鼠捧著一粒堅果跑來跑去，又在泥裡挖洞。牠在做什麼？","In autumn, a squirrel runs about with a nut and digs a hole in the soil. What is it doing?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["秋天有好多堅果，松鼠食唔晒，就將一部分埋喺唔同地方。","秋天有很多堅果，松鼠吃不完，便把一部分埋在不同的地方。","Autumn brings more nuts than a squirrel can eat, so it buries some in different places."]},{"label":["諗一諗","想一想","Think"],"text":["冬天落雪，食物好難搵。松鼠記得好多收埋食物嘅地方，就可以掘返出嚟食。","冬天降雪，食物很難找。松鼠記得很多藏食物的地方，便可以挖出來吃。","In snowy winter, food is hard to find. The squirrel remembers many of its hiding places and digs the nuts up to eat."]},{"label":["明白喇","明白了","Now I see!"],"text":["有啲堅果冇俾人搵返，春天仲可能生出一棵新樹添。","有些堅果沒有被找回，春天還可能長出一棵新樹。","Some nuts are never found again, and in spring one may even grow into a new tree."]}],"safety":["松鼠係野生動物，遠遠睇就好，唔好餵佢哋。","松鼠是野生動物，遠遠地看就好，不要餵牠們。","Squirrels are wild animals. Watch them from a distance and do not feed them."],"words":[{"ch":"松","en":"pine","jyutping":"cung4","pinyin":"sōng"},{"ch":"鼠","en":"squirrel / mouse","jyutping":"syu2","pinyin":"shǔ"},{"ch":"果","en":"nut / fruit","jyutping":"gwo2","pinyin":"guǒ"},{"ch":"冬","en":"winter","jyutping":"dung1","pinyin":"dōng"}],"quiz":{"q":["松鼠收埋堅果，係留返幾時食？","松鼠藏起堅果，是留待什麼時候吃？","When does a squirrel need its hidden nuts?"],"options":[["冬天","冬天","In winter"],["沖涼嗰陣","洗澡的時候","At bath time"],["瞓覺之前即刻","睡覺之前立刻","Right before bed"]],"answer":0},"talk":["如果你係松鼠，你會將堅果收喺邊度？","如果你是松鼠，你會把堅果藏在哪裡？","If you were a squirrel, where would you hide a nut?"]},{"id":"owl","cat":"animals","title":["貓頭鷹點解個頭轉到咁後？","貓頭鷹為什麼能把頭轉得那麼後？","Why can an owl turn its head so far?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["貓頭鷹企喺樹枝上面，個頭轉到望住後面。佢點做到呢？","貓頭鷹站在樹枝上，頭轉到望著後面。牠怎樣做到？","An owl sits on a branch with its head turned to look behind. How can it do that?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["貓頭鷹對眼好大，但係喺眼窩入面唔多郁得，唔可以好似我哋咁碌嚟碌去。","貓頭鷹的眼睛很大，可是在眼窩裡不太能動，不可以像我們那樣轉來轉去。","An owl's eyes are very big, but they hardly move in their sockets. They cannot roll around like ours."]},{"label":["諗一諗","想一想","Think"],"text":["想望第二邊，佢就要轉成個頭。佢條頸好靈活，個頭大約轉到二百七十度。","想望另一邊，牠便要轉整個頭。牠的脖子很靈活，頭大約可以轉二百七十度。","To look another way, it turns its whole head. Its neck is very flexible, and its head can turn about 270 degrees."]},{"label":["明白喇","明白了","Now I see!"],"text":["不過佢唔會轉足成個圈。轉得夠後，已經幫佢喺夜晚睇清周圍。","不過牠不會轉足一整圈。轉得夠後，已經幫助牠在夜晚看清周圍。","But it never turns in a full circle. Turning far is enough to help it see all around at night."]}],"safety":null,"words":[{"ch":"貓","en":"cat","jyutping":"maau1","pinyin":"māo"},{"ch":"頭","en":"head","jyutping":"tau4","pinyin":"tóu"},{"ch":"眼","en":"eye","jyutping":"ngaan5","pinyin":"yǎn"},{"ch":"夜","en":"night","jyutping":"je6","pinyin":"yè"}],"quiz":{"q":["貓頭鷹點解要轉成個頭？","貓頭鷹為什麼要轉整個頭？","Why does an owl turn its whole head?"],"options":[["因為佢冇頸","因為牠沒有脖子","Because it has no neck"],["因為對眼唔多郁得","因為眼睛不太能動","Because its eyes hardly move"],["因為佢想跳舞","因為牠想跳舞","Because it wants to dance"]],"answer":1},"talk":["你唔郁膊頭，個頭轉到幾遠？","你不動肩膀，頭可以轉多遠？","Without moving your shoulders, how far can you turn your head?"]},{"id":"seed","cat":"plants","title":["種子點發芽？","種子怎樣發芽？","How does a seed sprout?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["一粒細細嘅種子瞓喺泥入面，靜靜哋。佢點樣變成植物呢？","一粒小小的種子睡在泥土裡，靜靜的。它怎樣變成植物？","A tiny seed rests quietly in the soil. How can it become a plant?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["種子飲到水，天氣又唔太凍唔太熱，佢就會慢慢醒。","種子喝到水，天氣又不太冷不太熱，它便會慢慢醒來。","When the seed gets water and the temperature is just right, it slowly wakes up."]},{"label":["諗一諗","想一想","Think"],"text":["首先一條根向下生，捉實泥土同飲水；跟住嫩芽向上鑽出泥面。","首先一條根向下生長，抓緊泥土和喝水；接著嫩芽向上鑽出泥面。","First a root grows down to hold the soil and drink water. Then a shoot pushes up through the soil."]},{"label":["明白喇","明白了","Now I see!"],"text":["葉打開之後，就需要陽光，慢慢長高長大。","葉子打開之後，便需要陽光，慢慢長高長大。","Once its leaves open, the young plant needs sunlight to grow taller and stronger."]}],"safety":null,"words":[{"ch":"種","en":"seed","jyutping":"zung2","pinyin":"zhǒng"},{"ch":"芽","en":"sprout","jyutping":"ngaa4","pinyin":"yá"},{"ch":"土","en":"soil","jyutping":"tou2","pinyin":"tǔ"},{"ch":"光","en":"light","jyutping":"gwong1","pinyin":"guāng"}],"quiz":{"q":["種子發芽嗰陣，邊部分先向下生？","種子發芽的時候，哪部分先向下生長？","When a seed sprouts, what grows down first?"],"options":[["花","花","The flower"],["果實","果實","The fruit"],["根","根","The root"]],"answer":2},"talk":["你想睇住邊種植物慢慢長大？","你想看著哪種植物慢慢長大？","Which plant would you like to watch grow?"]},{"id":"maplesyrup","cat":"plants","title":["楓糖點嚟？","楓糖怎樣來？","Where does maple syrup come from?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["金黃色嘅楓糖淋喺班戟上面，甜甜哋。佢係邊度嚟嘅呢？","金黃色的楓糖淋在鬆餅上，甜甜的。它是從哪裡來的？","Golden maple syrup pours over pancakes, sweet and shiny. Where does it come from?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["冬末春初，楓樹入面嘅樹汁開始流動。原住民好耐以前已經懂得收集同使用楓樹汁。","冬末春初，楓樹裡的樹汁開始流動。原住民很久以前已經懂得收集和使用楓樹汁。","In late winter and early spring, sap begins to flow inside maple trees. Indigenous peoples have known how to collect and use maple sap for a very long time."]},{"label":["諗一諗","想一想","Think"],"text":["人們收集清清哋嘅樹汁，再慢慢煮，煮走好多水，樹汁就變濃變甜。","人們收集清清的樹汁，再慢慢煮，煮走很多水，樹汁便變濃變甜。","People collect the clear sap and boil it slowly. Much of the water boils away, and the sap becomes thick and sweet."]},{"label":["明白喇","明白了","Now I see!"],"text":["好多樹汁先煮到少少楓糖，所以每一啖都好珍貴。","很多樹汁才煮到一點點楓糖，所以每一口都很珍貴。","It takes a lot of sap to make a little syrup, so every taste is precious."]}],"safety":["煮樹汁嘅鍋好熱，只可以由大人處理，小朋友離遠啲睇。","煮樹汁的鍋很熱，只可以由大人處理，小朋友離遠一點看。","The pan for boiling sap is very hot. Only grown-ups may handle it, and children watch from far away."],"words":[{"ch":"楓","en":"maple","jyutping":"fung1","pinyin":"fēng"},{"ch":"糖","en":"sugar","jyutping":"tong4","pinyin":"táng"},{"ch":"樹","en":"tree","jyutping":"syu6","pinyin":"shù"},{"ch":"葉","en":"leaf","jyutping":"jip6","pinyin":"yè"}],"quiz":{"q":["楓糖係由咩煮濃嘅？","楓糖是由什麼煮濃的？","Maple syrup is made by boiling what?"],"options":[["楓樹汁","楓樹汁","Maple sap"],["牛奶","牛奶","Milk"],["雨水","雨水","Rainwater"]],"answer":0},"talk":["你鍾意將楓糖淋喺咩食物上面？","你喜歡把楓糖淋在什麼食物上？","What food do you like maple syrup on?"]},{"id":"leaf","cat":"plants","title":["葉點解綠色？","葉子為什麼是綠色的？","Why are leaves green?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["公園嘅樹葉一片片都係綠色。點解唔係藍色或者紫色呢？","公園的樹葉一片片都是綠色的。為什麼不是藍色或紫色？","The leaves in the park are all green. Why are they not blue or purple?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["葉入面有好多好細嘅綠色部分，叫做葉綠素，成塊葉就睇落綠色。","葉子裡有很多很小的綠色部分，叫做葉綠素，整片葉子便看來是綠色的。","A leaf holds many tiny green parts called chlorophyll, so the whole leaf looks green."]},{"label":["諗一諗","想一想","Think"],"text":["葉綠素會捉住陽光。植物用陽光、水同空氣，整自己嘅食物。","葉綠素會捉住陽光。植物用陽光、水和空氣，製造自己的食物。","Chlorophyll catches sunlight. The plant uses sunlight, water and air to make its own food."]},{"label":["明白喇","明白了","Now I see!"],"text":["有陽光同水，植物就可以慢慢長高，長出更多綠葉。","有陽光和水，植物便可以慢慢長高，長出更多綠葉。","With sunlight and water, the plant can slowly grow taller and grow more green leaves."]}],"safety":null,"words":[{"ch":"葉","en":"leaf","jyutping":"jip6","pinyin":"yè"},{"ch":"綠","en":"green","jyutping":"luk6","pinyin":"lǜ"},{"ch":"陽","en":"sun","jyutping":"joeng4","pinyin":"yáng"},{"ch":"光","en":"light","jyutping":"gwong1","pinyin":"guāng"}],"quiz":{"q":["葉入面咩令塊葉綠色？","葉子裡什麼使葉子成為綠色？","What makes a leaf green?"],"options":[["綠色顏料","綠色顏料","Green paint"],["綠色糖","綠色的糖","Green candy"],["葉綠素","葉綠素","Chlorophyll"]],"answer":2},"talk":["你喺公園見過咩形狀嘅葉？","你在公園見過什麼形狀的葉子？","What leaf shapes have you seen in the park?"]},{"id":"flower","cat":"plants","title":["花點解會開？","花為什麼會開？","Why do flowers open?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["花冧細細粒，過咗幾日，竟然開成一朵大花。點解呢？","花苞小小的，過了幾天，竟然開成一朵大花。為什麼？","A bud is small and closed, and a few days later it opens into a big flower. Why?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["花冧入面，花瓣一早摺好晒，好似一把未打開嘅遮。","花苞裡，花瓣早已摺好，好像一把未打開的傘。","Inside the bud, the petals are already folded up, like an umbrella that has not opened yet."]},{"label":["諗一諗","想一想","Think"],"text":["天氣暖啲，又有陽光同水，花瓣慢慢長大，就會一塊塊打開。","天氣暖一點，又有陽光和水，花瓣慢慢長大，便會一片片打開。","With warmer weather, sunlight and water, the petals grow and open one by one."]},{"label":["明白喇","明白了","Now I see!"],"text":["鮮豔嘅花會吸引蜜蜂嚟。蜜蜂帶走花粉，幫植物將來生種子。","鮮豔的花會吸引蜜蜂來。蜜蜂帶走花粉，幫助植物將來生種子。","Bright flowers invite bees to visit. Bees carry pollen away, helping the plant make seeds later."]}],"safety":["蜜蜂做緊嘢嗰陣，遠遠睇就好，唔好捉佢。","蜜蜂工作的時候，遠遠地看就好，不要捉牠。","When a bee is working, watch from a distance and do not catch it."],"words":[{"ch":"花","en":"flower","jyutping":"faa1","pinyin":"huā"},{"ch":"蜂","en":"bee","jyutping":"fung1","pinyin":"fēng"},{"ch":"粉","en":"pollen / powder","jyutping":"fan2","pinyin":"fěn"},{"ch":"春","en":"spring","jyutping":"ceon1","pinyin":"chūn"}],"quiz":{"q":["蜜蜂會由花度帶走咩？","蜜蜂會從花那裡帶走什麼？","What does a bee carry away from a flower?"],"options":[["花粉","花粉","Pollen"],["樹葉","樹葉","Leaves"],["水珠成樽","一整瓶水珠","A whole bottle of dewdrops"]],"answer":0},"talk":["你最鍾意咩顏色嘅花？喺邊度見過？","你最喜歡什麼顏色的花？在哪裡見過？","What colour of flower do you like best, and where did you see it?"]},{"id":"apple","cat":"plants","title":["蘋果切開點解變啡？","蘋果切開為什麼會變成啡色？","Why does a cut apple turn brown?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["蘋果啱啱切開嗰陣白雪雪，擺一陣就變啡。點解呢？","蘋果剛切開的時候白白的，放一會兒便變成啡色。為什麼？","A freshly cut apple is pale and white, but after a while it turns brown. Why?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["蘋果皮好似一件外套，包住入面嘅果肉，唔俾空氣掂到。","蘋果皮好像一件外套，包住裡面的果肉，不讓空氣碰到。","An apple's skin is like a coat. It wraps the flesh inside and keeps the air away."]},{"label":["諗一諗","想一想","Think"],"text":["切開之後，果肉入面嘅酵素掂到空氣入面嘅氧氣，慢慢就會變啡色。","果肉裏的酵素碰到空氣裏的氧氣，慢慢便會變成啡色。","Once cut, enzymes in the flesh meet the oxygen in the air and slowly turn brown."]},{"label":["明白喇","明白了","Now I see!"],"text":["想蘋果保持靚靚哋，切好就快啲食，或者請大人包好放入雪櫃。","想蘋果保持漂亮，切好便快點吃，或請大人包好放進冰箱。","To keep an apple looking nice, eat it soon after cutting, or ask a grown-up to wrap it and put it in the fridge."]}],"safety":["切蘋果要由大人做，小朋友唔好自己攞刀。","切蘋果要由大人做，小朋友不要自己拿刀。","A grown-up should cut the apple. Children should not pick up a knife."],"words":[{"ch":"蘋","en":"apple (first character)","jyutping":"ping4","pinyin":"píng"},{"ch":"果","en":"fruit","jyutping":"gwo2","pinyin":"guǒ"},{"ch":"切","en":"cut","jyutping":"cit3","pinyin":"qiē"},{"ch":"啡","en":"brown","jyutping":"fe1","pinyin":"fēi"}],"quiz":{"q":["蘋果切開之後，掂到咩會變啡？","蘋果切開之後，碰到什麼會變成啡色？","What makes a cut apple turn brown?"],"options":[["月光","月光","Moonlight"],["酵素同空氣入面嘅氧氣","酵素和空氣裏的氧氣","Enzymes and oxygen in the air"],["音樂","音樂","Music"]],"answer":1},"talk":["你鍾意食紅蘋果定青蘋果？","你喜歡吃紅蘋果還是青蘋果？","Do you like red apples or green apples?"]},{"id":"bread","cat":"plants","title":["麵包點解會發大？","麵包為什麼會發大？","Why does bread rise?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["一嚿細細嘅麵糰，焗完變成脹卜卜嘅麵包。點解會發大呢？","一小團麵糰，烤完變成脹脹的麵包。為什麼會發大？","A small lump of dough becomes a puffy loaf of bread. Why does it rise?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["麵糰入面加咗酵母。酵母係好細好細嘅生物，細到睇唔到。","麵糰裡加了酵母。酵母是很小很小的生物，小得看不見。","Yeast is mixed into the dough. Yeast is made of tiny, tiny living things, too small to see."]},{"label":["諗一諗","想一想","Think"],"text":["酵母食麵糰入面嘅食物，整出好多細氣泡，將麵糰慢慢撐大。","酵母吃麵糰裡的食物，做出很多小氣泡，把麵糰慢慢撐大。","The yeast feeds in the dough and makes many tiny bubbles of gas, slowly stretching the dough bigger."]},{"label":["明白喇","明白了","Now I see!"],"text":["大人將麵糰放入焗爐，熱力令麵包定形，入面留低好多細窿，鬆鬆軟軟。","大人把麵糰放進烤箱，熱力使麵包定形，裡面留下很多小洞，鬆鬆軟軟。","A grown-up puts the dough in the oven. The heat sets the loaf, leaving many tiny holes inside, soft and fluffy."]}],"safety":["焗爐好熱，只可以由大人用，小朋友要企遠啲。","烤箱很熱，只可以由大人用，小朋友要站遠一點。","The oven is very hot. Only a grown-up should use it, and children should stand back."],"words":[{"ch":"麵","en":"flour / noodles","jyutping":"min6","pinyin":"miàn"},{"ch":"包","en":"bun / bag","jyutping":"baau1","pinyin":"bāo"},{"ch":"粉","en":"flour / powder","jyutping":"fan2","pinyin":"fěn"},{"ch":"氣","en":"gas / air","jyutping":"hei3","pinyin":"qì"}],"quiz":{"q":["咩將麵糰撐大？","什麼把麵糰撐大？","What stretches the dough bigger?"],"options":[["風箏","風箏","A kite"],["雪","雪","Snow"],["酵母整嘅細氣泡","酵母做的小氣泡","Tiny bubbles made by yeast"]],"answer":2},"talk":["你最鍾意食咩麵包？入面有冇細窿？","你最喜歡吃什麼麵包？裡面有沒有小洞？","What bread do you like best? Does it have tiny holes inside?"]},{"id":"milk","cat":"plants","title":["牛奶點嚟？","牛奶從哪裡來？","Where does milk come from?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["雪櫃入面有一盒牛奶。佢最初係由邊度嚟嘅呢？","冰箱裡有一盒牛奶。它最初是從哪裡來的？","There is a carton of milk in the fridge. Where did it come from in the beginning?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["農場上面，乳牛食草同乾草，身體就會製造牛奶。","農場上，乳牛吃草和乾草，身體便會製造牛奶。","On a farm, dairy cows eat grass and hay, and their bodies make milk."]},{"label":["諗一諗","想一想","Think"],"text":["農夫用乾淨嘅機器收集牛奶，再即刻冷卻，之後由冷凍車送去工廠檢查同加熱殺菌。","農夫用乾淨的機器收集牛奶，再立刻冷卻，之後由冷藏車送到工廠檢查和加熱殺菌。","The farmer collects the milk with clean machines and cools it right away. A refrigerated truck takes it to a plant, where it is checked and heated to make it safe."]},{"label":["明白喇","明白了","Now I see!"],"text":["牛奶入好盒，送到超市嘅雪櫃，我哋買返屋企就可以飲喇。","牛奶裝好盒，送到超市的冰箱，我們買回家便可以喝了。","The milk is packed into cartons and delivered to the supermarket fridge, ready for us to bring home and drink."]}],"safety":["牛奶要放喺雪櫃，飲之前請大人睇下仲新唔新鮮。","牛奶要放在冰箱，喝之前請大人看一看還新不新鮮。","Keep milk in the fridge, and ask a grown-up to check that it is still fresh."],"words":[{"ch":"牛","en":"cow","jyutping":"ngau4","pinyin":"niú"},{"ch":"奶","en":"milk","jyutping":"naai5","pinyin":"nǎi"},{"ch":"草","en":"grass","jyutping":"cou2","pinyin":"cǎo"},{"ch":"冷","en":"cold","jyutping":"laang5","pinyin":"lěng"}],"quiz":{"q":["牛奶最初由邊度嚟？","牛奶最初從哪裡來？","Where does milk come from first?"],"options":[["農場嘅乳牛","農場的乳牛","Dairy cows on a farm"],["雪櫃自己整","冰箱自己做","The fridge makes it"],["樹上面摘","在樹上摘","It is picked from trees"]],"answer":0},"talk":["你飲牛奶嗰陣，鍾意凍飲定暖飲？","你喝牛奶的時候，喜歡冷的還是暖的？","Do you like your milk cold or warm?"]},{"id":"mirror","cat":"home","title":["沖涼塊鏡點解起霧？","洗澡時鏡子為什麼起霧？","Why does the mirror fog up?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["沖完涼，浴室塊鏡白濛濛，睇唔到自己個樣。塊鏡發生咩事呢？","洗完澡，浴室的鏡子白濛濛，看不到自己的樣子。鏡子發生了什麼事？","After a bath, the bathroom mirror is all cloudy and you cannot see your face. What happened?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["熱水令好多水氣走入空氣，水氣細到我哋平時睇唔到。","熱水讓很多水氣走進空氣，水氣小得我們平時看不到。","Warm water sends lots of water vapour into the air, too tiny for us to see."]},{"label":["諗一諗","想一想","Think"],"text":["塊鏡比較凍，水氣碰到鏡面，就凝結成好多好細嘅水滴。","鏡子比較冷，水氣碰到鏡面，便凝結成很多很小的水滴。","The mirror is cooler. When the vapour touches it, it condenses into many tiny water droplets."]},{"label":["明白喇","明白了","Now I see!"],"text":["好多小水滴一齊，就好似一層霧咁。開抽氣扇或者等一陣，塊鏡就會清返。","很多小水滴在一起，就像一層霧。開抽氣扇或等一會兒，鏡子便會再次清楚。","All those tiny droplets look like fog. Turn on the fan or wait a little, and the mirror clears again."]}],"safety":["熱水可能好熱，沖涼嗰陣要有大人喺附近幫手。","熱水可能很熱，洗澡的時候要有大人在附近幫忙。","Bath water can be very hot, so a grown-up should be nearby to help."],"words":[{"ch":"鏡","en":"mirror","jyutping":"geng3","pinyin":"jìng"},{"ch":"水","en":"water","jyutping":"seoi2","pinyin":"shuǐ"},{"ch":"霧","en":"fog","jyutping":"mou6","pinyin":"wù"},{"ch":"熱","en":"hot","jyutping":"jit6","pinyin":"rè"}],"quiz":{"q":["鏡上面層霧其實係咩？","鏡子上的霧其實是什麼？","What is the fog on the mirror, really?"],"options":[["好多好細嘅水滴","很多很小的水滴","Many tiny water droplets"],["白色顏料","白色顏料","White paint"],["棉花糖","棉花糖","Cotton candy"]],"answer":0},"talk":["塊鏡起霧嗰陣，你會想喺上面畫咩圖案？","鏡子起霧的時候，你會想在上面畫什麼圖案？","What picture would you draw on a foggy mirror?"]},{"id":"magnet","cat":"home","title":["磁鐵吸咩？","磁鐵吸什麼？","What does a magnet attract?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["一塊磁鐵一靠近，迴紋針就「啪」一聲黐咗上去！點解嘅呢？","一塊磁鐵一靠近，迴紋針便「啪」一聲黏了上去！為什麼？","A magnet comes close, and — click! — a paper clip jumps onto it. Why?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["近啲睇，磁鐵吸得住鐵釘同迴紋針，但木同塑膠就冇反應。","靠近看，磁鐵吸得住鐵釘和迴紋針，但木和塑膠沒有反應。","Look closer. The magnet holds iron nails and paper clips, but wood and plastic do not move."]},{"label":["諗一諗","想一想","Think"],"text":["磁鐵會吸鐵同少數幾種金屬，唔係所有金屬都吸得住。","磁鐵會吸鐵和少數幾種金屬，不是所有金屬都吸得住。","A magnet attracts iron and a few other metals. It does not attract every metal."]},{"label":["明白喇","明白了","Now I see!"],"text":["屋企雪櫃門同好多玩具入面，都有磁鐵靜靜咁幫手。","家中冰箱門和很多玩具裡，都有磁鐵靜靜幫忙。","Magnets quietly help in fridge doors and in many toys at home."]}],"safety":["細磁石好危險，唔好放入口或者自己玩；見到就話俾大人知。","小磁石很危險，不要放進嘴巴或自己玩；看到便告訴大人。","Small magnets are dangerous. Never put one in your mouth or play with it alone — tell a grown-up."],"words":[{"ch":"磁","en":"magnet","jyutping":"ci4","pinyin":"cí"},{"ch":"鐵","en":"iron","jyutping":"tit3","pinyin":"tiě"},{"ch":"木","en":"wood","jyutping":"muk6","pinyin":"mù"},{"ch":"針","en":"pin","jyutping":"zam1","pinyin":"zhēn"}],"quiz":{"q":["邊樣嘢會俾磁鐵吸住？","哪一樣東西會被磁鐵吸住？","Which of these will a magnet attract?"],"options":[["木積木","木積木","A wooden block"],["鐵釘","鐵釘","An iron nail"],["塑膠匙羹","塑膠匙子","A plastic spoon"]],"answer":1},"talk":["你喺屋企邊度見過磁鐵幫手？","你在家中哪裡見過磁鐵幫忙？","Where have you seen a magnet helping at home?"]},{"id":"bubbles","cat":"home","title":["肥皂泡點嚟？","肥皂泡從哪裡來？","Where do soap bubbles come from?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["輕輕一吹，圓圓嘅肥皂泡就飛出嚟，仲有彩虹色。入面裝住咩呢？","輕輕一吹，圓圓的肥皂泡就飛出來，還有彩虹的顏色。裡面裝著什麼？","One gentle blow, and round soap bubbles float out with rainbow colours. What is inside them?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["近啲睇，泡泡圈上面有一層好薄嘅肥皂水，好似一塊透明嘅皮。","靠近看，泡泡圈上有一層很薄的肥皂水，好像一層透明的皮。","Look closer. A very thin layer of soapy water stretches across the bubble wand, like a clear skin."]},{"label":["諗一諗","想一想","Think"],"text":["空氣走入嗰層肥皂水入面，將佢撐到圓圓哋。肥皂幫啲水拉開，唔會即刻散。","空氣走進那層肥皂水裡，把它撐得圓圓的。肥皂幫助水拉開，不會立刻散開。","Air goes inside the soapy layer and pushes it into a round shape. Soap helps the water stretch instead of breaking right away."]},{"label":["明白喇","明白了","Now I see!"],"text":["層皮好薄，乾咗或者碰到乾嘅嘢，泡泡就會「噗」一聲穿咗。","那層皮很薄，乾了或者碰到乾的東西，泡泡就會「噗」一聲破掉。","The skin is so thin that when it dries out or touches something dry, the bubble pops."]}],"safety":["肥皂水唔好入眼；玩完記得洗手。","肥皂水不要弄進眼睛；玩完記得洗手。","Keep soapy water out of your eyes, and wash your hands when you finish."],"words":[{"ch":"泡","en":"bubble","jyutping":"pou5","pinyin":"pào"},{"ch":"水","en":"water","jyutping":"seoi2","pinyin":"shuǐ"},{"ch":"吹","en":"blow","jyutping":"ceoi1","pinyin":"chuī"},{"ch":"圓","en":"round","jyutping":"jyun4","pinyin":"yuán"}],"quiz":{"q":["肥皂泡入面主要裝住咩？","肥皂泡裡面主要裝著什麼？","What is mostly inside a soap bubble?"],"options":[["石頭","石頭","Stones"],["空氣","空氣","Air"],["牛奶","牛奶","Milk"]],"answer":1},"talk":["你見過最大嘅泡泡有幾大？","你見過最大的泡泡有多大？","How big was the biggest bubble you have ever seen?"]},{"id":"sound","cat":"home","title":["聲音點嚟？","聲音從哪裡來？","Where does sound come from?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["敲一敲個鼓，「咚」一聲！聲音係點樣走入我哋隻耳度呢？","敲一敲鼓，「咚」一聲！聲音是怎樣走進我們的耳朵的？","Tap a drum — boom! How does the sound travel to our ears?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["近啲睇，鼓面被敲之後會好快咁震，震到有啲模糊。","靠近看，鼓面被敲之後會很快地震動，震得有點模糊。","Look closer. After it is tapped, the drum skin vibrates very quickly, so fast it looks a little blurry."]},{"label":["諗一諗","想一想","Think"],"text":["震動嘅鼓面推下又拉下身邊嘅空氣，空氣嘅震動就一層層傳開去。","震動的鼓面推一推又拉一拉身邊的空氣，空氣的震動就一層層傳開去。","The vibrating drum skin pushes and pulls the air around it, and the vibration travels outward through the air."]},{"label":["明白喇","明白了","Now I see!"],"text":["震動去到隻耳，我哋就聽到聲音。鳥叫、唱歌同講嘢，都係由震動開始。","震動去到耳朵，我們就聽到聲音。鳥叫、唱歌和說話，都是由震動開始的。","When the vibration reaches our ears, we hear a sound. Birdsong, singing and talking all begin with vibrations."]}],"safety":["聲音太響嗰陣，要行開啲，或者用手遮住隻耳。","聲音太響的時候，要走開一點，或者用手遮住耳朵。","If a sound is too loud, move away or cover your ears with your hands."],"words":[{"ch":"聲","en":"sound","jyutping":"sing1","pinyin":"shēng"},{"ch":"鼓","en":"drum","jyutping":"gu2","pinyin":"gǔ"},{"ch":"耳","en":"ear","jyutping":"ji5","pinyin":"ěr"},{"ch":"震","en":"vibrate","jyutping":"zan3","pinyin":"zhèn"}],"quiz":{"q":["聲音係由咩開始嘅？","聲音是由什麼開始的？","What does every sound begin with?"],"options":[["震動","震動","A vibration"],["顏色","顏色","A colour"],["影子","影子","A shadow"]],"answer":0},"talk":["你最鍾意聽邊一種聲音？","你最喜歡聽哪一種聲音？","What sound do you like listening to most?"]},{"id":"fridge","cat":"home","title":["雪櫃點解咁凍？","冰箱為什麼這麼冷？","Why is the fridge so cold?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["打開雪櫃，凍氣即刻走出嚟，牛奶同生果都涼涼哋。點解入面咁凍呢？","打開冰箱，冷氣立刻走出來，牛奶和水果都涼涼的。為什麼裡面這麼冷？","Open the fridge and cold air comes out. The milk and fruit feel chilly. Why is it so cold inside?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["雪櫃唔係自己整啲「凍」出嚟。佢入面有機器，慢慢將食物同空氣嘅熱搬走。","冰箱不是自己做出「冷」來。它裡面有機器，慢慢把食物和空氣的熱搬走。","A fridge does not make cold out of nothing. A machine inside slowly carries heat away from the food and air."]},{"label":["諗一諗","想一想","Think"],"text":["啲熱被搬到雪櫃出面，所以雪櫃有啲位摸落暖暖哋。入面冇咁多熱，就凍喇。","熱被搬到冰箱外面，所以冰箱有些地方摸起來暖暖的。裡面沒有那麼多熱，就冷了。","The heat is carried outside the fridge, so some parts of the outside feel warm. With less heat inside, it stays cold."]},{"label":["明白喇","明白了","Now I see!"],"text":["凍嘅地方令食物比較唔易壞，但唔係永遠唔壞。記得關好道門，唔好俾凍氣走晒。","冷的地方讓食物比較不容易壞，但不是永遠不壞。記得關好門，不要讓冷氣全走掉。","The cold helps food stay fresh longer, but not forever. Close the door well so the cold air does not all escape."]}],"safety":["電器要由大人處理，唔好自己拆雪櫃。","電器要由大人處理，不要自己拆冰箱。","Grown-ups look after appliances. Never take a fridge apart yourself."],"words":[{"ch":"冷","en":"cold","jyutping":"laang5","pinyin":"lěng"},{"ch":"熱","en":"hot","jyutping":"jit6","pinyin":"rè"},{"ch":"奶","en":"milk","jyutping":"naai5","pinyin":"nǎi"},{"ch":"門","en":"door","jyutping":"mun4","pinyin":"mén"}],"quiz":{"q":["雪櫃點樣令入面凍？","冰箱怎樣讓裡面變冷？","How does a fridge make the inside cold?"],"options":[["喺入面落雪","在裡面下雪","It snows inside"],["將熱搬到出面","把熱搬到外面","It carries heat outside"],["吹好大嘅風","吹很大的風","It blows a big wind"]],"answer":1},"talk":["你屋企雪櫃入面，通常有咩生果？","你家冰箱裡通常有什麼水果？","What fruit is usually in your fridge at home?"]},{"id":"drying","cat":"home","title":["濕衫點解會乾？","濕衣服為什麼會乾？","Why do wet clothes dry?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["洗完嘅衫濕濕哋，晾咗一陣就乾返。啲水去咗邊呢？","洗好的衣服濕濕的，晾了一會兒就乾了。水去了哪裡？","Freshly washed clothes are wet, but after hanging for a while they are dry. Where did the water go?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["近啲睇，衫嘅布入面藏住好多好細嘅水。佢哋慢慢變成睇唔到嘅水氣。","靠近看，衣服的布裡藏著很多很小的水。它們慢慢變成看不見的水氣。","Look closer. The cloth holds lots of tiny bits of water. Slowly, they change into vapour we cannot see."]},{"label":["諗一諗","想一想","Think"],"text":["水氣走入空氣入面，呢件事叫蒸發。太陽暖啲、風大啲，啲衫通常乾得快啲。","水氣走進空氣裡，這件事叫蒸發。太陽暖一點、風大一點，衣服通常乾得快一點。","The vapour goes into the air. This is called evaporation. Warm sun and a breeze usually help clothes dry faster."]},{"label":["明白喇","明白了","Now I see!"],"text":["布入面嘅水走晒，件衫就乾爽喇，又可以著出街。","布裡的水全走掉，衣服就乾爽了，又可以穿出門。","When the water has left the cloth, the shirt is dry and ready to wear again."]}],"safety":null,"words":[{"ch":"濕","en":"wet","jyutping":"sap1","pinyin":"shī"},{"ch":"乾","en":"dry","jyutping":"gon1","pinyin":"gān"},{"ch":"衫","en":"clothes","jyutping":"saam1","pinyin":"shān"},{"ch":"風","en":"wind","jyutping":"fung1","pinyin":"fēng"}],"quiz":{"q":["濕衫嘅水去咗邊？","濕衣服的水去了哪裡？","Where does the water in wet clothes go?"],"options":[["變成水氣走入空氣","變成水氣走進空氣","It becomes vapour and goes into the air"],["變成石頭","變成石頭","It turns into stone"],["走入個袋","走進口袋","It hides in a pocket"]],"answer":0},"talk":["落雨嗰陣，啲衫點解冇咁易乾？","下雨的時候，衣服為什麼沒有那麼容易乾？","Why do clothes dry more slowly when it rains?"]},{"id":"static","cat":"home","title":["頭髮點解會豎起？","頭髮為什麼會豎起來？","Why does hair stand up?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["冬天除低頂帽，頭髮突然一條條豎起，仲有少少「啪啪」聲。發生咩事呢？","冬天脫下帽子，頭髮突然一條條豎起來，還有一點「啪啪」聲。發生了什麼事？","Take off a winter hat, and your hair suddenly stands up strand by strand with tiny crackles. What happened?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["帽同頭髮擦嚟擦去嗰陣，有好細嘅電荷喺兩邊之間走動。","帽子和頭髮擦來擦去的時候，有很小的電荷在兩邊之間走動。","When the hat and your hair rub together, tiny electric charges move between them."]},{"label":["諗一諗","想一想","Think"],"text":["頭髮上面有好多同類嘅電荷，佢哋會互相推開，所以條條頭髮都想離大家遠啲。","頭髮上有很多同類的電荷，它們會互相推開，所以每條頭髮都想離大家遠一點。","Your hair ends up with many charges of the same kind. They push away from each other, so every strand tries to move apart."]},{"label":["明白喇","明白了","Now I see!"],"text":["過一陣，電荷慢慢走散，頭髮就會落返嚟。呢種細細嘅電，叫靜電。","過一會兒，電荷慢慢走散，頭髮就會落下來。這種小小的電，叫靜電。","After a while the charges drift away and your hair settles down. This tiny kind of electricity is called static."]}],"safety":["靜電好細；插座同電線嘅電好唔同，永遠唔好掂插座。","靜電很小；插座和電線的電很不同，永遠不要碰插座。","Static is tiny. The electricity in outlets and wires is very different — never touch an outlet."],"words":[{"ch":"髮","en":"hair","jyutping":"faat3","pinyin":"fǎ"},{"ch":"帽","en":"hat","jyutping":"mou2","pinyin":"mào"},{"ch":"冬","en":"winter","jyutping":"dung1","pinyin":"dōng"},{"ch":"靜","en":"still","jyutping":"zing6","pinyin":"jìng"}],"quiz":{"q":["頭髮點解會一條條推開？","頭髮為什麼會一條條推開？","Why do the strands of hair push apart?"],"options":[["頭髮想跳舞","頭髮想跳舞","The hair wants to dance"],["風吹入屋","風吹進屋裡","Wind blows into the house"],["同類電荷互相推開","同類電荷互相推開","Charges of the same kind push each other away"]],"answer":2},"talk":["你除帽嗰陣，頭髮有冇試過豎起？","你脫帽子的時候，頭髮有沒有豎起來過？","Has your hair ever stood up when you took off a hat?"]},{"id":"garbage","cat":"home","title":["垃圾車載啲垃圾去邊？","垃圾車把垃圾載到哪裡？","Where does the garbage truck take the garbage?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["垃圾車慢慢行過條街，收起一個個桶。佢會載啲嘢去邊呢？","垃圾車慢慢走過街道，收起一個個桶。它會把東西載到哪裡？","The garbage truck rolls slowly down the street, picking up bin after bin. Where does it take everything?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["唔同嘅桶，入面嘅嘢唔一樣：有垃圾、有回收嘢，有啲城市仲會收廚餘。","不同的桶，裡面的東西不一樣：有垃圾、有回收物，有些城市還會收廚餘。","Different bins hold different things: garbage, recycling, and in some cities, food scraps too."]},{"label":["諗一諗","想一想","Think"],"text":["回收嘢會去分類，有啲廚餘會變成堆肥。剩低嘅垃圾，好多地方會送去堆填區，但每個城市做法唔同。","回收物會去分類，有些廚餘會變成堆肥。剩下的垃圾，很多地方會送去堆填區，但每個城市的做法不同。","Recycling is sorted, and some food scraps become compost. In many places the leftover garbage goes to a landfill, but every city does things a little differently."]},{"label":["明白喇","明白了","Now I see!"],"text":["所以屋企要跟住自己城市嘅指引分類。分得啱，先幫到啲嘢去啱嘅地方。","所以家裡要跟著自己城市的指引分類。分得對，才能幫助東西去對的地方。","That is why families sort things the way their own city asks. Sorting well helps everything go to the right place."]}],"safety":["垃圾車好大，要同佢保持距離；掂完垃圾桶要洗手。","垃圾車很大，要和它保持距離；碰完垃圾桶要洗手。","Garbage trucks are big, so keep your distance, and wash your hands after touching a bin."],"words":[{"ch":"垃","en":"garbage","jyutping":"laap6","pinyin":"lā"},{"ch":"圾","en":"garbage","jyutping":"saap3","pinyin":"jī"},{"ch":"車","en":"truck","jyutping":"ce1","pinyin":"chē"},{"ch":"收","en":"collect","jyutping":"sau1","pinyin":"shōu"}],"quiz":{"q":["回收嘢收走之後會點？","回收物收走之後會怎樣？","What happens to recycling after it is collected?"],"options":[["去分類","去分類","It is sorted"],["飛上月亮","飛上月亮","It flies to the moon"],["變成雪","變成雪","It turns into snow"]],"answer":0},"talk":["你屋企邊啲嘢可以回收？","你家裡哪些東西可以回收？","What things can be recycled at your home?"]},{"id":"plane","cat":"town","title":["飛機點飛？","飛機怎樣飛？","How does an airplane fly?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["飛機咁大咁重，點解可以飛上天，唔會跌落嚟呢？","飛機這麼大這麼重，為什麼可以飛上天，不會掉下來？","An airplane is so big and heavy. How can it fly in the sky without falling?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["引擎推住飛機喺跑道上面越行越快，快到空氣用力流過機翼。","引擎推著飛機在跑道上越走越快，快得空氣用力流過機翼。","The engines push the airplane faster and faster along the runway, so air rushes over its wings."]},{"label":["諗一諗","想一想","Think"],"text":["機翼令空氣向下走，空氣就向上托住飛機，呢股力叫升力。","機翼讓空氣向下走，空氣便向上托住飛機，這股力量叫升力。","The wings send air downward, and the air pushes the airplane up. That upward push is called lift."]},{"label":["明白喇","明白了","Now I see!"],"text":["飛機飛得夠快，升力托得住佢，我哋就可以坐住佢去好遠嘅地方。","飛機飛得夠快，升力托得住它，我們便可以坐著它去很遠的地方。","When the airplane moves fast enough, lift holds it up and carries us to faraway places."]}],"safety":null,"words":[{"ch":"飛","en":"fly","jyutping":"fei1","pinyin":"fēi"},{"ch":"機","en":"machine","jyutping":"gei1","pinyin":"jī"},{"ch":"翼","en":"wing","jyutping":"jik6","pinyin":"yì"},{"ch":"天","en":"sky","jyutping":"tin1","pinyin":"tiān"}],"quiz":{"q":["咩力向上托住飛機？","什麼力量向上托住飛機？","What force pushes an airplane up?"],"options":[["音樂","音樂","Music"],["顏色","顏色","Colour"],["升力","升力","Lift"]],"answer":2},"talk":["如果你坐飛機，你最想由窗口睇到咩？","如果你坐飛機，你最想從窗口看到什麼？","If you rode in an airplane, what would you most like to see from the window?"]},{"id":"ship","cat":"town","title":["大船點解浮到？","大船為什麼浮得起來？","Why does a big ship float?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["一隻大船咁重，載住好多嘢，點解唔會沉落海底呢？","一艘大船那麼重，載著很多東西，為什麼不會沉到海底？","A big ship is so heavy and carries so much. Why does it not sink to the bottom of the sea?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["大船多數用鋼造，船身又大又闊，入面有好多空間，唔係實心嘅。","大船多數用鋼造，船身又大又闊，裏面有很多空間，不是實心的。","Most big ships are made of steel. The hull is big and wide, with lots of space inside. It is not solid."]},{"label":["諗一諗","想一想","Think"],"text":["船坐喺水上面，會推開好多水。啲水就向上托住隻船，呢股向上嘅力叫浮力。","船坐在水上面，會推開很多水。水就向上托住船，這股向上的力叫浮力。","Sitting in the water, the ship pushes aside a great deal of water. The water pushes back up and holds the ship. That upward push is called buoyancy."]},{"label":["明白喇","明白了","Now I see!"],"text":["浮力托得住隻船，隻船就浮到，可以慢慢駛去好遠嘅地方。","浮力托得住船，船就浮得起來，可以慢慢駛去很遠的地方。","When buoyancy can hold the ship up, the ship floats and can sail slowly to faraway places."]}],"safety":["喺水邊要同大人一齊，唔好自己爬入船。","在水邊要和大人在一起，不要自己爬進船裡。","Stay with a grown-up near water, and never climb into a boat by yourself."],"words":[{"ch":"船","en":"ship","jyutping":"syun4","pinyin":"chuán"},{"ch":"海","en":"sea","jyutping":"hoi2","pinyin":"hǎi"},{"ch":"浮","en":"float","jyutping":"fau4","pinyin":"fú"},{"ch":"重","en":"heavy","jyutping":"cung5","pinyin":"zhòng"}],"quiz":{"q":["咩力向上托住隻大船？","什麼力向上托住大船？","What push holds a big ship up?"],"options":[["浮力","浮力","Buoyancy"],["風聲","風聲","The sound of wind"],["月光","月光","Moonlight"]],"answer":0},"talk":["你見過最大嘅船係點樣嘅？","你見過最大的船是怎樣的？","What was the biggest ship you have ever seen like?"]},{"id":"trafficlight","cat":"town","title":["交通燈點解有三隻色？","交通燈為什麼有三種顏色？","Why does a traffic light have three colours?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["交通燈有紅、黃、綠三隻色，每隻色都講唔同嘅說話。紅燈喺最上，叫車停低。","交通燈有紅、黃、綠三種顏色，每種顏色都說不同的話。紅燈在最上面，叫車停下來。","A traffic light has three colours — red, yellow and green — and each one says something different. Red is at the top, and it tells cars to stop."]},{"label":["近啲睇","靠近看","Look closer"],"text":["黃燈喺中間，提醒司機：準備停低喇。黃燈唔係叫人衝過馬路。","黃燈在中間，提醒司機：準備停下來。黃燈不是叫人衝過馬路。","Yellow is in the middle. It tells drivers to get ready to stop. It does not mean rush across the street."]},{"label":["諗一諗","想一想","Think"],"text":["綠燈喺最下，表示車可以行。行人要跟住大人，睇清楚訊號先好行。","綠燈在最下面，表示車可以走。行人要跟著大人，看清楚訊號才可以走。","Green is at the bottom, and it means cars may go. People walking should stay with a grown-up and check the signal carefully."]},{"label":["明白喇","明白了","Now I see!"],"text":["三隻色一齊幫手，條街就冇咁亂。就算可以行，都要拖實大人隻手，望下兩邊。","三種顏色一起幫忙，街道就沒有那麼亂。就算可以走，也要牽緊大人的手，看看兩邊。","The three colours work together so the street is less confusing. Even when it is time to walk, hold a grown-up's hand and look both ways."]}],"safety":["過馬路一定要拖實大人隻手，望兩邊，唔好跑。","過馬路一定要牽緊大人的手，看兩邊，不要跑。","Always hold a grown-up's hand to cross, look both ways, and do not run."],"words":[{"ch":"燈","en":"light","jyutping":"dang1","pinyin":"dēng"},{"ch":"紅","en":"red","jyutping":"hung4","pinyin":"hóng"},{"ch":"黃","en":"yellow","jyutping":"wong4","pinyin":"huáng"},{"ch":"綠","en":"green","jyutping":"luk6","pinyin":"lǜ"}],"quiz":{"q":["紅燈叫車做咩？","紅燈叫車做什麼？","What does a red light tell cars to do?"],"options":[["行快啲","走快一點","Go faster"],["停低","停下來","Stop"],["轉圈","轉圈","Go in circles"]],"answer":1},"talk":["你同大人過馬路嗰陣，會先做咩？","你和大人過馬路的時候，會先做什麼？","What do you do first when you cross a street with a grown-up?"]},{"id":"schoolbus","cat":"town","title":["校巴點解黃色？","校車為什麼是黃色的？","Why are school buses yellow?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["朝早街上面，一架黃色校巴慢慢駛過，好遠都睇得到。點解佢要咁黃呢？","早上街道上，一輛黃色校車慢慢駛過，很遠都看得到。為什麼它要那麼黃？","In the morning, a yellow school bus rolls down the street. You can see it from far away. Why is it so yellow?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["鮮黃色好易俾人留意到，就算天未光晒、落雪或者有霧，都比較易睇見。","鮮黃色很容易讓人留意到，就算天還沒有全亮、下雪或者有霧，都比較容易看見。","Bright yellow is easy to notice, even when it is not fully light, snowing, or foggy."]},{"label":["諗一諗","想一想","Think"],"text":["司機一見到黃色校巴，就知入面可能有小朋友，會小心啲。校巴仲有大燈同大鏡幫手。","司機一見到黃色校車，就知道裡面可能有小朋友，會小心一點。校車還有大燈和大鏡子幫忙。","When drivers see a yellow school bus, they know children may be inside, so they take extra care. Big lights and mirrors help too."]},{"label":["明白喇","明白了","Now I see!"],"text":["所以校巴黃色，係為咗俾大家早啲睇見佢，令小朋友安全啲。","所以校車是黃色的，是為了讓大家早一點看見它，讓小朋友安全一點。","So school buses are yellow so everyone can see them sooner, helping keep children safer."]}],"safety":["校巴停低、燈閃緊嗰陣，唔好行近車頭、車尾或者車輪，要跟住大人同司機嘅指示。","校車停下來、燈閃著的時候，不要走近車頭、車尾或者車輪，要跟著大人和司機的指示。","When a school bus is stopped with its lights flashing, stay away from the front, back and wheels, and follow the grown-up and the driver."],"words":[{"ch":"校","en":"school","jyutping":"haau6","pinyin":"xiào"},{"ch":"巴","en":"bus","jyutping":"ba1","pinyin":"bā"},{"ch":"早","en":"morning","jyutping":"zou2","pinyin":"zǎo"},{"ch":"安","en":"safe","jyutping":"on1","pinyin":"ān"}],"quiz":{"q":["校巴點解係鮮黃色？","校車為什麼是鮮黃色的？","Why are school buses bright yellow?"],"options":[["因為好食","因為好吃","Because they taste good"],["俾人易啲睇見","讓人容易一點看見","So people can see them easily"],["因為識飛","因為會飛","Because they can fly"]],"answer":1},"talk":["你喺街上面，仲見過咩車好易認？","你在街道上，還見過什麼車很容易認？","What other vehicle is easy to recognize on the street?"]},{"id":"snowplow","cat":"town","title":["鏟雪車點工作？","除雪車怎樣工作？","How does a snowplow work?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["落完大雪，條街白晒。一架大車前面有塊好大嘅鏟，慢慢駛過嚟。","下完大雪，街道全白了。一輛大車前面有一塊很大的鏟，慢慢駛過來。","After a big snowfall, the street is all white. A big truck with a huge blade in front rolls slowly toward us."]},{"label":["近啲睇","靠近看","Look closer"],"text":["近啲睇，塊鏟斜斜哋貼住地面，將雪推去路邊，唔係將雪變唔見。","靠近看，鏟斜斜地貼著地面，把雪推去路邊，不是把雪變不見。","Look closer. The angled blade rides along the ground and pushes the snow to the side of the road. It does not make the snow disappear."]},{"label":["諗一諗","想一想","Think"],"text":["有啲鏟雪車仲會喺後面撒少少沙或者鹽，幫條路冇咁滑。唔同城市做法唔同。","有些除雪車還會在後面撒一點沙或者鹽，幫助道路沒有那麼滑。不同城市的做法不同。","Some snowplows also spread a little sand or salt behind them to help the road be less slippery. Different cities do it differently."]},{"label":["明白喇","明白了","Now I see!"],"text":["司機好早開工，清好主要嘅路，大家先可以慢慢、小心咁出門。","司機很早開工，清好主要的路，大家才可以慢慢、小心地出門。","Drivers start early and clear the main roads, so everyone can go out slowly and carefully."]}],"safety":["鏟雪車好大、雪又會飛起，要遠遠咁睇，唔好行近。","除雪車很大、雪又會飛起來，要遠遠地看，不要走近。","Snowplows are big and snow can fly up, so watch from far away and never go close."],"words":[{"ch":"雪","en":"snow","jyutping":"syut3","pinyin":"xuě"},{"ch":"路","en":"road","jyutping":"lou6","pinyin":"lù"},{"ch":"鏟","en":"shovel","jyutping":"caan2","pinyin":"chǎn"},{"ch":"街","en":"street","jyutping":"gaai1","pinyin":"jiē"}],"quiz":{"q":["鏟雪車塊鏟將雪推去邊？","除雪車的鏟把雪推到哪裡？","Where does the snowplow blade push the snow?"],"options":[["路邊","路邊","To the side of the road"],["屋頂","屋頂","Onto roofs"],["入面個袋","裡面的口袋","Into a pocket"]],"answer":0},"talk":["落大雪嗰朝，你屋企出面條街係點樣嘅？","下大雪的那個早上，你家外面的街道是怎樣的？","What does your street look like on a very snowy morning?"]},{"id":"letter","cat":"town","title":["封信點去到另一個人手上？","一封信怎樣送到另一個人手裡？","How does a letter reach another person?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["你畫好一張卡，放入信封。大人寫好地址，貼上郵票，封信就準備出發喇。","你畫好一張卡，放進信封。大人寫好地址，貼上郵票，信就準備出發了。","You finish a card and put it in an envelope. A grown-up writes the address and adds a stamp, and the letter is ready to go."]},{"label":["近啲睇","靠近看","Look closer"],"text":["封信入咗郵筒之後，郵政人員會收走佢。地址話俾佢哋知，封信要去邊。","信進了郵筒之後，郵政人員會收走它。地址告訴他們，信要去哪裡。","After the letter goes into a mailbox, postal workers collect it. The address tells them where it needs to go."]},{"label":["諗一諗","想一想","Think"],"text":["喺郵件中心，封信會俾人同機器分類，再坐貨車，有時仲會坐飛機去遠啲嘅地方。","在郵件中心，信會由人和機器分類，再坐貨車，有時還會坐飛機去遠一點的地方。","At a mail centre, people and machines sort the letter. Then it rides in a truck, and sometimes on a plane to somewhere farther away."]},{"label":["明白喇","明白了","Now I see!"],"text":["最後，郵差將封信送到嗰個人屋企。打開信封，就見到你畫嘅卡喇。","最後，郵差把信送到那個人家裡。打開信封，就見到你畫的卡了。","At last, a mail carrier brings the letter to that person's home. Open the envelope, and there is your card."]}],"safety":null,"words":[{"ch":"信","en":"letter","jyutping":"seon3","pinyin":"xìn"},{"ch":"封","en":"envelope","jyutping":"fung1","pinyin":"fēng"},{"ch":"郵","en":"mail","jyutping":"jau4","pinyin":"yóu"},{"ch":"寄","en":"send","jyutping":"gei3","pinyin":"jì"}],"quiz":{"q":["咩話俾郵政人員知封信要去邊？","什麼告訴郵政人員信要去哪裡？","What tells postal workers where a letter should go?"],"options":[["信封嘅顏色","信封的顏色","The colour of the envelope"],["地址","地址","The address"],["天氣","天氣","The weather"]],"answer":1},"talk":["如果你寄一張卡，你想寄俾邊個？","如果你寄一張卡，你想寄給誰？","If you sent a card, who would you send it to?"]},{"id":"angry","cat":"feelings","title":["點解會嬲同喊？","為什麼會生氣和哭？","Why do we feel angry and cry?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["積木塔冧咗，心入面好嬲，眼淚又流出嚟。點解會咁呢？","積木塔倒了，心裡很生氣，眼淚也流了出來。為什麼會這樣？","The block tower fell down. You feel angry inside, and tears come out too. Why does that happen?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["近啲睇，嬲同傷心都係感覺，好似話俾我哋知：我想要啲嘢，或者我攰喇。","靠近看，生氣和傷心都是感覺，好像在告訴我們：我想要一些東西，或者我累了。","Look closer. Anger and sadness are feelings. They are like messages saying: I wanted something, or I am tired."]},{"label":["諗一諗","想一想","Think"],"text":["有感覺唔係做錯嘢。感覺有時大、有時細，過一陣會慢慢變。","有感覺不是做錯事。感覺有時大、有時小，過一會兒會慢慢改變。","Having feelings is not doing something wrong. Feelings can be big or small, and after a while they slowly change."]},{"label":["明白喇","明白了","Now I see!"],"text":["我哋可以慢慢呼吸、講出嚟，或者搵大人陪一陣。","我們可以慢慢呼吸、說出來，或者找大人陪一會兒。","We can breathe slowly, say how we feel, or ask a grown-up to stay with us for a while."]}],"safety":["感覺好大嗰陣，可以搵你信得過嘅大人陪你。","感覺很大的時候，可以找你信得過的大人陪你。","When a feeling feels very big, you can ask a grown-up you trust to stay with you."],"words":[{"ch":"心","en":"heart","jyutping":"sam1","pinyin":"xīn"},{"ch":"淚","en":"tear","jyutping":"leoi6","pinyin":"lèi"},{"ch":"氣","en":"breath","jyutping":"hei3","pinyin":"qì"},{"ch":"抱","en":"hug","jyutping":"pou5","pinyin":"bào"}],"quiz":{"q":["心入面好嬲嗰陣，可以點做？","心裡很生氣的時候，可以怎麼做？","What can you do when you feel very angry inside?"],"options":[["等積木自己飛返上去","等積木自己飛回去","Wait for the blocks to fly back up by themselves"],["慢慢呼吸，同大人講","慢慢呼吸，跟大人說","Breathe slowly and tell a grown-up"],["叫月亮嚟執積木","叫月亮來收拾積木","Ask the moon to tidy the blocks"]],"answer":1},"talk":["你唔開心嗰陣，咩會令你舒服啲？","你不開心的時候，什麼會讓你舒服一點？","When you feel upset, what helps you feel a little better?"]},{"id":"friends","cat":"feelings","title":["朋友唔同我玩點算？","朋友不和我玩，怎麼辦？","What if friends do not want to play with me?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["朋友玩緊波，話今日唔想加人。你有啲失望，咁點算呢？","朋友正在玩球，說今天不想加人。你有點失望，那可以怎麼辦？","Some friends are playing with a ball and say they do not want anyone else to join today. You feel disappointed. What can you do?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["近啲睇，有時大家想玩唔同嘅遊戲，唔代表你唔好。","靠近看，有時大家想玩不同的遊戲，不代表你不好。","Look closer. Sometimes people want to play different games. That does not mean there is anything wrong with you."]},{"label":["諗一諗","想一想","Think"],"text":["可以有禮貌咁問：「我可唔可以一齊玩？」答案可以係得，亦可以係唔得。","可以有禮貌地問：「我可以一起玩嗎？」答案可能是可以，也可能是不可以。","You can ask politely, “May I play too?” The answer might be yes, and it might be no."]},{"label":["明白喇","明白了","Now I see!"],"text":["如果唔得，你可以玩其他嘢、邀請第二個人，或者搵大人幫手。","如果不可以，你可以玩其他東西、邀請另一個人，或者找大人幫忙。","If the answer is no, you can play something else, invite someone else, or ask a grown-up for help."]}],"safety":null,"words":[{"ch":"朋","en":"friend","jyutping":"pang4","pinyin":"péng"},{"ch":"友","en":"friend","jyutping":"jau5","pinyin":"yǒu"},{"ch":"問","en":"ask","jyutping":"man6","pinyin":"wèn"},{"ch":"球","en":"ball","jyutping":"kau4","pinyin":"qiú"}],"quiz":{"q":["朋友話今日唔想加人，可以點做？","朋友說今天不想加人，可以怎麼做？","What can you do if friends do not want anyone else to join today?"],"options":[["玩其他遊戲，或者搵大人幫手","玩其他遊戲，或者找大人幫忙","Play another game, or ask a grown-up for help"],["等棵樹變成一個波","等一棵樹變成一個球","Wait for a tree to turn into a ball"],["叫啲雲落嚟排隊","叫雲下來排隊","Ask the clouds to come down and line up"]],"answer":0},"talk":["如果今日可以揀，你最想同邊個玩咩遊戲？","如果今天可以選，你最想和誰玩什麼遊戲？","If you could choose today, who would you like to play with, and what game?"]},{"id":"queue","cat":"feelings","title":["點解要排隊？","為什麼要排隊？","Why do we line up?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["滑梯前面有好多人，大家都想玩。點解要一個一個排隊呢？","滑梯前面有很多人，大家都想玩。為什麼要一個一個排隊？","There are lots of children by the slide, and everyone wants a turn. Why do we line up one by one?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["近啲睇，排隊幫大家輪流：先到先玩，之後到下一個，咁樣公平啲。","靠近看，排隊幫助大家輪流：先到的先玩，然後輪到下一個，這樣比較公平。","Look closer. A line helps everyone take turns: whoever came first plays first, then it is the next person's turn. That is fairer."]},{"label":["諗一諗","想一想","Think"],"text":["唔推唔逼，留少少空位，就唔容易跌親，安全啲。","不推不擠，留一點空位，就不容易跌倒，比較安全。","With no pushing or squeezing, and a little space for everyone, people are less likely to fall. That is safer."]},{"label":["明白喇","明白了","Now I see!"],"text":["等有時好難。你可以睇下四周、慢慢呼吸，好快就到你。","等待有時很難。你可以看看四周、慢慢呼吸，很快就輪到你。","Waiting can be hard. You can look around and breathe slowly. Soon it will be your turn."]}],"safety":["排隊嗰陣唔推人，留少少空位。","排隊的時候不推人，留一點空位。","When you line up, do not push, and leave a little space."],"words":[{"ch":"排","en":"line up","jyutping":"paai4","pinyin":"pái"},{"ch":"隊","en":"line","jyutping":"deoi2/deoi6","pinyin":"duì"},{"ch":"等","en":"wait","jyutping":"dang2","pinyin":"děng"},{"ch":"先","en":"first","jyutping":"sin1","pinyin":"xiān"}],"quiz":{"q":["滑梯前面有好多人，可以點做？","滑梯前面有很多人，可以怎麼做？","What can you do when lots of children are by the slide?"],"options":[["叫滑梯飛去月球","叫滑梯飛去月球","Ask the slide to fly to the moon"],["等隻松鼠揸車嚟","等一隻松鼠開車來","Wait for a squirrel to drive over"],["排喺隊尾，輪流玩","排在隊伍最後，輪流玩","Join the end of the line and take turns"]],"answer":2},"talk":["等緊嗰陣，你鍾意睇啲咩？","等待的時候，你喜歡看什麼？","What do you like to look at while you are waiting?"]},{"id":"sorry","cat":"feelings","title":["講「對唔住」有咩用？","說「對不起」有什麼用？","How does saying sorry help?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["你唔小心撞瀉杯水，朋友幅畫濕咗。朋友好傷心。","你不小心撞倒一杯水，朋友的圖畫濕了。朋友很傷心。","By accident, you knock over a cup of water, and your friend's picture gets wet. Your friend feels sad."]},{"label":["近啲睇","靠近看","Look closer"],"text":["近啲睇，講「對唔住」，係話俾朋友知：我知道你唔開心，我唔係唔理你。","靠近看，說「對不起」，是告訴朋友：我知道你不開心，我不是不理你。","Look closer. Saying sorry tells your friend: I know you feel upset, and I do care."]},{"label":["諗一諗","想一想","Think"],"text":["講完仲可以幫手補救：抹乾張枱，再拎一張新紙嚟。","說完還可以幫忙補救：擦乾桌子，再拿一張新紙來。","After saying sorry, you can also help make things better: wipe the table dry and bring a new sheet of paper."]},{"label":["明白喇","明白了","Now I see!"],"text":["朋友可能要少少時間，唔使即刻笑返。你可以耐心等下。","朋友可能需要一點時間，不必立刻再笑。你可以耐心等一等。","Your friend might need a little time, and does not have to smile right away. You can wait patiently."]}],"safety":null,"words":[{"ch":"幫","en":"help","jyutping":"bong1","pinyin":"bāng"},{"ch":"水","en":"water","jyutping":"seoi2","pinyin":"shuǐ"},{"ch":"紙","en":"paper","jyutping":"zi2","pinyin":"zhǐ"},{"ch":"畫","en":"picture","jyutping":"waa2","pinyin":"huà"}],"quiz":{"q":["唔小心整濕朋友幅畫，可以點做？","不小心弄濕朋友的圖畫，可以怎麼做？","What can you do if you accidentally get a friend's picture wet?"],"options":[["叫啲水自己飛返入杯","叫水自己飛回杯子裡","Ask the water to fly back into the cup"],["講對唔住，再幫手抹乾","說對不起，再幫忙擦乾","Say sorry, then help wipe it dry"],["等月亮畫過一幅","等月亮再畫一幅","Wait for the moon to paint another one"]],"answer":1},"talk":["有人幫你補救嗰陣，你會有咩感覺？","有人幫你補救的時候，你會有什麼感覺？","How do you feel when someone helps make things better?"]},{"id":"work","cat":"feelings","title":["大人點解要返工？","大人為什麼要上班？","Why do grown-ups go to work?"],"panels":[{"label":["睇一睇","看一看","Look"],"text":["朝早，有啲大人出門返工，有啲留喺屋企。點解大人要做咁多嘢呢？","早上，有些大人出門上班，有些留在家裡。為什麼大人要做這麼多事？","In the morning, some grown-ups go out to work, and some stay at home. Why do grown-ups do so many things?"]},{"label":["近啲睇","靠近看","Look closer"],"text":["近啲睇，揸巴士、照顧病人、整麵包、教小朋友，都係幫緊大家。","靠近看，開公車、照顧病人、做麵包、教小朋友，都是在幫助大家。","Look closer. Driving a bus, caring for patients, making bread and teaching children all help everyone."]},{"label":["諗一諗","想一想","Think"],"text":["返工可以賺錢買食物同衫；喺屋企照顧家人，一樣咁重要。","上班可以賺錢買食物和衣服；在家裡照顧家人，一樣重要。","Working can earn money for food and clothes. Caring for family at home is just as important."]},{"label":["明白喇","明白了","Now I see!"],"text":["每個家庭都唔同。大人用唔同方法，照顧屋企同社區。","每個家庭都不同。大人用不同的方法，照顧家庭和社區。","Every family is different. Grown-ups care for their families and their community in different ways."]}],"safety":null,"words":[{"ch":"工","en":"work","jyutping":"gung1","pinyin":"gōng"},{"ch":"家","en":"family","jyutping":"gaa1","pinyin":"jiā"},{"ch":"食","en":"food","jyutping":"sik6","pinyin":"shí"},{"ch":"車","en":"vehicle","jyutping":"ce1","pinyin":"chē"}],"quiz":{"q":["見到大人忙緊，可以點做？","看到大人正在忙，可以怎麼做？","What can you do when you see a grown-up busy at work?"],"options":[["講聲多謝，或者幫少少忙","說一聲謝謝，或者幫一點忙","Say thank you, or help a little"],["叫巴士識飛","叫公車學會飛","Ask the bus to learn to fly"],["等麵包自己行返屋企","等麵包自己走回家","Wait for the bread to walk home by itself"]],"answer":0},"talk":["你見過大人做咩工作？你覺得邊樣好有趣？","你看過大人做什麼工作？你覺得哪一種很有趣？","What jobs have you seen grown-ups do? Which one seems interesting to you?"]}];
/* 圖包綁死（跟 build.py PACKS 一致，測試逐鍵核對建置產物）。
   why372a/b 跟首批 content.json 原次序首 6／後 6 篇，唔跟合併次序；
   why373a..f 係新 34 篇按合併次序 6/6/6/6/6/4 篇。 */
var PACKS={
 why372a:['sleep','sneeze','teeth','butterfly','bear','geese'],
 why372b:['beaver','seed','mirror','magnet','plane','maplesyrup'],
 why373a:['tummy','yawn','sweat','heartbeat','blink','hairnails'],
 why373b:['digestion','dreams','birdfly','fish','spider','squirrel'],
 why373c:['owl','leaf','flower','apple','bread','milk'],
 why373d:['bubbles','sound','fridge','drying','static','garbage'],
 why373e:['ship','trafficlight','schoolbus','snowplow','letter','angry'],
 why373f:['friends','queue','sorry','work']
};
var IMG={};
Object.keys(PACKS).forEach(function(k){PACKS[k].forEach(function(id){
 IMG[id]={thumb:k.indexOf('why372')===0?'why372t':'why373t',big:k}})});
function imgInfo(id){return IMG[id]||{thumb:'why373t',big:'why373a'}}
function byId(id){for(var i=0;i<DATA.length;i++)if(DATA[i].id===id)return DATA[i];return null}
function catOf(id){for(var i=0;i<CATS.length;i++)if(CATS[i].id===id)return CATS[i];return null}
function inCat(catId){return DATA.filter(function(e){return e.cat===catId})}
function counts(){var o={};CATS.forEach(function(c){o[c.id]=inCat(c.id).length});return o}
function nextOf(e){ /* 同分類循環；分類只有 1 篇先用全批次序，免下一篇等於自己 */
 var list=inCat(e.cat);
 if(list.length>1)return list[(list.indexOf(e)+1)%list.length];
 return DATA[(DATA.indexOf(e)+1)%DATA.length];
}
/* ---- 圖 bundle（按需；失敗重試 3 次後狀態歸 0，下次入頁再試，永遠不鎖死） ---- */
var RETRY=[1200,3500,8000];
var tries={};
function fetchBundle(key,url,ok,fail){
 fetch(url).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
 .then(function(j){
  if(!j||typeof j!=='object'||Array.isArray(j))throw new Error('bad bundle');
  tries[key]=0;ok(j)})
 .catch(function(){
  var n=tries[key]||0;tries[key]=n+1;
  if(n<3)setTimeout(function(){fetchBundle(key,url,ok,fail)},RETRY[n]);
  else{tries[key]=0;fail()}});
}
var B={};
['why372t','why373t'].concat(Object.keys(PACKS)).forEach(function(k){B[k]={d:null,s:0,q:[]}});
function loadB(k,cb){
 var b=B[k];if(!b){if(cb)cb();return}
 if(cb)b.q.push(cb);
 function flush(){var q=b.q;b.q=[];q.forEach(function(f){try{f()}catch(e){}})}
 if(b.s===2){flush();return}
 if(b.s===1)return;
 b.s=1;
 try{fetchBundle(k,k+'-img.json',function(j){b.s=2;b.d=j;flush()},
  function(){b.s=0;flush()})}catch(e){b.s=0;flush()}
}
function imgOf(k,id){var b=B[k];
 return (b&&b.d&&typeof b.d[id]==='string'&&/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(b.d[id]))?b.d[id]:''}
function thumbOf(id){return imgOf(imgInfo(id).thumb,id)}
/* ---- 朗讀停止：任何離頁路徑都經呢度 ---- */
var READING=false;
function stopRead(){
 READING=false;
 try{if(window.ZZ371_STORY&&ZZ371_STORY.stop)ZZ371_STORY.stop()}catch(e){}
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
 try{var b=el('why373stop');if(b)b.style.display='none'}catch(e){}
}
/* ---- 分句：優先 story371 splitSentences，冇就用同規則的本地防守版 ---- */
function splitLocal(text){
 var s=String(text==null?'':text),out=[],cur2='',i,c;
 for(i=0;i<s.length;i++){
  c=s[i];cur2+=c;
  if(c==='…'&&s[i+1]==='…')continue;
  var end='。！？；…!?;'.indexOf(c)>=0||
    (c==='.'&&!(/\d/.test(s[i-1]||'')&&/\d/.test(s[i+1]||'')));
  if(!end)continue;
  while(i+1<s.length&&'」』）)"\'”’'.indexOf(s[i+1])>=0)cur2+=s[++i];
  if(cur2.trim())out.push(cur2);else if(out.length)out[out.length-1]+=cur2;
  cur2='';
 }
 if(cur2.trim())out.push(cur2);else if(cur2&&out.length)out[out.length-1]+=cur2;
 return out;
}
function splitS(text){
 try{if(window.ZZ371_STORY&&ZZ371_STORY.splitSentences)return ZZ371_STORY.splitSentences(text)}catch(e){}
 return splitLocal(text);
}
function sentHTML(a){ /* 主文逐句 span（純文字、不逐字磚）；EB1 英文細字另行，不入朗讀 */
 a=tri(a);if(!a)return '';
 var h=splitS(cur(a)).map(function(s){
  return '<span class="zz371-sent why373-sent">'+esc(s)+'</span>'}).join('');
 if(eb()===1)h+='<span class="why373-en">'+esc(a[2])+'</span>';
 return h;
}
/* ---- 頁面 ---- */
function showPage(html){
 var z=el('v2zone');
 if(!z){z=document.createElement('div');z.id='v2zone';document.body.appendChild(z)}
 z.innerHTML=html;
 try{show('v2zone')}catch(e){z.classList.remove('hide')}
 try{window.scrollTo(0,0)}catch(e){}
}
var VIEW=null; /* {t:'cat',cat} | {t:'ep',id,answered:bool,got:bool,no:{}} */
function syncView(){ /* 整合修正：back370 以 innerHTML 還原舊頁時 VIEW 可能停喺另一層
   （實測：篇章撳返回去分類、再用返回手勢返篇章，VIEW 仍係 cat，答題／朗讀會無反應）。
   以畫面根節點標記為準認返而家嗰頁；已答／答錯／星星提示由畫面還原，唔改內容同進度。 */
 try{
  var r=el('why373root');if(!r)return;
  var tag=r.getAttribute('data-why373-view')||'',i=tag.indexOf(':');
  if(i<0)return;
  var t=tag.slice(0,i),id=tag.slice(i+1);
  if(t==='cat'&&catOf(id)){if(!VIEW||VIEW.t!=='cat'||VIEW.cat!==id)VIEW={t:'cat',cat:id};return}
  if(t==='ep'&&byId(id)&&(!VIEW||VIEW.t!=='ep'||VIEW.id!==id)){
   var no={};
   Array.prototype.forEach.call(r.querySelectorAll('.why373-no[data-why373opt]'),function(b){
    no[b.getAttribute('data-why373opt')]=1});
   VIEW={t:'ep',id:id,answered:!!r.querySelector('.why373-opt[disabled]'),
    got:!!r.querySelector('.why373-star'),no:no};
  }
 }catch(e){}
}
function categoryPage(catId,noLoad){
 var p=prof(),c=catOf(catId);if(!p||!c)return false;
 stopRead();
 VIEW={t:'cat',cat:catId};
 var s=store(p),list=inCat(catId),
     n=list.filter(function(e){return s.ok[e.id]}).length;
 var h='<div id="why373root" class="why373" data-why373-view="cat:'+esc(catId)+'"><div class="bar why373-bar">'
  +'<button type="button" class="btn l" onclick="WHY373.whyHome()">← '+T(U.backWhy)+'</button></div>'
  +'<div class="why373-head"><h2 class="why373-h">'+T(c.t)+'</h2>'
  +'<p class="sub">'+T(c.d)+' · '+n+' / '+list.length+' '+T(U.count)+'</p></div>'
  +(list.length?'<div class="why373-grid">'+list.map(function(e){
     var u=thumbOf(e.id);
     return '<button type="button" class="why373-card" data-why373="'+esc(e.id)+'" onclick="WHY373.open(\''+esc(e.id)+'\')">'
      +(u?'<img src="'+u+'" alt="" draggable="false">':'<span class="why373-ph"></span>')
      +'<span class="why373-ct">'+T(e.title)+(s.ok[e.id]?' <span class="why373-tick" title="'+esc(cur(U.done))+'">✓</span>':'')+'</span></button>';
    }).join('')+'</div>'
   :'<p class="sub">'+T(U.empty)+'</p>')
  +'</div>';
 /* 先起載入先畫頁，狀態先係「載入緊」；回調重畫帶 noLoad，失敗唔會自己無限再試，
    要下次入頁先再試 */
 if(list.length&&!noLoad){
  var packs=[];
  list.forEach(function(e){var k=imgInfo(e.id).thumb;
   if(packs.indexOf(k)<0)packs.push(k)});
  packs.forEach(function(k){ /* 逐包獨立：一包失敗，另一包的圖照顯示 */
   if(B[k].s!==2)loadB(k,function(){
    if(VIEW&&VIEW.t==='cat'&&VIEW.cat===catId&&el('why373root'))categoryPage(catId,true)})});
 }
 showPage(h);
 return true;
}
function epPage(){
 var p=prof();if(!p||!VIEW||VIEW.t!=='ep')return;
 var e=byId(VIEW.id);if(!e){VIEW=null;whyHome();return}
 var c=catOf(e.cat),k=imgInfo(e.id).big,loaded=B[k].s===2;
 var backLabel=c?c.t:U.why;
 var h='<div id="why373root" class="why373" data-why373-view="ep:'+esc(e.id)+'"><div class="bar why373-bar">'
  +'<button type="button" class="btn l" onclick="WHY373.category(\''+esc(e.cat)+'\')">← '+T(backLabel)+'</button></div>'
  +'<div class="why373-head"><h2 class="why373-h" id="why373title">'+T(e.title)+'</h2></div>'
  +'<p class="why373-readbar"><button type="button" class="btn g" onclick="WHY373.sayAll()">🔊 '+T(U.listenAll)+'</button>'
  +'<button type="button" class="btn l why373-stop" id="why373stop" style="display:none" onclick="WHY373.stop()">⏹ '+T(U.stop)+'</button></p>';
 if(!loaded)h+='<p class="sub" id="why373load">'+T(B[k].s===1?U.loading:U.noimg)+'</p>';
 h+=e.panels.map(function(pn,i){
   var u=imgOf(k,e.id+'-'+(i+1)),label=tri(pn.label);
   return '<div class="why373-panel" data-why373-panel="'+i+'">'
    +(u?'<img src="'+u+'" alt="'+esc(cur(tri(e.title)))+' '+(i+1)+'" draggable="false">':'<div class="why373-ph2"></div>')
    +'<p class="why373-text"><span class="why373-num">'+(i+1)+'</span>'
    +(label&&cur(label)?'<b>'+T(label)+'　</b>':'')
    +'<span class="why373-main">'+sentHTML(pn.text)+'</span>'
    +' <button type="button" class="btn l why373-spk" aria-label="'+esc(cur(U.listen))+'" onclick="WHY373.sayPanel('+i+')">🔊</button></p></div>';
  }).join('');
 var safety=tri(e.safety);
 if(safety&&cur(safety))h+='<p class="why373-safety">⚠ <span class="why373-main">'+sentHTML(safety)+'</span></p>';
 h+='<h3 class="why373-h3">'+T(U.words)+'</h3><div class="why373-words">'
  +(e.words||[]).map(function(w){
     var rom=cmn()?w.pinyin:w.jyutping;
     return '<button type="button" class="why373-word" onclick="WHY373.sayChar(\''+esc(w.ch)+'\')">'
      +'<b>'+esc(w.ch)+'</b><small>'+esc(rom)+(eb()>0?' · '+esc(w.en):'')+'</small><span>🔊</span></button>';
    }).join('')+'</div>';
 h+='<h3 class="why373-h3">'+T(U.quiz)+'</h3>'
  +'<p class="why373-q">'+P(e.quiz.q)
  +' <button type="button" class="btn l why373-spk" onclick="WHY373.sayQuiz()">🔊</button></p>'
  +'<div class="why373-opts">'+e.quiz.options.map(function(o,i){
     var cls='btn why373-opt';
     if(VIEW.answered&&i===e.quiz.answer)cls+=' why373-ok';
     if(VIEW.no[i])cls+=' why373-no';
     return '<button type="button" class="'+cls+'" data-why373opt="'+i+'"'+(VIEW.answered?' disabled':'')
      +' onclick="WHY373.pick('+i+',this)">'+P(o)+'</button>';
    }).join('')+'</div>'
  +'<p id="why373msg" class="why373-msg">'+(VIEW.answered?'<span class="why373-right">✓ '+T(U.right)
      +(VIEW.got?' <span class="why373-star">+1 ★</span>':'')+'</span>':'')+'</p>';
 var talk=tri(e.talk);
 if(talk&&cur(talk)) /* 生活親子問題卡：無對錯、無星、唔寫任何進度 */
  h+='<div class="why373-talk"><h3>'+T(U.talk)+'</h3>'
   +'<p class="why373-talksub">'+T(U.talkSub)+'</p>'
   +'<p class="why373-talkq">'+P(talk)+'</p></div>';
 var nx=nextOf(e);
 h+='<div class="why373-nav"><button type="button" class="btn" onclick="WHY373.category(\''+esc(e.cat)+'\')">← '+T(backLabel)+'</button>'
  +(nx&&nx.id!==e.id?'<button type="button" class="btn g" data-why373next="'+esc(nx.id)+'" onclick="WHY373.open(\''+esc(nx.id)+'\')">'+T(U.next)+' · '+T(nx.title)+' →</button>':'')
  +'</div></div>';
 showPage(h);
}
function openEp(id){
 var p=prof();if(!p||!byId(id))return false;
 stopRead();
 var s=store(p);s.read[id]=1;save();
 VIEW={t:'ep',id:id,answered:false,got:false,no:{}};
 var k=imgInfo(id).big;
 if(B[k].s!==2)loadB(k,function(){ /* 先起載入，首畫先會講「載入緊」而唔係誤報冇圖 */
  if(VIEW&&VIEW.t==='ep'&&imgInfo(VIEW.id).big===k&&el('why373root'))epPage()});
 epPage();
 return true;
}
function whyHome(){ /* 返回 unify371 點解小百科分類頁；獨立測試／未整合就返主頁 */
 stopRead();VIEW=null;
 try{if(window.ZZ371&&typeof ZZ371.why==='function'){ZZ371.why();return}}catch(e){}
 try{show('home')}catch(e){}
}
function sayText(t){ /* t=[粵,國,EN]；EB2 英文（剔中文字，免英文聲讀怪音），其餘中央 say */
 t=tri(t);if(!t)return;
 try{
  if(eb()===2){if(typeof spk==='function')spk(t[2].replace(/[一-鿿]+/g,'').replace(/\s+/g,' '),'en')}
  else if(typeof say==='function')say(zh(t));
 }catch(e){}
}
function readLang(){return eb()===2?'en':(cmn()?'mand':'yue')}
function domItems(root,onlyPanel,e){
 var items=[],lang=readLang();
 function push(sp){
  var it={text:sp.textContent,el:sp};
  if(lang==='en')it.speak=it.text.replace(/[一-鿿]+/g,'').replace(/\s+/g,' ');
  items.push(it);
 }
 if(onlyPanel==null){
  var h=el('why373title');
  if(h){var t={text:cur(tri(e.title)),el:h};
   if(lang==='en')t.speak=t.text.replace(/[一-鿿]+/g,'').replace(/\s+/g,' ');
   items.push(t)}
 }
 Array.prototype.forEach.call(root.querySelectorAll('.why373-panel'),function(pn,i){
  if(onlyPanel!=null&&i!==onlyPanel)return;
  Array.prototype.forEach.call(pn.querySelectorAll('.why373-main .why373-sent'),push);
 });
 if(onlyPanel==null){
  var sf=root.querySelector('.why373-safety');
  if(sf)Array.prototype.forEach.call(sf.querySelectorAll('.why373-main .why373-sent'),push);
 }
 return items.filter(function(x){return String(x.speak||x.text||'').trim()});
}
function readPage(onlyPanel){
 syncView();
 var root=el('why373root'),e=VIEW&&VIEW.t==='ep'&&byId(VIEW.id);
 if(!root||!e)return 0;
 stopRead(); /* 開新一段先停舊聲，唔疊聲 */
 var items=domItems(root,onlyPanel,e);
 if(!items.length)return 0;
 READING=true;
 try{
  if(window.ZZ371_STORY&&ZZ371_STORY.readSentences){
   var n=ZZ371_STORY.readSentences(items,{lang:readLang(),stopEl:el('why373stop'),
    onDone:function(){READING=false}});
   if(!n)READING=false;
   return n;
  }
 }catch(x){}
 /* 無 ZZ371：成段合成一個 utterance 經中央 say/spk（逐句叫會俾中央 cancel 打斷） */
 var b=el('why373stop');if(b)b.style.display='';
 var text=items.map(function(x){return x.speak||x.text}).join(eb()===2?' ':'');
 try{
  if(eb()===2){if(typeof spk==='function')spk(text,'en')}
  else if(typeof say==='function')say(text);
 }catch(x){}
 return items.length;
}
function pick(i,btn){
 syncView();
 if(!VIEW||VIEW.t!=='ep'||VIEW.answered)return;
 var e=byId(VIEW.id),msg=el('why373msg');
 if(i!==e.quiz.answer){ /* 錯：提示、不扣分、可以再揀 */
  VIEW.no[i]=1;
  try{if(typeof sfx==='function')sfx('no')}catch(x){}
  if(btn)btn.classList.add('why373-no');
  if(msg)msg.innerHTML='<span class="why373-hint">'+T(U.try)+'</span>';
  return;
 }
 VIEW.answered=true;
 var p=prof(),got=false;
 try{
  if(p){
   var s=store(p);s.ok[e.id]=1;
   if(s.star[e.id]!==todayStr()){ /* 每篇每日最多 1 粒（落盤，不靠 session token） */
    if(window.AV259Full&&window.AV259Full()){ /* 滿星照玩：不入賬、不燒 token、不寫日期、無假星 */
     if(window.AV259CapNotice)window.AV259CapNotice(false);
    }else{
     got=!!(window.AV259Earn&&window.AV259Earn('why372:'+p.id+':'+todayStr()+':'+e.id));
     if(got)s.star[e.id]=todayStr();
    }
   }
   save();
  }
 }catch(x){}
 VIEW.got=got;
 try{if(typeof sfx==='function')sfx('ok')}catch(x){}
 try{if(btn&&typeof burst==='function')burst(btn,8)}catch(x){}
 epPage();
 var m=el('why373msg');if(m&&m.scrollIntoView)try{m.scrollIntoView({block:'center'})}catch(x){}
}
window.WHY373={
 category:categoryPage,open:openEp,pick:pick,whyHome:whyHome,stop:stopRead,
 counts:counts,cats:CATS,
 sayPanel:function(i){return readPage(i)},
 sayAll:function(){return readPage(null)},
 sayQuiz:function(){syncView();stopRead();var e=VIEW&&byId(VIEW.id);if(e)sayText(e.quiz.q)},
 sayChar:function(c){stopRead();try{if(typeof say==='function')say(c)}catch(e){}}, /* EB2 都讀中文字 */
 _test:{DATA:DATA,U:U,CATS:CATS,B:B,IMG:IMG,PACKS:PACKS,imgInfo:imgInfo,RETRY:RETRY,loadB:loadB,store:store,
  nextOf:nextOf,splitLocal:splitLocal,reading:function(){return READING},
  view:function(){return VIEW},syncView:syncView}
};
function refresh(){ /* 轉 EB／國語：睇緊嗰頁即刻換文案；已離開就不可搶回畫面 */
 try{
  stopRead();syncView();
  var z=el('v2zone'),r=el('why373root');
  /* back370 以 innerHTML 還原舊頁時根節點同 VIEW 可能唔一致：唔一致就唔重畫，免跳頁 */
  var tag=VIEW?(VIEW.t==='cat'?'cat:'+VIEW.cat:'ep:'+VIEW.id):'';
  if(VIEW&&r&&r.getAttribute('data-why373-view')===tag&&z&&!z.classList.contains('hide')){
   if(VIEW.t==='cat')categoryPage(VIEW.cat);else epPage()}
 }catch(e){}
}
['togEB','togVM'].forEach(function(k){
 try{
  var f=window[k];
  if(typeof f==='function'&&!f._why373){
   var w=function(){var r=f.apply(this,arguments);refresh();return r};
   w._why373=true;window[k]=w;
  }
 }catch(e){}
});
/* 離頁即停：任何模組經中央 show() 轉頁都停聲（本檔自己轉頁亦然，朗讀本身不叫 show） */
try{
 var _show=window.show;
 if(typeof _show==='function'&&!_show._why373){
  var _w=function(){if(READING)stopRead();return _show.apply(this,arguments)};
  _w._why373=true;window.show=_w;
 }
}catch(e){}
try{window.addEventListener('popstate',function(){stopRead()})}catch(e){}
try{window.addEventListener('pagehide',function(){stopRead()})}catch(e){}
try{document.addEventListener('visibilitychange',function(){if(document.hidden)stopRead()})}catch(e){}
try{ /* 唔經 show() 嘅 innerHTML 換頁（back370 還原等）：根節點唔見咗即停，唔讀空氣 */
 if(window.MutationObserver&&document.body)
  new MutationObserver(function(){if(!el('why373root')){if(READING)stopRead()}else syncView()})
   .observe(document.body,{childList:true,subtree:true});
}catch(e){}
try{
 var st=document.createElement('style');
 st.textContent=
  '.why373{max-width:880px;margin:0 auto;padding:6px 2px 36px;box-sizing:border-box}'
 +'.why373 *{box-sizing:border-box}'
 +'.why373-head{padding-right:88px}' /* 右上留俾常駐頭像，標題不俾頭像遮住 */
 +'.why373-h{margin:6px 0 4px;overflow-wrap:break-word}'
 +'.why373-h3{margin:22px 0 8px}'
 +'.why373-eninline{font-size:12px;font-weight:400;color:var(--acc2,#4db6ac)}'
 +'.why373 .btn.g .why373-eninline{color:#dff3ef}' /* EB1 藍底按鈕英文細字要夠對比 */
 +'.why373-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:12px 0;align-items:start}'
 +'@media(min-width:700px){.why373-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}'
 +'.why373-card{border:2px solid var(--line,#b9cfe8);border-radius:16px;overflow:hidden;'
 +'background:var(--card,#fff);color:var(--ink,inherit);cursor:pointer;padding:0;font:inherit;'
 +'text-align:left;min-width:0;box-shadow:0 3px 10px rgba(60,90,140,.14)}'
 +'.why373-card img{display:block;width:100%;aspect-ratio:2/1;object-fit:cover}'
 +'.why373-ph{display:block;width:100%;aspect-ratio:2/1;background:linear-gradient(135deg,#cfe3f7,#e7eefb)}'
 +'.why373-ct{display:block;padding:8px 10px;font-weight:800;font-size:16px;line-height:1.35;overflow-wrap:break-word}'
 +'.why373-tick{color:#2e7d32}'
 +'.why373-readbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}'
 +'.why373-panel{max-width:780px;margin:14px auto;background:var(--card,#fff);'
 +'border:2px solid var(--line,#d5e2f2);border-radius:18px;overflow:hidden;'
 +'box-shadow:0 3px 12px rgba(60,90,140,.12)}'
 +'.why373-panel img{display:block;width:100%;max-width:100%;height:auto}' /* 靜止：無動畫、無 transform */
 +'.why373-ph2{width:100%;aspect-ratio:2/1;background:linear-gradient(135deg,#cfe3f7,#e7eefb)}'
 +'.why373-text{font-size:20px;line-height:1.75;margin:0;padding:12px 16px 14px;overflow-wrap:break-word}'
 +'.why373-num{display:inline-block;background:#2f6db3;color:#fff;font-weight:900;border-radius:50%;'
 +'width:28px;height:28px;line-height:28px;text-align:center;font-size:15px;margin-right:8px;vertical-align:2px}'
 +'.why373-sent{border-radius:6px;padding:1px 2px;-webkit-box-decoration-break:clone;box-decoration-break:clone}'
 +'.why373 .zz371-on{background:#ffe08a;color:#3d2c00;box-shadow:0 0 0 2px #f2b63c inset}'
 +'.why373-en{display:block;font-size:14px;line-height:1.5;color:var(--acc2,#4db6ac);margin-top:4px}'
 +'.why373-spk{padding:2px 10px;font-size:15px;min-height:40px}'
 +'.why373-safety{max-width:780px;margin:14px auto;background:#fff3d6;border:2px solid #e6b93d;'
 +'border-radius:14px;padding:12px 16px;font-size:17px;line-height:1.7;color:#4a3800}'
 +'.why373-words{display:flex;flex-wrap:wrap;gap:10px}'
 +'.why373-word{display:flex;flex-direction:column;align-items:center;gap:1px;background:var(--card,#fff);'
 +'color:var(--ink,inherit);cursor:pointer;border:2px solid var(--line,#b9cfe8);border-radius:14px;padding:8px 16px;font:inherit}'
 +'.why373-word b{font-size:36px;line-height:1.15}'
 +'.why373-word small{font-size:12px;color:var(--sub,#5a6b80)}'
 +'.why373-q{font-size:19px;font-weight:700;line-height:1.7;overflow-wrap:break-word}'
 +'.why373-opts{display:flex;flex-direction:column;gap:10px;max-width:640px}'
 +'.why373-opt{text-align:left;font-size:17px;line-height:1.55;padding:12px 16px;min-height:52px;overflow-wrap:break-word}'
 +'.why373-opt.why373-ok{border-color:#2e7d32;background:#cde8c8;color:#1d4d20;font-weight:800}'
 +'.why373-opt.why373-no{opacity:.55}'
 +'.why373-msg{min-height:30px;font-size:18px;font-weight:800}'
 +'.why373-right{color:#2e7d32}.why373-hint{color:#b26a00}'
 +'.why373-star{color:#e08a00;font-weight:900}'
 +'.why373-talk{background:var(--card,#fff8ec);border:2px dashed var(--acc2,#4db6ac);'
 +'border-radius:14px;padding:12px 16px;margin:14px 0;max-width:780px}'
 +'.why373-talk h3{margin:0 0 2px}'
 +'.why373-talksub{font-size:13px;color:var(--sub,#777);margin:0 0 8px}'
 +'.why373-talkq{font-size:18px;line-height:1.65;margin:8px 0;overflow-wrap:break-word}'
 +'.why373-nav{display:flex;flex-wrap:wrap;gap:10px;margin:20px 0 30px}'
 +'@media(max-width:420px){.why373-head{padding-right:76px}.why373-text{font-size:18px}}';
 document.head.appendChild(st);
}catch(e){}
})();
