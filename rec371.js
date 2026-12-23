/* 《字字有故事》v3.71 家長錄四字成語故事＋備份接駁（dec15 重整子任務 D，未推送）
   沿用現有 v2.71／v2.92c 錄音系統，唔另起一套：
   - 儲存：同一 IndexedDB「zizi-rec」／store「recs」，value 同字卡一樣
     {blob,mime,dur,updatedAt}；成語 key＝「idiom371:」＋成語（字卡 key 係單字，唔會撞）。
   - 索引：字卡係 localStorage「hzrec」{字:{m,d,s,u}}；成語用獨立
     「hzrec371」{成語:{m,d,s,u}}，因為 hzrec 會俾 V271 已錄清單／exportRecs293
     當全部係 D 入面嘅單字（非 D key 計 missing、段數上限 D.length），
     塞成語入去會污染清單同令每次匯出都彈「讀唔到」。兩邊都係全裝置共用、
     唔分小朋友檔案、只存本機、每句／每字一段（新保存取代舊）。
   - 錄音狀態同播放器：共用 V271._mr()（MR271）同 V271._aud()，所以
     back370 未儲存確認（查 _mr().state／#v271rectime）、V271 嘅 say／spk／
     V26.sayMand 攔截停聲，成語錄音自動跟埋。錄音掣本身要另寫，因為
     V271.recStart 綁死單字＋8 秒；呢度上限 3 分鐘，mime／32kbps 同 V271 一樣。
   - V271 冇暴露 dbDel／dbTx／normMime293／sniff293，所以本檔有一個同名
     同規格嘅細 IndexedDB transaction 幫手同 MIME／嗅探表（逐項照抄 v2.92c，
     改嗰邊記得改埋呢度；接駁說明有寫）。
   備份：本檔只提供 exportRecs371／prepareRecs371／applyRecs371（可選欄位
   idiomRecordings，version 保持 2）；exportBackup／importBackup 喺 index
   IIFE 入面（cleanBackup292 等唔係全域），外面 hack 下載／檔案會整壞確認流程，
   所以最小 patch 寫喺 接駁說明-錄音備份.md，由整合者貼入 index。PIN（hzpin364）
   本檔永遠唔讀唔寫，備份唔包。
   小朋友成語頁：有錄音先出大綠「🎧 聽屋企人讀」＋停止；唔掂 TTS 掣同
   story371 逐句高亮 DOM（只插入自己個 div），家長版唔做假高亮。
   動畫故事（idiom304／310）完全唔掂，配音照舊。
   PIN：家長錄音頁只准 #parent 可見（即過咗 feat363 show('parent') 守衛）先開到，
   本檔冇任何繞過入口。
   真咪／真機未驗：MediaRecorder 權限、3 分鐘長錄音、iOS Safari mp4、
   邊緣返回確認、長錄音播放全部要 Wing 真機試（見接駁說明清單）。 */
