(function(root){
const widths=[25,28,32,37,40,47,50,55,60], sch=[[6,7,8],[5.5,6.5,7.5],[4.5,5.5,6.5],[4,5,6],[3.5,4.5,6],[3,4,5],[2.5,4,5],[2,3,4],[2,3,4]]
const pounds=Array.from({length:17},(_,i)=>90+i*10)
const road=[
[55,47,39,47,39,33,30,26,23,17,44,34,30,29,27,23,26,23,17],
[60,51,43,51,43,36,32,28,25,18,47,37,33,31,29,25,28,25,19],
[65,55,46,55,46,39,35,31,27,20,52,40,36,34,31,27,31,27,20],
[70,59,50,59,50,42,38,33,29,21,56,43,39,37,34,30,33,29,22],
[75,63,53,63,53,45,40,35,31,23,60,46,41,39,36,32,35,31,23],
[80,68,57,68,57,48,43,38,33,25,65,49,44,42,38,34,38,33,25],
[85,72,60,72,60,51,45,40,35,26,67,52,46,44,41,36,40,35,26],
[89,75,63,75,63,53,48,42,37,27,71,55,49,47,43,38,42,37,28],
[93,79,66,79,66,56,50,44,38,29,73,57,51,49,45,39,44,39,29],
[97,82,69,82,69,58,52,46,40,30,77,60,54,51,47,41,46,40,30],
[101,85,72,84,72,60,54,47,42,31,81,62,55,53,49,42,48,42,31],
[104,88,74,86,74,62,56,49,43,32,83,64,57,54,50,44,49,43,32],
[107,91,76,88,76,64,57,50,44,33,85,66,59,56,51,45,51,44,33],
[109,92,77,89,77,65,59,51,45,34,87,67,60,57,53,46,52,45,34],
[111,94,79,90,79,66,60,52,46,34,89,68,61,58,53,47,53,46,34],
[112,95,80,90,80,67,60,53,46,34,89,69,62,59,54,47,53,46,35],
[113,95,80,90,80,67,61,53,46,35,89,69,62,59,54,47,53,47,35]]
const gravel=[
[27,24,19,26,23,22,20,18,20,17,13,25,23,20,17,13],
[30,27,20,28,25,24,22,19,22,19,14,28,25,22,19,14],
[32,29,22,31,27,26,24,21,24,21,15,30,27,23,20,15],
[35,31,24,33,29,28,26,23,25,22,17,32,29,25,22,16],
[37,33,25,35,32,30,28,24,27,24,18,34,31,27,24,18],
[39,35,27,37,34,32,29,26,29,25,19,37,33,29,25,19],
[42,37,29,40,36,34,31,27,31,27,20,39,35,30,27,20],
[44,39,30,42,37,36,33,29,32,28,21,41,37,32,28,21],
[46,41,32,44,39,37,34,30,34,30,22,43,38,34,29,22],
[48,43,33,46,41,39,36,31,35,31,23,45,40,35,31,23],
[50,45,34,47,42,40,37,33,37,32,24,46,42,36,32,24],
[51,46,35,49,44,42,38,34,38,33,25,48,43,37,33,24],
[53,47,36,50,45,43,39,34,39,34,25,49,44,38,34,25],
[54,48,37,51,46,44,40,35,40,35,26,50,45,39,34,26],
[55,49,38,52,47,44,41,36,40,35,26,51,46,40,35,26],
[55,50,38,53,47,45,41,36,41,36,27,51,46,40,35,26],
[56,50,38,53,47,45,41,36,41,36,27,52,46,41,36,26]]
// [rim min,max,tire min,max], exact manufacturer categories. Shared boundary: first match, displayed.
const roadCols=[[18,20,23,23],[18,20,25,25],[18,20,27,27],[21,21,25,25],[21,21,27,27],[25,25,27,31],[25,25,32,35],[25,25,38,42],[25,25,42,45],[25,25,47,55],[23,23,25,26],[23,23,27,31],[23,23,32,35],[23,23,35,38],[23,23,38,42],[23,23,42,45],[27,28,38,42],[27,28,42,45],[27,28,47,55]]
const gravelCols=[[21,21,27,31],[21,21,32,35],[21,21,42,45],[23,23,27,31],[23,23,32,35],[23,23,35,38],[23,23,38,42],[23,23,42,45],[27,28,38,42],[27,28,42,45],[27,28,47,55],[25,25,27,31],[25,25,32,35],[25,25,38,42],[25,25,42,45],[25,25,47,55]]
const ok=(x,a,b)=>Number.isFinite(x)&&x>=a&&x<=b
function interp(x,xs,ys){if(!ok(x,xs[0],xs.at(-1))) return null;let i=xs.findIndex(v=>v>=x);if(xs[i]===x||i===0)return ys[i];return ys[i-1]+(ys[i]-ys[i-1])*(x-xs[i-1])/(xs[i]-xs[i-1])}
function saddle(inseam){return inseam*0.883}
function stem(head,oldL,oldA,newL,newA,space){let r=Math.PI/180, a=(90-head+oldA)*r,b=(90-head+newA)*r;return {x:newL*Math.cos(b)-oldL*Math.cos(a)-space*Math.cos(head*r),y:newL*Math.sin(b)-oldL*Math.sin(a)+space*Math.sin(head*r)}}
function pressureRef({mode,weight,width,rim,diameter,manual}){
 if(mode==='manual')return ok(manual,1,150)?{psi:manual,source:'手動輸入值（非 App 計算）'}:{error:'請填入原廠建議或經確認的胎壓。'}
 if(!ok(weight,15,160)||!ok(width,15,130))return {error:'請輸入實際含裝備體重與胎寬。'}
 if(![559,584,622].includes(diameter))return {error:'小輪徑／未確認輪徑不在這些表格的適用範圍，請使用原廠建議。'}
 if(mode==='tube'){
 let rows=sch.map(row=>interp(weight,[60,85,110],row))
 if(rows[0]===null)return {error:'Schwalbe 表僅涵蓋約 60–110 kg，不外推。'}
 let bar=interp(width,widths,rows)
 if(bar===null)return {error:'Schwalbe 表僅涵蓋 25–60 mm 胎寬，不外推。'}
 return {psi:bar*14.5037738,source:'Schwalbe 2015 一般參考表（雙線性內插）'}
 }
 if(mode!=='road'&&mode!=='gravel')return {error:'請選擇計算模式。'}
 if(diameter!==622)return {error:'ENVE 此表以公路／碎石 700C 參考，不套用其他輪徑。'}
 let cols=mode==='road'?roadCols:gravelCols, data=mode==='road'?road:gravel;
 // On shared boundary choose the greater of matching table values, still require bounds below.
 let matches=cols.map((c,i)=>({c,i})).filter(({c})=>ok(rim,c[0],c[1])&&ok(width,c[2],c[3]))
 if(!matches.length)return {error:'目前原廠表沒有相符的胎寬／輪圈內寬組合，請使用原廠完整計算器。'}
 let lb=weight/0.45359237, refs=matches.map(({i})=>interp(lb,pounds,data.map(row=>row[i])))
 if(refs[0]===null)return {error:'ENVE 表適用 90–250 lb（約 41–113 kg），不外推。'}
 let i=refs.indexOf(Math.max(...refs)), c=matches[i].c;
 return {psi:refs[i],source:'ENVE '+(mode==='road'?'柏油':'碎石')+'無內胎表，內寬 '+c[0]+'–'+c[1]+' mm／胎寬 '+c[2]+'–'+c[3]+' mm（依體重內插）'}
}
function bounds({psi,tireMin,tireMax,rimMax,rimType,mode,width}){
 if(!ok(tireMin,0,150)||!ok(tireMax,1,150)||!ok(rimMax,1,150)||!['hooked','hookless'].includes(rimType))return {status:'unknown',message:'尚未完整輸入胎／框上下限與輪圈類型；數字只是資料表參考，不是可直接打入的胎壓。'}
 if(rimType==='hookless'&&mode==='tube')return {status:'unknown',message:'無鉤輪圈不能直接套用傳統有內胎表。確認輪胎／輪圈相容後使用原廠模式。'}
 const cap=Math.min(tireMax,rimMax,rimType==='hookless'?72.5:Infinity)
 if(tireMin>cap)return {status:'conflict',message:'最低胎壓高於輪胎／輪圈可接受的上限；請確認相容性。'}
 if(psi<tireMin||psi>cap)return {status:'outside',message:'參考值超出允許範圍，不能直接使用。請依原廠資料或車店確認；不要直接取上限或下限。',cap}
 return {status:'within',message:'參考值位於你填寫的壓力限制內（不代表已確認胎／框相容性）。',cap}
}
const api={interp,saddle,stem,pressureRef,bounds};if(typeof module==='object')module.exports=api;else root.Velo=api
})(typeof globalThis==='object'?globalThis:this)
