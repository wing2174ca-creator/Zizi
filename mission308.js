/* 《字字有故事》v3.08「今日親子小任務」— 外部模組（內容全部原創）
   主頁一張卡：每日一個離開螢幕、用屋企／附近已有嘅嘢就做到嘅親子小任務，
   跟小朋友已學／今日學嘅字掛鈎（指定字任務＋按 D 類別 g 嘅任務＋通用任務；
   未學過字就用通用入門任務）。唔彈窗、唔逼人；天氣類任務一定有冇雪／冇雨都做到嘅寫法。

   揀任務（確定性）：以「本地日期＋檔案 id＋任務 id」雜湊計分，今日學嘅字同
   指定字任務有加分；揀好即存入該檔案 p.ms308（跟 hzprofiles 走），所以同一日
   重開、再學新字都係同一任務。p.ms308.hist 記最近派過嘅任務 id，揀嗰陣先避開
   最近 14 日（合資格任務太少先逐步放寬到 7／3／唔避），唔會幾日內重複。

   星星（跟現有經濟，唔另開數）：完成經中央 AV259Earn(token) 入賬 +1——
   同答啱一題一樣細額，因為每日答題封頂 30、任務每日得一個，+1 唔會打亂
   商店物價，又唔會令「撳完成」值錢過真學習。每日一次：入賬成功先落完成旗標。
   封頂跟 v2.67 今日課堂／v3.04 理解題做法：照做得、照顯示完成（今次開 App 內），
   但唔呼叫入賬（唔燒中央 token）、唔落完成旗標、冇假星浮字，仲講明今日星星滿咗；
   同一日重開再撳都仍然封頂、攞唔到星，刷唔到；聽日係新任務新旗標，冇燒到聽日。

   語言：EB 0 中文／1 中英／2 介面全英文（學緊嘅字本身留中文，獨立一格顯示）；
   國語（VM='cmn'）用自備書面語版，文字避開既有 c2m 會改壞嘅寫法（驗證有逐句查）。
   朗讀經中央 say()／spk(t,'en')；任務文字冇 TTS 易誤讀嗰個字，朗讀亦唔讀個字本身。
   閱讀文字係純文字，唔逐字磚。 */
