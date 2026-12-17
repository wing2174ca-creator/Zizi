/* 《字字有故事》v3.74《雪地文字冒險》整合模組（本地整合，未推送）。
   隔離原型 5 區 100 關內容邏輯原封（tests/build.py 機械轉換，見整合說明）；
   字詞讀現行 D、形近字讀 PAIRS363，題圖按需重用現行主圖包，場景圖分區版本化
   按需圖包 rpg374a-e／縮圖 rpg374t，失敗重試加文字或聽聲後備。
   進度只用兒童檔案可選 rpg 欄位；星星經中央 AV259Earn（每日 30 封頂、滿額照玩）；
   目前造型透明全身入 .meActor、目前寵物入 .petActor，裝備只作收藏不硬疊。
   門檻 N12+K1 37+K2 36=85 字已學；家長區密碼後可逐兒童開啟。封閉測試全開，
   無付費牆、抽獎、真錢或第二種貨幣。返回交 back370 快照（每層穩定標題），
   畫面標記同步狀態。 */
(function(){
'use strict';
if(window.RPG374)return;
function el(id){return document.getElementById(id)}
function prof(){try{var P0=V2.getProfiles();if(!P0||!P0.profiles||!P0.profiles.length)return null;
 for(var i=0;i<P0.profiles.length;i++)if(P0.profiles[i].id===P0.current)return P0.profiles[i];
 return P0.profiles[0]}catch(e){return null}}
const CONTENT={
 "stages": [
  {
   "n": 21,
   "new": "呢吧啊呀與",
   "review": "菜雲老"
  },
  {
   "n": 22,
   "new": "跟但也都很",
   "review": "畫門狗"
  },
  {
   "n": 23,
   "new": "太最真就在",
   "review": "和面友"
  },
  {
   "n": 24,
   "new": "到從向把被",
   "review": "不目星"
  },
  {
   "n": 25,
   "new": "給昨午夏秋",
   "review": "今校你"
  },
  {
   "n": 26,
   "new": "冬年時前後",
   "review": "與石聽"
  },
  {
   "n": 27,
   "new": "裡外間旁邊",
   "review": "跟窗瓜"
  },
  {
   "n": 28,
   "new": "東南西北快",
   "review": "從日食"
  },
  {
   "n": 29,
   "new": "樂生氣傷害",
   "review": "前手老"
  },
  {
   "n": 30,
   "new": "怕驚喜歡謝",
   "review": "太書吃"
  },
  {
   "n": 31,
   "new": "錯乖壞美麗",
   "review": "午雲和"
  },
  {
   "n": 32,
   "new": "漂亮聰勤力",
   "review": "邊門山"
  },
  {
   "n": 33,
   "new": "懶惰誠實勇",
   "review": "驚面菜"
  },
  {
   "n": 34,
   "new": "敢禮貌讀說",
   "review": "勤筆五"
  },
  {
   "n": 35,
   "new": "講問答想思",
   "review": "樂校愛"
  },
  {
   "n": 36,
   "new": "考找選圈連",
   "review": "壞後牙"
  },
  {
   "n": 37,
   "new": "填塗剪貼摺",
   "review": "勇窗快"
  },
  {
   "n": 38,
   "new": "數算比較幫",
   "review": "找夏小"
  },
  {
   "n": 39,
   "new": "助分享守規",
   "review": "力目旁"
  },
  {
   "n": 40,
   "new": "矩同班級課",
   "review": "講向米"
  },
  {
   "n": 41,
   "new": "堂功操場公",
   "review": "剪在她"
  },
  {
   "n": 42,
   "new": "園醫院警察",
   "review": "規最土"
  },
  {
   "n": 43,
   "new": "消防超市圖",
   "review": "選都象"
  },
  {
   "n": 44,
   "new": "館巴士鐵個",
   "review": "較跟校"
  },
  {
   "n": 45,
   "new": "隻條張本支",
   "review": "堂啊他"
  },
  {
   "n": 46,
   "new": "枝塊片雙對",
   "review": "超春玩"
  },
  {
   "n": 47,
   "new": "群排次種樣",
   "review": "支明窗"
  },
  {
   "n": 48,
   "new": "百千萬零半",
   "review": "醫有喝"
  },
  {
   "n": 49,
   "new": "第雪冷熱衣",
   "review": "鐵和鼻"
  },
  {
   "n": 50,
   "new": "鞋襪帽褲衫",
   "review": "群的火"
  },
  {
   "n": 51,
   "new": "燈電字文兒",
   "review": "冷身田"
  },
  {
   "n": 52,
   "new": "童海河路街",
   "review": "枝哭七"
  },
  {
   "n": 53,
   "new": "船飛機爺婆",
   "review": "千唱綠"
  },
  {
   "n": 54,
   "new": "伯叔姑姨丫",
   "review": "褲瓜心"
  },
  {
   "n": 55,
   "new": "主們奶娃子",
   "review": "船麵上"
  },
  {
   "n": 56,
   "new": "孩客寶己牠",
   "review": "熱門地"
  },
  {
   "n": 57,
   "new": "王睛肚自袍",
   "review": "兒笑牛"
  },
  {
   "n": 58,
   "new": "交住國城堡",
   "review": "叔玩多"
  },
  {
   "n": 59,
   "new": "安巷房空缸",
   "review": "己友腳"
  },
  {
   "n": 60,
   "new": "首光彩斑晶",
   "review": "飛好樹"
  },
  {
   "n": 61,
   "new": "暖朵林棉池",
   "review": "奶你飯"
  },
  {
   "n": 62,
   "new": "沙泡泥浪滴",
   "review": "袍師書"
  },
  {
   "n": 63,
   "new": "羽色葉虹蜂",
   "review": "光學愛"
  },
  {
   "n": 64,
   "new": "蜜蝴蝶蟲貝",
   "review": "浪寶跑"
  },
  {
   "n": 65,
   "new": "金閃陽雀雷",
   "review": "安牠麵"
  },
  {
   "n": 66,
   "new": "鵝低作來倒",
   "review": "林睛畫"
  },
  {
   "n": 67,
   "new": "做停出刷去",
   "review": "蜂自面"
  },
  {
   "n": 68,
   "new": "吹回工帶打",
   "review": "低交人"
  },
  {
   "n": 69,
   "new": "扮拉拍捲掃",
   "review": "滴國二"
  },
  {
   "n": 70,
   "new": "推摸收放洗",
   "review": "金堡九"
  },
  {
   "n": 71,
   "new": "游滾炒煮爬",
   "review": "出巷黑"
  },
  {
   "n": 72,
   "new": "用穿舞著行",
   "review": "掃空媽"
  },
  {
   "n": 73,
   "new": "起躲躺迎追",
   "review": "作首左"
  },
  {
   "n": 74,
   "new": "送過還陪呵",
   "review": "帶彩風"
  },
  {
   "n": 75,
   "new": "哇哈哪念恭",
   "review": "游晶馬"
  },
  {
   "n": 76,
   "new": "應歌祝聲見",
   "review": "躺朵紫"
  },
  {
   "n": 77,
   "new": "計許話該認",
   "review": "恭棉球"
  },
  {
   "n": 78,
   "new": "誰請音願圓",
   "review": "穿沙鴨"
  },
  {
   "n": 79,
   "new": "夢情慢新淨",
   "review": "陪泥跳"
  },
  {
   "n": 80,
   "new": "直細趣輕長",
   "review": "計滴筆"
  },
  {
   "n": 81,
   "new": "雅靜高鬧久",
   "review": "慢色友"
  },
  {
   "n": 82,
   "new": "件先兩再又",
   "review": "應虹走"
  },
  {
   "n": 83,
   "new": "只堆常方更",
   "review": "請蜜菜"
  },
  {
   "n": 84,
   "new": "期杯格每終",
   "review": "輕蝶哭"
  },
  {
   "n": 85,
   "new": "線除顆事卡",
   "review": "只貝月"
  },
  {
   "n": 86,
   "new": "影戲故旅毛",
   "review": "新閃目"
  },
  {
   "n": 87,
   "new": "箏糖茶遊候",
   "review": "久雀四"
  },
  {
   "n": 88,
   "new": "像原可得怎",
   "review": "杯鵝紅"
  },
  {
   "n": 89,
   "new": "成於會為要",
   "review": "旅作耳"
  },
  {
   "n": 90,
   "new": "變這道麼嘴",
   "review": "堆倒姐"
  },
  {
   "n": 91,
   "new": "腿臉髮皮根",
   "review": "顆停中"
  },
  {
   "n": 92,
   "new": "尾臂動叫忘",
   "review": "候刷草"
  },
  {
   "n": 93,
   "new": "忙教站等累",
   "review": "這吹貓"
  },
  {
   "n": 94,
   "new": "買進換接發",
   "review": "叫工家"
  },
  {
   "n": 95,
   "new": "照抱吸伸吐",
   "review": "成打雲"
  },
  {
   "n": 96,
   "new": "抓掛採趕轉",
   "review": "髮拉兔"
  },
  {
   "n": 97,
   "new": "運睡病服現",
   "review": "累捲學"
  },
  {
   "n": 98,
   "new": "假指望傳待",
   "review": "掛推我"
  },
  {
   "n": 99,
   "new": "搖討渴餓飽",
   "review": "忘收飲"
  },
  {
   "n": 100,
   "new": "遠近難甜苦",
   "review": "照洗門"
  }
 ],
 "reorder": {
  "5": [
   {
    "tiles": [
     "小貓",
     "跳上",
     "大石"
    ],
    "pic": "石"
   }
  ],
  "10": [
   {
    "tiles": [
     "小兔",
     "跳下",
     "小山"
    ],
    "pic": "山"
   }
  ],
  "15": [
   {
    "tiles": [
     "我",
     "愛看",
     "書"
    ],
    "pic": "書"
   }
  ],
  "20": [
   {
    "tiles": [
     "我",
     "吃",
     "媽媽的飯"
    ],
    "pic": "飯"
   },
   {
    "tiles": [
     "她",
     "開了",
     "學校的門"
    ],
    "pic": "門"
   }
  ],
  "25": [
   {
    "tiles": [
     "我",
     "把",
     "紅球",
     "給了妹妹"
    ],
    "pic": "球"
   }
  ],
  "30": [
   {
    "tiles": [
     "妹妹",
     "很喜歡",
     "看",
     "天上的星"
    ],
    "pic": "星"
   }
  ],
  "35": [
   {
    "tiles": [
     "我",
     "把",
     "漂亮的紅花",
     "給了媽媽"
    ],
    "pic": "花"
   }
  ],
  "40": [
   {
    "tiles": [
     "我",
     "找到了",
     "小貓的",
     "紅球"
    ],
    "pic": "球"
   },
   {
    "tiles": [
     "她",
     "把",
     "大山",
     "畫在",
     "紙上"
    ],
    "pic": "紙"
   },
   {
    "tiles": [
     "我",
     "和妹妹",
     "都",
     "守規矩"
    ]
   }
  ],
  "45": [
   {
    "tiles": [
     "我",
     "有",
     "一支",
     "紅筆",
     "和一本書"
    ],
    "pic": "筆"
   }
  ],
  "50": [
   {
    "tiles": [
     "冬天的雪",
     "很白",
     "也很",
     "冷"
    ]
   }
  ],
  "55": [
   {
    "tiles": [
     "爺爺",
     "把",
     "小紙船",
     "給了我"
    ]
   }
  ],
  "60": [
   {
    "tiles": [
     "小王子",
     "住在",
     "大大的",
     "城堡裡"
    ]
   },
   {
    "tiles": [
     "孩子們",
     "自己",
     "讀",
     "圖書"
    ],
    "pic": "書"
   },
   {
    "tiles": [
     "奶奶",
     "給了我",
     "一雙",
     "紅鞋"
    ]
   }
  ],
  "65": [
   {
    "tiles": [
     "天上",
     "有",
     "一條",
     "漂亮的",
     "彩虹"
    ]
   }
  ],
  "70": [
   {
    "tiles": [
     "媽媽",
     "把",
     "洗好的",
     "褲和衫",
     "收好了"
    ]
   }
  ],
  "75": [
   {
    "tiles": [
     "小貓",
     "躲在",
     "大樹後面",
     "不",
     "出來"
    ],
    "pic": "樹"
   }
  ],
  "80": [
   {
    "tiles": [
     "我",
     "聽見了",
     "小鳥",
     "唱歌的",
     "聲音"
    ]
   },
   {
    "tiles": [
     "老師",
     "請我們",
     "一起",
     "讀",
     "新書"
    ],
    "pic": "書"
   },
   {
    "tiles": [
     "我",
     "夢見",
     "自己",
     "飛上",
     "天空"
    ]
   }
  ],
  "85": [
   {
    "tiles": [
     "我",
     "把",
     "兩本書",
     "放在",
     "書包裡"
    ]
   }
  ],
  "90": [
   {
    "tiles": [
     "我的",
     "風箏",
     "飛得",
     "很",
     "高"
    ]
   }
  ],
  "95": [
   {
    "tiles": [
     "老師",
     "教我們",
     "寫",
     "新的",
     "中文字"
    ]
   }
  ],
  "100": [
   {
    "tiles": [
     "小貓",
     "抓住了",
     "一隻",
     "躲在",
     "草裡的小蟲"
    ]
   },
   {
    "tiles": [
     "妹妹",
     "把",
     "甜甜的",
     "糖",
     "分給",
     "朋友"
    ]
   },
   {
    "tiles": [
     "我們",
     "學會了",
     "很多",
     "新的",
     "中文字"
    ]
   }
  ]
 }
};
const STAGE_PLAN=['日月山水火手花車','口目家球雨雲樹象','米飯蛋石星紙草果','人木大田一二三四','五六七八九十紅黃','藍綠白黑頭耳牙足','心爸媽哥姐弟妹多','少紫橙她眼腳魚鳥',
 '牛羊馬狗貓雞鴨豬','兔跳上下左右中小','天地風土聽學校老','師書筆你我他好愛','朋友食飲玩看跑笑','走開門窗包麵肉菜',
 '瓜吃喝唱畫寫哭坐','立鼻身面雨雲樹花','上下左右日目木大','天地魚鳥牛羊門菜','的了嗎和是沒有不','今明早晚春他朋跑'];
/* 537 字＝基礎 85＋第1區字序＋第21-100關，逐字讀現行 D（唔複製原型 data.js） */
const _D=(typeof D!=='undefined'&&Array.isArray(D))?D:[];
const _pairMap={};
try{((window.FEAT363&&FEAT363._test&&FEAT363._test.PAIRS363)||[]).forEach(p=>{
 [1,2].forEach(i=>{_pairMap[p[i][0]]={other:p[i===1?2:1][0],word:p[i][1],en:p[i][2],
  sentence:p[i][3],hint:[p[3],p[4],p[5]]}})})}catch(e){}
const _want=new Set();
_D.filter(d=>['N','K','K2'].includes(d.L)).forEach(d=>_want.add(d.c));
STAGE_PLAN.forEach(s=>[...s].forEach(c=>_want.add(c)));
CONTENT.stages.forEach(r=>[...(r.new+r.review)].forEach(c=>_want.add(c)));
const CH=[],_seen={};
_D.forEach(d=>{if(_want.has(d.c)&&!_seen[d.c]){_seen[d.c]=1;
 CH.push({c:d.c,j:d.j,w:String(d.w||d.c).split('／')[0],L:d.L,s:d.s,sw:d.sw,g:d.g,
  rad:d.rad||'',pair:_pairMap[d.c]||null})}});
const BYC={};CH.forEach(d=>{if(d&&d.c&&!BYC[d.c])BYC[d.c]=d});
/* ---- 按需圖包：重試 3 次，失敗後備，下次入頁再試 ---- */
const B={},RETRY=[600,1500,3000],PX='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
function loadPack(name,cb){let b=B[name]||(B[name]={s:0,d:null,q:[]});
 if(cb)b.q.push(cb);
 const flush=()=>{let q=b.q;b.q=[];q.forEach(f=>{try{f()}catch(e){}})};
 if(b.s===2){flush();return} if(b.s===1)return; b.s=1;
 (function att(n){fetch(name).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})
  .then(j=>{if(!j||typeof j!=='object'||Array.isArray(j))throw new Error('bad');
   b.d=j;b.s=2;flush();fillImgs()})
  .catch(()=>{if(n<RETRY.length)setTimeout(()=>att(n+1),RETRY[n]);
   else{b.s=3;flush();fillImgs();setTimeout(()=>{if(b.s===3)b.s=0},4000)}})})(0)}
