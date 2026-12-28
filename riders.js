'use strict';
(function(root){
 const fields=['height','inseam','arm','weight','posture'];
 const ranges={height:[90,220],inseam:[35,110],arm:[15,65],weight:[15,160]};
 const empty=()=>({height:'',inseam:'',arm:'',weight:'',posture:'balance'});
 function pick(input){const out=empty();for(const k of fields){if(k==='posture'){if(['comfort','balance','sport'].includes(input?.[k]))out[k]=input[k]}else if(input?.[k]!=null)out[k]=String(input[k]).trim()}return out}
 function validate(input){const data=pick(input),name=String(input?.name??'').trim().slice(0,80);if(!name)return {error:'riderNameRequired'};
 for(const [k,[lo,hi]] of Object.entries(ranges)){if(data[k]!==''&&(!Number.isFinite(Number(data[k]))||Number(data[k])<lo||Number(data[k])>hi))return {error:'riderInvalid'}}
 if(data.height&&data.inseam&&(Number(data.inseam)/Number(data.height)<.35||Number(data.inseam)/Number(data.height)>.58))return {error:'riderInvalid'};
 return {name,data}}
 function read(storage,key){try{const raw=JSON.parse(storage.getItem(key)||'null');if(!raw||!Array.isArray(raw.profiles))return {profiles:[],active:''};const profiles=raw.profiles.filter(p=>typeof p?.id==='string'&&typeof p.name==='string'&&!validate({name:p.name,...p.data}).error).map(p=>({id:p.id,name:p.name,data:pick(p.data)}));return {profiles,active:profiles.some(p=>p.id===raw.active)?raw.active:''}}catch{return {profiles:[],active:''}}}
 function create(storage,key,idFactory=()=>root.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2)){
 let state=read(storage,key);
 const commit=next=>{try{storage.setItem(key,JSON.stringify(next));state=next;return true}catch{return false}};
 const active=()=>state.profiles.find(p=>p.id===state.active)||null;
 return {list:()=>state.profiles.map(p=>({...p,data:{...p.data}})),active:()=>{let p=active();return p?{...p,data:{...p.data}}:null},
 select(id){if(id&&!state.profiles.some(p=>p.id===id))return false;return commit({...state,active:id})},
 save(input,id=''){const v=validate(input);if(v.error)return v;if(id&&!state.profiles.some(p=>p.id===id))return {error:'riderMissing'};let newId=id||idFactory();if(!id&&state.profiles.some(p=>p.id===newId))return {error:'storage_error'};let profile={id:newId,name:v.name,data:v.data};let profiles=id?state.profiles.map(p=>p.id===id?profile:p):[...state.profiles,profile];return commit({profiles,active:newId})?{profile}:{error:'storage_error'}},
 remove(id){if(!state.profiles.some(p=>p.id===id))return false;return commit({profiles:state.profiles.filter(p=>p.id!==id),active:state.active===id?'':state.active})}
 }}
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function mount(container,store,adapter,T){
 let editor=null;const $=id=>container.querySelector('#'+id);
 function render(){const selected=store.active(),list=store.list();const f=editor?.data||empty();
 const options=(values,chosen)=>values.map(([v,l])=>'<option value="'+escape(v)+'" '+(v===chosen?'selected':'')+'>'+escape(l)+'</option>').join('');
 const input=(k,label,lo,hi)=>'<label>'+escape(T(label))+'<input id="rider_'+k+'" type="number" inputmode="decimal" min="'+lo+'" max="'+hi+'" step="any" value="'+escape(f[k])+'"></label>';
 container.innerHTML='<div class="rider-bar card"><div class="rider-row"><label class="rider-select">'+escape(T('riderCurrent'))+'<select id="riderSelect">'+options([['',T('riderManual')],...list.map(p=>[p.id,p.name])],selected?.id||'')+'</select></label><button class="mini" id="riderNew">'+escape(T('riderNew'))+'</button>'+(selected?'<button class="mini" id="riderEdit">'+escape(T('riderEdit'))+'</button>':'')+'</div><p class="hint rider-note">'+escape(T('riderHelp'))+'</p>'+
 (editor?'<form id="riderForm"><h3>'+escape(T(editor.id?'riderEdit':'riderNew'))+'</h3><label>'+escape(T('riderName'))+'<input id="riderName" maxlength="80" value="'+escape(editor.name)+'" required></label><button class="mini" type="button" id="riderCapture">'+escape(T('riderCapture'))+'</button><div class="grid">'+input('height','height',90,220)+input('inseam','inseam',35,110)+input('arm','arm',15,65)+input('weight','weight',15,160)+'<label>'+escape(T('posture'))+'<select id="rider_posture">'+options(['comfort','balance','sport'].map(x=>[x,T(x)]),f.posture)+'</select></label></div><p class="hint">'+escape(T('riderOptional'))+'</p><div class="profileBtns"><button class="primary" type="submit">'+escape(T('riderSave'))+'</button><button class="secondary" type="button" id="riderCancel">'+escape(T('riderCancel'))+'</button></div>'+(editor.id?'<button class="mini danger" type="button" id="riderDelete">'+escape(T('riderDelete'))+'</button>':'')+'<p class="warning" id="riderError" role="alert" hidden></p></form>':'')+'</div>';
 $('riderSelect').onchange=e=>{adapter.before?.();if(!store.select(e.target.value)){alert(T('storage_error'));render();return}editor=null;adapter.apply(store.active()?.data||adapter.manual?.()||empty());render()};
 $('riderNew').onclick=()=>{editor={id:'',name:'',data:empty()};render();$('riderName').focus()};
 if($('riderEdit'))$('riderEdit').onclick=()=>{editor=store.active();render();$('riderName').focus()};
 if(!editor)return;
 function sync(){editor.name=$('riderName').value;editor.data=pick(Object.fromEntries(fields.map(k=>[k,$('rider_'+k).value])))}
 $('riderForm').oninput=sync;$('riderForm').onchange=sync;
 $('riderCapture').onclick=()=>{sync();editor.data=pick(adapter.read());render()};
 $('riderCancel').onclick=()=>{editor=null;render()};
 $('riderForm').onsubmit=e=>{e.preventDefault();sync();adapter.before?.();let v=store.save({name:editor.name,...editor.data},editor.id);if(v.error){$('riderError').hidden=false;$('riderError').textContent=T(v.error);return}editor=null;adapter.apply(v.profile.data);render()};
 if($('riderDelete'))$('riderDelete').onclick=()=>{if(!confirm(T('riderDeleteConfirm')))return;if(!store.remove(editor.id)){alert(T('storage_error'));return}editor=null;adapter.apply(adapter.manual?.()||empty());render()};
 }
 render();return {render,applyActive(){const p=store.active();if(p)adapter.apply(p.data)},active:store.active};
 }
 const api={fields,empty,pick,validate,create,mount};if(typeof module==='object')module.exports=api;else root.VeloRiders=api;
})(typeof globalThis==='object'?globalThis:this);