(function(){
'use strict';
/* [id, 觸發字, 圖, 粵語, 國語書面語, English] */
var SP=[
['snow','雪冰冬','❄️','去窗邊望下出面。有雪嘅話，著夠衫同家長出去，喺雪地慢慢行十步，望下自己嘅腳印；冇雪就用白紙剪或者畫一朵雪花，貼喺雪櫃門。','到窗邊看看外面。有雪的話，穿夠衣服和家長出去，在雪地慢慢走十步，看看自己的腳印；沒有雪就用白紙剪或畫一朵雪花，貼在冰箱門上。','Look out of the window. If there is snow, dress warmly and walk ten slow steps in it with a grown-up, then look at your footprints. If there is no snow, cut or draw a paper snowflake and put it on the fridge.'],
['snow2','雪冷帽','🧣','搵齊出門要著嘅暖衫、帽同手套，逐樣講出名，再自己試下著好。就算今日唔凍，都可以當練習著衫。','找出出門要穿的暖衣服、帽子和手套，一樣一樣說出名字，再自己試著穿好。就算今天不冷，也可以當作練習穿衣服。','Find the warm clothes, hat and mittens you need to go out. Name each one, then try putting them on by yourself. Even if today is not cold, it is good dressing practice.'],
['leaf','楓葉秋','🍁','同家長喺屋企附近搵一塊跌咗落嚟嘅樹葉，望下係咩顏色、邊邊係尖定圓。搵唔到樹葉，就喺屋企搵一樣樹葉顏色嘅嘢。返到屋企記得洗手。','和家長在家附近找一片掉下來的樹葉，看看是什麼顏色、邊緣是尖的還是圓的。找不到樹葉，就在家裡找一樣樹葉顏色的東西。回家記得洗手。','With a grown-up, look near home for a fallen leaf. What colour is it, and are its edges pointy or round? If there are no leaves, find something leaf-coloured at home. Wash your hands when you come back in.'],
['rain','雨傘雲','🌧️','靜靜聽一分鐘：落雨就聽雨聲，冇落雨就用手指輕輕敲枱面，扮細雨同大雨兩種聲音。','安靜地聽一分鐘：下雨就聽雨聲，沒有下雨就用手指輕輕敲桌面，扮小雨和大雨兩種聲音。','Listen quietly for one minute. If it is raining, listen to the rain. If not, tap the table gently with your fingers to make soft rain and heavy rain sounds.'],
['sun','日陽光','☀️','喺屋企搵一處有光、一處暗啲嘅地方，企喺度感受下有咩唔同。唔好望住太陽呀。','在家裡找一處有光、一處暗一點的地方，站在那裡感受有什麼不同。不要看著太陽。','Find one bright place and one shady place at home, and stand in each to feel the difference. Do not look at the sun.'],
['moon','月星晚','🌙','夜晚同家長望下個天，搵月亮或者一粒星。多雲睇唔到，就關暗少少燈，用電筒喺牆上面照一個月亮。','晚上和家長看看天空，找月亮或一顆星。多雲看不到，就把燈關暗一點，用手電筒在牆上照一個月亮。','At night, look at the sky with a grown-up and find the moon or one star. If it is cloudy, dim the lights and shine a flashlight moon on the wall.'],
['water','水河湖海','💧','喺廚房用一個杯同一個碗，家長睇住，慢慢將水由杯倒去碗，再倒返轉頭，一滴都唔好瀉出嚟。','在廚房用一個杯子和一個碗，家長看著，慢慢把水從杯子倒進碗裡，再倒回去，一滴都不要灑出來。','In the kitchen, with a grown-up watching, slowly pour water from a cup into a bowl and back again, without spilling a drop.'],
['wind','風','🌬️','攞一張面紙，家長陪你去門口或者窗邊，睇下啲風吹唔吹得郁佢。冇風就自己輕輕吹，睇佢點飄。','拿一張面紙，家長陪你到門口或窗邊，看看風能不能吹動它。沒有風就自己輕輕吹，看它怎麼飄。','Take a tissue to the door or window with a grown-up and see if the wind moves it. If there is no wind, blow gently yourself and watch it float.'],
['flower','花草春','🌸','喺屋企或者附近搵一棵植物，唔好摘佢，淨係望下有幾多塊葉、係咩綠色，再畫低佢。','在家裡或附近找一棵植物，不要摘它，只是看看有幾片葉子、是什麼綠色，再把它畫下來。','Find a plant at home or nearby. Do not pick it — just look at its leaves and its shade of green, then draw it.'],
['tree','樹木松','🌳','同家長去望一棵樹，摸下樹幹係粗糙定滑，再伸開雙手扮樹枝，企定十秒。落雪或者太凍就喺窗邊望，喺屋企扮樹。','和家長去看一棵樹，摸摸樹幹是粗糙還是光滑，再伸開雙手扮樹枝，站好十秒。下雪或太冷就在窗邊看，在家裡扮樹。','Look at a tree with a grown-up. Is the trunk rough or smooth? Stretch your arms out like branches and stand still for ten seconds. If it is snowing or too cold, look from the window and be a tree indoors.'],
['bird','鳥鴨鵝雞','🐦','靜靜聽下出面有冇雀仔聲，聽到就學佢叫一聲。聽唔到，就同家長一人扮一隻雀仔，輪流叫。','安靜地聽聽外面有沒有鳥叫聲，聽到就學它叫一聲。聽不到，就和家長一人扮一隻鳥，輪流叫。','Listen quietly for a bird outside, and copy its call if you hear one. If you hear none, take turns with a grown-up pretending to be birds.'],
['pet','貓狗','🐾','屋企有貓或者狗，就靜靜坐喺附近望佢一陣，講下佢做緊咩。冇養寵物，就攞一隻公仔，幫佢梳毛同餵佢食扮嘅晚餐。','家裡有貓或狗，就安靜地坐在附近看它一會兒，說說它在做什麼。沒有養寵物，就拿一個玩偶，幫它梳毛和餵它吃假的晚餐。','If you have a cat or dog, sit quietly nearby and say what it is doing. If not, brush a stuffed animal and feed it a pretend dinner.'],
['fish','魚蛙龜','🐟','用雙手扮一條魚，喺屋企慢慢「游」去另一個房間，唔好撞到傢俬。家長做大海入面嘅燈塔，話你知游邊邊。','用雙手扮一條魚，在家裡慢慢「游」到另一個房間，不要撞到傢俱。家長做大海裡的燈塔，告訴你游哪一邊。','Make a fish with your hands and slowly “swim” to another room without bumping the furniture. A grown-up is the lighthouse and tells you which way to swim.'],
['animal','熊鹿狐兔馬牛羊猴虎豬象鼠蛇','🦊','揀今日個字嗰隻動物，用成身扮佢行路嘅樣，家長估下係邊隻。跟住調轉，家長扮、你估。','選今天這個字那隻動物，用全身扮它走路的樣子，家長猜猜是哪一隻。然後交換，家長扮、你猜。','Act out how today’s animal walks, using your whole body, and let a grown-up guess. Then swap: the grown-up acts and you guess.'],
['bug','蝴蝶蜜蜂蟻','🦋','用兩隻手扮蝴蝶翼，慢慢飛去一朵「花」——可以係咕𠱸或者公仔——停低聞下，再飛去第二朵。','用兩隻手扮蝴蝶的翅膀，慢慢飛到一朵「花」——可以是靠枕或玩偶——停下來聞一聞，再飛到第二朵。','Use your hands as butterfly wings. Fly slowly to a “flower” — a cushion or a toy — stop to smell it, then fly to another one.'],
['colour','紅藍綠黃白黑紫橙粉灰','🎨','跟住今日個字嘅顏色，喺屋企搵三樣嗰隻色嘅嘢，逐樣指住講出名。','照著今天這個字的顏色，在家裡找三樣那種顏色的東西，一樣一樣指著說出名字。','Using the colour in today’s character, find three things at home in that colour. Point to each one and say its name.'],
['colour2','紅藍綠黃白黑','🧦','攞幾對襪出嚟，按顏色分做一堆堆，再幫每一對搵返佢嘅朋友。','拿幾雙襪子出來，按顏色分成一堆一堆，再幫每一雙找回它的朋友。','Take out a few pairs of socks, sort them into colour piles, then find the matching friend for each sock.'],
['shape','圓方角','⭕','喺屋企搵一樣圓嘅、一樣方嘅嘢，用手指沿住邊邊行一次，感受下有咩唔同。','在家裡找一樣圓的、一樣方的東西，用手指沿著邊緣走一次，感受有什麼不同。','Find one round thing and one square thing at home. Run your finger around each edge and feel how they are different.'],
['digits','一二三四五六七八九十','🫘','按今日個字，喺廚房擺出咁多粒豆、提子乾或者小積木，逐粒點住讀出嚟。做完放返好。','照著今天這個字，在廚房擺出那麼多顆豆子、葡萄乾或小積木，一顆一顆點著讀出來。做完放回去。','In the kitchen, put out as many beans, raisins or small blocks as today’s character says. Touch each one as you say it, then put them away.'],
['more','多少','🥄','攞兩隻碗，一隻放多啲小積木、一隻放少啲，家長閉埋眼，你話佢知邊隻多啲。','拿兩個碗，一個放多一點小積木、一個放少一點，家長閉上眼睛，你告訴他哪一個多一點。','Put more small blocks in one bowl and fewer in another. A grown-up closes their eyes and you tell them which bowl has more.'],
['body','手腳眼耳口鼻頭髮牙','✋','家長講一個身體部位，你即刻用手掂住佢；玩五次，越玩越快。跟住調轉由你出題。','家長說一個身體部位，你馬上用手碰著它；玩五次，越玩越快。然後交換，由你出題。','A grown-up names a part of the body and you touch it right away. Play five times, faster each time, then swap and you give the clues.'],
['family','媽爸哥姐弟妹家人','👪','揀一位屋企人，畫一張佢嘅樣，或者畫一樣佢鍾意嘅嘢，親手送畀佢。','選一位家人，畫一張他的樣子，或畫一樣他喜歡的東西，親手送給他。','Choose someone in your family. Draw them, or draw something they like, and give it to them yourself.'],
['family2','家愛謝','💌','同屋企人講一句多謝嘅說話，講明多謝佢做過邊一件事，再攬佢一下。','和家人說一句謝謝的話，說清楚謝謝他做過哪一件事，再抱他一下。','Say thank you to someone at home, and say exactly what they did that you are thankful for. Then give them a hug.'],
['book','書讀文','📚','揀一本屋企嘅書，自己揭去最鍾意嗰頁，指住幅圖講畀家長聽發生咩事。','選一本家裡的書，自己翻到最喜歡的那一頁，指著圖告訴家長發生了什麼事。','Choose a book at home, turn to your favourite page, and tell a grown-up what is happening in the picture.'],
['book2','字書','🔎','喺屋企嘅書、食物盒或者門牌上面，搵下有冇今日個字，或者一個同佢有啲似嘅字。','在家裡的書、食物盒或門牌上面，找找有沒有今天這個字，或一個和它有點像的字。','Look on books, food boxes or signs at home for today’s character, or one that looks a little like it.'],
['write','筆紙寫畫','✏️','用紙同筆，將今日個字寫到好大，再喺旁邊畫一樣同佢有關嘅嘢。寫得唔靚都唔緊要。','用紙和筆，把今天這個字寫得很大，再在旁邊畫一樣和它有關的東西。寫得不漂亮也沒有關係。','With paper and a pencil, write today’s character very big, then draw something it makes you think of beside it. It does not have to be perfect.'],
['school','學校師友朋','🎒','自己執一次書包或者出門袋：逐樣講出名先放入去，最後自己拉好拉鏈。','自己收拾一次書包或出門的袋子：一樣一樣說出名字再放進去，最後自己拉好拉鏈。','Pack your school bag or going-out bag yourself. Name each thing before you put it in, then close the zipper on your own.'],
['kitchen','飯麵菜豆湯奶茶杯碗匙','🍽️','食飯之前幫手擺枱：一人一隻碗、一隻匙羹，逐個位點清楚。熱嘅嘢由家長攞。','吃飯之前幫忙擺桌子：一人一個碗、一根湯匙，一個一個位子點清楚。熱的東西由家長拿。','Help set the table before a meal: one bowl and one spoon for each person, checked place by place. A grown-up carries anything hot.'],
['kitchen2','菜瓜蛋果','🥬','喺雪櫃揀一樣蔬菜或者生果，家長睇住，摸下係硬定軟、聞下咩味，再幫手洗乾淨。','在冰箱選一樣蔬菜或水果，家長看著，摸摸是硬還是軟、聞聞什麼味道，再幫忙洗乾淨。','Choose a vegetable or fruit from the fridge. With a grown-up watching, feel whether it is hard or soft, smell it, then help wash it.'],
['fruit','果蘋蕉','🍎','食生果嗰陣，慢慢咬一啖，講下係甜、酸定脆。家長都食一啖，睇下你哋講嘅一唔一樣。','吃水果的時候，慢慢咬一口，說說是甜、酸還是脆。家長也吃一口，看看你們說的一不一樣。','When you eat fruit, take one slow bite and say whether it is sweet, sour or crunchy. A grown-up takes a bite too — do you agree?'],
['clothes','衣鞋帽褲襪','👟','將門口嘅鞋排到整整齊齊，一對一對放好，再點下有幾多對。','把門口的鞋排得整整齊齊，一雙一雙放好，再點一點有幾雙。','Line up the shoes by the door neatly, pair by pair, then count the pairs by touching each one.'],
['home','門窗桌椅床燈鐘鏡房','🏠','同家長喺屋企慢慢行一圈，經過門、窗、枱、椅嗰陣，輕輕掂一下再講出名。','和家長在家裡慢慢走一圈，經過門、窗、桌子、椅子的時候，輕輕碰一下再說出名字。','Walk slowly around your home with a grown-up. When you pass a door, window, table or chair, touch it gently and say its name.'],
['vehicle','車船飛機路橋','🚗','用咕𠱸同書喺地下砌一條路或者一條橋，推一架玩具車慢慢行過去，唔好跌落嚟。冇玩具車就用一隻襪扮。','用靠枕和書在地上做一條路或一座橋，推一輛玩具車慢慢走過去，不要掉下來。沒有玩具車就用一隻襪子扮。','Build a road or bridge on the floor from cushions and books, and drive a toy car slowly across without falling off. No toy car? A sock can be the car.'],
['ball','球玩具','⚽','同家長坐喺地下，慢慢碌一個波畀對方，來回十次都唔好俾佢走甩。冇波就用捲好嘅襪。','和家長坐在地上，慢慢把一個球滾給對方，來回十次都不要讓它跑掉。沒有球就用捲好的襪子。','Sit on the floor with a grown-up and roll a ball back and forth ten times without losing it. No ball? Use rolled-up socks.'],
['music','唱歌樂琴鼓','🎵','揀一首你識嘅歌，同家長一齊唱，唱嗰陣用手輕輕拍住拍子。','選一首你會的歌，和家長一起唱，唱的時候用手輕輕拍著拍子。','Pick a song you know and sing it together with a grown-up, clapping the beat gently as you sing.'],
['move','走跑跳坐站起','🤸','家長講「跳、坐、企、轉圈」，你跟住做；講到「停」就要即刻唔郁。喺空曠啲嘅地方玩。','家長說「跳、坐、站、轉圈」，你跟著做；說到「停」就要馬上不動。在空一點的地方玩。','A grown-up calls “jump, sit, stand, turn around” and you do it — but freeze the moment they say “stop”. Play where there is plenty of space.'],
['move2','腳步走','👣','由房門行去廚房，逐一步點住，睇下要行幾多步。跟住用大步行多次，睇下係咪少咗。','從房門走到廚房，一步一步點著，看看要走幾步。然後用大步再走一次，看看是不是少了。','Walk from your bedroom door to the kitchen, counting every step. Then take big steps and see if it takes fewer.'],
['feeling','笑哭心氣樂','😊','做三個樣畀家長估：開心、攰、驚訝。跟住講下今日有咩事令你開心。','做三個表情給家長猜：開心、累、驚訝。然後說說今天有什麼事讓你開心。','Make three faces for a grown-up to guess: happy, tired and surprised. Then say one thing that made you happy today.'],
['time','早晚今明時分','🕐','望下屋企個鐘，家長話你知而家幾點；你講下朝早做過咩、夜晚想做咩。','看看家裡的鐘，家長告訴你現在幾點；你說說早上做過什麼、晚上想做什麼。','Look at a clock at home while a grown-up tells you the time. Say one thing you did this morning and one thing you would like to do tonight.'],
['shop','買賣錢店','🧺','喺屋企開一間小舖頭：擺五樣玩具或者食物盒，家長做客人，你逐樣講出名先賣畀佢。','在家裡開一間小店：擺五樣玩具或食物盒，家長做客人，你一樣一樣說出名字再賣給他。','Open a little shop at home with five toys or food boxes. A grown-up is the customer, and you name each thing before you sell it.'],
['size','大中小長短高低','📏','搵三樣屋企嘅嘢，由細到大排好，再由大到細排多次，逐樣講出名。','找三樣家裡的東西，從小到大排好，再從大到小排一次，一樣一樣說出名字。','Find three things at home. Line them up from smallest to biggest, then biggest to smallest, naming each one.'],
['direction','上下左右前後','🧭','家長攞住一隻公仔，你用「上面、下面、左邊、右邊」話佢知放喺枱嘅邊度。','家長拿著一個玩偶，你用「上面、下面、左邊、右邊」告訴他放在桌子的哪裡。','A grown-up holds a toy, and you use “on top, underneath, on the left, on the right” to tell them where to put it by the table.'],
['mountain','山石土沙田','🪨','用咕𠱸喺地下砌一座小山，公仔慢慢爬上山頂，再慢慢落返嚟。唔好爬傢俬呀。','用靠枕在地上做一座小山，玩偶慢慢爬上山頂，再慢慢下來。不要爬傢俱。','Make a small cushion mountain on the floor. A toy climbs slowly to the top and back down again. No climbing on furniture.'],
['warm','火熱','🧤','火唔可以掂。喺屋企搵三樣令你暖嘅嘢，好似毛氈、暖衫、咕𠱸，攬住坐一陣。','火不可以碰。在家裡找三樣讓你暖的東西，好像毛毯、暖衣服、靠枕，抱著坐一會兒。','Fire is never for touching. Find three things at home that keep you warm, like a blanket, warm clothes or a cushion, and snuggle up for a while.'],
['clean','洗牙面','🧼','認真洗一次手：搓手掌、手指罅同手背，唱完一首短歌先沖水，再自己抹乾。','認真洗一次手：搓手掌、手指之間和手背，唱完一首短歌再沖水，然後自己擦乾。','Wash your hands really well: palms, between the fingers and the backs. Sing a short song before you rinse, then dry them yourself.'],
['sleep','睡夢床','🛏️','瞓之前自己執好張床：枕頭放好、被拉直，再揀一隻公仔陪你，同佢講聲晚安。','睡之前自己收拾好床：枕頭放好、被子拉直，再選一個玩偶陪你，和它說一聲晚安。','Before bed, make your own bed: pillow in place, blanket straight. Choose one toy to keep you company and say good night to it.'],
['ask','問答聽說看請','💬','問家長三條問題，好似「你細個鍾意食咩」，靜靜聽晒先再問下一條。','問家長三個問題，好像「你小時候喜歡吃什麼」，安靜地聽完再問下一個。','Ask a grown-up three questions, like “What did you like to eat when you were little?” Listen to the whole answer before the next one.'],
['canada','加拿楓','🍁','喺屋企搵一樣紅色、一樣白色嘅嘢放埋一齊，再畫一塊楓葉放喺中間。','在家裡找一樣紅色、一樣白色的東西放在一起，再畫一片楓葉放在中間。','Find one red thing and one white thing at home, put them together, and draw a maple leaf to go in the middle.'],
['season','春夏秋冬天氣','🧥','去窗邊望下今日嘅天，講下係咩天氣，再揀一套啱今日出門著嘅衫出嚟。','到窗邊看看今天的天空，說說是什麼天氣，再選一套適合今天出門穿的衣服出來。','Look at today’s sky from the window, say what the weather is doing, then choose clothes that would be right for going out today.'],
['park','公園園','🛝','同家長去附近行一陣或者去公園，搵三樣綠色嘅嘢。太凍或者落大雪就喺屋企用咕𠱸砌一個小公園。','和家長去附近走一會兒或去公園，找三樣綠色的東西。太冷或下大雪就在家裡用靠枕做一個小公園。','Go for a short walk or to a park with a grown-up and find three green things. If it is too cold or snowing hard, build a little cushion park at home.']
];
/* 按 D 類別 g：[id, 類別樣式, 圖, 粵, 國, EN]。文字講「今日個字」，個字本身喺卡頂獨立顯示。 */
var CAT=[
['c-animal',/動物/,'🐾','用成身扮今日個字嗰隻動物食嘢同瞓覺嘅樣，家長估下你做緊邊樣。','用全身扮今天這個字那隻動物吃東西和睡覺的樣子，家長猜猜你在做哪一樣。','Act out today’s animal eating and sleeping, and let a grown-up guess which one you are doing.'],
['c-nature',/自然|天氣|草木|地形|水與|水火/,'🌿','去窗邊或者門口，搵一樣同今日個字有關嘅自然嘢，望足一分鐘，再講三樣你見到嘅嘢。','到窗邊或門口，找一樣和今天這個字有關的自然東西，看滿一分鐘，再說三樣你看到的東西。','At a window or the door, find something in nature that fits today’s character. Look for a whole minute, then say three things you noticed.'],
['c-body',/身體|感官/,'🖐️','閉埋眼，家長輕輕掂你一隻手或者膊頭，你講出係邊個部位。玩五次。','閉上眼睛，家長輕輕碰你一隻手或肩膀，你說出是哪個部位。玩五次。','Close your eyes. A grown-up gently touches your hand or shoulder, and you name the part. Play five times.'],
['c-action',/動作|行進|行走|移動/,'🏃','將今日個字嗰個動作慢慢做一次，再快快做一次，最後用最慢最慢嘅速度做多次。','把今天這個字那個動作慢慢做一次，再快快做一次，最後用最慢最慢的速度再做一次。','Do the action in today’s character slowly, then quickly, then as slowly as you possibly can.'],
['c-food',/食物|飲食|作物|農作/,'🥕','喺廚房搵一樣同今日個字有關嘅食物，講下佢係咩顏色、點樣食。搵唔到就畫出嚟。','在廚房找一樣和今天這個字有關的食物，說說它是什麼顏色、怎麼吃。找不到就畫出來。','Find a food in the kitchen that fits today’s character. Say its colour and how you eat it. If there is none, draw it.'],
['c-home',/家|物品|器物|建築|生活|場所/,'🧺','喺屋企搵一樣同今日個字有關嘅嘢，幫佢抹乾淨或者放返啱嘅位，再講下佢有咩用。','在家裡找一樣和今天這個字有關的東西，幫它擦乾淨或放回對的位子，再說說它有什麼用。','Find something at home that fits today’s character. Wipe it clean or put it back where it belongs, then say what it is for.'],
['c-learn',/學習|學校|知識|言語|文字/,'📖','用今日個字作一句說話，講畀家長聽；家長再用同一個字作另一句，輪流作三句。','用今天這個字作一句話，說給家長聽；家長再用這個字作另一句，輪流作三句。','Make up a sentence using today’s character and say it to a grown-up. They make one too — take turns for three sentences.'],
['c-feeling',/情緒|心思|態度|品德/,'💛','畫一個今日嘅心情樣，再講畀家長聽點解。家長都畫一個佢嘅。','畫一個今天的心情表情，再告訴家長為什麼。家長也畫一個他的。','Draw a face for how you feel today and tell a grown-up why. They draw one for themselves too.'],
['c-number',/數字|數量|時間|度量|單位|時序|空間/,'🥄','攞屋企嘅匙羹或者積木出嚟，逐樣點住排成一排，再逐樣收返入去。','拿家裡的湯匙或積木出來，一樣一樣點著排成一排，再一樣一樣收回去。','Take out spoons or blocks, touch each one as you line them up in a row, then put them away one by one.'],
['c-look',/顏色|形容|感覺|性質|光彩|狀態/,'👀','喺屋企搵兩樣嘢，一樣啱今日個字、一樣唔啱，講下點解。','在家裡找兩樣東西，一樣適合今天這個字、一樣不適合，說說為什麼。','Find two things at home: one that fits today’s character and one that does not. Say why.'],
['c-people',/人物|家人|親屬|人際|稱呼|族群/,'🫶','揀一位你掛住嘅人，畫一張圖或者錄一句說話畀佢，請家長幫你留起或者傳畀佢。','選一位你想念的人，畫一張圖或錄一句話給他，請家長幫你留著或傳給他。','Think of someone you miss. Draw them a picture or record a short message, and ask a grown-up to keep it or send it.'],
['c-make',/製作|工具|材料|織|加工|金屬|規格/,'✂️','用屋企嘅紙盒、紙或者積木，砌一樣新嘢出嚟，同佢改個名，再講下佢識做咩。','用家裡的紙盒、紙或積木，做一樣新的東西出來，給它改個名字，再說說它會做什麼。','Use a box, paper or blocks from home to make something new. Give it a name and say what it can do.'],
['c-shop',/買賣|錢|價值|利益|財物/,'🛒','幫家長寫或者畫一張買餸清單：畫三樣屋企就快用完嘅嘢。','幫家長寫或畫一張買菜清單：畫三樣家裡快用完的東西。','Help a grown-up with a shopping list: draw three things your home is nearly out of.'],
['c-word',/虛詞|事理|規則|程度|次序|意義|條件|否定/,'🗣️','同家長玩接龍講故事：你講一句要有今日個字，家長接一句，一齊講到五句為止。','和家長玩接龍說故事：你說一句要有今天這個字，家長接一句，一起說到五句為止。','Tell a story together, one sentence each. Your first sentence must use today’s character, and you keep going for five sentences.'],
['c-sound',/聲音|音樂|口與|口$/,'👂','靜靜坐一分鐘，聽下屋企入面同出面有咩聲，聽到一樣就舉一次手。','安靜地坐一分鐘，聽聽家裡和外面有什麼聲音，聽到一樣就舉一次手。','Sit quietly for one minute and listen to sounds inside and outside your home. Raise your hand each time you hear a new one.'],
['c-place',/方向|位置|方位|地方|關係/,'🗺️','家長收埋一隻公仔喺一個房間入面，用「熱啲、凍啲」提你，你慢慢搵出嚟。','家長把一個玩偶藏在一個房間裡，用「熱一點、冷一點」提醒你，你慢慢找出來。','A grown-up hides a toy in one room and gives you “warmer, colder” clues while you look for it slowly.']
];
/* 通用／入門（冇學過字都做到，文字唔靠個字）：[id, 圖, 粵, 國, EN] */
var UNI=[
['u-tidy','🧸','揀一個角落，將啲玩具逐樣放返原位，做完同家長擊掌。','選一個角落，把玩具一樣一樣放回原位，做完和家長擊掌。','Choose one corner and put the toys back where they belong, one by one. High-five a grown-up when you finish.'],
['u-window','🪟','去窗邊望一分鐘，講三樣你見到嘅嘢，再講一樣你聽到嘅聲。','到窗邊看一分鐘，說三樣你看到的東西，再說一樣你聽到的聲音。','Look out of the window for one minute. Say three things you can see and one sound you can hear.'],
['u-water','🥛','自己斟一杯水，慢慢飲晒，再將隻杯放返去洗碗盆。','自己倒一杯水，慢慢喝完，再把杯子放回水槽。','Pour yourself a cup of water, drink it slowly, then put the cup in the sink.'],
['u-plant','🪴','睇下屋企嘅植物要唔要水，家長睇住，輕輕淋少少。冇植物就畫一棵，貼喺雪櫃。','看看家裡的植物要不要水，家長看著，輕輕澆一點。沒有植物就畫一棵，貼在冰箱上。','Check whether a plant at home needs water and, with a grown-up watching, give it a little. No plant? Draw one for the fridge.'],
['u-dance','💃','家長拍手打拍子，你跟住跳；拍子停，你就要定住唔郁。玩五次。','家長拍手打拍子，你跟著跳；拍子停，你就要定住不動。玩五次。','A grown-up claps a beat and you dance to it. When the clapping stops, freeze. Play five times.'],
['u-story','🧦','攞一隻襪套住隻手做布偶，講一個短短嘅故事畀家長聽。','拿一隻襪子套在手上做布偶，說一個短短的故事給家長聽。','Put a sock on your hand to make a puppet, and tell a grown-up a short story.'],
['u-sort','🥄','幫手將乾淨嘅匙羹同叉分開，放返入啱嘅格。刀由家長處理。','幫忙把乾淨的湯匙和叉子分開，放回對的格子。刀由家長處理。','Help sort the clean spoons and forks into the right places. A grown-up looks after the knives.'],
['u-balance','🦩','扶住牆或者家長隻手，一隻腳企，慢慢讀到十。跟住換另一隻腳。','扶著牆或家長的手，一隻腳站，慢慢讀到十。然後換另一隻腳。','Holding a wall or a grown-up’s hand, stand on one foot and count slowly to ten. Then try the other foot.'],
['u-draw','🖍️','畫今日最開心嘅一件事，畫完指住幅圖講畀家長聽。','畫今天最開心的一件事，畫完指著圖告訴家長。','Draw the happiest thing that happened today, then point to your picture and tell a grown-up about it.'],
['u-hunt','🔍','喺屋企搵一樣軟嘅、一樣硬嘅、一樣滑嘅嘢，逐樣摸下再講出名。','在家裡找一樣軟的、一樣硬的、一樣滑的東西，一樣一樣摸摸再說出名字。','Find something soft, something hard and something smooth at home. Feel each one and say its name.'],
['u-blanket','🏕️','用毛氈同兩張椅砌一個小帳篷，入去同家長睇一本書。','用毛毯和兩張椅子做一個小帳篷，進去和家長看一本書。','Make a small tent from a blanket and two chairs, then read a book inside with a grown-up.'],
['u-help','🧹','問家長有咩可以幫手，做一樣細細嘅家務，好似抹枱或者將衫放入籃。','問家長有什麼可以幫忙，做一樣小小的家務，好像擦桌子或把衣服放進籃子。','Ask a grown-up what you can help with, and do one small job, like wiping the table or putting clothes in the basket.'],
['u-steps','🐾','扮一隻小動物，慢慢由房門行去廚房，家長估下你係邊隻。','扮一隻小動物，慢慢從房門走到廚房，家長猜猜你是哪一隻。','Pretend to be a small animal and walk slowly from your bedroom door to the kitchen while a grown-up guesses which one.'],
['u-colours','🌈','喺屋企搵紅、黃、藍各一樣嘢，排埋一齊，再逐樣講出名。','在家裡找紅、黃、藍各一樣東西，排在一起，再一樣一樣說出名字。','Find one red, one yellow and one blue thing at home. Line them up and name each one.'],
['u-breathe','🫧','同家長坐低，慢慢吸氣、慢慢呼氣，做五次，扮吹緊一個大泡泡。','和家長坐下，慢慢吸氣、慢慢呼氣，做五次，扮吹著一個大泡泡。','Sit with a grown-up and breathe in and out slowly five times, as if you are blowing a big bubble.'],
['u-tower','🧱','用積木或者紙盒砌一座塔，逐層點住，睇下砌到幾高先跌。','用積木或紙盒做一座塔，一層一層點著，看看做到多高才掉下來。','Build a tower from blocks or boxes, counting each layer, and see how tall it gets before it falls.'],
['u-sound','🥁','用屋企嘅膠盒同匙羹輕輕敲，家長敲幾多下，你跟住敲幾多下。','用家裡的塑膠盒和湯匙輕輕敲，家長敲幾下，你跟著敲幾下。','Tap a plastic box gently with a spoon. A grown-up taps some beats, and you tap the same ones back.'],
['u-photo','🖼️','搵一張屋企嘅相，講下相入面有邊個、喺邊度。唔記得就問家長。','找一張家裡的照片，說說照片裡有誰、在哪裡。不記得就問家長。','Find a family photo and say who is in it and where it was taken. If you do not remember, ask a grown-up.'],
['u-snack','🍌','同家長一齊預備一份小食：你負責洗生果或者擺碟，切嘢由家長做。','和家長一起準備一份點心：你負責洗水果或擺盤子，切東西由家長做。','Make a snack together: you wash the fruit or set out the plates, and a grown-up does any cutting.'],
['u-mirror','🪞','企喺鏡前面，家長做一個動作，你照住做返出嚟。玩五次再調轉。','站在鏡子前面，家長做一個動作，你照著做回來。玩五次再交換。','Stand in front of a mirror. A grown-up makes a movement and you copy it. Play five times, then swap.'],
['u-outside','🚶','同家長去屋企附近慢慢行一陣，沿途搵三樣你未留意過嘅嘢。太凍或者落大雪就喺屋企行一圈。','和家長去家附近慢慢走一會兒，沿路找三樣你沒有留意過的東西。太冷或下大雪就在家裡走一圈。','Take a slow walk near home with a grown-up and find three things you had never noticed. If it is too cold or snowing hard, walk a loop indoors instead.'],
['u-thanks','🌟','瞓之前或者食飯嗰陣，講三樣今日值得多謝嘅事，一人講一樣輪流嚟。','睡之前或吃飯的時候，說三樣今天值得謝謝的事，一人說一樣輪流來。','At bedtime or at a meal, take turns saying three things from today that you are thankful for.']
];
var UI={
 title:['今日親子小任務','今天的親子小任務','Today’s family mission'],
 off:['離開螢幕，同屋企人一齊做','離開螢幕，和家人一起做','Away from the screen, together'],
 word:['跟住呢個字','照著這個字','With this character'],
 listen:['聽任務','聽任務','Listen'],
 done:['我哋做完喇','我們做完了','We did it'],
 doneYes:['今日做完喇，好叻！','今天做完了，真棒！','Done for today — well done!'],
 full:['今日星星已經滿咗，任務照做得，不過今日唔會再有新星星。','今天的星星已經滿了，任務照樣可以做，不過今天不會再有新的星星。','Today’s stars are already full. You can still do the mission, but there are no new stars today.'],
 safe:['請家長陪住一齊做；唔使買新嘢，屋企或者附近有嘅就夠。','請家長陪著一起做；不用買新的東西，用家裡或附近有的就好。','Please do this together with a grown-up. You do not need to buy anything — use what is at home or nearby.']
};
function el(id){return document.getElementById(id)}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function zh(a){return cmn()?a[1]:a[0]}          /* a=[粵,國,EN] */
function T(a){var e=eb();if(e===2)return esc(a[2]);
 if(e===1)return esc(zh(a))+' <span style="font-size:12px;font-weight:400;color:var(--acc2)">· '+esc(a[2])+'</span>';
 return esc(zh(a))}
function todayK(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function dayNum(k){var p=String(k||'').split('-');
 return (p.length===3)?Math.floor(Date.UTC(+p[0],(+p[1])-1,+p[2])/86400000):NaN}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0)/4294967296}
function prof(){try{var P0=V2.getProfiles();if(!P0||!P0.profiles||!P0.profiles.length)return null;
 for(var i=0;i<P0.profiles.length;i++)if(P0.profiles[i].id===P0.current)return P0.profiles[i];
 return P0.profiles[0]}catch(e){return null}}
function save(){try{V2.saveProfiles()}catch(e){}}
function store(p){
 if(!p.ms308||typeof p.ms308!=='object'||Array.isArray(p.ms308))p.ms308={};
 var s=p.ms308;
 if(!Array.isArray(s.hist))s.hist=[];
 s.hist=s.hist.filter(function(h){return h&&typeof h.id==='string'&&isFinite(dayNum(h.d))}).slice(-40);
 return s;
}
function allMissions(){
 var out=[];
 SP.forEach(function(m){out.push({id:m[0],kind:'sp',chars:m[1],icon:m[2],t:[m[3],m[4],m[5]]})});
 CAT.forEach(function(m){out.push({id:m[0],kind:'cat',re:m[1],icon:m[2],t:[m[3],m[4],m[5]]})});
 UNI.forEach(function(m){out.push({id:m[0],kind:'uni',icon:m[1],t:[m[2],m[3],m[4]]})});
 return out;
}
var ALL=allMissions(), BYID={};
ALL.forEach(function(m){BYID[m.id]=m});
function learned(){
 var out=[],today=todayK();
 try{
  if(typeof D==='undefined'||typeof P==='undefined')return out;
  D.forEach(function(d){var q=P[d.c];
   if(q&&((q.seen||0)>0||(q.ok||0)>0||(q.bad||0)>0||(q.tr||0)>0))
    out.push({d:d,today:q.fd===today||q.wd===today})});
 }catch(e){}
 return out;
}
/* 一個任務一個候選（唔俾學得多字嘅類別靠數量贏）：合資格字入面有今日學嘅就先揀今日，
   再按雜湊定邊隻字；分數＝雜湊＋今日／指定字／類別加分。 */
function candidates(date,pid,learnt){
 var out=[];
 ALL.forEach(function(m){
  var pool=null;
  if(m.kind==='sp')pool=learnt.filter(function(x){return m.chars.indexOf(x.d.c)>=0});
  else if(m.kind==='cat')pool=learnt.filter(function(x){return m.re.test(String(x.d.g||''))});
  else pool=learnt;
  if(m.kind!=='uni'&&!pool.length)return;
  var pick=null;
  if(pool.length){
   var tod=pool.filter(function(x){return x.today});
   var from=tod.length?tod:pool;
   pick=from[Math.floor(hash(date+'|'+pid+'|'+m.id+'|c')*from.length)%from.length];
  }
  var score=hash(date+'|'+pid+'|'+m.id)
   +(pick&&pick.today?0.35:0)+(m.kind==='sp'?0.25:(m.kind==='cat'?0.12:0));
  out.push({m:m,c:pick?pick.d.c:'',today:!!(pick&&pick.today),score:score});
 });
 return out;
}
function choose(date,pid,learnt,hist){
 var cands=candidates(date,pid,learnt),dn=dayNum(date),i,j;
 var windows=[14,7,3,0];
 for(i=0;i<windows.length;i++){
  var w=windows[i],recent={};
  (hist||[]).forEach(function(h){var age=dn-dayNum(h.d);
   if(w&&age>0&&age<=w)recent[h.id]=1});
  var pool=cands.filter(function(x){return !recent[x.m.id]});
  if(pool.length){
   pool.sort(function(a,b){return b.score-a.score||(a.m.id<b.m.id?-1:1)});
   return pool[0];
  }
 }
 return cands[0]||null;
}
/* 今日任務：存咗就用存嗰個（同一日重開／學新字都唔變），未存先揀兼記入 hist。 */
function todays(){
 var p=prof();if(!p)return null;
 var s=store(p),date=todayK();
 if(s.d===date&&BYID[s.id])return {p:p,s:s,date:date,m:BYID[s.id],c:(typeof s.c==='string')?s.c:''};
 var got=choose(date,String(p.id||''),learned(),s.hist);
 if(!got)return null;
 s.d=date;s.id=got.m.id;s.c=got.c;delete s.done;
 s.hist=s.hist.filter(function(h){return h.d!==date});
 s.hist.push({d:date,id:got.m.id});s.hist=s.hist.slice(-40);
 save();
 return {p:p,s:s,date:date,m:got.m,c:got.c};
}
var sessionDone={}; /* 封頂完成只記喺今次開 App，唔落盤（見檔頭） */
function isDone(x){return !!(x.s.done||sessionDone[String(x.p.id)+'|'+x.date])}
function tileHTML(){
 var x=todays();if(!x)return '';
 var done=isDone(x),full=false;
 try{full=!!(window.AV259Full&&window.AV259Full())}catch(e){}
 var h='<div class="ms308-card'+(done?' ms308-done':'')+'">'
  +'<div class="ms308-head"><span class="ms308-icon">'+x.m.icon+'</span>'
  +'<span class="ms308-title">'+T(UI.title)+'</span>'
  +'<span class="ms308-badge">'+T(UI.off)+'</span></div>';
 if(x.c)h+='<p class="ms308-word">'+T(UI.word)+'：<span class="ms308-char">'+esc(x.c)+'</span></p>';
 h+='<p class="ms308-text">'+(eb()===2?esc(x.m.t[2]):esc(zh(x.m.t)))+'</p>';
 if(eb()===1)h+='<p class="ms308-en">'+esc(x.m.t[2])+'</p>';
 h+='<p class="ms308-safe">👪 '+T(UI.safe)+'</p>';
 if(done)h+='<p class="ms308-yes">✅ '+T(UI.doneYes)+'</p>'
   +(full&&!x.s.done?'<p class="ms308-safe">'+T(UI.full)+'</p>':'');
 else h+='<div class="ms308-row">'
  +'<button class="btn l" onclick="MS308.listen()">🔊 '+T(UI.listen)+'</button>'
  +'<button class="btn g" onclick="MS308.finish(this)">✅ '+T(UI.done)+'</button></div>'
  +(full?'<p class="ms308-safe">'+T(UI.full)+'</p>':'');
 return h+'</div>';
}
function render(){
 try{
  var chosen=null;try{chosen=sessionStorage.getItem('v2chosen')}catch(e){}
  if(!chosen){try{chosen=localStorage.getItem('v2chosen')}catch(e){}}
  if(!chosen)return; /* 未揀小朋友唔好先派任務俾預設檔案 */
  var anchor=el('v267tile')||el('due');if(!anchor||!anchor.parentNode)return;
  var t=el('ms308tile');
  if(!t){t=document.createElement('div');t.id='ms308tile';
   anchor.parentNode.insertBefore(t,anchor.nextSibling)}
  t.innerHTML=tileHTML();
 }catch(e){}
}
window.MS308={
 listen:function(){
  var x=todays();if(!x)return;
  try{
   if(eb()===2){if(typeof spk==='function')spk(x.m.t[2]+' '+UI.safe[2],'en')}
   else if(typeof say==='function')say(zh(x.m.t)+zh(UI.safe)); /* 中央朗讀跟 VM */
  }catch(e){}
 },
 finish:function(btn){
  var x=todays();if(!x||isDone(x))return;
  if(btn)btn.disabled=true; /* 防連撳：掣即刻停用，旗標／session 再擋一層 */
  var full=false;try{full=!!(window.AV259Full&&window.AV259Full())}catch(e){}
  if(full){
   /* 封頂：唔呼叫入賬（唔燒中央 token）、唔落完成旗標、冇假星；今次顯示完成，
      同一日重開仍然封頂攞唔到星，聽日新任務照常。 */
   sessionDone[String(x.p.id)+'|'+x.date]=1;
   try{if(window.AV259CapNotice)window.AV259CapNotice(false)}catch(e){}
   render();return;
  }
  var ok=false;
  try{ok=!!(window.AV259Earn&&window.AV259Earn('ms308:'+String(x.p.id)+':'+x.date)===true)}catch(e){}
  if(ok){x.s.done=1;save();try{if(typeof sfx==='function')sfx('ok')}catch(e){}}
  else sessionDone[String(x.p.id)+'|'+x.date]=1; /* 入賬唔到都唔好俾人連撳試；旗標照樣唔落 */
  render();
 },
 render:render,
 _test:{all:ALL,choose:choose,candidates:candidates,todays:todays,ui:UI,sp:SP,cat:CAT,uni:UNI}
};
/* 入口：包 draw（今日課堂磚之後先插；轉國語 togVM 都係行 draw） */
try{
 var _draw=window.draw;
 if(typeof _draw==='function'&&!_draw._ms308){
  var _w=function(){var r=_draw.apply(this,arguments);render();return r};
  _w._ms308=true;window.draw=_w;
 }
}catch(e){}
/* 轉 EB 唔一定重畫主頁：自己重畫張卡（唔出聲） */
try{
 var _t=window.togEB;
 if(typeof _t==='function'&&!_t._ms308){
  var _tw=function(){var r=_t.apply(this,arguments);
   try{if(el('ms308tile'))render()}catch(e){}
   return r};
  _tw._ms308=true;window.togEB=_tw;
 }
}catch(e){}
try{
 var st=document.createElement('style');
 st.textContent=
  '.ms308-card{background:linear-gradient(135deg,#e7f4df,#cde8c2);border:2px solid #9cc78d;'
 +'border-radius:18px;padding:14px 16px;margin:10px 0;box-shadow:0 3px 10px rgba(80,130,70,.18)}'
 +'.ms308-done{background:linear-gradient(135deg,#eef6ea,#dcecd4)}'
 +'.ms308-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}'
 +'.ms308-icon{font-size:26px;line-height:1}'
 +'.ms308-title{font-size:18px;font-weight:800}'
 +'.ms308-badge{background:#fff;color:#3d6b34;font-size:11px;font-weight:800;border-radius:999px;padding:2px 8px}'
 +'.ms308-word{margin:8px 0 0;font-size:15px;color:#4a5a44}'
 +'.ms308-char{font-size:30px;font-weight:900;color:#2e5a28;vertical-align:-4px}'
 +'.ms308-text{margin:6px 0 0;font-size:18px;line-height:1.6;font-weight:600}'
 +'.ms308-en{margin:4px 0 0;font-size:13px;line-height:1.5;color:var(--acc2)}'
 +'.ms308-safe{margin:8px 0 0;font-size:13px;line-height:1.5;color:#5d6b52}'
 +'.ms308-yes{margin:10px 0 0;font-size:16px;font-weight:800;color:#2e7d32}'
 +'.ms308-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}';
 document.head.appendChild(st);
}catch(e){}
render();
})();

