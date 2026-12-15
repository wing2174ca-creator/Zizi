/* 《字字有故事》v3.74 聽寫提示外部修復。
   主檔已接近推送請求體積上限，故修復獨立成檔；由 print308.js 在首次載入、
   rpg374.js 之前按次序載入，並列入服務程式核心。主檔內 V227 在本檔之前定義；
   如載入次序異常，本檔會等到 V227 出現才安裝一次，不重複綁定。
   全部聽寫入口最終均呼叫 V227.dict：遊戲樂園、舊學習區按鈕、自訂字表。
   本檔完整接管 dict／dshow／dmark／dsay 及 V227._r 重畫，避免舊閉包的
   延遲朗讀在語言切換或重畫時重新生效。畫面文字和流程沿用 v158，只改朗讀提示
   及延遲朗讀守衛；不改資料格式。 */
(function(){
'use strict';
if(window.DICT374)return;
window.DICT374={installed:false};
function $$(id){return document.getElementById(id);}
function eb(){try{return (typeof EB!=='undefined')?EB:0;}catch(e){return 0;}}
function T(zh,en){var e=eb();if(e===2)return en;if(e===1)return zh+'<span style="font-size:12px;font-weight:400;color:var(--acc2)"> · '+en+'</span>';return zh;}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function sayX(t){try{say(t);}catch(e){}}
var _active374=false;
function stop374(){_active374=false;
  try{if(window.ZZ372_VOICE&&ZZ372_VOICE.stop){ZZ372_VOICE.stop();return;}}catch(e){}
  try{if(window.speechSynthesis)speechSynthesis.cancel();}catch(e){}}
function page(title,body){
  var z=$$('v2zone');if(!z)return;
  z.innerHTML='<div class="bar"><button class="btn l" onclick="V227.home()">← 返回</button><span class="sub">'+title+'</span></div>'+body;
  try{show('v2zone');}catch(e){}
}
/* 詞語多於一字且含目標字時讀「寫出「夏天」的「夏」字。」；斜線詞選第一個
   含目標字的多字詞；重複字照讀，多音字靠詞語語境；缺失、單字或不含目標字
   時讀「寫出「X」字。」，不無聲、不讀錯詞。 */
function prompt375(c,w,verb){
  c=String(c||'');if(!c)return '';if(verb==null)verb='選出';
  var alts=String(w||'').split(/[／\/]/);
  for(var i=0;i<alts.length;i++){
    var x=alts[i].replace(/[^\u3400-\u9fff]/g,'');
    if(x.length>1&&x.indexOf(c)>=0)return verb+'「'+x+'」的「'+c+'」字。';
  }
  return verb+'「'+c+'」字。';
}
window.ZZ375={prompt:prompt375,choose:function(c,w){return prompt375(c,w,'選出')},
  write:function(c,w){return prompt375(c,w,'寫出')}};
function dictPrompt374(q){return prompt375(q&&q.c,q&&q.w,'寫出');}
/* 主檔兩處只讀詞語的單字提示以情境收口，避免重寫五百萬字節主檔：
   溫習第一次答錯提示、圖字配對按圖。單字朗讀不改，家長錄音仍優先；
   詞語／句子／回饋及其他頁面不改。 */
var _mb375=null;
document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('.mb[data-s="e"]'):null;
  _mb375=b?{c:b.dataset.c,at:Date.now()}:_mb375;
},true);
try{
  var _say375=window.say;
  if(typeof _say375==='function'&&!_say375._zz375){
    var w375=function(t){
      try{
        var s=String(t||''),han=s.replace(/[^\u3400-\u9fff]/g,'');
        if(han.length>1&&han===s){
          var qz=$$('quiz');
          if(qz&&!qz.classList.contains('hide')&&window.q&&q.a&&s.indexOf(q.a.c)>=0)
            t=prompt375(q.a.c,s,'選出');
          else if(_mb375&&Date.now()-_mb375.at<1500&&s.indexOf(_mb375.c)>=0&&document.querySelector('.mb'))
            t=prompt375(_mb375.c,s,'選出');
        }
      }catch(e){}
      return _say375.call(this,t);
    };
    w375._zz375=true;window.say=w375;
  }
}catch(e){}
function dictStart374(custom){
  if(custom&&custom.length){V227._d={qs:shuf(custom.slice()).slice(0,Math.min(5,custom.length)),i:0,ok:0,shown:false};dictShow374();return;}
  var seen=D.filter(function(d){try{return P[d.c]&&P[d.c].seen;}catch(e){return false;}});
  var pool=seen.length>=5?seen:D.filter(function(d){return d.L==='K'||d.L==='K2'||d.L==='K3'||d.L==='A';});
  pool=shuf(pool).sort(function(a,b){var pa=P[a.c]?P[a.c].box||0:0,pb=P[b.c]?P[b.c].box||0:0;return pa-pb;}).slice(0,12);
  V227._d={qs:shuf(pool).slice(0,5),i:0,ok:0,shown:false};dictShow374();
}
function dictShow374(){
  V227._r=dictShow374;_active374=true;
  var S=V227._d;if(!S)return;
  var q=S.qs[S.i];
  if(!q){
    page(T('聽寫','Dictation'),'<div class="big"><div style="font-size:48px">✍️</div><p>'+T('聽寫完成！寫啱 '+S.ok+' / '+S.qs.length+' 個。','Dictation done! '+S.ok+' / '+S.qs.length+' correct.')+'</p></div><p><button class="btn g" onclick="V227.dict()">'+T('再來一次','Again')+'</button> <button class="btn l" onclick="V227.home()">返回</button></p>');
    return;
  }
  var h='<p>'+T('第 '+(S.i+1)+' / '+S.qs.length+' 個','Word '+(S.i+1)+' / '+S.qs.length)+'</p>'+
   '<div class="big"><p style="font-size:18px">'+T('聽一聽，喺紙上寫出「'+(S.shown?'':'？')+'」呢個字。','Listen, then write the character on paper.')+'</p>'+
   '<p><button class="btn" onclick="V227.dsay()">🔊 再聽一次</button></p>';
  if(S.shown){
    h+='<div style="font-size:96px;line-height:1.1">'+q.c+'</div><p>'+esc(q.w)+'</p><p class="sub">'+esc(q.s)+'</p>'+
     '<p>'+T('你寫啱咗嗎？','Did you write it correctly?')+'</p>'+
     '<p><button class="btn g" onclick="V227.dmark(true)">✅ '+T('啱','Yes')+'</button> <button class="btn l" onclick="V227.dmark(false)">❌ '+T('錯咗','No')+'</button></p>';
  }else{
    h+='<p><button class="btn g" onclick="V227.dshow()">👀 '+T('睇答案','Show answer')+'</button></p>';
  }
  h+='</div>';
  page(T('聽寫','Dictation'),h);
  if(!S.shown){var _di=S.i,_btn=$$('v2zone')&&$$('v2zone').querySelector('[onclick="V227.dsay()"]');
   setTimeout(function(){var z=$$('v2zone');
    if(V227._d===S&&S.i===_di&&!S.shown&&z&&!z.classList.contains('hide')&&_btn&&_btn.isConnected&&z.querySelector('[onclick="V227.dsay()"]')===_btn)sayX(dictPrompt374(q));},350);}
}
function dmark374(ok){
  var S=V227._d;if(!S)return;
  var q=S.qs[S.i];if(!q)return;
  try{rec(q.c,'q',ok,$$('v2zone')&&$$('v2zone').firstChild);}catch(e){}
  if(ok)S.ok++;
  S.i++;S.shown=false;dictShow374();
}
function install374(){
  if(window.DICT374.installed)return true;
  if(!window.V227)return false;
  V227.dict=dictStart374;
  V227.dshow=function(){if(V227._d){V227._d.shown=true;dictShow374();}};
  V227.dmark=dmark374;
  V227.dsay=function(){var S=V227._d,q=S&&S.qs[S.i];if(q)sayX(dictPrompt374(q));};
  V227._dictPrompt=dictPrompt374;
  V227._dict374=true;
  /* 中央離頁停聲保留 400 毫秒世代守衛；聽寫另加明確守衛，快速離頁或
     同一容器換成其他畫面亦即時停聲。聽寫自己重畫時按鈕仍在，不受影響。 */
  try{var _show374=window.show;
   if(typeof _show374==='function'&&!_show374._dict374){
    var _w374=function(id){var z=$$('v2zone');
     if(_active374&&(id!=='v2zone'||!z||!z.querySelector('[onclick="V227.dsay()"]')))stop374();
     return _show374.apply(this,arguments);};
    _w374._dict374=true;window.show=_w374;}}catch(e){}
  window.DICT374.installed=true;
  return true;
}
window.DICT374.prompt=dictPrompt374;
window.DICT374.install=install374;
if(!install374()){
  var _n=0,_t=setInterval(function(){if(install374()||++_n>200)clearInterval(_t);},50);
}
})();
