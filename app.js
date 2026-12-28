'use strict';
const $=id=>document.getElementById(id), num=id=>$(id).value.trim()===''?NaN:Number($(id).value), fmt=(n,d=1)=>Number(n.toFixed(d)).toString(), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const types=[
['road','競速公路車','Road race','彎把、長距離或競速。先從安全、放鬆的手變位置開始；較低把手需有足夠柔軟度。','700C；常見窄胎，實際看胎側。'],
['endurance','耐力公路車','Endurance','彎把、舒適長途。先從手變握位接近座墊高度，再逐步確認可接受落差。','700C；較寬公路胎。'],
['gravel','礫石車','Gravel','混合路面，以操控和舒適優先；彎把手變處與下把均能煞車。','700C／650B；看實際胎寬及胎體。'],
['hybrid','平把通勤／旅行車','Hybrid / Touring','先以握把約與坐墊同高或略高為起點，肘部微彎、肩膀放鬆。','700C／26吋等；載物時考量總重。'],
['mtb','登山車','MTB','不要以公路車的長把立套用登山車。保持活動空間與操控能力，採車架原廠設定。','26／27.5／29吋；越野胎壓用原廠指南。'],
['fold','小徑／折疊車','Folding','檢查伸縮把手與座管的原廠限位；先以直立舒適與可靠煞車為主。','16／20吋等，小輪不能直接套用大輪公式。'],
['kids','兒童／青少年車','Kids / Youth','能獨立上下車、穩定起步與停車、觸及煞把優先；不要照搬成人坐墊公式。','12–26吋等；依胎、框標示及原廠建議。'],
['ebike','電輔車','E-bike','以實際車架類型及載重為主，確認煞車可及性；電池和貨物重量需納入。','依實際輪徑及載重胎規格。']
]
$('type').innerHTML=types.map(t=>'<option value="'+t[0]+'">'+t[1]+'</option>').join('');$('type').value='hybrid';
$('axles').innerHTML=['F','R'].map((s,i)=>'<div class="axle"><h3>'+['前輪 FRONT','後輪 REAR'][i]+'</h3><label>胎寬（mm）<input id="width'+s+'" type="number" inputmode="decimal" placeholder="例：35" min="15" max="130"></label><label>胎側最低 PSI<input id="min'+s+'" type="number" inputmode="decimal" placeholder="依標示" min="0" max="150"></label><label>胎側最高 PSI<input id="max'+s+'" type="number" inputmode="decimal" placeholder="依標示" min="1" max="150"></label><label>輪圈最高 PSI<input id="rimMax'+s+'" type="number" inputmode="decimal" placeholder="依原廠" min="1" max="150"></label><label class="manual" hidden>原廠／實測 PSI<input id="manual'+s+'" type="number" inputmode="decimal" min="1" max="150"></label></div>').join('');
const ids=()=>Array.from(document.querySelectorAll('input[id],select[id]')).map(x=>x.id).filter(id=>!['searchType','profileName','notes'].includes(id)&&!id.startsWith('q'));
let profiles=[];try{profiles=JSON.parse(localStorage.getItem('velo_public_profiles')||'[]');if(!Array.isArray(profiles))profiles=[];const st=JSON.parse(localStorage.getItem('velo_public_draft')||'null');if(st)for(const [id,v] of Object.entries(st)){if($(id))$(id).value=v}}catch{}
function getState(){return Object.fromEntries(ids().map(id=>[id,$(id).value]))}
function draft(){try{localStorage.setItem('velo_public_draft',JSON.stringify(getState()))}catch{}}
function tab(t){document.querySelectorAll('.panel').forEach(p=>p.hidden=p.id!==t);document.querySelectorAll('nav button').forEach(b=>{b.classList.toggle('active',b.dataset.tab===t);b.setAttribute('aria-selected',String(b.dataset.tab===t))});window.scrollTo({top:0,behavior:'instant'});if(t==='garage')renderProfiles()}
document.querySelectorAll('nav button').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.tab)));
function metric(label,n,unit){return '<div class="metric"><small>'+label+'</small><strong>'+n+'</strong> <span>'+unit+'</span></div>'}
function err(el,s){$(el).innerHTML='<div class="card warning" role="alert">'+esc(s)+'</div>'}
function calcFit(){
 const ht=num('height'),ins=num('inseam'),arm=num('arm'),curr=num('currentSaddle'), type=$('type').value,p=$('posture').value, t=types.find(a=>a[0]===type)||types[3];
 if(!Number.isFinite(ht)||!Number.isFinite(ins)||ht<90||ht>220||ins<35||ins>110||ins/ht<.35||ins/ht>.58){err('fitResult','請確認身高、跨高及公分單位。這兩個尺寸的比例不在本工具檢查範圍。');return}
 if(Number.isFinite(arm)&&(arm<15||arm>65)){err('fitResult','請量手肘到伸直中指尖的長度，15–65 cm。');return}
 const h=Velo.saddle(ins), child=type==='kids'||ht<140;
 if(child){$('fitResult').innerHTML='<div class="result"><h3>兒童／小身高安全檢查</h3><p>依車型與孩子熟練程度從較低坐墊開始，確認能安全停車、上下車與操控煞車。成人 0.883 公式不作為此處的目標。請比對原廠身高表。</p><p>'+t[3]+'</p><a href="https://www.giant-bicycles.com/tw/stp-bike-sizing-guide">兒童車原廠尺寸指引</a></div>';return}
 const diff=Number.isFinite(curr)?(h-curr):null, range=Number.isFinite(arm)?[arm,arm+8]:null;
 let saddleText=diff===null?'量出現在的五通中心至坐墊頂面，再和參考值比較。':Math.abs(diff)<.25?'目前高度與公式起點接近。':'公式起點比目前'+(diff>0?'高':'低')+fmt(Math.abs(diff)*10,0)+' mm；先每次僅微調 2–3 mm，確認關節角度與舒適度。';
 let cockpit=type==='mtb'||type==='fold'?'此車型幾何特殊，以原廠設定及實際握位為主，不用通用手長公式指定把立。':range?'用手肘貼坐墊鼻端、手指朝向把立夾座的簡易檢查：手指可碰到至相差約 8 cm 為粗略範圍。你的量測帶約 '+fmt(range[0])+'–'+fmt(range[1])+' cm（沿此手肘指尖方向，不是水平車架 Reach）。若遠超範圍且騎乘過度伸展，考慮縮短／抬高把立。':'補上手肘到指尖尺寸，即可顯示簡易座艙伸距檢查。';
 $('fitResult').innerHTML='<div class="result"><div class="eyebrow">YOUR STARTING POINT</div><h3>坐墊與座艙</h3><div class="metrics">'+metric('坐墊高度',fmt(h),'cm')+metric('手肘至夾座檢查',range&&type!=='mtb'&&type!=='fold'?fmt(range[0])+'–'+fmt(range[1]):'—','cm')+'</div><p><b>坐墊：</b>'+saddleText+' 公式為跨高 × 0.883；量五通中心沿座管方向至坐墊頂面。穿騎乘鞋，腳跟踩到底時腿近伸直但骨盆不左右擺；正常前腳掌踩踏時膝蓋應微彎。</p><p><b>把手：</b>'+cockpit+'</p><p><b>高度：</b>'+ (p==='comfort'?'先從實際握位與坐墊約同高或略高開始。':p==='balance'?'先以實際握位接近坐墊高度為起點，能自然微前傾再評估是否降低。':'運動坐姿可能需要較低握位，但無法只用身高或手長指定落差。先確認肩頸、煞車掌控和髖部活動。')+'</p><p><b>'+esc(t[1])+'：</b>'+t[3]+'</p><p class="hint">坐墊先調前後與高度，再調座艙。三項人體尺寸只能得到起始值；精確把立需要車架 Stack/Reach、頭管角、把手形狀與實際姿勢、曲柄長度。<a href="https://www.giant-bicycles.com/tw/adjusting-your-saddle">Giant</a> · <a href="https://www.cyclinguk.org/cycle-magazine/size-bike-need">Cycling UK</a></p></div>';
 draft()
}
function calcStem(){
 let a=['headAngle','oldLen','oldAng','newLen','newAng','spacer'].map(num), lim=[[55,85],[20,180],[-45,60],[20,180],[-45,60],[-40,40]];
 if(a.some((x,i)=>!Number.isFinite(x)||x<lim[i][0]||x>lim[i][1])){err('stemResult','請確認所有把立尺寸與角度，勿超出輸入範圍。');return}
 let v=Velo.stem(...a),label=(n,pos,neg)=>Math.abs(n)<.05?'不變':n>0?pos:neg;
 $('stemResult').innerHTML='<div class="result" style="margin-top:12px"><div class="metrics">'+metric('水平 '+label(v.x,'向前','向後'),fmt(Math.abs(v.x)),'mm')+metric('垂直 '+label(v.y,'升高','降低'),fmt(Math.abs(v.y)),'mm')+'</div><p class="hint">幾何差值（相同夾持中心高度假設）；不是對個人的最佳值。若要縮短伸距、抬高握位，先看本結果是否符合目標。</p></div>';draft()
}
function showManual(){let is=$('mode').value==='manual';document.querySelectorAll('.manual').forEach(e=>e.hidden=!is)}
function calcPressure(){
 let m=$('mode').value, w=num('weight'), d=num('diameter'), rType=$('rimType').value,bw=num('bikeWeight');
 let system=Number.isFinite(bw)&&Number.isFinite(w)?fmt(bw+w)+' kg（紀錄；表格僅使用騎士＋隨身裝備體重，假設一般車重）':'未填車重，無法核對整體載重';
 let html='<div class="result"><h3>前後輪參考數值</h3><p class="hint">系統重量：'+system+'。若電輔、貨載或異常車重，請改用原廠總重計算器。</p>';
 for(const [s,side] of [['F','前輪'],['R','後輪']]){
  const width=num('width'+s), rim=num('rim'+s);
  let ref=Velo.pressureRef({mode:m,weight:w,width,rim,diameter:d,manual:num('manual'+s)});
  if(ref.error){html+='<section class="card"><h3>'+side+'</h3><p class="warning">'+esc(ref.error)+'</p></section>';continue}
  let check=Velo.bounds({psi:ref.psi,tireMin:num('min'+s),tireMax:num('max'+s),rimMax:num('rimMax'+s),rimType:rType,mode:m,width})
  const isValid=check.status==='within', label=isValid?'限制內參考值':'未驗證／勿直接使用';
  // Display the rounded decimal only if also within specified limits. Else conservative floor to 0.1 if legal; otherwise omit usable status.
  let shown=Number(ref.psi.toFixed(1));
  if(isValid && (shown>check.cap||shown<num('min'+s)))shown=Math.max(num('min'+s),Math.floor(ref.psi*10)/10);
  html+='<section class="card"><h3>'+side+' · '+label+'</h3><div class="metrics">'+metric('資料表參考',fmt(shown),'PSI')+metric('約',fmt(ref.psi/14.5037738,2),'bar')+'</div><p class="hint">'+esc(ref.source)+'</p><p class="'+(isValid?'hint':'warning')+'">'+esc(check.message)+'</p></section>'
 }
 html+='<p class="warning">前後輪若規格相同，表格可能得出相同參考值；本工具不捏造前後載重比例。實際前後壓力依載重、胎體與原廠個別計算。無鉤輪圈採保守上限 5 bar（72.5 PSI），即使胎側更高也須遵守輪圈較低上限；相容性仍需查證。<br>輪胎有裂紋、變形或胎唇未就位時不要騎乘。用胎壓計量冷胎，禁止超過任何原廠上限。</p></div>';
 $('pressureResult').innerHTML=html;draft()
}
function renderTypes(){let q=$('searchType').value.toLowerCase().trim();$('typeList').innerHTML=types.filter(t=>t.join(' ').toLowerCase().includes(q)).map(t=>'<article class="card typecard"><div><div class="eyebrow">'+t[2]+'</div><h3>'+t[1]+'</h3><p>'+t[3]+'</p><p>'+t[4]+'</p></div><button class="mini" data-type="'+t[0]+'">使用</button></article>').join('')||'<div class="card">沒有符合的車型，可在人體設定輸入自訂型號。</div>';document.querySelectorAll('[data-type]').forEach(b=>b.onclick=()=>{$('type').value=b.dataset.type;tab('fit');calcFit();draft()})}
function renderProfiles(){
 $('profiles').innerHTML=profiles.length?profiles.map((p,i)=>'<article class="card"><div class="eyebrow">'+esc(p.date)+'</div><h3>'+esc(p.name)+'</h3><p>'+esc(p.state.model||types.find(t=>t[0]===p.state.type)?.[1]||'自訂車款')+' · '+esc(p.state.height||'—')+' cm / 跨高 '+esc(p.state.inseam||'—')+' cm</p><p class="muted">'+esc(p.notes||'')+'</p><div class="profileBtns"><button class="mini" data-load="'+i+'">載入</button><button class="mini danger" data-remove="'+i+'">刪除</button></div></article>').join(''):'<div class="card muted">還沒有儲存自行車設定。新增一份自己的設定吧。</div>';
 document.querySelectorAll('[data-load]').forEach(b=>b.onclick=()=>{const p=profiles[Number(b.dataset.load)];for(const [id,v] of Object.entries(p.state)){if($(id))$(id).value=v}$('profileName').value=p.name;$('notes').value=p.notes;showManual();calcFit();calcStem();calcPressure();draft();if(typeof window.refreshQuickFromDetail==='function')window.refreshQuickFromDetail();tab('fit')})
 document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{if(!confirm('刪除此儲存設定？不影響目前輸入。'))return;profiles.splice(Number(b.dataset.remove),1);try{localStorage.setItem('velo_public_profiles',JSON.stringify(profiles));renderProfiles()}catch{alert('瀏覽器無法寫入本機資料。')}})
}
$('saveProfile').onclick=()=>{let name=$('profileName').value.trim();if(!name){alert('請輸入設定名稱');$('profileName').focus();return}let p={name,date:new Date().toLocaleDateString('zh-TW'),notes:$('notes').value,state:getState()};profiles.push(p);try{localStorage.setItem('velo_public_profiles',JSON.stringify(profiles));renderProfiles();$('profileName').value='';$('notes').value=''}catch{profiles.pop();alert('瀏覽器無法儲存，請確認本機儲存設定。')}}
$('calcFit').onclick=calcFit;$('calcStem').onclick=calcStem;$('calcPressure').onclick=calcPressure;$('mode').onchange=showManual;$('searchType').oninput=renderTypes;
document.querySelectorAll('input,select').forEach(e=>e.addEventListener('change',draft));
showManual();renderTypes();renderProfiles();if($('height').value&&$('inseam').value)calcFit();