function urlOf(v){if(typeof v!=='string')return '';
 if(/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(v))return v;
 if(/^[A-Za-z0-9+/=]{100,}$/.test(v))return 'data:image/webp;base64,'+v;return ''}
function im(spec,cls){return '<img class="'+(cls||'')+'" data-rpgimg="'+spec+'" src="'+PX+'" alt="">'}
function charIm(c,cls,tid){return '<img class="'+cls+'" '+(tid?'data-testid="'+tid+'" ':'')+'data-rpgchar="'+c+'" src="'+PX+'" alt="">'}
function mainPack(c){for(let v=362;v>=326;v--){let f=window.P308&&P308['_v'+v];
  try{if(f&&f().main&&f().main.indexOf(c)>=0)return v===333?'main390.json':'main'+v+'.json'}catch(e){}}return ''}
function fillImgs(){try{
 document.querySelectorAll('[data-rpgimg]').forEach(e=>{
  let sp=e.getAttribute('data-rpgimg'),i=sp.indexOf(':'),pk=sp.slice(0,i)+'-img.json',k=sp.slice(i+1);
  let b=B[pk];if(!b||b.s===0){loadPack(pk);return}
  if(b.s===2){let u=urlOf(b.d[k]);if(u&&e.src!==u)e.src=u}
  else if(b.s===3)e.setAttribute('data-rpgfailed','1')});
 document.querySelectorAll('[data-rpgbg]').forEach(e=>{
  let sp=e.getAttribute('data-rpgbg'),i=sp.indexOf(':'),pk=sp.slice(0,i)+'-img.json',k=sp.slice(i+1);
  let b=B[pk];if(!b||b.s===0){loadPack(pk);return}
  if(b.s===2){let u=urlOf(b.d[k]);if(u)e.style.backgroundImage='url('+u+')'}});
 document.querySelectorAll('[data-rpgchar]').forEach(e=>{
  let c=e.getAttribute('data-rpgchar'),pk=mainPack(c);
  if(!pk){e.style.display='none';return}
  let b=B[pk];if(!b||b.s===0){loadPack(pk);return}
  if(b.s===2){let u=urlOf(b.d[c]);if(u&&e.src!==u)e.src=u;else if(!u)e.style.display='none'}
  else if(b.s===3&&e.classList.contains('qimg')){
   /* 題圖載不到：改聽聲作答，唔破圖、唔卡死、唔洩露答案字 */
   e.outerHTML='<div class="imgfb" data-testid="img-fallback"><p>'+t('圖現在載不到，聽一聽再選。','The picture could not load. Listen, then choose.')+'</p><button class="pill" data-testid="speak" onclick="RPG374.sayCurrent()">🔊 '+t('聽一聽','Listen')+'</button></div>'}
  else if(b.s===3)e.style.display='none'});
}catch(e){}}
try{let st=document.createElement('style');st.textContent="#rpg374root button{font:inherit;cursor:pointer;color:inherit}#rpg374root .top{display:flex;gap:8px;align-items:center;justify-content:space-between;margin-bottom:12px}#rpg374root .pill,#rpg374root .back{border:2px solid #ead8bd;background:#fff;border-radius:999px;padding:9px 13px;font-weight:800;min-height:44px}#rpg374root .back{color:#7a4a21}#rpg374root h1{font-size:32px;margin:4px 0}#rpg374root h2{font-size:26px;margin:4px 0 10px}#rpg374root .en{color:#168a7c;font-size:.72em;font-weight:700}#rpg374root .sub{color:#6d5747;line-height:1.5}#rpg374root .z0{--accent:#1976a8;--soft:#eef8ff;--line:#9ecfe6;--deep:#164e6b;--glow:#bfe9ff}#rpg374root .z1{--accent:#bc5716;--soft:#fff3e4;--line:#e9b57d;--deep:#6e3512;--glow:#ffd9a8}#rpg374root .z2{--accent:#b7352c;--soft:#fff0e8;--line:#e5a08d;--deep:#68231f;--glow:#ffc9a8}#rpg374root .z3{--accent:#12736f;--soft:#eaf8f5;--line:#8fc9c2;--deep:#0d4d4a;--glow:#b2e8dc}#rpg374root .z4{--accent:#5a4aa0;--soft:#f0efff;--line:#aaa0dd;--deep:#2e2760;--glow:#cfc6ff}#rpg374root .scene{position:relative;border-radius:28px;overflow:hidden;background:#dff3ff;box-shadow:0 10px 26px #4a34202b,inset 0 0 0 3px #ffffffb8}#rpg374root .scene>img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 72%;display:block}#rpg374root .scene:after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,#ffffff14 55%,#3a2a180f 100%);pointer-events:none}#rpg374root .hero{height:298px}#rpg374root .battle{height:248px}#rpg374root .resultscene{height:242px;margin-bottom:12px}#rpg374root .equipscene{height:262px}#rpg374root .actor{position:absolute;bottom:12px;z-index:2}#rpg374root .actor:after{content:\"\";position:absolute;left:7%;right:7%;bottom:-5px;height:15px;border-radius:50%;background:radial-gradient(ellipse at center,#2d201455 0,#2d201400 70%)}#rpg374root .actor img{position:relative;z-index:1;width:100%;height:100%;object-fit:contain;object-position:center bottom;display:block;filter:drop-shadow(0 2px 3px #2d201433)}#rpg374root .meActor{left:20px;width:112px;height:190px}#rpg374root .petActor{left:112px;width:80px;height:76px}#rpg374root .monActor{right:12px;width:184px;height:192px}#rpg374root .battle .meActor{left:18px;width:100px;height:170px}#rpg374root .battle .petActor{left:100px;width:70px;height:66px}#rpg374root .battle .monActor{right:8px;width:178px;height:182px}#rpg374root .equipscene .meActor{left:50%;transform:translateX(-78%);width:116px;height:196px}#rpg374root .equipscene .petActor{left:50%;transform:translateX(18%);width:88px;height:82px}#rpg374root .badge{position:absolute;z-index:3;top:10px;background:#fffffff0;border:2px solid #ffffff;border-radius:999px;padding:6px 12px;font-weight:900;box-shadow:0 3px 10px #2d201433;color:var(--deep,#35251a)}#rpg374root .crystals{right:12px}#rpg374root .qnum{left:12px}#rpg374root .bossbadge{top:52px;left:50%;transform:translateX(-50%);background:var(--accent);color:#fff;white-space:nowrap}#rpg374root .battle.correct .monActor{animation:rpg374hop .5s ease}#rpg374root .battle.hit:before{content:\"\";position:absolute;inset:0;z-index:2;background:radial-gradient(circle at 74% 58%,#ffffffd9 0,var(--glow) 26%,#ffffff00 62%);animation:rpg374flash .7s ease forwards;pointer-events:none}#rpg374root .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}#rpg374root .stat{background:#fff;border:2px solid #f0dfc5;border-radius:18px;padding:10px;text-align:center}#rpg374root .stat b{font-size:21px;display:block}#rpg374root .stat span{font-size:13px;color:#756252}#rpg374root .nav{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}#rpg374root .big{border:0;border-radius:20px;padding:15px;background:#f58220;color:#fff;font-weight:900;font-size:18px;min-height:56px;box-shadow:0 4px 0 #c86410}#rpg374root .big.teal{background:#159b8a;box-shadow:0 4px 0 #0d7264}#rpg374root .big:disabled{opacity:.45}#rpg374root .themed .big:not(.teal){background:var(--accent);box-shadow:0 4px 0 var(--deep)}#rpg374root .stages{display:grid;grid-template-columns:1fr 1fr;gap:12px}#rpg374root .stage{text-align:left;background:#fff;border:2px solid var(--line,#eeddc2);border-radius:24px;padding:8px 8px 12px;overflow:hidden;box-shadow:0 4px 14px #4a342014}#rpg374root .art{border-radius:17px;background-size:cover;background-position:center 78%;display:flex;align-items:flex-end;justify-content:center;overflow:hidden;margin-bottom:8px}#rpg374root .art img{object-fit:contain;object-position:center bottom;filter:drop-shadow(0 3px 3px #2d201440)}#rpg374root .stage .art{height:106px}#rpg374root .stage .art img{height:100px;max-width:88%}#rpg374root .stage b{font-size:17px}#rpg374root .stage small{display:block;color:#6d5747;margin-top:3px;line-height:1.35}#rpg374root .stage.locked .art{filter:saturate(.35) brightness(.88)}#rpg374root .stage.locked{opacity:.72}#rpg374root .stars{color:#e99a00;letter-spacing:2px;font-size:18px}#rpg374root .qcard{background:var(--soft,#fff);border:3px solid var(--line,#eeddc2);box-shadow:inset 0 8px 0 var(--accent,#f0dfc5),0 6px 18px #4a342014;border-radius:26px;padding:20px 16px 16px;margin-top:12px;text-align:center}#rpg374root .qtype{display:inline-block;font-weight:900;color:#fff;background:var(--accent,#168a7c);border-radius:999px;padding:6px 16px;font-size:16px}#rpg374root .qtype .en{color:#ffffffd9}#rpg374root .prompt{font-size:34px;font-weight:900;line-height:1.35;margin:12px 4px;overflow-wrap:anywhere;color:#2d2014}#rpg374root .prompt.small{font-size:25px}#rpg374root .qimg{width:auto;height:auto;max-width:224px;max-height:150px;object-fit:contain;border-radius:22px;display:block;margin:12px auto 2px;background:#fff;border:2px solid var(--line,#eeddc2);animation:none!important;transform:none!important}#rpg374root .speak{width:92px;height:92px;border-radius:50%;border:0;background:var(--accent,#159b8a);color:#fff;font-size:42px;box-shadow:0 5px 0 var(--deep,#0d7264)}#rpg374root .opts{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}#rpg374root .opt{min-height:80px;border:3px solid var(--line,#e8d3ae);background:#fff;border-radius:22px;font-size:42px;font-weight:900;color:#2d2014;box-shadow:0 4px 0 var(--line,#e8d3ae)}#rpg374root .opt.good{background:#dcf6e8;border-color:#159b8a;box-shadow:0 4px 0 #159b8a}#rpg374root .opt.bad{background:#ffe3dd;border-color:#e0524a;box-shadow:0 4px 0 #e0524a}#rpg374root .opt:disabled{color:inherit}#rpg374root .feedback{font-size:19px;font-weight:800;line-height:1.5;margin:14px 0;color:var(--deep,#35251a)}#rpg374root .progress{height:14px;background:#ffffffc9;border:2px solid var(--line,#ead8bd);border-radius:99px;overflow:hidden;margin:8px 0 10px}#rpg374root .progress i{display:block;height:100%;background:linear-gradient(90deg,var(--accent,#f58220),#f5a623);border-radius:99px;transition:width .3s}#rpg374root .cards{display:grid;grid-template-columns:1fr 1fr;gap:12px}#rpg374root .card{background:#fff;border:2px solid var(--line,#eeddc2);border-radius:24px;padding:10px 10px 12px;box-shadow:0 4px 14px #4a342012}#rpg374root .card .art{height:148px}#rpg374root .card .art img{height:140px;max-width:92%}#rpg374root .card>img{width:100%;height:150px;object-fit:contain;border-radius:16px}#rpg374root .card p{color:#6d5747;line-height:1.45}#rpg374root .card .big{width:100%;font-size:16px;padding:11px}#rpg374root .equipArt{background:linear-gradient(180deg,var(--glow),var(--soft))}#rpg374root .equipArt img{mix-blend-mode:multiply;filter:none}#rpg374root .unknown{filter:grayscale(1);opacity:.35}#rpg374root .center{text-align:center}#rpg374root .resultimg{display:block;margin:0 auto;width:170px;height:170px;object-fit:contain;mix-blend-mode:multiply}#rpg374root .card small{display:block;color:var(--accent,#168a7c);font-weight:800;margin-top:2px}#rpg374root .equipslots{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:10px}#rpg374root .equipslots img{width:72px;height:72px;object-fit:contain;background:#fff;border:2px solid #eeddc2;border-radius:18px}#rpg374root .controls{display:flex;gap:6px}#rpg374root .controls button{padding:8px 10px}#rpg374root .zones{display:grid;gap:12px}#rpg374root .zone{text-align:left;background:#fff;border:3px solid var(--line,#eeddc2);border-radius:24px;padding:8px 8px 12px;overflow:hidden;box-shadow:0 5px 16px #4a342018}#rpg374root .zone img{width:100%;height:138px;object-fit:cover;object-position:center 65%;border-radius:16px;display:block;margin-bottom:8px}#rpg374root .zone b{font-size:20px;color:var(--deep)}#rpg374root .zone small{display:block;color:#6d5747;margin-top:3px;line-height:1.4}#rpg374root .opt.long{font-size:24px;line-height:1.25;padding:8px}#rpg374root .picked{min-height:62px;border:3px dashed var(--line,#e8d3ae);border-radius:18px;background:#fff;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;padding:10px;margin:12px 0;font-size:24px;font-weight:900}#rpg374root .picked span{background:var(--soft,#dcf6e8);border:2px solid var(--line,#bfe3d4);border-radius:10px;padding:3px 8px}#rpg374root .picked span.sub{background:none;border:0;font-size:16px}#rpg374root .tiles{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:14px 0}#rpg374root .tile{min-height:58px;border:3px solid var(--line,#e8d3ae);background:#fff;border-radius:16px;font-size:24px;font-weight:900;padding:10px 14px;color:#2d2014;box-shadow:0 3px 0 var(--line,#e8d3ae)}#rpg374root .tile:disabled{opacity:.3}#rpg374root .tiletools{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:10px 0}#rpg374root .tiletools .pill:disabled{opacity:.45}#rpg374root [data-testid=\"reorder\"] .qimg{max-height:106px}#rpg374root [data-testid=\"reorder\"] .big{width:100%}#rpg374root [data-testid=\"reorder\"] .big:disabled{opacity:.45}#rpg374root .banner{height:118px;margin-bottom:12px}#rpg374root .banner .monActor{width:118px;height:104px;right:16px;bottom:6px}#rpg374root .banner .meActor{width:62px;height:104px;left:18px;bottom:6px}@media(max-width:380px){#rpg374root .stages,#rpg374root .cards{grid-template-columns:1fr 1fr;gap:8px}#rpg374root h1{font-size:28px}#rpg374root .prompt{font-size:30px}#rpg374root .tile{font-size:21px;padding:8px 11px}#rpg374root .battle .monActor{width:164px}}@media(prefers-reduced-motion:reduce){#rpg374root *,#rpg374root *:before,#rpg374root *:after{animation:none!important;transition:none!important}}@keyframes rpg374hop{35%{transform:translateY(-12px) rotate(-2deg)}70%{transform:translateY(0)}}@keyframes rpg374flash{from{opacity:0}25%{opacity:1}to{opacity:0}}\n#rpg374root{max-width:560px;margin:0 auto;padding:8px 2px 92px;box-sizing:border-box;color:#35251a}\n#rpg374root *{box-sizing:border-box}\n#rpg374root button{font:inherit;cursor:pointer}\n#rpg374root .meActor{width:192px;height:192px;left:6px}\n#rpg374root .battle .meActor{width:178px;height:178px;left:2px}\n#rpg374root .petActor{left:140px}\n#rpg374root .battle .petActor{left:128px}\n#rpg374root .banner .meActor{width:112px;height:112px;left:8px;bottom:2px}\n#rpg374root .equipscene .meActor{width:196px;height:196px}\n#rpg374root .meActor .avstage297{position:relative;width:100%;height:100%;aspect-ratio:1/1;background:transparent!important;border-radius:0;overflow:visible}\n#rpg374root .meActor .avstage297>img.avimg295{width:100%;height:100%;object-fit:contain;object-position:center bottom}\n#rpg374root .meActor .avov297{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none}\n#rpg374root .meActor .avfb297{height:100%;display:flex;align-items:flex-end}\n#rpg374root .previmg{width:100%;height:150px;object-fit:contain;border-radius:16px;background:#fff}\n#rpg374root .imgfb{margin:12px auto;padding:16px;border:2px dashed var(--line,#eeddc2);border-radius:18px;background:#fff;max-width:320px}\n#rpg374root .scene{background:linear-gradient(180deg,#bfe6f5,#ffe3c2 60%,#cde8b8)}\nbody:has(#v2zone:not(.hide) #rpg374root) #avcorner{display:none!important}\n@media(min-width:640px){#rpg374root{max-width:680px}}\n";
 document.head.appendChild(st)}catch(e){}
