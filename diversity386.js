/* 《字字有故事》v170「我們不同，也能做朋友」— 加拿大小鎮多元尊重主題（第 39 個加拿大主題 diversity）
   10 頁：大圖、三語內文、尊重小提示、朗讀（有停止、離頁即停）、一題溫和理解題。
   文案一律 [粵,國,EN]（來源：diversity-topic/內容.json，圖片 brief 不入程式）；
   EB0 中文、EB1 中英、EB2 全英文（不經舊字典補字，不顯示中文主題名或圖說）。
   圖按需載入：入主題先 fetch diversity393a/b-img.json 兩包（各 5 張，v177 全套重畫柔和水彩版，WebP q82；入口圖只在 diversity393t-img.json 一份，由 unify371 入區載入），
   每包重試 3 次（冷卻 1.2/3.5/8 秒），失敗文字照讀照答、不白頁，再入主題再試。
   完成／星星跟 sports371：答對任何一題 V212.markDone('diversity')；整個主題
   每日最多 1 粒星（中央 AV259Earn＋profile.diversity386.star 日期）；滿星照玩
   照完成、不呼叫入賬、不寫日期、無假星。不存兒童身分、答案歷史或逐頁進度。
   39 主題計數／貼紙／徽章顯示由 unify371 擁有。容器預設 #nw（back370 認得），
   每頁穩定唯一 h2；殼可指定容器和返回去向。 */