(function(){
'use strict';
var ROOT=(typeof window!=='undefined')?window:globalThis;
if(ROOT.ZZ371_REC)return;

var IDXKEY='hzrec371', PREFIX='idiom371:', MAXSEC=180;
function el(id){return (typeof document!=='undefined')?document.getElementById(id):null}
function eb(){try{return (typeof EB!=='undefined')?EB:0}catch(e){return 0}}
function cmn(){try{return typeof VM!=='undefined'&&VM==='cmn'}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
/* v175 登記表：CY_DATA 114 項（原索引不變，龜兔在 65）＋12 則新寓言正規化項
   （索引 114–125）。鍵格式不變：hzrec371[名稱]、idiom371:＋名稱；惰性合併，
   不依賴載入次序。備份欄位 idiomRecordings 與 version 2 不變，集合擴至 126 個名稱；
   舊備份照常。降級邊界：新備份入舊版，未知寓言錄音逐段 skipped 並明示；
   錄音總段數超過 114 時舊版會整檔拒絕。 */
function cyData(){try{return (typeof CY_DATA!=='undefined'&&Array.isArray(CY_DATA))?CY_DATA:[]}catch(e){return []}}
function fabData(){try{return (typeof FAB391_DATA!=='undefined'&&Array.isArray(FAB391_DATA))?FAB391_DATA:[]}catch(e){return []}}
function data(){
 return cyData().concat(fabData().map(function(f){
  return {idiom:f.title,emoji:f.emoji||'',story:f.story,explain:f.moral,
   storyW:f.storyW,explainW:f.moralW,en:f.titleEn,enStory:f.enStory+' '+f.moralEn,
   readings:f.readings,fab:1,level:null};
 }));
}
function isFab(it){return !!(it&&(it.fab||it.kind==='fable'))}
function keyFor(idiom){return PREFIX+idiom}

/* ---------- 文案 [粵語, 國語書面, English]；EB0 中文／EB1 中＋EN／EB2 全英文介面 ----------
   EB2 例外只有「學習內容」本身：成語名同要讀出嚟嘅中文故事稿（唔顯示就錄唔到），
   掣／標題／提示一律英文，故事稿下面另出英文版。 */
var U={
 back:['← 返回','← 返回','← Back'],
 title:['🎙️ 家長錄音','🎙️ 家長錄音','🎙️ Parent voice recordings'],
 tabChar:['字卡','字卡','Character cards'],
 tabIdiom:['成語同寓言','成語和寓言','Idioms and fables'],
 intro:['揀一句四字成語（113 句）或者一則寓言故事（13 則），照住下面嘅稿讀一次，小朋友喺嗰頁就可以撳「🎧 聽屋企人讀」聽返你把聲。錄音只存喺呢部裝置，成部裝置共用、唔分小朋友檔案，每句／每則只存一段；App 唔會上傳（除非家長自己匯出備份檔再傳俾人）。',
  '選一句四字成語（113 句）或一則寓言故事（13 則），照著下面的稿讀一次，小朋友在那一頁就可以按「🎧 聽家人讀」聽你的聲音。錄音只存在這部裝置，整部裝置共用、不分小朋友檔案，每句／每則只存一段；App 不會上傳（除非家長自己匯出備份檔再傳給別人）。',
  'Pick a four-character idiom (113) or a fable (13) and read the script below once. Your child can then tap "🎧 Hear my family read it" on that page to hear your voice. Recordings are stored only on this device, shared across the whole device (not separated by child profile), one recording each; the app never uploads them (unless a parent exports a backup file and shares it themselves).'],
 recorded:['已錄','已錄','Recorded'],
 idiomsUnit:['句成語','句成語','idioms'],
 fablesUnit:['則寓言','則寓言','fables'],
 idiomH:['四字成語 113 句','四字成語 113 句','113 idioms'],
 fableH:['寓言故事 13 則','寓言故事 13 則','13 fables'],
 fabStoryH:['故事','故事','The story'],
 fabMeanH:['故事嘅道理','故事的道理','The lesson'],
 segIdiom:['成語同寓言錄音','成語和寓言錄音','idiom and fable recordings'],
 segChar:['字卡錄音','字卡錄音','character recordings'],
 segAll:['全部共','全部共','in total'],
 segUnit:['段','段','recordings'],
 pick:['第一步：揀成語或者寓言','第一步：選成語或寓言','Step 1: pick an idiom or a fable'],
 pickFirst:['先喺上面揀一句成語或者一則寓言，先可以錄音。','先在上面選一句成語或一則寓言，才可以錄音。','Select an idiom or a fable above first.'],
 step2:['第二步：照稿錄音','第二步：照稿錄音','Step 2: record the script'],
 script:['讀呢篇稿：','讀這篇稿：','Read this Chinese script aloud:'],
 storyH:['由來故事','由來故事','Where it comes from'],
 meanH:['係咩意思','是什麼意思','What it means'],
 hasRec:['已有錄音','已有錄音','Recording saved'],
 noRec:['呢句仲未有錄音，撳下面「開始錄音」就錄得。','這句還沒有錄音，按下面「開始錄音」就可以錄。','No recording yet — tap Start recording below to make one.'],
 play:['試聽','試聽','Play'],
 del:['刪除','刪除','Delete'],
 delAgain:['再撳一次確認刪除','再按一次確認刪除','Tap again to confirm delete'],
 deleted:['已刪除呢句成語嘅錄音。','已刪除這句成語的錄音。','Recording deleted.'],
 start:['開始錄音','開始錄音','Start recording'],
 stop:['停止','停止','Stop'],
 recording:['錄緊…','錄音中…','Recording…'],
 newRec:['新錄音（未保存）','新錄音（未保存）','New recording (not saved)'],
 save:['保存','保存','Save'],
 rerecord:['重錄','重錄','Re-record'],
 discard:['唔保存','不保存','Discard'],
 imp:['匯入音檔','匯入音檔','Import audio file'],
 limit:['錄音最長 3 分鐘，一般一分鐘左右就讀完。搵個靜啲嘅地方，慢慢讀清楚啲。','錄音最長 3 分鐘，一般一分鐘左右就讀完。找個安靜一點的地方，慢慢讀清楚一點。','Up to 3 minutes — most stories take about a minute. Somewhere quiet, read slowly and clearly.'],
 saved:['保存好喇！小朋友喺呢句成語頁撳「🎧 聽屋企人讀」就會聽到你把聲。','保存好了！小朋友在這句成語頁按「🎧 聽家人讀」就會聽到你的聲音。','Saved! Your child will hear your voice on this idiom page.'],
 saveFail:['保存唔到（儲存空間可能有問題），試吓再保存過。','保存不到（儲存空間可能有問題），請再保存一次。','Could not save (storage problem). Please try saving again.'],
 checking:['驗證緊個音檔…','正在驗證音檔…','Checking the audio file…'],
 impBad:['呢個音檔播唔到（可能係格式唔支援，例如 .amr），冇存低。試吓用 .m4a／.mp3／.webm 格式。','這個音檔不能播放（可能是格式不支援，例如 .amr），沒有存下。請試 .m4a／.mp3／.webm 格式。','This audio file cannot be played (the format may be unsupported, e.g. .amr), so it was not saved. Try .m4a / .mp3 / .webm.'],
 impBig:['呢個音檔太大（每段上限 2 MB，同備份上限一樣），冇存低。試吓錄短啲或者用較細嘅格式。','這個音檔太大（每段上限 2 MB，和備份上限一樣），沒有存下。請錄短一點或用較小的格式。','This audio file is too large (2 MB per recording, the same as the backup limit), so it was not saved. Try a shorter recording or a smaller format.'],
 impOk:['匯入好喇！','匯入好了！','Imported!'],
 noSupport:['呢部裝置或瀏覽器唔支援喺 App 入面直接錄音，唔緊要：你可以用手機本身嘅錄音 App 錄好，再用下面嘅「📥 匯入音檔」揀返段聲，一樣用到。','這部裝置或瀏覽器不支援在 App 裡直接錄音，不要緊：你可以用手機本身的錄音 App 錄好，再用下面的「📥 匯入音檔」選回那段聲音，一樣可以用。','This device or browser cannot record inside the app. No problem: record with your phone’s voice recorder app, then use "📥 Import audio file" below — it works just the same.'],
 denied:['麥克風權限俾人拒絕咗，所以錄唔到。開返方法：開 Chrome → 右上角 ⋮ → 設定 → 網站設定 → 麥克風 → 將呢個網站改做「允許」；如果都唔得，去手機「設定 → 應用程式 → Chrome → 權限 → 麥克風」揀「允許」。開返之後返嚟再撳錄音就得；或者改用「📥 匯入音檔」。','麥克風權限被拒絕了，所以錄不到。開啟方法：開 Chrome → 右上角 ⋮ → 設定 → 網站設定 → 麥克風 → 把這個網站改成「允許」；如果還是不行，去手機「設定 → 應用程式 → Chrome → 權限 → 麥克風」選「允許」。開好之後回來再按錄音就可以；或者改用「📥 匯入音檔」。','Microphone permission was denied, so recording is blocked. To allow it: open Chrome → ⋮ (top right) → Settings → Site settings → Microphone → set this site to "Allow"; or go to phone Settings → Apps → Chrome → Permissions → Microphone → Allow. Then come back and record again — or use "📥 Import audio file" instead.'],
 recFail:['錄音嗰陣出咗問題。試吓再錄過，或者改用「📥 匯入音檔」。','錄音時出了問題。請再錄一次，或者改用「📥 匯入音檔」。','Something went wrong while recording. Please try again, or use "📥 Import audio file".'],
 warnH:['錄音用唔到','錄音不能用','Recording unavailable'],
 leaveRec:['錄緊音，離開會唔見呢段錄音。確定離開？','正在錄音，離開會不見這段錄音。確定離開？','You are recording. Leaving will lose this recording. Leave anyway?'],
 leavePrev:['段新錄音未保存，離開會唔見。確定離開？','新錄音還未保存，離開會不見。確定離開？','The new recording is not saved yet. Leaving will lose it. Leave anyway?'],
 bgStop:['去咗背景，錄緊嗰段已停止同丟棄，返嚟再錄過啦。','去了背景，錄音中的一段已停止並丟棄，回來再錄一次。','Recording stopped and discarded when the app went to the background. Please record again.'],
 hear:['聽屋企人讀','聽家人讀','Hear my family read it'],
 kidStop:['停','停','Stop'],
 kidMissing:['段錄音唔見咗，請家長喺家長區再錄過。','錄音不見了，請家長在家長區再錄一次。','That recording is missing. A parent can record it again in the parent area.'],
 sec:['秒','秒','s']
};
function T(a){var z=cmn()?a[1]:a[0],e=eb();return e===2?a[2]:(e===1?z+'<span style="font-size:12px;font-weight:400;color:var(--acc2)"> · '+a[2]+'</span>':z)}
function Tp(a){var z=cmn()?a[1]:a[0],e=eb();return e===2?a[2]:(e===1?z+'\n'+a[2]:z)} /* confirm／textContent 用純文字 */
function Ts(a){var z=cmn()?a[1]:a[0],e=eb();return e===2?a[2]:(e===1?z+' · '+a[2]:z)}

/* ---------- 索引（localStorage，全裝置共用；格式同 hzrec 一樣 {m,d,s,u}） ---------- */
function idx(){try{var o=JSON.parse(localStorage.getItem(IDXKEY)||'{}');return (o&&typeof o==='object'&&!Array.isArray(o))?o:{}}catch(e){return {}}}
function idxSave(o){if(!ZZSET(IDXKEY,JSON.stringify(o)))throw new Error('idx')} /* 讀回失敗要 throw，唔靜靜唔見 */
function hasRec(idiom){return !!idx()[idiom]}
function charCount(){try{return ROOT.V271&&V271._idx?Object.keys(V271._idx()).length:0}catch(e){return 0}}
function counts(){var o=idx(),i=0,f=0,it=0,ft=0;
 data().forEach(function(x){if(isFab(x)){ft++;if(o[x.idiom])f++}else{it++;if(o[x.idiom])i++}});
 var c=charCount();return {idiom:i,idiomTotal:it,fable:f,fableTotal:ft,char:c,total:i+f+c}}

/* ---------- 成語稿（跟粵／國模式：國語用 storyW／explainW，同 CYsTxt／CYeTxt 一樣） ---------- */
function scriptFor(it){
 if(!it)return null;
 var story=cmn()?(it.storyW||it.story||''):(it.story||'');
 var explain=cmn()?(it.explainW||it.explain||''):(it.explain||'');
 return {idiom:it.idiom,story:story,explain:explain,
  text:it.idiom+'。'+story+explain,en:it.en||'',enStory:it.enStory||''};
}
function idiomSet(){var o={};data().forEach(function(it){o[it.idiom]=1});return o}

/* ---------- IndexedDB（同一 zizi-rec／recs；get／put 行返 V271，delete／transaction V271 冇暴露先自己開） ---------- */
var DBNAME='zizi-rec',STORE='recs',_dbp=null,_txOverride=null;
function dbOpen(){
 if(_txOverride)return Promise.resolve(null);   /* 測試注入 transaction */
 if(_dbp)return _dbp;
 _dbp=new Promise(function(res,rej){
  if(!ROOT.indexedDB){rej(new Error('noidb'));return}
  var rq;try{rq=indexedDB.open(DBNAME,1)}catch(e){rej(e);return}
  rq.onupgradeneeded=function(){try{rq.result.createObjectStore(STORE)}catch(e){}};
  rq.onsuccess=function(){res(rq.result)};
  rq.onerror=function(){rej(rq.error||new Error('idbopen'))};
 });
 return _dbp;
}
function dbTx(mode,fn){
 if(_txOverride)return _txOverride(mode,fn);
 return dbOpen().then(function(db){
  return new Promise(function(res,rej){
   var tx,st,out;
   try{tx=db.transaction(STORE,mode);st=tx.objectStore(STORE)}catch(e){rej(e);return}
   tx.oncomplete=function(){res(out)};
   tx.onerror=function(){rej(tx.error||new Error('idbtx'))};
   tx.onabort=function(){rej(tx.error||new Error('idbabort'))};
   fn(st,function(v){out=v});
  });
 });
}
function dbGet(k){
 if(!_txOverride&&ROOT.V271&&V271._dbGet)return V271._dbGet(k);
 return dbTx('readonly',function(st,set){var rq=st.get(k);rq.onsuccess=function(){set(rq.result)};rq.onerror=function(){set(undefined)}});
}
function dbPut(k,v){
 if(!_txOverride&&ROOT.V271&&V271._dbPut)return V271._dbPut(k,v);
 return dbTx('readwrite',function(st){st.put(v,k)});
}
function dbDel(k){return dbTx('readwrite',function(st){st.delete(k)})}
var _persistTried=false;
function persist(){if(_persistTried)return;_persistTried=true;
 try{if(navigator.storage&&navigator.storage.persist){var p=navigator.storage.persist();if(p&&p.catch)p.catch(function(){})}}catch(e){}}

/* ---------- 播放（共用 V271._aud()：say／spk／字卡錄音一出聲就會停咗呢段，唔疊聲） ---------- */
var S={mode:'char',sel:null,msg:'',warn:'',playing:null,kidMsg:''};
var _url=null,_audWired=false,_ownAud=null;
function aud(){
 var a=null;try{a=ROOT.V271&&V271._aud?V271._aud():null}catch(e){}
 if(!a){if(!_ownAud&&typeof Audio!=='undefined')_ownAud=new Audio();a=_ownAud}
 if(a&&!_audWired){_audWired=true;
  try{
   a.addEventListener('ended',function(){if(S.playing){S.playing=null;freeUrl();refreshPlayUI();emit('stop')}});
   /* TTS／字卡錄音經 V271 stopAud271 停咗我哋（pause＋除 src）：掣要跟返 */
   a.addEventListener('pause',function(){if(S.playing&&!a.getAttribute('src')){S.playing=null;refreshPlayUI()}});
  }catch(e){}
 }
 return a;
}
function freeUrl(){if(_url){try{URL.revokeObjectURL(_url)}catch(e){}_url=null}}
function emit(state,idiom){
 try{if(typeof document!=='undefined'&&typeof CustomEvent!=='undefined')
  document.dispatchEvent(new CustomEvent('zz371-audio',{detail:{kind:'idiom-parent',state:state,idiom:idiom||null}}))}catch(e){}
}
function stopPlayback(){
 var a=aud(),was=S.playing;S.playing=null;
 if(a){try{a.pause()}catch(e){}try{a.currentTime=0}catch(e){}try{a.removeAttribute('src')}catch(e){}}
 freeUrl();
 refreshPlayUI();   /* back370 還原嘅舊 HTML 可能仲係停止掣，冇播緊都要校返 */
 if(was)emit('stop');
}
function stopOtherVoice(){
 /* story371 高亮朗讀直行 SPK272（唔經 say），所以播家長版之前主動叫佢停＋cancel TTS；
    佢未有 stop 都唔緊要，speechSynthesis.cancel() 兜底（高亮清除靠 zz371-audio 事件，見接駁說明） */
 try{if(ROOT.ZZ371_STORY&&typeof ZZ371_STORY.stop==='function')ZZ371_STORY.stop()}catch(e){}
 try{if(ROOT.speechSynthesis)speechSynthesis.cancel()}catch(e){}
}
function playBlob(blob,tag,onFail){
 stopOtherVoice();stopPlayback();
 var a=aud();if(!a||!blob){if(onFail)onFail();return}
 _url=URL.createObjectURL(blob);a.src=_url;S.playing=tag;refreshPlayUI();emit('start',tag&&tag.idiom);
 var pr=null;
 try{pr=a.play()}catch(e){S.playing=null;freeUrl();refreshPlayUI();if(onFail)onFail();return}
 if(pr&&pr.catch)pr.catch(function(){if(S.playing===tag){S.playing=null;refreshPlayUI()}if(onFail)onFail()});
}
function playIdiom(idiom,onFail){
 return dbGet(keyFor(idiom)).then(function(v){
  if(!v||!v.blob)throw new Error('noblob');
  playBlob(v.blob,{kind:'idiom',idiom:idiom},onFail);
 }).catch(function(){if(onFail)onFail()});
}

/* ---------- 錄音（共用 MR271 狀態；上限 3 分鐘，其餘同 V271） ---------- */
function mr(){try{return ROOT.V271&&V271._mr?V271._mr():null}catch(e){return null}}
function micOK(){return !!(typeof navigator!=='undefined'&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&ROOT.MediaRecorder)}
function fmtKB(n){if(!n&&n!==0)return '0 KB';return n>=1024?Math.round(n/102.4)/10+' KB':n+' B'}
function fmtDur(d){d=Math.max(0,Math.round(+d||0));return d>=60?(Math.floor(d/60)+':'+('0'+(d%60)).slice(-2)):(d+' '+Ts(U.sec))}
function pickMime(){
 var cands=['audio/webm;codecs=opus','audio/webm','audio/mp4'];
 if(ROOT.MediaRecorder&&MediaRecorder.isTypeSupported)
  for(var i=0;i<cands.length;i++){try{if(MediaRecorder.isTypeSupported(cands[i]))return cands[i]}catch(e){}}
 return '';
}
function stopTracks(M){if(M&&M.stream){try{M.stream.getTracks().forEach(function(t){t.stop()})}catch(e){}M.stream=null}}
function clearTimers(M){if(!M)return;if(M.timer){clearTimeout(M.timer);M.timer=null}if(M.tick){clearInterval(M.tick);M.tick=null}}
function active(){var M=mr();return M&&(M.state==='recording'||M.state==='preview')?M.state:''}
function discardRec(){ZZREC.cancel();
 var M=mr();if(!M)return;
 clearTimers(M);
 if(M.state==='recording'){M.state='idle';if(M.mr){try{M.mr.stop()}catch(e){}}stopTracks(M)}
 M.state='idle';M.blob=null;M.chunks=[];M.char=null;M.idiom371=null;
}
function confirmLeave(){
 var a=active();if(!a)return true;
 var ok=true;
 try{ok=ROOT.confirm(Tp(a==='recording'?U.leaveRec:U.leavePrev))}catch(e){}
 if(ok){discardRec();stopPlayback()}
 return !!ok;
}
/* #19-a：錄音進行中轉背景／pagehide——停咪、丟棄未確認嗰段、狀態復位、成語頁重畫。
   共用 MR271 可能已俾 index stopRecBg271 先丟棄（bgStop='idiom' 記號），呢度補訊息同重畫；
   preview 已停咪，保留俾家長返嚟保存。 */
function stopRecBg(){
 ZZREC.cancel();
 var M=mr(),wasIdiom=false;
 if(M&&M.state==='recording'){wasIdiom=!!M.idiom371;discardRec()}
 else if(M&&M.bgStop==='idiom')wasIdiom=true;
 if(M)M.bgStop=null;
 if(S.mode==='idiom'){if(wasIdiom)S.msg='⚠️ '+Ts(U.bgStop);renderParent()}
}
function recStart(){
 var M=mr(),it=data()[S.sel];
 if(!M||!it)return;
 if(!micOK()){S.warn='nosupport';renderParent();return}
 S.msg='';stopPlayback();stopOtherVoice();var _seq=ZZREC.begin(),_sel=S.sel,_idiom=it.idiom;
 function _still(){var pg=el('v271page');return ZZREC.valid(_seq)&&S.mode==='idiom'&&S.sel===_sel&&!!(data()[_sel]&&data()[_sel].idiom===_idiom)&&!!(pg&&pg.classList.contains('on')&&el('zz371panel'))}
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
  if(!_still()){try{stream.getTracks().forEach(function(t){t.stop()})}catch(e){}return}ZZREC.done(_seq);
  M.stream=stream;M.chunks=[];
  var mt=pickMime(),opts={audioBitsPerSecond:32000};
  if(mt)opts.mimeType=mt;
  var r=null;
  try{r=new MediaRecorder(stream,opts)}catch(e){try{r=new MediaRecorder(stream)}catch(e2){}}
  if(!r){stopTracks(M);S.warn='error';renderParent();return}
  M.mr=r;M.mime=r.mimeType||mt||'';
  r.ondataavailable=function(ev){if(ev.data&&ev.data.size)M.chunks.push(ev.data)};
  r.onstop=onRecStop;
  try{r.start()}catch(e){stopTracks(M);S.warn='error';renderParent();return}
  M.t0=Date.now();M.state='recording';M.blob=null;M.idiom371=_idiom;M.char=null;M.bgStop=null;
  renderParent();
  M.timer=setTimeout(function(){recStop()},MAXSEC*1000);
  M.tick=setInterval(function(){var e=el('v271rectime');
   if(e){var s=Math.floor((Date.now()-M.t0)/1000);e.textContent=Math.floor(s/60)+':'+('0'+(s%60)).slice(-2)}},250);
 }).catch(function(err){
  if(!_still())return;ZZREC.done(_seq);
  var n=(err&&err.name)||'';
  S.warn=(n==='NotAllowedError'||n==='SecurityError')?'denied':'error';
  renderParent();
 });
}
function recStop(){var M=mr();clearTimers(M);
 if(M&&M.mr&&M.state==='recording'){try{M.mr.stop()}catch(e){onRecStop()}}}
function onRecStop(){
 var M=mr();if(!M)return;
 clearTimers(M);stopTracks(M);
 if(M.state!=='recording')return;   /* 已確認離開／V271.close 先 set idle：唔好復活 */
 M.dur=(Date.now()-M.t0)/1000;
 M.blob=new Blob(M.chunks,{type:M.mime||'audio/webm'});
 M.state='preview';
 renderParent();
}
function prevPlay(){var M=mr();if(M&&M.blob)playBlob(M.blob,{kind:'preview'})}
function saveBlob(idiom,blob,mime,dur){
 var k=keyFor(idiom);
 return dbGet(k).then(function(old){
  return dbPut(k,{blob:blob,mime:mime||'',dur:dur||0,updatedAt:Date.now()}).then(function(){
   var o=idx();o[idiom]={m:mime||'',d:Math.round((dur||0)*10)/10,s:blob.size,u:Date.now()};
   try{idxSave(o)}catch(e){
    return (old===undefined||old===null?dbDel(k):dbPut(k,old)).then(function(){throw e},function(){throw e});
   }
   persist();
  });
 });
}
function recSave(){
 var M=mr(),it=data()[S.sel],idiom=(M&&M.idiom371)||(it&&it.idiom);if(!M||!idiom||!M.blob)return; /* 存返開始錄嗰句，唔跟之後揀嘅 */
 var blob=M.blob;
 if(blob.size>lim().one){S.msg='⚠️ '+Ts(U.impBig);renderParent();return}
 saveBlob(idiom,blob,M.mime||blob.type||'',M.dur).then(function(){
  M.state='idle';M.blob=null;M.idiom371=null;S.msg='✅ '+Ts(U.saved);renderParent();
 }).catch(function(){S.msg='⚠️ '+Ts(U.saveFail);renderParent()});
}
function recDiscard(){discardRec();S.msg='';stopPlayback();renderParent()}
function impClick(){var i=el('zz371file');if(i)i.click()}
function impChange(inp){var f=inp&&inp.files&&inp.files[0];try{inp.value=''}catch(e){}if(f)importFile(f)}
function importFile(f){
 var it=data()[S.sel];if(!it||!f)return;
 if(f.size>lim().one){S.msg='⚠️ '+Ts(U.impBig);renderParent();return}
 if(normMime(f.type||'')===null){S.msg='⚠️ '+Ts(U.impBad);renderParent();return}
 S.msg=Ts(U.checking);renderParent();
 var url=null,done=false;
 try{url=URL.createObjectURL(f)}catch(e){}
 if(!url){S.msg='⚠️ '+Ts(U.impBad);renderParent();return}
 var a=(ROOT.V271&&V271._impAud)?V271._impAud():new Audio();
 function fin(ok,dur){
  if(done)return;done=true;
  try{a.pause()}catch(e){}
  try{URL.revokeObjectURL(url)}catch(e){}
  a.onloadedmetadata=null;a.onerror=null;
  if(!ok){S.msg='⚠️ '+Ts(U.impBad);renderParent();return}
  saveBlob(it.idiom,f,f.type||'',dur||0).then(function(){
   S.msg='✅ '+Ts(U.impOk);renderParent();
  }).catch(function(){S.msg='⚠️ '+Ts(U.saveFail);renderParent()});
 }
 a.onloadedmetadata=function(){fin(true,isFinite(a.duration)?a.duration:0)};
 a.onerror=function(){fin(false,0)};
 try{a.src=url}catch(e){fin(false,0);return}
 setTimeout(function(){if(!done)fin(false,0)},5000);
}
function del(idiom,btn){
 if(btn&&!btn.getAttribute('data-armed')){   /* 同 V271 一樣兩撳確認 */
  btn.setAttribute('data-armed','1');btn.textContent=Ts(U.delAgain);
  setTimeout(function(){try{btn.removeAttribute('data-armed');btn.textContent='🗑 '+Ts(U.del)}catch(e){}},3000);
  return;
 }
 stopPlayback();
 var k=keyFor(idiom);
 dbGet(k).then(function(old){
  return dbDel(k).then(function(){
   var o=idx();delete o[idiom];
   try{idxSave(o)}catch(e){
    return (old===undefined||old===null?dbDel(k):dbPut(k,old))
     .then(function(){S.msg='⚠️ '+Ts(U.saveFail);renderParent()},
           function(){S.msg='⚠️ '+Ts(U.saveFail);renderParent()});
   }
   S.msg=Ts(U.deleted);renderParent();
  });
 }).catch(function(){S.msg='⚠️ '+Ts(U.saveFail);renderParent()});
}

/* ---------- 備份（v2.92c 同一安全規格；上限共用 RECLIM293） ----------
   可選欄位 idiomRecordings:[{idiom,mime,dur,u,s,b64}]，s=解碼 byte 數。
   prepare 同步零寫入；結構問題（非 array／段數 >66／總量超限）throw 成檔拒絕，
   逐段壞（唔係 66 句之一／重複／b64 壞／單段 >2MiB／s 唔吻合／MIME 唔識）計 skipped，
   由 importBackup 喺確認框明示。apply：一個 transaction 寫晒，complete 後先寫
   hzrec371；索引失敗回滾 IDB。同句取代、其他保留；舊備份冇呢個欄位＝現有錄音保留。 */
function lim(){return ROOT.RECLIM293||{file:128*1024*1024,one:2*1024*1024,total:90*1024*1024}}
var MIME={'audio/webm':'audio/webm','audio/mp4':'audio/mp4','audio/x-m4a':'audio/mp4','audio/mpeg':'audio/mpeg','audio/ogg':'audio/ogg','audio/wav':'audio/wav','audio/x-wav':'audio/wav','audio/wave':'audio/wav','audio/aac':'audio/aac','audio/flac':'audio/flac','audio/3gpp':'audio/3gpp','audio/amr':'audio/amr'};
function normMime(m){   /* 同 index normMime293 逐字一樣（嗰個喺 V271 IIFE，攞唔到） */
 if(m==null)return '';
 if(typeof m!=='string')return null;
 var x=m.split(';')[0].trim().toLowerCase();
 if(!x)return '';
 return MIME[x]||null;
}
function sniff(b){      /* 同 index sniff293 一樣 */
 function asc(i,n){var t='';for(var j=0;j<n;j++)t+=String.fromCharCode(b[i+j]||0);return t}
 if(b.length>=4&&b[0]===0x1a&&b[1]===0x45&&b[2]===0xdf&&b[3]===0xa3)return 'audio/webm';
 if(b.length>=8&&asc(4,4)==='ftyp')return 'audio/mp4';
 if(b.length>=3&&asc(0,3)==='ID3')return 'audio/mpeg';
 if(b.length>=4&&asc(0,4)==='OggS')return 'audio/ogg';
 if(b.length>=12&&asc(0,4)==='RIFF'&&asc(8,4)==='WAVE')return 'audio/wav';
 if(b.length>=4&&asc(0,4)==='fLaC')return 'audio/flac';
 return '';
}
function durOk(v){v=+v;return (isFinite(v)&&v>=0&&v<=600)?v:0}
function uOk(v){v=+v;return (isFinite(v)&&v>0)?v:Date.now()}
function batches(items,n,fn){
 var out=[],i=0;
 function step(){
  if(i>=items.length)return Promise.resolve(out);
  var chunk=items.slice(i,i+n);i+=n;
  return Promise.all(chunk.map(fn)).then(function(rs){out=out.concat(rs);return step()});
 }
 return step();
}
function blobBytes(blob){
 if(blob.arrayBuffer)return blob.arrayBuffer().then(function(ab){return new Uint8Array(ab)});
 return new Promise(function(res,rej){
  var r=new FileReader();
  r.onload=function(){res(new Uint8Array(r.result))};
  r.onerror=function(){rej(r.error||new Error('blob read'))};
  r.readAsArrayBuffer(blob);
 });
}
function b64Of(b){
 var t='';
 for(var i=0;i<b.length;i+=32768)t+=String.fromCharCode.apply(null,b.subarray(i,i+32768));
 return btoa(t);
}
function exportRecs371(){
 var o=idx(),keys=Object.keys(o),L=lim();
 if(!keys.length)return Promise.resolve({idiomRecordings:[],missing:0,totalBytes:0});
 return dbOpen().then(function(){   /* 有索引但 IDB 開唔到：throw 中止，唔靜靜出冇錄音嘅檔 */
  return batches(keys,16,function(k){
   return dbGet(keyFor(k)).then(function(v){return {k:k,v:v}},function(){return {k:k,v:null}});
  });
 }).then(function(entries){
  var set=idiomSet(),missing=0,usable=[],total=0,over=keys.length>data().length;
  entries.forEach(function(e){
   if(!set[e.k]||!e.v||!e.v.blob||!e.v.blob.size){missing++;return}
   usable.push(e);total+=e.v.blob.size;
   if(e.v.blob.size>L.one)over=true;
  });
  if(total>L.total)over=true;
  if(over)return {idiomRecordings:[],missing:missing,totalBytes:total,over:true};
  return batches(usable,16,function(e){
   var m=o[e.k]||{};
   var mime=normMime(e.v.blob.type||e.v.mime||m.m||'');
   if(mime===null){missing++;return Promise.resolve(null)}
   return blobBytes(e.v.blob).then(function(b){
    if(!mime)mime=sniff(b);
    if(!mime||!b.length){missing++;return null}
    return {idiom:e.k,mime:mime,dur:durOk(e.v.dur!=null?e.v.dur:m.d),u:uOk(e.v.updatedAt||m.u),s:b.length,b64:b64Of(b)};
   },function(){missing++;return null});
  }).then(function(rs){
   var recs=rs.filter(function(x){return !!x}),tb=0;
   recs.forEach(function(x){tb+=x.s});
   return {idiomRecordings:recs,missing:missing,totalBytes:tb};
  });
 });
}
function prepareRecs371(raw){
 if(raw===undefined)return {valid:[],skipped:0,totalBytes:0};
 if(!Array.isArray(raw))throw new Error('idiomRecordings not array');
 if(!cyData().length||!fabData().length)throw new Error('idiom data unavailable');  /* v175：成語或寓言資料任一缺失都拋錯，唔好當壞段靜靜跳過 */
 var L=lim(),set=idiomSet();
 if(raw.length>data().length)throw new Error('too many idiom recordings');
 var seen={},skipped=0,cands=[],total=0;
 raw.forEach(function(e){   /* 第一 pass：結構／大小（atob 之前計齊） */
  if(!e||typeof e!=='object'||Array.isArray(e)){skipped++;return}
  if(typeof e.idiom!=='string'||!set[e.idiom]){skipped++;return}  /* 必須係 66 句之一，注入 key 跳過 */
  if(seen[e.idiom]){skipped++;return}
  seen[e.idiom]=1;
  var b64=e.b64;
  if(typeof b64!=='string'||!b64||b64.length%4!==0||!/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/.test(b64)){skipped++;return}
  var pad=(b64.slice(-2)==='==')?2:(b64.slice(-1)==='='?1:0);
  var size=b64.length/4*3-pad;
  if(size<=0){skipped++;return}
  total+=size;
  if(size>L.one){skipped++;return}
  if(Object.prototype.hasOwnProperty.call(e,'s')&&e.s!==size){skipped++;return}
  cands.push({e:e,size:size});
 });
 if(total>L.total)throw new Error('idiom recordings too large');
 var valid=[];
 cands.forEach(function(x){   /* 第二 pass：解碼＋MIME（唔試播，同 293 一樣） */
  var e=x.e,mime=normMime(e.mime);
  if(mime===null){skipped++;return}
  var bin;try{bin=atob(e.b64)}catch(_){skipped++;return}
  if(bin.length!==x.size){skipped++;return}
  var b=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++)b[i]=bin.charCodeAt(i);
  if(!mime)mime=sniff(b);
  if(!mime){skipped++;return}
  valid.push({idiom:e.idiom,mime:mime,dur:durOk(e.dur),u:uOk(e.u),s:x.size,blob:new Blob([b],{type:mime})});
 });
 return {valid:valid,skipped:skipped,totalBytes:total};
}
function applyRecs371(valid){
 if(!valid||!valid.length)return Promise.resolve();
 var oldVals={};
 return dbTx('readonly',function(st,set){
  valid.forEach(function(x){var rq=st.get(keyFor(x.idiom));rq.onsuccess=function(){oldVals[x.idiom]=rq.result}});
  set(oldVals);
 }).then(function(){
  return dbTx('readwrite',function(st){   /* 同步 loop 所有 put，transaction 唔會中途熄 */
   valid.forEach(function(x){st.put({blob:x.blob,mime:x.mime,dur:x.dur,updatedAt:x.u},keyFor(x.idiom))});
  });
 }).then(function(){
  var o=idx();
  valid.forEach(function(x){o[x.idiom]={m:normMime(x.mime)||x.mime,d:Math.round(x.dur*10)/10,s:x.s,u:x.u}});
  try{idxSave(o)}catch(e){
   return dbTx('readwrite',function(st){   /* 索引失敗：IDB 回滾舊值先 reject */
    valid.forEach(function(x){if(oldVals[x.idiom]===undefined)st.delete(keyFor(x.idiom));else st.put(oldVals[x.idiom],keyFor(x.idiom))});
   }).then(function(){throw e},function(){throw e});
  }
  persist();
 });
}