const ZONES=[
 {id:'zone1',zh:'雪地森林',en:'Snowy Forest',bg:'rpg374a:bg-snow',stage:'rpg374a:stage-zone1'},
 {id:'zone2',zh:'楓葉秋林',en:'Maple Autumn Woods',bg:'rpg374b:bg-zone2',stage:'rpg374b:stage-zone2'},
 {id:'zone3',zh:'唐人街小鎮',en:'Chinatown Town',bg:'rpg374c:bg-zone3',stage:'rpg374c:stage-zone3'},
 {id:'zone4',zh:'山湖小舟',en:'Mountain Lake',bg:'rpg374d:bg-zone4',stage:'rpg374d:stage-zone4'},
 {id:'zone5',zh:'北極光星空',en:'Aurora Starry Sky',bg:'rpg374e:bg-zone5',stage:'rpg374e:stage-zone5'}];
/* 第 1 區保留現有 4 怪（每 5 關一隻）；第 2–5 區每區 2 怪（前 10 關 a、後 10 關 b）。共 12 隻。
   新怪名稱與描述按 art100-audit.md 逐張審查定名。 */
const MONSTERS=[
 {id:'snowball',zone:0,zh:'雪球團團',en:'Snowball',img:'rpg374a:monster-snowball-cut',bg:'rpg374a:bg-snow',desc:'把文字冰晶抱得太緊，等你幫忙解開。',descEn:'Holding the word crystals a little too tightly.'},
 {id:'pine',zone:0,zh:'松果青青',en:'Pinecone',img:'rpg374a:monster-pine-cut',desc:'住在松樹下，喜歡收集松果和中文字。',descEn:'Lives under the pines and collects characters.'},
 {id:'ice',zone:0,zh:'冰湖亮亮',en:'Ice Lake',img:'rpg374a:monster-ice-cut',bg:'rpg374a:bg-snow',desc:'在冰湖上滑來滑去，常常忘記文字放在哪裏。',descEn:'Slides on the frozen lake and misplaces characters.'},
 {id:'aurora',zone:0,zh:'極光夢夢',en:'Aurora',img:'rpg374a:monster-aurora-cut',desc:'睡在北極光下，醒來便會把文字還給大家。',descEn:'Sleeps under the northern lights.'},
 {id:'z2a',zone:1,zh:'楓葉小秋',en:'Little Autumn',img:'rpg374b:monster-z2a-cut',bg:'rpg374b:bg-zone2',desc:'頭上頂着楓葉、手抱橡果的橙色毛茸茸小朋友，喜歡收集秋天的葉子。',descEn:'A fluffy orange friend with a maple leaf on its head, hugging an acorn and collecting autumn leaves.'},
 {id:'z2b',zone:1,zh:'古楓樹爺爺',en:'Grandpa Old Maple',img:'rpg374b:monster-z2b-cut',bg:'rpg374b:bg-zone2',desc:'圓圓樹幹頂着紅橙楓葉冠的老樹爺爺，慢慢講故事給大家聽。',descEn:'A round old maple tree with a red and orange leaf crown who slowly tells everyone stories.'},
 {id:'z3a',zone:2,zh:'燈籠小紅',en:'Little Red Lantern',img:'rpg374c:monster-z3a-cut',bg:'rpg374c:bg-zone3',desc:'圓圓紅燈籠掛着金色流蘇，晚上替小鎮街道照亮一點點。',descEn:'A round red lantern with a gold tassel that gently lights up the town street at night.'},
 {id:'z3b',zone:2,zh:'醒獅小獅',en:'Lion Dance Buddy',img:'rpg374c:monster-z3b-cut',bg:'rpg374c:bg-zone3',desc:'紅金青色醒獅小朋友，毛茸茸又開心，只想和大家一起跳舞慶祝。',descEn:'A fluffy red, gold and teal lion dance friend who only wants to dance and celebrate together.'},
 {id:'z4a',zone:3,zh:'湖水滴滴',en:'Little Lake Drop',img:'rpg374d:monster-z4a-cut',bg:'rpg374d:bg-zone4',desc:'頭上開着粉紅睡蓮的湖水滴，喜歡在湖邊看小鴨游泳。',descEn:'A teal lake drop with a pink water lily who likes watching ducklings swim.'},
 {id:'z4b',zone:3,zh:'山湖大山',en:'Mountain Guardian',img:'rpg374d:monster-z4b-cut',bg:'rpg374d:bg-zone4',desc:'頂着白雪、身邊有松樹和小湖的大山，閉上眼安靜休息。',descEn:'A snowy-topped mountain with pine trees and a little lake, resting quietly with its eyes closed.'},
 {id:'z5a',zone:4,zh:'星星閃閃',en:'Little Star',img:'rpg374e:monster-z5a-cut',bg:'rpg374e:bg-zone5',desc:'圍着青色頸巾的金色毛茸茸星星，有點眼睏但仍然微笑。',descEn:'A fluffy golden star in a teal scarf, a little sleepy but still smiling.'},
 {id:'z5b',zone:4,zh:'極光麋鹿',en:'Aurora Moose',img:'rpg374e:monster-z5b-cut',bg:'rpg374e:bg-zone5',desc:'鹿角繞着綠紫色北極光絲帶和小星星的麋鹿，安靜坐在雪地上。',descEn:'A calm moose sitting in the snow, with green and purple northern lights ribbons and tiny stars on its antlers.'}];
function monsterFor(i){let z=Math.floor(i/20);if(z===0)return MONSTERS[Math.floor(i/5)];
 return MONSTERS[4+(z-1)*2+((i%20)>=10?1:0)]}
const PLACES_BY_ZONE=[
 ['雪屋門前','冰湖邊','松樹小路','雪人廣場','木屋橋','楓葉林','小溪石頭','貓頭鷹樹','滑雪坡','冰晶洞','雪地圖書角','狐狸小徑','結冰池塘','松果山','冬日市集','星光營地','北風山腰','極光湖','冰晶城門','雪怪的家'],
 ['楓葉小徑','橡果木椅','紅葉橋','松鼠樹林','秋天市集','金葉空地','楓糖小屋','蘆葦小灣','落葉小路','夕陽楓林','古楓樹下','石頭小徑','秋林燈塔','野餐草地','楓葉廣場','清水小溪','楓林圖書角','候鳥觀景台','金葉山坡','古楓樹的家'],
 ['牌樓門前','燈籠小街','茶樓門口','麵包小店','市場攤位','中文書店','公園涼亭','小鎮郵局','巴士站','社區中心','點心小館','水果店','學校操場','圖書館','節日廣場','河邊步道','鄰里花園','小鎮橋','新年市集','唐人街中心'],
 ['小舟碼頭','落基山小路','碧綠湖','松林營地','瀑布橋','睡蓮湖灣','大湖碼頭','楓林公路','湖邊燈塔','冰川觀景台','河谷小鎮','北方森林','湖心小島','山頂纜車','湖邊小木屋','雪山步道','石頭沙灘','小舟收藏室','群山湖泊','山湖終點'],
 ['星空營地','月光湖','極光小丘','夜空觀景台','雪地望遠鏡','流星小路','銀河橋','北風營火','冰晶星門','安靜雪原','月亮小屋','星星圖書角','極光湖岸','夜鳥樹','冬夜市集','星光山坡','北極光走廊','夢想營地','星空城門','北極光之心']];
