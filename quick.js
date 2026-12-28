'use strict';
(function(){
 const q=id=>document.getElementById(id), read=id=>q(id).value.trim()===''?NaN:Number(q(id).value), good=(n,lo,hi)=>Number.isFinite(n)&&n>=lo&&n<=hi;
 q('qType').innerHTML=q('type').innerHTML;
 const fitPairs=[['qType','type'],['qHeight','height'],['qInseam','inseam'],['qArm','arm'],['qCurrent','currentSaddle']];
 const pressurePairs=[['qWeight','weight'],['qDiameter','diameter'],['qWidth','widthF'],['qPMode','mode'],['qRim','rimF'],['qManual','manualF']];
 const quickIds=[...fitPairs.map(p=>p[0]),...pressurePairs.map(p=>p[0]),'qReach','qPreset','qRimType','qMin','qMax','qRimMax'];
 function saveQuick(){try{localStorage.setItem('velo_public_quick',JSON.stringify(Object.fromEntries(quickIds.map(id=>[id,q(id).value]))))}catch{}}
 function initialize(){for(let [a,b] of [...fitPairs,...pressurePairs])q(a).value=q(b).value;try{const st=JSON.parse(localStorage.getItem('velo_public_quick')||'null');if(st)for(let id of quickIds)if(typeof st[id]==='string')q(id).value=st[id]}catch{}}
 function showMode(m){const quick=m==='quick';q('quickPanel').hidden=!quick;q('detailPanel').hidden=quick;q('quickMode').classList.toggle('active',quick);q('detailMode').classList.toggle('active',!quick);q('quickMode').setAttribute('aria-pressed',String(quick));q('detailMode').setAttribute('aria-pressed',String(!quick));try{localStorage.setItem('velo_public_mode',m)}catch{}window.scrollTo({top:0,behavior:'instant'})}
 function pane(p){let fit=p==='fit';q('qFitPane').hidden=!fit;q('qPressurePane').hidden=fit;q('qFitTab').classList.toggle('active',fit);q('qPressureTab').classList.toggle('active',!fit);q('qFitTab').setAttribute('aria-pressed',String(fit));q('qPressureTab').setAttribute('aria-pressed',String(!fit))}
 function line(a,b){return '<div class="quick-line"><b>'+a+'</b><span>'+b+'</span></div>'}
 function quickErr(id,s){q(id).innerHTML='<div class="card warning" role="alert">'+esc(s)+'</div>'}
 function quickFit(){
  const ht=read('qHeight'),ins=read('qInseam'),arm=read('qArm'),curr=read('qCurrent'),reach=read('qReach'),type=q('qType').value;
  if(!good(ht,90,220)||!good(ins,35,110)||!good(ins/ht,.35,.58)){quickErr('qFitResult','請確認身高和跨高，並使用 cm。');return}
  if(Number.isFinite(arm)&&!good(arm,15,65)){quickErr('qFitResult','手長請量手肘到中指尖（15–65 cm）。');return}
  if(Number.isFinite(curr)&&!good(curr,20,105)){quickErr('qFitResult','請確認目前座墊高度（cm，五通中心到座墊頂）。');return}
  if(Number.isFinite(reach)&&!good(reach,15,90)){quickErr('qFitResult','請確認座墊鼻端至把立夾座距離（cm）。');return}
  if(type==='kids'||ht<140){q('qFitResult').innerHTML='<div class="result"><h3>兒童／小身高先確認安全</h3>'+line('座墊','以可穩定停車、起步與上下車為先。成人公式不直接套用。')+line('把手','手能可靠握住煞把，轉向無干涉。')+'<p class="hint"><a href="https://www.giant-bicycles.com/tw/stp-bike-sizing-guide">兒童車尺寸指引</a></p></div>';saveQuick();return}
  const h=Velo.saddle(ins),delta=Number.isFinite(curr)?(h-curr)*10:NaN,hasArm=Number.isFinite(arm),special=['mtb','fold'].includes(type);
  let adjustment=Number.isFinite(delta)?Math.abs(delta)<2.5?'接近起點，先保持不變。':'參考差 '+(delta>0?'升高 ':'降低 ')+fmt(Math.abs(delta),0)+' mm；先微調 2–3 mm，再驗證。':'量五通中心至座墊頂面，先以 '+fmt(h)+' cm 為起點。';
  let handle=special?'依原廠幾何與操控需求調整，不把成人公路／通勤伸距套到此車型。':!hasArm?'補上手肘到指尖，才能顯示伸距檢查。':Number.isFinite(reach)?reach>arm+8?'目前伸距超過粗估上限 '+fmt((reach-arm-8)*10,0)+' mm。如果實際也覺得過度伸展，優先試短／高把立。':reach<arm?'伸距低於粗估起點；只有確實覺得侷促時，才評估較長把立。':'目前在粗估檢查範圍內，若肩頸放鬆、煞把易握，先不要改。':'以手肘貼座墊鼻端，指尖至把立夾座相差 0–8 cm 為粗估檢查。';
  q('qFitResult').innerHTML='<div class="result"><div class="eyebrow">QUICK RESULT</div><div class="metrics">'+metric('座墊起始高度',fmt(h),'cm')+metric('座艙粗估檢查',hasArm&&!special?fmt(arm)+'–'+fmt(arm+8):'—','cm')+'</div><div class="quick-check">'+line('1 座墊',adjustment)+line('2 把手',handle)+line('3 確認','腳跟踩到底時腿近伸直、骨盆不搖晃，正常踩踏膝蓋微彎；握把時肩頸放鬆、煞車可及。')+'</div><p class="hint">座墊＝跨高 × 0.883；伸距是人體簡易檢查，不是把立長度。<a href="https://www.giant-bicycles.com/tw/adjusting-your-saddle">Giant</a> · <a href="https://www.cyclinguk.org/cycle-magazine/size-bike-need">Cycling UK</a></p></div>';saveQuick()
 }
 function pFields(){const p=q('qPMode').value;q('qRimLabel').hidden=!['road','gravel'].includes(p);q('qManualLabel').hidden=p!=='manual'}
 function clearLimits(){for(const id of ['qRimType','qMin','qMax','qRimMax'])q(id).value='';q('qPressureResult').innerHTML=''}
 function quickPressure(){
  const m=q('qPMode').value,wt=read('qWeight'),width=read('qWidth'),rim=read('qRim'),diam=read('qDiameter'),manual=read('qManual');
  const ref=Velo.pressureRef({mode:m,weight:wt,width,rim,diameter:diam,manual});
  if(ref.error){quickErr('qPressureResult',ref.error);q('qPressureResult').innerHTML+='<div class="card"><a href="https://axs.sram.com/guides/tire/pressure" target="_blank" rel="noopener">使用 SRAM 原廠完整胎壓計算器</a> · <a href="https://enve.com/pages/tire-pressure" target="_blank" rel="noopener">ENVE 原廠指南</a></div>';saveQuick();return}
  const lim=Velo.bounds({psi:ref.psi,tireMin:read('qMin'),tireMax:read('qMax'),rimMax:read('qRimMax'),rimType:q('qRimType').value,mode:m,width});
  let displayed=Number(ref.psi.toFixed(1)),inside=lim.status==='within';if(inside&&(displayed>lim.cap||displayed<read('qMin')))displayed=Math.max(read('qMin'),Math.floor(ref.psi*10)/10);
  q('qPressureResult').innerHTML='<div class="result"><div class="eyebrow">TIRE REFERENCE</div><h3>'+(inside?'限制內參考值':'資料表參考・未驗證')+'</h3><div class="metrics">'+metric('胎壓',fmt(displayed),'PSI')+metric('約',fmt(ref.psi/14.5037738,2),'bar')+'</div><p class="'+(inside?'hint':'warning')+'">'+esc(lim.message)+'</p><p class="hint">'+esc(ref.source)+'；僅適用相同前後輪規格與一般車重。實際前後載重不同，使用詳細版確認。輪胎與輪圈必須相容。</p></div>';saveQuick()
 }
 function copyFit(){for(const [a,b] of fitPairs)q(b).value=q(a).value;draft();calcFit()}
 function copyPressure(){
  const newConfig={diameter:q('qDiameter').value,mode:q('qPMode').value,widthF:q('qWidth').value,widthR:q('qWidth').value,rimF:q('qRim').value,rimR:q('qRim').value};
  const changed=Object.entries(newConfig).some(([id,value])=>q(id).value!==value);
  for(const [id,value] of Object.entries(newConfig)) q(id).value=value;
  q('weight').value=q('qWeight').value;q('manualF').value=q('qManual').value;q('manualR').value=q('qManual').value;
  if(changed){for(const id of ['rimType','minF','maxF','rimMaxF','minR','maxR','rimMaxR'])q(id).value=''}
  // Only copy common limits if the Quick user explicitly entered ALL fields.
  if(q('qRimType').value&&['qMin','qMax','qRimMax'].every(id=>q(id).value!=='')){
   q('rimType').value=q('qRimType').value;for(const s of ['F','R']){q('min'+s).value=q('qMin').value;q('max'+s).value=q('qMax').value;q('rimMax'+s).value=q('qRimMax').value}
  }
  showManual();draft();calcPressure()
 }
 function refreshFitFromDetail(){for(const [a,b] of fitPairs)q(a).value=q(b).value;saveQuick();quickFit()}
 window.refreshQuickFromDetail=()=>{refreshFitFromDetail();for(const [a,b] of pressurePairs)q(a).value=q(b).value;q('qPreset').value='';clearLimits();pFields();saveQuick()}
 initialize();pFields();if(q('qHeight').value&&q('qInseam').value)quickFit();pane('fit');
 let defaultMode='quick';try{if(localStorage.getItem('velo_public_mode')==='detail')defaultMode='detail'}catch{}showMode(defaultMode);
 q('quickMode').onclick=()=>{showMode('quick')};
 q('detailMode').onclick=()=>showMode('detail');
 q('quickGarage').onclick=()=>{showMode('detail');tab('garage')};
 q('qFitTab').onclick=()=>pane('fit');q('qPressureTab').onclick=()=>pane('pressure');
 q('qCalcFit').onclick=()=>{quickFit();copyFit()};
 q('qToFit').onclick=()=>{copyFit();showMode('detail');tab('fit')};
 q('qToPressure').onclick=()=>{if(q('qDiameter').value&&good(read('qWidth'),15,130)&&good(read('qWeight'),15,160)){const changed=['widthF','widthR'].some(id=>q(id).value&&q(id).value!==q('qWidth').value)||['rimF','rimR'].some(id=>q(id).value&&q(id).value!==q('qRim').value)||!!q('diameter').value&&q('diameter').value!==q('qDiameter').value||!!q('widthF').value&&q('mode').value!==q('qPMode').value;if(changed&&!confirm('快查規格與目前詳細設定不同。帶入會更新目前的草稿，清除不適用的舊壓力限制，已儲存車庫不受影響。確定帶入？')){showMode('detail');tab('pressure');return}copyPressure()}showMode('detail');tab('pressure')};
 q('qCalcPressure').onclick=quickPressure;
 q('qPreset').onchange=()=>{let v=q('qPreset').value;if(v){let [d,w]=v.split(',');q('qDiameter').value=d;q('qWidth').value=w;clearLimits()}saveQuick()};
 for(const id of ['qDiameter','qWidth','qPMode','qRim'])q(id).addEventListener('change',()=>{if(id==='qDiameter'||id==='qWidth')q('qPreset').value='';clearLimits();pFields();saveQuick()});
 for(const id of quickIds)q(id).addEventListener('change',saveQuick);for(const [a,b] of fitPairs)q(b).addEventListener('change',()=>{q(a).value=q(b).value;quickFit()})
})(); 