/* ---------- 家長頁（#v271page overlay；字卡頁照 V271 原版，只喺頂加分頁掣） ---------- */
function parentUnlocked(){
 /* v199 修復：舊守衛只認 #parent 可見，但家長分頁殼（V222 ptab）將分頁內容渲染入
    #v2zone 並隱藏 #parent，切分頁又經 show('v2zone') 令 AUD364._ok() 歸零；
    Wing 真機路徑（先入打印分頁再入錄音頁）下開覆蓋層後守衛永遠 false，
    「成語同寓言」掣靜默失效（openIdiom 直接 return false）。
    改認三個等價訊號，任一成立即視為已過 PIN：覆蓋層已開啟（入口只在過 PIN 的
    家長分頁內）、家長分頁殼正在顯示（且 PIN 頁不在場）、#parent 可見（舊路徑）。 */
 try{
  var pg=el('v271page');
  if(pg&&pg.classList.contains('on'))return true;
  var z=el('v2zone');
  if(z&&!z.classList.contains('hide')&&!z.querySelector('#a364page')
     &&(z.querySelector('#v222tabs')||z.querySelector('#u371pshell')))return true;
 }catch(e){}
 var p=el('parent');
 return !!(p&&!p.classList.contains('hide'));   /* #parent 可見＝過咗 feat363 PIN 守衛 */
}
function tabsHtml(mode){
 return '<div id="zz371tabs" style="display:flex;gap:6px;margin:8px 0">'
  +'<button class="btn'+(mode==='char'?' g':' l')+'" style="flex:1" onclick="ZZ371_REC.openChar()">🔤 '+T(U.tabChar)+'</button>'
  +'<button class="btn'+(mode==='idiom'?' g':' l')+'" style="flex:1" onclick="ZZ371_REC.openIdiom()">🎓 '+T(U.tabIdiom)+'</button></div>';
}
function warnHtml(){
 var w=S.warn;
 if(!w&&!micOK())w='nosupport';
 if(!w)return '';
 var body=w==='nosupport'?T(U.noSupport):(w==='denied'?T(U.denied):T(U.recFail));
 return '<div style="border:2px solid #e0a100;background:#fff8e1;border-radius:12px;padding:10px;margin:8px 0"><b>⚠️ '+T(U.warnH)+'</b><p class="sub" style="margin:4px 0 0">'+body+'</p></div>';
}
function countsHtml(){
 var c=counts();
 return '<p style="margin:6px 0">'+T(U.recorded)+' <b>'+c.idiom+' / '+c.idiomTotal+'</b> '+T(U.idiomsUnit)
  +' · <b>'+c.fable+' / '+c.fableTotal+'</b> '+T(U.fablesUnit)
  +' <span class="sub">（'+T(U.segIdiom)+' '+(c.idiom+c.fable)+' '+T(U.segUnit)+' · '+T(U.segChar)+' '+c.char+' '+T(U.segUnit)
  +' · '+T(U.segAll)+' '+c.total+' '+T(U.segUnit)+'）</span></p>';
}
function levelName(lv){
 var zh=(typeof CY_LVN!=='undefined'&&CY_LVN[lv])||lv;
 var en=(typeof CY_LVEN!=='undefined'&&CY_LVEN[lv])||lv;
 return eb()===2?en:(eb()===1?zh+' · '+en:zh);
}
function listHtml(){
 var order=(typeof CY_ORDER!=='undefined'&&Array.isArray(CY_ORDER))?CY_ORDER:[];
 var seen={},levels=[],all=data();
 all.forEach(function(it){if(!isFab(it)&&!seen[it.level]){seen[it.level]=1;levels.push(it.level)}});
 levels.sort(function(a,b){return order.indexOf(a)-order.indexOf(b)});
 function btn(it,i){
  return '<button class="btn'+(S.sel===i?' g':' l')+'" style="font-size:17px" onclick="ZZ371_REC.select('+i+')">'
   +esc(it.emoji||'')+' '+esc(it.idiom)+(hasRec(it.idiom)?' 🎙️':'')+'</button>';
 }
 var h='<p style="margin:12px 0 2px"><b>🎓 '+T(U.idiomH)+'</b></p>';
 levels.forEach(function(lv){
  h+='<p class="sub" style="margin:10px 0 4px"><b>'+esc(levelName(lv))+'</b></p><div style="display:flex;gap:6px;flex-wrap:wrap">';
  all.forEach(function(it,i){if(!isFab(it)&&it.level===lv)h+=btn(it,i)});
  h+='</div>';
 });
 /* 寓言 13 則：龜兔（登記表 65）排第一，其後 12 則新寓言 */
 h+='<p style="margin:18px 0 4px"><b>🦊 '+T(U.fableH)+'</b></p><div style="display:flex;gap:6px;flex-wrap:wrap">';
 all.forEach(function(it,i){if(it.kind==='fable')h+=btn(it,i)});
 all.forEach(function(it,i){if(it.fab)h+=btn(it,i)});
 h+='</div>';
 return h;
}
function panelHtml(){
 var it=data()[S.sel];
 if(!it)return '<p class="sub">'+T(U.pickFirst)+'</p>';
 var sc=scriptFor(it),m=idx()[it.idiom],M=mr()||{state:'idle'};
 var h='<div style="border:2px solid var(--line);border-radius:12px;padding:10px;margin:6px 0">';
 h+='<div style="font-size:34px;font-weight:800;text-align:center">'+esc(it.emoji||'')+' '+esc(it.idiom)+'</div>';
 if(it.readings)h+='<p class="sub" style="text-align:center;margin:2px 0">'
  +esc(it.readings.map(function(r){return cmn()?(r.zy+' '+r.py):r.j}).join('　'))+'</p>';
 h+='<p style="margin:8px 0 2px"><b>'+T(U.script)+'</b></p>'
  +'<div class="story" style="text-align:left"><p style="font-size:19px;line-height:1.8;margin:2px 0"><b>'+esc(it.idiom)+'。</b></p>'
  +'<p class="sub" style="margin:6px 0 0"><b>'+T(isFab(it)?U.fabStoryH:U.storyH)+'</b></p>'
  +'<p style="font-size:19px;line-height:1.8;margin:2px 0">'+esc(sc.story)+'</p>'
  +'<p class="sub" style="margin:6px 0 0"><b>'+T(isFab(it)?U.fabMeanH:U.meanH)+'</b></p>'
  +'<p style="font-size:19px;line-height:1.8;margin:2px 0">'+esc(sc.explain)+'</p>';
 if(eb()!==0)h+='<p class="sub" style="margin:8px 0 0">🇨🇦 <b>'+esc(sc.en)+'</b><br>'+esc(sc.enStory)+'</p>';
 h+='</div>';
 if(m)h+='<p style="margin:6px 0">🎙️ '+T(U.hasRec)+'（'+fmtDur(m.d)+' · '+fmtKB(m.s)+'） '
  +'<button class="btn" data-zz371="1" onclick="ZZ371_REC.playSel()">▶️ '+T(U.play)+'</button> '
  +'<button class="btn l" data-zz371="1" onclick="ZZ371_REC.stop()">⏹ '+T(U.stop)+'</button> '
  +'<button class="btn l" onclick="ZZ371_REC.delSel(this)">🗑 '+T(U.del)+'</button></p>';
 else h+='<p class="sub" style="margin:6px 0">'+T(U.noRec)+'</p>';
 if(M.state==='recording'){
  h+='<p style="margin:8px 0"><button class="btn" style="background:var(--no);font-size:18px" onclick="ZZ371_REC.recStop()">⏹ '+T(U.stop)+'</button> <b>🔴 '+T(U.recording)+' <span id="v271rectime">0:00</span> / 3:00</b></p>';
 }else if(M.state==='preview'){
  h+='<p style="margin:8px 0"><b>'+T(U.newRec)+'（'+fmtDur(M.dur)+'）</b></p>'
   +'<p style="margin:6px 0"><button class="btn" data-zz371="1" onclick="ZZ371_REC.prevPlay()">▶️ '+T(U.play)+'</button> '
   +'<button class="btn l" data-zz371="1" onclick="ZZ371_REC.stop()">⏹ '+T(U.stop)+'</button> '
   +'<button class="btn g" onclick="ZZ371_REC.recSave()">💾 '+T(U.save)+'</button> '
   +'<button class="btn" onclick="ZZ371_REC.recStart()">🔁 '+T(U.rerecord)+'</button> '
   +'<button class="btn l" onclick="ZZ371_REC.recDiscard()">✖ '+T(U.discard)+'</button></p>';
 }else{
  h+='<p style="margin:8px 0"><button class="btn g" style="font-size:18px" onclick="ZZ371_REC.recStart()"'+(micOK()?'':' disabled')+'>🎤 '+T(U.start)+'</button> '
   +'<button class="btn" onclick="ZZ371_REC.impClick()">📥 '+T(U.imp)+'</button>'
   +'<input id="zz371file" type="file" accept="audio/*" style="display:none" onchange="ZZ371_REC.impChange(this)"></p>'
   +'<p class="sub">'+T(U.limit)+'</p>';
 }
 if(S.msg)h+='<p class="sub" style="margin:6px 0">'+esc(S.msg)+'</p>';
 return h+'</div>';
}
function parentHtml(){
 return '<div class="bar"><button class="btn l" onclick="ZZ371_REC.closeParent()">'+esc(Ts(U.back))+'</button>'
  +'<span class="sub">'+esc(Ts(U.title))+'</span></div>'
  +tabsHtml('idiom')
  +'<div class="story" style="text-align:left"><p>'+T(U.intro)+'</p>'+countsHtml()+'</div>'
  +'<div class="story">'+warnHtml()
  +'<p style="margin:8px 0 2px"><b>'+T(U.pick)+'</b></p><div id="zz371list">'+listHtml()+'</div>'
  +'<p id="zz371step2" style="margin:16px 0 2px"><b>'+T(U.step2)+'</b></p><div id="zz371panel">'+panelHtml()+'</div></div>';
}
function renderParent(){
 var pg=el('v271page');
 if(!pg||S.mode!=='idiom')return;
 var y=pg.scrollTop;
 pg.innerHTML='<div class="v271wrap">'+parentHtml()+'</div>';
 try{pg.scrollTop=y}catch(e){}
}
function openIdiom(){
 if(!parentUnlocked())return false;          /* 唔繞 PIN：家長區未解鎖就唔開 */
 if(S.mode!=='idiom'&&active()&&!confirmLeave())return false;
 ZZREC.cancel();stopPlayback();S.mode='idiom';S.msg='';
 var pg=el('v271page');if(!pg)return false;
 pg.innerHTML='<div class="v271wrap">'+parentHtml()+'</div>';
 pg.classList.add('on');
 try{pg.scrollTop=0}catch(e){}
 return true;
}
function openChar(){
 if(!parentUnlocked())return false;
 if(S.mode!=='char'&&active()&&!confirmLeave())return false;
 ZZREC.cancel();stopPlayback();S.mode='char';
 if(ROOT.V271&&V271.open)V271.open();         /* 字卡頁原版；分頁掣由 observer 補返 */
 injectTabs();
 return true;
}
function injectTabs(){
 var pg=el('v271page');
 if(!pg||!pg.classList.contains('on')||S.mode!=='char'||el('zz371tabs'))return;
 var bar=pg.querySelector('.bar');
 if(bar)bar.insertAdjacentHTML('afterend',tabsHtml('char'));
}
function closeParent(){
 ZZREC.cancel();
 if(active()&&!confirmLeave())return;
 stopPlayback();S.mode='char';
 if(ROOT.V271&&V271.close)V271.close();       /* 關 overlay＋更新家長分頁列計數照舊 */
}

