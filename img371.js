/* 《字字有故事》v3.71 舊圖內頁接駁（img371，未整合／未推送）
   來源（機械生成映射表，唔係人手估）：
   dec15-unify/普查母集.json oldImageSlots 518 槽位（S1–S518）＋
   dec15-unify/最終圖片目標清單.json 覆蓋槽位嘅 421 個目標（T001–T421；
   門面 D／運動 SP 唔喺度重複，嗰啲由 unify371／sports371 負責）。
   做法：唔改 live 內容同儲存；wrap 已知 render 函數攞穩定參數（主題／索引／
   onclick／id），再加有界 MutationObserver 處理內部下一題同節奏格。
   新圖按區／主題 base64 JSON bundle 按需載入、有限重試；未載到、缺鍵、
   壞資料或者 img error，一律保留原圖／原 emoji（原本空白先出漸變文字），
   唔白頁、唔鎖入口。數量圖逐粒重複；天氣只換顯示，NW.wx('emoji') 同
   hznd.wx 存值完全唔掂；硬幣面額、色塊、深呼吸圓、canvas、日曆格線、
   圖表格線、十格板、文字題同控制符號唔入本模組。
   載入次序：index 內嵌模組（NW/V212/V220/V221/hy）之後；建議
   entry368→feat363→science369→img371→unify371→back370。 */
