'use strict';
const fs=require('fs'),assert=require('node:assert/strict');
const source=fs.readFileSync('site/assets/app.js','utf8');
const portion=source.split('const $ = id =>')[0];
const dictionary=Function(portion+';return dictionary;')();
const coreKeys=Object.keys(dictionary.en),basic=['navAbout','heroTitle','project1Text','guestbookIntro','privateCTA','registerTitle','loginTitle','composeTitle','guestbookLoadError','privacyLink'];
const tests=[];
function check(title,fn){try{fn();tests.push([title,'PASS']);}catch(e){tests.push([title,'FAIL',e.message]);}}
check('Three ordinary language dictionaries exist',()=>assert.deepEqual(Object.keys(dictionary),['en','ru','kk']));
check('Russian dictionary covers all English keys',()=>assert.deepEqual(coreKeys.filter(k=>!dictionary.ru[k]),[]));
check('Kazakh dictionary covers all English keys',()=>assert.deepEqual(coreKeys.filter(k=>!dictionary.kk[k]),[]));
check('Each language contains major public and account content',()=>{for(const lang of ['en','ru','kk'])for(const key of basic)assert.ok(dictionary[lang][key]);});
check('Kazakh text contains real Kazakh letters',()=>assert.ok(/[әіңғүұқөһ]/i.test(JSON.stringify(dictionary.kk))));
check('C++ mode has 5 source files and terminal command implementation',()=>{const sourceBlock=source.split('const sourceFiles=')[1].split('let ideCurrent=')[0];for(const name of ['lev.cpp','achievements.cpp','projects.hpp','future.cpp','contact_me.cpp'])assert.ok(sourceBlock.includes(`'${name}'`));assert.ok(source.includes("cmd==='guestbook'"));assert.ok(source.includes("cmd==='contact'"));});
check('Live user content rendered with textContent',()=>{assert.ok(source.includes("makeNote('p','',m.body)"));assert.ok(source.includes('textContent=text'));});
for(const [label,result,err] of tests)console.log(`${result} ${label}${err?' :: '+err:''}`);
if(tests.some(x=>x[1]!=='PASS'))process.exit(1);
