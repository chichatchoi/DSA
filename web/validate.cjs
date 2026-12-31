const fs=require("fs"),assert=require("assert")
const dom={},document={querySelector:s=>dom[s]??={}},window={scrollTo(){}},localStorage={getItem(){},setItem(k,v){this[k]=v}}
eval(fs.readFileSync('web/data.js','utf8')+';\n'+fs.readFileSync('web/app.js','utf8')+';\n'+`
assert.equal(bank.length,525)
assert.ok(bank.every(q=>q.text.trim()&&!q.pics.length))
assert.ok(format(bank.find(q=>q.i===11&&q.n===1).text).includes('<details'))
assert.ok(format('int f(){\\nif(a<b){return 1;}\\n}').includes('a&lt;b'))
resizeText(1);assert.equal(size,19);resizeText(-1)
for(let t=0;t<4;t++)home(t)
home(0);assert.equal(pools.length,28)
for(let i=0;i<pools.length;i++){ start(i);for(let j=0;j<session.ids.length;j++){
go(j);let q=current()
assert.ok(files[q.i])
assert.ok(q.text.trim() && !q.pics.length && !main.innerHTML.includes('<img'))
if(finalExam(q)){
 assert.ok(q.why && (q.ans || q.review))
 assert.ok(!dom['#check'].innerHTML.includes('Tôi làm đúng'))
 data(q).reveal=true;check();assert.ok(dom['#check'].innerHTML.includes('solution'))
 if(q.opts.length&&q.ans)assert.ok(q.opts.includes(q.ans))
}
for(let p of q.pics)assert.ok(fs.existsSync('web/'+p))
if(q.ans){answer('wrong');grade(q);assert.equal(data(q).mark,-1);answer(q.ans);grade(q);assert.equal(data(q).mark,1)}
else mark(1)
}}
assert.equal(bank.filter(q=>finalExam(q)&&q.ans).length,132)
for(let [i,n,v] of [[7,22,'g, a, e, d'],[7,14,'2 1 5 15 20 8 4 3'],[5,2,'2 a - b 9 + ^ d 4 + /'],[7,50,'h->next->next=h;'],[6,21,'10,19,18,17,16,15,14,13,12,11']]){
 const q=bank.find(q=>q.i===i&&q.n===n);data(q).v=v;grade(q);assert.equal(data(q).mark,1)
}
home(1);quick();answer('wrong');submitAll();assert.equal(state.history[0].rows[0][2],-1);retry(0);assert.equal(session.ids.length,1);assert.equal(JSON.parse(localStorage.studioDSA1).last.ids.length,1);console.log('OK',bank.length,bank.filter(q=>q.ans).length)
`)
