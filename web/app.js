const $=s=>document.querySelector(s),main=$('main'),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const labels=['Cuối kỳ','Giữa kỳ','Ôn tập','Lab'],groups=[[7,6,5,4,3,2],[28,19,0,27,26,18,9,10,20,21],[8,1,22,23,24,25,11],[14,13,12,16,15]]
const cat=i=>groups.findIndex(a=>a.includes(i)),title=i=>(cat(i)==3?(i<15?'CK · ':'GK · '):labels[cat(i)]+' · ')+names[i]
let state=JSON.parse(localStorage.getItem('studioDSA1')||'{"a":{},"history":[]}'),tab=0,filter=-1,auto=false,search='',session=state.last
bank.forEach((q,id)=>q.id=id)
function save(){try{localStorage.setItem('studioDSA1',JSON.stringify(state))}catch{$('#saved').textContent='Không lưu được dữ liệu'}}
const data=q=>state.a[q.id]??={},topic=q=>data(q).topic||q.k,done=q=>!!(data(q).v?.trim()||data(q).mark),count=(a,f)=>a.filter(f).length
// Retire previous manual verdicts for finals without erasing answers or notes.
if(!state.finalKeysV1){
 for(const q of bank.filter(finalExam)){
  const d=state.a[q.id]
  if(!d)continue
  if(d.mark && q.ans && d.v?.trim() && (!q.opts.length||q.opts.includes(d.v)))grade(q)
  else delete d.mark
 }
 state.finalKeysV1=true
}
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')
const btn=(txt,act,cl='',dis=false)=>'<button class="'+cl+'" onclick="'+act+'" '+(dis?'disabled':'')+'>'+txt+'</button>'
const track=(n,m)=>'<div class="track"><div style="width:'+100*n/m+'%"></div></div>'
function nav(){$('nav').innerHTML=['Kho đề','Chủ đề','Ôn lại','Lịch sử'].map((s,i)=>btn(s,'home('+i+')',tab==i?'active':'')).join('')}
function tree(){
let xy=[[224,48,42],[124,120,21],[324,120,73],[73,197,8],[174,197,32],[274,197,56],[377,197,91]]
return '<svg viewBox="0 0 450 250"><defs><pattern id="dots" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1" fill="#ffffff30"/></pattern></defs><rect width="450" height="250" fill="url(#dots)"/><path d="M73 197L124 120L224 48L324 120L377 197M124 120L174 197M324 120L274 197" stroke="#9088dc" stroke-width="2" fill="none"/>'+xy.map(([x,y,v],i)=>'<g transform="translate('+x+' '+y+')"><circle r="24" fill="'+(i==0||i==4?'#a4f2d2':'#474380')+'" stroke="'+(i==0||i==4?'#a4f2d2':'#aaa3ff')+'" stroke-width="2"/><text text-anchor="middle" y="6" font-size="17" font-weight="600" fill="'+(i==0||i==4?'#203540':'white')+'">'+v+'</text></g>').join('')+'</svg>'}
function home(t=tab){
 tab=t;filter=-1;search='';auto=false;nav();window.scrollTo(0,0)
 if(t==3){main.innerHTML='<h1>Lịch sử làm bài</h1>'+ (state.history.map((h,i)=>'<div class="panel"><div class="row"><h3>'+esc(h.name)+'</h3><small>'+h.date+'</small>'+btn('Xem bài','historyView('+i+')','right')+'</div>'+h.score+'</div>').join('')||'<p>Chưa có bài đã nộp.</p>');return}
 let head=['Kho đề IT3011','Luyện theo chủ đề','Ôn lại câu đã làm'][t]
 main.innerHTML='<section class="hero">'+tree()+'<div class="eyebrow">CẤU TRÚC DỮ LIỆU & THUẬT TOÁN</div><h1>'+head+'</h1><p>'+bank.length+' mục luyện tập &nbsp; · &nbsp; '+count(bank,q=>q.ans)+' câu tự chấm &nbsp; · &nbsp; '+count(bank,done)+' mục đã làm</p><div class="row">'+(session?btn('Tiếp tục bài làm →','play()','mint'):'')+btn('Luyện nhanh 10 câu →','quick()',session?'glass':'mint')+'</div></section><div class="tools" id="bar"></div><div id="list"></div><footer>Tiến độ lưu trong trình duyệt này. Dùng A− và A+ để chỉnh cỡ chữ. Một số câu được diễn đạt lại từ ảnh mờ. Có thể sửa chủ đề của từng mục.</footer>'
 bar();list()
}
function bar(){
 $('#bar').innerHTML=(tab==2?[]:['Tất cả',...labels]).map((s,i)=>btn(s,'filter='+(i-1)+';bar();list()',filter==i-1?'active':'')).join('')+btn((auto?'✓ ':'')+'Có chấm điểm','auto=!auto;bar();list()',auto?'active':'')+'<input type="search" placeholder="Tìm đề hoặc chủ đề…" value="'+esc(search)+'" oninput="search=this.value;list()">'
}
let pools=[]
function pool(){return bank.filter(q=>(filter<0||cat(q.i)==filter)&&(!auto||q.ans)&&fold(title(q.i)+' '+topics[topic(q)]+' '+q.text).includes(fold(search)))}
function list(){
 pools=[];let a=pool(),out=''
 function card(name,sub,arr,c){
 if(!arr.length)return ''
 let n=count(arr,done),ix=pools.push({name,arr})-1
 return '<div class="card" tabindex="0" role="button" onkeydown="if(event.key===&quot;Enter&quot;)start('+ix+')" onclick="start('+ix+')"><div class="row"><span class="tag c'+c+'">'+sub+'</span><small class="right">'+arr.length+' mục</small></div><h3>'+name+'</h3>'+track(n,arr.length)+'<div class="row"><small>Đã làm '+n+'/'+arr.length+' · '+count(arr,q=>q.ans)+' tự chấm</small><b class="arrow right">→</b></div></div>'
 }
 if(tab==0)groups.forEach((g,c)=>{
 let cards=g.map(i=>card(title(i),[2,3,13].includes(i)?'Tự luận':i==28?'Có lời giải':i==4?'Trắc nghiệm':labels[c],a.filter(q=>q.i==i),c)).join('')
 if(cards)out+='<h2 class="section">'+labels[c]+'</h2><div class="grid">'+cards+'</div>'
 })
 if(tab==1)out=Object.entries(topics).map(([k,v],i)=>card(v,'Chủ đề '+String(i+1).padStart(2,'0'),a.filter(q=>topic(q)==k),i%4)).join('')
 if(tab==2)out=[['Câu sai',q=>data(q).mark==-1],['Đã đánh dấu',q=>data(q).star],['Chưa chữa',q=>done(q)&&!data(q).mark],['Có ghi chú',q=>data(q).note],['Đã làm đúng',q=>data(q).mark==1]].map(([v,f],i)=>card(v,'Ôn lại',a.filter(f),i%4)).join('')
 $('#list').innerHTML=(out?(tab?'<div class="grid">'+out+'</div>':out):'<div class="panel">Chưa có mục phù hợp.</div>')
}
function quick(){let a=pool().filter(q=>q.ans);if(!a.length)return alert('Bộ lọc này chưa có câu tự chấm. Hãy chọn thêm đề.');for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[k],a[j]]=[a[j],a[k]]}a.sort((x,y)=>Number(done(x))-Number(done(y)));begin('Luyện nhanh',a.slice(0,10))}
function start(ix){let p=pools[ix];begin(p.name,p.arr)}
function begin(name,a){session={name,ids:a.map(q=>q.id),pos:Math.max(0,a.findIndex(q=>!done(q)))};play()}
const current=()=>bank[session.ids[session.pos]],items=()=>session.ids.map(id=>bank[id])
function go(n){session.pos=n;play()}
function panel(){
 let a=items(),n=count(a,done)
 $('aside').innerHTML='<div class="row"><b>Tiến độ</b><small class="right">'+n+' / '+a.length+'</small></div><br>'+track(n,a.length)+'<div class="nums">'+a.map((q,i)=>btn(i+1,'go('+i+')',(i==session.pos?'active':data(q).mark==1?'good':data(q).mark==-1?'bad':done(q)?'c3':'')+(data(q).star?' flag':''))).join('')+'</div><small>Xanh lá · đúng &nbsp; Đỏ · sai<br>Xanh dương · đã trả lời &nbsp; ● đánh dấu</small><hr>'+btn('Nộp bài','submitAll()','primary wide')+'<details><summary>Làm lại từ đầu</summary>'+btn('Xóa câu trả lời của lượt này','resetRound()')+'</details>'
}
let size=18
try{size=Math.min(28,Math.max(15,Number(localStorage.getItem('dsaSize'))||18))}catch{}
function resizeText(delta){
 size=Math.max(15,Math.min(28,size+delta))
 if(main.style) main.style.setProperty('--reading',size+'px')
 $('#fontsize').textContent=size+' px'
 try{localStorage.setItem('dsaSize',size)}catch{}
}
if(main.style) main.style.setProperty('--reading',size+'px')
function typeset(s){
 let out=[],code=[],depth=0
 function flush(){
  if(code.length)out.push('<span class="code">'+esc(code.join('\n'))+'</span>')
  code=[]
 }
 for(let line of s.split('\n')){
  const t=line.trim()
  if(depth>0||/^(#include|(?:int|char|unsigned|void|typedef|struct|float|double|Node|bool|return|else)\b|(?:for|if|while)\s*\(|\w+\s*\(.*\)\s*\{|[{}])/.test(t)||/;$/.test(t)){
   code.push(line===t?'    '.repeat(Math.max(0,depth-(t.startsWith('}')?1:0)))+t:line)
   depth=Math.max(0,depth+(t.match(/\{/g)||[]).length-(t.match(/\}/g)||[]).length)
  }else{flush();out.push(esc(line))}
 }
 flush()
 return out.join('\n').replace(/\n?(<span class="code">)/g,'$1').replace(/<\/span>\n/g,'</span>')
}
function format(s){
 const parts=s.trim().split(/\n+(?=Câu \d+\. )/)
 if(parts.length<5)return typeset(s)
 return parts.map((part,i)=>{
  const m=part.match(/^(Câu \d+\. )([\s\S]*)/)
  if(!m)return typeset(part)
  const first=m[2].split('\n')[0]
  return '<details '+(i?'':'open')+'><summary>'+esc(m[1]+first.slice(0,66)+(first.length>66?'…':''))+'</summary><div>'+typeset(m[2])+'</div></details>'
 }).join('')
}
function play(scroll=true){
 state.last=session;save();nav()
 let q=current(),d=data(q),i=session.pos,a=session.ids
 main.innerHTML='<div class="row">'+btn('← Quay lại','home()')+'<h2>'+esc(session.name)+'</h2>'+btn(d.star?'★ Đã đánh dấu':'☆ Đánh dấu','toggleStar()','right')+'</div><div class="layout"><article><div class="row"><span class="tag">'+(i+1)+' / '+a.length+'</span><small>'+title(q.i)+' · '+q.unit+' '+q.n+'</small></div><div class="row section"><select aria-label="Chủ đề" onchange="data(current()).topic=this.value;save()">'+Object.entries(topics).map(([k,v])=>'<option '+(topic(q)==k?'selected':'')+' value="'+k+'">'+v+'</option>').join('')+'</select><small>'+(q.ans?'Chấm tự động':q.review?(q.i===4||q.i===5?'Thiếu dữ kiện · Không tính điểm':'Tự luận · Có lời giải mẫu'):q.why?'Có gợi ý · Tự đánh giá':'Tự đánh giá')+'</small></div><div class="row reading">'+btn('A−','resizeText(-1)')+'<small id="fontsize">'+size+' px</small>'+btn('A+','resizeText(1)')+'</div>'+(q.noteSrc?'<p class="source">'+esc(q.noteSrc)+'</p>':'')+'<div class="question">'+format(q.text)+'</div>'+(q.opts.length?q.opts.map((o,j)=>'<button class="option '+(d.v==o?'active ':'')+(d.mark&&o==q.ans?'good':'')+'" onclick="choose('+j+')"><b>'+String.fromCharCode(65+j)+'</b> '+esc(o==String.fromCharCode(65+j)?'Phương án '+(j+1):o)+'</button>').join(''):'<textarea id="answer" oninput="answer(this.value)" placeholder="'+(q.mode==='seq'?'Nhập các giá trị cách nhau bằng dấu phẩy hoặc khoảng trắng…':q.ans?'Nhập kết quả…':'Viết lời giải hoặc nhập đáp án theo từng câu…')+'">'+esc(d.v)+'</textarea>')+'<div id="check"></div><details '+(d.note?'open':'')+'><summary>Ghi chú cá nhân</summary><textarea oninput="data(current()).note=this.value;save()" placeholder="Điều cần nhớ…">'+esc(d.note)+'</textarea></details><hr><div class="row">'+btn('← Trước','go('+(i-1)+')','',i==0)+(i<a.length-1?btn('Tiếp theo →','go('+(i+1)+')','primary right'):btn('Nộp bài','submitAll()','primary right'))+'</div></article><aside></aside></div>'
 check();panel();if(scroll)window.scrollTo(0,0)
}
function toggleStar(){let d=data(current());d.star=!d.star;play(false)}
function answer(v){let d=data(current());d.v=v;delete d.mark;delete d.reveal;save();panel();check()}
function choose(j){answer(current().opts[j]);play(false)}
function finalExam(q){return q.i>=2&&q.i<=7}
function normalized(q,value){
 let t=value.trim()
 if(!finalExam(q)||q.opts.length)return t
 t=t.replace(/−/g,'-').replace(/×/g,'*')
 if(q.mode==='set')return [...new Set(t.toUpperCase().replace(/[\s,;]+/g,''))].sort().join('')
 if(q.mode==='code')return t.replace(/\s+/g,'').replace(/;$/,'')
 if(q.mode==='expr'||q.i===4&&q.n===22)return t.replace(/[\s,]+/g,'')
 if(q.mode==='seq'||q.i===4&&q.n===39)return t.replace(/->|→|[\s,;()[\]{}]+/g,' ').trim().replace(/\s+/g,' ')
 if(/^[A-F]$/.test(q.ans))return t.toUpperCase()
 return t
}
function grade(q){
 let d=data(q)
 if(q.ans&&d.v?.trim())d.mark=normalized(q,d.v)===normalized(q,q.ans)?1:-1
 else if(finalExam(q))delete d.mark
}
function examCheck(q,d){
 const show=d.reveal||d.mark
 const heading=q.review?(q.i>=4?'Phân tích dữ kiện':'Lời giải mẫu'):d.mark===1?'Đúng':d.mark===-1?'Chưa đúng':'Lời giải'
 const feedback=show?'<div class="solution '+(d.mark===-1?'bad':'')+'"><b>'+heading+'</b>'+(q.ans?'\nĐáp án: '+esc(q.ans):'')+'\n\n'+typeset(q.why)+'</div>':''
 const controls=(q.ans?btn('Kiểm tra','grade(current());play(false)','primary',!d.v?.trim()):'')+(!d.mark?btn(d.reveal?'Ẩn lời giải':'Xem lời giải','data(current()).reveal=!data(current()).reveal;play(false)',q.review?'primary':''):'')+btn('Làm lại câu',"answer('');play(false)",'right')
 $('#check').innerHTML='<div class="row section">'+controls+'</div>'+feedback
}
function check(){
 let q=current(),d=data(q)
 if(finalExam(q))return examCheck(q,d)
 $('#check').innerHTML=(d.mark||d.reveal?'<div class="solution '+(d.mark==-1?'bad':'')+'"><b>'+(d.mark==1?'Đúng':d.mark==-1?'Cần ôn lại':'Gợi ý')+'</b>'+(q.ans?' · '+esc(q.ans):'')+'\n'+esc(q.why||'Đối chiếu bản gốc và lưu ghi chú của bạn.')+'</div>':'')+'<div class="row section">'+(q.ans?btn('Kiểm tra','grade(current());play(false)','primary',!d.v?.trim()):((q.why?btn('Xem gợi ý','data(current()).reveal=true;play(false)'):'')+btn('Tôi làm đúng','mark(1)','good')+btn('Cần ôn lại','mark(-1)','bad')))+btn('Làm lại câu','answer(\'\');play(false)','right')+'</div>'
}
function mark(v){data(current()).mark=v;play(false)}
function resetRound(){if(!confirm('Xóa đáp án và đánh giá của các mục này ở mọi bộ đề? Ghi chú và lịch sử vẫn được giữ.'))return;items().forEach(q=>{let d=data(q);delete d.v;delete d.mark;delete d.reveal});go(0)}
function submitAll(){
 let a=items();a.forEach(grade)
 let graded=a.filter(q=>q.ans),n=count(graded,q=>data(q).mark==1),m=count(graded,q=>data(q).mark==-1)
 let score='Tự chấm · '+n+' đúng, '+m+' sai, '+(graded.length-n-m)+' bỏ trống. Tự đánh giá · '+count(a,q=>!q.ans&&data(q).mark)+'/'+(a.length-graded.length)+' mục.'
 if(a.some(finalExam))score='Chấm tự động · '+n+' đúng, '+m+' sai, '+(graded.length-n-m)+' bỏ trống.'+(a.length>graded.length?' Có '+(a.length-graded.length)+' mục ngoài điểm tự động.':'')
 state.history.unshift({name:session.name,date:new Date().toLocaleString('vi-VN'),score,rows:a.map(q=>[q.id,data(q).v,data(q).mark])});state.history.length=Math.min(30,state.history.length);save();historyView(0)
}
function historyView(i){
 let h=state.history[i];main.innerHTML='<div class="row">'+btn('← Kho đề','home(0)')+'<h2>'+esc(h.name)+'</h2>'+btn('Ôn các câu sai','retry('+i+')','primary right',!h.rows.some(r=>r[2]==-1))+'</div><div class="panel"><h3>Kết quả</h3>'+h.score+'</div>'+h.rows.map(([id,v,m],j)=>'<div class="panel"><div class="row"><b class="tag '+(m==1?'good':m==-1?'bad':'')+'">'+(j+1)+' · '+(m==1?'Đúng':m==-1?'Sai':bank[id].review?'Xem lời giải':v?'Chưa chữa':'Bỏ trống')+'</b>'+esc(title(bank[id].i))+' · '+bank[id].unit+' '+bank[id].n+btn('Mở mục','openRow('+i+','+j+')','right')+'</div><div class="question">'+esc(v||'—')+'</div>'+(bank[id].ans?'Đáp án · '+esc(bank[id].ans):'')+(bank[id].why?'<details><summary>Lời giải</summary><div class="solution">'+esc(bank[id].why)+'</div></details>':'')+'</div>').join('');window.scrollTo(0,0)
}
function openRow(i,j){let h=state.history[i];session={name:h.name,ids:h.rows.map(r=>r[0]),pos:j};play()}
function retry(i){let a=state.history[i].rows.filter(r=>r[2]==-1).map(r=>bank[r[0]]);a.forEach(q=>{let d=data(q);delete d.v;delete d.mark;delete d.reveal});begin('Ôn câu sai',a)}
home()