const PLACES_EN_BY_ZONE=[
 ['Snow House','Frozen Lake','Pine Path','Snowman Square','Cabin Bridge','Maple Woods','Creek Stones','Owl Tree','Ski Hill','Crystal Cave','Snow Library','Fox Trail','Frozen Pond','Pinecone Hill','Winter Market','Star Camp','North Wind Hill','Aurora Lake','Crystal Gate','Snow Friend Home'],
 ['Maple Path','Acorn Bench','Red Leaf Bridge','Squirrel Woods','Autumn Market','Golden Leaf Clearing','Maple Syrup Cabin','Reed Bay','Fallen Leaf Path','Sunset Maple Woods','Under the Old Maple','Pebble Path','Autumn Woods Lighthouse','Picnic Meadow','Maple Square','Clear Creek','Maple Woods Library','Bird Lookout','Golden Leaf Hill','Old Maple Home'],
 ['Chinatown Gate','Lantern Lane','Tea House Door','Bakery','Market Stall','Chinese Bookshop','Park Pavilion','Town Post Office','Bus Stop','Community Centre','Dim Sum Cafe','Fruit Shop','School Playground','Library','Festival Square','River Walk','Neighbourhood Garden','Town Bridge','New Year Market','Chinatown Centre'],
 ['Canoe Dock','Rocky Mountain Path','Emerald Lake','Pine Camp','Waterfall Bridge','Water Lily Bay','Great Lake Dock','Maple Road','Lakeside Lighthouse','Glacier Lookout','River Valley Town','Northern Forest','Lake Island','Mountain Gondola','Lakeside Cabin','Snow Mountain Trail','Pebble Beach','Canoe Room','Mountains and Lakes','Mountain Lake Finish'],
 ['Starry Camp','Moonlight Lake','Aurora Hill','Night Sky Lookout','Snow Telescope','Shooting Star Path','Milky Way Bridge','North Wind Campfire','Crystal Star Gate','Quiet Snowfield','Moon Cabin','Star Library','Aurora Shore','Night Bird Tree','Winter Night Market','Starlight Hill','Aurora Corridor','Dream Camp','Starry Gate','Heart of the Northern Lights']];
const PLACES=PLACES_BY_ZONE.flat(),PLACES_EN=PLACES_EN_BY_ZONE.flat();
function clearEquip(id,zone,zh,en,img,n){return{id,zone,zh,en,img,cond:'完成第 '+n+' 關',condEn:'Clear Stage '+n,test:s=>!!s.stages[n-1]}}
/* 第 1 區保留現有 4 件；第 2–5 區每區 2 件（區中段關／區尾關）。共 12 件，只作外觀。 */
const EQUIP=[
 {id:'cape',zone:0,zh:'雪地楓葉披風',en:'Snow Maple Cape',img:'rpg374a:equip-cape',cond:'完成第 5 關',condEn:'Clear Stage 5',test:s=>!!s.stages[4]},
 {id:'icecrown',zone:0,zh:'冰晶小皇冠',en:'Ice Crystal Crown',img:'rpg374a:equip-icecrown',cond:'累積 20 顆關卡星',condEn:'Earn 20 stage stars',test:s=>totalStars(s)>=20},
 {id:'maple',zone:0,zh:'楓葉小盾徽章',en:'Maple Shield Badge',img:'rpg374a:equip-maple',cond:'完成第 15 關',condEn:'Clear Stage 15',test:s=>!!s.stages[14]},
 {id:'aurora',zone:0,zh:'北極光寵物裝飾',en:'Aurora Pet Set',img:'rpg374a:equip-aurora',cond:'完成第 20 關',condEn:'Clear Stage 20',test:s=>!!s.stages[19]},
 clearEquip('z2a',1,'楓葉小帽','Maple Leaf Hat','rpg374b:equip-z2a',30),
 clearEquip('z2b',1,'橡果小燈籠','Acorn Lantern','rpg374b:equip-z2b',40),
 clearEquip('z3a',2,'紅燈籠髮夾','Red Lantern Hair Clip','rpg374c:equip-z3a',50),
 clearEquip('z3b',2,'祥雲梅花團扇','Cloud and Plum Blossom Fan','rpg374c:equip-z3b',60),
 clearEquip('z4a',3,'小舟徽章','Canoe Badge','rpg374d:equip-z4a',70),
 clearEquip('z4b',3,'湖水波浪披肩','Lake Wave Shawl','rpg374d:equip-z4b',80),
 clearEquip('z5a',4,'星星睡帽','Star Night Cap','rpg374e:equip-z5a',90),
 clearEquip('z5b',4,'彎月小燈','Crescent Moon Lamp','rpg374e:equip-z5b',100)];
/* 看圖選字白名單（2026-12-15 逐張審實際字卡主圖，見 picture-audit/）。
   現行 CLEAR313 審的是 CE 圖，不可照搬到本原型主圖：耳牙心眼腳鼻的主圖是整個人物，已排除；
   「人」是彎腰側身解釋圖，必須排除。值＝圖中同時可見／合理可指向的字，永不作該題干擾項。
   100 關版維持同一份 35 字白名單：未逐張審過的新字主圖一律不出圖片題，重組題 pic 亦只可用這 35 字。 */
const PICTURE_AUDIT={日:'山天地雲星田草',月:'星天雲日',山:'天地田樹草木土石',水:'飲喝雨雲',火:'木樹',
 口:'面頭眼目牙鼻耳人笑心',目:'眼面頭人',手:'人足腳五',雨:'天雲水地人風',花:'草樹地',草:'人花地樹土',
 米:'飯地土',果:'樹木花草瓜菜人天',校:'家門窗人學樹地',書:'紙人筆學山家',筆:'書紙寫畫',
 家:'校門窗樹地草',車:'',球:'玩',星:'月天雲人日',雲:'天日月雨',石:'人山地土草樹',
 樹:'木草人地花天',象:'水花草地山天大',紙:'書人筆',飯:'米吃食人肉菜麵蛋瓜果',蛋:'雞飯地草',
 門:'家校窗人地',窗:'門家校樹鳥人天花',包:'書筆紙人學',麵:'飯吃食人肉菜蛋',肉:'菜飯吃食人蛋麵',
 菜:'草果瓜人飯花肉',瓜:'果吃人草花地菜',面:'頭眼目口鼻耳笑人牙心'};
function pictureOk(d){d=asChar(d);return !!(d&&Object.prototype.hasOwnProperty.call(PICTURE_AUDIT,d.c))}
function validatePictureWhitelist(list){let seen={},errors=[];
 [...list].forEach(c=>{let d=BYC[c];
  if(seen[c])errors.push(c+':duplicate');seen[c]=1;
  if(!d)errors.push(c+':no-char');
  if(!Object.prototype.hasOwnProperty.call(PICTURE_AUDIT,c))errors.push(c+':not-audited-clear')});
 return errors}
/* 定位：至少完成 K2（N 12＋K1 37＋K2 36＝85 字已學，不要求長期熟練）。
   第 1 區字序不變；第 21–100 關由 content100.js 提供每關新字 5＋複習 3。 */

const FOUNDATION=CH.filter(d=>['N','K','K1','K2'].includes(d.L));
const FOUNDATION_SET=new Set(FOUNDATION.map(d=>d.c));
/* 頭目重組題數：5 的倍數 1 題；第 20 關 2 題；其餘區尾 40/60/80/100 各 3 題。 */
const REORDER_COUNTS={5:1,10:1,15:1,20:2,25:1,30:1,35:1,40:3,45:1,50:1,55:1,60:3,65:1,70:1,75:1,80:3,85:1,90:1,95:1,100:3};
function buildStages(content){
 let out=[],seen=new Set(FOUNDATION_SET);
 STAGE_PLAN.forEach((chars,i)=>{
  let nw=[...chars].filter(c=>!seen.has(c)).join('');
  out.push({n:i+1,index:i,zone:0,chars,new:nw,review:[...chars].filter(c=>!nw.includes(c)).join(''),
   place:PLACES[i],placeEn:PLACES_EN[i]});
  [...chars].forEach(c=>seen.add(c))});
 let rows=(content&&Array.isArray(content.stages)?content.stages:[]).slice().sort((a,b)=>(a.n||0)-(b.n||0));
 rows.forEach(r=>{if(!r||!(r.n>=21&&r.n<=100))return;let i=r.n-1;
  out[i]={n:r.n,index:i,zone:Math.floor(i/20),chars:String(r.new||'')+String(r.review||''),
   new:String(r.new||''),review:String(r.review||''),place:PLACES[i],placeEn:PLACES_EN[i]}});
 return out.filter(Boolean)}
const STAGES=buildStages(CONTENT);
function asChar(d){return typeof d==='string'?BYC[d]:d}
function stageDef(i,stages){return (stages||STAGES).find(s=>s.index===i)||(stages||STAGES)[i]||null}
function stageChars(i,stages){let s=stageDef(i,stages);return s?[...s.chars].map(c=>BYC[c]).filter(Boolean):[]}
function stageNewText(i,stages){let s=stageDef(i,stages);return s?s.new:''}
function stageNew(i,stages){return [...stageNewText(i,stages)].map(c=>BYC[c]).filter(Boolean)}
/* 累積字彙＝基礎 85＋之前各關字＋本關字。回傳 Set（另加 includes，方便測試兩種寫法）。 */
function cumulative(i,stages){let list=(stages||STAGES).slice().sort((a,b)=>a.index-b.index),s=new Set(FOUNDATION_SET);
 list.forEach(st=>{if(st.index<=i)[...st.chars].forEach(c=>s.add(c))});
 s.includes=c=>s.has(c);return s}
function cumulativeBefore(i,stages){let list=(stages||STAGES).slice().sort((a,b)=>a.index-b.index),s=new Set(FOUNDATION_SET);
 list.forEach(st=>{if(st.index<i)[...st.chars].forEach(c=>s.add(c))});s.includes=c=>s.has(c);return s}
function han(str){return [...String(str||'')].filter(c=>c>='㐀'&&c<='鿿')}
function allCumulative(str,cum){let h=han(str);return h.length>0&&h.every(c=>cum.has(c))}
/* 字庫已知詞：全部字卡詞語＋形近字詞語。干擾項代入後不可形成其中任何一詞，避免兩個合理答案。 */
const KNOWN_WORDS=new Set();CH.forEach(d=>{if(d.w&&[...d.w].length>=2)KNOWN_WORDS.add(d.w);
 if(d.pair&&d.pair.word&&[...d.pair.word].length>=2)KNOWN_WORDS.add(d.pair.word)});
function formsKnownWord(text,pos,sub){
 let a=[...text];a[pos]=sub;
 for(let len=2;len<=3;len++)for(let st=Math.max(0,pos-len+1);st<=pos&&st+len<=a.length;st++){
  let w=a.slice(st,st+len).join('');if(han(w).length===len&&KNOWN_WORDS.has(w))return true}
 return KNOWN_WORDS.has(a.join(''))}
function radName(d){d=asChar(d);if(!d||!d.rad)return '';
 if(typeof d.rad==='string')return d.rad;
 return String(d.rad.name||d.rad.n||d.rad.c||d.rad.rad||'')}
let S=null,view={name:'home'},G=null,EB=0,VM='yue',CURPID=null;
function blank(){return{v:1,stages:{},xp:0,dex:{},equip:{},equipped:{},review:{},seenNew:{},starClaims:{},parentUnlock:false}}
function learnedSet(p){p=p||prof();let o={},pp={};
 /* v164：hz 與該兒童 P(seen/ok/tr) 聯集；現行開字卡只寫 hzp，舊讀法自然學習永遠 0/85。
    只修讀取，不改格式、不補假進度；程度檢查不寫 P，故不會因此解鎖。 */
 try{o=JSON.parse((p&&p.data&&p.data.hz)||'{}')}catch(e){}
 try{pp=JSON.parse((p&&p.data&&p.data.hzp)||'{}')}catch(e){}
 if(p&&prof()&&p.id===prof().id){try{let t=JSON.parse(localStorage.getItem('hz')||'{}');
  if(t&&typeof t==='object')o=t}catch(e){}
  try{if(window.P&&typeof window.P==='object')pp=window.P}catch(e){}}
 let out=new Set(Object.keys(o||{}).filter(c=>o[c]));
 Object.keys(pp||{}).forEach(c=>{let x=pp[c];if(x&&(x.seen>0||x.ok>0||x.tr>0))out.add(c)});
 return out}
function gateInfo(p){let learned=learnedSet(p),count=FOUNDATION.filter(d=>learned.has(d.c)).length;
 let st=p?((p.rpg&&typeof p.rpg==='object')?p.rpg:{}):(S||{});
 let parent=!!st.parentUnlock;
 return{count,total:FOUNDATION.length,parent,ok:count>=FOUNDATION.length||parent,learned}}
function store(p){if(!p.rpg||typeof p.rpg!=='object'||Array.isArray(p.rpg))p.rpg=blank();
 let s=p.rpg,d=blank();
 Object.keys(d).forEach(k=>{if(s[k]==null)s[k]=d[k]});
 ['stages','dex','equip','equipped','review','seenNew','starClaims'].forEach(k=>{
  if(!s[k]||typeof s[k]!=='object'||Array.isArray(s[k]))s[k]={}});
 return s}
function ensureS(){let p=prof();if(!p)return null;
 if(!S||CURPID!==p.id){S=store(p);CURPID=p.id;G=null}return S}
