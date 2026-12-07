const{test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
test('clear-and-start action is above the visual manual and exists only once',()=>{
 const p=html.indexOf('id="storeSelect"'),b=html.indexOf('id="newJob"'),f=html.indexOf('id="storeQuickFlow"'),s=html.indexOf('id="step1"');
 assert.ok(p<b&&b<f&&f<s,'clear button must be above the manual steps');
 assert.equal((html.match(/id="newJob"/g)||[]).length,1);
 assert.match(html,/前回の数字をクリアして開始/);
 assert.match(html,/id="previousJobStatus"/);
});
test('clear action resets only selected store session and preserves local configuration',()=>{
 assert.match(app,/function startNewJob\(\)/);
 assert.match(app,/state\.sessions\[state\.active\]=blankSession\(\)/);
 assert.match(app,/el\('step1'\)\.scrollIntoView/);
 assert.match(app,/前回の入力数字・判定・作業チェック/);
 assert.match(app,/タンク設定・入庫カード・担当者の設定は残ります/);
 assert.match(app,/status\.textContent=/);
});
