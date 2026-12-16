/* 《字字有故事》v3.77 安全內容語氣與題目重複修復層（獨立外部檔）。
   載入次序：lang375／lang377 之後。只改安全、情緒、朋友及動物安全文案，
   不改進度、星星、密碼、錄音、備份、付費牆、答案位置或完成記錄。

   語氣原則（2026-12-15 Wing 轉述女兒意見後逐題審查）：
   一般不開心／朋友衝突用平靜堅定的句子，離開並告訴可信任的大人；
   身體界線同樣清楚說「請停下來」，並說明這不是小朋友的錯；
   對方不肯停下來、走失要讓家人聽見、真正緊急求助，仍保留大聲呼叫。
   不以恐嚇、羞辱或自責推動安全行為；家庭稱呼以家人／照顧你的人／
   可信任的大人為先。錯誤選項保留必要對照，但不強調孤立或受傷畫面。 */
(function(){
'use strict';
if(window.SAFETY377)return;
function eb(){try{return EB}catch(e){return 0}}
function vm(){try{return VM}catch(e){return 'yue'}}
function c2m(s){try{return window.c2m?window.c2m(s):s}catch(e){return s}}
function norm(s){return String(s==null?'':s).replace(/\s+/g,' ').trim()}

/* 中英對照登記：同一句同時供中英對照、純英文及朗讀使用。 */
var EN={};
function reg(zh,en){
 if(!zh||!en)return;EN[zh]=en;
 try{if(window.PEN)PEN[zh]=en}catch(e){}
 try{var m=c2m(zh);if(window.PENM&&m)PENM[m]=en;if(m)EN[m]=en}catch(e){}
 try{if(window.LANG375&&LANG375.map)LANG375.map[zh]=en}catch(e){}
}

/* ---------- 1. 安全補充 2：直接更新可存取的原資料 ----------
   題目、選項次序及答案索引不變；detail 只作資料保留，畫面不再重複守則。 */
var CARDS={
 lost:{title_zh:'找不到家人',title_en:'If you cannot find your grown-up',
  rules_zh:['先停下來，留在安全的地方。','大聲叫家人的名字，讓他們聽見你。',
   '請警察、職員或帶着小朋友的大人幫忙。','不要跟任何人去其他地方。'],
  rules_en:['Stop first, and stay in a safe place.','Call your grown-up\u2019s name loudly so they can hear you.',
   'Ask a police officer, a staff member, or a grown-up with children for help.','Do not go anywhere else with anyone.']},
 uncomfortable:{title_zh:'感到不開心或不安',title_en:'If you feel unhappy or unsure',
  rules_zh:['不開心、害怕或覺得怪怪的，都可以說出來。','平靜而堅定地說：「請停下來。」',
   '去安全的地方，告訴可信任的大人。','如果對方不肯停下來，可以大聲求助。'],
  rules_en:['If you feel unhappy, scared, or unsure, you can say so.','Say calmly and clearly, \u201cPlease stop.\u201d',
   'Go to a safe place and tell a trusted grown-up.','If the person will not stop, you can call out loudly for help.']},
 tricky:{title_zh:'不要跟人走',title_en:'Do not go with anyone',
  rules_zh:['去任何地方之前，先問照顧你的人。','大人需要幫忙，應該找另一個大人。你可以走開，去找可信任的大人。',
   '有人叫你不要告訴家人，你更要告訴可信任的大人。','有人說家人叫他來接你，不要跟他走；去找老師或可信任的大人。'],
  rules_en:['Before you go anywhere, ask the grown-up who looks after you.',
   'A grown-up who needs help should ask another grown-up. You can walk away and find a trusted grown-up.',
   'If someone tells you not to tell your family, that is when you should tell a trusted grown-up.',
   'If someone says your family sent them to pick you up, do not go with them. Find a teacher or a trusted grown-up.']},
 myname:{title_zh:'說出你是誰',title_en:'Know who you are',
  rules_zh:['學會說出自己的全名。','學會說出家人的名字和一個電話號碼。',
   '如果記不住電話，可以寫在卡上，放在書包裏。','有人幫你時，可以告訴他你是誰，以及怎樣聯絡家人。'],
  rules_en:['Learn to say your full name.','Learn your grown-up\u2019s name and one phone number.',
   'If the number is hard to remember, keep it on a card in your schoolbag.',
   'When someone is helping you, you can tell them who you are and how to reach your family.']}
};
var TALKS={
 mall_lost:{q:'在人多的地方找不到家人，要怎樣？',
  q_en:'You cannot find your grown-up in a crowded place. What do you do?',
  o:['停在安全的地方，大聲叫家人的名字，再請職員幫忙。','自己到處跑來跑去找。','跟不認識的人去其他地方。'],
  o_en:['Stay in a safe place, call your grown-up\u2019s name loudly, and ask a staff member for help.',
   'Run around looking by yourself.','Go somewhere else with a person you do not know.'],
  feedback_zh:'你留在安全的地方，家人和職員會較容易找到你。',
  feedback_en:'Staying in a safe place makes it easier for your grown-up and the staff to find you.'},
 pickup_claim:{q:'有人說：「你的家人叫我來接你。」要怎樣？',
  q_en:'Someone says: \u201cYour family asked me to pick you up.\u201d What do you do?',
  o:['馬上跟他走。','說「我要先問老師」，留在安全的地方。','幫他找他的小狗。'],
  o_en:['Go with them right away.','Say, \u201cI need to ask my teacher first,\u201d and stay in a safe place.',
   'Help them look for their little dog.'],
  feedback_zh:'未核實之前不要跟任何人走；老師或可信任的大人可以幫你。',
  feedback_en:'Do not go with anyone until it has been checked. A teacher or trusted grown-up can help you.'},
 help_puppy:{q:'有一個大人說：「幫我找我的小狗。」要怎樣？',
  q_en:'A grown-up says: \u201cHelp me find my little dog.\u201d What do you do?',
  o:['跟他一起去找。','說「大人可以找大人幫忙」，然後去找可信任的大人。','先跟他去看看，再回來。'],
  o_en:['Go and look with them.','Say, \u201cGrown-ups can ask grown-ups for help,\u201d then find a trusted grown-up.',
   'Go and have a look first, then come back.'],
  feedback_zh:'大人需要幫忙，應該找另一個大人。你可以去找可信任的大人。',
  feedback_en:'A grown-up who needs help should ask another grown-up. You can find a trusted grown-up.'},
 feels_wrong:{q:'有人做了一件事，令你不開心。你可以怎樣做？',
  q_en:'Someone does something that makes you feel unhappy. What can you do?',
  o:['先自己走開，甚麼也不告訴別人。','說「請停下來」，去安全的地方，告訴可信任的大人。','假裝沒事，繼續留在那裏。'],
  o_en:['Walk away and tell no one.','Say, \u201cPlease stop.\u201d Go to a safe place and tell a trusted grown-up.',
   'Pretend nothing happened and stay there.'],
  feedback_zh:'你的感覺重要；可信任的大人會陪你一起想辦法。',
  feedback_en:'Your feelings matter. A trusted grown-up can stay with you and help you decide what to do.'}
};
try{
 var S=window.V221&&V221.safety&&V221.safety();
 if(S){
  (S.new_cards||[]).forEach(function(c){var n=CARDS[c.id];if(!n)return;
   c.title_zh=n.title_zh;c.title_en=n.title_en;c.rules_zh=n.rules_zh.slice();c.rules_en=n.rules_en.slice();
   c.detail_zh=n.rules_zh.join('');
   reg(n.title_zh,n.title_en);n.rules_zh.forEach(function(z,i){reg(z,n.rules_en[i])});
   reg(c.detail_zh,n.rules_en.join(' '));});
  (S.dialogues||[]).forEach(function(d){var n=TALKS[d.id];if(!n)return;
   d.q=n.q;d.q_en=n.q_en;d.o=n.o.slice();d.o_en=n.o_en.slice();
   d.feedback_zh=n.feedback_zh;d.feedback_en=n.feedback_en;
   reg(n.q,n.q_en);n.o.forEach(function(z,i){reg(z,n.o_en[i])});reg(n.feedback_zh,n.feedback_en);});
  /* 家長筆記只換兒童口訣及家庭稱呼，不刪來源與必要背景。 */
  if(S.parent_note_zh)S.parent_note_zh=S.parent_note_zh
   .replace('做法係「話唔好、行開、話俾大人知」：大聲話「唔好」，行開，即刻話俾信任嘅大人知。',
    '一般不開心或覺得不安，可以平靜而堅定咁話「請停下來」，去安全嘅地方，再話俾可信任嘅大人知；如果對方唔肯停、捉住小朋友或者想帶佢走，就要大聲求助。唔好將所有情境都練成大聲喝止。')
   .replace(/爸爸媽媽/g,'家人');
  if(S.parent_note_en)S.parent_note_en=S.parent_note_en
   .replace('The steps are "say no, go, tell": say "No!" loudly, walk away, and tell a trusted adult right away.',
    'For ordinary unhappiness or feeling unsure, teach a calm, clear \u201cPlease stop,\u201d then going to a safe place and telling a trusted grown-up. If the person will not stop, grabs the child, or tries to take them away, the child should call out loudly for help. Do not practise every situation as shouting.');
 }
}catch(e){}

/* ---------- 2. 未公開資料的精確文案對照 ----------
   [舊中文, 新中文, 新英文]；舊句同時登記新英文，避免翻譯層先行時讀回舊語氣。 */
var REPL=[
 ['爸爸媽媽、老師、家人，都是可以求助的人。感到不安，要馬上告訴他們。',
  '家人、老師或照顧你的人，都可以幫你。感到不安，可以告訴他們；如果一個大人幫不到，再告訴另一個可信任的大人。',
  'Your family, teachers, and the people who look after you can help. If you feel unsure, you can tell them. If one grown-up cannot help, tell another trusted grown-up.'],
 ['聽到火警鐘，要馬上排隊跟老師走。','聽到火警鐘，要冷靜排隊，跟老師走到安全的地方。',
  'When you hear the fire alarm, line up calmly and go with your teacher to a safe place.'],
 ['安全最重要，什麼都不用拿。','人先到安全的地方，東西不用拿。',
  'People go to a safe place first. Leave things behind.'],
 ['要先告訴大人，不可以自己追。','先告訴大人，不要自己追到馬路上。',
  'Tell a grown-up first. Do not chase it onto the road by yourself.'],
 ['陌生人說帶你去看小狗，你可以跟他走。','不認識的人說帶你去看小狗，你可以跟他走。',
  'A person you do not know says \u201ccome and see the puppy\u201d, and you can go with them.'],
 ['要說「不」，然後找信任的大人。','說「不，我不去。」留在安全的地方，找可信任的大人。',
  'Say, \u201cNo, I am not going.\u201d Stay in a safe place and find a trusted grown-up.'],
 ['不舒服的觸碰，我可以說「不要」，然後告訴信任的大人。',
  '令人不舒服的觸碰，我可以說「請停下來」，離開並告訴可信任的大人。',
  'If a touch feels uncomfortable, I can say \u201cPlease stop\u201d, move away, and tell a trusted grown-up.'],
 ['身體是自己的。','身體屬於自己；這不是你的錯。','Your body belongs to you, and it is not your fault.'],
 ['冰面可能很薄，非常危險。','冰可能很薄。留在岸邊，和大人在一起。',
  'The ice may be thin. Stay on the shore with a grown-up.'],
 ['紅色：很激動','紅色：感覺很大','red zone: big feelings'],
 ['很生氣或很害怕。先停一停，到安靜的地方深呼吸，找信任的大人。',
  '生氣或害怕的感覺很大。先停一停，深呼吸，請可信任的大人陪你。',
  'Angry or scared feelings can feel very big. Pause, breathe slowly, and ask a trusted grown-up to stay with you.'],
 ['先停一停，走到安靜的地方深呼吸，然後找信任的大人。',
  '先停一停，深呼吸，請可信任的大人陪你。',
  'Pause, breathe slowly, and ask a trusted grown-up to stay with you.'],
 ['媽媽給你一個大抱抱，你會有什麼感覺？','家人陪你玩，你會有什麼感覺？',
  'Your family is playing with you — how would you feel?'],
 ['玩具被搶走了，你會有什麼感覺？','玩具被拿走了，你會有什麼感覺？',
  'A toy was taken away — how would you feel?'],
 ['要一個抱抱','請大人陪伴','ask a grown-up to stay with you'],
 ['同學不小心撞到我，我要馬上打他。','同學不小心撞到我，我可以打他。',
  'A classmate bumps into me by accident, so I can hit them.'],
 ['先深呼吸，再告訴他或老師。','先深呼吸，說出你的感覺；需要時請老師幫忙。',
  'Breathe slowly and say how you feel. Ask a teacher for help if you need it.'],
 /* 零食分享與校園過敏規則相衝突，改用積木保留輪流概念。 */
 ['分享零食時，一個人全部吃光。','一起玩積木時，一個人把積木全部拿走。',
  'When playing with blocks together, one person takes all the blocks.'],
 ['要分給大家。','大家可以輪流，一起玩。','Everyone can take turns and play together.'],
 ['見到郊狼：企喺大人身邊，張開雙手，大聲嗌。',
  '見到郊狼：企喺大人身邊，唔好跑；大人會帶你慢慢行開。',
  'If you see a coyote, stay beside a grown-up and do not run. The grown-up will lead you away slowly.'],
 ['張開雙手，大聲嗌，唔好跑，慢慢行開。',
  '企喺大人身邊，唔好跑。大人會張開雙手出聲趕佢，帶你慢慢行開。',
  'Stay beside a grown-up and do not run. The grown-up can look big, make noise, and lead you away slowly.'],
 ['張開雙手，大聲嗌，慢慢行開','企喺大人身邊，唔好跑，慢慢行開',
  'Stay beside a grown-up, do not run, and move away slowly'],
 ['見到火、有人受傷，或者好危險。','見到火、有人受傷，或者需要緊急幫忙。',
  'You see a fire, someone is hurt, or urgent help is needed.'],
 ['看到火、有人受傷，或是遇到危險。','看到火、有人受傷，或是需要緊急幫忙。',
  'You see a fire, someone is hurt, or urgent help is needed.']
];
REPL.forEach(function(r){reg(r[0],r[2]);reg(r[1],r[2])});

/* 常識資料是全域陣列，可直接更新緊急步驟；大聲叫大人屬真正緊急，保留。 */
try{(window.HYT||[]).forEach(function(t){if(t.k!=='help')return;
 (t.s||[]).forEach(function(s){
  if(s[1]==='見到火、有人受傷，或者好危險。')s[1]='見到火、有人受傷，或者需要緊急幫忙。';
  if(s[2]==='看到火、有人受傷，或是遇到危險。')s[2]='看到火、有人受傷，或是需要緊急幫忙。';});});
}catch(e){}

/* 圖片：積木題重用已有積木圖；火警拿玩具題重用老師帶隊離開圖。
   其餘水彩圖未見受傷或驚恐特寫，保留以維持圖文相符。 */
try{
 if(window.ZZ371_IMG&&ZZ371_IMG.slot){
  var a=ZZ371_IMG.slot('S110'),b=ZZ371_IMG.slot('S179');
  if(a)a.target='T099';if(b)b.target='T161';
 }
}catch(e){}

/* ---------- 3. 朗讀：舊句不重現；純英文讀英文；國語讀書面語 ---------- */
function spoken(t){
 if(typeof t!=='string')return t;
 var s=t;
 REPL.forEach(function(r){
  s=s.split(r[0]).join(r[1]);
  var o=c2m(r[0]);if(o&&o!==r[0])s=s.split(o).join(c2m(r[1]));
 });
 return s;
}
function englishFor(t){
 var s=norm(spoken(t));
 return EN[s]||EN[s.replace(/^✅\s*/,'')]||null;
}
try{
 if(typeof window.say==='function'&&!window.say._safety377){
  var _say=window.say;
  var wsay=function(t){
   try{
    var s=spoken(t);
    if(eb()===2){var e=englishFor(s);if(e&&typeof enQ==='function')return enQ(e)}
    return _say.call(this,vm()==='cmn'?c2m(s):s);
   }catch(e){return _say.apply(this,arguments)}
  };wsay._safety377=true;window.say=wsay;
 }
}catch(e){}
try{
 if(window.V221&&V221.sayQ&&!V221.sayQ._safety377){
  var _sayQ=V221.sayQ;
  var wq=function(t){
   var s=spoken(t);
   if(eb()===2){var e=englishFor(s)||EN[norm(t)];if(e&&typeof enQ==='function')return enQ(e)}
   if(vm()==='cmn'&&typeof window.say==='function')return window.say(c2m(s));
   return _sayQ.call(this,s);
  };wq._safety377=true;V221.sayQ=wq;
 }
 if(window.V221&&V221.safetySayZh&&!V221.safetySayZh._safety377){
  var wz=function(i){
   var c=V221.safety().new_cards[i];if(!c)return;
   var s=c.title_zh+'。'+c.rules_zh.join(''); /* 守則只讀一次，不再接 detail 重複 */
   if(vm()==='cmn'&&typeof window.say==='function')return window.say(c2m(s));
   if(window.V26&&V26.sayYue)return V26.sayYue(s);
   if(typeof window.say==='function')return window.say(s);
  };wz._safety377=true;V221.safetySayZh=wz;
 }
}catch(e){}

/* ---------- 4. 畫面文案與完全重複題目 ----------
   延遲至圖片及語言層完成後才處理，避免圖片槽位失去原標籤。
   只隱藏同一卡內較後的 .sub／.pen 完全重複長句，不碰選項、答案回饋、
   學習字詞或刻意重複的兒歌。 */
var _replCache={};
function replPairs(){
 var k=eb()+'/'+vm();if(_replCache[k])return _replCache[k];
 var a=[];
 REPL.forEach(function(r){
  if(eb()===2){a.push([r[0],r[2]]);var o=c2m(r[0]);if(o)a.push([o,r[2]])}
  else{a.push([r[0],vm()==='cmn'?c2m(r[1]):r[1]]);var o2=c2m(r[0]);if(o2&&o2!==r[0])a.push([o2,c2m(r[1])])}
 });
 return _replCache[k]=a;
}
function replaceText(){
 var pairs=replPairs();
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false),a=[],n;
 while((n=w.nextNode()))a.push(n);
 a.forEach(function(n){
  var p=n.parentNode;if(!p||/SCRIPT|STYLE|TEXTAREA/.test(p.nodeName))return;
  var s=n.nodeValue,old=s;
  if(!/[\u4e00-\u9fff]/.test(s))return; /* 整合優化：全部來源文案均含中文，跳過其餘節點 */
  pairs.forEach(function(r){if(s.indexOf(r[0])>=0)s=s.split(r[0]).join(r[1])});
  if(eb()===2)s=s.replace(/安全補充\s*2/g,'Safety extra 2');
  if(s!==old)n.nodeValue=s;
 });
}
function dedupe(){
 document.querySelectorAll('.big').forEach(function(card){
  var seen={};
  card.querySelectorAll('h2,h3,h4,p,.nt,.nen,.pen').forEach(function(e){
   if(e.querySelector('button')||/msg/.test(e.id||''))return;
   if(e.style&&e.style.display==='none')return;
   var t=norm(e.textContent);
   if(t.length<12)return;
   /* 含 .pen 的主句以主文字為準；.pen 本身會在後續節點獨立檢查。 */
   if(seen[t]&&(e.classList.contains('sub')||e.classList.contains('pen'))){
    e.style.display='none';e.setAttribute('data-safety377-dup','1');return;
   }
   seen[t]=1;
   var main=norm([].filter.call(e.childNodes,function(x){
    return !(x.nodeType===1&&x.classList&&x.classList.contains('pen'))})
    .map(function(x){return x.textContent}).join(' '));
   if(main.length>=12)seen[main]=1;
  });
 });
 /* 安全卡守則與「跟住讀」是同一內容，只保留守則及朗讀按鈕。 */
 document.querySelectorAll('#nw .big').forEach(function(card){
  if(!card.querySelector('button[onclick*="V221.safetySayZh"]'))return;
  card.querySelectorAll('p').forEach(function(p){
   if(/跟住讀|跟著讀|Read along/.test(p.textContent)){
    p.style.display='none';
    var n=p.nextElementSibling;
    if(n&&n.tagName==='P'&&!n.querySelector('button'))n.style.display='none';
   }
  });
 });
 /* 安全題答錯回饋：溫和提示，不責備。 */
 var m=document.getElementById('v221msg');
 if(m&&document.querySelector('#nw button[onclick*="V221.safetyTalkAns"]')&&
    /再諗諗|再想一想|Think again/.test(m.textContent)&&m.textContent.length<30){
  m.textContent=eb()===2?'That\u2019s okay. Think again — a trusted grown-up can help.':
   (vm()==='cmn'?'沒關係，再想一想。可信任的大人可以幫你。':'冇關係，再諗一諗。可信任嘅大人可以幫你。');
 }
}
var busy=false;
function apply(){
 if(busy||!document.body)return;busy=true;
 try{replaceText();dedupe()}catch(e){}
 busy=false;
}
try{
 var timer=null;
 new MutationObserver(function(){
  if(timer)return;timer=setTimeout(function(){timer=null;apply()},110);
 }).observe(document.body,{childList:true,subtree:true,characterData:true});
 setInterval(apply,700);
}catch(e){}
window.SAFETY377={apply:apply,cards:CARDS,talks:TALKS,replacements:REPL,spoken:spoken};
setTimeout(apply,140);
})();
