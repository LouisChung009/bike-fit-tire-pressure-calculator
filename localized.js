'use strict';
(function(){
 const I=VeloI18n, V=Velo, $=id=>document.getElementById(id);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const load=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
 const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
 const getStr=(k,f)=>{try{return localStorage.getItem(k)||f}catch{return f}};
 const putStr=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 const keys=['type','model','height','inseam','arm','currentSaddle','reach','posture','headAngle','oldLen','oldAng','newLen','newAng','spacer','weight','bikeWeight','diameter','mode','rimType','rimF','rimR','widthF','widthR','minF','maxF','rimMaxF','minR','maxR','rimMaxR','manualF','manualR','preset'];
 const defaults={...Object.fromEntries(keys.map(k=>[k,''])),type:'hybrid',posture:'balance',mode:'tube',headAngle:'73',oldLen:'90',oldAng:'-6',newLen:'80',newAng:'6',spacer:'0'};
 let state={...defaults,...load('velo_public_draft',{})};
 let mode=getStr('velo_public_mode','quick')==='detail'?'detail':'quick';
 // Preserve previous production drafts; migrate prior separate quick fields only once.
 if(!getStr('velo_intl_migrated','')&&mode==='quick'){
   const q=load('velo_public_quick',{});
   const map={qType:'type',qHeight:'height',qInseam:'inseam',qArm:'arm',qCurrent:'currentSaddle',qReach:'reach',qWeight:'weight',qDiameter:'diameter',qWidth:'widthF',qPMode:'mode',qRim:'rimF',qManual:'manualF',qRimType:'rimType',qMin:'minF',qMax:'maxF',qRimMax:'rimMaxF',qPreset:'preset'};
   for(const [a,b] of Object.entries(map))if(typeof q[a]==='string')state[b]=q[a];
 }
 putStr('velo_intl_migrated','1');
 let profiles=load('velo_public_profiles',[]);if(!Array.isArray(profiles))profiles=[];
 let lang=I.resolve(new URLSearchParams(location.search).get('lang')||getStr('velo_public_locale','')||navigator.language),view='fit',result='',profileName='',note='';
 const T=(k,v)=>I.t(lang,k,v), riderStore=VeloRiders.create(localStorage,'velo_public_riders_v1'), types=['road','endurance','gravel','hybrid','mtb','fold','kids','ebike'];
 const val=k=>esc(state[k]), number=k=>String(state[k]??'').trim()===''?NaN:Number(state[k]), valid=(n,lo,hi)=>Number.isFinite(n)&&n>=lo&&n<=hi;
 const fmt=(n,d=1)=>Number(n.toFixed(d)).toLocaleString(lang,{maximumFractionDigits:d,useGrouping:false});
 const active=(b)=>b?' active':'';
 const options=(id,opts)=>opts.map(([value,label])=>`<option value="${esc(value)}" ${state[id]===value?'selected':''}>${esc(label)}</option>`).join('');
 const select=(id,k,opts)=>`<label>${T(k)}<select id="${id}">${options(id,opts)}</select></label>`;
 const inp=(id,k,min,max,step='any')=>`<label>${T(k)}<input id="${id}" type="number" inputmode="decimal" value="${val(id)}" min="${min}" max="${max}" step="${step}" /></label>`;
 const txt=(id,k,v)=>`<label>${T(k)}<input id="${id}" type="text" value="${esc(v)}" /></label>`;
 const p=(k,cl='hint')=>`<p class="${cl}">${T(k)}</p>`;
 const btn=(id,k,cl='primary')=>`<button id="${id}" class="${cl}">${T(k)}</button>`;
 const metric=(k,v,unit)=>`<div class="metric"><small>${T(k)}</small><strong>${esc(v)}</strong> <span>${unit}</span></div>`;
 const box=(html)=>`<div class="result locale-result">${html}</div>`;
 const warning=(k)=>`<div class="card locale-danger" role="alert">${T(k)}</div>`;
 const card=(html)=>`<div class="card locale-card">${html}</div>`;
 const grid=html=>`<div class="grid">${html}</div>`;
 const link=(u,label)=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
 const saveDraft=()=>put('velo_public_draft',state);
 function setMode(m){mode=m;putStr('velo_public_mode',m);render()}
 function setView(v){view=v;result='';render();window.scrollTo(0,0)}
 function layoutFit(){
   return card(grid(select('type','type',types.map(v=>[v,T(v+'_type')]))+txt('model','model',state.model)+inp('height','height',90,220)+inp('inseam','inseam',35,110)+inp('arm','arm',15,65)+(mode==='detail'?select('posture','posture',[['comfort',T('comfort')],['balance',T('balance')],['sport',T('sport')]]):''))
     +`<details class="locale-optional"><summary>${T('measure')}</summary>${p('measure_text')}</details>`
     +`<details class="locale-optional" ${mode==='detail'?'open':''}><summary>${T('current')} / ${T('reach')}</summary>${grid(inp('currentSaddle','current',20,105)+inp('reach','reach',15,90))}</details>`
     +btn('calcFit','calculate'))+'<div id="fitResult" aria-live="polite"></div>'
     +(mode==='detail'?card(`<div class="eyebrow">COCKPIT</div><h3>${T('stem')}</h3>`+p('stem_note')+grid(inp('headAngle','head',55,85)+inp('oldLen','old_len',20,180)+inp('oldAng','old_ang',-45,60)+inp('newLen','new_len',20,180)+inp('newAng','new_ang',-45,60)+inp('spacer','spacer',-40,40))+btn('calcStem','stem_calc','secondary')+'<div id="stemResult"></div>'+p('stem_safe','warning')):'');
 }
 const sizes=[['',''],['622,25','700×25C'],['622,28','700×28C'],['622,32','700×32C'],['622,35','700×35C'],['622,40','700×40C'],['622,45','700×45C'],['559,51','26×2.0'],['584,57','27.5×2.25'],['622,57','29×2.25'],['507,50','24×1.95'],['507,51','24×2.0'],['406,47','20×1.85']];
 const diameters=[['',''],['622','700C / 29″ (622)'],['584','650B / 27.5″ (584)'],['559','26″ (559)'],['507','24″ (507)'],['406','20″ (406)'],['451','20″ (451)'],['other','']];
 function axle(s){
   return `<div class="axle"><h3>${T(s==='F'?'front':'rear')}</h3>`
      +inp('width'+s,'width',15,130)
      +(['road','gravel'].includes(state.mode)?inp('rim'+s,'rim_width',12,50):'')
      +(state.mode==='manual'?inp('manual'+s,'manual_psi',1,150):'')
      +`<details class="locale-optional" ${mode==='detail'?'open':''}><summary>${T('limits')}</summary>${p('limits_note')}${inp('min'+s,'min',0,150)}${inp('max'+s,'max',1,150)}${inp('rimMax'+s,'rim_max',1,150)}</details></div>`;
 }
 function layoutPressure(){
   const common=grid(inp('weight','weight',15,160)+(mode==='detail'?inp('bikeWeight','bike_weight',1,80):'')+select('preset','preset',sizes.map(([v,n])=>[v,n||T('custom')]))+select('diameter','diameter',diameters.map(([v,n])=>[v,n||T('unknown')]))+select('mode','mode',[['tube',T('tube')],['road',T('road_tubeless')],['gravel',T('gravel_tubeless')],['manual',T('manual')]])+select('rimType','rim_type',[['',T('unknown')],['hooked',T('hooked')],['hookless',T('hookless')]]));
   return card(p('pressure_intro','muted')+(mode==='quick'?p('quick_pressure_notice','warning'):'')+common+`<div class="axles" style="${mode==='quick'?'grid-template-columns:1fr':''}">${axle('F')}${mode==='detail'?axle('R'):''}</div>`+(mode==='detail'?btn('copyRear','copy_rear','secondary'):'')+btn('calcPressure','calc_pressure'))+'<div id="pressureResult" aria-live="polite"></div>'+card(p('pressure_safe','warning')+sourceLinks());
 }
 function sourceLinks(){return `<div class="locale-source"><h3>${T('source_links')}</h3>`+[
 ['https://www.giant-bicycles.com/tw/adjusting-your-saddle','Giant · '+T('saddle')+' / 0.883'],
 ['https://www.cyclinguk.org/cycle-magazine/size-bike-need','Cycling UK · '+T('guide')],
 ['https://axs.sram.com/guides/tire/pressure','SRAM / Zipp · '+T('pressure')],
 ['https://enve.com/pages/road-paved-tire-pressure','ENVE · '+T('road_type')],
 ['https://enve.com/pages/gravel-dirt','ENVE · '+T('gravel_type')],
 ['https://www.schwalbe.com/media/32/85/58/1694006374/Schwalbe-TechInfo-2015_GB.pdf#page=37','Schwalbe · 2015 / p.37'],
 ['https://www.giant-bicycles.com/tw/stp-bike-sizing-guide','Giant · '+T('kids_type')]
 ].map(([u,s])=>link(u,s)).join('')+'</div>'}
 function layoutGarage(){
   return card(txt('profileName','profile_name',profileName)+txt('notes','notes',note)+btn('saveProfile','save')+p('save_note'))+
   (profiles.length?profiles.map((item,i)=>card(`<div class="eyebrow">${esc(item.date||'')}</div><h3>${esc(item.name)}</h3><p>${esc(item.state?.model||T((types.includes(item.state?.type)?item.state.type:'hybrid')+'_type'))} · ${esc(item.state?.height||'—')} cm / ${esc(item.state?.inseam||'—')} cm</p><p class="muted">${esc(item.notes||'')}</p><div class="profileBtns"><button class="mini" data-load="${i}">${T('load')}</button><button class="mini danger" data-remove="${i}">${T('remove')}</button></div>`)).join(''):card(p('no_profiles','muted')));
 }
 function layoutGuide(){
   return types.map(t=>card(`<div class="typecard locale-guide"><div><h3>${T(t+'_type')}</h3><p>${T(t+'_hint')}</p></div><button class="mini" data-type="${t}">${T('use')}</button></div>`)).join('')+card(sourceLinks());
 }
 function render(){
   document.documentElement.lang=lang;$('language').value=lang;$('tagline').textContent=T('tagline');$('langLabel').textContent=T('language');document.title='VELO FIT · '+T('tagline');
   let body=view==='fit'?layoutFit():view==='pressure'?layoutPressure():view==='garage'?layoutGarage():layoutGuide();
   $('root').innerHTML=`<div class="mode-switch"><button data-mode="quick" class="${active(mode==='quick')}" aria-pressed="${mode==='quick'}"><b>${T('quick')}</b><small>${T('quick_sub')}</small></button><button data-mode="detail" class="${active(mode==='detail')}" aria-pressed="${mode==='detail'}"><b>${T('detail')}</b><small>${T('detail_sub')}</small></button></div><nav class="locale-nav">${['fit','pressure','garage','guide'].map(v=>`<button data-view="${v}" class="${active(view===v)}" aria-selected="${view===v}">${T(v)}</button>`).join('')}</nav><div class="locale-intro"><div class="eyebrow">VELO FIT · INTERNATIONAL / 1.4</div><h2>${T(view)}</h2>${p('private','locale-meta')}${view==='fit'?p('intro','muted'):''}</div>${body}<footer>${p('safety','warning')}${T('install')}</footer>`;
   bind();
   if(result==='fit'&&view==='fit')calcFit();else if(result==='pressure'&&view==='pressure')calcPressure();else if(result==='stem'&&view==='fit'&&mode==='detail')calcStem();
 }
 function clearLimits(s){for(const a of s? [s]:['F','R'])for(const k of ['min','max','rimMax'])state[k+a]=''}
 function changed(k,v){
   let previous=state[k];state[k]=v;if(previous===v)return;
   if(k==='preset'&&v){const [d,w]=v.split(',');state.diameter=d;state.widthF=w;if(mode==='detail')state.widthR=w;clearLimits();saveDraft();result='';render();return}
   if(k==='diameter'||k==='mode'||k==='rimType'){clearLimits();state.preset='';result='';saveDraft();render();return}
   if(/^width[FR]$|^rim[FR]$/.test(k)){clearLimits(k.slice(-1));state.preset='';for(const key of ['min','max','rimMax']){const id=key+k.slice(-1);if($(id))$(id).value=''}if($('preset'))$('preset').value=''}
   saveDraft();result='';
   for(const id of ['pressureResult','fitResult','stemResult'])if($(id))$(id).innerHTML='';
 }
 function bind(){
   document.querySelectorAll('[data-mode]').forEach(e=>e.onclick=()=>setMode(e.dataset.mode));
   document.querySelectorAll('[data-view]').forEach(e=>e.onclick=()=>setView(e.dataset.view));
   for(const k of keys)if($(k)){const e=$(k);e.addEventListener(e.tagName==='SELECT'?'change':'input',()=>changed(k,e.value))}
   if($('calcFit'))$('calcFit').onclick=()=>{result='fit';calcFit()};
   if($('calcStem'))$('calcStem').onclick=()=>{result='stem';calcStem()};
   if($('calcPressure'))$('calcPressure').onclick=()=>{result='pressure';calcPressure()};
   if($('copyRear'))$('copyRear').onclick=()=>{if(!confirm(T('copy_confirm')))return;for(const k of ['width','rim','min','max','rimMax','manual'])state[k+'R']=state[k+'F'];saveDraft();result='';render()};
   if($('profileName'))$('profileName').oninput=e=>profileName=e.target.value;
   if($('notes'))$('notes').oninput=e=>note=e.target.value;
   if($('saveProfile'))$('saveProfile').onclick=()=>{if(!profileName.trim()){alert(T('name_required'));return}const item={name:profileName.trim(),date:new Date().toISOString().slice(0,10),notes:note,state:Object.fromEntries(Object.entries(state).filter(([k])=>!VeloRiders.fields.includes(k)))};profiles.push(item);if(!put('velo_public_profiles',profiles)){profiles.pop();alert(T('storage_error'));return}profileName='';note='';render()};
   document.querySelectorAll('[data-load]').forEach(e=>e.onclick=()=>{let u=profiles[Number(e.dataset.load)];state={...defaults,...u.state,...(riderStore.active()?.data||(Object.hasOwn(u.state,'height')?{}:VeloRiders.pick(state)))};profileName=u.name;note=u.notes||'';saveDraft();result='fit';view='fit';render()});
   document.querySelectorAll('[data-remove]').forEach(e=>e.onclick=()=>{if(!confirm(T('delete_confirm')))return;let i=Number(e.dataset.remove),copy=profiles.slice();copy.splice(i,1);if(!put('velo_public_profiles',copy)){alert(T('storage_error'));return}profiles=copy;render()});
   document.querySelectorAll('[data-type]').forEach(e=>e.onclick=()=>{state.type=e.dataset.type;saveDraft();setView('fit')});
 }
 function calcFit(){
   if(!$('fitResult'))return;const ht=number('height'),ins=number('inseam'),arm=number('arm'),cur=number('currentSaddle'),reach=number('reach');
   if(!valid(ht,90,220)||!valid(ins,35,110)||!valid(ins/ht,.35,.58))return $('fitResult').innerHTML=warning('fit_invalid');
   if(Number.isFinite(arm)&&!valid(arm,15,65))return $('fitResult').innerHTML=warning('arm_invalid');
   if(Number.isFinite(cur)&&!valid(cur,20,105)||Number.isFinite(reach)&&!valid(reach,15,90))return $('fitResult').innerHTML=warning('measure_invalid');
   if(state.type==='kids'||ht<140){$('fitResult').innerHTML=box(`<h3>${T('child')}</h3>${p('child_text')}`+link('https://www.giant-bicycles.com/tw/stp-bike-sizing-guide','Giant · '+T('kids_type')));return}
   const h=V.saddle(ins),special=['mtb','fold'].includes(state.type),hasArm=Number.isFinite(arm),delta=Number.isFinite(cur)?(h-cur)*10:NaN;
   let html=`<div class="metrics">${metric('saddle',fmt(h),'cm')}${metric('cockpit',hasArm&&!special?fmt(arm)+'–'+fmt(arm+8):'—','cm')}</div>`+p('saddle_text');
   if(Number.isFinite(delta))html+=`<p>${Math.abs(delta)<2.5?T('delta_ok'):T(delta>0?'delta_up':'delta_down',{n:fmt(Math.abs(delta),0)})}</p>`;
   html+=p(special?'reach_special':'reach_text');if(!special&&hasArm&&Number.isFinite(reach))html+=p(reach>arm+8?'reach_high':reach<arm?'reach_low':'reach_ok');
   html+=p('posture_'+(['comfort','balance','sport'].includes(state.posture)?state.posture:'balance'))+p((types.includes(state.type)?state.type:'hybrid')+'_hint')+p('fit_limits')+link('https://www.giant-bicycles.com/tw/adjusting-your-saddle','Giant')+' · '+link('https://www.cyclinguk.org/cycle-magazine/size-bike-need','Cycling UK');
   $('fitResult').innerHTML=box(html);saveDraft();
 }
 function calcStem(){
   if(!$('stemResult'))return;const a=['headAngle','oldLen','oldAng','newLen','newAng','spacer'].map(number),r=[[55,85],[20,180],[-45,60],[20,180],[-45,60],[-40,40]];
   if(a.some((x,i)=>!valid(x,...r[i]))){$('stemResult').innerHTML=warning('stem_bad');return}
   const v=V.stem(...a);$('stemResult').innerHTML=box(`<div class="metrics">${metric('horizontal',fmt(v.x),'mm')}${metric('vertical',fmt(v.y),'mm')}</div>${p('stem_safe','warning')}`);saveDraft()
 }
 const errMap=[['請填入','pressure_manual_err'],['請輸入','pressure_inputs'],['小輪徑','wheel_error'],['Schwalbe 表僅涵蓋約','tube_weight'],['Schwalbe 表僅涵蓋','tube_width'],['請選擇','mode_error'],['ENVE 此表','enve_wheel'],['目前原廠表','enve_combo'],['ENVE 表適用','enve_weight']];
 function calcPressure(){
   if(!$('pressureResult'))return;let html='',m=state.mode,w=number('weight'),bw=number('bikeWeight'),d=number('diameter');
   if(Number.isFinite(w)&&Number.isFinite(bw))html+=`<p class="hint">${T('system_weight')}: ${fmt(w+bw)} kg</p>`;
   for(const [s,k] of [['F','front'],...(mode==='detail'?[['R','rear']]:[])]){
     const width=number('width'+s),rim=number('rim'+s),ref=V.pressureRef({mode:m,weight:w,width,rim,diameter:d,manual:number('manual'+s)});
     html+=`<section class="card"><h3>${T(k)}</h3>`;
     if(ref.error){html+=warning(errMap.find(([a])=>ref.error.startsWith(a))?.[1]||'mode_error')+'</section>';continue}
     const min=number('min'+s),check=V.bounds({psi:ref.psi,tireMin:min,tireMax:number('max'+s),rimMax:number('rimMax'+s),rimType:state.rimType,mode:m,width});
     const inside=check.status==='within';let n=Number(ref.psi.toFixed(1));if(inside&&(n>check.cap||n<min))n=Math.max(min,Math.floor(ref.psi*10)/10);
     const source=m==='tube'?'source_tube':m==='road'?'source_road':m==='gravel'?'source_gravel':'source_manual';
     const status=inside?'within_note':check.status==='conflict'?'conflict':check.status==='outside'?'outside':check.message.startsWith('無鉤')?'hookless_tube':'unknown_limits';
     html+=`<div class="metrics">${metric(inside?'within':'not_verified',fmt(n),'PSI')}${metric(source,fmt(n/14.5037738,2),'bar')}</div>`+p(status,inside?'hint':'warning');
     if(m==='road'||m==='gravel'){const match=ref.source.match(/內寬 (.*?) mm／胎寬 (.*?) mm/);if(match)html+=`<p class="hint">${T('rim_width')}: ${esc(match[1])} · ${T('width')}: ${esc(match[2])}</p>`}
     html+='</section>'
   }
   $('pressureResult').innerHTML=box(html+p('pressure_safe','warning'));saveDraft();
 }
 $('language').addEventListener('change',e=>{lang=I.resolve(e.target.value);putStr('velo_public_locale',lang);const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);render();riderUI.render()});
 const riderUI=VeloRiders.mount($('riderRoot'),riderStore,{read:()=>VeloRiders.pick(state),apply:data=>{Object.assign(state,VeloRiders.pick(data));saveDraft();result='';render()}},T);
 if(riderStore.active())Object.assign(state,riderStore.active().data);
 saveDraft();render();
})();
