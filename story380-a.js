var STORY380_A=[
{
 id:'scarf',
 places:['snow','park','school','forest','rink','train','chinatown','festival'],
 end:'promise',
 problem:[
  '{F}摸一摸頸，細細聲講：「我條紅色圍巾唔見咗！」{H}即刻話：「唔使驚，我哋一齊慢慢搵。」',
  '{F}摸一摸脖子，小聲說：「我的紅色圍巾不見了！」{H}馬上說：「別怕，我們一起慢慢找。」',
  '{F} touched a bare neck and whispered, “My red scarf is lost!” {H} said at once, “Do not worry. We will look for it together, slowly and carefully.”'],
 goal:[
  '{W}停低諗一諗：條圍巾係紅色、長長地，又軟綿綿。{W}決定唔亂跑，沿住剛才行過嘅地方一步一步搵。',
  '{W}停下來想一想：圍巾是紅色的，長長的，又軟綿綿的。{W}決定不亂跑，沿著剛才走過的地方一步一步找。',
  '{W} stopped to think. The scarf was red, long and soft. {W} decided not to rush, but to search step by step along the way back.'],
 clueLead:[
  '{W}仔細周圍望，見到{C}。{H}話：「線索可能就喺附近，我哋睇清楚啲。」',
  '{W}仔細向四周看，看見{C}。{H}說：「線索可能就在附近，我們看清楚一點。」',
  '{W} looked around carefully and spotted {C}. {H} said, “A clue may be nearby. Let us look closely.”'],
 attempt:[
  '{W}跟住線索慢慢行，睇下每個角落。紅色圍巾仲未出現，不過{W}已經知應該向邊邊搵。',
  '{W}跟著線索慢慢走，看一看每一個角落。紅色圍巾還沒有出現，不過{W}已經知道應該向哪一邊找。',
  '{W} followed the clue slowly and checked every corner. The red scarf had not appeared yet, but {W} now knew which way to search.'],
 difficulty:[
  '前面有兩邊可以搵，{W}一時唔知先睇邊邊好。{F}輕輕講：「我哋停一停，諗清楚先。」',
  '前面有兩邊可以找，{W}一時不知道先看哪一邊好。{F}輕輕說：「我們停一停，想清楚再走。」',
  'Then there were two sides to search, and {W} did not know which side to check first. {F} said gently, “Let us stop and think first.”'],
 help:[
  '{F}決定{A}，幫{u}留意周圍嘅小記號。好快，{W}就知邊一邊最值得再睇清楚。',
  '{F}決定{A}，幫助{u}留意四周的小記號。很快，{W}就知道哪一邊最值得再看清楚。',
  '{F} decided to {A} and help {u} notice the little signs all around. Soon {W} knew which side to check most carefully.'],
 success:[
  '一步一步搵落去，{W}終於喺一角見到條紅色圍巾，安安靜靜咁瞓喺度！{F}輕輕拍乾淨佢，再開心咁戴返好。',
  '一步一步找下去，{W}終於在一個角落看見紅色圍巾，安安靜靜地躺在那裡！{F}輕輕拍乾淨它，再開心地重新戴好。',
  'Step by step, {W} at last found the red scarf lying quietly in a corner! {F} patted it clean and happily put it on again.'],
 reflect:[
  '{H}望住{F}頸上面嘅紅色圍巾，笑住講：「唔亂跑、慢慢諗，真係搵得返。」{W}記住，離開之前要睇清楚自己嘅嘢。',
  '{H}看著{F}脖子上的紅色圍巾，笑著說：「不亂跑、慢慢想，真的找得回來。」{W}記住，離開之前要看清楚自己的東西。',
  '{H} looked at the red scarf around {F} and smiled. “We did not rush, and we thought carefully, so we found it.” {W} remembered to check everything before leaving.'],
 ending:[
  '{F}戴好紅色圍巾，同{H}約定：「下次我哋互相提一提，唔好漏低嘢！」{W}笑住點頭，心入面暖笠笠。',
  '{F}戴好紅色圍巾，和{H}約定：「下次我們互相提醒，不要漏下東西！」{W}笑著點頭，心裡暖暖的。',
  'With the red scarf safely on again, {F} made a promise with {H}. “Next time, we will remind each other not to leave anything behind!” {W} nodded with warm, happy hearts.'],
 choices:{
  clue:[
   {id:'thread',label:['睇下紅色線頭','看紅色線頭','Check the red thread'],
    text:[
     '{W}先睇下附近一條細細嘅紅色線頭。線頭同圍巾一樣係紅色，好似話俾{u}知，圍巾曾經經過呢度。',
     '{W}先看附近一條細細的紅色線頭。線頭和圍巾一樣是紅色的，好像告訴{u}，圍巾曾經經過這裡。',
     '{W} checked a tiny red thread nearby first. It was the same red as the scarf, as if it were telling {u} that the scarf had passed this way.'],
    img:'a_scarf'},
   {id:'photo',label:['睇下剛才嘅相','看剛才的照片','Check the photo'],
    text:[
     '{F}攞出剛才影嘅相俾{H}睇。相入面紅色圍巾仲喺{F}身上，所以圍巾係影完相之後先跌低嘅。',
     '{F}拿出剛才拍的照片給{H}看。照片裡紅色圍巾還在{F}身上，所以圍巾是拍完照片之後才掉下的。',
     '{F} showed {H} the photo from earlier. In the photo, the red scarf was still on {F}, so it must have fallen after the photo was taken.'],
    img:'e_photo'}
  ],
  method:[
   {id:'retrace',label:['沿住原路慢慢搵','沿原路慢慢找','Retrace the steps'],
    text:[
     '{W}決定沿住原路慢慢行返轉頭，每行幾步就停低睇一睇，唔放過任何一個角落。',
     '{W}決定沿著原路慢慢走回去，每走幾步就停下來看一看，不放過任何一個角落。',
     '{W} decided to walk back along the same way, stopping every few steps to look and not missing a single corner.'],
    img:'a_scarf'},
   {id:'together',label:['一個睇左邊，一個睇右邊','一個看左邊，一個看右邊','Look left and right together'],
    text:[
     '{H}同{F}約好一齊慢慢行，一個仔細睇左邊，一個仔細睇右邊，見到紅色嘢就即刻出聲。',
     '{H}和{F}約好一起慢慢走，一個仔細看左邊，一個仔細看右邊，看見紅色的東西就馬上出聲。',
     '{H} and {F} agreed to walk slowly together. One looked carefully to the left, the other to the right, and either would call out at anything red.'],
    img:'e_promise'}
  ],
  celebrate:[
   {id:'photo',label:['同紅色圍巾影相','和紅色圍巾拍照','Take a photo with the scarf'],
    text:[
     '{W}企埋一齊影咗一張相，{F}頸上面嘅紅色圍巾特別搶眼。呢張相記住咗{W}一齊努力嘅一日。',
     '{W}站在一起拍了一張照片，{F}脖子上的紅色圍巾特別搶眼。這張照片記住了{W}一起努力的一天。',
     '{W} stood together for a photo, and the red scarf on {F} shone brightly. The photo remembered the day {W} had worked together.'],
    img:'e_photo'},
   {id:'snack',label:['坐低分享小食','坐下分享小吃','Share a little snack'],
    text:[
     '{W}坐低分享小食，{F}戴住紅色圍巾，暖笠笠咁笑。搵完嘢之後一齊休息，特別舒服。',
     '{W}坐下分享小吃，{F}戴著紅色圍巾，暖暖地笑。找完東西之後一起休息，特別舒服。',
     '{W} sat down to share a little snack. {F} smiled warmly in the red scarf, and resting together after the search felt especially good.'],
    img:'e_picnic'}
  ]
 }
},
{
 id:'paint',
 places:['home','school','park','farm','lake','chinatown'],
 end:'photo',
 problem:[
  '{H}攞出水彩同大大張畫紙，話：「我哋畫一幅大畫啦！」不過張紙白雪雪，{W}一時唔知由邊度開始。',
  '{H}拿出水彩和大大的畫紙，說：「我們畫一幅大畫吧！」不過紙是雪白的，{W}一時不知道從哪裡開始。',
  '{H} took out paints and a great big sheet of paper. “Let us paint a big picture!” But the paper was snowy white, and {W} did not know where to begin.'],
 goal:[
  '{W}決定畫低{L}，每人加入自己最鍾意嘅部分。畫完之後，{W}要將幅畫俾大家睇。',
  '{W}決定畫下{L}，每人加入自己最喜歡的部分。畫完之後，{W}要把這幅畫給大家看。',
  '{W} decided to paint {L}, with everyone adding a favourite part. When it was finished, {W} would show the picture to everyone.'],
 clueLead:[
  '{W}周圍望，見到{C}，眼睛即刻一亮。{F}話：「呢個一定要畫入畫入面！」',
  '{W}向四周看，看見{C}，眼睛馬上一亮。{F}說：「這個一定要畫進畫裡！」',
  '{W} looked around and spotted {C}. That was just the idea! {F} said, “That must go in our picture!”'],
 attempt:[
  '{W}先輕輕畫低大大嘅形狀，再慢慢填顏色。幅畫開始有樣睇喇，不過仲有好多白色地方。',
  '{W}先輕輕畫下大大的形狀，再慢慢填顏色。這幅畫開始有模樣了，不過還有很多白色的地方。',
  '{W} drew the big shapes lightly first, then slowly filled in the colours. The picture was beginning to appear, but there was still lots of white paper.'],
 difficulty:[
  '畫到一半，張紙嘅一角慢慢捲起，顏色都差少少畫出界。{H}停低支筆，話：「我哋慢慢嚟，唔使急。」',
  '畫到一半，紙的一角慢慢捲起來，顏色也差一點畫出界。{H}停下畫筆，說：「我們慢慢來，不用急。」',
  'Halfway through, one corner of the paper slowly curled up, and the paint nearly went over the edge. {H} stopped and said, “Slowly does it. There is no need to hurry.”'],
 help:[
  '{F}決定{A}，幫{u}諗到辦法：用顏色盒輕輕壓住紙角。張紙平返，{W}又可以安心畫落去。',
  '{F}決定{A}，幫助{u}想到辦法：用顏料盒輕輕壓住紙角。紙又平了，{W}又可以安心畫下去。',
  '{F} decided to {A} and help {u} find a way: the paint box could gently hold the corner down. The paper lay flat again, and {W} could paint on happily.'],
 success:[
  '最後一筆顏色落喺紙上面，幅大畫完成喇！畫入面有{L}，仲有{C}，同{W}親眼見到嘅一樣咁靚。',
  '最後一筆顏色落在紙上，這幅大畫完成了！畫裡有{L}，還有{C}，和{W}親眼看見的一樣美。',
  'The last brush of colour touched the paper, and the big picture was finished! It showed {L} and {C}, just as lovely as what {W} had seen.'],
 reflect:[
  '幅畫乾咗之後，{W}企後少少慢慢欣賞。由一張白紙變成彩色大畫，全靠{W}仔細睇、同心合作。',
  '畫乾了之後，{W}站後一點慢慢欣賞。由一張白紙變成彩色大畫，全靠{W}仔細看、同心合作。',
  'When the picture was dry, {W} stood back to admire it. A white sheet had become a colourful big picture because {W} had looked carefully and worked together.'],
 ending:[
  '{W}企喺完成咗嘅大畫前面影咗一張相，大家都笑得好開心。{H}話：「呢幅係我哋一齊畫嘅！」',
  '{W}站在完成的大畫前面拍了一張照片，大家都笑得很開心。{H}說：「這幅是我們一起畫的！」',
  '{W} stood in front of the finished big picture for a photo, and everyone was smiling. {H} said, “We painted this together!”'],
 choices:{
  clue:[
   {id:'colours',label:['先睇清楚顏色','先看清楚顏色','Look at the colours first'],
    text:[
     '{W}先仔細睇{C}嘅顏色，一隻一隻講出嚟，再喺顏色盒入面搵返一樣嘅顏色。',
     '{W}先仔細看{C}的顏色，一種一種說出來，再在顏料盒裡找出一樣的顏色。',
     '{W} looked carefully at the colours of {C} first, named them one by one, and found the same colours in the paint box.'],
    img:'a_paint'},
   {id:'shapes',label:['影張相睇形狀','拍照片看形狀','Take a photo of the shapes'],
    text:[
     '{W}影咗一張相，慢慢睇相入面大大細細嘅形狀。邊度高、邊度低，{W}都睇得清清楚楚。',
     '{W}拍了一張照片，慢慢看照片裡大大小小的形狀。哪裡高、哪裡低，{W}都看得清清楚楚。',
     '{W} took a photo and studied the big and little shapes in it. What was tall and what was low became clear to {u}.'],
    img:'e_photo'}
  ],
  method:[
   {id:'bigfirst',label:['先畫大地方','先畫大地方','Paint the big parts first'],
    text:[
     '{W}決定先畫晒大大嘅地方，最後先加上細細嘅花紋同小記號，幅畫就唔會亂。',
     '{W}決定先畫完大大的地方，最後才加上細細的花紋和小記號，這幅畫就不會亂。',
     '{W} decided to paint all the big parts first and add the tiny patterns and little marks at the end, so the picture would stay neat.'],
    img:'a_paint'},
   {id:'twosides',label:['一人畫一邊','一人畫一邊','Paint one side each'],
    text:[
     '{H}同{F}約好一人畫一邊，畫到中間先一齊完成最重要嘅部分，兩邊嘅顏色要夾得啱啱好。',
     '{H}和{F}約好一人畫一邊，畫到中間才一起完成最重要的部分，兩邊的顏色要配得剛剛好。',
     '{H} and {F} agreed to paint one side each, then meet in the middle for the most important part, making sure the colours matched just right.'],
    img:'e_promise'}
  ],
  celebrate:[
   {id:'photo',label:['同幅畫影相','和這幅畫拍照','Take a photo with the picture'],
    text:[
     '{W}小心咁企喺完成咗嘅大畫旁邊影相，唔掂到未乾透嘅顏色。相入面每個人都笑得好自豪。',
     '{W}小心地站在完成的大畫旁邊拍照，不碰到未乾透的顏色。照片裡每個人都笑得很自豪。',
     '{W} stood carefully beside the finished big picture for a photo, without touching the paint. Everyone in the photo smiled proudly.'],
    img:'e_photo'},
   {id:'snack',label:['等畫乾時分享小食','等畫乾時分享小吃','Share a snack while it dries'],
    text:[
     '幅畫慢慢乾緊嗰陣，{W}坐喺旁邊分享小食，一邊食一邊講自己最鍾意畫入面邊個部分。',
     '畫慢慢乾的時候，{W}坐在旁邊分享小吃，一邊吃一邊說自己最喜歡畫裡哪一個部分。',
     'While the picture slowly dried, {W} sat nearby and shared a snack, telling each other about favourite parts of the painting.'],
    img:'e_picnic'}
  ]
 }
},
{
 id:'book',
 places:['library','home','school','train','park'],
 end:'story',
 problem:[
  '{F}帶嚟一本書，封面冇書名，只有好多金色星星。{F}細細聲講：「呢本書入面有個小秘密。」',
  '{F}帶來一本書，封面沒有書名，只有好多金色星星。{F}小聲說：「這本書裡有一個小秘密。」',
  '{F} had brought a book with no title on the cover, only lots of golden stars. {F} whispered, “There is a little secret inside this book.”'],
 goal:[
  '{W}決定輕輕打開本書，慢慢睇、細細聲讀，一頁一頁搵出個小秘密，唔整皺任何一頁。',
  '{W}決定輕輕打開這本書，慢慢看、小聲讀，一頁一頁找出那個小秘密，不弄皺任何一頁。',
  '{W} decided to open the book gently, look slowly and read in soft voices, page by page, to find the little secret without wrinkling a single page.'],
 clueLead:[
  '{W}望一望{C}，坐得舒舒服服，輕輕打開本書。書一打開，金色星星就慢慢升起，靜靜咁圍住書頁。',
  '{W}看一看{C}，坐得舒舒服服，輕輕打開這本書。書一打開，金色星星就慢慢升起，靜靜地圍著書頁。',
  '{W} looked at {C}, sat down comfortably, and opened the book gently. As soon as it opened, golden stars rose slowly and circled the pages quietly.'],
 attempt:[
  '{W}細細聲讀頭幾頁，星星帶{u}睇書入面好遠好遠嘅大山同湖水。故事越嚟越有趣。',
  '{W}小聲讀頭幾頁，星星帶{u}看書裡好遠好遠的大山和湖水。故事越來越有趣。',
  '{W} read the first pages in soft voices, and the stars showed {u} mountains and lakes far, far away inside the book. The story grew more and more interesting.'],
 difficulty:[
  '去到最後一頁，幅圖淡到幾乎睇唔到，故事嘅結尾好似匿埋咗。星星靜靜咁等，冇催{u}。',
  '到了最後一頁，圖淡得幾乎看不見，故事的結尾好像藏起來了。星星靜靜地等，沒有催{u}。',
  'On the last page, the picture was so pale it could hardly be seen, and the end of the story seemed to be hiding. The stars waited quietly and did not hurry {u}.'],
 help:[
  '{F}決定{A}，幫{u}留意書頁嘅每一角。好快，{W}就見到角落有一粒細細嘅銀色星星。',
  '{F}決定{A}，幫助{u}留意書頁的每一角。很快，{W}就看見角落有一顆細細的銀色星星。',
  '{F} decided to {A} and help {u} check every corner of the page. Soon {W} spotted a tiny silver star in one corner.'],
 success:[
  '最後一頁嘅圖慢慢清楚起嚟，故事終於完整喇！金色星星輕輕轉咗一個圈，一粒一粒返入書頁入面。',
  '最後一頁的圖慢慢清楚起來，故事終於完整了！金色星星輕輕轉了一個圈，一顆一顆回到書頁裡。',
  'The picture on the last page slowly became clear, and the story was complete at last! The golden stars turned in one gentle circle and went back into the pages, one by one.'],
 reflect:[
  '{W}輕輕合埋本書，星星安安靜靜咁瞓返喺書頁入面。{H}細細聲講：「慢慢讀，先會睇到小秘密。」',
  '{W}輕輕合上這本書，星星安安靜靜地睡回書頁裡。{H}小聲說：「慢慢讀，才會看見小秘密。」',
  '{W} closed the book gently, with the stars sleeping quietly inside the pages again. {H} whispered, “Reading slowly is how we found the little secret.”'],
 ending:[
  '{F}細細聲講返故事最溫暖嘅部分，{H}靜靜咁聽，心入面暖笠笠。本書合埋咗，{W}仲笑緊。',
  '{F}小聲說回故事最溫暖的部分，{H}靜靜地聽，心裡暖暖的。書合上了，{W}還在笑。',
  '{F} softly told the warmest part of the story again, and {H} listened quietly with a happy heart. The book was closed, and {W} were still smiling.'],
 choices:{
  clue:[
   {id:'bookmark',label:['先睇金色書籤','先看金色書籤','Check the golden bookmark'],
    text:[
     '{W}先睇下書入面嘅金色書籤。書籤指住第一頁，好似叫{u}由故事嘅開頭慢慢讀起。',
     '{W}先看書裡的金色書籤。書籤指著第一頁，好像叫{u}由故事的開頭慢慢讀起。',
     '{W} checked the golden bookmark inside the book first. It pointed to the first page, as if asking {u} to read slowly from the very beginning.'],
    img:'a_book'},
   {id:'star',label:['跟住最光嘅星星','跟著最亮的星星','Follow the brightest star'],
    text:[
     '{W}跟住最光嗰粒金色星星望。星星停喺一幅圖上面，提{u}先睇清楚圖入面嘅小記號。',
     '{W}跟著最亮的那顆金色星星看。星星停在一幅圖上面，提醒{u}先看清楚圖裡的小記號。',
     '{W} followed the brightest golden star closely. It stopped above a picture, reminding {u} to look closely at the little marks in it.'],
    img:'e_stars'}
  ],
  method:[
   {id:'whisper',label:['細細聲一齊讀','小聲一起讀','Read softly together'],
    text:[
     '{W}輕輕揭到最後一頁，細細聲一齊讀最後一句，一個字一個字慢慢嚟，連角落嘅小記號都唔放過。金色星星靜靜咁圍住書頁。',
     '{W}輕輕翻到最後一頁，小聲一起讀最後一句，一個字一個字慢慢來，連角落的小記號也不放過。金色星星靜靜地圍著書頁。',
     '{W} turned gently to the last page and read the last sentence softly together, one word at a time, not missing even the little mark in the corner. The golden stars circled the page quietly.'],
    img:'a_book'},
   {id:'pictures',label:['跟住星星睇圖','跟著星星看圖','Follow the stars through the pictures'],
    text:[
     '{W}輕輕翻開書頁，跟住由書頁升起嘅金色星星，由第一幅圖慢慢睇到最後一幅，記住每幅圖發生過咩事。',
     '{W}輕輕翻開書頁，跟著由書頁升起的金色星星，由第一幅圖慢慢看到最後一幅，記住每幅圖發生過什麼事。',
     '{W} turned the pages gently and followed the golden stars rising from them, from the first picture slowly to the last, remembering what had happened in every one.'],
    img:'e_stars'}
  ],
  celebrate:[
   {id:'retell',label:['細細聲講最鍾意嘅部分','小聲說最喜歡的部分','Tell the favourite part softly'],
    text:[
     '{W}輪流細細聲講自己最鍾意嘅部分，一個講大山，一個講星星，聲音輕輕，笑容大大。',
     '{W}輪流小聲說自己最喜歡的部分，一個說大山，一個說星星，聲音輕輕，笑容大大。',
     '{W} took turns softly telling about favourite parts — one told about the mountains, the other about the stars — with quiet voices and big smiles.'],
    img:'e_story'},
   {id:'again',label:['約定再一齊讀書','約定再一起讀書','Promise to read together again'],
    text:[
     '{F}同{H}細細聲約定，下次再帶一本書一齊慢慢讀。{W}輕輕點頭，好似已經聽到新故事嘅開頭。',
     '{F}和{H}小聲約定，下次再帶一本書一起慢慢讀。{W}輕輕點頭，好像已經聽到新故事的開頭。',
     '{F} and {H} quietly promised to bring another book next time and read it slowly together. {W} nodded gently, as if a new story was already beginning.'],
    img:'e_promise'}
  ]
 }
},
{
 id:'music',
 places:['park','festival','chinatown','school','home','farm','lake'],
 end:'dance',
 problem:[
  '{F}帶嚟一個細細嘅音樂盒，輕輕打開佢。音樂盒唱咗幾粒音，突然停低咗，首歌未唱完。',
  '{F}帶來一個細細的音樂盒，輕輕打開它。音樂盒唱了幾個音，突然停下來，歌還沒有唱完。',
  '{F} had brought a little music box and opened it gently. The music box sang a few notes, then stopped. The tune was not finished.'],
 goal:[
  '{W}決定唔搖唔拍個音樂盒，只係慢慢睇、輕輕試，聽晒成首歌。{H}話：「我哋對佢溫柔啲。」',
  '{W}決定不搖不拍音樂盒，只是慢慢看、輕輕試，聽完整首歌。{H}說：「我們對它溫柔一點。」',
  '{W} decided not to shake or tap the music box, but to look slowly and try gently until the whole tune could be heard. {H} said, “We will be gentle with it.”'],
 clueLead:[
  '{W}望一望{C}，坐得舒舒服服，仔細睇個音樂盒。盒邊有一條細細嘅鑰匙，盒入面仲有一張畫住音符嘅小卡。',
  '{W}看一看{C}，坐得舒舒服服，仔細看音樂盒。盒邊有一把細細的鑰匙，盒裡還有一張畫著音符的小卡。',
  '{W} looked at {C}, sat down comfortably, and looked at the music box carefully. There was a little key on its side and a small card with musical notes inside.'],
 attempt:[
  '{W}再輕輕打開音樂盒，細心聽每一粒音。首歌又喺同一個地方停低，{W}記住咗邊粒音唔見咗。',
  '{W}再輕輕打開音樂盒，細心聽每一個音。歌又在同一個地方停下來，{W}記住了哪一個音不見了。',
  '{W} opened the music box gently again and listened to every note. The tune stopped in the same place, and {W} remembered which note was missing.'],
 difficulty:[
  '條細細嘅鑰匙有少少緊，{W}唔敢用力扭。{F}輕輕講：「慢慢嚟，音樂唔鍾意人催佢。」',
  '細細的鑰匙有一點緊，{W}不敢用力轉。{F}輕輕說：「慢慢來，音樂不喜歡別人催它。」',
  'The little key felt a bit stiff, and {W} did not dare to force it. {F} said gently, “Slowly. Music does not like to be hurried.”'],
 help:[
  '{F}決定{A}，幫{u}留意鑰匙同音符小卡。好快，{W}就明點樣慢慢嚟，先唔會整親個音樂盒。',
  '{F}決定{A}，幫助{u}留意鑰匙和音符小卡。很快，{W}就明白怎樣慢慢來，才不會弄壞音樂盒。',
  '{F} decided to {A} and help {u} study the key and the note card. Soon {W} understood how to go slowly without hurting the music box.'],
 success:[
  '音樂盒終於唱晒成首歌，一粒音都冇少！{W}跟住輕輕哼，音樂盒嘅聲音同{W}嘅聲音夾得啱啱好。',
  '音樂盒終於唱完整首歌，一個音都沒有少！{W}跟著輕輕哼，音樂盒的聲音和{W}的聲音配得剛剛好。',
  'At last the music box sang the whole tune, without missing a single note! {W} hummed along softly, and the soft humming matched the music box just right.'],
 reflect:[
  '首歌唱完，{W}輕輕合埋音樂盒。{H}笑住講：「溫柔啲、慢慢嚟，音樂就會返嚟。」首歌仲留喺{W}心入面。',
  '歌唱完了，{W}輕輕合上音樂盒。{H}笑著說：「溫柔一點、慢慢來，音樂就會回來。」這首歌還留在{W}心裡。',
  'When the tune ended, {W} closed the music box gently. {H} smiled. “Be gentle and go slowly, and the music comes back.” The tune stayed close in every heart.'],
 ending:[
  '最後，{W}輕輕哼住首歌，跟住拍子一齊跳舞，轉呀轉，笑呀笑。呢首歌，{W}永遠都記得。',
  '最後，{W}輕輕哼著這首歌，跟著拍子一起跳舞，轉呀轉，笑呀笑。這首歌，{W}永遠都記得。',
  '{W} hummed the tune softly and danced together to its gentle beat, turning and laughing. It was a tune to remember always.'],
 choices:{
  clue:[
   {id:'key',label:['先睇細細嘅鑰匙','先看細細的鑰匙','Check the little key first'],
    text:[
     '{W}先仔細睇盒邊條細細嘅鑰匙。鑰匙只扭咗一半，好似未儲夠力唱晒成首歌。',
     '{W}先仔細看盒邊細細的鑰匙。鑰匙只轉了一半，好像還沒有儲夠力氣唱完整首歌。',
     '{W} looked carefully at the little key on the side first. It had only been turned halfway, as if it had not saved up enough strength for the whole tune.'],
    img:'a_key'},
   {id:'card',label:['先睇音符小卡','先看音符小卡','Check the note card first'],
    text:[
     '{W}先睇盒入面張音符小卡，一粒一粒音慢慢數，搵到首歌停低嗰個位置。',
     '{W}先看盒裡的音符小卡，一個一個音慢慢數，找到歌停下來的那個位置。',
     '{W} looked at the note card inside first, counting the notes slowly one by one until the place was found where the tune stopped.'],
    img:'a_music'}
  ],
  method:[
   {id:'wind',label:['慢慢扭鑰匙','慢慢轉鑰匙','Wind the key slowly'],
    text:[
     '盒邊有一條細細嘅鑰匙。{W}決定慢慢扭佢，扭少少就停一停聽下，唔用力，唔心急。',
     '盒邊有一把小小的鑰匙。{W}決定慢慢轉它，轉一點就停一停聽一聽，不用力，不心急。',
     'There was a little key on the side of the box. {W} decided to wind it slowly, turning it a tiny bit, then stopping to listen — never forcing it, never hurrying.'],
    img:'a_key'},
   {id:'sing',label:['跟住小卡唱返啲音','跟著小卡唱回那些音','Sing the notes from the card'],
    text:[
     '盒入面有一張音符小卡。{W}決定跟住小卡，輕輕唱出唔見咗嗰幾粒音，再慢慢打開音樂盒，等首歌接落去。',
     '盒裡有一張音符小卡。{W}決定跟著小卡，輕輕唱出不見了的那幾個音，再慢慢打開音樂盒，讓歌接下去。',
     'Inside the box was a small note card. {W} decided to follow it and softly sing the missing notes, then open the music box slowly so the tune could carry on.'],
    img:'a_music'}
  ],
  celebrate:[
   {id:'dance',label:['跟住音樂跳舞','跟著音樂跳舞','Dance to the music'],
    text:[
     '音樂盒再唱起嗰陣，{W}跟住拍子輕輕跳舞，轉一個細細嘅圈，又拍一拍手。',
     '音樂盒再唱起的時候，{W}跟著拍子輕輕跳舞，轉一個細細的圈，又拍一拍手。',
     'When the music box sang again, {W} danced gently to the beat, turned in a little circle, and clapped happily.'],
    img:'e_dance'},
   {id:'snack',label:['一邊聽歌一邊分享小食','一邊聽歌一邊分享小吃','Share a snack and listen'],
    text:[
     '{W}坐喺音樂盒旁邊分享小食，一邊食一邊聽首歌，邊粒音都唔想錯過。',
     '{W}坐在音樂盒旁邊分享小吃，一邊吃一邊聽這首歌，哪一個音都不想錯過。',
     '{W} sat beside the music box and shared a snack, listening to the tune and not wanting to miss a single note.'],
    img:'e_picnic'}
  ]
 }
}
];
