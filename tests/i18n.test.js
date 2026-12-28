'use strict';
const test=require('node:test'),a=require('node:assert/strict'),I=require('../i18n.js');
test('all six locales have identical keys',()=>{
 const keys=Object.keys(I.locales.en).sort();a.equal(I.languages.length,6);
 for(const lang of I.languages){a.deepEqual(Object.keys(I.locales[lang]).sort(),keys);for(const key of keys)a.ok(I.t(lang,key,{n:12}).trim())}
});
test('locale selection and fallback',()=>{
 a.equal(I.resolve('zh-TW'),'zh-Hant');a.equal(I.resolve('zh-CN'),'zh-Hans');a.equal(I.resolve('ja-JP'),'ja');a.equal(I.resolve('de-DE'),'de');a.equal(I.resolve('es-ES'),'es');a.equal(I.resolve('fr-FR'),'en');
});
test('numeric placeholders interpolate in all locales',()=>{
 for(const lang of I.languages){a.match(I.t(lang,'delta_up',{n:26}),/26/);a.ok(!I.t(lang,'delta_down',{n:18}).includes('{n}'))}
});
