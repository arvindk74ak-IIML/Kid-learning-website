const videos=units.flatMap((a,s)=>a.slice(0,s<4?4:2).map(u=>[s,u]))
function watch(n){
 let current=videos[n]
 show(`<h1>Watch & learn</h1><p>20 silent mini-lessons · 54 seconds each. Read along and pause to answer.</p>
 ${current?`<div class="box narrow"><h2>${current[1][0]}</h2><video style="width:100%" playsinline controls autoplay muted src="lesson${n}.mp4"></video><details><summary>Read the lesson</summary>${current[1].slice(1,9).join('<br>')}</details><div class="actions">${btn('Try this subject','mode=3;lesson('+current[0]+')')}${btn('Next video →','watch('+((n+1)%20)+')','soft')}</div></div>`:''}
 <div class="grid heading">${videos.map(([s,u],i)=>btn('<div><small>'+icons[s]+' '+subjects[s]+' · '+(i+1)+'</small><br>▶ '+u[0]+'</div>','watch('+i+')','subject c'+s)).join('')}</div>`,false)
}
function games(){
 show('<h1>Play & learn</h1><p>Pick a brain teaser.</p><div class="grid">'+['🧩 Pattern detective','🦉 Memory pairs','🔤 Word scramble'].map((x,i)=>btn(x,'game('+i+')','subject c'+i)).join('')+'</div><div id="board" class="box narrow heading">Choose a game above to begin.</div>',false)
}
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
let g
function game(k,points=0){
 let b=$('#board')
 g={k,points,open:[],pairs:0,word:'',used:[]}
 let content=''
 if(k===0){
 let step=shuffle([2,3,4,5,10])[0],start=Math.floor(Math.random()*12)+1
 g.correct=start+4*step
 content='<h3>Which number comes next?</h3><h2>'+[0,1,2,3].map(i=>start+i*step).join('　')+'　?</h2>'+shuffle([g.correct,g.correct-1,g.correct+step]).map(x=>btn(x,'checkGame('+x+')','soft')).join(' ')
 }else if(k===1){
 let deck=shuffle(['🐼','🦁','🐰','🐸','🐝','🐧'])
 g.deck=shuffle(deck.concat(deck))
 content='<h3>Find six matching pairs</h3><div class="tiles">'+g.deck.map((_,i)=>btn('?','flip(this,'+i+')','soft')).join('')+'</div>'
 }else{
 let [clue,w]=shuffle([['🐘','ELEPHANT'],['🍎','APPLE'],['🐯','TIGER'],['🌙','MOON'],['⭐','STAR'],['🌈','RAINBOW'],['🦁','LION'],['🍌','BANANA'],['🐟','FISH'],['🐰','RABBIT'],['🥭','MANGO'],['🌻','FLOWER']])[0]
 g.correct=w;let a=shuffle(w);if(a.join('')===w)a.reverse()
 content='<h3>Tap the letters to spell the picture</h3><h1>'+clue+'　<span id="word"></span></h1><div class="actions">'+a.map(x=>btn(x,"spell(this)",'soft')).join('')+btn('Undo','undo()','link')+'</div>'
 }
 b.innerHTML='<p>⭐ Rounds solved · '+points+'</p>'+content+'<div id="feedback" aria-live="polite" class="tip">Take your time.</div>'+btn('New puzzle','game('+k+','+points+')','link')
 b.scrollIntoView({block:'nearest'})
}
function checkGame(x){
 if(g.solved)return
 if(x!==g.correct){$('#feedback').textContent=g.k===0?'Try again. Look at the gap between numbers.':'Try again. Tap Undo to change a letter.';return}
 g.solved=true;g.points++
 $('#feedback').innerHTML='⭐ Well done! '+btn('Play again','game(g.k,g.points)')
 $('#board > .link').remove()
}
function spell(el){if(g.solved)return;el.disabled=true;g.used.push(el);g.word+=el.textContent;$('#word').textContent=g.word;if(g.word.length===g.correct.length)checkGame(g.word)}
function undo(){if(g.solved||!g.used.length)return;g.used.pop().disabled=false;$('#word').textContent=g.word=g.word.slice(0,-1)}
function flip(el,i){
 if(g.open.length>=2||el.disabled)return
 el.textContent=g.deck[i];el.disabled=true;g.open.push(el)
 if(g.open.length===2){
 let [a,b]=g.open,round=g
 if(a.textContent===b.textContent){a.className=b.className='soft ok';g.open=[];$('#feedback').textContent=++g.pairs+' of 6 pairs';if(g.pairs===6)checkGame(g.correct)}
 else setTimeout(()=>{a.textContent=b.textContent='?';a.disabled=b.disabled=false;round.open=[]},850)
 }
}
const names=['Question paper','Answer key','Marked answer sheet','Blank answer sheet']
function exportsPanel(done){
 return `<section class="box"><h3>Download or share</h3><select aria-label="Document" id="kind">${(done?[2,0,1,3]:[0,3]).map(k=>'<option value="'+k+'">'+names[k]+'</option>').join('')}</select>
 <div class="actions">${btn('↓ PDF','makeFile('+done+',0)')}${btn('↓ Excel','makeFile('+done+',1)','soft')}</div>
 <div id="ready" aria-live="polite"></div><small>Choose a format first. Share the file when ready. Keep student photos private.</small></section>`
}
const loaded={}
function loadJS(name){return loaded[name]??=new Promise((resolve,reject)=>{let tag=document.createElement('script');tag.src=name+'.min.js';tag.onload=resolve;tag.onerror=reject;document.head.append(tag)})}
let outputFile
async function makeFile(done,excel){
 let x=structuredClone(done?r:draft()),kind=+$('#kind').value,out=$('#ready')
 if(out.dataset.loading)return
 out.dataset.loading='yes';out.textContent='Preparing your file…'
 try{
 let data=excel?await workbook(x,kind):await pdf(x,kind)
 outputFile=new File([data],subjects[x.s]+'-'+x.n+'-'+names[kind]+(excel?'.xlsx':'.pdf'),{type:excel?'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':'application/pdf'})
 out.innerHTML='<div class="actions">'+btn('Save again','saveFile()','soft')+btn('Share file ↗','shareFile()')+'</div>'
 saveFile()
 }catch(error){console.error(error);out.textContent='Could not prepare this file. Try another format or print the HTML copy.'}
 finally{delete out.dataset.loading}
}
function saveFile(){let a=document.createElement('a');a.href=URL.createObjectURL(outputFile);a.download=outputFile.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
async function shareFile(){
 try{let data={files:[outputFile]};if(navigator.canShare?.(data)){await navigator.share(data);return}}catch(e){if(e.name==='AbortError')return}
 alert('This browser cannot share this file directly. Open Downloads, select the saved file and tap Share.')
}
const description=(x,k)=>[names[k],title(x),x.kid||'Name __________', 'Class 2 '+x.sec,'Roll '+(x.roll||'____'),x.min+' min',k===2?score(x)+' · '+breakdown(x):'50 marks'].join('  ·  ')
async function workbook(x,k){
 await loadJS('exceljs')
 let w=new ExcelJS.Workbook(),sheet=w.addWorksheet(names[k],{views:[{state:'frozen',ySplit:2}],pageSetup:{orientation:'landscape',fitToPage:true,fitToHeight:0,fitToWidth:1}})
 let columns=[['No.',6],['Type',20],['Marks',9],...(k===3?[]:[['Question',44]]),...(k===0?[['Options',32]]:[]),...([2,3].includes(k)?[['Student answer',36]]:[]),...([1,2].includes(k)?[['Correct / sample answer',46]]:[]),...(k===2?[['Given',12],['Photo',34]]:[])]
 sheet.columns=columns.map(c=>({width:c[1]}))
 sheet.mergeCells(1,1,1,columns.length);sheet.getCell('A1').value=description(x,k)
 sheet.addRow(columns.map(c=>c[0]))
 x.qs.forEach((q,i)=>{
 let row=sheet.addRow([i+1,types[q.t],marks[q.t],...(k===3?[]:[q.q]),...(k===0?[q.choices.join(' • ')]:[]),...([2,3].includes(k)?[k===2?q.v||'':'']:[]),...([1,2].includes(k)?[q.a]:[]),...(k===2?[q.score??'Pending','']:[])])
 row.height=k===2&&q.img?220:Math.min(400,Math.max(88,(q.v?.length||0)*.6))
 if(k===2&&q.img){let img=new Image();img.src=q.img;let scale=Math.min(220/(q.width||220),270/(q.height||270));sheet.addImage(w.addImage({base64:q.img,extension:'jpeg'}),{tl:{col:7,row:i+2},ext:{width:(q.width||220)*scale,height:(q.height||270)*scale}})}
 })
 sheet.eachRow((row,i)=>{if(i<3)row.height=i===1?98:35;row.eachCell(c=>{c.alignment={wrapText:true,vertical:'middle'};c.font={bold:i<3,color:{argb:i<3?'FFFFFFFF':'FF222951'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:i<3?'FF553ABB':i%2?'FFEDEBFF':'FFFFFFFF'}}})})
 return w.xlsx.writeBuffer()
}
async function pdf(x,k){
 await Promise.all(['jspdf.umd','html2canvas'].map(loadJS))
 const doc=new jspdf.jsPDF(),el=document.createElement('div')
 el.style='position:absolute;left:-3000px;top:0;width:760px;padding-bottom:14px;background:white;color:#222653;font:18px/1.5 system-ui;overflow-wrap:anywhere;white-space:pre-wrap'
 document.body.append(el)
 let y=12
 function page(){doc.addPage();y=12}
 async function block(html){
 el.innerHTML=html
 let canvas=await html2canvas(el,{scale:1.6,logging:false,windowWidth:1000})
 let h=canvas.height*184/canvas.width
 if(y+h>282)page()
 doc.addImage(canvas.toDataURL('image/jpeg',.91),'JPEG',13,y,184,h)
 y+=h+3
 }
 try{
 await block('<div style="background:#eeeaff;padding:20px;font-weight:bold">WonderNest · '+esc(description(x,k))+'</div>')
 for(let [i,q] of x.qs.entries()){
 let text='<b style="color:#5234b6">'+(i+1)+'. '+types[q.t]+' · '+marks[q.t]+' marks</b><br>'
 if(k!==3)text+=esc(q.q)+'<br>'
 if(k===0&&q.t===0)text+=esc(q.choices.map((a,j)=>'ABC'[j]+') '+a).join('      '))
 if(k===3||k===0&&q.t)text+=('<br>_________________________________________________________________').repeat([1,1,3,5][q.t])
 if(k===2)text+='Marks given · '+(q.score??'Pending')+'<br>Your answer · '+esc(q.v?.slice(0,450)||(!q.img?'Unanswered':'Photo below'))+'<br>'
 if(k===1||k===2)text+='<b>'+(q.t>1?'Sample':'Correct')+' answer</b> · '+esc(q.a)
 await block(text)
 if(k===2){
 for(let j=450;j<(q.v||'').length;j+=450)await block(esc(q.v.slice(j,j+450)))
 if(q.img){let a=doc.getImageProperties(q.img),factor=Math.min(165/a.width,170/a.height),h=a.height*factor;if(y+h>280)page();doc.addImage(q.img,'JPEG',13,y,a.width*factor,h);y+=h+5}
 }
 }
 return doc.output('blob')
 }finally{el.remove()}
}