function save(){try{V2.saveProfiles()}catch(e){}}
function totalStars(s){return Object.values((s||S).stages||{}).reduce((a,x)=>a+((x&&x.stars)||0),0)}
function level(){return Math.floor(S.xp/300)+1}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function cmnT(s){return VM==='cmn'?String(s).replace(/嘅/g,'的').replace(/唔/g,'不').replace(/咗/g,'了').replace(/喺/g,'在').replace(/俾/g,'給').replace(/睇/g,'看').replace(/揀/g,'選').replace(/撳/g,'按').replace(/冇/g,'沒有').replace(/啲/g,'些').replace(/嗰/g,'那').replace(/呢/g,'這').replace(/邊度/g,'哪裏').replace(/點解/g,'為什麼').replace(/而家/g,'現在').replace(/瞓/g,'睡').replace(/攞/g,'拿').replace(/砌/g,'拼').replace(/溫一溫/g,'複習').replace(/屋企/g,'家裏'):s}
function t(zh,en){return EB===2?esc(en):esc(cmnT(zh))+(EB===1?' <span class="en">'+esc(en)+'</span>':'')}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function today(){let d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function stopVoice(){try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}}
function speak(text){if(!text)return;stopVoice();
 try{if(typeof say==='function')return say(text)}catch(e){}
 if(!window.speechSynthesis)return;let u=new SpeechSynthesisUtterance(text);
 u.lang=VM==='cmn'?'zh-TW':'zh-HK';u.rate=.82;speechSynthesis.speak(u)}
window.addEventListener('pagehide',stopVoice);document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice()});
function worn(){try{let p=prof(),w=window.ENTRY368&&ENTRY368._test&&ENTRY368._test.wornOf
   ?ENTRY368._test.wornOf(p):null;
  if(!w&&window.AV259&&AV259._297&&AV259._297.worn)w=AV259._297.worn(AV259._297.data());
  if(w){w=Object.assign({},w);
   /* 舊檔案寵物可能是 cat/none：正規化為現行項目編號，唔改儲存 */
   if(w.pet&&w.pet.indexOf('pet_')!==0)w.pet='pet_'+w.pet;
   if(!w.pet)w.pet='pet_none';return w}}catch(e){}
 return null}
function stageHTML(w){try{let A=window.AV259&&AV259._297;
  if(A&&A.stage&&w)return A.stage(w,{})}catch(e){}return ''}
function heroHTML(){let w=worn();if(!w)return '';
 /* 目前透明全身造型（眼鏡帽飾照現行錨點）；唔套相框、寵物分開企腳邊 */
 let h=stageHTML(Object.assign({},w,{pet:'pet_none',frame:'frame_none'}));
 /* 現行服裝原圖米色底：換同一正方形畫布的去背版（68套逐張審查），眼鏡帽飾錨點不變；
    去背包未到時透明佔位，失敗仍有寵物怪物和題目，不套白卡 */
 if(w.outfit&&String(w.outfit).indexOf('out_')===0)
  h=h.replace(/<img class="avimg295" src="[^"]+"/,
   '<img class="avimg295" data-rpgimg="'+(w.gender==='boy'?'rpg374h':'rpg374g')+':'+w.outfit+'" src="'+PX+'"');
 return h}
function petSrc(){let w=worn();if(!w||w.pet==='pet_none')return '';
 let h=stageHTML(Object.assign({},w,{frame:'frame_none'}));
 let m=/class="avpet299" src="([^"]+)"/.exec(h);return m?m[1]:''}
function actors(m,pet=true){let ps=pet?petSrc():'';
 return '<div class="actor meActor">'+heroHTML()+'</div>'+
 '<div class="actor petActor">'+(ps?'<img class="pet" src="'+ps+'" alt="">':'')+'</div>'+
 (m?'<div class="actor monActor">'+im(m.img,'mon')+'</div>':'')}
function scene(cls,zi,m,extra='',pet=true){return '<section class="scene '+cls+' z'+zi+'">'+im(ZONES[zi].stage,'bg')+actors(m,pet)+extra+'</section>'}
function art(zi,img,cls=''){return '<div class="art" data-rpgbg="'+ZONES[zi].stage+'">'+im(img,cls)+'</div>'}
function top(back){return '<div class="top">'+(back?'<button class="back" data-testid="back" onclick="RPG374.back()"><span class="chip rpg375chip">\u2190 '+(EB===2?'Back':'返回') /* v375: 中英對照裝飾層會加一份 Back */+'</span></button>':'<button class="back" data-testid="back" onclick="RPG374.exit()"><span class="chip rpg375chip">\u2190 '+t('遊戲樂園','Games')+'</span></button>')+
 '<div class="controls"><button class="pill" data-testid="lang" onclick="RPG374.lang()">'+['中文','中＋EN','EN'][EB]+'</button><button class="pill" data-testid="voice" onclick="RPG374.voice()">'+(EB===2?(VM==='yue'?'Cantonese':'Mandarin'):(VM==='yue'?'粵語':'國語'))+'</button></div></div>'}
function go(name,data){stopVoice();view=Object.assign({name},data||{});
 if(view.zone==null&&view.stage!=null)view.zone=Math.floor(view.stage/20);
 render();try{window.scrollTo(0,0)}catch(e){}}
function unlocked(i){return i===0||!!S.stages[i-1]}
/* 生字預覽：21–100 關只預覽本關 5 個新字（複習字之前已介紹）；1–20 關保留「未學未看」邏輯。 */
function newChars(i){let learned=learnedSet(),pool=i>=20?stageNew(i):stageChars(i);
 return pool.filter(d=>!learned.has(d.c)&&!(S.seenNew||{})[d.c])}
function gateCard(){let g=gateInfo();
 return '<section class="qcard z0 themed" data-testid="gate"><div class="qtype">'+t('適合完成 K2 的小朋友','For children who have finished K2')+'</div>'+
 '<p class="feedback">'+t('基礎字 '+g.count+' / '+g.total,'Foundation characters '+g.count+' / '+g.total)+'</p>'+
 '<div class="progress"><i style="width:'+Math.round(g.count/Math.max(1,g.total)*100)+'%"></i></div>'+
 '<p class="sub">'+(g.ok?t('你已有足夠中文字基礎，可以開始冒險。五個區域由淺入深，新字會先一起看一次。','You have enough Chinese to begin. Five zones get harder slowly, and new characters are previewed first.')
 :t('先完成 N、K1 和 K2 的 85 個基礎字，再來雪地冒險會更容易。還差 '+(g.total-g.count)+' 個字，慢慢學，不用急。','Finish the 85 N, K1 and K2 foundation characters first. '+(g.total-g.count)+' to go — take your time.'))+'</p></section>'}
function home(){let m=MONSTERS[0],g=gateInfo();return top(false)+'<h1>'+t('雪地文字冒險','Snowy Word Adventure')+'</h1><p class="sub">'+t('答對中文字，幫雪怪解開冰封。沒有打鬥，也沒有抽獎。','Answer Chinese questions to free the word crystals. No fighting and no luck draws.')+'</p>'+
 scene('hero',0,m)+
 '<div class="stats"><div class="stat"><b>Lv '+level()+'</b><span>'+t('冒險等級','Level')+'</span></div><div class="stat"><b>'+S.xp+'</b><span>'+t('經驗','XP')+'</span></div><div class="stat"><b>★ '+totalStars()+'</b><span>'+t('關卡星','Stage stars')+'</span></div></div>'+
 gateCard()+
 '<div class="nav"><button class="big" data-testid="stages" '+(g.ok?'onclick="RPG374.go(\'zones\')"':'disabled')+'>'+t('開始冒險','Adventure')+'</button><button class="big teal" data-testid="equipment" onclick="RPG374.go(\'equipment\')">'+t('專用裝備','Equipment')+'</button><button class="big teal" data-testid="dex" onclick="RPG374.go(\'dex\')">'+t('雪怪圖鑑','Friends')+'</button><button class="big" data-testid="help" onclick="RPG374.go(\'help\')">'+t('怎樣玩','How to play')+'</button></div>'+
 '<p class="sub">'+t('五個區域共 100 關，每關 8 個字、12 題，答對 9 題過關。可以重玩取得三星。','100 stages in five zones. 8 characters and 12 questions each stage; get 9 right to clear it.')+'</p>'}
function zones(){if(!gateInfo().ok)return top(true)+'<h2>'+t('雪地文字冒險','Snowy Word Adventure')+'</h2>'+gateCard();
 return top(true)+'<h2>'+t('選擇區域','Choose a zone')+'</h2><div class="zones" data-testid="zones">'+ZONES.map((z,zi)=>{
  let mine=STAGES.filter(s=>s.zone===zi),done=mine.filter(s=>S.stages[s.index]).length;
  let stars=mine.reduce((a,s)=>a+((S.stages[s.index]||{}).stars||0),0);
  return '<button class="zone z'+zi+'" data-testid="zone-'+zi+'" data-zone="'+zi+'" onclick="RPG374.openZone('+zi+')">'+im('rpg374t:zone'+zi)+
   '<b>'+(zi+1)+'. '+t(z.zh,z.en)+'</b><small>'+t('第 '+(zi*20+1)+'–'+(zi*20+20)+' 關 · 完成 '+done+' / '+mine.length+' · ★ '+stars,
    'Stages '+(zi*20+1)+'–'+(zi*20+20)+' · Cleared '+done+' / '+mine.length+' · ★ '+stars)+'</small></button>'}).join('')+'</div>'}
function stages(){if(!gateInfo().ok)return top(true)+'<h2>'+t('雪地文字冒險','Snowy Word Adventure')+'</h2>'+gateCard();
 let zi=view.zone||0,z=ZONES[zi],mine=STAGES.filter(s=>s.zone===zi);
 return top(true)+'<h2>'+t(z.zh,z.en)+'</h2>'+scene('banner',zi,monsterFor(zi*20),'',false)+
  (mine.length?'<div class="stages">'+mine.map(s=>{let i=s.index,m=monsterFor(i),r=S.stages[i],u=unlocked(i);
   return '<button class="stage z'+zi+' '+(u?'':'locked')+'" data-testid="stage-'+i+'" data-stage="'+s.n+'" '+(u?'onclick="RPG374.start('+i+')"':'disabled')+'>'+art(zi,m.img)+'<b>'+s.n+'. '+t(s.place,s.placeEn)+'</b><small>'+[...s.chars].join(' ')+'</small>'+(REORDER_COUNTS[s.n]?'<small>'+t('頭目句子','Boss sentences')+' × '+REORDER_COUNTS[s.n]+'</small>':'')+'<span class="stars">'+(r?'★'.repeat(r.stars)+'☆'.repeat(3-r.stars):u?'☆☆☆':'🔒')+'</span></button>'}).join('')+'</div>'
  :'<p class="sub">'+t('這一區的內容還在準備。','This zone is still being prepared.')+'</p>')}
function help(){return top(true)+'<h2>'+t('怎樣玩','How to play')+'</h2><div class="qcard z0 themed" style="text-align:left"><p>'+t('五個區域由淺入深：聽聲音、看清楚的圖、組詞、認部首、分辨形近字、讀短句。每 5 關最後要把詞塊砌回句子。答錯的字會在同一關再出現。','Five zones get harder slowly: listen, clear pictures, words, radicals, look-alike characters and short sentences. Every fifth stage ends by rebuilding sentences from word tiles. Missed characters return in the same stage.')+'</p><p>'+t('連續答對 4 題會有一次冰晶閃光，多得經驗；它不會改變對錯或過關分數。','Four correct answers in a row make a crystal flash for bonus XP. It never changes answers or the pass score.')+'</p><p>'+t('裝備只作外觀和收藏，按寫明的條件取得，不用星星購買。取得後會同時加入「個人造型」的冒險裝備，隨時可以穿戴。','Equipment is only for looks and collecting, earned by clear goals and never bought with stars. Earned gear also appears under Adventure Gear in My Look, ready to wear.')+'</p></div>'}
/* ---------- 題型資格 ----------
   每種題只在合格時出，否則按 fallback 鏈退到合格題型；listen 永遠合格，保證湊足題數。 */
