const $=q=>document.querySelector(q),main=$('main'),esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(name,action,c='')=>`<button class="${c}" onclick="${action}">${name}</button>`
let db,records=[],r,index=0,busy=false,mode=0,sub=0,num=1,profile={},running=false
const request=indexedDB.open('WonderNest',1)
request.onupgradeneeded=()=>request.result.createObjectStore('tests',{keyPath:'id'})
function warn(){if(!$('#warn'))document.body.insertAdjacentHTML('afterbegin','<div class="tip" id="warn" role="alert">Storage unavailable or full. Recent changes may be lost. Download a copy and check browser storage.</div>')}
request.onerror=warn
request.onsuccess=()=>{
 db=request.result
 let read=db.transaction('tests').objectStore('tests').getAll()
 read.onerror=warn
 read.onsuccess=()=>{records=read.result.reverse();profile=records[0]||{};go(0)}
}
function save(x=r,remove=false){
 try{let tx=db.transaction('tests','readwrite'),store=tx.objectStore('tests')
 tx.onabort=warn
 if(remove)store.delete(x.id);else store.put(x)
 }catch{warn()}
}
function show(html,narrow=true){
 $('nav').innerHTML=['Syllabus','Mock tests','Saved results','Practice','Games','Watch'].map((name,i)=>btn(name,'go('+i+')',mode===i?'active':'link')).join('')
 main.innerHTML=narrow?'<div class="narrow">'+html+'</div>':html
 scrollTo(0,0)
}
function go(m){
 records.filter(x=>!x.done&&x.end<=Date.now()&&!running).forEach(x=>grade(x,true))
 if(busy)return
 if(running)hold()
 mode=m
 let titles=['Explore subjects','Choose a test subject','Saved results','Quick practice']
 let pending=records.filter(x=>!x.done)
 if(m===2)return historyPage()
 if(m===4)return games()
 if(m===5)return watch()
 show((m===0?`<section class="hero"><div><b class="tag">CBSE · CLASS 2</b><h1>Ready for a<br><span>new adventure?</span></h1>${btn('Start a mock test →','go(1)')}</div></section>`:'')+
 (m!==3&&pending.length?'<div class="box"><h3>Continue learning</h3>'+pending.map(x=>recordRow(x)).join('')+'</div>':'')+
 `<div class="row heading"><h2>${titles[m]}</h2><small>${m===1?'10 papers each · 50 marks':m===3?'Try a question and check your answer':'6 subjects · 24 lessons'}</small></div>
 <div class="grid">${subjects.map((s,i)=>btn(`<i>${icons[i]}</i><div>${s}<small>${m===1?'10 mock tests':m===3?'4 practice cards':['Stories & words','शब्द और कहानी','Numbers & shapes','Nature & people','Computer skills','Beads & sums'][i]}</small></div><em>›</em>`,m===1?'setup('+i+',1)':'lesson('+i+')','subject c'+i)).join('')}</div>
 <p class="muted heading">Class 2 revision guide · EVS, ICT and Abacus are extra practice. Topics may vary by school.</p>`,false)
}
function lesson(s){
 sub=s
 show(btn('‹ All subjects','go(mode)','link')+`<h1>${icons[s]} ${subjects[s]} · ${mode===3?'Practice':'Syllabus'}</h1>`+
 (s===5?'<div class="box"><h3>Counting frame · <span id="value">0</span></h3>Tap a bead to count up to it. Tap the last counted bead again to take one away.<div id="frame"></div>'+btn('Reset','frame(0,0)','soft')+'</div>':'')+
 units[s].map((u,i)=>mode===3?`<div class="box"><h3>${u[0]}</h3><p>${u[7]}</p><details><summary>Show sample answer</summary>${u[8]}</details></div>`:
 `<details class="box" ${i?'':'open'}><summary>${i+1}. ${u[0]}</summary><p>${u[1]}</p><div class="tip">💡 ${u[2]}</div><b>Try it · ${u[5]}</b><details><summary>Check answer</summary>${u[6]}</details></details>`).join('')+btn('Choose a mock test →','setup('+s+',1)'))
 if(s===5)frame(0,0)
}
function frame(a,b){
 $('#value').textContent=10*a+b
 $('#frame').innerHTML=[a,b].map((k,i)=>(i?'Ones':'Tens')+' · '+k+'<div class="beads">'+Array.from({length:10},(_,j)=>{let v=j+1===k?j:j+1;return `<button aria-label="${i?'Ones':'Tens'} bead ${j+1}" class="${j<k?'on':''}" onclick="frame(${i?a:v},${i?v:b})"></button>`}).join('')+'</div>').join('')
}
const opts=(a,v)=>a.map(x=>`<option ${x==v?'selected':''}>${x}</option>`).join('')
function setup(s,n){
 mode=1;sub=s;num=n
 show(btn('‹ Subjects','go(1)','link')+`<h1>${icons[s]} ${subjects[s]} mock test</h1>
 <form class="box" id="student"><div class="grid"><label>Paper<select id="paper" onchange="num=+this.value">${opts([1,2,3,4,5,6,7,8,9,10],n)}</select></label>
 <label>Minutes<select id="minutes">${opts([20,30,45,60,90],45)}</select></label><label>Class<input readonly value="2"></label></div>
 <label>Student name<input id="kid" required maxlength="60" value="${esc(profile.kid)}"></label>
 <div class="grid"><label>Roll no.<input required maxlength="20" id="roll" value="${esc(profile.roll)}"></label><label>Section (optional)<input id="sec" maxlength="12" value="${esc(profile.sec)}"></label></div>
 <b>16 questions · 50 marks</b><p>6 multiple choice × 2 · 4 blanks × 2 · 4 short × 4 · 2 long × 7</p>
 <div class="muted">Type your answers or attach one photo per written question. An adult can mark written answers after submission. The timer runs until you pause or submit. Anyone using this browser can see saved work.</div>
 <div class="actions"><button type="submit">Start test →</button><button type="button" class="soft" onclick="download(draft(),false)">↓ HTML paper</button></div></form>${exportsPanel(false)}`)
 $('#student').onsubmit=e=>{e.preventDefault();let x=draft();if(!x.kid||!x.roll)return alert('Enter a name and roll number.');records.unshift(x);profile=x;resume(x.id)}
}
function draft(){return {kid:$('#kid').value.trim(),roll:$('#roll').value.trim(),sec:$('#sec').value.trim(),s:sub,n:num,id:Date.now(),min:+$('#minutes').value,left:+$('#minutes').value*60000,qs:paper(sub,num),i:0}}
const title=x=>subjects[x.s]+' · Paper '+x.n, student=x=>esc(x.kid||'________________')+' · Class 2 '+esc(x.sec)+' · Roll '+esc(x.roll||'_____')
const find=id=>records.find(x=>x.id===id), answered=q=>!!(q.v?.trim()||q.img)
function resume(id){
 mode=1;r=find(id);running=true
 if(r.end<=Date.now()){running=false;grade(r,true);return result(id)};if(!r.end)r.end=Date.now()+r.left
 save();question(r.i);tick()
}
function hold(){
 if(!running||busy)return
 if(r.end<=Date.now())return finish(true)
 r.left=r.end-Date.now();delete r.end;running=false;save()
}
function question(i){
 if(busy||!running)return
 r.i=i;let q=r.qs[i];save()
 show(`<div class="row"><h3>${title(r)}</h3><small>${student(r)}</small></div>
 <div class="row clock"><b id="time"></b>${btn('Ⅱ Pause & save','if(!busy){hold();go(1)}','soft')}</div>
 <progress max="16" value="${i+1}"></progress>
 <div class="box"><p class="muted">Question ${i+1} of 16 · ${types[q.t]} · ${marks[q.t]} marks</p><h2>${esc(q.q)}</h2>
 ${!q.t?q.choices.map(c=>`<label class="choice"><input type="radio" name="choice" value="${esc(c)}" ${q.v===c?'checked':''} onchange="answer(this.value)">${esc(c)}</label>`).join(''):q.t===1?`<input aria-label="Answer" placeholder="Type your answer" value="${esc(q.v)}" oninput="answer(this.value)">`:`<textarea aria-label="Written answer" rows="${q.t===2?3:6}" placeholder="Type here or write on paper and add a photo" oninput="answer(this.value)">${esc(q.v)}</textarea>
 <label class="pick" id="pick">📷 ${q.img?'Replace':'Add'} answer photo<input type="file" hidden style="display:none" accept="image/*" onchange="photo(this.files[0])"></label>
 ${q.img?'<img alt="Your work" src="'+q.img+'">'+btn('Remove photo','delete r.qs[r.i].img;question(r.i)','soft'):''}`}
 <div class="row heading">${i?btn('‹ Back','question(r.i-1)','soft'):'<span></span>'}${i===15?btn('Finish test','finish(false)'):btn('Next →','question(r.i+1)')}</div></div>
 <div class="actions" id="jump"></div><div class="actions">${btn('Submit test','finish(false)','soft')}${btn('↓ Paper','download(r,false)','link')}</div>`)
 jump();tick()
}
function jump(){$('#jump').innerHTML=r.qs.map((q,j)=>btn(j+1,'question('+j+')',r.i===j?'':answered(q)?'soft ok':'soft')).join('')}
function answer(v){r.qs[r.i].v=v;save();jump()}
async function photo(file,i=null){
 if(!file||busy)return
 let q=r.qs[i??r.i];busy=true;$(i===null?'#pick':'#add'+i).firstChild.nodeValue='Preparing photo…'
 try{
 let img=await createImageBitmap(file),c=document.createElement('canvas'),scale=Math.min(1,1600/Math.max(img.width,img.height))
 c.width=img.width*scale;c.height=img.height*scale
 let ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);img.close()
 q.width=c.width;q.height=c.height;q.img=c.toDataURL('image/jpeg',.81)
 if(i!==null){q.score=null;r.reviewing=true;delete q.draft;save()}
 }catch{alert('Please choose a readable JPG or PNG.')}
 busy=false;if(i===null)question(r.i);else{result(r.id);jumpTo(i)}
}
function tick(){
 if(!running)return
 let t=Math.ceil((r.end-Date.now())/1000)
 if(t<=0){if(!busy)finish(true);return}
 if($('#time'))$('#time').textContent='⏱ '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
}
setInterval(tick,500)
const norm=v=>(v||'').normalize().trim().toLowerCase().replace(/[।.!?]+$/,'').trim().replace(/[०-९]/g,d=>d.charCodeAt(0)-2406)
function grade(x,expired){
 x.done=expired?x.end:Date.now();x.expired=expired;delete x.end
 x.qs.forEach(q=>q.score=!answered(q)?0:q.t>1?null:q.a.split('/').some(a=>norm(a)===norm(q.v))?2:0)
 save(x)
}
function finish(expired){
 if(!running||busy)return
 if(!expired&&!confirm('You answered '+r.qs.filter(answered).length+' of 16. Submit now? Unanswered questions get zero.'))return
 running=false;grade(r,expired||Date.now()>=r.end);result(r.id)
}
function pending(x){return x.reviewing||x.qs.some(q=>q.score==null)}
function sum(x,t){return x.qs.reduce((v,q)=>v+(q.t===t?q.score||0:0),0)}
function breakdown(x){return ['MCQ','Blanks','Short','Long'].map((name,i)=>name+' '+sum(x,i)+'/'+[12,8,16,14][i]).join(' · ')}
function score(x){
 let total=0,pending=0
 for(let q of x.qs){if(q.score==null)pending+=marks[q.t];else total+=q.score}
 return pending||x.reviewing?'Parent review · '+(sum(x,0)+sum(x,1))+' / 20 automatic marks':'Final result · '+total+' / 50 marks · '+(2*total)+'%'
}
function recordRow(x){
 return `<div class="box"><h3>${title(x)}</h3>${student(x)}<p class="muted">${new Date(x.done||x.id).toLocaleString('en-IN')}</p>
 <b>${x.done?score(x):(x.end?'Timer running':'Paused')+' · '+x.qs.filter(answered).length+'/16 answered'}</b>
 <div class="actions">${btn(x.done?'View result':'Resume →',(x.done?'result':'resume')+'('+x.id+')')}${btn('Delete','discard('+x.id+')','link')}</div></div>`
}
function discard(id){
 if(!confirm('Delete this attempt and its photos from this browser?'))return
 save(find(id),true);records=records.filter(x=>x.id!==id);profile=records[0]||{};go(mode)
}
function historyPage(){
 let list=records.filter(x=>x.done).sort((a,b)=>b.done-a.done)
 show('<h1>Saved results</h1><p>Stored in this browser. Download reports before clearing your browser data.</p>'+(list.length?list.map(recordRow).join(''):'<div class="box">Your first result will appear here.'+btn('Choose a test','go(1)','soft')+'</div>'))
}
function review(x,report,edit=false){
 return `<h1>${title(x)}</h1><p>${student(x)}</p><b>16 questions · 50 marks · ${x.min} minutes</b>`+
 (report?`<div class="tip"><h2 id="score">${score(x)}</h2>${x.expired?'Time up · ':''}${new Date(x.done).toLocaleString('en-IN')}<br>${pending(x)?'Compare the notebook photos with the sample answers. Choose marks, then submit. Draft marks are saved on this device.':breakdown(x)}${edit?'<div class="actions">'+(pending(x)?btn('Go to written answers ↓','jumpTo(10)'):btn('Review or add a photo','reopen()','soft'))+'</div>':''}</div>`:'<p>Choose one option or fill in the blank. Write longer answers on paper.</p>')+
 x.qs.map((q,i)=>`<section class="box"><small>${types[q.t]} · ${marks[q.t]} marks</small><h3>${i+1}. ${esc(q.q)}</h3>
 ${q.choices.map(c=>'○ '+esc(c)).join('　')}
 ${report?`<div class="tip ${q.score===null?'':q.score===marks[q.t]?'ok':'bad'}">Your answer · ${esc(q.v)||(!q.img?'Unanswered':'')}${q.img?'<img src="'+q.img+'" alt="Written answer">':''}</div>
 <p><b>${q.t>1?'Sample':'Correct'} answer</b> · ${esc(q.a)}</p>
 ${edit&&pending(x)&&q.t>1?`<div class="actions"><label class="pick" id="add${i}">📷 ${q.img?'Replace':'Add'} notebook photo<input style="display:none" type="file" accept="image/*" onchange="photo(this.files[0],${i})"></label></div>
 ${answered(q)?`<label>Parent marks out of ${marks[q.t]}<select onchange="mark(${i},this.value)">${opts(['Pending',...Array.from({length:marks[q.t]+1},(_,k)=>k)],q.draft??'Pending')}</select></label>`:'No answer · zero marks unless a photo is added.'}`:''}
 <b id="m${i}" ${pending(x)&&q.t>1?'hidden':''}>${q.score??'Pending'} / ${marks[q.t]}</b>` : '<p>'+('<br>________________________________<br>').repeat([0,1,2,4][q.t])+'</p>'}</section>`).join('')
}
function jumpTo(i){$('#m'+i).closest('section').scrollIntoView({block:'start'})}
function remaining(){return r.qs.filter(q=>q.t>1&&answered(q)&&q.draft==null)}
function statusText(){return remaining().length?remaining().length+' written answers still need marks.':'All marks entered. Submit to see the final result.'}
function mark(i,v){
 r.qs[i].draft=v==='Pending'?null:Number(v);save();$('#status').textContent=statusText()
}
function reopen(){
 if(busy)return
 for(let q of r.qs)if(q.t>1&&answered(q)){q.draft=q.score;q.score=null}
 r.reviewing=true;save();result(r.id);jumpTo(10)
}
function submitMarks(){
 if(busy)return
 let missing=remaining()
 if(missing.length){jumpTo(r.qs.indexOf(missing[0]));alert('Please enter the remaining marks. Choose 0 for an incorrect answer.');return}
 for(let q of r.qs)if(q.t>1){q.score=answered(q)?q.draft:0;delete q.draft}
 r.reviewing=false;save();result(r.id)
}
function result(id){
 if(busy)return
 mode=2;r=find(id)
 if(pending(r))for(let q of r.qs)if(q.t>1&&answered(q)&&q.score!=null){q.draft=q.score;q.score=null}
 let actions='<div class="actions">'+btn('↓ HTML result','download(r,true)')+btn('↓ Paper','download(r,false)','soft')+btn('Print / PDF','print()','soft')+'</div>'
 let content=review(r,true,true)
 let cut=content.indexOf('<section')
 let controls=pending(r)?'<section class="box"><h2>Parent review</h2><p id="status" aria-live="polite">'+statusText()+'</p>'+btn('Submit parent marks','submitMarks()')+'</section>':actions
 show(btn('‹ Saved results','go(2)','link')+content.slice(0,cut)+(pending(r)?'':exportsPanel(true))+content.slice(cut)+controls)
}
function download(x,report){
 let html=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>WonderNest · ${title(x)}</title><style>body{max-width:760px;margin:auto;padding:18px;font:17px/1.5 system-ui;color:#202653;overflow-wrap:anywhere}section{border-top:1px solid #ccc;padding:16px 0;break-inside:avoid}img{display:block;max-width:100%;max-height:600px}.tip{background:#fff1cb;padding:12px;white-space:pre-wrap}.ok{background:#def8ec}.bad{background:#ffe1e1}</style><body>WonderNest · ${report?'Result':'Mock test'}${review(x,report)}</body></html>`
 let a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));a.download='WonderNest-'+subjects[x.s]+'-'+x.n+(report?'-result-'+x.id:'-paper')+'.html'
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