/* ===== v3.18 白頁修復＋兜底（家長反映「今日任務 → 學新字 → 白頁面」） =====
   根源：V222 今日任務嘅新字掣係 inline onclick="open(i)"。Inline handler 嘅
   scope chain 係 element → document → window，所以裸 open 唔係 App 嘅
   window.open，而係 document.open()——一撳即刻清晒成份文件，變白頁。
   全 App 只有呢一處咁寫（主頁字格用 JS 派 onclick、今日課堂行 V26.openChar、
   今日一字寫明 window.open），所以其他入口全部正常。index 已改 window.open；
   呢度再加三層兜底，令舊快取 index 撞新外部檔、存檔爛咗、或者任何一步
   拋錯，都唔會白頁，永遠有返回：
   ① V222.plan 包一層：拋錯就刪走今日嗰份 plan 再生成過一次（唔郁歷史記錄），
      仍然唔得先出兜底頁；畫完將裸 open( 掣改返 window.open(，索引無效嘅掣移除。
   ② window.open 包一層：索引無效／原函式拋錯／畫完字卡唔見 → 兜底頁。
   ③ V267.start/next 拋錯或冇頁可見 → 兜底頁；再加輕量 watchdog：
      所有主頁面都俾隱藏（揀小朋友頁除外）就出兜底頁。 */
