'use strict';
const test = require('node:test');
const a = require('node:assert/strict');
const v = require('../engine.js');
test('saddle starting point',()=>{
 a.equal(v.saddle(78).toFixed(1),'68.9');
});
test('stem geometry unchanged',()=>{
 const d=v.stem(73,90,-6,90,-6,0);
 a.ok(Math.abs(d.x)<1e-9 && Math.abs(d.y)<1e-9);
});
test('raising spacers moves up and back',()=>{
 const d=v.stem(73,90,-6,90,-6,10);
 a.ok(d.x<0 && d.y>0);
});
test('interpolation guardrails',()=>{
 a.equal(v.interp(5,[0,10],[0,20]),10);
 a.equal(v.interp(11,[0,10],[0,20]),null);
});
test('pressure reference requires load',()=>{
 a.ok(v.pressureRef({mode:'tube',weight:NaN,width:40,diameter:622}).error);
});
test('unsupported wheel size is rejected',()=>{
 a.ok(v.pressureRef({mode:'tube',weight:80,width:50,diameter:507}).error);
});
test('traditional table does not extrapolate',()=>{
 a.ok(v.pressureRef({mode:'tube',weight:45,width:40,diameter:622}).error);
 a.ok(v.pressureRef({mode:'tube',weight:90,width:70,diameter:622}).error);
});
test('reference value is not clamped to component limit',()=>{
 let r=v.pressureRef({mode:'tube',weight:80,width:40,diameter:622});
 a.ok(r.psi>50);
 let b=v.bounds({psi:r.psi,tireMin:30,tireMax:50,rimMax:50,rimType:'hooked',mode:'tube'});
 a.equal(b.status,'outside');
});
test('component limits required',()=>{
 a.equal(v.bounds({psi:50,tireMin:30,tireMax:60,rimMax:NaN,rimType:''}).status,'unknown');
});
test('component limit conflict',()=>{
 a.equal(v.bounds({psi:55,tireMin:60,tireMax:80,rimMax:50,rimType:'hooked'}).status,'conflict');
});
test('hookless cap',()=>{
 a.equal(v.bounds({psi:75,tireMin:30,tireMax:90,rimMax:90,rimType:'hookless',mode:'road'}).status,'outside');
});
test('manual reference explicit only',()=>{
 a.ok(v.pressureRef({mode:'manual',manual:NaN}).error);
 a.equal(v.pressureRef({mode:'manual',manual:40}).psi,40);
});
