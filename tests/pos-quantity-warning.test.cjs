const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const guide=fs.readFileSync(path.join(root,'visual-guide.js'),'utf8');
test('POS input tells staff to type literal 2000 not 2 and compare receipt',()=>{
 assert.match(html,/2,000Lは「2000」と入力/);
 assert.match(html,/「2」に省略しない/);
 assert.match(html,/2\.00L/);
 assert.match(html,/自分|自己判断で差額を追加入庫/);
 assert.match(guide,/POSへ「2000」と入力/);
});
test('fuel order differences are called out next to input and receipt checks',()=>{
 assert.match(html,/ハイオク → レギュラー → 灯油 → 軽油/);
 assert.match(html,/ハイオク → レギュラー → 軽油 → 灯油/);
 assert.match(html,/油種・タンクNo.・L単位の数量/);
 assert.match(html,/納品伝票とPOS出力レシートの油種・数量を照合/);
});