(function(){
'use strict';
if(window.ZZ371_IMG)return;

/* 槽位：[id,區 k=加拿大幼稚園/h=常識與衛生,topic,kind,label,emoji,舊來源,target,題幹提示?]
   kind E入口 C主題卡 B分類箱 I分類項目 F對不對 O排次序 Q真emoji測驗 W天氣
   R節奏 M大肌肉 S上學 A動物安全 V V221卡 P社區人物 T家族樹 X安全補充
   D冬天溫度帶 H常識步驟 Y常識測驗 Z跟住做粒子 */
var SLOT_ROWS=[
["S1","k","dress","E","穿冬衣","🧥","tile:nw-dress","T001"],
["S2","k","vocab","E","校園詞彙","🏫","tile:nw-vocab","T002"],
["S3","k","phrase","E","開口說英文","💬","tile:nw-phrase","T003"],
["S4","k","safety","E","校園安全","🛡️","tile:nw-safety","T004"],
["S5","k","recycle","E","垃圾分類","♻️","tile:nw-recycle","T005"],
["S6","k","food","E","健康餐盤","🥗","tile:nw-food","T006"],
["S7","k","emo","E","情緒顏色","😊","tile:nw-emo","T007"],
["S8","k","calm","E","冷靜小技巧","🧘","tile:nw-calm","T008"],
["S9","k","share","E","輪流分享","🤝","tile:nw-share","T009"],
["S10","k","help","E","社區人物","🧑‍🚒","tile:nw-helper","T010"],
["S11","k","move","E","大肌肉運動","🏃","tile:nw-move","T011"],
["S12","k","mix","E","顏色混合","🎨","tile:nw-mix","T012"],
["S13","k","draw","E","繪畫板","🖍️","tile:nw-draw","T013"],
["S14","k","rhythm","E","節奏拍拍","🥁","tile:nw-rhythm","T014"],
["S15","k","rhyme","E","兒歌手指謠","🎵","tile:nw-rhyme","T015"],
["S16","k","weather","E","天氣","🌦️","tile:nw-weather","T016"],
["S17","k","season","E","四季","🍂","tile:nw-season","T017"],
["S18","k","animal","E","加拿大動物","🦫","tile:nw-animal","T018"],
["S19","k","plant","E","種子長大","🌱","tile:nw-plant","T019"],
["S20","k","float","E","浮與沉","🛟","tile:nw-float","T020"],
["S21","k","magnet","E","磁鐵","🧲","tile:nw-magnet","T021"],
["S22","k","measure","E","長短輕重","📏","tile:nw-measure","T022"],
["S23","k","calendar","E","日曆與時間","📅","tile:nw-calendar","T023"],
["S24","k","coins","E","認識錢幣","🪙","tile:nw-coins","T024"],
["S25","k","graph","E","數據圖表","📊","tile:nw-graph","T025"],
["S26","k","story","E","看圖說故事","🗣️","tile:nw-story","T026"],
["S27","k","name","E","寫自己的名字","✍️","tile:nw-name","T027"],
["S28","k","listen","E","聽指令猜一猜","👂","tile:nw-listen","T028"],
["S29","k","fest","E","節日日曆","🎊","tile:nw-fest","T029"],
["S30","k","school","E","一日上學流程","🚌","tile:nw-school","T030"],
["S31","k","wildlife","E","動物安全","🐻","tile:nw-wildlife","T031"],
["S32","k","anthem","E","國歌 O Canada","🎵","tile:nw-anthem","T032"],
["S33","k","senses","E","五感","👀","tile:nw-senses","T033"],
["S34","k","body","E","身體部位","🧍","tile:nw-body","T034"],
["S35","k","community","E","社區地方","🏘️","tile:nw-community","T035"],
["S36","k","transport","E","交通工具","🚗","tile:nw-transport","T036"],
["S37","k","family","E","我的家","👪","tile:nw-family","T037"],
["S38","k","winter","E","冬天點著衫","🧥","in:winter-band3","T038"],
["S39","h","wash","E","洗手","🧼","tile:hy-wash","T039"],
["S40","h","toilet","E","去廁所","🚽","tile:hy-toilet","T040"],
["S41","h","teeth","E","刷牙","🪥","tile:hy-teeth","T041"],
["S42","h","cough","E","咳嗽同打噴嚏","🤧","tile:hy-cough","T042"],
["S43","h","meal","E","食飯前後","🍽️","tile:hy-meal","T043"],
["S44","h","sleep","E","瞓覺前","🌙","tile:hy-sleep","T044"],
["S45","h","road","E","過馬路","🚦","tile:hy-road","T045"],
["S46","h","help","E","有危險打 911","🚨","tile:hy-help","T046"],
["S47","h","snow","E","落雪著衣","🧥","tile:nw-dress","T001"],
["S48","k","dress","C","毛線帽","🧢","ce:202","T047"],
["S49","k","dress","C","連指手套","🧤","ce:665","T048"],
["S50","k","dress","C","雪褲","❄️👖","in:tp-001","T049"],
["S51","k","dress","C","雪靴","❄️👢","in:tp-002","T050"],
["S52","k","dress","C","圍巾","🧣","ce:361","T051"],
["S53","k","dress","C","雨衣","🌧️🧥","in:tp-003","T052"],
["S54","k","dress","C","雨靴","🌧️👢","in:tp-004","T053"],
["S55","k","dress","C","太陽帽","👒","in:tp-005","T054"],
["S56","k","dress","C","防曬霜","🧴","ce:458","T055"],
["S57","k","dress","B","冷天","❄️","ce:137","T056"],
["S58","k","dress","B","熱天","☀️","ce:1","T057"],
["S59","k","dress","B","雨天","🌧️","ce:48","T058"],
["S60","k","dress","I","mittens 連指手套","🧤","ce:665","T048"],
["S61","k","dress","I","scarf 圍巾","🧣","ce:361","T051"],
["S62","k","dress","I","snow boots 雪靴","❄️👢","in:tp-002","T050"],
["S63","k","dress","I","toque 毛線帽","🧢","ce:202","T047"],
["S64","k","dress","I","snow pants 雪褲","❄️👖","in:tp-001","T049"],
["S65","k","dress","I","sun hat 太陽帽","👒","in:tp-005","T054"],
["S66","k","dress","I","sunglasses 太陽眼鏡","🕶️","in:tp-033","T059"],
["S67","k","dress","I","shorts 短褲","🩳","ce:667","T060"],
["S68","k","dress","I","sunscreen 防曬霜","🧴","ce:458","T055"],
["S69","k","dress","I","umbrella 雨傘","☂️","ce:385","T061"],
["S70","k","dress","I","raincoat 雨衣","🌧️🧥","in:tp-003","T052"],
["S71","k","dress","I","rain boots 雨靴","🌧️👢","in:tp-004","T053"],
["S72","k","dress","O","先穿雪褲","❄️👖","in:tp-001","T062"],
["S73","k","dress","O","再穿雪靴","❄️👢","in:tp-002","T063"],
["S74","k","dress","O","穿上外套，拉好拉鏈","🧥","ce:294","T064"],
["S75","k","dress","O","戴上毛線帽","🧢","ce:202","T065"],
["S76","k","dress","O","最後戴手套","🧤","ce:665","T066"],
["S77","k","vocab","C","小息","🛝","ce:442","T067"],
["S78","k","vocab","C","儲物格","🧺","top:vocab-cubby","T068"],
["S79","k","vocab","C","午餐袋","🍱","ce:653","T069"],
["S80","k","vocab","C","書包","🎒","ce:60","T070"],
["S81","k","vocab","C","圍圈時間","⭕","top:vocab-circle-time","T071"],
["S82","k","vocab","C","排隊","🚶‍♀️🚶","top:vocab-line-up","T072"],
["S83","k","vocab","C","洗手間","🚻","in:tp-006","T073"],
["S84","k","vocab","C","分享時間","🎤","top:vocab-show-tell","T074"],
["S85","k","vocab","C","圖書館","📚","ce:64","T075"],
["S86","k","vocab","C","體育館","🏃","ce:77","T076"],
["S87","k","vocab","C","校車","🚌","ce:188","T077"],
["S88","k","vocab","C","護童員","🛑👮","in:tp-007","T078"],
["S89","k","vocab","C","小食時間","🥪","in:tp-008","T079"],
["S90","k","vocab","C","水瓶","🥤","ce:74","T080"],
["S91","k","vocab","C","室內鞋","👟","ce:192","T081"],
["S92","k","vocab","C","老師","🧑‍🏫","job:teacher","T082"],
["S93","k","phrase","C","我要去洗手間。","🚻","","T083"],
["S94","k","phrase","C","我想喝水。","💧","ce:4","T084"],
["S95","k","phrase","C","我不舒服。","🤕","ce:537","T085"],
["S96","k","phrase","C","可以幫我嗎？","🙋","ce:67","T086"],
["S97","k","phrase","C","我可以跟你玩嗎？","🤝","ce:71","T087"],
["S98","k","phrase","C","我需要休息一下。","🧘","top:phrase-break","T088"],
["S99","k","phrase","C","我不明白。","🤔","ce:163","T089"],
["S100","k","phrase","C","我肚子餓。","😋","ce:428","T090"],
["S101","k","phrase","C","謝謝你！","🙏","ce:149","T091"],
["S102","k","safety","C","火警演習","🔔","ce:431","T092"],
["S103","k","safety","C","過馬路","🚦","ce:447","T093"],
["S104","k","safety","C","緊急電話","📞","ce:437","T094"],
["S105","k","safety","C","信任的大人","🧑‍🤝‍🧑","ce:407","T095"],
["S106","k","safety","C","食物過敏","🥜","in:tp-009","T096"],
["S107","k","safety","C","坐校車","🚌","ce:188","T097"],
["S108","k","safety","C","水上安全","🛟","in:tp-010","T098"],
["S109","k","safety","F","聽到火警鐘，要馬上排隊跟老師走。","🔔","ce:431","T099"],
["S110","k","safety","F","火警的時候，要先回去拿玩具。","🧸","ce:75","T100"],
["S111","k","safety","F","過馬路要先停、看、聽，再牽著大人的手過。","🚦","ce:447","T101"],
["S112","k","safety","F","球滾到馬路上，要馬上追出去。","⚽","ce:87","T102"],
["S113","k","safety","F","坐校車時要坐好，不站起來。","🚌","ce:188","T103"],
["S114","k","safety","F","陌生人說帶你去看小狗，你可以跟他走。","👤","ce:109","T104"],
["S115","k","safety","F","不要和同學交換食物，因為有人會過敏。","🥜","in:tp-009","T105"],
["S116","k","safety","F","在水邊玩，要有大人在旁邊看著。","🛟","in:tp-010","T106"],
["S117","k","safety","F","不舒服的觸碰，我可以說「不要」，然後告訴信任的大人。","🚫","ce:121","T107"],
["S118","k","safety","F","911 是用來玩的號碼。","📞","ce:437","T108"],
["S119","k","safety","F","冬天自己跑到結冰的湖面上玩。","🧊","ce:302","T109"],
["S120","k","safety","F","夏天出門要擦防曬、戴帽子。","🌞","ce:479","T110"],
["S121","k","recycle","B","回收","🔵","in:tp-036","T111"],
["S122","k","recycle","B","廚餘","🟢","in:tp-037","T112"],
["S123","k","recycle","B","垃圾","⚫","ce:642","T113"],
["S124","k","recycle","I","香蕉皮","🍌","ce:24","T114"],
["S125","k","recycle","I","鐵罐","🥫","ce:607","T115"],
["S126","k","recycle","I","報紙","📰","ce:342","T116"],
["S127","k","recycle","I","蘋果核","🍎","ce:23","T117"],
["S128","k","recycle","I","塑膠水樽","🥤","ce:74","T118"],
["S129","k","recycle","I","吃剩的飯菜","🍚","ce:59","T119"],
["S130","k","recycle","I","破襪子","🧦","ce:193","T120"],
["S131","k","recycle","I","蛋殼","🥚","ce:97","T121"],
["S132","k","recycle","I","紙箱","📦","ce:138","T122"],
["S133","k","recycle","I","舊牙刷","🪥","ce:242","T123"],
["S134","k","recycle","I","玻璃罐","🫙","ce:514","T124"],
["S135","k","recycle","I","糖果包裝紙","🍬","ce:273","T125"],
["S136","k","food","C","蔬菜水果","🥦🍎","in:tp-011","T126"],
["S137","k","food","C","全穀物","🍞🍚","in:tp-012","T127"],
["S138","k","food","C","蛋白質","🥚🐟🫘","in:tp-013","T128"],
["S139","k","food","C","水","💧","ce:4","T129"],
["S140","k","food","B","蔬果","🥦","ce:538","T126"],
["S141","k","food","B","穀物","🍞","ce:191","T127"],
["S142","k","food","B","蛋白質","🥚","ce:97","T128"],
["S143","k","food","B","少吃","🍬","ce:273","T130"],
["S144","k","food","I","西蘭花","🥦","ce:538","T131"],
["S145","k","food","I","蘋果","🍎","ce:23","T132"],
["S146","k","food","I","紅蘿蔔","🥕","ce:377","T133"],
["S147","k","food","I","麵包","🍞","ce:191","T134"],
["S148","k","food","I","白飯","🍚","ce:59","T135"],
["S149","k","food","I","意粉","🍝","in:tp-034","T136"],
["S150","k","food","I","雞蛋","🥚","ce:97","T137"],
["S151","k","food","I","魚","🐟","ce:52","T138"],
["S152","k","food","I","豆子","🫘","ce:388","T139"],
["S153","k","food","I","棒棒糖","🍭","ce:646","T140"],
["S154","k","food","I","甜甜圈","🍩","in:tp-035","T141"],
["S155","k","food","I","汽水","🥤","ce:74","T142"],
["S156","k","emo","C","藍色：慢慢的","🟦","ce:269","T143"],
["S157","k","emo","C","綠色：平靜","🟩","in:tp-014","T144"],
["S158","k","emo","C","黃色：有點亂","🟨","in:tp-015","T145"],
["S159","k","emo","C","紅色：很激動","🟥","in:tp-016","T146"],
["S160","k","emo","C","開心","😊","ce:148","T147"],
["S161","k","emo","C","難過","😢","ce:106","T148"],
["S162","k","emo","C","生氣","😠","ce:142","T149"],
["S163","k","emo","C","害怕","😨","ce:145","T150"],
["S164","k","emo","C","好睏","😴","ce:158","T151"],
["S165","k","calm","C","深呼吸","🌬️","ce:49","T152"],
["S166","k","calm","C","數到十","🔟","ce:22","T153"],
["S167","k","calm","C","抱抱公仔","🧸","ce:75","T154"],
["S168","k","calm","C","喝口水","💧","ce:4","T084"],
["S169","k","calm","C","去安靜角落","🤫","ce:260","T155"],
["S170","k","calm","C","說出來","🗣️","ce:162","T156"],
["S171","k","calm","C","請大人幫忙","🙋","ce:67","T086"],
["S172","k","calm","C","要一個抱抱","🫂","in:tp-017","T157"],
["S173","k","share","F","玩具只有一個，兩個人都想玩，可以輪流玩。","🧸","ce:75","T158"],
["S174","k","share","F","想說話的時候，舉手等老師叫我。","🙋","ce:67","T159"],
["S175","k","share","F","玩具玩完了，放在地上就好。","🗑️","ce:551","T160"],
["S176","k","share","F","想加入同學的遊戲，可以問：「我可以一起玩嗎？」","👋","ce:239","T161"],
["S177","k","share","F","同學不小心撞到我，我要馬上打他。","😠","ce:142","T162"],
["S178","k","share","F","看見同學跌倒了，可以問：「你還好嗎？」","🤕","ce:537","T163"],
["S179","k","share","F","分享零食時，一個人全部吃光。","🍰","ce:175","T164"],
["S180","k","share","F","做錯了事，要說「對不起」。","🙏","ce:149","T165"],
["S181","k","share","F","別人說話的時候，我要安靜地聽。","👂","ce:30","T166"],
["S182","k","help","C","消防員","🧑‍🚒","job:firefighter","T167"],
["S183","k","help","C","警察","👮","job:police","T168"],
["S184","k","help","C","醫生","👨‍⚕️🩺","job:doctor","T169"],
["S185","k","help","C","護士","👩‍⚕️💉","job:nurse","T170"],
["S186","k","help","C","救護員","🧑‍⚕️🚑","job:paramedic","T171"],
["S187","k","help","C","郵差","🧑‍💼✉️","job:mail","T172"],
["S188","k","help","C","校車司機","🧑‍✈️🚌","job:busdriver","T173"],
["S189","k","help","C","圖書館員","👩‍🏫📚","job:librarian","T174"],
["S190","k","help","C","牙醫","👩‍⚕️🦷","job:dentist","T175"],
["S191","k","help","C","老師","🧑‍🏫","job:teacher","T082"],
["S192","k","rhyme","C","洗手歌","🧼","ce:248","T176"],
["S193","k","rhyme","C","下雨歌","🌧️","ce:48","T177"],
["S194","k","rhyme","C","十隻小手指","🖐️","ce:427","T178"],
["S195","k","rhyme","C","冬天到","❄️","ce:137","T179"],
["S196","k","rhyme","C","Wash Wash Wash","🫧","ce:225","T180"],
["S197","k","rhyme","C","Stomp and Clap","👣","ce:118","T181"],
["S198","k","rhyme","C","Snowflake Song","⛄","ce:199","T182"],
["S199","k","weather","C","晴天","☀️","ce:1","T057"],
["S200","k","weather","C","多雲","⛅","in:tp-018","T183"],
["S201","k","weather","C","下雨","🌧️","ce:48","T058"],
["S202","k","weather","C","下雪","❄️","ce:137","T056"],
["S203","k","weather","C","大風","💨","ce:141","T184"],
["S204","k","weather","C","起霧","🌫️","ce:595","T185"],
["S205","k","weather","C","雷暴","⛈️","ce:434","T186"],
["S206","k","season","C","春天","🌸","ce:50","T187"],
["S207","k","season","C","夏天","☀️","ce:1","T188"],
["S208","k","season","C","秋天","🍁","ce:329","T189"],
["S209","k","season","C","冬天","❄️","ce:137","T190"],
["S210","k","season","O","春天","🌸","ce:50","T187"],
["S211","k","season","O","夏天","☀️","ce:1","T188"],
["S212","k","season","O","秋天","🍁","ce:329","T189"],
["S213","k","season","O","冬天","❄️","ce:137","T190"],
["S214","k","animal","C","河狸","🦫","in:tp-019","T191"],
["S215","k","animal","C","黑熊","🐻","ce:323","T192"],
["S216","k","animal","C","北極熊","🐻‍❄️","ce:673","T193"],
["S217","k","animal","C","鹿","🦌","ce:394","T194"],
["S218","k","animal","C","加拿大雁","🪿","in:tp-020","T195"],
["S219","k","animal","C","鮭魚","🐟","ce:52","T196"],
["S220","k","animal","C","白頭海鵰","🦅","ce:439","T197"],
["S221","k","animal","C","松鼠","🐿️","in:tp-021","T198"],
["S222","k","animal","C","浣熊","🦝","in:tp-022","T199"],
["S223","k","plant","C","種子","🌰","top:plant-seed","T200"],
["S224","k","plant","C","發芽","🌱","ce:51","T201"],
["S225","k","plant","C","葉子","🌿","ce:422","T202"],
["S226","k","plant","C","花","🌻","ce:577","T203"],
["S227","k","plant","C","根","🪴","top:plant-root","T204"],
["S228","k","plant","O","種子","🌰","ce:618","T200"],
["S229","k","plant","O","發芽","🌱","ce:51","T201"],
["S230","k","plant","O","長出葉子","🌿","ce:422","T205"],
["S231","k","plant","O","開花","🌻","ce:577","T203"],
["S232","k","float","B","浮","🌊","ce:206","T206"],
["S233","k","float","B","沉","⚓","ce:604","T207"],
["S234","k","float","I","木頭","🪵","ce:436","T208"],
["S235","k","float","I","石頭","🪨","ce:90","T209"],
["S236","k","float","I","蘋果","🍎","ce:23","T132"],
["S237","k","float","I","鐵釘","🔩","ce:510","T210"],
["S238","k","float","I","球","🏀","ce:286","T211"],
["S239","k","float","I","硬幣","🪙","ce:450","T212"],
["S240","k","float","I","樹葉","🍃","ce:228","T202"],
["S241","k","float","I","鑰匙","🔑","ce:523","T213"],
["S242","k","float","I","橡皮鴨","🦆","ce:92","T214"],
["S243","k","float","I","磚頭","🧱","ce:310","T215"],
["S244","k","float","I","羽毛","🪶","ce:227","T216"],
["S245","k","float","I","冰塊","🧊","ce:302","T217"],
["S246","k","magnet","B","吸得住","🧲","ce:670","T218"],
["S247","k","magnet","B","吸不住","🚫","ce:121","T219"],
["S248","k","magnet","I","鐵釘","🔩","ce:510","T210"],
["S249","k","magnet","I","迴紋針","📎","ce:348","T220"],
["S250","k","magnet","I","鐵罐","🥫","ce:607","T115"],
["S251","k","magnet","I","鐵錘","🔨","ce:238","T221"],
["S252","k","magnet","I","木頭","🪵","ce:436","T208"],
["S253","k","magnet","I","蘋果","🍎","ce:23","T132"],
["S254","k","magnet","I","毛公仔","🧸","ce:75","T222"],
["S255","k","magnet","I","紙","📄","ce:96","T223"],
["S256","k","magnet","I","襪子","🧦","ce:193","T224"],
["S257","k","magnet","I","塑膠杯","🥤","ce:74","T225"],
["S258","k","magnet","I","石頭","🪨","ce:90","T209"],
["S259","k","measure","O","螞蟻","🐜","ce:45","T226"],
["S260","k","measure","O","老鼠","🐭","ce:325","T227"],
["S261","k","measure","O","小狗","🐕","ce:287","T228"],
["S262","k","measure","O","大象","🐘","ce:95","T229"],
["S263","k","measure","O","小芽","🌱","ce:51","T201"],
["S264","k","measure","O","花","🌷","ce:445","T203"],
["S265","k","measure","O","樹","🌳","ce:6","T230"],
["S266","k","measure","O","山","🏔️","ce:300","T231"],
["S267","k","measure","O","蝸牛","🐌","ce:509","T232"],
["S268","k","measure","O","走路","🚶","ce:79","T233"],
["S269","k","measure","O","汽車","🚗","ce:86","T234"],
["S270","k","measure","O","飛機","✈️","ce:171","T235"],
["S271","k","story","C","下雨的一天","🌧️🐶🏠","in:tp-023","T236"],
["S272","k","story","C","生日派對","🎂🎈👧👦","in:tp-024","T237"],
["S273","k","story","C","堆雪人","❄️⛄🧒","in:tp-025","T238"],
["S274","k","story","C","上學","🚌🏫🎒","in:tp-026","T239"],
["S275","k","story","C","秋天的松鼠","🐿️🍂🌳","in:tp-027","T240"],
["S276","k","story","C","看醫生","🏥👩‍⚕️🤒","in:tp-028","T241"],
["S277","k","fest","C","感恩節","🦃","in:tp-029","T242"],
["S278","k","fest","C","萬聖節","🎃","ce:498","T243"],
["S279","k","fest","C","國殤紀念日","🌺","top:fest-poppy","T244"],
["S280","k","fest","C","橙衫日","🧡","top:fest-orange-shirt","T245"],
["S281","k","fest","C","聖誕節","🎄","ce:504","T246"],
["S282","k","fest","C","新年","🎆","ce:389","T247"],
["S283","k","fest","C","加拿大日","🍁","ce:329","T248"],
["S284","k","fest","C","農曆新年","🧧","ce:382","T249"],
["S285","k","fest","C","元宵節","🏮","ce:569","T250"],
["S286","k","fest","C","端午節","🐲","in:tp-030","T251"],
["S287","k","fest","C","中秋節","🥮","ce:373","T252"],
["S288","k","fest","C","土地致謝","🌎","in:tp-031","T253"],
["S289","k","anthem","C","國歌","🎵","ce:254","T254"],
["S290","k","anthem","C","加拿大國旗","🍁","ce:329","T255"],
["S291","k","anthem","C","早上廣播","🏫","ce:61","T256"],
["S292","k","anthem","C","站好","🧍","ce:7","T257"],
["S293","k","anthem","C","安靜","🤫","ce:260","T258"],
["S294","k","anthem","C","坐著聽","🪑","ce:107","T259"],
["S295","k","anthem","C","不會唱也可以","🙋","ce:67","T260"],
["S296","k","anthem","C","英文和法文","🎤","ce:104","T261"],
["S297","k","anthem","C","比賽前","🏒","in:tp-032","T262"],
["S298","k","anthem","C","加拿大日","🎆","ce:389","T248"],
["S299","k","anthem","F","O Canada 是加拿大的國歌。","🎵","ce:254","T263"],
["S300","k","anthem","F","聽到國歌，要站好、安靜聽。","🧍","ce:7","T264"],
["S301","k","anthem","F","播國歌的時候，可以在教室跑來跑去。","🏃","ce:77","T265"],
["S302","k","anthem","F","播國歌的時候，要大聲說話。","🗣️","ce:162","T266"],
["S303","k","anthem","F","站不起來的同學，可以坐著聽國歌。","🪑","ce:107","T267"],
["S304","k","anthem","F","國歌有英文版，也有法文版。","🎤","ce:104","T268"],
["S305","k","anthem","F","播國歌的時候，一邊玩玩具一邊聽。","🧸","ce:75","T269"],
["S306","k","anthem","F","有同學不會唱國歌，我們可以笑他。","🤝","ce:71","T270"],
["S307","k","emo","Q","開派對面","🥳","","T271"],
["S308","k","emo","Q","好睏面","😴","","T151"],
["S309","k","emo","Q","生氣面","😠","","T149"],
["S310","k","emo","Q","被愛面","🥰","","T272"],
["S311","k","emo","Q","害怕面","😨","","T150"],
["S312","k","emo","Q","難過面","😢","","T148"],
["S313","k","measure","Q","長頸鹿","🦒","","T273","哪個比較高？"],
["S314","k","measure","Q","小狗","🐕","","T228","哪個比較高？"],
["S315","k","measure","Q","火車","🚂","","T274","哪個比較長？"],
["S316","k","measure","Q","汽車","🚗","","T234","哪個比較長？"],
["S317","k","measure","Q","地球","🌎","","T275","哪個比較大？"],
["S318","k","measure","Q","足球","⚽","","T276","哪個比較大？"],
["S319","k","measure","Q","小芽","🌱","","T201","哪個比較矮？"],
["S320","k","measure","Q","樹","🌳","","T230","哪個比較矮？"],
["S321","k","measure","Q","大象","🐘","","T229","哪個比較重？"],
["S322","k","measure","Q","老鼠","🐭","","T227","哪個比較重？"],
["S323","k","measure","Q","羽毛","🪶","","T216","哪個比較輕？"],
["S324","k","measure","Q","石頭","🪨","","T209","哪個比較輕？"],
["S325","k","measure","Q","蘋果（數量組：🍎🍎🍎🍎🍎）","🍎🍎🍎🍎🍎","","T132","哪個比較多？"],
["S326","k","measure","Q","蘋果","🍎🍎","","T132","哪個比較多？"],
["S327","k","measure","Q","火箭","🚀","","T277","哪個比較快？"],
["S328","k","measure","Q","蝸牛","🐌","","T232","哪個比較快？"],
["S329","k","measure","Q","螞蟻","🐜","","T226","哪個比較細小？"],
["S330","k","measure","Q","大象","🐘","","T229","哪個比較細小？"],
["S331","k","measure","Q","星星（數量組：⭐⭐）","⭐⭐","","T278","哪個比較少？"],
["S332","k","measure","Q","星星（數量組：⭐⭐⭐⭐）","⭐⭐⭐⭐","","T278","哪個比較少？"],
["S333","k","graph","Q","蘋果","🍎","","T132"],
["S334","k","graph","Q","香蕉","🍌","","T279"],
["S335","k","graph","Q","葡萄","🍇","","T280"],
["S336","k","listen","Q","鷹","🦅","","T197"],
["S337","k","listen","Q","魚","🐟","","T196"],
["S338","k","listen","Q","龜","🐢","","T281"],
["S339","k","listen","Q","小狗","🐕","","T228"],
["S340","k","listen","Q","松鼠","🐿️","","T198"],
["S341","k","listen","Q","雪花","❄️","","T282"],
["S342","k","listen","Q","太陽","☀️","","T283"],
["S343","k","listen","Q","彩虹","🌈","","T284"],
["S344","k","listen","Q","手套","🧤","","T048"],
["S345","k","listen","Q","帽","🧢","","T285"],
["S346","k","listen","Q","雪靴","👢","","T050"],
["S347","k","listen","Q","牙刷","🪥","","T286"],
["S348","k","listen","Q","匙羹","🥄","","T287"],
["S349","k","listen","Q","鉛筆","✏️","","T288"],
["S350","k","listen","Q","貓","🐱","","T289"],
["S351","k","listen","Q","狗","🐶","","T228"],
["S352","k","listen","Q","牛","🐮","","T290"],
["S353","k","listen","Q","豬","🐷","","T291"],
["S354","k","listen","Q","時鐘","⏰","","T292"],
["S355","k","listen","Q","間尺","📏","","T293"],
["S356","k","listen","Q","磁鐵","🧲","","T294"],
["S357","k","listen","Q","蘋果","🍎","","T132"],
["S358","k","listen","Q","紅蘿蔔","🥕","","T133"],
["S359","k","listen","Q","麵包","🍞","","T134"],
["S360","k","listen","Q","襪","🧦","","T224"],
["S361","k","calendar","W","太陽","☀️","","T283"],
["S362","k","calendar","W","多雲","⛅","","T183"],
["S363","k","calendar","W","陰天","☁️","","T295"],
["S364","k","calendar","W","落雨","🌧️","","T058"],
["S365","k","calendar","W","雪花","❄️","","T282"],
["S366","k","calendar","W","大風","💨","","T184"],
["S367","k","rhythm","R","鼓","🥁","","T296"],
["S368","k","rhythm","R","安靜/休息","🤫","","T297"],
["S369","k","move","M","青蛙跳","🐸","in:mv-001","T298"],
["S370","k","move","M","熊爬","🐻","in:mv-002","T299"],
["S371","k","move","M","火烈鳥站","🦩","in:mv-003","T300"],
["S372","k","move","M","走直線","🐍","in:mv-004","T301"],
["S373","k","move","M","拋接氣球","🎈","in:mv-005","T302"],
["S374","k","move","M","踢球","⚽","in:mv-006","T303"],
["S375","k","move","M","袋鼠跳","🦘","in:mv-007","T304"],
["S376","k","move","M","轉圈圈","🌀","in:mv-008","T305"],
["S377","k","move","M","開合跳","🕺","in:mv-009","T306"],
["S378","k","move","M","大猩猩走","🦍","in:mv-010","T307"],
["S379","k","move","M","雪地大步","⛄","in:mv-011","T308"],
["S380","k","school","S","到校","","ce:79","T309"],
["S381","k","school","S","換鞋","","ce:192","T310"],
["S382","k","school","S","掛外套","","ce:294","T311"],
["S383","k","school","S","圍圈","","ce:167","T071"],
["S384","k","school","S","小食","","in:tp-008","T079"],
["S385","k","school","S","小息","","ce:442","T067"],
["S386","k","school","S","放學","","ce:188","T312"],
["S387","k","wildlife","A","兔仔","","ce:94","T313"],
["S388","k","wildlife","A","加拿大鵝","","in:tp-020","T314"],
["S389","k","wildlife","A","松鼠","","in:tp-021","T315"],
["S390","k","wildlife","A","鹿","","ce:394","T316"],
["S391","k","wildlife","A","郊狼","","ce:560","T317"],
["S392","k","wildlife","A","熊","","ce:323","T318"],
["S393","k","wildlife","A","狗狗","","ce:57","T319"],
["S394","k","wildlife","A","貓貓","","ce:58","T320"],
["S395","k","senses","V","眼睛","👀","ce:76","T321"],
["S396","k","senses","V","耳朵","👂","ce:30","T322"],
["S397","k","senses","V","鼻子","👃","ce:108","T323"],
["S398","k","senses","V","口","👄","ce:8","T324"],
["S399","k","senses","V","手","✋","ce:10","T325"],
["S400","k","body","V","頭","🧑","top:body-head","T326"],
["S401","k","body","V","眼睛","👀","ce:76","T321"],
["S402","k","body","V","耳朵","👂","ce:30","T322"],
["S403","k","body","V","鼻子","👃","ce:108","T323"],
["S404","k","body","V","口","👄","ce:8","T324"],
["S405","k","body","V","手","✋","ce:10","T325"],
["S406","k","body","V","腳","🦶","ce:32","T327"],
["S407","k","body","V","肚子","🧍","top:body-tummy","T328"],
["S408","k","community","V","圖書館","📚","top:community-library","T075"],
["S409","k","community","V","郵局","📮","top:community-post-office","T329"],
["S410","k","community","V","消防局","🚒","top:community-fire-station","T330"],
["S411","k","community","V","醫院","🏥","ce:182","T331"],
["S412","k","community","V","超市","🛒","top:community-supermarket","T332"],
["S413","k","community","V","公園","🌳","ce:6","T333"],
["S414","k","transport","V","校巴","🚌","ce:188","T077"],
["S415","k","transport","V","巴士","🚍","in:t221-001","T334"],
["S416","k","transport","V","輕鐵","🚈","in:t221-002","T335"],
["S417","k","transport","V","火車","🚂","in:t221-003","T274"],
["S418","k","transport","V","汽車","🚗","ce:86","T234"],
["S419","k","transport","V","自行車","🚲","in:t221-004","T336"],
["S420","k","transport","V","行路","🚶","ce:79","T233"],
["S421","k","family","V","爸爸","👨","ce:34","T337"],
["S422","k","family","V","媽媽","👩","ce:35","T338"],
["S423","k","family","V","哥哥","👦","top:fam-gege","T339"],
["S424","k","family","V","姐姐","👧","top:fam-jiejie","T340"],
["S425","k","family","V","弟弟","👦","top:fam-didi","T341"],
["S426","k","family","V","妹妹","👧","top:fam-meimei","T342"],
["S427","k","family","V","爺爺","👴","top:fam-yeye","T343"],
["S428","k","family","V","奶奶","👵","top:fam-nainai","T344"],
["S429","k","family","V","外公","👴","top:fam-waigong","T345"],
["S430","k","family","V","外婆","👵","top:fam-waipo","T346"],
["S431","k","family","V","伯伯","🧔","ce:283","T347"],
["S432","k","family","V","叔叔","👨","top:fam-shushu","T348"],
["S433","k","family","V","姑姑","👩","top:fam-gugu","T349"],
["S434","k","family","V","姨姨","👩","top:fam-yiyi","T350"],
["S435","k","family","V","舅舅","👨","top:fam-jiujiu","T351"],
["S436","k","community","P","圖書館員","👩‍🏫📚","job:librarian","T174"],
["S437","k","community","P","大家","👨‍👩‍👧","ce:374","T352"],
["S438","k","community","P","消防員","🧑‍🚒","job:firefighter","T167"],
["S439","k","community","P","店員","👩‍💼🛒","job:shop","T353"],
["S440","k","community","P","醫生","","job:doctor","T169"],
["S441","k","community","P","護士","","job:nurse","T170"],
["S442","k","community","P","郵差","🧑‍💼✉️","job:mail","T172"],
["S443","k","family","T","我","🧒","ce:38","T354"],
["S444","k","safety","X","找不到爸爸媽媽","🧭","ce:130","T355"],
["S445","k","safety","X","不開心","😟","ce:429","T356"],
["S446","k","safety","X","不要跟人走","🍭","ce:646","T357"],
["S447","k","safety","X","說出你是誰","📇","in:safety-001","T358"],
["S448","k","winter","D","10°C 至 0°C｜涼涼哋","🧥","in:winter-band1","T359"],
["S449","k","winter","D","0°C 至 -10°C｜開始凍","🧥","in:winter-band2","T360"],
["S450","k","winter","D","-10°C 至 -20°C｜好凍・用三層著法","🧥","in:winter-band3","T038"],
["S451","k","winter","D","-20°C 以下｜極凍","🧥","in:winter-band4","T361"],
["S452","h","wash","H","洗手 第1步","🚰","ce:390","T362"],
["S453","h","wash","H","洗手 第2步","🧴","ce:458","T363"],
["S454","h","wash","H","洗手 第3步","👏","ce:245","T364"],
["S455","h","wash","H","洗手 第4步","🤞","in:hy-003","T365"],
["S456","h","wash","H","洗手 第5步","⏱️","ce:367","T366"],
["S457","h","wash","H","洗手 第6步","💦","ce:339","T367"],
["S458","h","wash","H","洗手 第7步","🧻","in:hy-004","T368"],
["S459","h","toilet","H","去廁所 第1步","✋","ce:10","T369"],
["S460","h","toilet","H","去廁所 第2步","🚪","ce:80","T370"],
["S461","h","toilet","H","去廁所 第3步","🚽","ce:347","T371"],
["S462","h","toilet","H","去廁所 第4步","🧻","in:hy-004","T372"],
["S463","h","toilet","H","去廁所 第5步","🔘","in:hy-001","T373"],
["S464","h","toilet","H","去廁所 第6步","👖","ce:203","T374"],
["S465","h","toilet","H","去廁所 第7步","🧼","ce:248","T375"],
["S466","h","teeth","H","刷牙 第1步","🪥","ce:242","T376"],
["S467","h","teeth","H","刷牙 第2步","😁","ce:503","T377"],
["S468","h","teeth","H","刷牙 第3步","🦷","ce:31","T378"],
["S469","h","teeth","H","刷牙 第4步","👅","ce:338","T379"],
["S470","h","teeth","H","刷牙 第5步","🥤","ce:74","T380"],
["S471","h","cough","H","咳嗽同打噴嚏 第1步","🧻","in:hy-004","T381"],
["S472","h","cough","H","咳嗽同打噴嚏 第2步","💪","ce:124","T382"],
["S473","h","cough","H","咳嗽同打噴嚏 第3步","🗑️","ce:551","T383"],
["S474","h","cough","H","咳嗽同打噴嚏 第4步","🧼","ce:248","T375"],
["S475","h","meal","H","食飯前後 第1步","🧼","ce:248","T375"],
["S476","h","meal","H","食飯前後 第2步","🪑","ce:107","T384"],
["S477","h","meal","H","食飯前後 第3步","😋","ce:428","T385"],
["S478","h","meal","H","食飯前後 第4步","🥛","ce:211","T386"],
["S479","h","meal","H","食飯前後 第5步","🧽","ce:472","T387"],
["S480","h","sleep","H","瞓覺前 第1步","🧸","ce:75","T388"],
["S481","h","sleep","H","瞓覺前 第2步","🛁","ce:380","T389"],
["S482","h","sleep","H","瞓覺前 第3步","🪥","ce:242","T390"],
["S483","h","sleep","H","瞓覺前 第4步","🚽","ce:347","T391"],
["S484","h","sleep","H","瞓覺前 第5步","📖","ce:161","T392"],
["S485","h","sleep","H","瞓覺前 第6步","😴","ce:158","T393"],
["S486","h","road","H","過馬路 第1步","🛑","ce:241","T394"],
["S487","h","road","H","過馬路 第2步","🤝","ce:71","T395"],
["S488","h","road","H","過馬路 第3步","👀","ce:76","T396"],
["S489","h","road","H","過馬路 第4步","🚦","ce:447","T397"],
["S490","h","road","H","過馬路 第5步","🚶","ce:79","T398"],
["S491","h","help","H","有危險打 911 第1步","😨","ce:145","T399"],
["S492","h","help","H","有危險打 911 第2步","📣","ce:288","T400"],
["S493","h","help","H","有危險打 911 第3步","☎️","ce:582","T401"],
["S494","h","help","H","有危險打 911 第4步","🗣️","ce:162","T402"],
["S495","h","help","H","有危險打 911 第5步","📞","ce:437","T403"],
["S496","h","snow","H","落雪著衣 第1步","👕","ce:201","T404"],
["S497","h","snow","H","落雪著衣 第2步","👖","ce:203","T062"],
["S498","h","snow","H","落雪著衣 第3步","🥾","ce:623","T063"],
["S499","h","snow","H","落雪著衣 第4步","🧥","ce:294","T064"],
["S500","h","snow","H","落雪著衣 第5步","🧣","ce:361","T405"],
["S501","h","snow","H","落雪著衣 第6步","🧤","ce:665","T066"],
["S502","h","quiz","Y","食飯前要洗手。","🧼","ce:248","T406"],
["S503","h","quiz","Y","去完廁所，唔洗手都得。","🚽","ce:347","T407"],
["S504","h","quiz","Y","打噴嚏要用手肘或紙巾遮住口鼻。","🤧","ce:539","T408"],
["S505","h","quiz","Y","早晚都要刷牙。","🪥","ce:242","T409"],
["S506","h","quiz","Y","紅燈亮，都可以衝過馬路。","🚦","ce:447","T410"],
["S507","h","quiz","Y","瞓覺前食完糖，唔使刷牙。","🍬","ce:273","T411"],
["S508","h","quiz","Y","911 係玩具電話，可以隨便打。","🚨","in:hy-002","T412"],
["S509","h","quiz","Y","落雪出街，要戴帽同手套。","🧤","ce:665","T413"],
["S510","h","quiz","Y","想去廁所，要同老師講。","🙋","ce:67","T414"],
["S511","h","quiz","Y","洗手要搓夠 20 秒。","⏱️","ce:367","T415"],
["S512","h","animation","Z","水滴","💧","ce:4","T416"],
["S513","h","animation","Z","泡泡","🫧","ce:225","T417"],
["S514","h","animation","Z","閃光","✨","ce:234","T418"],
["S515","h","animation","Z","紙巾","🧻","in:hy-004","T419"],
["S516","h","animation","Z","瞓覺符號","💤","ce:662","T420"],
["S517","h","animation","Z","感嘆號","❗","ce:403","T421"],
["S518","h","animation","Z","雪花","❄️","ce:137","T282"]
];
/* 目標：[id,最終清單鍵,最終清單檔名,處置,bundle檔,bundle鍵,覆蓋槽位]
   重用目標直接讀原 bundle／原鍵，唔抄一份；其餘 bundle 鍵＝最終清單鍵。
   例外 T323／T327：原重用 nose／foot 審圖不合格（2026-12-15），改讀修正新圖
   fix-鼻子／fix-腳；權威登記連理由見 打包371.py TARGET_OVERRIDE，兩邊不一致打包報錯。 */
var TARGET_ROWS=[
["T001","entry-加拿-dress","unify371-entry-加拿-dress.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-dress",["S1","S47"]],
["T002","reuse-school","feat363-img.json:school","重用","feat363-img.json","school",["S2"]],
["T003","entry-加拿-phrase","unify371-entry-加拿-phrase.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-phrase",["S3"]],
["T004","entry-加拿-safety","unify371-entry-加拿-safety.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-safety",["S4"]],
["T005","entry-加拿-recycle","unify371-entry-加拿-recycle.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-recycle",["S5"]],
["T006","entry-加拿-food","unify371-entry-加拿-food.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-food",["S6"]],
["T007","entry-加拿-emo","unify371-entry-加拿-emo.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-emo",["S7"]],
["T008","entry-加拿-calm","unify371-entry-加拿-calm.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-calm",["S8"]],
["T009","entry-加拿-share","unify371-entry-加拿-share.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-share",["S9"]],
["T010","entry-加拿-help","unify371-entry-加拿-help.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-help",["S10"]],
["T011","entry-加拿-move","unify371-entry-加拿-move.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-move",["S11"]],
["T012","entry-加拿-mix","unify371-entry-加拿-mix.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-mix",["S12"]],
["T013","entry-加拿-draw","unify371-entry-加拿-draw.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-draw",["S13"]],
["T014","entry-加拿-rhythm","unify371-entry-加拿-rhythm.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-rhythm",["S14"]],
["T015","entry-加拿-rhyme","unify371-entry-加拿-rhyme.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-rhyme",["S15"]],
["T016","entry-加拿-weather","unify371-entry-加拿-weather.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-weather",["S16"]],
["T017","entry-加拿-season","unify371-entry-加拿-season.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-season",["S17"]],
["T018","entry-加拿-animal","unify371-entry-加拿-animal.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-animal",["S18"]],
["T019","entry-加拿-plant","unify371-entry-加拿-plant.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-plant",["S19"]],
["T020","entry-加拿-float","unify371-entry-加拿-float.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-float",["S20"]],
["T021","entry-加拿-magnet","unify371-entry-加拿-magnet.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-magnet",["S21"]],
["T022","entry-加拿-measure","unify371-entry-加拿-measure.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-measure",["S22"]],
["T023","entry-加拿-calendar","unify371-entry-加拿-calendar.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-calendar",["S23"]],
["T024","entry-加拿-coins","unify371-entry-加拿-coins.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-coins",["S24"]],
["T025","entry-加拿-graph","unify371-entry-加拿-graph.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-graph",["S25"]],
["T026","entry-加拿-story","unify371-entry-加拿-story.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-story",["S26"]],
["T027","entry-加拿-name","unify371-entry-加拿-name.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-name",["S27"]],
["T028","entry-加拿-listen","unify371-entry-加拿-listen.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-listen",["S28"]],
["T029","entry-加拿-fest","unify371-entry-加拿-fest.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-fest",["S29"]],
["T030","entry-加拿-school","unify371-entry-加拿-school.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-school",["S30"]],
["T031","entry-加拿-wildlife","unify371-entry-加拿-wildlife.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-wildlife",["S31"]],
["T032","entry-加拿-anthem","unify371-entry-加拿-anthem.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-anthem",["S32"]],
["T033","entry-加拿-senses","unify371-entry-加拿-senses.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-senses",["S33"]],
["T034","entry-加拿-body","unify371-entry-加拿-body.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-body",["S34"]],
["T035","entry-加拿-community","unify371-entry-加拿-community.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-community",["S35"]],
["T036","entry-加拿-transport","unify371-entry-加拿-transport.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-transport",["S36"]],
["T037","entry-加拿-family","unify371-entry-加拿-family.webp","AI新圖","unify371-old-kg-entry-img.json","entry-加拿-family",["S37"]],
["T038","winter-band3","unify371-winter-band3.webp","AI新圖","unify371-old-kg-entry-img.json","winter-band3",["S38","S450"]],
["T039","entry-常識-wash","unify371-entry-常識-wash.webp","AI新圖","unify371-old-hy-entry-img.json","entry-常識-wash",["S39"]],
["T040","entry-常識-toilet","unify371-entry-常識-toilet.webp","AI新圖","unify371-old-hy-entry-img.json","entry-常識-toilet",["S40"]],
["T041","entry-常識-teeth","unify371-entry-常識-teeth.webp","AI新圖","unify371-old-hy-entry-img.json","entry-常識-teeth",["S41"]],
["T042","entry-常識-cough","unify371-entry-常識-cough.webp","AI新圖","unify371-old-hy-entry-img.json","entry-常識-cough",["S42"]],
["T043","entry-常識-meal","unify371-entry-常識-meal.webp","AI新圖","unify371-old-hy-entry-img.json","entry-常識-meal",["S43"]],
["T044","entry-常識-sleep","unify371-entry-常識-sleep.webp","AI新圖","unify371-old-hy-entry-img.json","entry-常識-sleep",["S44"]],
["T045","entry-常識-road","unify371-entry-常識-road.webp","AI新圖","unify371-old-hy-entry-img.json","entry-常識-road",["S45"]],
["T046","entry-常識-help","unify371-entry-常識-help.webp","AI新圖","unify371-old-hy-entry-img.json","entry-常識-help",["S46"]],
["T047","item-毛線帽","unify371-item-毛線帽.webp","AI新圖","unify371-old-kg-dress-img.json","item-毛線帽",["S48","S63"]],
["T048","item-連指手套","unify371-item-連指手套.webp","AI新圖","unify371-old-kg-dress-img.json","item-連指手套",["S49","S60","S344"]],
["T049","item-雪褲","unify371-item-雪褲.webp","AI新圖","unify371-old-kg-dress-img.json","item-雪褲",["S50","S64"]],
["T050","item-雪靴","unify371-item-雪靴.webp","AI新圖","unify371-old-kg-dress-img.json","item-雪靴",["S51","S62","S346"]],
["T051","item-圍巾","unify371-item-圍巾.webp","AI新圖","unify371-old-kg-dress-img.json","item-圍巾",["S52","S61"]],
["T052","item-雨衣","unify371-item-雨衣.webp","AI新圖","unify371-old-kg-dress-img.json","item-雨衣",["S53","S70"]],
["T053","item-雨靴","unify371-item-雨靴.webp","AI新圖","unify371-old-kg-dress-img.json","item-雨靴",["S54","S71"]],
["T054","item-太陽帽","unify371-item-太陽帽.webp","AI新圖","unify371-old-kg-dress-img.json","item-太陽帽",["S55","S65"]],
["T055","item-防曬霜","unify371-item-防曬霜.webp","AI新圖","unify371-old-kg-dress-img.json","item-防曬霜",["S56","S68"]],
["T056","item-下雪","unify371-item-下雪.webp","AI新圖","unify371-old-kg-dress-img.json","item-下雪",["S57","S202"]],
["T057","item-晴天","unify371-item-晴天.webp","AI新圖","unify371-old-kg-dress-img.json","item-晴天",["S58","S199"]],
["T058","item-下雨","unify371-item-下雨.webp","AI新圖","unify371-old-kg-dress-img.json","item-下雨",["S59","S201","S364"]],
["T059","item-太陽眼鏡","unify371-item-太陽眼鏡.webp","AI新圖","unify371-old-kg-dress-img.json","item-太陽眼鏡",["S66"]],
["T060","item-短褲","unify371-item-短褲.webp","AI新圖","unify371-old-kg-dress-img.json","item-短褲",["S67"]],
["T061","item-雨傘","unify371-item-雨傘.webp","AI新圖","unify371-old-kg-dress-img.json","item-雨傘",["S69"]],
["T062","item-先穿雪褲","unify371-item-先穿雪褲.webp","AI新圖","unify371-old-kg-dress-img.json","item-先穿雪褲",["S72","S497"]],
["T063","item-再穿雪靴","unify371-item-再穿雪靴.webp","AI新圖","unify371-old-kg-dress-img.json","item-再穿雪靴",["S73","S498"]],
["T064","item-穿上外套拉好拉鏈","unify371-item-穿上外套拉好拉鏈.webp","AI新圖","unify371-old-kg-dress-img.json","item-穿上外套拉好拉鏈",["S74","S499"]],
["T065","item-戴上毛線帽","unify371-item-戴上毛線帽.webp","AI新圖","unify371-old-kg-dress-img.json","item-戴上毛線帽",["S75"]],
["T066","item-最後戴手套","unify371-item-最後戴手套.webp","AI新圖","unify371-old-kg-dress-img.json","item-最後戴手套",["S76","S501"]],
["T067","item-小息","unify371-item-小息.webp","AI新圖","unify371-old-kg-vocab-img.json","item-小息",["S77","S385"]],
["T068","item-儲物格","unify371-item-儲物格.webp","AI新圖","unify371-old-kg-vocab-img.json","item-儲物格",["S78"]],
["T069","item-午餐袋","unify371-item-午餐袋.webp","AI新圖","unify371-old-kg-vocab-img.json","item-午餐袋",["S79"]],
["T070","item-書包","unify371-item-書包.webp","AI新圖","unify371-old-kg-vocab-img.json","item-書包",["S80"]],
["T071","item-圍圈時間","unify371-item-圍圈時間.webp","AI新圖","unify371-old-kg-vocab-img.json","item-圍圈時間",["S81","S383"]],
["T072","item-排隊","unify371-item-排隊.webp","AI新圖","unify371-old-kg-vocab-img.json","item-排隊",["S82"]],
["T073","item-洗手間","unify371-item-洗手間.webp","AI新圖","unify371-old-kg-vocab-img.json","item-洗手間",["S83"]],
["T074","item-分享時間","unify371-item-分享時間.webp","AI新圖","unify371-old-kg-vocab-img.json","item-分享時間",["S84"]],
["T075","reuse-圖書館","feat363-img.json:library","重用","feat363-img.json","library",["S85","S408"]],
["T076","item-體育館","unify371-item-體育館.webp","AI新圖","unify371-old-kg-vocab-img.json","item-體育館",["S86"]],
["T077","item-校車","unify371-item-校車.webp","AI新圖","unify371-old-kg-vocab-img.json","item-校車",["S87","S414"]],
["T078","item-護童員","unify371-item-護童員.webp","AI新圖","unify371-old-kg-vocab-img.json","item-護童員",["S88"]],
["T079","item-小食時間","unify371-item-小食時間.webp","AI新圖","unify371-old-kg-vocab-img.json","item-小食時間",["S89","S384"]],
["T080","item-水瓶","unify371-item-水瓶.webp","AI新圖","unify371-old-kg-vocab-img.json","item-水瓶",["S90"]],
["T081","item-室內鞋","unify371-item-室內鞋.webp","AI新圖","unify371-old-kg-vocab-img.json","item-室內鞋",["S91"]],
["T082","item-老師","unify371-item-老師.webp","AI新圖","unify371-old-kg-vocab-img.json","item-老師",["S92","S191"]],
["T083","item-我要去洗手間","unify371-item-我要去洗手間.webp","AI新圖","unify371-old-kg-phrase-img.json","item-我要去洗手間",["S93"]],
["T084","item-我想喝水","unify371-item-我想喝水.webp","AI新圖","unify371-old-kg-phrase-img.json","item-我想喝水",["S94","S168"]],
["T085","item-我不舒服","unify371-item-我不舒服.webp","AI新圖","unify371-old-kg-phrase-img.json","item-我不舒服",["S95"]],
["T086","item-可以幫我嗎","unify371-item-可以幫我嗎.webp","AI新圖","unify371-old-kg-phrase-img.json","item-可以幫我嗎",["S96","S171"]],
["T087","item-我可以跟你玩嗎","unify371-item-我可以跟你玩嗎.webp","AI新圖","unify371-old-kg-phrase-img.json","item-我可以跟你玩嗎",["S97"]],
["T088","item-我需要休息一下","unify371-item-我需要休息一下.webp","AI新圖","unify371-old-kg-phrase-img.json","item-我需要休息一下",["S98"]],
["T089","item-我不明白","unify371-item-我不明白.webp","AI新圖","unify371-old-kg-phrase-img.json","item-我不明白",["S99"]],
["T090","item-我肚子餓","unify371-item-我肚子餓.webp","AI新圖","unify371-old-kg-phrase-img.json","item-我肚子餓",["S100"]],
["T091","item-謝謝你","unify371-item-謝謝你.webp","AI新圖","unify371-old-kg-phrase-img.json","item-謝謝你",["S101"]],
["T092","item-火警演習","unify371-item-火警演習.webp","AI新圖","unify371-old-kg-safety-img.json","item-火警演習",["S102"]],
["T093","item-過馬路","unify371-item-過馬路.webp","AI新圖","unify371-old-kg-safety-img.json","item-過馬路",["S103"]],
["T094","item-緊急電話","unify371-item-緊急電話.webp","AI新圖","unify371-old-kg-safety-img.json","item-緊急電話",["S104"]],
["T095","item-信任的大人","unify371-item-信任的大人.webp","AI新圖","unify371-old-kg-safety-img.json","item-信任的大人",["S105"]],
["T096","item-食物過敏","unify371-item-食物過敏.webp","AI新圖","unify371-old-kg-safety-img.json","item-食物過敏",["S106"]],
["T097","item-坐校車","unify371-item-坐校車.webp","AI新圖","unify371-old-kg-safety-img.json","item-坐校車",["S107"]],
["T098","item-水上安全","unify371-item-水上安全.webp","AI新圖","unify371-old-kg-safety-img.json","item-水上安全",["S108"]],
["T099","s109-safety","unify371-s109-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s109-safety",["S109"]],
["T100","s110-safety","unify371-s110-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s110-safety",["S110"]],
["T101","s111-safety","unify371-s111-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s111-safety",["S111"]],
["T102","s112-safety","unify371-s112-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s112-safety",["S112"]],
["T103","s113-safety","unify371-s113-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s113-safety",["S113"]],
["T104","s114-safety","unify371-s114-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s114-safety",["S114"]],
["T105","s115-safety","unify371-s115-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s115-safety",["S115"]],
["T106","s116-safety","unify371-s116-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s116-safety",["S116"]],
["T107","s117-safety","unify371-s117-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s117-safety",["S117"]],
["T108","s118-safety","unify371-s118-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s118-safety",["S118"]],
["T109","s119-safety","unify371-s119-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s119-safety",["S119"]],
["T110","s120-safety","unify371-s120-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s120-safety",["S120"]],
["T111","item-回收","unify371-item-回收.webp","AI新圖","unify371-old-kg-recycle-img.json","item-回收",["S121"]],
["T112","item-廚餘","unify371-item-廚餘.webp","AI新圖","unify371-old-kg-recycle-img.json","item-廚餘",["S122"]],
["T113","item-垃圾","unify371-item-垃圾.webp","AI新圖","unify371-old-kg-recycle-img.json","item-垃圾",["S123"]],
["T114","item-香蕉皮","unify371-item-香蕉皮.webp","AI新圖","unify371-old-kg-recycle-img.json","item-香蕉皮",["S124"]],
["T115","item-鐵罐","unify371-item-鐵罐.webp","AI新圖","unify371-old-kg-recycle-img.json","item-鐵罐",["S125","S250"]],
["T116","item-報紙","unify371-item-報紙.webp","AI新圖","unify371-old-kg-recycle-img.json","item-報紙",["S126"]],
["T117","item-蘋果核","unify371-item-蘋果核.webp","AI新圖","unify371-old-kg-recycle-img.json","item-蘋果核",["S127"]],
["T118","item-塑膠水樽","unify371-item-塑膠水樽.webp","AI新圖","unify371-old-kg-recycle-img.json","item-塑膠水樽",["S128"]],
["T119","item-吃剩的飯菜","unify371-item-吃剩的飯菜.webp","AI新圖","unify371-old-kg-recycle-img.json","item-吃剩的飯菜",["S129"]],
["T120","item-破襪子","unify371-item-破襪子.webp","AI新圖","unify371-old-kg-recycle-img.json","item-破襪子",["S130"]],
["T121","item-蛋殼","unify371-item-蛋殼.webp","AI新圖","unify371-old-kg-recycle-img.json","item-蛋殼",["S131"]],
["T122","item-紙箱","unify371-item-紙箱.webp","AI新圖","unify371-old-kg-recycle-img.json","item-紙箱",["S132"]],
["T123","item-舊牙刷","unify371-item-舊牙刷.webp","AI新圖","unify371-old-kg-recycle-img.json","item-舊牙刷",["S133"]],
["T124","item-玻璃罐","unify371-item-玻璃罐.webp","AI新圖","unify371-old-kg-recycle-img.json","item-玻璃罐",["S134"]],
["T125","item-糖果包裝紙","unify371-item-糖果包裝紙.webp","AI新圖","unify371-old-kg-recycle-img.json","item-糖果包裝紙",["S135"]],
["T126","item-蔬菜水果","unify371-item-蔬菜水果.webp","AI新圖","unify371-old-kg-food-img.json","item-蔬菜水果",["S136","S140"]],
["T127","item-全穀物","unify371-item-全穀物.webp","AI新圖","unify371-old-kg-food-img.json","item-全穀物",["S137","S141"]],
["T128","item-蛋白質","unify371-item-蛋白質.webp","AI新圖","unify371-old-kg-food-img.json","item-蛋白質",["S138","S142"]],
["T129","item-水","unify371-item-水.webp","AI新圖","unify371-old-kg-food-img.json","item-水",["S139"]],
["T130","item-少吃","unify371-item-少吃.webp","AI新圖","unify371-old-kg-food-img.json","item-少吃",["S143"]],
["T131","item-西蘭花","unify371-item-西蘭花.webp","AI新圖","unify371-old-kg-food-img.json","item-西蘭花",["S144"]],
["T132","item-蘋果","unify371-item-蘋果.webp","AI新圖","unify371-old-kg-food-img.json","item-蘋果",["S145","S236","S253","S325","S326","S333","S357"]],
["T133","item-紅蘿蔔","unify371-item-紅蘿蔔.webp","AI新圖","unify371-old-kg-food-img.json","item-紅蘿蔔",["S146","S358"]],
["T134","item-麵包","unify371-item-麵包.webp","AI新圖","unify371-old-kg-food-img.json","item-麵包",["S147","S359"]],
["T135","item-白飯","unify371-item-白飯.webp","AI新圖","unify371-old-kg-food-img.json","item-白飯",["S148"]],
["T136","item-意粉","unify371-item-意粉.webp","AI新圖","unify371-old-kg-food-img.json","item-意粉",["S149"]],
["T137","item-雞蛋","unify371-item-雞蛋.webp","AI新圖","unify371-old-kg-food-img.json","item-雞蛋",["S150"]],
["T138","item-魚-food","unify371-item-魚-food.webp","AI新圖","unify371-old-kg-food-img.json","item-魚-food",["S151"]],
["T139","item-豆子","unify371-item-豆子.webp","AI新圖","unify371-old-kg-food-img.json","item-豆子",["S152"]],
["T140","item-棒棒糖","unify371-item-棒棒糖.webp","AI新圖","unify371-old-kg-food-img.json","item-棒棒糖",["S153"]],
["T141","item-甜甜圈","unify371-item-甜甜圈.webp","AI新圖","unify371-old-kg-food-img.json","item-甜甜圈",["S154"]],
["T142","item-汽水","unify371-item-汽水.webp","AI新圖","unify371-old-kg-food-img.json","item-汽水",["S155"]],
["T143","item-藍色慢慢的","unify371-item-藍色慢慢的.webp","AI新圖","unify371-old-kg-emo-img.json","item-藍色慢慢的",["S156"]],
["T144","item-綠色平靜","unify371-item-綠色平靜.webp","AI新圖","unify371-old-kg-emo-img.json","item-綠色平靜",["S157"]],
["T145","item-黃色有點亂","unify371-item-黃色有點亂.webp","AI新圖","unify371-old-kg-emo-img.json","item-黃色有點亂",["S158"]],
["T146","item-紅色很激動","unify371-item-紅色很激動.webp","AI新圖","unify371-old-kg-emo-img.json","item-紅色很激動",["S159"]],
["T147","item-開心","unify371-item-開心.webp","AI新圖","unify371-old-kg-emo-img.json","item-開心",["S160"]],
["T148","item-難過","unify371-item-難過.webp","AI新圖","unify371-old-kg-emo-img.json","item-難過",["S161","S312"]],
["T149","item-生氣","unify371-item-生氣.webp","AI新圖","unify371-old-kg-emo-img.json","item-生氣",["S162","S309"]],
["T150","item-害怕","unify371-item-害怕.webp","AI新圖","unify371-old-kg-emo-img.json","item-害怕",["S163","S311"]],
["T151","item-好睏","unify371-item-好睏.webp","AI新圖","unify371-old-kg-emo-img.json","item-好睏",["S164","S308"]],
["T152","item-深呼吸","unify371-item-深呼吸.webp","AI新圖","unify371-old-kg-calm-img.json","item-深呼吸",["S165"]],
["T153","item-數到十","unify371-item-數到十.webp","AI新圖","unify371-old-kg-calm-img.json","item-數到十",["S166"]],
["T154","item-抱抱公仔","unify371-item-抱抱公仔.webp","AI新圖","unify371-old-kg-calm-img.json","item-抱抱公仔",["S167"]],
["T155","item-去安靜角落","unify371-item-去安靜角落.webp","AI新圖","unify371-old-kg-calm-img.json","item-去安靜角落",["S169"]],
["T156","item-說出來","unify371-item-說出來.webp","AI新圖","unify371-old-kg-calm-img.json","item-說出來",["S170"]],
["T157","item-要一個抱抱","unify371-item-要一個抱抱.webp","AI新圖","unify371-old-kg-calm-img.json","item-要一個抱抱",["S172"]],
["T158","s173-share","unify371-s173-share.webp","AI新圖","unify371-old-kg-share-img.json","s173-share",["S173"]],
["T159","s174-share","unify371-s174-share.webp","AI新圖","unify371-old-kg-share-img.json","s174-share",["S174"]],
["T160","s175-share","unify371-s175-share.webp","AI新圖","unify371-old-kg-share-img.json","s175-share",["S175"]],
["T161","s176-share","unify371-s176-share.webp","AI新圖","unify371-old-kg-share-img.json","s176-share",["S176"]],
["T162","s177-share","unify371-s177-share.webp","AI新圖","unify371-old-kg-share-img.json","s177-share",["S177"]],
["T163","s178-share","unify371-s178-share.webp","AI新圖","unify371-old-kg-share-img.json","s178-share",["S178"]],
["T164","s179-share","unify371-s179-share.webp","AI新圖","unify371-old-kg-share-img.json","s179-share",["S179"]],
["T165","s180-share","unify371-s180-share.webp","AI新圖","unify371-old-kg-share-img.json","s180-share",["S180"]],
["T166","s181-share","unify371-s181-share.webp","AI新圖","unify371-old-kg-share-img.json","s181-share",["S181"]],
["T167","item-消防員","unify371-item-消防員.webp","AI新圖","unify371-old-kg-help-img.json","item-消防員",["S182","S438"]],
["T168","item-警察","unify371-item-警察.webp","AI新圖","unify371-old-kg-help-img.json","item-警察",["S183"]],
["T169","item-醫生","unify371-item-醫生.webp","AI新圖","unify371-old-kg-help-img.json","item-醫生",["S184","S440"]],
["T170","item-護士","unify371-item-護士.webp","AI新圖","unify371-old-kg-help-img.json","item-護士",["S185","S441"]],
["T171","item-救護員","unify371-item-救護員.webp","AI新圖","unify371-old-kg-help-img.json","item-救護員",["S186"]],
["T172","item-郵差","unify371-item-郵差.webp","AI新圖","unify371-old-kg-help-img.json","item-郵差",["S187","S442"]],
["T173","item-校車司機","unify371-item-校車司機.webp","AI新圖","unify371-old-kg-help-img.json","item-校車司機",["S188"]],
["T174","item-圖書館員","unify371-item-圖書館員.webp","AI新圖","unify371-old-kg-help-img.json","item-圖書館員",["S189","S436"]],
["T175","item-牙醫","unify371-item-牙醫.webp","AI新圖","unify371-old-kg-help-img.json","item-牙醫",["S190"]],
["T176","item-洗手歌","unify371-item-洗手歌.webp","AI新圖","unify371-old-kg-rhyme-img.json","item-洗手歌",["S192"]],
["T177","item-下雨歌","unify371-item-下雨歌.webp","AI新圖","unify371-old-kg-rhyme-img.json","item-下雨歌",["S193"]],
["T178","item-十隻小手指","unify371-item-十隻小手指.webp","AI新圖","unify371-old-kg-rhyme-img.json","item-十隻小手指",["S194"]],
["T179","item-冬天到","unify371-item-冬天到.webp","AI新圖","unify371-old-kg-rhyme-img.json","item-冬天到",["S195"]],
["T180","item-WashWashWash","unify371-item-WashWashWash.webp","AI新圖","unify371-old-kg-rhyme-img.json","item-WashWashWash",["S196"]],
["T181","item-StompandClap","unify371-item-StompandClap.webp","AI新圖","unify371-old-kg-rhyme-img.json","item-StompandClap",["S197"]],
["T182","item-SnowflakeSong","unify371-item-SnowflakeSong.webp","AI新圖","unify371-old-kg-rhyme-img.json","item-SnowflakeSong",["S198"]],
["T183","item-多雲","unify371-item-多雲.webp","AI新圖","unify371-old-kg-weather-img.json","item-多雲",["S200","S362"]],
["T184","item-大風","unify371-item-大風.webp","AI新圖","unify371-old-kg-weather-img.json","item-大風",["S203","S366"]],
["T185","item-起霧","unify371-item-起霧.webp","AI新圖","unify371-old-kg-weather-img.json","item-起霧",["S204"]],
["T186","item-雷暴","unify371-item-雷暴.webp","AI新圖","unify371-old-kg-weather-img.json","item-雷暴",["S205"]],
["T187","item-春天","unify371-item-春天.webp","AI新圖","unify371-old-kg-season-img.json","item-春天",["S206","S210"]],
["T188","item-夏天","unify371-item-夏天.webp","AI新圖","unify371-old-kg-season-img.json","item-夏天",["S207","S211"]],
["T189","item-秋天","unify371-item-秋天.webp","AI新圖","unify371-old-kg-season-img.json","item-秋天",["S208","S212"]],
["T190","item-冬天","unify371-item-冬天.webp","AI新圖","unify371-old-kg-season-img.json","item-冬天",["S209","S213"]],
["T191","reuse-河狸","feat363c-img.json:h_beaver","重用","feat363c-img.json","h_beaver",["S214"]],
["T192","item-黑熊","unify371-item-黑熊.webp","AI新圖","unify371-old-kg-animal-img.json","item-黑熊",["S215"]],
["T193","item-北極熊","unify371-item-北極熊.webp","AI新圖","unify371-old-kg-animal-img.json","item-北極熊",["S216"]],
["T194","reuse-鹿","feat366-img.json:f_deer","重用","feat366-img.json","f_deer",["S217"]],
["T195","item-加拿大雁","unify371-item-加拿大雁.webp","AI新圖","unify371-old-kg-animal-img.json","item-加拿大雁",["S218"]],
["T196","item-鮭魚","unify371-item-鮭魚.webp","AI新圖","unify371-old-kg-animal-img.json","item-鮭魚",["S219","S337"]],
["T197","item-白頭海鵰","unify371-item-白頭海鵰.webp","AI新圖","unify371-old-kg-animal-img.json","item-白頭海鵰",["S220","S336"]],
["T198","reuse-松鼠","feat363c-img.json:h_squirrel","重用","feat363c-img.json","h_squirrel",["S221","S340"]],
["T199","item-浣熊","unify371-item-浣熊.webp","AI新圖","unify371-old-kg-animal-img.json","item-浣熊",["S222"]],
["T200","item-種子","unify371-item-種子.webp","AI新圖","unify371-old-kg-plant-img.json","item-種子",["S223","S228"]],
["T201","item-發芽","unify371-item-發芽.webp","AI新圖","unify371-old-kg-plant-img.json","item-發芽",["S224","S229","S263","S319"]],
["T202","item-葉子","unify371-item-葉子.webp","AI新圖","unify371-old-kg-plant-img.json","item-葉子",["S225","S240"]],
["T203","item-花","unify371-item-花.webp","AI新圖","unify371-old-kg-plant-img.json","item-花",["S226","S231","S264"]],
["T204","item-根","unify371-item-根.webp","AI新圖","unify371-old-kg-plant-img.json","item-根",["S227"]],
["T205","item-長出葉子","unify371-item-長出葉子.webp","AI新圖","unify371-old-kg-plant-img.json","item-長出葉子",["S230"]],
["T206","item-浮","unify371-item-浮.webp","AI新圖","unify371-old-kg-float-img.json","item-浮",["S232"]],
["T207","item-沉","unify371-item-沉.webp","AI新圖","unify371-old-kg-float-img.json","item-沉",["S233"]],
["T208","item-木頭","unify371-item-木頭.webp","AI新圖","unify371-old-kg-float-img.json","item-木頭",["S234","S252"]],
["T209","item-石頭","unify371-item-石頭.webp","AI新圖","unify371-old-kg-float-img.json","item-石頭",["S235","S258","S324"]],
["T210","item-鐵釘","unify371-item-鐵釘.webp","AI新圖","unify371-old-kg-float-img.json","item-鐵釘",["S237","S248"]],
["T211","item-球","unify371-item-球.webp","AI新圖","unify371-old-kg-float-img.json","item-球",["S238"]],
["T212","item-硬幣","unify371-item-硬幣.webp","AI新圖","unify371-old-kg-float-img.json","item-硬幣",["S239"]],
["T213","item-鑰匙","unify371-item-鑰匙.webp","AI新圖","unify371-old-kg-float-img.json","item-鑰匙",["S241"]],
["T214","item-橡皮鴨","unify371-item-橡皮鴨.webp","AI新圖","unify371-old-kg-float-img.json","item-橡皮鴨",["S242"]],
["T215","item-磚頭","unify371-item-磚頭.webp","AI新圖","unify371-old-kg-float-img.json","item-磚頭",["S243"]],
["T216","item-羽毛","unify371-item-羽毛.webp","AI新圖","unify371-old-kg-float-img.json","item-羽毛",["S244","S323"]],
["T217","item-冰塊","unify371-item-冰塊.webp","AI新圖","unify371-old-kg-float-img.json","item-冰塊",["S245"]],
["T218","item-吸得住","unify371-item-吸得住.webp","AI新圖","unify371-old-kg-magnet-img.json","item-吸得住",["S246"]],
["T219","item-吸不住","unify371-item-吸不住.webp","AI新圖","unify371-old-kg-magnet-img.json","item-吸不住",["S247"]],
["T220","item-迴紋針","unify371-item-迴紋針.webp","AI新圖","unify371-old-kg-magnet-img.json","item-迴紋針",["S249"]],
["T221","item-鐵錘","unify371-item-鐵錘.webp","AI新圖","unify371-old-kg-magnet-img.json","item-鐵錘",["S251"]],
["T222","item-毛公仔","unify371-item-毛公仔.webp","AI新圖","unify371-old-kg-magnet-img.json","item-毛公仔",["S254"]],
["T223","item-紙","unify371-item-紙.webp","AI新圖","unify371-old-kg-magnet-img.json","item-紙",["S255"]],
["T224","item-襪子","unify371-item-襪子.webp","AI新圖","unify371-old-kg-magnet-img.json","item-襪子",["S256","S360"]],
["T225","item-塑膠杯","unify371-item-塑膠杯.webp","AI新圖","unify371-old-kg-magnet-img.json","item-塑膠杯",["S257"]],
["T226","item-螞蟻","unify371-item-螞蟻.webp","AI新圖","unify371-old-kg-measure-img.json","item-螞蟻",["S259","S329"]],
["T227","item-老鼠","unify371-item-老鼠.webp","AI新圖","unify371-old-kg-measure-img.json","item-老鼠",["S260","S322"]],
["T228","item-小狗","unify371-item-小狗.webp","AI新圖","unify371-old-kg-measure-img.json","item-小狗",["S261","S314","S339","S351"]],
["T229","item-大象","unify371-item-大象.webp","AI新圖","unify371-old-kg-measure-img.json","item-大象",["S262","S321","S330"]],
["T230","item-樹","unify371-item-樹.webp","AI新圖","unify371-old-kg-measure-img.json","item-樹",["S265","S320"]],
["T231","item-山","unify371-item-山.webp","AI新圖","unify371-old-kg-measure-img.json","item-山",["S266"]],
["T232","item-蝸牛","unify371-item-蝸牛.webp","AI新圖","unify371-old-kg-measure-img.json","item-蝸牛",["S267","S328"]],
["T233","item-行路","unify371-item-行路.webp","AI新圖","unify371-old-kg-measure-img.json","item-行路",["S268","S420"]],
["T234","item-汽車","unify371-item-汽車.webp","AI新圖","unify371-old-kg-measure-img.json","item-汽車",["S269","S316","S418"]],
["T235","item-飛機","unify371-item-飛機.webp","AI新圖","unify371-old-kg-measure-img.json","item-飛機",["S270"]],
["T236","item-下雨的一天","unify371-item-下雨的一天.webp","AI新圖","unify371-old-kg-story-img.json","item-下雨的一天",["S271"]],
["T237","item-生日派對","unify371-item-生日派對.webp","AI新圖","unify371-old-kg-story-img.json","item-生日派對",["S272"]],
["T238","item-堆雪人","unify371-item-堆雪人.webp","AI新圖","unify371-old-kg-story-img.json","item-堆雪人",["S273"]],
["T239","item-上學","unify371-item-上學.webp","AI新圖","unify371-old-kg-story-img.json","item-上學",["S274"]],
["T240","item-秋天的松鼠","unify371-item-秋天的松鼠.webp","AI新圖","unify371-old-kg-story-img.json","item-秋天的松鼠",["S275"]],
["T241","item-看醫生","unify371-item-看醫生.webp","AI新圖","unify371-old-kg-story-img.json","item-看醫生",["S276"]],
["T242","item-感恩節","unify371-item-感恩節.webp","AI新圖","unify371-old-kg-fest-img.json","item-感恩節",["S277"]],
["T243","item-萬聖節","unify371-item-萬聖節.webp","AI新圖","unify371-old-kg-fest-img.json","item-萬聖節",["S278"]],
["T244","item-國殤紀念日","unify371-item-國殤紀念日.webp","AI新圖","unify371-old-kg-fest-img.json","item-國殤紀念日",["S279"]],
["T245","item-橙衫日","unify371-item-橙衫日.webp","AI新圖","unify371-old-kg-fest-img.json","item-橙衫日",["S280"]],
["T246","item-聖誕節","unify371-item-聖誕節.webp","AI新圖","unify371-old-kg-fest-img.json","item-聖誕節",["S281"]],
["T247","item-新年","unify371-item-新年.webp","AI新圖","unify371-old-kg-fest-img.json","item-新年",["S282"]],
["T248","item-加拿大日","unify371-item-加拿大日.webp","AI新圖","unify371-old-kg-fest-img.json","item-加拿大日",["S283","S298"]],
["T249","item-農曆新年","unify371-item-農曆新年.webp","AI新圖","unify371-old-kg-fest-img.json","item-農曆新年",["S284"]],
["T250","item-元宵節","unify371-item-元宵節.webp","AI新圖","unify371-old-kg-fest-img.json","item-元宵節",["S285"]],
["T251","item-端午節","unify371-item-端午節.webp","AI新圖","unify371-old-kg-fest-img.json","item-端午節",["S286"]],
["T252","item-中秋節","unify371-item-中秋節.webp","AI新圖","unify371-old-kg-fest-img.json","item-中秋節",["S287"]],
["T253","item-土地致謝","unify371-item-土地致謝.webp","AI新圖","unify371-old-kg-fest-img.json","item-土地致謝",["S288"]],
["T254","item-國歌","unify371-item-國歌.webp","AI新圖","unify371-old-kg-anthem-img.json","item-國歌",["S289"]],
["T255","item-加拿大國旗","unify371-item-加拿大國旗.webp","AI新圖","unify371-old-kg-anthem-img.json","item-加拿大國旗",["S290"]],
["T256","item-早上廣播","unify371-item-早上廣播.webp","AI新圖","unify371-old-kg-anthem-img.json","item-早上廣播",["S291"]],
["T257","item-站好","unify371-item-站好.webp","AI新圖","unify371-old-kg-anthem-img.json","item-站好",["S292"]],
["T258","item-安靜","unify371-item-安靜.webp","AI新圖","unify371-old-kg-anthem-img.json","item-安靜",["S293"]],
["T259","item-坐著聽","unify371-item-坐著聽.webp","AI新圖","unify371-old-kg-anthem-img.json","item-坐著聽",["S294"]],
["T260","item-不會唱也可以","unify371-item-不會唱也可以.webp","AI新圖","unify371-old-kg-anthem-img.json","item-不會唱也可以",["S295"]],
["T261","item-英文和法文","unify371-item-英文和法文.webp","AI新圖","unify371-old-kg-anthem-img.json","item-英文和法文",["S296"]],
["T262","item-比賽前","unify371-item-比賽前.webp","AI新圖","unify371-old-kg-anthem-img.json","item-比賽前",["S297"]],
["T263","s299-anthem","unify371-s299-anthem.webp","AI新圖","unify371-old-kg-anthem-img.json","s299-anthem",["S299"]],
["T264","s300-anthem","unify371-s300-anthem.webp","AI新圖","unify371-old-kg-anthem-img.json","s300-anthem",["S300"]],
["T265","s301-anthem","unify371-s301-anthem.webp","AI新圖","unify371-old-kg-anthem-img.json","s301-anthem",["S301"]],
["T266","s302-anthem","unify371-s302-anthem.webp","AI新圖","unify371-old-kg-anthem-img.json","s302-anthem",["S302"]],
["T267","s303-anthem","unify371-s303-anthem.webp","AI新圖","unify371-old-kg-anthem-img.json","s303-anthem",["S303"]],
["T268","s304-anthem","unify371-s304-anthem.webp","AI新圖","unify371-old-kg-anthem-img.json","s304-anthem",["S304"]],
["T269","s305-anthem","unify371-s305-anthem.webp","AI新圖","unify371-old-kg-anthem-img.json","s305-anthem",["S305"]],
["T270","s306-anthem","unify371-s306-anthem.webp","AI新圖","unify371-old-kg-anthem-img.json","s306-anthem",["S306"]],
["T271","item-開派對面","unify371-item-開派對面.webp","AI新圖","unify371-old-kg-emo-img.json","item-開派對面",["S307"]],
["T272","item-被愛面","unify371-item-被愛面.webp","AI新圖","unify371-old-kg-emo-img.json","item-被愛面",["S310"]],
["T273","item-長頸鹿","unify371-item-長頸鹿.webp","AI新圖","unify371-old-kg-measure-img.json","item-長頸鹿",["S313"]],
["T274","item-火車","unify371-item-火車.webp","AI新圖","unify371-old-kg-measure-img.json","item-火車",["S315","S417"]],
["T275","item-地球","unify371-item-地球.webp","AI新圖","unify371-old-kg-measure-img.json","item-地球",["S317"]],
["T276","item-足球","unify371-item-足球.webp","AI新圖","unify371-old-kg-measure-img.json","item-足球",["S318"]],
["T277","item-火箭","unify371-item-火箭.webp","AI新圖","unify371-old-kg-measure-img.json","item-火箭",["S327"]],
["T278","item-星星","unify371-item-星星.webp","AI新圖","unify371-old-kg-measure-img.json","item-星星",["S331","S332"]],
["T279","item-香蕉","unify371-item-香蕉.webp","AI新圖","unify371-old-kg-graph-img.json","item-香蕉",["S334"]],
["T280","item-葡萄","unify371-item-葡萄.webp","AI新圖","unify371-old-kg-graph-img.json","item-葡萄",["S335"]],
["T281","item-龜","unify371-item-龜.webp","AI新圖","unify371-old-kg-listen-img.json","item-龜",["S338"]],
["T282","item-雪花","unify371-item-雪花.webp","AI新圖","unify371-old-kg-listen-img.json","item-雪花",["S341","S365","S518"]],
["T283","item-太陽","unify371-item-太陽.webp","AI新圖","unify371-old-kg-listen-img.json","item-太陽",["S342","S361"]],
["T284","item-彩虹","unify371-item-彩虹.webp","AI新圖","unify371-old-kg-listen-img.json","item-彩虹",["S343"]],
["T285","item-帽","unify371-item-帽.webp","AI新圖","unify371-old-kg-listen-img.json","item-帽",["S345"]],
["T286","item-牙刷","unify371-item-牙刷.webp","AI新圖","unify371-old-kg-listen-img.json","item-牙刷",["S347"]],
["T287","item-匙羹","unify371-item-匙羹.webp","AI新圖","unify371-old-kg-listen-img.json","item-匙羹",["S348"]],
["T288","item-鉛筆","unify371-item-鉛筆.webp","AI新圖","unify371-old-kg-listen-img.json","item-鉛筆",["S349"]],
["T289","item-貓","unify371-item-貓.webp","AI新圖","unify371-old-kg-listen-img.json","item-貓",["S350"]],
["T290","item-牛","unify371-item-牛.webp","AI新圖","unify371-old-kg-listen-img.json","item-牛",["S352"]],
["T291","item-豬","unify371-item-豬.webp","AI新圖","unify371-old-kg-listen-img.json","item-豬",["S353"]],
["T292","item-時鐘","unify371-item-時鐘.webp","AI新圖","unify371-old-kg-listen-img.json","item-時鐘",["S354"]],
["T293","item-間尺","unify371-item-間尺.webp","AI新圖","unify371-old-kg-listen-img.json","item-間尺",["S355"]],
["T294","item-磁鐵","unify371-item-磁鐵.webp","AI新圖","unify371-old-kg-listen-img.json","item-磁鐵",["S356"]],
["T295","item-陰天","unify371-item-陰天.webp","AI新圖","unify371-old-kg-calendar-img.json","item-陰天",["S363"]],
["T296","s367-rhythm","unify371-s367-rhythm.webp","AI新圖","unify371-old-kg-rhythm-img.json","s367-rhythm",["S367"]],
["T297","s368-rhythm","unify371-s368-rhythm.webp","AI新圖","unify371-old-kg-rhythm-img.json","s368-rhythm",["S368"]],
["T298","s369-move","unify371-s369-move.webp","AI新圖","unify371-old-kg-move-img.json","s369-move",["S369"]],
["T299","s370-move","unify371-s370-move.webp","AI新圖","unify371-old-kg-move-img.json","s370-move",["S370"]],
["T300","s371-move","unify371-s371-move.webp","AI新圖","unify371-old-kg-move-img.json","s371-move",["S371"]],
["T301","s372-move","unify371-s372-move.webp","AI新圖","unify371-old-kg-move-img.json","s372-move",["S372"]],
["T302","s373-move","unify371-s373-move.webp","AI新圖","unify371-old-kg-move-img.json","s373-move",["S373"]],
["T303","s374-move","unify371-s374-move.webp","AI新圖","unify371-old-kg-move-img.json","s374-move",["S374"]],
["T304","s375-move","unify371-s375-move.webp","AI新圖","unify371-old-kg-move-img.json","s375-move",["S375"]],
["T305","s376-move","unify371-s376-move.webp","AI新圖","unify371-old-kg-move-img.json","s376-move",["S376"]],
["T306","s377-move","unify371-s377-move.webp","AI新圖","unify371-old-kg-move-img.json","s377-move",["S377"]],
["T307","s378-move","unify371-s378-move.webp","AI新圖","unify371-old-kg-move-img.json","s378-move",["S378"]],
["T308","s379-move","unify371-s379-move.webp","AI新圖","unify371-old-kg-move-img.json","s379-move",["S379"]],
["T309","s380-school","unify371-s380-school.webp","AI新圖","unify371-old-kg-school-img.json","s380-school",["S380"]],
["T310","s381-school","unify371-s381-school.webp","AI新圖","unify371-old-kg-school-img.json","s381-school",["S381"]],
["T311","s382-school","unify371-s382-school.webp","AI新圖","unify371-old-kg-school-img.json","s382-school",["S382"]],
["T312","s386-school","unify371-s386-school.webp","AI新圖","unify371-old-kg-school-img.json","s386-school",["S386"]],
["T313","s387-wildlife","unify371-s387-wildlife.webp","AI新圖","unify371-old-kg-wildlife-img.json","s387-wildlife",["S387"]],
["T314","s388-wildlife","unify371-s388-wildlife.webp","AI新圖","unify371-old-kg-wildlife-img.json","s388-wildlife",["S388"]],
["T315","s389-wildlife","unify371-s389-wildlife.webp","AI新圖","unify371-old-kg-wildlife-img.json","s389-wildlife",["S389"]],
["T316","s390-wildlife","unify371-s390-wildlife.webp","AI新圖","unify371-old-kg-wildlife-img.json","s390-wildlife",["S390"]],
["T317","s391-wildlife","unify371-s391-wildlife.webp","AI新圖","unify371-old-kg-wildlife-img.json","s391-wildlife",["S391"]],
["T318","s392-wildlife","unify371-s392-wildlife.webp","AI新圖","unify371-old-kg-wildlife-img.json","s392-wildlife",["S392"]],
["T319","s393-wildlife","unify371-s393-wildlife.webp","AI新圖","unify371-old-kg-wildlife-img.json","s393-wildlife",["S393"]],
["T320","s394-wildlife","unify371-s394-wildlife.webp","AI新圖","unify371-old-kg-wildlife-img.json","s394-wildlife",["S394"]],
["T321","reuse-眼睛","body-img.json:eye","重用","body-img.json","eye",["S395","S401"]],
["T322","reuse-耳朵","body-img.json:ear","重用","body-img.json","ear",["S396","S402"]],
["T323","fix-鼻子","unify371-fix-鼻子.webp","修正新圖","unify371-old-kg-senses-img.json","fix-鼻子",["S397","S403"]],
["T324","item-口","unify371-item-口.webp","AI新圖","unify371-old-kg-senses-img.json","item-口",["S398","S404"]],
["T325","item-手","unify371-item-手.webp","AI新圖","unify371-old-kg-senses-img.json","item-手",["S399","S405"]],
["T326","reuse-頭","body-img.json:head","重用","body-img.json","head",["S400"]],
["T327","fix-腳","unify371-fix-腳.webp","修正新圖","unify371-old-kg-body-img.json","fix-腳",["S406"]],
["T328","item-肚子","unify371-item-肚子.webp","AI新圖","unify371-old-kg-body-img.json","item-肚子",["S407"]],
["T329","item-郵局","unify371-item-郵局.webp","AI新圖","unify371-old-kg-community-img.json","item-郵局",["S409"]],
["T330","item-消防局","unify371-item-消防局.webp","AI新圖","unify371-old-kg-community-img.json","item-消防局",["S410"]],
["T331","item-醫院","unify371-item-醫院.webp","AI新圖","unify371-old-kg-community-img.json","item-醫院",["S411"]],
["T332","item-超市","unify371-item-超市.webp","AI新圖","unify371-old-kg-community-img.json","item-超市",["S412"]],
["T333","reuse-公園","feat363-img.json:park","重用","feat363-img.json","park",["S413"]],
["T334","item-巴士","unify371-item-巴士.webp","AI新圖","unify371-old-kg-transport-img.json","item-巴士",["S415"]],
["T335","item-輕鐵","unify371-item-輕鐵.webp","AI新圖","unify371-old-kg-transport-img.json","item-輕鐵",["S416"]],
["T336","item-自行車","unify371-item-自行車.webp","AI新圖","unify371-old-kg-transport-img.json","item-自行車",["S419"]],
["T337","item-爸爸","unify371-item-爸爸.webp","AI新圖","unify371-old-kg-family-img.json","item-爸爸",["S421"]],
["T338","item-媽媽","unify371-item-媽媽.webp","AI新圖","unify371-old-kg-family-img.json","item-媽媽",["S422"]],
["T339","item-哥哥","unify371-item-哥哥.webp","AI新圖","unify371-old-kg-family-img.json","item-哥哥",["S423"]],
["T340","item-姐姐","unify371-item-姐姐.webp","AI新圖","unify371-old-kg-family-img.json","item-姐姐",["S424"]],
["T341","item-弟弟","unify371-item-弟弟.webp","AI新圖","unify371-old-kg-family-img.json","item-弟弟",["S425"]],
["T342","item-妹妹","unify371-item-妹妹.webp","AI新圖","unify371-old-kg-family-img.json","item-妹妹",["S426"]],
["T343","item-爺爺","unify371-item-爺爺.webp","AI新圖","unify371-old-kg-family-img.json","item-爺爺",["S427"]],
["T344","item-奶奶","unify371-item-奶奶.webp","AI新圖","unify371-old-kg-family-img.json","item-奶奶",["S428"]],
["T345","item-外公","unify371-item-外公.webp","AI新圖","unify371-old-kg-family-img.json","item-外公",["S429"]],
["T346","item-外婆","unify371-item-外婆.webp","AI新圖","unify371-old-kg-family-img.json","item-外婆",["S430"]],
["T347","item-伯伯","unify371-item-伯伯.webp","AI新圖","unify371-old-kg-family-img.json","item-伯伯",["S431"]],
["T348","item-叔叔","unify371-item-叔叔.webp","AI新圖","unify371-old-kg-family-img.json","item-叔叔",["S432"]],
["T349","item-姑姑","unify371-item-姑姑.webp","AI新圖","unify371-old-kg-family-img.json","item-姑姑",["S433"]],
["T350","item-姨姨","unify371-item-姨姨.webp","AI新圖","unify371-old-kg-family-img.json","item-姨姨",["S434"]],
["T351","item-舅舅","unify371-item-舅舅.webp","AI新圖","unify371-old-kg-family-img.json","item-舅舅",["S435"]],
["T352","item-大家","unify371-item-大家.webp","AI新圖","unify371-old-kg-community-img.json","item-大家",["S437"]],
["T353","item-店員","unify371-item-店員.webp","AI新圖","unify371-old-kg-community-img.json","item-店員",["S439"]],
["T354","item-我","unify371-item-我.webp","AI新圖","unify371-old-kg-family-img.json","item-我",["S443"]],
["T355","s444-safety","unify371-s444-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s444-safety",["S444"]],
["T356","s445-safety","unify371-s445-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s445-safety",["S445"]],
["T357","s446-safety","unify371-s446-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s446-safety",["S446"]],
["T358","s447-safety","unify371-s447-safety.webp","AI新圖","unify371-old-kg-safety-img.json","s447-safety",["S447"]],
["T359","s448-winter","unify371-s448-winter.webp","AI新圖","unify371-old-kg-winter-img.json","s448-winter",["S448"]],
["T360","s449-winter","unify371-s449-winter.webp","AI新圖","unify371-old-kg-winter-img.json","s449-winter",["S449"]],
["T361","s451-winter","unify371-s451-winter.webp","AI新圖","unify371-old-kg-winter-img.json","s451-winter",["S451"]],
["T362","s452-wash","unify371-s452-wash.webp","AI新圖","unify371-old-hy-wash-img.json","s452-wash",["S452"]],
["T363","s453-wash","unify371-s453-wash.webp","AI新圖","unify371-old-hy-wash-img.json","s453-wash",["S453"]],
["T364","s454-wash","unify371-s454-wash.webp","AI新圖","unify371-old-hy-wash-img.json","s454-wash",["S454"]],
["T365","s455-wash","unify371-s455-wash.webp","AI新圖","unify371-old-hy-wash-img.json","s455-wash",["S455"]],
["T366","s456-wash","unify371-s456-wash.webp","AI新圖","unify371-old-hy-wash-img.json","s456-wash",["S456"]],
["T367","s457-wash","unify371-s457-wash.webp","AI新圖","unify371-old-hy-wash-img.json","s457-wash",["S457"]],
["T368","s458-wash","unify371-s458-wash.webp","AI新圖","unify371-old-hy-wash-img.json","s458-wash",["S458"]],
["T369","s459-toilet","unify371-s459-toilet.webp","AI新圖","unify371-old-hy-toilet-img.json","s459-toilet",["S459"]],
["T370","s460-toilet","unify371-s460-toilet.webp","AI新圖","unify371-old-hy-toilet-img.json","s460-toilet",["S460"]],
["T371","s461-toilet","unify371-s461-toilet.webp","AI新圖","unify371-old-hy-toilet-img.json","s461-toilet",["S461"]],
["T372","s462-toilet","unify371-s462-toilet.webp","AI新圖","unify371-old-hy-toilet-img.json","s462-toilet",["S462"]],
["T373","s463-toilet","unify371-s463-toilet.webp","AI新圖","unify371-old-hy-toilet-img.json","s463-toilet",["S463"]],
["T374","s464-toilet","unify371-s464-toilet.webp","AI新圖","unify371-old-hy-toilet-img.json","s464-toilet",["S464"]],
["T375","step-用番梘洗手","unify371-step-用番梘洗手.webp","AI新圖","unify371-old-hy-toilet-img.json","step-用番梘洗手",["S465","S474","S475"]],
["T376","s466-teeth","unify371-s466-teeth.webp","AI新圖","unify371-old-hy-teeth-img.json","s466-teeth",["S466"]],
["T377","s467-teeth","unify371-s467-teeth.webp","AI新圖","unify371-old-hy-teeth-img.json","s467-teeth",["S467"]],
["T378","s468-teeth","unify371-s468-teeth.webp","AI新圖","unify371-old-hy-teeth-img.json","s468-teeth",["S468"]],
["T379","s469-teeth","unify371-s469-teeth.webp","AI新圖","unify371-old-hy-teeth-img.json","s469-teeth",["S469"]],
["T380","s470-teeth","unify371-s470-teeth.webp","AI新圖","unify371-old-hy-teeth-img.json","s470-teeth",["S470"]],
["T381","s471-cough","unify371-s471-cough.webp","AI新圖","unify371-old-hy-cough-img.json","s471-cough",["S471"]],
["T382","s472-cough","unify371-s472-cough.webp","AI新圖","unify371-old-hy-cough-img.json","s472-cough",["S472"]],
["T383","s473-cough","unify371-s473-cough.webp","AI新圖","unify371-old-hy-cough-img.json","s473-cough",["S473"]],
["T384","s476-meal","unify371-s476-meal.webp","AI新圖","unify371-old-hy-meal-img.json","s476-meal",["S476"]],
["T385","s477-meal","unify371-s477-meal.webp","AI新圖","unify371-old-hy-meal-img.json","s477-meal",["S477"]],
["T386","s478-meal","unify371-s478-meal.webp","AI新圖","unify371-old-hy-meal-img.json","s478-meal",["S478"]],
["T387","s479-meal","unify371-s479-meal.webp","AI新圖","unify371-old-hy-meal-img.json","s479-meal",["S479"]],
["T388","s480-sleep","unify371-s480-sleep.webp","AI新圖","unify371-old-hy-sleep-img.json","s480-sleep",["S480"]],
["T389","s481-sleep","unify371-s481-sleep.webp","AI新圖","unify371-old-hy-sleep-img.json","s481-sleep",["S481"]],
["T390","s482-sleep","unify371-s482-sleep.webp","AI新圖","unify371-old-hy-sleep-img.json","s482-sleep",["S482"]],
["T391","s483-sleep","unify371-s483-sleep.webp","AI新圖","unify371-old-hy-sleep-img.json","s483-sleep",["S483"]],
["T392","s484-sleep","unify371-s484-sleep.webp","AI新圖","unify371-old-hy-sleep-img.json","s484-sleep",["S484"]],
["T393","s485-sleep","unify371-s485-sleep.webp","AI新圖","unify371-old-hy-sleep-img.json","s485-sleep",["S485"]],
["T394","s486-road","unify371-s486-road.webp","AI新圖","unify371-old-hy-road-img.json","s486-road",["S486"]],
["T395","s487-road","unify371-s487-road.webp","AI新圖","unify371-old-hy-road-img.json","s487-road",["S487"]],
["T396","s488-road","unify371-s488-road.webp","AI新圖","unify371-old-hy-road-img.json","s488-road",["S488"]],
["T397","s489-road","unify371-s489-road.webp","AI新圖","unify371-old-hy-road-img.json","s489-road",["S489"]],
["T398","s490-road","unify371-s490-road.webp","AI新圖","unify371-old-hy-road-img.json","s490-road",["S490"]],
["T399","s491-help","unify371-s491-help.webp","AI新圖","unify371-old-hy-help-img.json","s491-help",["S491"]],
["T400","s492-help","unify371-s492-help.webp","AI新圖","unify371-old-hy-help-img.json","s492-help",["S492"]],
["T401","s493-help","unify371-s493-help.webp","AI新圖","unify371-old-hy-help-img.json","s493-help",["S493"]],
["T402","s494-help","unify371-s494-help.webp","AI新圖","unify371-old-hy-help-img.json","s494-help",["S494"]],
["T403","s495-help","unify371-s495-help.webp","AI新圖","unify371-old-hy-help-img.json","s495-help",["S495"]],
["T404","s496-snow","unify371-s496-snow.webp","AI新圖","unify371-old-hy-snow-img.json","s496-snow",["S496"]],
["T405","s500-snow","unify371-s500-snow.webp","AI新圖","unify371-old-hy-snow-img.json","s500-snow",["S500"]],
["T406","s502-quiz","unify371-s502-quiz.webp","AI新圖","unify371-old-hy-quiz-img.json","s502-quiz",["S502"]],
["T407","s503-quiz","unify371-s503-quiz.webp","AI新圖","unify371-old-hy-quiz-img.json","s503-quiz",["S503"]],
["T408","s504-quiz","unify371-s504-quiz.webp","AI新圖","unify371-old-hy-quiz-img.json","s504-quiz",["S504"]],
["T409","s505-quiz","unify371-s505-quiz.webp","AI新圖","unify371-old-hy-quiz-img.json","s505-quiz",["S505"]],
["T410","s506-quiz","unify371-s506-quiz.webp","AI新圖","unify371-old-hy-quiz-img.json","s506-quiz",["S506"]],
["T411","s507-quiz","unify371-s507-quiz.webp","AI新圖","unify371-old-hy-quiz-img.json","s507-quiz",["S507"]],
["T412","s508-quiz","unify371-s508-quiz.webp","AI新圖","unify371-old-hy-quiz-img.json","s508-quiz",["S508"]],
["T413","s509-quiz","unify371-s509-quiz.webp","AI新圖","unify371-old-hy-quiz-img.json","s509-quiz",["S509"]],
["T414","s510-quiz","unify371-s510-quiz.webp","AI新圖","unify371-old-hy-quiz-img.json","s510-quiz",["S510"]],
["T415","s511-quiz","unify371-s511-quiz.webp","AI新圖","unify371-old-hy-quiz-img.json","s511-quiz",["S511"]],
["T416","item-水滴","unify371-item-水滴.webp","AI新圖","unify371-old-hy-animation-img.json","item-水滴",["S512"]],
["T417","item-泡泡","unify371-item-泡泡.webp","AI新圖","unify371-old-hy-animation-img.json","item-泡泡",["S513"]],
["T418","sym-閃光","unify371-sym-閃光.svg","SVG/CSS","unify371-old-hy-animation-img.json","sym-閃光",["S514"]],
["T419","item-紙巾","unify371-item-紙巾.webp","AI新圖","unify371-old-hy-animation-img.json","item-紙巾",["S515"]],
["T420","sym-瞓覺符號","unify371-sym-瞓覺符號.svg","SVG/CSS","unify371-old-hy-animation-img.json","sym-瞓覺符號",["S516"]],
["T421","sym-感嘆號","unify371-sym-感嘆號.svg","SVG/CSS","unify371-old-hy-animation-img.json","sym-感嘆號",["S517"]]
];

var SLOTS={},TARGETS={},SLOT_LIST=[],TARGET_LIST=[];
SLOT_ROWS.forEach(function(r){var s={id:r[0],area:r[1],topic:r[2],kind:r[3],label:r[4],
 emoji:r[5],source:r[6],target:r[7],hint:r[8]||''};SLOTS[s.id]=s;SLOT_LIST.push(s)});
TARGET_ROWS.forEach(function(r){var t={id:r[0],key:r[1],file:r[2],how:r[3],bundle:r[4],
 bundleKey:r[5],slots:r[6].slice()};TARGETS[t.id]=t;TARGET_LIST.push(t)});

function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
 .replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function trim(s){return String(s==null?'':s).replace(/\s+/g,' ').trim()}
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function list(area,topic,kind){return SLOT_LIST.filter(function(s){
 return (!area||s.area===area)&&(!topic||s.topic===topic)&&(!kind||s.kind===kind)})}
function cmnText(s){try{return window.c2m?window.c2m(s):s}catch(e){return s}}
/* 國語模式 c2m observer 可能先轉咗 DOM 文字；原標籤同 c2m 版都認，唔靠估字。 */
function sameLabel(label,text){text=trim(text);return text===trim(label)||text===trim(cmnText(label))}
function byLabel(slots,text){text=trim(text);if(!text)return null;
 var hit=slots.filter(function(s){return sameLabel(s.label,text)});
 if(hit.length===1)return hit[0];
 if(hit.length>1&&hit.every(function(s){return s.target===hit[0].target}))return hit[0];
 return null}
function byLabelSuffix(slots,text){text=trim(text);
 var hit=slots.filter(function(s){var a=trim(s.label),b=trim(cmnText(s.label));
  return text===a||text===b||text.slice(-a.length)===a||text.slice(-b.length)===b});
 return hit.length===1?hit[0]:null}

/* ---------- bundle：按需、有限重試、冷卻，失敗唔鎖死 ---------- */
var B={},RETRY=[1200,3500,8000],COOLDOWN=30000;
function load(name){
 if(!name||typeof fetch!=='function')return;
 var b=B[name]||(B[name]={s:0,d:null,n:0,until:0});
 if(b.s===1||b.s===2||Date.now()<b.until)return;
 b.s=1;
 (function go(){
  fetch(name).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
  .then(function(j){if(!j||typeof j!=='object'||Array.isArray(j))throw new Error('bad bundle');
   b.d=j;b.s=2;b.n=0;b.until=0;fill()})
  .catch(function(){var n=b.n;b.n=n+1;
   if(n<RETRY.length)setTimeout(go,RETRY[n]);
   else{b.s=0;b.n=0;b.until=Date.now()+COOLDOWN} /* 原圖照用；冷卻後下次入頁再試 */});
 })();
}
function urlOf(t){
 var b=B[t.bundle],u=b&&b.d&&b.d[t.bundleKey];
 if(typeof u!=='string')return '';
 if(/^data:image\/(webp|png|jpeg|svg\+xml);base64,[A-Za-z0-9+/=]+$/.test(u))return u;
 /* 容忍舊 bundle 式裸 base64（合約仍以 data URI 為準；SVG 必須寫明 svg+xml） */
 if(t.how!=='SVG/CSS'&&/^[A-Za-z0-9+/=]{100,}$/.test(u))return 'data:image/webp;base64,'+u;
 return '';
}

/* ---------- 圖節點：fallback 永遠先喺度，新圖成功先換 ---------- */
var FALLBACK=(typeof WeakMap!=='undefined')?new WeakMap():null;
function makePic(slot,cls,fallbackHTML,opts){
 opts=opts||{};var t=TARGETS[slot.target];
 var n=document.createElement('span');
 n.className='zz371-img';n.setAttribute('data-zz371-slot',slot.id);
 n.setAttribute('data-zz371-target',t.id);
 if(opts.count&&opts.count>1)n.setAttribute('data-zz371-count',String(opts.count));
 var fb=String(fallbackHTML==null?'':fallbackHTML);
 var probe=document.createElement('span');probe.innerHTML=fb;
 if(!trim(probe.textContent)&&!probe.querySelector('img'))
  fb+='<span class="zz371-fbtext" aria-hidden="true">'+esc(slot.label)+'</span>';
 n.innerHTML=fb;
 if(FALLBACK)FALLBACK.set(n,{html:fb,cls:cls||'',alt:opts.alt==null?slot.label:opts.alt,
  count:Math.max(1,opts.count||1)});
 load(t.bundle);
 var u=urlOf(t);if(u)showImg(n,u);
 return n;
}
function showImg(n,u){
 if(n.getAttribute('data-zz371-loaded')==='1')return;
 var meta=(FALLBACK&&FALLBACK.get(n))||{html:n.innerHTML,cls:'',alt:'',count:1};
 n.innerHTML='';
 for(var i=0;i<meta.count;i++){
  var img=document.createElement('img');
  if(meta.cls)img.className=meta.cls;
  img.alt=meta.count>1?'':meta.alt;img.draggable=false;
  img.onerror=function(){n.removeAttribute('data-zz371-loaded');
   n.setAttribute('data-zz371-failed','1');n.innerHTML=meta.html};
  img.src=u;n.appendChild(img);
 }
 if(meta.count>1)n.setAttribute('role','img');
 if(meta.count>1&&meta.alt)n.setAttribute('aria-label',meta.alt+' × '+meta.count);
 n.setAttribute('data-zz371-loaded','1');
}
function fill(){try{
 $$('.zz371-img[data-zz371-target]').forEach(function(n){
  if(n.getAttribute('data-zz371-loaded')==='1'||n.getAttribute('data-zz371-failed')==='1')return;
  var t=TARGETS[n.getAttribute('data-zz371-target')],u=t&&urlOf(t);
  if(u)showImg(n,u); /* 缺鍵／壞值：乜都唔做，原圖繼續 */});
}catch(e){}}
function attach(el,slot,cls,opts){
 if(!el||!slot)return false;
 var old=el.querySelector&&el.querySelector(':scope > .zz371-img');
 if(old&&old.getAttribute('data-zz371-slot')===slot.id){load(TARGETS[slot.target].bundle);fill();return true}
 var fb=(opts&&opts.fallbackHTML!=null)?opts.fallbackHTML:el.innerHTML;
 el.innerHTML='';el.appendChild(makePic(slot,cls,fb,opts));return true;
}
var PIC_SEL='[data-zz371-emoji],.cepic,.inpic,.topicpic,.jobpic,.tilepic,img';
function picNodes(el){return el?$$ (PIC_SEL,el).filter(function(n){
 return !n.closest('.zz371-img')&&!(n.tagName==='IMG'&&n.parentNode!==el&&
  n.parentNode.matches&&n.parentNode.matches(PIC_SEL))}):[]}
function replacePic(el,slot,cls,opts){
 if(!el||!slot)return false;
 if(el.querySelector&&el.querySelector('.zz371-img[data-zz371-slot="'+slot.id+'"]'))return true;
 var p=picNodes(el)[0];
 if(!p)return attach(el,slot,cls,opts);
 p.parentNode.replaceChild(makePic(slot,cls,p.outerHTML,opts),p);return true;
}
function oldIdentity(el){
 if(!el)return {};
 var p=picNodes(el)[0]||el,src='';
 [['data-ce','ce'],['data-in','in'],['data-top','top'],['data-job','job'],['data-tile','tile']]
 .forEach(function(x){if(!src&&p.getAttribute&&p.getAttribute(x[0]))src=x[1]+':'+p.getAttribute(x[0])});
 var img=p.tagName==='IMG'?p:(p.querySelector&&p.querySelector('img'));
 return {source:src,
  emoji:(p.getAttribute&&p.getAttribute('data-zz371-emoji'))||'',
  name:(p.getAttribute&&(p.getAttribute('data-name')||p.getAttribute('data-alt')))||
       (img&&img.getAttribute('alt'))||'',
  text:trim(el.textContent)};
}
function identify(slots,el){
 var id=oldIdentity(el),hit;
 if(id.source){hit=slots.filter(function(s){return s.source===id.source});
  if(hit.length===1)return hit[0]}
 if(id.name){var s=byLabel(slots,id.name);if(s)return s;
  hit=slots.filter(function(x){return x.emoji===id.name});if(hit.length===1)return hit[0]}
 var e=id.emoji||id.text;
 hit=slots.filter(function(x){return x.emoji&&x.emoji===e});
 return hit.length===1?hit[0]:null; /* 唔唯一就唔換，唔用唔啱圖頂 */
}

/* 舊圖載入後多數變無 data 嘅 <img>（CE 連 alt 都冇），所以喺匯出函數層
   幫回傳嘅標籤加 data 標記；純 emoji 回傳原封不動，唔改比較／儲存行為。 */
function markHTML(html,emoji,ctx){
 html=String(html==null?'':html);
 if(!/^<(span|img)\b/.test(html))return html;
 var add='';
 if(emoji&&html.indexOf('data-zz371-emoji=')<0)add+=' data-zz371-emoji="'+esc(emoji)+'"';
 if(ctx&&html.indexOf('data-zz371-ctx=')<0)add+=' data-zz371-ctx="'+esc(ctx)+'"';
 return add?html.replace(/^<(span|img)\b/,'<$1'+add):html;
}
function wrapPic(name,get){
 var f=window[name];if(typeof f!=='function'||f._zz371)return;
 var w=function(){var a=get.apply(null,arguments);
  return markHTML(f.apply(this,arguments),a[0],a[1])};
 w._zz371=1;w._zz371orig=f;window[name]=w;
}
function installPics(){
 wrapPic('cePic',function(e){return [e,'ce']});
 if(typeof window.CEPIC==='function'&&!window.CEPIC._zz371)window.CEPIC=window.cePic;
 wrapPic('ANYPIC',function(e,ctx){return [e,ctx||'any']});
 wrapPic('TILEPIC',function(k,e){return [e,'tile|'+k]});
 wrapPic('INPIC',function(f,alt){return [alt,'in|'+f]});
 wrapPic('TOPPIC',function(k,e){return [e,'top|'+k]});
 wrapPic('JOBPIC',function(n,e){return [e,'job|'+n]});
}

/* ---------- 各頁接駁（參數／id／onclick 先，標籤只喺題目本身有標籤時用） ---------- */
var ST=null;
function entrySlot(area,topic){return list(area,topic,'E')[0]||null}
function applyHub(){
 $$('#nw button.cell').forEach(function(b){
  var oc=b.getAttribute('onclick')||'',m=oc.match(/NW\.go\('([^']+)'\)/),s=null;
  if(m)s=entrySlot('k',m[1]);else if(/NW\.winter\(\)/.test(oc))s=entrySlot('k','winter');
  if(s)attach($('.e',b),s,'tileimg')});
}
function heroEl(root){return $(root+' .big .nbig')||$(root+' .big > div')}
function applyHeroNW(k){var s=entrySlot('k',k);if(s)attach(heroEl('#nw'),s,'jobimg')}
function applyOrder(k){
 var slots=list('k',k,'O');
 $$('#nw button.ntl').forEach(function(b){
  var spans=$$('span',b),label=spans.length?spans[spans.length-1].textContent:'';
  var s=byLabel(slots,label);if(s)attach($('.em',b),s,'ceimg')});
}
function countOf(text){
 var a=Array.from(trim(text));
 return a.length>1&&a.every(function(x){return x===a[0]})?a.length:1;
}
function applyQuiz(){
 if(!ST||ST.t!=='nwq')return;
 var k=ST.k,kind=ST.kind,big=$('#nw .big');if(!big)return;
 if(kind==='auto'){
  var cards=list('k',k,'C'),nbig=$('.nbig',big);
  if(nbig&&trim(nbig.textContent)!=='🔊'){
   var s=identify(cards,nbig);if(s)attach(nbig,s,'jobimg',{alt:''})}
  $$('#nw .opts .nopt').forEach(function(b){
   if(b.querySelector('.zz371-img'))return;
   var text=trim(b.textContent),s=null;
   cards.forEach(function(c){if(text===trim(c.emoji+' '+c.label)||
     text===trim(c.emoji+' '+cmnText(c.label)))s=c});
   if(!s)return; /* 中文題純文字選項唔加圖，避免洩露／改題型 */
   var label=text.slice(s.emoji.length).trim();
   b.innerHTML='';b.appendChild(makePic(s,'zz371-optimg',esc(s.emoji)));
   b.appendChild(document.createTextNode(' '+label))});
  return;
 }
 if(kind==='tf'){
  var nt=$('.nt',big),s2=nt&&byLabel(list('k',k,'F'),nt.textContent);
  if(s2)attach(big.querySelector('div'),s2,'zz371-qhero');return;
 }
 if(kind==='q'){
  if(k==='graph'){
   var rows=$$('div > div',big);
   rows.forEach(function(r){
    if(r.querySelector('.zz371-img')||r.children.length)return;
    var text=trim(r.textContent),s=list('k','graph','Q').filter(function(x){
     return text&&text.indexOf(x.emoji)===0&&countOf(text)>=1&&
      text===x.emoji.repeat(countOf(text))})[0];
    if(s)attach(r,s,'zz371-graph',{count:countOf(text),fallbackHTML:esc(text)})});
   return;
  }
  if(k==='calendar')return; /* calQ 係文字題 */
  var qtext=trim(( $('.nt',big)||{}).textContent||'');
  $$('#nw .opts .nopt').forEach(function(b){
   if(b.querySelector('.zz371-img'))return;
   var text=trim(b.textContent);
   var hits=list('k',k,'Q').filter(function(s){return s.emoji===text});
   var s=hits.length===1?hits[0]:hits.filter(function(x){
     return x.hint&&(qtext===trim(x.hint)||qtext===trim(cmnText(x.hint)))})[0];
   if(!s&&hits.length&&hits.every(function(x){return x.target===hits[0].target}))s=hits[0];
   if(s)attach(b,s,countOf(text)>1?'zz371-count':'zz371-qimg',
     {count:countOf(text),fallbackHTML:esc(text)})});
  return;
 }
 /* kind 's' 分一分：題目項目＋分類箱，兩邊 DOM 都有確切標籤 */
 var nt2=$('.nt',big),item=nt2&&byLabel(list('k',k,'I'),nt2.textContent);
 if(item)attach($('.nbig',big),item,'jobimg');
 $$('#nw .opts .nopt').forEach(function(b){
  var s=byLabelSuffix(list('k',k,'B'),b.textContent);
  if(s)attach(b.querySelector('span'),s,'ceimg')});
}
function applyCalendar(){
 var slots=list('k','calendar','W');
 $$('#nw button[onclick*="NW.wx"]').forEach(function(b){
  var m=(b.getAttribute('onclick')||'').match(/NW\.wx\('([^']+)'\)/);
  var s=m&&slots.filter(function(x){return x.emoji===m[1]})[0];
  if(s)attach(b,s,'zz371-wx',{fallbackHTML:esc(s.emoji)})}); /* onclick 原字串冇郁過 */
 $$('#nw .cal .w').forEach(function(c){
  if(c.querySelector('.zz371-img'))return;
  var s=slots.filter(function(x){return x.emoji===trim(c.textContent)})[0];
  if(s)attach(c,s,'zz371-wxcell',{fallbackHTML:esc(s.emoji)})});
}
function replaceEmojiText(el,map){
 if(!el)return;
 Array.prototype.slice.call(el.childNodes).forEach(function(n){
  if(n.nodeType!==3)return;
  var text=n.nodeValue,hit=Object.keys(map).filter(function(e){return text.indexOf(e)>=0});
  if(!hit.length)return;
  var frag=document.createDocumentFragment(),rest=text;
  while(rest){
   var best=null,at=1e9;
   hit.forEach(function(e){var i=rest.indexOf(e);if(i>=0&&i<at){at=i;best=e}});
   if(!best){frag.appendChild(document.createTextNode(rest));break}
   if(at)frag.appendChild(document.createTextNode(rest.slice(0,at)));
   frag.appendChild(makePic(map[best],'zz371-beat',esc(best)));
   rest=rest.slice(at+best.length);
  }
  el.replaceChild(frag,n)});
}
function applyRhythm(){
 var drum=list('k','rhythm','R')[0],rest=list('k','rhythm','R')[1];
 if(!drum||!rest)return;
 var map={};map[drum.emoji]=drum;map[rest.emoji]=rest;
 $$('#nw .beat').forEach(function(b){
  var s=map[trim(b.textContent)];if(s)attach(b,s,'zz371-beat',{fallbackHTML:esc(s.emoji)})});
 $$('#nw button[onclick*="NW.rb"],#nw p.sub,#nw #nmsg').forEach(function(e){replaceEmojiText(e,map)});
}
function applyWinter(){
 attach(heroEl('#nw'),entrySlot('k','winter'),'topimg');
 var bands=list('k','winter','D'),stories=$$('#nw .story').filter(function(e){
  return e.querySelector('[data-in],.inpic,img,.zz371-img')});
 stories.slice(0,4).forEach(function(e,i){
  var c=e.querySelector('div');if(c&&bands[i])attach(c,bands[i],'topimg')});
}
function familySlot(label){
 return byLabel(list('k','family','V').concat(list('k','family','T')),label);
}
function applyV221(){
 var senses=list('k','senses','V');
 var senseId={eyes:0,ears:1,nose:2,mouth:3,hands:4};
 $$('#nw button[onclick*="V221.senseAns"]').forEach(function(b){
  var m=(b.getAttribute('onclick')||'').match(/senseAns\('([^']+)'\)/);
  if(m&&senses[senseId[m[1]]])replacePic(b,senses[senseId[m[1]]],'ceimg')});
 $$('#nw button.mg[data-p]').forEach(function(b){
  var s=byLabelSuffix(list('k','community','V'),b.textContent);
  if(s)attach($('.em',b),s,'topimg-mg')});
 $$('#nw button.mg[data-h]').forEach(function(b){
  var em=$('.em',b);if(!em||em.querySelector('.zz371-img'))return;
  var pics=picNodes(em),people=list('k','community','P');
  if(pics.length>1){ /* 醫生、護士：data-name／img alt 逐張認，唔靠次序估 */
   pics.forEach(function(p){
    var s=byLabel(people,p.getAttribute('data-name')||p.getAttribute('alt')||
      (p.querySelector('img')||{}).alt||'');
    if(s)p.parentNode.replaceChild(makePic(s,'jobimg',p.outerHTML),p)});
  }else{
   var s=byLabelSuffix(people,b.textContent);if(s)attach(em,s,'topimg-mg')}
 });
 var nodes={};
 try{(window.V221.topics().family.tree.nodes||[]).forEach(function(n){nodes[n.id]=n.zh})}catch(e){}
 $$('#nw button[onclick*="V221.famNode"]').forEach(function(b){
  var m=(b.getAttribute('onclick')||'').match(/famNode\('([^']+)'\)/);
  var s=m&&familySlot(nodes[m[1]]||'');if(s)replacePic(b,s,'topimg-s')});
 $$('#nw button[onclick*="V221.famQuizAns"]').forEach(function(b){
  var m=(b.getAttribute('onclick')||'').match(/famQuizAns\('([^']+)'\)/);
  var s=m&&familySlot(m[1]);if(s)replacePic(b,s,'topimg-s')});
 var detail=$('#v221node .story');
 if(detail){var h=$('h3',detail),s2=h&&familySlot(h.textContent);
  if(s2)attach(detail.querySelector('div'),s2,'topimg')}
}
function hyTopics(){return list('h',null,'E').map(function(s){return s.topic})}
function applyHyM(){
 var topics=hyTopics();
 $$('#hy button.cell[onclick*="hyT"]').forEach(function(b){
  var m=(b.getAttribute('onclick')||'').match(/hyT\((\d+)\)/);
  var s=m&&entrySlot('h',topics[+m[1]]);if(s)attach($('.e',b),s,'tileimg')});
}
function applyHyQuiz(){
 var big=$('#hy .big');if(!big)return;
 var p=$$('p',big).filter(function(e){return byLabel(list('h','quiz','Y'),e.textContent)})[0];
 if(p)attach(big.querySelector('div'),byLabel(list('h','quiz','Y'),p.textContent),'zz371-qhero');
}
function applyCurrent(){
 try{
  install();
  if(ST){
   if(ST.t==='hub')applyHub();
   else if(ST.t==='nwq')applyQuiz();
   else if(ST.t==='order')applyOrder(ST.k);
   else if(ST.t==='cal')applyCalendar();
   else if(ST.t==='rhythm')applyRhythm();
   else if(ST.t==='winter')applyWinter();
   else if(ST.t==='hyq')applyHyQuiz();
   else if(ST.t==='hym')applyHyM();
  }
  applyV221(); /* 只認 V221 穩定 onclick／data-p／data-h，冇就即刻返 */
  fill();
 }catch(e){/* 圖接駁失敗唔可以拖冧成頁；原圖仍喺度 */}
}

/* ---------- render 函數 wrap（原函數照行、回傳值照俾返） ---------- */
function wrapAfter(obj,name,after){
 if(!obj||typeof obj[name]!=='function'||obj[name]._zz371)return;
 var f=obj[name],w=function(){var r=f.apply(this,arguments);
  try{after.apply(null,arguments)}catch(e){} return r};
 w._zz371=1;w._zz371orig=f;obj[name]=w;
}
var installed=false;
function install(){
 installPics();
 var NW=window.NW;
 if(NW){
  wrapAfter(NW,'hub',function(){ST={t:'hub'};applyHub()});
  wrapAfter(NW,'go',function(k){ST={t:'hero',k:k};applyHeroNW(k)});
  wrapAfter(NW,'cards',function(k,i){ST={t:'card',k:k,i:i};
   attach($('#nw .big .nbig'),list('k',k,'C')[i],'jobimg')});
  wrapAfter(NW,'qz',function(k,kind){ST={t:'nwq',k:k,kind:kind};applyQuiz()});
  wrapAfter(NW,'od',function(k){ST={t:'order',k:k};applyOrder(k)});
  wrapAfter(NW,'winter',function(){ST={t:'winter'};applyWinter()});
  wrapAfter(NW,'cu',function(k,fn,x,i){
   if(fn==='move'){ST={t:'move',i:i||0};
    attach($('#nw .big .nbig:not(#mcd)'),list('k','move','M')[i||0],'jobimg')}
   else if(fn==='cal'){ST={t:'cal'};applyCalendar()}
   else if(fn==='rhythm'){ST={t:'rhythm'};applyRhythm()}
   else ST={t:'other',k:k,fn:fn}; /* coins/pay/mix/draw/breath/mood/name/lyrics：功能 UI，唔掂 */
  });
 }
 if(window.V212){
  wrapAfter(V212,'schoolGo',function(){ST={t:'hero',k:'school'};applyHeroNW('school')});
  wrapAfter(V212,'schoolCards',function(i){ST={t:'school',i:i};
   attach($('#nw .big .nbig'),list('k','school','S')[i],'jobimg')});
  wrapAfter(V212,'schoolOrder',function(){ST={t:'schoolorder'};
   list('k','school','S').forEach(function(s,i){
    var b=document.getElementById('od'+i);if(b)attach($('.em',b),s,'ceimg')})});
 }
 if(window.V220){
  wrapAfter(V220,'wildlifeGo',function(){ST={t:'hero',k:'wildlife'};applyHeroNW('wildlife')});
  wrapAfter(V220,'wildCards',function(i){ST={t:'wild',i:i};
   attach($('#nw .big .nbig'),list('k','wildlife','A')[i],'jobimg')});
  wrapAfter(V220,'wildPets',function(){ST={t:'pets'};
   var c=$('#nw .big .nbig'),pics=picNodes(c),a=list('k','wildlife','A');
   /* live 固定狗狗（S393）跟住貓貓（S394）；張數唔係 2 就唔估 */
   if(pics.length===2)[a[6],a[7]].forEach(function(s,i){
    pics[i].parentNode.replaceChild(makePic(s,'jobimg',pics[i].outerHTML),pics[i])})});
 }
 if(window.V221){
  wrapAfter(V221,'topicGo',function(k){ST={t:'hero',k:k};applyHeroNW(k)});
  wrapAfter(V221,'topicCards',function(k,i){ST={t:'v221card',k:k,i:i};
   attach(heroEl('#nw'),list('k',k,'V')[i],'topimg')});
  wrapAfter(V221,'safetyCards',function(i){ST={t:'safetycard',i:i};
   attach(heroEl('#nw'),list('k','safety','X')[i],'topimg')});
  ['senseGame','commGame','famTree','famNode','famQuiz'].forEach(function(n){
   wrapAfter(V221,n,function(){ST={t:'v221'};applyV221()})});
 }
 wrapAfter(window,'hyM',function(){ST={t:'hym'};applyHyM()});
 wrapAfter(window,'hyT',function(i){
  var topic=hyTopics()[i];ST={t:'hyt',i:i,topic:topic};
  attach(heroEl('#hy'),entrySlot('h',topic),'topimg');
  list('h',topic,'H').forEach(function(s,j){
   var b=document.getElementById('hs'+j);if(b)attach($('.em',b),s,'ceimg')})});
 wrapAfter(window,'hyG',function(i){
  var topic=hyTopics()[i];ST={t:'hyg',i:i,topic:topic};
  list('h',topic,'H').forEach(function(s,j){
   var b=document.getElementById('hg'+j);if(b)attach($('.em',b),s,'ceimg')})});
 wrapAfter(window,'hyDo',function(i,j){
  var topic=hyTopics()[i],steps=list('h',topic,'H');ST={t:'hydo',i:i,j:j,topic:topic};
  if(!steps[j])return;
  var ins=$$('#hy .stage .in');
  ins.forEach(function(e){
   if(/font-size:\s*92px/.test(e.getAttribute('style')||''))attach(e,steps[j],'ceimg');
   else{
    var id=oldIdentity(e),s=list('h','animation','Z').filter(function(x){
     return x.emoji===(id.emoji||id.text)})[0];
    if(s)attach(e,s,'ceimg')}})});
 wrapAfter(window,'hyQ',function(){ST={t:'hyq'};applyHyQuiz()});
 if(!installed){installed=true;observe()}
}
/* 有界 observer：只睇 #nw/#hy，debounce；apply 全部 idempotent
   （data-zz371-slot 相同就唔再改 DOM），所以自己嘅改動唔會無限 loop。 */
var timer=0,observer=null;
function observe(){
 if(typeof MutationObserver==='undefined'||observer)return;
 observer=new MutationObserver(function(){
  if(timer)return;timer=setTimeout(function(){timer=0;applyCurrent()},30)});
 ['nw','hy'].forEach(function(id){var e=document.getElementById(id);
  if(e)observer.observe(e,{childList:true,subtree:true,characterData:true})});
}

try{
 var st=document.createElement('style');
 st.textContent=
  '.zz371-img{display:inline-flex;align-items:center;justify-content:center;gap:2px;vertical-align:middle;max-width:100%}'
 +'.zz371-img img{max-width:100%}'
 +'.zz371-fbtext{display:inline-flex;align-items:center;justify-content:center;min-width:56px;min-height:44px;padding:6px 10px;border-radius:14px;background:linear-gradient(135deg,#ffe9cf,#cdeffd);color:var(--ink,#333);font:700 14px/1.3 sans-serif}'
 +'.zz371-img:has(img) .zz371-fbtext{display:none}'
 +'img.zz371-qimg{width:76px;height:76px;object-fit:contain;border-radius:14px}'
 +'img.zz371-qhero{width:176px;max-width:64vw;height:auto;border-radius:20px}'
 +'img.zz371-optimg{width:44px;height:44px;object-fit:contain;border-radius:10px;vertical-align:middle}'
 +'img.zz371-count{width:32px;height:32px;object-fit:contain}'
 +'img.zz371-graph{width:24px;height:24px;object-fit:contain}'
 +'img.zz371-wx{width:34px;height:34px;object-fit:contain}'
 +'img.zz371-wxcell{width:20px;height:20px;object-fit:contain}'
 +'img.zz371-beat{width:1.2em;height:1.2em;object-fit:contain;vertical-align:middle}';
 document.head.appendChild(st);
}catch(e){}

window.ZZ371_IMG={
 apply:applyCurrent,install:install,load:load,fill:fill,
 mount:function(el,slotId,cls,opts){return attach(el,SLOTS[slotId],cls,opts)},
 slot:function(id){return SLOTS[id]||null},
 target:function(id){return TARGETS[id]||null},
 slots:function(){return SLOT_LIST.slice()},
 targets:function(){return TARGET_LIST.slice()},
 bundles:function(){var o={};TARGET_LIST.forEach(function(t){
   (o[t.bundle]=o[t.bundle]||[]).push(t.bundleKey)});return o},
 coverage:function(){return {slots:SLOT_LIST.length,targets:TARGET_LIST.length,
   mapped:SLOT_LIST.filter(function(s){return !!TARGETS[s.target]}).length,
   bundles:Object.keys(this.bundles()).length}},
 _test:{B:B,ST:function(){return ST},list:list,identify:identify,byLabel:byLabel,
  countOf:countOf,urlOf:urlOf,RETRY:RETRY,
  setBundle:function(name,obj){B[name]={s:2,d:obj,n:0,until:0};fill()},
  setState:function(s){ST=s}}
};
install();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){install();applyCurrent()});
})();