/* ---------- 小朋友成語頁（有錄音先出；唔做假高亮） ---------- */
function kidHtml(i){
 var it=data()[i];
 if(!it||!hasRec(it.idiom))return '';
 var playing=S.playing&&S.playing.kind==='idiom'&&S.playing.idiom===it.idiom;
 var h='<div id="zz371kid" data-zz371-idiom="'+esc(it.idiom)+'" style="text-align:center;margin:10px 0">';
 if(playing)
  h+='<button class="btn" data-zz371="1" style="background:var(--no);font-size:20px;font-weight:800;padding:12px 22px;border-radius:16px" onclick="ZZ371_REC.stop()">⏹ '+T(U.kidStop)+'</button>';
 else
  h+='<button class="btn g" data-zz371="1" style="font-size:20px;font-weight:800;padding:12px 22px;border-radius:16px" onclick="ZZ371_REC.playKid('+i+')">🎧 '+T(U.hear)+'</button>';
 if(S.kidMsg)h+='<p class="sub" style="margin:6px 0">'+esc(S.kidMsg)+'</p>';
 return h+'</div>';
}
function injectKid(i){
 var z=el('v2zone');if(!z)return;
 var old=el('zz371kid');if(old)old.remove();
 S.kidMsg='';
 var h=kidHtml(i);if(!h)return;
 var sec=z.querySelector('h3.sec');            /* 由來故事標題之前；動畫入口喺 .bar 之後，唔撞 */
 if(sec)sec.insertAdjacentHTML('beforebegin',h);else z.insertAdjacentHTML('beforeend',h);
}
function refreshPlayUI(){
 var k=el('zz371kid');
 if(k){
  var idiom=k.getAttribute('data-zz371-idiom'),i=-1;
  data().forEach(function(it,j){if(it.idiom===idiom)i=j});
  if(i>=0){var h=kidHtml(i);if(h)k.outerHTML=h;else k.remove()}
 }
}