function sentenceFor(d,cum){
 let cands=[];
 if(d.pair&&d.pair.sentence)cands.push(d.pair.sentence);
 /* d.s/d.sw 是字卡故事（長）：只抽其中含本字、無引號的短分句；d.s 本身夠短時整句亦可入圍。 */
 [d.sw,d.s].forEach(x=>{if(!x)return;
  if([...x].length<=18)cands.push(x);
  String(x).split(/[。！？；，、：\n]/).forEach(p=>{p=p.trim();if(p)cands.push(p)})});
 let ok=cands.filter(x=>{let h=han(x);
  return x.includes(d.c)&&!/[「」『』“”"]/.test(x)&&!/^就是/.test(x)&&!['中間一條線穿過','多就是很多','大大的愛心'].includes(x)&&h.length>=5&&h.length<=16&&allCumulative(x,cum)});
 ok.sort((a,b)=>((b.includes(d.w)?1:0)-(a.includes(d.w)?1:0))||(han(a).length-han(b).length));
 return ok[0]||''}
const ELIGIBLE={
 picture(d,i,cum){return pictureOk(d)},
 listen(d,i,cum){return !!d},
 word(d,i,cum){return !!(d.w&&[...d.w].length>=2&&d.w.includes(d.c)&&allCumulative(d.w,cum))},
 radical(d,i,cum){return !!radName(d)&&new Set(CH.map(radName).filter(Boolean)).size>=4},
 look(d,i,cum){return !!(d.pair&&d.pair.other&&d.pair.other!==d.c&&cum.has(d.pair.other)&&BYC[d.pair.other])},
 sentence(d,i,cum){return !!sentenceFor(d,cum)}};
function isEligible(type,d,i,cum){d=asChar(d);if(!d||!ELIGIBLE[type])return false;
 return !!ELIGIBLE[type](d,i,cum||cumulative(i))}
function eligibility(d,i){let cum=cumulative(i),o={};Object.keys(ELIGIBLE).forEach(k=>o[k]=isEligible(k,d,i,cum));return o}
/* 干擾項：字選項只用累積字彙。早期差異大（避形近／同部首），之後逐步同級／同部首／本關字／形近。
   永遠守：圖片衝突表、題面已出現的字、代入不可形成字庫已知詞。 */
function distractors(d,i,cum,type,text,pos,required){
 let banned=new Set([d.c].concat(required||[]));
 if(type==='picture')[...PICTURE_AUDIT[d.c]].forEach(c=>banned.add(c));
 if(text)han(text).forEach(c=>banned.add(c));
 if(i<8&&d.pair)banned.add(d.pair.other);
 let stageSet=new Set(stageChars(i).map(x=>x.c)),rad=radName(d);
 let pool=[...cum].map(c=>BYC[c]).filter(x=>x&&!banned.has(x.c));
 if(text&&pos!=null&&pos>=0)pool=pool.filter(x=>!formsKnownWord(text,pos,x.c));
 let scored=pool.map(x=>{let s=Math.random()*3;
  if(i<8){if(rad&&radName(x)===rad)s-=4;if(x.L===d.L)s+=1}
  else{if(x.L===d.L)s+=3;if(rad&&radName(x)===rad)s+=4;if(stageSet.has(x.c))s+=2;
   if(d.pair&&x.c===d.pair.other)s+=5;if(i>=60&&x.g&&d.g&&x.g===d.g)s+=2}
  return{x,s}}).sort((a,b)=>b.s-a.s);
 return scored.map(o=>o.x.c)}
function tryQuestion(d,i,cum,type){
 if(!isEligible(type,d,i,cum))return null;
 let base={d,type,stage:i,answered:false,correct:false,review:!!d._review};
 if(type==='radical'){
  let ans=radName(d),seen=new Set([ans]),names=[];
  /* 部首選項不受累積字彙限制（是部首名，不是字），但先用累積字見過的部首。 */
  shuffle([...cum].map(c=>BYC[c]).filter(Boolean)).concat(shuffle(CH)).forEach(x=>{
   let r=radName(x);if(r&&!seen.has(r)&&names.length<3){seen.add(r);names.push(r)}});
  if(names.length<3)return null;
  return Object.assign(base,{answer:ans,correctAnswer:ans,radical:ans,options:shuffle([ans].concat(names))})}
 if(type==='picture'){
  let ds=distractors(d,i,cum,type,'',null,[]).slice(0,3);if(ds.length<3)return null;
  return Object.assign(base,{answer:d.c,correctAnswer:d.c,options:shuffle([d.c].concat(ds))})}
 if(type==='listen'){
  let ds=distractors(d,i,cum,type,d.w||d.c,null,[]).slice(0,3);if(ds.length<3)return null;
  return Object.assign(base,{answer:d.c,correctAnswer:d.c,word:d.w||d.c,options:shuffle([d.c].concat(ds))})}
 if(type==='word'){
  let pos=[...d.w].indexOf(d.c),ds=distractors(d,i,cum,type,d.w,pos,[]).slice(0,3);
  if(ds.length<3)return null;
  return Object.assign(base,{answer:d.c,correctAnswer:d.c,word:d.w,promptText:d.w.split(d.c).join('？'),
   options:shuffle([d.c].concat(ds))})}
 if(type==='sentence'){
  let sen=sentenceFor(d,cum);if(!sen)return null;
  let pos=[...sen].indexOf(d.c),ds=distractors(d,i,cum,type,sen,pos,[]).slice(0,3);
  if(ds.length<3)return null;
  return Object.assign(base,{answer:d.c,correctAnswer:d.c,sentence:sen,word:d.w,
   promptText:sen.split(d.c).join('？'),options:shuffle([d.c].concat(ds))})}
 if(type==='look'){
  let other=d.pair.other,sen=(d.pair.sentence&&d.pair.sentence.includes(d.c)&&allCumulative(d.pair.sentence,cum))?d.pair.sentence:'';
  let text=sen||d.pair.word||d.w||d.c,pos=sen?[...sen].indexOf(d.c):null;
  /* 必含形近字；其餘兩個守衝突／已知詞。句子不合格時改聽詞分辨。 */
  let ds=distractors(d,i,cum,type,text,pos,[other]).filter(c=>c!==other).slice(0,2);
  if(ds.length<2)return null;
  return Object.assign(base,{answer:d.c,correctAnswer:d.c,mode:sen?'sentence':'listen',
   sentence:sen||null,word:d.pair.word||d.w,other,
   promptText:sen?sen.split(d.c).join('？'):'',options:shuffle([d.c,other].concat(ds))})}
 return null}
/* 每區 slot pattern（12 位；頭目關字題較少，取頭幾位）。第 1 區保留現有前／中／後邏輯，另加合格檢查。 */
const PATTERNS={
 1:['listen','word','radical','word','listen','picture','word','radical','listen','word','radical','word'],
 2:['word','look','radical','sentence','listen','word','look','sentence','radical','word','sentence','look'],
 3:['sentence','word','sentence','look','sentence','radical','sentence','word','sentence','look','sentence','radical'],
 4:['sentence','look','word','radical','sentence','look','sentence','word','radical','sentence','look','word']};
const FALLBACKS={
 picture:['picture','listen','word'],
 listen:['listen','word'],
 word:['word','listen','radical'],
 radical:['radical','word','listen'],
 look:['look','sentence','word','listen'],
 sentence:['sentence','word','look','radical','listen']};
function questionType(d,stage,slot){d=asChar(d);let z=Math.floor(stage/20);
 if(z===0){
  if(stage<8)return pictureOk(d)&&slot%2===0?'picture':'listen';
  if(stage<14)return ['word','listen',pictureOk(d)?'picture':'word'][(slot+stage)%3];
  if(d.pair&&slot%2===0)return 'look';
  return ['word','listen','word',pictureOk(d)?'picture':'word'][(slot+stage)%4]}
 return PATTERNS[z][slot%12]}
function makeQuestion(d,stage,slot,forced){d=asChar(d);if(!d)return null;
 let cum=cumulative(stage),want=forced||questionType(d,stage,slot);
 let chain=(FALLBACKS[want]||[want,'listen']).slice();
 if(stage<8)chain=chain.filter(x=>['picture','listen'].includes(x)).concat('listen');
 else if(stage<14)chain=chain.filter(x=>x!=='look');
 for(let ty of chain){let q=tryQuestion(d,stage,cum,ty);if(q)return q}
 return tryQuestion(d,stage,cum,'listen')}
/* ---------- 頭目重組 ---------- */
function reorderData(i,content){let c=content||CONTENT;
 return (c&&c.reorder&&Array.isArray(c.reorder[i+1]))?c.reorder[i+1]:[]}
function makeReorder(row,i){
 let correct=(row.tiles||[]).map(String),tiles=shuffle(correct);
 for(let k=0;k<24&&JSON.stringify(tiles)===JSON.stringify(correct)&&correct.length>1;k++)tiles=shuffle(correct);
 let pic=(row.pic&&pictureOk(BYC[row.pic]))?row.pic:null;
 let d=(pic&&BYC[pic])||stageChars(i)[0]||CH[0];
 return{d,type:'reorder',stage:i,tiles,correctTiles:correct,answerTiles:correct,
  sentence:correct.join(''),answer:correct.join(''),correctAnswer:correct.join(''),
  pic,picked:[],attempts:0,heard:0,speakCount:0,hint:'',answered:false,correct:false,review:false}}
function buildStageQuestions(i){
 let rows=reorderData(i).slice(0,3),charCount=12-rows.length,chars=stageChars(i);
 if(!chars.length)return[];
 /* v375 去重：先出本關每字一次；鞏固字相隔至少四題且必須換題型。
    本關字沒有第二種合資格題型時，改用累積字彙的複習字，絕不原題重出，
    亦不改課程字序、頭目位置或總題數。 */
 let cum=cumulative(i),used={},qs=[];
 shuffle(chars).slice(0,Math.min(chars.length,charCount)).forEach((d,slot)=>{
   let q=makeUnique375(d,i,slot,[]);qs.push(q);used[d.c]=[q.type]});
 while(qs.length<charCount){
  let slot=qs.length,q=null;
  let pool=shuffle(chars).filter(d=>{
    let last=qs.map(x=>x.d.c).lastIndexOf(d.c);return slot-last>=4});
  pool.sort((a,b)=>((pictureOk(b)?2:0)+(isEligible('word',b,i,cum)?1:0))
                   -((pictureOk(a)?2:0)+(isEligible('word',a,i,cum)?1:0)));
  for(let d of pool){q=makeUnique375(d,i,slot,used[d.c]||[]);if(q)break}
  if(!q){let extra=shuffle([...cum].slice(-80).map(c=>BYC[c]).filter(d=>d&&!used[d.c]));
   for(let d of extra){q=makeUnique375(d,i,slot,[]);if(q)break}}
  if(!q)q=makeQuestion(chars[slot%chars.length],i,slot);
  qs.push(q);(used[q.d.c]=used[q.d.c]||[]).push(q.type)}
 return qs.concat(rows.map(r=>makeReorder(r,i)))}
function makeUnique375(d,i,slot,avoid,review){
 let cum=cumulative(i),want=questionType(d,i,slot);
 let chain=[...new Set((FALLBACKS[want]||[]).concat(
   ['picture','listen','word','sentence','look','radical']))];
 /* 獨立驗證修正：守原課程題型門檻——首 8 關只看圖／聽聲（錯字再現
    無第二種時才容許組詞支架），14 關前無形近字，41 關起無圖片題。 */
 if(i<8&&!review)chain=chain.filter(x=>['picture','listen'].includes(x));
 if(i<14&&!review)chain=chain.filter(x=>x!=='look'&&x!=='sentence');
 if(i>=40)chain=chain.filter(x=>x!=='picture');
 for(let ty of chain){if(avoid.includes(ty))continue;
  let q=tryQuestion(d,i,cum,ty);if(q)return q}
 /* 錯字只有一種合資格題型時，用該字自己的詞語作組詞支架（選項仍只用
    累積字彙），保證答錯字同關再現且不重出原題；正常出題不走此路。 */
 if(review&&!avoid.includes('word')&&d.w&&[...d.w].length>=2&&d.w.includes(d.c)){
  let pos=[...d.w].indexOf(d.c),ds=distractors(d,i,cum,'word',d.w,pos,[]).slice(0,3);
  if(ds.length===3)return{d,type:'word',stage:i,answered:false,correct:false,review:true,
   answer:d.c,correctAnswer:d.c,word:d.w,promptText:d.w.split(d.c).join('？'),
   options:shuffle([d.c].concat(ds))}}
 return avoid.length?null:makeQuestion(d,i,slot)}
/* ---------- 內容驗證（可傳入故意損壞的副本） ---------- */
function validateContent(content,stages){
 let errors=[],c=content===undefined?CONTENT:content;
 if(!c){errors.push('content:missing');return errors}
 let rows=Array.isArray(c.stages)?c.stages:[];
 if(rows.length!==80)errors.push('content.stages:expected-80-got-'+rows.length);
 let seenN={};
 rows.forEach(r=>{if(!r||!(r.n>=21&&r.n<=100)){errors.push('content.stages:bad-n-'+(r&&r.n));return}
  if(seenN[r.n])errors.push('stage-'+r.n+':duplicate');seenN[r.n]=1;
  if([...String(r.new||'')].length!==5)errors.push('stage-'+r.n+':new-not-5');
  if([...String(r.review||'')].length!==3)errors.push('stage-'+r.n+':review-not-3')});
 for(let n=21;n<=100;n++)if(!seenN[n])errors.push('stage-'+n+':missing');
 let list=stages?(stages.length&&stages[0]&&stages[0].chars!==undefined?stages:buildStages({stages,reorder:c.reorder})):buildStages(c);
 list=list.slice().sort((a,b)=>a.index-b.index);
 if(list.length!==100)errors.push('stages:expected-100-got-'+list.length);
 validatePictureWhitelist(Object.keys(PICTURE_AUDIT).join('')).forEach(e=>errors.push('picture-whitelist:'+e));
 list.forEach(s=>{let i=s.index,chars=[...s.chars];
  if(chars.length!==8)errors.push('stage-'+s.n+':chars-not-8');
  if(new Set(chars).size!==chars.length)errors.push('stage-'+s.n+':duplicate-char');
  chars.forEach(x=>{if(!BYC[x])errors.push('stage-'+s.n+':unknown-char-'+x)});
  if(s.n>=21){let before=cumulativeBefore(i,list);
   [...s.new].forEach(x=>{if(before.has(x))errors.push('stage-'+s.n+':new-already-seen-'+x)});
   [...s.review].forEach(x=>{if(!before.has(x))errors.push('stage-'+s.n+':review-not-before-'+x)})}
  let rowsR=(c.reorder&&c.reorder[s.n])||[],want=REORDER_COUNTS[s.n]||0;
  if(!Array.isArray(rowsR))errors.push('stage-'+s.n+':reorder-not-array');
  else{
   if(rowsR.length!==want)errors.push('stage-'+s.n+':reorder-count-'+rowsR.length+'-expected-'+want);
   if(12-rowsR.length<8)errors.push('stage-'+s.n+':reorder-eats-character-questions');
   let cum=cumulative(i,list);
   rowsR.forEach((r,k)=>{let at='stage-'+s.n+'-reorder-'+(k+1),tiles=(r&&r.tiles)||[];
    if(!Array.isArray(tiles)||tiles.length<3||tiles.length>8)errors.push(at+':tiles-'+(Array.isArray(tiles)?tiles.length:'not-array'));
    if(Array.isArray(tiles)&&tiles.some(x=>!String(x||'').trim()))errors.push(at+':empty-tile');
    let sen=Array.isArray(tiles)?tiles.join(''):'';
    han(sen).forEach(x=>{if(!cum.has(x))errors.push(at+':not-cumulative-'+x)});
    if(r&&r.pic){if(!pictureOk(BYC[r.pic]))errors.push(at+':pic-not-whitelist-'+r.pic);
     if(s.n>=81)errors.push(at+':pic-after-80')}})}});
 Object.keys(c.reorder||{}).forEach(n=>{if(!REORDER_COUNTS[n])errors.push('reorder:unexpected-stage-'+n)});
 return errors}
function preview(){let i=view.stage,news=newChars(i),zi=Math.floor(i/20);
 return top(true)+'<h2>'+t('本關生字','New characters')+'</h2>'+scene('banner',zi,monsterFor(i),'',false)+'<p class="sub">'+t('先看一看、聽一聽，再開始冒險。','Look and listen first, then begin.')+'</p>'+
 '<div class="cards" data-testid="preview">'+news.map(d=>'<article class="card center z'+zi+'">'+charIm(d.c,'previmg')+'<div class="prompt">'+esc(d.c)+'</div>'+(allCumulative(d.w,cumulative(i))?'<p><b>'+esc(d.w)+'</b></p>':'')+((typeof EB!=='undefined'&&EB)?'<p class="sub" data-lang375="1">'+esc((window.EN&&EN[d.c])||'')+((window.ENW&&ENW[d.w])?' · '+esc(ENW[d.w]):'')+'</p>':'')+'<p class="sub" data-lang375="1">'+esc((typeof rj==='function')?rj(d):(d.j||''))+'</p>'+'<button class="pill" data-testid="say-'+esc(d.c)+'" onclick="RPG374.sayChar(\''+esc(d.c)+'\')">🔊 '+t('聽一聽','Listen')+'</button></article>').join('')+'</div>'+
 '<div class="nav themed z'+zi+'"><button class="big" data-testid="begin" onclick="RPG374.begin('+i+')">'+t('開始冒險','Begin')+'</button></div>'}
function start(stage){stopVoice();ensureS();if(!gateInfo().ok||!stageDef(stage)||!unlocked(stage))return go('home');
 if(newChars(stage).length)return go('preview',{stage});return begin(stage)}
function begin(stage){stopVoice();ensureS();if(!gateInfo().ok||!stageDef(stage)||!unlocked(stage))return go('home');S.seenNew=S.seenNew||{};newChars(stage).forEach(d=>S.seenNew[d.c]=1);
 G={stage,i:0,score:0,streak:0,special:0,xp:0,qs:buildStageQuestions(stage),feedback:'',earned:0,full:false,newEquip:[],finished:false};
 S.dex[monsterFor(stage).id]=1;save();go('battle',{stage})}
function speakBtn(label){return '<button class="pill" data-testid="speak" onclick="RPG374.sayCurrent()">🔊 '+(label||t('聽一聽','Listen'))+'</button>'}
function prompt(q){let d=q.d;
 if(q.type==='picture')return '<div class="qtype">'+t('看圖選字','Picture')+'</div>'+charIm(d.c,'qimg');
 if(q.type==='listen')return '<div class="qtype">'+t('聽聲音選字','Listen')+'</div><p><button class="speak" data-testid="speak" aria-label="Listen" onclick="RPG374.sayCurrent()">🔊</button></p>';
 if(q.type==='radical')return '<div class="qtype">'+t('認部首','Radical')+'</div><div class="prompt">'+esc(d.c)+'</div><p class="sub">'+t('這個字的部首是哪一個？','Which radical does this character have?')+'</p>'+speakBtn();
 if(q.type==='look')return '<div class="qtype">'+t('形近字','Look-alike')+'</div>'+(q.mode==='sentence'
   ?'<div class="prompt small">'+esc(q.promptText)+'</div>'+speakBtn()
   :'<p><button class="speak" data-testid="speak" aria-label="Listen" onclick="RPG374.sayCurrent()">🔊</button></p><p class="sub">'+t('聽一聽，選出正確的字。','Listen and choose the right character.')+'</p>');
 if(q.type==='sentence')return '<div class="qtype">'+t('讀短句','Short sentence')+'</div><div class="prompt small">'+esc(q.promptText)+'</div>'+speakBtn();
 return '<div class="qtype">'+t('聽一聽，組詞','Listen, then complete the word')+'</div><div class="prompt">'+esc(q.promptText||d.w.split(d.c).join('？'))+'</div>'+speakBtn()}
function reorderPrompt(q){
 let full=q.picked.length===q.tiles.length,once=G.stage>=80;
 return '<div data-testid="reorder"><div class="qtype">'+t('頭目句子：把詞塊砌回句子','Boss sentence: rebuild the sentence')+'</div>'+
 (q.pic&&BYC[q.pic]?charIm(q.pic,'qimg','reorder-pic'):'')+
 '<div class="picked" data-testid="reorder-picked">'+(q.picked.length?q.picked.map(k=>'<span>'+esc(q.tiles[k])+'</span>').join(''):'<span class="sub">'+t('點下面的詞塊','Tap the word tiles below')+'</span>')+'</div>'+
 (q.hint?'<p class="feedback" data-testid="reorder-hint">'+q.hint+'</p>':'')+
 '<div class="tiles">'+q.tiles.map((x,k)=>'<button class="tile" data-testid="tile-'+k+'" data-tile="'+esc(x)+'" data-tile-index="'+k+'" '+
   ((q.answered||q.picked.includes(k))?'disabled':'onclick="RPG374.tile('+k+')"')+'>'+esc(x)+'</button>').join('')+'</div>'+
 '<div class="tiletools">'+
  '<button class="pill" data-testid="reorder-speak" '+((once&&q.heard>=1)?'disabled':'onclick="RPG374.reorderSpeak()"')+'>🔊 '+t(once?(q.heard>=1?'已聽一次':'聽一次'):'聽整句',once?(q.heard>=1?'Heard once':'Listen once'):'Hear the sentence')+'</button>'+
  '<button class="pill" data-testid="reorder-undo" '+(q.answered||!q.picked.length?'disabled':'onclick="RPG374.reorderUndo()"')+'>'+t('退回','Undo')+'</button>'+
  '<button class="pill" data-testid="reorder-clear" '+(q.answered?'disabled':'onclick="RPG374.reorderClear()"')+'>'+t('清除','Clear')+'</button></div>'+
 '<button class="big" data-testid="reorder-check" '+((full&&!q.answered)?'onclick="RPG374.reorderCheck()"':'disabled')+'>'+t('檢查','Check')+'</button></div>'}
function battle(){if(!G)return stages();let q=G.qs[G.i],m=monsterFor(G.stage),zi=Math.floor(G.stage/20),boss=!!REORDER_COUNTS[G.stage+1];
 return top(true)+'<h2>'+(G.stage+1)+'. '+t(PLACES[G.stage],PLACES_EN[G.stage])+'</h2>'+
 '<div class="progress z'+zi+'"><i style="width:'+Math.round((G.i+(q.answered?1:0))/12*100)+'%"></i></div>'+
 scene('battle'+(G.flash?' hit':'')+(q.answered&&q.correct?' correct':''),zi,m,
  '<span class="badge qnum">'+(G.i+1)+' / 12 · ✓ '+G.score+(G.streak>=2?' · 🔥 '+G.streak:'')+'</span>'+
  (boss?'<span class="badge bossbadge">⭐ '+t('頭目關','Boss')+'</span>':'')+
  '<span class="badge crystals">❄️ '+Math.max(0,9-G.score)+'</span>')+
 '<section class="qcard themed z'+zi+'" data-qtype="'+q.type+'">'+(q.type==='reorder'?reorderPrompt(q)
   :prompt(q)+'<div class="opts">'+q.options.map(c=>'<button class="opt '+([...c].length>1?'long ':'')+(q.answered&&c===q.answer?'good':q.answered&&c===q.picked?'bad':'')+'" data-answer="'+esc(c)+'" '+(q.answered?'disabled':'onclick="RPG374.answer(this.dataset.answer)"')+'>'+esc(c)+'</button>').join('')+'</div>')+
 (G.feedback?'<div class="feedback" data-testid="feedback">'+G.feedback+'</div><button class="big" data-testid="next" onclick="RPG374.next()">'+t(G.i===11?'看結果':'下一題',G.i===11?'Results':'Next')+'</button>':'')+'</section>'}
function scoreQuestion(q,correct){q.answered=true;q.correct=correct;G.flash=false;
 if(correct){G.score++;G.streak++;G.xp+=10;
  if(G.streak%4===0){G.special++;G.xp+=10;G.flash=true;return '✨ '+t('連續答對 4 題，冰晶閃光！','Four in a row — crystal flash!')+'<br>'}
  return '✓ '+t('答對了！','Correct!')+'<br>'}
 G.streak=0;return t('再看一次：','Look again: ')+'<br>'}
function answer(c){if(!G)return;let q=G.qs[G.i];if(q.answered||q.type==='reorder')return;stopVoice();
 q.picked=c;let correct=c===q.answer;
 G.feedback=scoreQuestion(q,correct);
 if(correct)delete S.review[q.d.c];
 else{S.review[q.d.c]=(S.review[q.d.c]||0)+1;
  /* 答錯字同關再現：只替換之後非重組題位（取最後一個），永不吃掉頭目題；無位則只記 review。 */
  let later=G.qs.map((x,k)=>k).filter(k=>k>G.i&&G.qs[k].type!=='reorder');
  if(later.length&&!later.some(k=>G.qs[k].d.c===q.d.c)){
   let at=later[later.length-1],d=Object.assign({},q.d,{_review:true});
   let avoid=G.qs.filter((x,k)=>k!==at&&x.d&&x.d.c===q.d.c&&x.type!=='reorder').map(x=>x.type);
   let _rq=makeUnique375(d,G.stage,at,avoid,true);if(_rq)G.qs[at]=_rq}}
 G.feedback+='<b style="font-size:30px">'+esc(q.d.c)+'</b> · '+esc(q.d.w||'')+
  (q.type==='radical'?'<br><small>'+t('部首：','Radical: ')+esc(q.radical)+'</small>':'')+
  (q.type==='sentence'?'<br><small>'+esc(q.sentence)+'</small>':'')+
  (q.type==='look'&&q.d.pair&&q.d.pair.hint?'<br><small>'+esc(EB===2?q.d.pair.hint[2]:VM==='cmn'?q.d.pair.hint[1]:q.d.pair.hint[0])+'</small>':'');
 save();render()}
function tile(k){if(!G)return;let q=G.qs[G.i];
 if(q.type!=='reorder'||q.answered||q.picked.includes(k))return;q.picked.push(k);render()}
function reorderClear(){if(!G)return;let q=G.qs[G.i];if(q.type==='reorder'&&!q.answered){q.picked=[];render()}}
function reorderUndo(){if(!G)return;let q=G.qs[G.i];if(q.type==='reorder'&&!q.answered){q.picked.pop();render()}}
function reorderSpeak(){if(!G)return;let q=G.qs[G.i];if(q.type!=='reorder')return;
 if(G.stage>=80&&q.heard>=1)return; /* 第 81–100 關只可聽一次 */
 q.heard++;q.speakCount=q.heard;speak(q.sentence);render()}
function reorderCheck(){if(!G)return;let q=G.qs[G.i];
 if(q.type!=='reorder'||q.answered||q.picked.length!==q.tiles.length)return;stopVoice();
 let got=q.picked.map(k=>q.tiles[k]);
 if(JSON.stringify(got)===JSON.stringify(q.correctTiles)){
  G.feedback=scoreQuestion(q,true)+'<b>'+esc(q.sentence)+'</b>';save();render();return}
 q.attempts++;
 if(q.attempts===1){ /* 第一次錯：給第一個詞提示、清空再試，不扣死；再試答對照計答對 */
  q.picked=[];q.hint=t('提示：句子由「'+q.correctTiles[0]+'」開始。再試一次。',
   'Hint: the sentence starts with “'+q.correctTiles[0]+'”. Try again.');render();return}
 G.feedback=scoreQuestion(q,false)+t('正確句子：','The sentence is: ')+'<b>'+esc(q.sentence)+'</b>';
 han(q.sentence).forEach(c=>{if(stageChars(G.stage).some(d=>d.c===c))S.review[c]=(S.review[c]||0)+1});
 save();render()}
function earn(token){try{return !!(window.AV259Earn&&AV259Earn(token))}catch(e){return false}}
function finish(){if(G.finished)return go('result',{stage:G.stage});G.finished=true;
 let pass=G.score>=9,stars=G.score===12?3:G.score>=10?2:pass?1:0;G.pass=pass;G.stars=stars;S.xp+=G.xp;
 if(pass){let old=S.stages[G.stage]||{stars:0,best:0};S.stages[G.stage]={stars:Math.max(old.stars||0,stars),best:Math.max(old.best||0,G.score)};
  /* 中央入賬去重只在記憶：領星紀錄持久化在 rpg 欄位，重載同日同關不重複刷；只保留今日 */
  S.starClaims=S.starClaims||{};Object.keys(S.starClaims).forEach(k=>{if(k.indexOf(':'+today()+':')<0)delete S.starClaims[k]});
  for(let i=1;i<=stars;i++){let tok='rpg374:'+(prof()?prof().id:'p')+':'+today()+':'+G.stage+':'+i;
   if(!S.starClaims[tok]&&earn(tok)){S.starClaims[tok]=1;G.earned++}else G.full=true}
  EQUIP.forEach(e=>{if(!S.equip[e.id]&&e.test(S)){S.equip[e.id]=1;S.equipped[e.id]=1;G.newEquip.push(e)}})}
 save();go('result',{stage:G.stage})}
function next(){stopVoice();if(!G)return;if(G.i>=11)return finish();G.i++;G.feedback='';G.flash=false;render();window.scrollTo(0,0)}
function result(){if(!G)return home();let m=monsterFor(G.stage),zi=Math.floor(G.stage/20);
 return top(true)+scene('resultscene',zi,m)+'<section class="qcard center themed z'+zi+'"><h2>'+t(G.pass?'冰封解開了！':'差一點，再試一次',G.pass?'The crystals are free!':'So close — try again')+'</h2>'+
 '<div class="stars" style="font-size:36px">'+'★'.repeat(G.stars||0)+'☆'.repeat(3-(G.stars||0))+'</div><p class="feedback">'+t('答對 '+G.score+' / 12 · 經驗 +'+G.xp,'Correct '+G.score+' / 12 · XP +'+G.xp)+'</p>'+
 (G.pass?'<p>'+(G.earned?t('得到 '+G.earned+' 顆星星','Earned '+G.earned+' stars'):t('今日星星已滿或已領取，仍可繼續玩','Daily stars are full or already claimed; you can keep playing'))+'</p>':'')+
 G.newEquip.map(e=>'<div>'+im(e.img,'resultimg')+'<p><b>'+t('新裝備：'+e.zh,'New equipment: '+e.en)+'</b></p></div>').join('')+
 '<div class="nav"><button class="big" data-testid="replay" onclick="RPG374.start('+G.stage+')">'+t('重玩','Replay')+'</button><button class="big teal" data-testid="result-stages" onclick="RPG374.openZone('+Math.floor(G.stage/20)+')">'+t('關卡','Stages')+'</button></div></section>'}
function dex(){return top(true)+'<h2>'+t('雪怪圖鑑','Snow Friends')+'</h2><div class="cards" data-testid="dex-cards">'+MONSTERS.map(m=>'<article class="card z'+m.zone+'">'+art(m.zone,m.img,S.dex[m.id]?'':'unknown')+'<b>'+(S.dex[m.id]?t(m.zh,m.en):t('未遇見','Not met yet'))+'</b><small>'+t(ZONES[m.zone].zh,ZONES[m.zone].en)+'</small><p>'+(S.dex[m.id]?t(m.desc,m.descEn):t('繼續冒險便會遇見。','Keep exploring to meet this friend.'))+'</p></article>').join('')+'</div>'}
function equipment(){let eq=EQUIP.filter(e=>S.equipped[e.id]);
 return top(true)+'<h2>'+t('專用裝備','Adventure Equipment')+'</h2>'+scene('equipscene',0,null)+
 '<div class="equipslots" data-testid="equipped">'+(eq.length?eq.map(e=>im(e.img)).join(''):'<span class="sub">'+t('未裝備','Nothing equipped')+'</span>')+'</div>'+
 '<p class="sub">'+t('只作外觀和收藏，不改變答題分數。','For looks and collecting only; never changes scores.')+'</p><div class="cards">'+EQUIP.map(e=>'<article class="card themed z'+e.zone+'"><div class="art equipArt">'+im(e.img,S.equip[e.id]?'':'unknown')+'</div><b>'+t(e.zh,e.en)+'</b><p>'+t(e.cond,e.condEn)+'</p><button class="big '+(S.equipped[e.id]?'teal':'')+'" data-testid="equip-'+e.id+'" '+(S.equip[e.id]?'onclick="RPG374.toggleEquip(\''+e.id+'\')"':'disabled')+'>'+t(S.equipped[e.id]?'已裝備':S.equip[e.id]?'裝備':'未取得',S.equipped[e.id]?'Equipped':S.equip[e.id]?'Equip':'Locked')+'</button></article>').join('')+'</div>'}

function syncLang(){try{EB=(typeof window.EB!=='undefined')?window.EB:0}catch(e){}
 try{VM=(typeof window.VM!=='undefined'&&window.VM==='cmn')?'cmn':'yue'}catch(e){}}
function render(){syncLang();if(!ensureS())return;
 let z=el('v2zone');
 if(!z){z=document.createElement('div');z.id='v2zone';document.body.appendChild(z)}
 let tag=view.name+':'+(view.stage!=null?view.stage:(view.zone!=null?view.zone:''));
 z.innerHTML='<div id="rpg374root" data-rpg-view="'+tag+'">'
  +({home,zones,stages,battle,result,dex,equipment,help,preview}[view.name]||home)()+'</div>';
 try{show('v2zone')}catch(e){z.classList.remove('hide')}
 fillImgs();
 try{let f=z.querySelector('[data-testid="next"]')||z.querySelector('[data-testid="feedback"]');
  if(f&&f.getBoundingClientRect().bottom>innerHeight-88)window.scrollBy(0,f.getBoundingClientRect().bottom-(innerHeight-88))}catch(e){}}
function syncView(){ /* back370 以快照還原時，以畫面標記認返層級；戰鬥狀態不在時退回關卡 */
 try{let r=el('rpg374root');if(!r){stopVoice();return}
  let tag=r.getAttribute('data-rpg-view')||'',i=tag.indexOf(':');
  if(i<0)return;let name=tag.slice(0,i),n=tag.slice(i+1);
  let cur=view.name+':'+(view.stage!=null?view.stage:(view.zone!=null?view.zone:''));
  if(tag===cur)return;
  stopVoice();
  if(name==='battle'||name==='result'){
   if(!G||G.stage!==+n){view={name:'stages',zone:Math.floor((+n||0)/20)};render();return}
   view={name,stage:+n,zone:Math.floor(+n/20)};return}
  if(name==='preview')view={name,stage:+n,zone:Math.floor(+n/20)};
  else if(name==='stages')view={name,zone:+n||0};
  else view={name};
  fillImgs();
 }catch(e){}}
try{window.addEventListener('popstate',function(){stopVoice();setTimeout(syncView,90)})}catch(e){}
try{document.addEventListener('visibilitychange',function(){if(document.hidden)stopVoice()})}catch(e){}
function parentHTML(){syncLang();let ps=[];
 try{ps=V2.getProfiles().profiles||[]}catch(e){}
 return '<div class="u371-note" id="rpg374parent"><b>'+t('雪地文字冒險','Snowy Word Adventure')+'</b><br>'
  +t('適合已學 N、K1、K2 共 85 個基礎字的小朋友。較大的小朋友本身已有中文基礎時，可在這裏按程度開啟；兒童頁不能自行開啟。','For children who have learned the 85 N, K1 and K2 foundation characters. If an older child already has a Chinese foundation, you can open it here; the child pages cannot open it.')
  +ps.map(p=>{let g=gateInfo(p),on=!!(p.rpg&&p.rpg.parentUnlock);
    return '<p data-rpgparent="'+esc(p.id)+'"><b>'+esc(p.name||p.id)+'</b>　'
     +t('基礎字 '+g.count+' / 85','Foundation '+g.count+' / 85')
     +(g.count>=85?'　'+t('已達門檻','Threshold reached'):'')
     +' <button type="button" class="u371-btn2" data-rpgunlock="'+esc(p.id)+'" onclick="RPG374.parentToggle(\''+esc(p.id)+'\')">'
     +t(on?'關閉家長開啟':'按程度開啟',on?'Turn off parent opening':'Open by level')+'</button>'
     +(on?'　'+t('家長已開啟','Opened by parent'):'')+'</p>'}).join('')+'</div>'}
window.RPG374={go,start,begin,answer,next,tile,reorderClear,reorderUndo,reorderBack:reorderUndo,reorderCheck,reorderSpeak,
 open(){stopVoice();ensureS();go('home')},
 exit(){stopVoice();G=null;
  if(window.ZZ371&&ZZ371.zone)ZZ371.zone('z3');else try{show('home')}catch(e){}},
 openZone(z){go('stages',{zone:z})},
 back(){stopVoice();
  if(view.name==='battle'||view.name==='result'||view.name==='preview'){let z=view.zone!=null?view.zone:Math.floor((view.stage||0)/20);G=null;go('stages',{zone:z})}
  else if(view.name==='stages')go('zones');
  else if(view.name!=='home')go('home');
  else this.exit()},
 lang(){stopVoice();try{togEB()}catch(e){} render()},
 voice(){stopVoice();try{togVM()}catch(e){} render()},
 sayChar(c){let d=BYC[c];if(d)speak(d.w&&d.w!==d.c?d.c+'，'+d.w:d.c)},
 sayCurrent(){if(!G)return;let q=G.qs[G.i];
  if(q.type==='reorder')return reorderSpeak();
  if(q.type==='sentence')return speak(q.sentence);
  if(q.type==='look'&&q.mode==='sentence')return speak(q.sentence);
  if(q.type==='radical')return speak((window.ZZ375?ZZ375.prompt(q.d.c,q.word||q.d.w,'').replace(/。$/,''):q.d.c)+'，部首是哪一個？');
  speak(window.ZZ375?ZZ375.choose(q.d.c,q.word||q.d.w):(q.word||q.d.w||q.d.c))},
 toggleEquip(id){if(S.equip[id])S.equipped[id]=S.equipped[id]?0:1;save();render()},
 parentHTML,gateInfo,
 parentToggle(id){let ps=[];try{ps=V2.getProfiles().profiles||[]}catch(e){}
  let p=ps.filter(x=>x.id===id)[0];if(!p)return;
  let s=store(p);s.parentUnlock=!s.parentUnlock;save();
  let n=el('rpg374parent');if(n)n.outerHTML=parentHTML()},
 _test:{state:()=>S,game:()=>G,view:()=>view,chars:CH,content:CONTENT,
  equip:EQUIP,monsters:MONSTERS,zones:ZONES,stages:STAGES,stageData:STAGES,places:PLACES,placesEn:PLACES_EN,
  placesByZone:PLACES_BY_ZONE,patterns:PATTERNS,reorderCounts:REORDER_COUNTS,knownWords:KNOWN_WORDS,
  totalStars,makeQuestion,tryQuestion,buildStageQuestions,makeReorder,reorderData,
  pictureOk,pictureAudit:PICTURE_AUDIT,validatePictureWhitelist,validateContent,
  stageChars,stageNew,stageNewText,stagePlan:STAGE_PLAN,cumulative,cumulativeBefore,
  cumulativeChars:i=>[...cumulative(i)],eligible:ELIGIBLE,isEligible,eligibility,sentenceFor,radName,
  foundation:FOUNDATION,gateInfo,newChars,questionType,monsterFor,unlocked,formsKnownWord,han,
  mainPack,packs:B,ensureS,store,learnedSet,syncView,stopVoice,render,
  seed:x=>{let p=prof();p.rpg=Object.assign(blank(),x);S=p.rpg;CURPID=p.id;G=null;save();go('home')}}};
})();

/* v375 手機戰鬥版面：縮小場景及題圖，選項與回饋不被固定底部導覽遮住。 */
(function(){var st=document.createElement('style');st.textContent=
'#rpg374root .rpg375chip{background:none!important;border:0!important;padding:0!important;color:inherit!important;font:inherit!important}'+
'@media(max-width:640px){#rpg374root{padding-bottom:112px}#rpg374root .top{margin-bottom:4px}'+
'#rpg374root h2{font-size:21px;margin:2px 0 4px}#rpg374root .battle{height:116px}'+
'#rpg374root .battle .meActor{width:84px;height:84px;bottom:4px}'+
'#rpg374root .battle .petActor{left:82px;width:52px;height:50px;bottom:4px}'+
'#rpg374root .battle .monActor{width:92px;height:94px;bottom:4px}'+
'#rpg374root .qcard{padding:12px 12px 12px;margin-top:8px}'+
'#rpg374root .qimg{max-height:96px;max-width:170px;margin:7px auto 0}'+
'#rpg374root .prompt{font-size:28px;margin:7px 4px}#rpg374root .prompt.small{font-size:21px}'+
'#rpg374root .speak{width:68px;height:68px;font-size:32px}'+
'#rpg374root .opts{gap:9px;margin-top:9px}#rpg374root .opt{min-height:62px;font-size:34px}'+
'#rpg374root .feedback{margin:8px 0;font-size:17px}#rpg374root .progress{margin:4px 0 6px}'+
'#rpg374root .resultscene{height:150px}#rpg374root .resultimg{width:100px;height:100px}'+
'#rpg374root .tile{min-height:40px;padding:5px 9px;font-size:19px;line-height:1.2}#rpg374root .picked{min-height:42px;margin:6px 0;font-size:19px}'+'#rpg374root [data-testid=reorder] .qimg{max-height:56px}#rpg374root .tiles{margin:6px 0;gap:7px}#rpg374root .tiletools{margin:6px 0}#rpg374root [data-qtype=reorder] .qtype{font-size:14px;padding:5px 10px}#rpg374root [data-testid=reorder] .big{min-height:46px;padding:9px}}';
document.head.appendChild(st)})();