(function(){
'use strict';
var IDS=['home','detail','quiz','write','parent','stk','gm','zf','sj','hy','fm','nw','v2zone'];
function el(id){return document.getElementById(id)}
function eb318(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn318(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function T318(yue,cmn,en){if(eb318()===2)return en;var z=cmn318()?cmn:yue;
 return eb318()===1?z+' <span style="font-size:12px;font-weight:400;color:var(--acc2)">· '+en+'</span>':z}
function vis318(e){return !!(e&&!e.classList.contains('hide')&&e.style.display!=='none')}
function anyVis318(){for(var i=0;i<IDS.length;i++)if(vis318(el(IDS[i])))return true;return false}
function show318(id){
 try{if(typeof show==='function')show(id)}catch(e){}
 if(!vis318(el(id))){ /* show 本身壞咗就自己切換，唔好留白頁 */
  IDS.forEach(function(x){var e=el(x);if(e)e.classList.toggle('hide',x!==id)});
  var t=el(id);if(t)t.style.display='';
 }
 try{window.scrollTo(0,0)}catch(e){}
}
function fallback318(){
 try{
  var z=el('v2zone');
  if(!z){z=document.createElement('div');z.id='v2zone';document.body.appendChild(z)}
  z.innerHTML='<div class="bar"><button class="btn l" onclick="show(\'home\')">← '
   +T318('返回','返回','Back')+'</button></div>'
   +'<div class="story" style="text-align:center"><div style="font-size:48px">🌤️</div>'
   +'<p style="font-size:18px;font-weight:700">'
   +T318('呢一頁暫時開唔到，唔緊要！','這一頁暫時打不開，沒關係！','This page could not open just now — no problem!')
   +'</p><p class="sub">'
   +T318('撳下面返主頁，或者再試吓今日任務。','按下面回主頁，或者再試一次今天的任務。','Go back home below, or try today’s plan again.')
   +'</p><p><button class="btn g" onclick="show(\'home\')">🏠 '+T318('返主頁','回主頁','Back home')+'</button> '
   +(window.V222?'<button class="btn" onclick="V222.plan()">📋 '+T318('今日任務','今天的任務','Today’s plan')+'</button>':'')
   +'</p></div>';
  show318('v2zone');
 }catch(e){}
}
window.Z318={fallback:fallback318};
/* ① 今日任務 */
function dropTodayPlan318(){
 try{
  var ps=V2.getProfiles();if(!ps||!ps.profiles)return;
  var p=null,i;for(i=0;i<ps.profiles.length;i++)if(ps.profiles[i].id===ps.current)p=ps.profiles[i];
  p=p||ps.profiles[0];if(!p||!p.d222||!p.d222.days)return;
  var d=new Date(),k=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
  if(p.d222.days[k])delete p.d222.days[k].plan; /* 只刪今日 plan，學習歷史唔郁 */
  try{V2.saveProfiles()}catch(e){}
 }catch(e){}
}
function fixChips318(){
 try{
  var z=el('v2zone');if(!z)return;
  Array.prototype.forEach.call(z.querySelectorAll('button'),function(b){
   var a=b.getAttribute('onclick')||'';
   var m=a.match(/^(?:window\.)?open\((-?\d+)\)$/);if(!m)return;
   var i=+m[1];
   if(typeof D==='undefined'||!D[i]){if(b.parentNode)b.parentNode.removeChild(b);return}
   b.setAttribute('onclick','window.open('+i+')'); /* 舊快取 index 嘅裸 open( 都救得返 */
  });
 }catch(e){}
}
try{
 if(window.V222&&typeof V222.plan==='function'&&!V222.plan._v318){
  var _plan318=V222.plan;
  var _pw318=function(){
   try{_plan318.apply(this,arguments)}
   catch(e){
    dropTodayPlan318();
    try{_plan318.apply(this,arguments)}catch(e2){fallback318();return}
   }
   fixChips318();
   var z=el('v2zone');
   if(!vis318(z)||!(z.textContent||'').replace(/\s/g,''))fallback318();
  };
  _pw318._v318=true;V222.plan=_pw318;
 }
}catch(e){}
/* ② 字卡 */
try{
 if(typeof window.open==='function'&&!window.open._v318){
  var _open318=window.open;
  var _ow318=function(i){
   if(typeof D==='undefined'||typeof i!=='number'||!isFinite(i)||!D[i]){fallback318();return}
   var r;
   try{r=_open318.apply(this,arguments)}catch(e){fallback318();return}
   if(!vis318(el('detail'))){
    var dc=el('dc');
    if(dc&&(dc.textContent||'').replace(/\s/g,''))show318('detail');else fallback318();
   }
   return r;
  };
  _ow318._v318=true;window.open=_ow318;
 }
}catch(e){}
/* ③ 今日課堂＋watchdog */
try{
 if(window.V267){
  ['start','next'].forEach(function(k){
   var f=V267[k];
   if(typeof f==='function'&&!f._v318){
    var w=function(){
     var r;try{r=f.apply(this,arguments)}catch(e){fallback318();return}
     if(!anyVis318())fallback318();
     return r;
    };
    w._v318=true;V267[k]=w;
   }
  });
 }
}catch(e){}
try{
 setInterval(function(){
  try{
   if(!document.body||document.body.classList.contains('i310-playing'))return;
   var st=el('v2start');
   if(st&&st.style.display!=='none')return; /* 揀小朋友頁開緊，唔好插手 */
   if(!anyVis318())fallback318();
  }catch(e){}
 },700);
}catch(e){}
})();