/* ---------- 對外 ---------- */
ROOT.ZZ371_REC={
 openParent:function(mode){return mode==='idiom'?openIdiom():openChar()},
 openIdiom:openIdiom,openChar:openChar,closeParent:closeParent,
 tabsHtml:tabsHtml,parentHtml:parentHtml,renderParent:renderParent,
 select:function(i){
  if(i===S.sel)return;
  ZZREC.cancel();
  if(active()&&!confirmLeave())return;
  stopPlayback();S.sel=i;S.msg='';S.warn='';renderParent();
  /* 清單排第一步之後錄音區喺下方：揀完直接捲去第二步，唔使家長自己搵 */
  var pg=el('v271page'),st=el('zz371step2');
  try{if(pg&&st)pg.scrollTop+=st.getBoundingClientRect().top-pg.getBoundingClientRect().top-8;
   else if(pg)pg.scrollTop=0}catch(e){}
 },
 recStart:recStart,recStop:recStop,recSave:recSave,recDiscard:recDiscard,prevPlay:prevPlay,
 impClick:impClick,impChange:impChange,
 playSel:function(){var it=data()[S.sel];if(it)playIdiom(it.idiom,function(){S.msg='⚠️ '+Ts(U.kidMissing);renderParent()})},
 delSel:function(btn){var it=data()[S.sel];if(it)del(it.idiom,btn)},
 kidHtml:kidHtml,injectKid:injectKid,
 injectKidByName:function(name){var i=-1;data().forEach(function(it,j){if(it.idiom===name)i=j});
  if(i>=0)injectKid(i);return i},
 playKid:function(i){var it=data()[i];if(!it)return;S.kidMsg='';
  playIdiom(it.idiom,function(){S.kidMsg=Ts(U.kidMissing);refreshPlayUI()})},
 playIdiom:playIdiom,stop:stopPlayback,
 hasRec:hasRec,counts:counts,scriptFor:scriptFor,parentUnlocked:parentUnlocked,
 exportRecs371:exportRecs371,prepareRecs371:prepareRecs371,applyRecs371:applyRecs371,
 _test:{U:U,S:function(){return S},idx:idx,keyFor:keyFor,normMime:normMime,sniff:sniff,
  lim:lim,active:active,discardRec:discardRec,saveBlob:saveBlob,del:del,
  setTx:function(fn){_txOverride=fn},MAXSEC:MAXSEC,IDXKEY:IDXKEY,data:data,listHtml:listHtml}
};