(function(){
'use strict';
if(window.DIVERSITY386)return;
function el(id){return document.getElementById(id)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function zh(a){return cmn()?a[1]:a[0]}
function T(a){var e=eb();if(e===2)return esc(a[2]);
 if(e===1)return esc(zh(a))+' <span style="font-size:12px;font-weight:400;color:var(--acc2)">· '+esc(a[2])+'</span>';
 return esc(zh(a))}
function P(a){var e=eb();if(e===2)return esc(a[2]);
 if(e===1)return esc(zh(a))+'<span class="dv386-en">'+esc(a[2])+'</span>';
 return esc(zh(a))}
function prof(){try{var P0=V2.getProfiles();if(!P0||!P0.profiles||!P0.profiles.length)return null;
 for(var i=0;i<P0.profiles.length;i++)if(P0.profiles[i].id===P0.current)return P0.profiles[i];
 return P0.profiles[0]}catch(e){return null}}
function save(){try{V2.saveProfiles()}catch(e){}}
function todayStr(){try{if(typeof todayKey==='function')return todayKey()}catch(e){}
 var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function stopVoice(){try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}}
var U={
 "back": [
  "返回",
  "返回",
  "Back"
 ],
 "backList": [
  "返回我們不同，也能做朋友",
  "返回我們不同，也能做朋友",
  "Back to Different and Friends"
 ],
 "cardDescription": [
  "同學、節日、尊重",
  "同學、節日、尊重",
  "Classmates, celebrations, respect"
 ],
 "done": [
  "主題完成",
  "主題完成",
  "Topic done"
 ],
 "listen": [
  "聽這一頁",
  "聽這一頁",
  "Hear this page"
 ],
 "loading": [
  "圖載入中……",
  "圖載入中……",
  "Pictures are loading…"
 ],
 "next": [
  "下一頁",
  "下一頁",
  "Next page"
 ],
 "noimg": [
  "現在載不到圖，文字照樣可以看；有網絡時再進來就有圖。",
  "現在載不到圖，文字照樣可以看；有網絡時再進來就有圖。",
  "The pictures could not load just now, but you can still read the words. Come back when you are online."
 ],
 "quiz": [
  "想一想，選一個答案",
  "想一想，選一個答案",
  "Think, then choose an answer"
 ],
 "right": [
  "答得好！",
  "答得好！",
  "Good thinking!"
 ],
 "stop": [
  "停止",
  "停止",
  "Stop"
 ],
 "subtitle": [
  "同一間課室、同一條街，有好多唔同嘅人。認識多一點，做朋友就容易一點。",
  "同一間課室、同一條街，有許多不同的人。多認識一點，做朋友就容易一點。",
  "One classroom and one street can hold many different people. The more we understand, the easier it is to be friends."
 ],
 "tip": [
  "尊重小提示",
  "尊重小提示",
  "Respect tip"
 ],
 "title": [
  "我們不同，也能做朋友",
  "我們不同，也能做朋友",
  "Different and Friends"
 ],
 "try": [
  "再想一想，可以看多次上面的文字。",
  "再想一想，可以再看一次上面的文字。",
  "Have another think. You can look at the words above again."
 ]
};
var DATA=[
 {
  "id": "different-us",
  "img": "diversity-01",
  "name": [
   "同一間課室，不同的我們",
   "同一間課室，不同的我們",
   "One classroom, many of us"
  ],
  "meta": [
   "課室 · 認識同學",
   "課室 · 認識同學",
   "Classroom · Getting to know people"
  ],
  "intro": [
   "喺同一間課室入面，同學嘅膚色、頭髮同眼睛可以好唔同；有人戴眼鏡，有人頭髮攣，有人頭髮直。我哋講嘅語言同名字亦唔同。外表只係一個人嘅一小部分，唔會話俾我哋知佢鍾意咩、叻咩，或者係一個點樣嘅朋友。想認識同學，最好係傾偈同埋一齊玩。",
   "在同一間課室裏，同學的膚色、頭髮和眼睛可以很不同；有人戴眼鏡，有人頭髮捲曲，有人頭髮筆直。我們說的語言和名字也不同。外表只是一個人的小部分，不會告訴我們他喜歡甚麼、擅長甚麼，或是怎樣的一位朋友。想認識同學，最好是交談和一起玩。",
   "In one classroom, classmates can have different skin tones, hair and eyes. Some wear glasses, some have curly hair, and some have straight hair. We also speak different languages and have different names. How someone looks is only a small part of who they are. It does not tell us what they like, what they are good at, or what kind of friend they are. To know someone, we can talk and play together."
  ],
  "safety": [
   "不要只看外表，就猜一個人是怎樣的人。",
   "不要只看外表，就猜一個人是怎樣的人。",
   "Do not guess what a person is like just from how they look."
  ],
  "quiz": {
   "answer": 1,
   "options": [
    [
     "只看他的外表",
     "只看他的外表",
     "Only look at how they look"
    ],
    [
     "同佢傾偈，一齊玩",
     "和他交談，一起玩",
     "Talk and play together"
    ],
    [
     "幫佢改一個新名字",
     "替他改一個新名字",
     "Give them a new name"
    ]
   ],
   "q": [
    "想認識新同學，邊個方法最好？",
    "想認識新同學，哪個方法最好？",
    "What is a good way to get to know a new classmate?"
   ]
  }
 },
 {
  "id": "do-not-guess",
  "img": "diversity-02",
  "name": [
   "不用猜同學從哪裏來",
   "不用猜同學從哪裏來",
   "We do not need to guess"
  ],
  "meta": [
   "學校 · 每個人都有自己的故事",
   "學校 · 每個人都有自己的故事",
   "School · Everyone has their own story"
  ],
  "intro": [
   "有啲同學喺加拿大出生，有啲由其他地方搬嚟；有啲屋企人喺度住咗好耐，有啲啱啱先到。聽到一種語言，或者見到一個樣貌，唔代表我哋知佢喺邊度出生。唔使不停追問。如果同學想講自己嘅故事，我哋可以留心聽；如果佢唔想講，亦完全冇問題。",
   "有些同學在加拿大出生，有些從其他地方搬來；有些家人已在這裏住了很久，有些剛剛來到。聽到一種語言，或看見一個樣貌，不代表我們知道他在哪裏出生。我們不用不停追問。如果同學想說自己的故事，我們可以留心聽；如果他不想說，也完全沒有問題。",
   "Some classmates were born in Canada, and some moved here from another place. Some families have lived here for a long time, and some have just arrived. Hearing a language or seeing how someone looks does not tell us where they were born. We do not need to keep asking. If a classmate wants to share their story, we can listen. If they do not want to, that is perfectly fine."
  ],
  "safety": [
   "每個人都可以自己決定，想分享幾多自己的故事。",
   "每個人都可以自己決定，想分享多少自己的故事。",
   "Everyone can choose how much of their own story to share."
  ],
  "quiz": {
   "answer": 0,
   "options": [
    [
     "尊重佢，繼續一齊玩",
     "尊重他，繼續一起玩",
     "Respect that and keep playing together"
    ],
    [
     "不停再問",
     "不停再問",
     "Keep asking again and again"
    ],
    [
     "自己亂猜",
     "自己亂猜",
     "Make up a guess"
    ]
   ],
   "q": [
    "同學唔想講自己嘅故事，我哋可以點做？",
    "同學不想說自己的故事，我們可以怎樣做？",
    "If a classmate does not want to share their story, what can we do?"
   ]
  }
 },
 {
  "id": "names-and-accents",
  "img": "diversity-03",
  "name": [
   "名字值得好好讀",
   "名字值得好好讀",
   "Names are worth saying well"
  ],
  "meta": [
   "語言 · 名字和口音",
   "語言 · 名字和口音",
   "Language · Names and accents"
  ],
  "intro": [
   "名字係一個人好重要嘅一部分。如果我唔識讀同學嘅名字，可以有禮貌咁問：「請問你個名點讀？」然後慢慢練習。讀錯唔緊要，肯再試就好。每個人講嘢都可能有自己嘅口音，口音唔係笑話；聽唔清楚嗰陣，可以請對方慢慢講多次。",
   "名字是一個人很重要的一部分。如果我不懂讀同學的名字，可以有禮貌地問：「請問你的名字怎樣讀？」然後慢慢練習。讀錯不要緊，願意再試就好。每個人說話都可能有自己的口音，口音不是笑話；聽不清楚時，可以請對方慢慢再說一次。",
   "A name is an important part of who a person is. If I do not know how to say a classmate’s name, I can ask politely, “How do you say your name?” Then I can practise slowly. It is okay to get it wrong and try again. Everyone may have an accent when they speak, and an accent is not a joke. If I do not understand, I can ask the person to say it again slowly."
  ],
  "safety": [
   "不取笑別人的名字或口音，也不替別人改名。",
   "不取笑別人的名字或口音，也不替別人改名。",
   "Do not laugh at a name or an accent, and do not rename someone."
  ],
  "quiz": {
   "answer": 2,
   "options": [
    [
     "不叫他",
     "不叫他",
     "Never use their name"
    ],
    [
     "笑個名字好難讀",
     "笑這個名字很難讀",
     "Laugh because it is hard to say"
    ],
    [
     "有禮貌咁問，再慢慢練習",
     "有禮貌地問，再慢慢練習",
     "Ask politely and practise slowly"
    ]
   ],
   "q": [
    "唔識讀同學個名，可以點做？",
    "不懂讀同學的名字，可以怎樣做？",
    "What can you do if you do not know how to say a classmate’s name?"
   ]
  }
 },
 {
  "id": "families",
  "img": "diversity-04",
  "name": [
   "每個家庭都不一樣",
   "每個家庭都不一樣",
   "Every family is different"
  ],
  "meta": [
   "家庭 · 生活方式",
   "家庭 · 生活方式",
   "Families · Ways of living"
  ],
  "intro": [
   "每個家庭食嘅食物、著嘅衣服、講嘅語言同慶祝嘅節日都可以唔同。有啲家庭有宗教信仰，會祈禱或者去宗教場所；有啲家庭冇宗教，一樣會互相關心、慶祝生日同幫人。家庭大細亦唔同。唔同唔代表邊個好啲，重要嘅係每個人都受到尊重。",
   "每個家庭吃的食物、穿的衣服、說的語言和慶祝的節日都可以不同。有些家庭有宗教信仰，會祈禱或到宗教場所；有些家庭沒有宗教，一樣會互相關心、慶祝生日和幫助別人。家庭大小也不同。不同不代表誰比較好，重要的是每個人都受到尊重。",
   "Families can eat different foods, wear different clothes, speak different languages and celebrate different days. Some families have a religion and may pray or go to a place of worship. Some families do not have a religion, and they still care for one another, celebrate birthdays and help people. Families can also be different sizes. Different does not mean better or worse. What matters is that everyone is treated with respect."
  ],
  "safety": [
   "可以認識別人的生活方式，不用比較誰的家庭比較好。",
   "可以認識別人的生活方式，不用比較誰的家庭比較好。",
   "We can learn about other ways of living without ranking families."
  ],
  "quiz": {
   "answer": 1,
   "options": [
    [
     "一定有一家比較好",
     "一定有一家比較好",
     "One family must be better"
    ],
    [
     "唔同都可以互相尊重",
     "不同也可以互相尊重",
     "People can be different and still respect one another"
    ],
    [
     "不可以做朋友",
     "不可以做朋友",
     "They cannot be friends"
    ]
   ],
   "q": [
    "家庭生活方式唔同，代表咩？",
    "家庭生活方式不同，代表甚麼？",
    "What does it mean when families live in different ways?"
   ]
  }
 },
 {
  "id": "celebrations-one",
  "img": "diversity-05",
  "name": [
   "農曆新年和聖誕節",
   "農曆新年和聖誕節",
   "Lunar New Year and Christmas"
  ],
  "meta": [
   "節日 · 認識，不用一樣",
   "節日 · 認識，不用一樣",
   "Celebrations · Learning about them"
  ],
  "intro": [
   "農曆新年對好多華人、韓國、越南同其他家庭都好重要，但名稱、食物同習俗可以唔同；有啲家庭會團聚食飯、向長輩祝賀。聖誕節係基督徒慶祝耶穌誕生嘅節日，加拿大好多家庭喺十二月二十五日慶祝，亦有啲基督徒喺另一日慶祝。有啲家庭會聚餐送禮，有啲就唔慶祝。認識節日，唔代表人人都要用同一種方法過。",
   "農曆新年對許多華人、韓國、越南和其他家庭都很重要，但名稱、食物和習俗可以不同；有些家庭會團聚吃飯、向長輩祝賀。聖誕節是基督徒慶祝耶穌誕生的節日，加拿大許多家庭在十二月二十五日慶祝，也有些基督徒在另一天慶祝。有些家庭會聚餐送禮，有些則不慶祝。認識節日，不代表人人都要用同一種方法過。",
   "Lunar New Year is important to many Chinese, Korean, Vietnamese and other families, but its names, foods and customs can be different. Some families gather for a meal and give good wishes to elders. Christmas is when Christians celebrate the birth of Jesus. Many families in Canada celebrate on December 25, and some Christians celebrate on another day. Some families share meals and gifts, and some do not celebrate it. Learning about a celebration does not mean everyone marks it in the same way."
  ],
  "safety": [
   "朋友慶祝節日時，可以送上祝福；不慶祝也一樣值得尊重。",
   "朋友慶祝節日時，可以送上祝福；不慶祝也一樣值得尊重。",
   "We can wish friends well on their celebration, and respect people who do not celebrate it."
  ],
  "quiz": {
   "answer": 0,
   "options": [
    [
     "方法可以唔同",
     "方法可以不同",
     "Their ways can be different"
    ],
    [
     "一定要完全一樣",
     "一定要完全一樣",
     "They must all be exactly the same"
    ],
    [
     "只有一種才正確",
     "只有一種才正確",
     "Only one way can be right"
    ]
   ],
   "q": [
    "同一個節日，唔同家庭會點過？",
    "同一個節日，不同家庭會怎樣過？",
    "How might different families mark the same celebration?"
   ]
  }
 },
 {
  "id": "celebrations-two",
  "img": "diversity-06",
  "name": [
   "開齋節、排燈節和光明節",
   "開齋節、排燈節和光明節",
   "Eid al-Fitr, Diwali and Hanukkah"
  ],
  "meta": [
   "節日 · 名字和意思都不同",
   "節日 · 名字和意思都不同",
   "Celebrations · Different names and meanings"
  ],
  "intro": [
   "開齋節係穆斯林喺齋月結束時慶祝嘅節日，好多家庭會祈禱、聚餐、互相祝賀同幫助有需要嘅人。排燈節對好多印度教、錫克教、耆那教同有啲佛教家庭好重要，意思同習俗唔完全一樣；有啲家庭會點細小嘅陶土油燈。光明節係猶太人嘅節日，連續八晚點燭，紀念耶路撒冷聖殿重新獻上。節日唔同，唔好撈埋一齊；同一節日，每家嘅做法亦可以唔同。",
   "開齋節是穆斯林在齋月結束時慶祝的節日，許多家庭會祈禱、聚餐、互相祝賀和幫助有需要的人。排燈節對許多印度教、錫克教、耆那教和有些佛教家庭很重要，意思和習俗不完全一樣；有些家庭會點小小的陶土油燈。光明節是猶太人的節日，連續八晚點燭，紀念耶路撒冷聖殿重新獻上。節日不同，不要混在一起；同一節日，每家的做法也可以不同。",
   "Eid al-Fitr is celebrated by Muslims at the end of Ramadan. Many families pray, share meals, exchange greetings and help people in need. Diwali is important to many Hindu, Sikh and Jain families and some Buddhist families. Its meanings and customs are not all the same, and some families light small clay oil lamps called diyas. Hanukkah is a Jewish celebration with candles lit over eight nights, remembering the rededication of the Temple in Jerusalem. These celebrations are different, so we should not mix them up. Families may also mark the same celebration in different ways."
  ],
  "safety": [
   "不懂時可以安靜認識，或有禮貌地問；不要把節日用品當玩具。",
   "不懂時可以安靜認識，或有禮貌地問；不要把節日用品當玩具。",
   "If you are unsure, learn quietly or ask politely. Celebration items are not toys."
  ],
  "quiz": {
   "answer": 2,
   "options": [
    [
     "一晚",
     "一晚",
     "One night"
    ],
    [
     "三晚",
     "三晚",
     "Three nights"
    ],
    [
     "八晚",
     "八晚",
     "Eight nights"
    ]
   ],
   "q": [
    "光明節會連續幾多晚點燭？",
    "光明節會連續多少晚點燭？",
    "Over how many nights are Hanukkah candles lit?"
   ]
  }
 },
 {
  "id": "curious-kindly",
  "img": "diversity-07",
  "name": [
   "好奇，也可以有禮貌",
   "好奇，也可以有禮貌",
   "Curious and polite"
  ],
  "meta": [
   "身體界線 · 先問，不伸手",
   "身體界線 · 先問，不伸手",
   "Boundaries · Ask, do not touch"
  ],
  "intro": [
   "有啲人會戴頭巾，有啲人有特別嘅髮型，亦有啲人佩戴同信仰有關嘅用品。呢啲都係佢哋生活嘅一部分，唔係服裝表演，更加唔係玩具。我哋唔可以未經同意就摸人哋嘅頭髮、頭巾或者宗教用品。真係唔明，可以等合適時候有禮貌咁問，或者問老師同屋企人；對方唔想答，就停低。",
   "有些人會戴頭巾，有些人有特別的髮型，也有些人佩戴與信仰有關的用品。這些都是他們生活的一部分，不是服裝表演，更不是玩具。我們不可以未經同意就摸別人的頭髮、頭巾或宗教用品。真的不明白，可以等合適時候有禮貌地問，或問老師和家人；對方不想回答，就停下來。",
   "Some people wear a head covering, some have a particular hairstyle, and some wear something connected with their faith. These are part of their lives, not costumes and not toys. We must not touch someone’s hair, head covering or religious item without permission. If we truly do not understand, we can ask politely at a suitable time, or ask a teacher or family member. If the person does not want to answer, we stop."
  ],
  "safety": [
   "我的手要尊重別人的身體和物品。",
   "我的手要尊重別人的身體和物品。",
   "My hands respect other people’s bodies and belongings."
  ],
  "quiz": {
   "answer": 1,
   "options": [
    [
     "伸手摸一摸",
     "伸手摸一摸",
     "Reach out and touch it"
    ],
    [
     "唔好摸；合適時候有禮貌咁問",
     "不要摸；合適時候有禮貌地問",
     "Do not touch it; ask politely at a suitable time"
    ],
    [
     "叫其他人一齊睇",
     "叫其他人一起看",
     "Call other people over to stare"
    ]
   ],
   "q": [
    "對同學戴嘅頭巾好奇，應該點做？",
    "對同學戴的頭巾好奇，應該怎樣做？",
    "If you are curious about a classmate’s head covering, what should you do?"
   ]
  }
 },
 {
  "id": "food",
  "img": "diversity-08",
  "name": [
   "午餐盒裏有不同味道",
   "午餐盒裏有不同味道",
   "Many flavours at lunch"
  ],
  "meta": [
   "午餐 · 食物和選擇",
   "午餐 · 食物和選擇",
   "Lunch · Food and choices"
  ],
  "intro": [
   "午餐時間，有人帶飯同餃子，有人帶三文治、扁麵包、咖喱、湯或者沙律。食物嘅顏色、氣味同食法可以好唔同。唔係我食慣嘅食物，唔代表佢奇怪或者唔好食。我哋唔取笑人哋嘅午餐；有啲人因為信仰、過敏或者屋企習慣唔食某啲食物，我哋亦要尊重。學校食物規則要跟老師講嘅做。",
   "午餐時間，有人帶飯和餃子，有人帶三明治、扁麵包、咖喱、湯或沙拉。食物的顏色、氣味和吃法可以很不同。不是我吃慣的食物，不代表它奇怪或不好吃。我們不取笑別人的午餐；有些人因為信仰、過敏或家庭習慣不吃某些食物，我們也要尊重。學校食物規則要按老師說的做。",
   "At lunch, someone may bring rice and dumplings, while someone else brings a sandwich, flatbread, curry, soup or salad. Foods can have different colours, smells and ways of being eaten. A food I am not used to is not strange or bad. We do not laugh at someone’s lunch. Some people avoid certain foods because of faith, allergies or family habits, and we respect that. At school, we follow the food rules our teacher gives us."
  ],
  "safety": [
   "可以說「我未試過」，不要說別人的食物令人討厭。",
   "可以說「我未試過」，不要說別人的食物令人討厭。",
   "We can say, “I have not tried that,” without calling someone’s food disgusting."
  ],
  "quiz": {
   "answer": 0,
   "options": [
    [
     "我未試過呢種食物。",
     "我未試過這種食物。",
     "I have not tried that food."
    ],
    [
     "好奇怪呀！",
     "好奇怪呀！",
     "That looks strange!"
    ],
    [
     "你唔好食啦。",
     "你不要吃了。",
     "You should not eat that."
    ]
   ],
   "q": [
    "見到未食過嘅午餐，邊句最有禮貌？",
    "看見未吃過的午餐，哪句最有禮貌？",
    "Which is the politest thing to say about a lunch you have not tried?"
   ]
  }
 },
 {
  "id": "include",
  "img": "diversity-09",
  "name": [
   "有人被冷落時",
   "有人被冷落時",
   "When someone is left out"
  ],
  "meta": [
   "操場 · 邀請和求助",
   "操場 · 邀請和求助",
   "Playground · Invite and get help"
  ],
  "intro": [
   "如果有人成日被排斥，或者因為名字、口音、外表、食物同信仰俾人取笑，呢啲唔係普通玩笑。我哋可以走過去問：「你想唔想同我哋一齊玩？」亦可以陪佢去話俾老師或者其他可信大人知。唔使同人打交，亦唔使自己一個人解決；搵大人幫忙，係勇敢同負責嘅做法。",
   "如果有人常常被排斥，或因為名字、口音、外表、食物和信仰被人取笑，這不是普通玩笑。我們可以走過去問：「你想不想和我們一起玩？」也可以陪他去告訴老師或其他可信大人。不用和人打架，也不用自己一個人解決；找大人幫忙，是勇敢和負責的做法。",
   "If someone is often left out, or is teased because of their name, accent, appearance, food or faith, that is not just a joke. We can go over and ask, “Would you like to play with us?” We can also go with them to tell a teacher or another trusted adult. We do not need to fight or solve it alone. Getting help from an adult is brave and responsible."
  ],
  "safety": [
   "邀請別人加入，並把取笑和排斥告訴可信大人。",
   "邀請別人加入，並把取笑和排斥告訴可信大人。",
   "Invite the person in, and tell a trusted adult about teasing or exclusion."
  ],
  "quiz": {
   "answer": 2,
   "options": [
    [
     "一齊笑",
     "一起笑",
     "Join in the laughing"
    ],
    [
     "同人打交",
     "和人打架",
     "Start a fight"
    ],
    [
     "邀請佢一齊玩，再話俾可信大人知",
     "邀請他一起玩，再告訴可信大人",
     "Invite them to play and tell a trusted adult"
    ]
   ],
   "q": [
    "同學俾人取笑同排斥，我可以點做？",
    "同學被人取笑和排斥，我可以怎樣做？",
    "What can you do if a classmate is teased and left out?"
   ]
  }
 },
 {
  "id": "indigenous-peoples",
  "img": "diversity-10",
  "name": [
   "這片土地和原住民族",
   "這片土地和原住民族",
   "This land and Indigenous peoples"
  ],
  "meta": [
   "加拿大 · 不同民族，不同土地",
   "加拿大 · 不同民族，不同土地",
   "Canada · Different nations and lands"
  ],
  "intro": [
   "原住民族唔係一個民族。喺加拿大，第一民族、因紐特人同梅蒂人係唔同嘅民族；第一民族入面亦有好多唔同民族、語言、歷史同土地。佢哋唔係過去嘅人，今日仍然喺城市、社區同自己土地上生活、學習同工作。學校做土地致謝嗰陣，我哋要安靜聽，記得自己身處邊啲民族嘅土地。學習嗰陣，最好聽返嗰個民族自己點講，唔好將好多民族撈埋，亦唔好將傳統服飾當戲服。",
   "原住民族不是一個民族。在加拿大，第一民族、因紐特人和梅蒂人是不同的民族；第一民族之中也有許多不同民族、語言、歷史和土地。他們不是過去的人，今天仍然在城市、社區和自己的土地上生活、學習和工作。學校做土地致謝時，我們要安靜聽，記得自己身處哪些民族的土地。學習時，最好聽那個民族自己怎樣說，不要把許多民族混在一起，也不要把傳統服飾當戲服。",
   "Indigenous peoples are not one single people. In Canada, First Nations, Inuit and Métis are distinct, and there are many different First Nations with their own languages, histories and lands. Indigenous people are not only people of the past. Today they live, learn and work in cities, in communities and on their lands. When our school gives a land acknowledgement, we listen quietly and remember whose lands we are on. When we learn, it is best to listen to that nation’s own voices. We do not mix many nations into one, and traditional clothing is not a costume."
  ],
  "safety": [
   "用民族自己的名字，聽他們自己的故事。",
   "用民族自己的名字，聽他們自己的故事。",
   "Use a nation’s own name and listen to its own stories."
  ],
  "quiz": {
   "answer": 1,
   "options": [
    [
     "所有原住民族都係同一個民族",
     "所有原住民族都是同一個民族",
     "All Indigenous peoples are one single nation"
    ],
    [
     "第一民族、因紐特人同梅蒂人係唔同嘅",
     "第一民族、因紐特人和梅蒂人是不同的",
     "First Nations, Inuit and Métis are distinct"
    ],
    [
     "原住民族只係以前嘅人",
     "原住民族只是以前的人",
     "Indigenous peoples only lived in the past"
    ]
   ],
   "q": [
    "邊句講得啱？",
    "哪句說得對？",
    "Which sentence is correct?"
   ]
  }
 }
];
function byId(id){for(var i=0;i<DATA.length;i++)if(DATA[i].id===id)return DATA[i];return null}
/* ---- 圖包：兩包各 5 張，開主題先載；重試 3 次後歸 0，下次入主題再試 ---- */
var PACKS=[{url:'diversity393a-img.json',d:null,s:0,tried:false},
           {url:'diversity393b-img.json',d:null,s:0,tried:false}];
var WAITERS=[];
function flush(){var q=WAITERS;WAITERS=[];q.forEach(function(f){try{f()}catch(e){}})}
function fetchPack(b,n,done){
 fetch(b.url).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
 .then(function(j){
  if(!j||typeof j!=='object'||Array.isArray(j))throw new Error('bad bundle');
  b.s=2;b.d=j;done()})
 .catch(function(){
  if(n<3)setTimeout(function(){fetchPack(b,n+1,done)},[1200,3500,8000][n]);
  else{b.s=0;done()}});
}
function loadImg(cb){
 if(cb)WAITERS.push(cb);
 var pending=PACKS.filter(function(b){return b.s===1}).length;
 var todo=PACKS.filter(function(b){return b.s===0&&!b.tried});
 if(!pending&&!todo.length){WAITERS=[];return} /* 已定局（齊或失敗）：呼叫者剛畫完，不可同步回呼 render，否則失敗時無限重畫 */
 todo.forEach(function(b){b.tried=true;b.s=1;
  try{fetchPack(b,0,function(){if(!PACKS.some(function(x){return x.s===1}))flush()})}
  catch(e){b.s=0;if(!PACKS.some(function(x){return x.s===1}))flush()}});
}
function imgState(){ /* 2 兩包齊；1 載入中；0 有包載不到 */
 if(PACKS.every(function(b){return b.s===2}))return 2;
 if(PACKS.some(function(b){return b.s===1}))return 1;
 return 0}
function imgOf(e){
 for(var i=0;i<PACKS.length;i++){var u=PACKS[i].d&&PACKS[i].d[e.img];
  if(typeof u==='string'&&/^data:image\/(webp|png|jpeg);base64,/.test(u))return u}
 return ''}
/* ---- CSS（跟 sports371 基準變數；底部留位，固定導覽不遮題目和下一頁） ---- */
(function css(){
 try{
  if(el('dv386css'))return;
  var s=document.createElement('style');s.id='dv386css';
  s.textContent=
   '#dv386root{max-width:880px;margin:0 auto;padding:14px 14px 96px;box-sizing:border-box}'
  +'#dv386root *{box-sizing:border-box}'
  +'.dv386-h{font-size:28px;font-weight:900;color:var(--ink);margin:10px 0 4px;padding-right:92px}'
  +'.dv386-en{display:block;font-size:12px;font-weight:400;color:var(--acc2);margin-top:3px}'
  +'.dv386-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:14px}'
  +'@media(min-width:640px){.dv386-grid{grid-template-columns:repeat(3,1fr)}}'
  +'.dv386-card{padding:0;overflow:hidden;text-align:left;cursor:pointer;background:var(--card);color:var(--ink);border:2px solid var(--line);border-radius:22px;box-shadow:0 5px 14px rgba(155,95,43,.14);font:inherit}'
  +'.dv386-card:active{transform:scale(.98)}'
  +'.dv386-card img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}'
  +'.dv386-ph{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:4/3;padding:10px;text-align:center;font-weight:900;color:var(--old);background:linear-gradient(160deg,#ffe9cf,var(--bg))}'
  +'.dv386-ct{display:block;padding:10px 12px 12px;min-height:76px}'
  +'.dv386-ct b{display:block;font-size:18px;font-weight:900;line-height:1.3}'
  +'.dv386-meta{display:block;font-size:13px;color:var(--sub);margin-top:3px}'
  +'.dv386-hero{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:24px;display:block;box-shadow:0 5px 14px rgba(155,95,43,.14)}'
  +'.dv386-text{font-size:18px;line-height:1.7;color:var(--ink)}'
  +'.dv386-tip{font-size:16px;line-height:1.65;color:var(--ink);background:var(--card);border:2px solid var(--line);border-radius:20px;padding:12px 14px}'
  +'.dv386-row{display:flex;flex-wrap:wrap;gap:12px;margin:12px 0}'
  +'.dv386-row .btn,.dv386-opt,.dv386-nav .btn{min-height:56px}'
  +'.dv386-opts{display:grid;gap:12px;margin:12px 0}'
  +'.dv386-opt{text-align:left;font-size:17px}'
  +'.dv386-ok{border-color:var(--ok)!important}'
  +'.dv386-no{border-color:var(--no)!important;opacity:.65}'
  +'.dv386-msg{min-height:30px;font-size:18px;font-weight:900}'
  +'.dv386-star{color:var(--old)}'
  +'.dv386-nav{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;margin-top:16px}';
  document.head.appendChild(s);
 }catch(e){}
})();
function readNP(){try{
  if(window.V212&&typeof V212.readNP==='function')return V212.readNP()||{};
 }catch(e){}return {}}
function isDone(){return readNP().diversity>0}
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
 return '<span class="dv386-ph">'+T(e.name)+'</span>';
}
function loadNote(){var s=imgState();
 return s===2?'':'<p class="sub" id="dv386load">'+T(s===1?U.loading:U.noimg)+'</p>'}
function listPage(){
 stopVoice();
 VIEW={t:'list'};
 var h='<div id="dv386root"><div class="bar"><button class="btn l" onclick="DIVERSITY386.exit()">← '+T(U.back)+'</button></div>'
  +'<h2 class="dv386-h">'+T(U.title)+'</h2><p class="sub">'+P(U.subtitle)
  +(isDone()?' · ✓ '+T(U.done):'')+'</p>'+loadNote()
  +'<div class="dv386-grid">'+DATA.map(function(e){
    return '<button class="dv386-card" data-dv386="'+e.id+'" onclick="DIVERSITY386.detail(\''+e.id+'\')">'
     +imgHTML(e,'')
     +'<span class="dv386-ct"><b>'+T(e.name)+'</b>'
     +'<span class="dv386-meta">'+T(e.meta)+'</span></span></button>';
   }).join('')+'</div></div>';
 showPage(h);
 if(imgState()!==2)loadImg(function(){render()});
}
function detailPage(){
 if(!VIEW||VIEW.t!=='detail')return;
 var e=byId(VIEW.id);if(!e){listPage();return}
 var h='<div id="dv386root"><div class="bar"><button class="btn l" onclick="DIVERSITY386.list()">← '+T(U.backList)+'</button></div>'
  +'<h2 class="dv386-h">'+T(e.name)+'</h2>'
  +'<p class="sub">'+T(e.meta)+'</p>'+loadNote()
  +imgHTML(e,'dv386-hero')
  +'<div class="dv386-row">'
  +'<button class="btn g" onclick="DIVERSITY386.sayPage()">🔊 '+T(U.listen)+'</button>'
  +'<button class="btn" onclick="DIVERSITY386.stop()">⏹ '+T(U.stop)+'</button></div>'
  +'<p class="dv386-text">'+P(e.intro)+'</p>'
  +'<p class="dv386-tip"><b>💛 '+T(U.tip)+'</b><br>'+P(e.safety)+'</p>'
  +'<h3>'+T(U.quiz)+'</h3>'
  +'<p class="dv386-text">'+P(e.quiz.q)
  +' <button class="btn l" aria-label="'+esc(eb()===2?U.listen[2]:zh(U.listen))+'" onclick="DIVERSITY386.sayQuiz()">🔊</button></p>'
  +'<div class="dv386-opts">'+e.quiz.options.map(function(o,i){
     var cls='btn dv386-opt';
     if(VIEW.answered&&i===e.quiz.answer)cls+=' dv386-ok';
     if(VIEW.no[i])cls+=' dv386-no';
     return '<button class="'+cls+'" data-dv386opt="'+i+'"'+(VIEW.answered?' disabled':'')
      +' onclick="DIVERSITY386.pick('+i+',this)">'+P(o)+'</button>';
    }).join('')+'</div>'
  +'<p id="dv386msg" class="dv386-msg">'+(VIEW.answered?'✓ '+T(U.right)
      +(VIEW.got?' <span class="dv386-star">+1 ★</span>':''):'')+'</p>';
 var nx=DATA[(DATA.indexOf(e)+1)%DATA.length];
 h+='<div class="dv386-nav"><button class="btn" onclick="DIVERSITY386.list()">← '+T(U.backList)+'</button>'
  +'<button class="btn g" onclick="DIVERSITY386.detail(\''+nx.id+'\')">'+T(U.next)+' · '+T(nx.name)+' →</button></div></div>';
 showPage(h);
}
function pageVisible(){ /* 延遲重畫守衛（同 sports371）：圖遲到／轉語言時使用者已離開，絕不搶回畫面 */
 var rt=el('dv386root'),ct=el(containerId());
 if(!rt||!ct||!ct.contains(rt))return false;
 for(var n=rt;n&&n!==document.body;n=n.parentNode)
  if(n.classList&&n.classList.contains('hide'))return false;
 return true}
function render(){if(!VIEW||!pageVisible())return;if(VIEW.t==='list')listPage();else detailPage()}
function openDetail(id){
 if(!byId(id))return;
 stopVoice();
 VIEW={t:'detail',id:id,answered:false,got:false,no:{}};
 detailPage();
 if(imgState()!==2)loadImg(function(){render()});
}
function sayText(t){ /* EB2 只讀英文欄；其餘中央 say（國語模式讀繁體書面語欄） */
 try{
  if(eb()===2){if(typeof spk==='function')spk(t[2],'en')}
  else if(typeof say==='function')say(zh(t));
 }catch(e){}
}
function pick(i,btn){
 if(!VIEW||VIEW.t!=='detail'||VIEW.answered)return;
 var e=byId(VIEW.id),msg=el('dv386msg');
 if(i!==e.quiz.answer){ /* 錯：溫和提示、不扣星、不鎖頁，可以再選 */
  VIEW.no[i]=1;
  try{if(typeof sfx==='function')sfx('no')}catch(x){}
  if(btn)btn.classList.add('dv386-no');
  if(msg)msg.innerHTML=T(U.try);
  return;
 }
 VIEW.answered=true;
 var got=false;
 try{
  if(window.V212&&typeof V212.markDone==='function')V212.markDone('diversity');
  if(window.V212&&typeof V212.checkDone==='function')V212.checkDone();
 }catch(x){}
 try{
  var p=prof();
  if(p){
   if(!p.diversity386||typeof p.diversity386!=='object'||Array.isArray(p.diversity386))p.diversity386={};
   if(p.diversity386.star!==todayStr()){
    if(window.AV259Full&&window.AV259Full()){ /* 滿星：不呼叫、不寫日期、無假星 */
     if(window.AV259CapNotice)window.AV259CapNotice(false);
    }else{
     got=!!(window.AV259Earn&&window.AV259Earn('diversity386:'+p.id+':'+todayStr()+':diversity'));
     if(got){p.diversity386.star=todayStr();save()}
    }
   }
  }
 }catch(x){}
 VIEW.got=got;
 try{if(typeof sfx==='function')sfx('ok')}catch(x){}
 try{if(btn&&typeof burst==='function')burst(btn,8)}catch(x){}
 detailPage();
 var m=el('dv386msg');if(m&&m.scrollIntoView)try{m.scrollIntoView({block:'center'})}catch(x){}
}
function exit(){
 stopVoice();
 VIEW=null;
 if(typeof BACK==='function'){try{BACK();return}catch(e){}}
 try{if(window.NW&&typeof NW.hub==='function'){NW.hub();return}}catch(e){}
 try{show('home')}catch(e){}
}
window.DIVERSITY386={
 open:function(opts){
  if(opts&&typeof opts==='object'){
   if(typeof opts.container==='string')CONTAINER=opts.container;
   if(typeof opts.back==='function')BACK=opts.back;
  }
  PACKS.forEach(function(b){if(b.s===0)b.tried=false}); /* 重新入主題才再試載圖 */
  listPage();
 },
 list:listPage,detail:openDetail,pick:pick,exit:exit,stop:stopVoice,
 data:DATA,title:U.title,isDone:isDone,
 sticker:function(){return {key:'diversity',name:U.title.slice(),done:isDone()}},
 sayPage:function(){var e=VIEW&&byId(VIEW.id);if(!e)return;
  sayText([0,1,2].map(function(i){
   return e.name[i]+(i===2?'. ':'。')+e.intro[i]+(i===2?' ':'')+e.safety[i]}))},
 sayQuiz:function(){var e=VIEW&&byId(VIEW.id);if(e)sayText(e.quiz.q)},
 _test:{U:U,PACKS:PACKS,byId:byId,loadImg:loadImg,imgOf:imgOf,imgState:imgState,
  view:function(){return VIEW}}
};
/* 轉 EB／國語：停聲＋正在看的頁即刻換文案（render 內置可見守衛） */
['togEB','togVM'].forEach(function(k){
 try{
  var f=window[k];
  if(typeof f==='function'&&!f._dv386){
   var w=function(){stopVoice();var r=f.apply(this,arguments);
    try{render()}catch(e){}
    return r};
   w._dv386=true;window[k]=w;
  }
 }catch(e){}
});
})();
