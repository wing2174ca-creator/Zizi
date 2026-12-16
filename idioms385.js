/* 《字字有故事》v169 新成語 48 句主圖：版本化圖包 idioms385a-img.json／idioms385b-img.json 按需載入（獨立驗證時單包 5.38 MB 超過 GitHub 推送上限，拆為兩包，圖像位元組不變）。
   共用進行中請求；失敗按 600／1500／3000 毫秒重試三次，仍失敗清走進行中狀態
   並冷卻 30 秒（避免畫面觀察器頻密重打），冷卻後再入頁可再試。
   詳情失敗移除佔位只留文字；不改進度、星星、錄音或備份格式，不覆蓋舊圖包。 */
(function(){
'use strict';
if(window.IDIOMS385)return;
var MAP={"自相矛盾":"zi-xiang-mao-dun","塞翁失馬":"sai-weng-shi-ma","未雨綢繆":"wei-yu-chou-mou","杯弓蛇影":"bei-gong-she-ying","望梅止渴":"wang-mei-zhi-ke","杞人憂天":"qi-ren-you-tian","朝三暮四":"zhao-san-mu-si","濫竽充數":"lan-yu-chong-shu","半途而廢":"ban-tu-er-fei","磨杵成針":"mo-chu-cheng-zhen","螳螂捕蟬":"tang-lang-bu-chan","鷸蚌相爭":"yu-bang-xiang-zheng","驚弓之鳥":"jing-gong-zhi-niao","老馬識途":"lao-ma-shi-tu","夜郎自大":"ye-lang-zi-da","鄭人買履":"zheng-ren-mai-lu","買櫝還珠":"mai-du-huan-zhu","一諾千金":"yi-nuo-qian-jin","臨渴掘井":"lin-ke-jue-jing","虎頭蛇尾":"hu-tou-she-wei","囫圇吞棗":"hu-lun-tun-zao","再接再厲":"zai-jie-zai-li","人山人海":"ren-shan-ren-hai","車水馬龍":"che-shui-ma-long","走馬看花":"zou-ma-kan-hua","魚目混珠":"yu-mu-hun-zhu","完璧歸趙":"wan-bi-gui-zhao","孟母三遷":"meng-mu-san-qian","推己及人":"tui-ji-ji-ren","守望相助":"shou-wang-xiang-zhu","同舟共濟":"tong-zhou-gong-ji","眾志成城":"zhong-zhi-cheng-cheng","溫故知新":"wen-gu-zhi-xin","日積月累":"ri-ji-yue-lei","腳踏實地":"jiao-ta-shi-di","飲水思源":"yin-shui-si-yuan","不恥下問":"bu-chi-xia-wen","循序漸進":"xun-xu-jian-jin","萬紫千紅":"wan-zi-qian-hong","歡天喜地":"huan-tian-xi-di","津津有味":"jin-jin-you-wei","眉開眼笑":"mei-kai-yan-xiao","有備無患":"you-bei-wu-huan","一舉兩得":"yi-ju-liang-de","千方百計":"qian-fang-bai-ji","開卷有益":"kai-juan-you-yi","夸父逐日":"kua-fu-zhu-ri","黔驢技窮":"qian-lu-ji-qiong"};
var B=null,pending=null,coolUntil=0,attempts=0;
var DELAYS=[600,1500,3000];
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function swap(){
 if(!B)return;
 document.querySelectorAll('.idiompic385[data-idiom385]').forEach(function(e){
  var f=e.getAttribute('data-idiom385');
  if(B[f]){var im=document.createElement('img');im.className='idiomimg';
   im.src='data:image/webp;base64,'+B[f];im.alt=e.getAttribute('data-alt')||'';e.replaceWith(im)}
  else e.remove();
 });
}
function drop(){document.querySelectorAll('.idiompic385[data-idiom385]').forEach(function(e){e.remove()})}
function attempt(n){
 attempts++;
 return Promise.all(['idioms385a-img.json','idioms385b-img.json'].map(function(u){
    return fetch(u).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})}))
  .then(function(a){var j={};a.forEach(function(x){if(!x||typeof x!=='object')throw new Error('empty');
    Object.keys(x).forEach(function(k){j[k]=x[k]})});
   if(Object.keys(j).length!==48)throw new Error('incomplete');return j})
  .catch(function(e){
   if(n<DELAYS.length)return new Promise(function(res){setTimeout(res,DELAYS[n])}).then(function(){return attempt(n+1)});
   throw e;
  });
}
function load(){
 if(B)return Promise.resolve(B);
 if(pending)return pending;
 if(Date.now()<coolUntil)return Promise.resolve(null);
 pending=attempt(0).then(function(j){B=j;pending=null;swap();return B})
  .catch(function(){pending=null;coolUntil=Date.now()+30000;drop();return null});
 return pending;
}
var _old=typeof window.IDPIC==='function'?window.IDPIC:null;
window.IDPIC=function(it){
 var name=it&&it.idiom,f=name&&MAP[name];
 if(!f)return _old?_old(it):'';
 if(B&&B[f])return '<img class="idiomimg" src="data:image/webp;base64,'+B[f]+'" alt="'+esc(name)+'">';
 if(B||Date.now()<coolUntil)return ''; /* 缺圖或冷卻期：只留文字，不白頁 */
 load();
 return '<span class="idiompic385" data-idiom385="'+f+'" data-alt="'+esc(name)+'"></span>';
};
window.IDIOMS385={map:MAP,load:load,
 _test:{map:MAP,loaded:function(){return B?Object.keys(B).length:0},
  attempts:function(){return attempts},cooling:function(){return Date.now()<coolUntil},
  _clearCool:function(){coolUntil=0}}};
})();