/* ---------- 接駁（全部 guard，載入次序唔啱都唔會爆；建議排 feat363／story371 之後） ---------- */
if(typeof document!=='undefined'){
 try{ /* 成語詳細頁：包 CYdetailPage（CY.detail、轉 EB 重畫、story371 包完之後都覆蓋到） */
  var _d=ROOT.CYdetailPage;
  if(typeof _d==='function'&&!_d._zz371rec){
   var _w=function(i){stopPlayback();var r=_d.apply(null,arguments);try{injectKid(i)}catch(e){}return r};
   _w._zz371rec=true;ROOT.CYdetailPage=_w;
  }
 }catch(e){}
 try{ /* 離頁即停家長版（show 係全 App 切頁入口；錄音唔喺呢度殺，overlay 仲喺面） */
  var _s=ROOT.show;
  if(typeof _s==='function'&&!_s._zz371rec){
   var _ws=function(){stopPlayback();return _s.apply(this,arguments)};
   _ws._zz371rec=true;ROOT.show=_ws;
  }
 }catch(e){}
 try{ /* 字卡錄音頁關閉都問未儲存（V271 原版直接唔見；成語 closeParent 已先確認，唔會問兩次） */
  if(ROOT.V271&&typeof V271.close==='function'&&!V271.close._zz371rec){
   var _c=V271.close;
   var _wc=function(){ZZREC.cancel();if(active()&&!confirmLeave())return;stopPlayback();S.mode='char';return _c.apply(this,arguments)};
   _wc._zz371rec=true;V271.close=_wc;
  }
 }catch(e){}
 try{ /* V271.setMode 等會成頁重畫沖走分頁掣：observer 補返（injectTabs 自己 guard，唔循環） */
  var pg0=el('v271page');
  if(pg0&&ROOT.MutationObserver)new MutationObserver(function(){injectTabs()}).observe(pg0,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 }catch(e){}
 try{ /* 撳其他掣（TTS／高亮／動畫／導航）即停家長版：story371 直行 SPK272，V271 攔截覆蓋唔到 */
  document.addEventListener('click',function(e){
   if(!S.playing)return;
   var t=e.target;
   if(t&&t.closest&&t.closest('[data-zz371]'))return;
   if(t&&t.closest&&t.closest('button,.cell,[onclick]'))stopPlayback();
  },true);
 }catch(e){}
 try{ /* 返回：back370 已問未儲存；確認咗離開之後 overlay 唔喺度，先真停咪（唔好錄住走） */
  ROOT.addEventListener('popstate',function(){
   stopPlayback();
   setTimeout(function(){var pg=el('v271page');
    if(active()&&(!pg||!pg.classList.contains('on'))){discardRec();S.mode='char'}},150);
  });
  ROOT.addEventListener('beforeunload',function(e){
   if(active()){e.preventDefault();e.returnValue=''}
  });
  document.addEventListener('visibilitychange',function(){if(document.hidden){stopPlayback();stopRecBg()}});
  ROOT.addEventListener('pagehide',function(){stopPlayback();stopRecBg()});
 }catch(e){}
 try{ /* 轉 EB／粵國：成語錄音頁開住就跟住換文案同故事稿（錄緊都保留狀態） */
  ['togEB','togVM'].forEach(function(k){
   if(typeof ROOT[k]==='function'&&!ROOT[k]._zz371rec){
    var f=ROOT[k];
    var w=function(){var r=f.apply(this,arguments);
     try{var pg=el('v271page');if(pg&&pg.classList.contains('on')&&S.mode==='idiom')renderParent()}catch(e){}
     return r};
    w._zz371rec=true;ROOT[k]=w;
   }
  });
 }catch(e){}
}
})();
