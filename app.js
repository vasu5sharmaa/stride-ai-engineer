const phases=[],days=[],key='stride-ai-engineer-v1', $=q=>document.querySelector(q), main=$('main'), modal=$('dialog'), esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'), pad=x=>String(x).padStart(2,'0')
for(let line of course.split('\n')){
 if(line.startsWith('#')){phases.push({name:line.slice(1),first:days.length,list:[]});continue}
 const [names,concept,q,a,task]=line.split('|')
 for(let name of names.split(';')){
 let p=phases.length-1,i=days.length,c=cards.find(x=>x[0]==name)
 days.push({i,p,name,concept,q:c?.[1]||q,a:c?.[2]||a,example:q,answer:a,task});phases[p].list.push(i)
 }}
const paths=['M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z','M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16 M15 5v16','M4 3h16v18H4z M8 8h8 M8 12h8 M8 16h5','M3 7h18v13H3z M8 7V4h8v3 M3 11q9 5 18 0 M12 12v3','M4 5h6q2 0 2 2 0-2 2-2h6v14h-6l-2 1-2-1H4z M12 7v13','M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16','M5 12l5 5L20 6','M4 10a8 8 0 1 1 1 7 M4 4v6h6','M6 4l13 8-13 8z','M3 6h18v13H3z M7 3v6 M17 3v6 M3 11h18','M6 18v-3a7 7 0 1 1 12 0v3 M9 21h6 M9 14h6','M4 5h16v12H9l-5 4z','M12 3v18 M3 12h18','M5 5l14 14M19 5L5 19','M8 5v14M16 5v14','M6 10V7a6 6 0 0 1 12 0v3M4 10h16v11H4z']
function icon(n,w=19){return `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="${paths[n]}"/></svg>`}
let s={next:0,work:{},jobs:[],hours:4,minutes:25,left:1500,end:0},page=0,id=0
function warn(){$('#warning').textContent='Browser storage unavailable. Export a backup before closing.'}
try{Object.assign(s,JSON.parse(localStorage.getItem(key))||{})}catch{warn()}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{warn()}}
function completed(i){return !!days[i]&&(i<s.legacyCount||s.work[i]?.complete===true)}
function phaseCount(p){return p.list.filter(completed).length}
function normalize(){
 if(!Number.isInteger(s.legacyCount))s.legacyCount=s.next
 s.next=days.filter(d=>completed(d.i)).length
 if(!Number.isInteger(s.current)||!days[s.current])s.current=days.find(d=>!completed(d.i))?.i??days.length-1
}
normalize()
const work=i=>s.work[i]??={checks:[],notes:'',code:'',speech:'',score:0},curr=()=>s.current,btn=(t,f,c='light')=>`<button class="${c}" onclick="${f}">${t}</button>`,bar=(v,n)=>`<div class=bar><div style="width:${100*v/n}%"></div></div>`,head=(t,d)=>`<h1>${t}</h1><p>${d}</p>`,badge=(i,c=0)=>`<div class="ic c${c}">${icon(i,21)}</div>`,check=v=>`<div class="circle ${v?'done':''}">${v?icon(6,15):''}</div>`
function go(n,i=curr()){if(worker)stopLab();if(n===4){s.current=i;save()}page=n;id=i;draw();window.scrollTo(0,0)}
function draw(){
 main.classList.remove("guided")
 applyTheme();if(!Number.isInteger(s.paceStart)){s.paceStart=localDay();save()}
 $('nav').innerHTML=['Today','Roadmap','Notebook','Jobs'].map((t,i)=>btn(icon(i)+t,'go('+i+')',page==i||page==4&&i==0?'active':'')).join('')
 main.innerHTML=[home,mapView,book,jobs,lesson][page]();if(page===4){layoutLesson();restoreQuiz();$("#part4").onchange=storeQuiz}tick();if(!page)landscape();if($('#experimentResult')){let c=days[id].p<7;experimentResult(c?50:2,c)}
}
function landscape(){
 let el=$('canvas');if(!el)return
 let w=el.clientWidth,h=el.clientHeight;el.width=w*2;el.height=h*2
 let c=el.getContext('2d');c.scale(2,2)
 let g=c.createRadialGradient(w*.8,h*.5,0,w*.8,h*.5,w*.52);g.addColorStop(0,'#276b53');g.addColorStop(1,'#0b372f');c.fillStyle=g;c.fillRect(0,0,w,h)
 for(let i=0;i<82;i++){c.fillStyle='#c0ffcc77';c.fillRect(w*(.47+.53*Math.abs(Math.sin(i*33))),h*(.03+.7*Math.abs(Math.sin(i*72))),1.6,1.6)}
 c.fillStyle='#c4f9a6';c.beginPath();c.arc(w*.812,h*.36,Math.min(w*.097,h*.21),0,7);c.fill()
 for(let j=0;j<4;j++){
 let y=x=>h*(.74+j*.118-(.36-j*.045)*Math.exp(-(((x-.78-j*.049)/.14)**2))+.05*Math.sin(x*18+j*2)+.015*Math.cos(x*42+j))
 c.beginPath();c.moveTo(0,h);for(let x=0;x<=1.01;x+=.002)c.lineTo(w*x,y(x));c.lineTo(w,h);c.fillStyle=['#468d69','#24694f','#124d40','#0d392f'][j];c.fill()
 for(let k=0;k<42;k++){c.beginPath();for(let x=0;x<=1.01;x+=.004)c.lineTo(w*x,y(x)+k*5+Math.sin(x*12+k*.1)*k*.75);c.strokeStyle=['#b9ffacaa','#97ef9e99','#75df9e99','#68ce9299'][j];c.lineWidth=.75;c.stroke()}
 }
 let fade=c.createLinearGradient(0,0,w,0);fade.addColorStop(0,'#0b372f');fade.addColorStop(.39,'#0b372f');fade.addColorStop(.73,'#0b372f00');c.fillStyle=fade;c.fillRect(0,0,w,h)
}
window.onresize=landscape
const tasks=['Job applications','Revision & recall','Learn the concept','Code independently','Practice & quiz','Interview practice']
function routine(i){let a=work(i).checks;return `<section class=card><div class=row><h2>Study routine</h2><small>${a.filter(Boolean).length} of 6 done</small></div>${tasks.map((t,k)=>`<div class=item>${badge([3,7,4,5,2,11][k],k)}<span><button onclick="${k?'go(4,'+i+');jump('+k+')':'go(3)'}">${t}</button></span><small>${fixMinutes(k)} min</small><button aria-label="Toggle ${t}" onclick="toggle(${i},${k})">${check(a[k])}</button></div>`).join('')}</section>`}
function toggle(i,k){let a=work(i).checks;a[k]=!a[k];save();draw()}
function home(){
 let i=curr(),d=days[i],p=phases[d.p],v=phaseCount(p),finished=s.next==days.length
 return `<div class=row><div>${head(finished?'Program complete!':s.next?'Welcome back!':'Welcome!', 'AI Engineer Program &nbsp; · &nbsp; Day '+(i+1)+' of '+days.length)}</div><small class="flex date">${icon(9)} ${new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})}</small></div>
 ${momentum()}<div class=grid><section class=hero><canvas></canvas><div class=over>${icon(5,23)} Phase ${pad(d.p+1)} &nbsp; / &nbsp; ${p.name}</div><h1>${esc(d.name)}</h1><p>${i===0?'Learn how Python stores values and tell strings, numbers and booleans apart.':'Study the concept, practise independently and explain it in your own words.'}</p>${btn(icon(8)+(finished?'Review lesson':launchLesson()),'go(4)','mint')}</section>
 <section class="card clock"><div class=row><h2>Focus timer</h2>${btn(s.minutes+' min','settings()','tag')}</div><div class=dial><div><b id=time></b><small id=status></small></div></div><div class=act>${btn('Start','timer()','primary').replace('<button','<button id=play')}<button aria-label="Reset timer" class=light onclick="reset()">${icon(7,21)}</button></div></section>
 <div class=stack>${routine(i)}${toolkit()}</div><div class=stack>${reviewCard()}${videoBox(i)}<section class=card><div class=row><h2>Course progress</h2>${btn('Roadmap','go(1)','link')}</div><div class="row space"><b class=big>${+(s.next/days.length*100).toFixed(1)}%</b><small>${s.next} / ${days.length} lessons</small></div>${bar(s.next,days.length)}<div class="row space"><b>${p.name}</b><small>${v}/${p.list.length}</small></div>${bar(v,p.list.length)}</section><section class=card><div class=row><h2>Applications</h2>${btn('+ Add job','editJob()','link')}</div><p>${s.jobs.length} tracked &nbsp; · &nbsp; ${s.jobs.filter(j=>j.status=='Interview').length} interviews</p>${btn('Open job tracker','go(3)','light gap')}</section></div></div>`}
function remain(){return s.end?Math.max(0,Math.ceil((s.end-Date.now())/1000)):s.left}
function tick(){let v=remain();if(s.end&&!v){s.end=0;s.left=0;save();if(!modal.open)pop('Focus session complete','<p>Take a short break. Resume when you’re ready.</p>')}
 updateStudyClock();if(!$('#time'))return
 $('#time').textContent=pad(Math.floor(v/60))+':'+pad(v%60);$('.dial').style.setProperty('--fill',100*(1-v/(s.minutes*60))+'%');$('#status').textContent=s.end?'In focus':v?'Focus session':'Complete';$('#play').innerHTML=icon(s.end?14:8)+(s.end?'Pause':v==s.minutes*60?'Start timer':v?'Resume':'Restart')}
function timer(){s.left=remain()||s.minutes*60;s.end=s.end?0:Date.now()+s.left*1000;save();tick()}
function reset(){s.end=0;s.left=s.minutes*60;save();tick()}
setInterval(tick,500)
function mapView(){return head('Roadmap','All 186 lessons open · Choose any topic, in any order')+'<input type=search aria-label="Search lessons" placeholder="Search SQL, RAG, Docker…" oninput="this.nextElementSibling.innerHTML=roadResults(this.value)"><div id=roadResults>'+roadResults()+'</div>'}
function roadResults(q=''){
 q=q.trim().toLowerCase()
 return phases.map((p,k)=>{let list=p.list.filter(i=>(p.name+' '+days[i].name+' day '+(i+1)).toLowerCase().includes(q));if(!list.length)return '';return `<details class=card ${q||days[curr()].p==k?'open':''}><summary>${pad(k+1)} &nbsp; ${p.name} &nbsp; <small>${phaseCount(p)} / ${p.list.length}</small></summary>${list.map(i=>`<button class=item onclick="go(4,${i})"><small>Day ${i+1}</small><span>${esc(days[i].name)}</span>${completed(i)?icon(6):i==curr()?'<b class=tag>Current</b>':icon(8,16)}</button>`).join('')}</details>`}).join('')||'<p>No lessons found. Try another topic.</p>'}
function jump(k){if(guided()){positionAt(k===1?0:k);return}$('#part'+k)?.scrollIntoView({behavior:'smooth'})}
function field(key,placeholder,code=false){return `<textarea aria-label="${placeholder}" class="${code?'code':''} gap" placeholder="${placeholder}" oninput="${code?'recordCode('+id+',this.value)':'work('+id+').'+key+'=this.value;save();syncSteps('+id+')'}">${esc(work(id)[key])}</textarea>`}
function book(){return head('Notebook','Your lesson notes, solutions and interview answers.')+`<input class=space placeholder="Search saved work" oninput="document.querySelectorAll('article').forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(this.value.toLowerCase()))">`+(days.filter(d=>s.work[d.i]&&['notes','code','speech'].some(k=>work(d.i)[k])).reverse().map(d=>{let w=work(d.i);return `<article class="card space"><button class=link onclick="go(4,${d.i})">Day ${d.i+1} · ${esc(d.name)}</button><p style="white-space:pre-wrap">${esc(w.notes)}</p>${w.code?'<pre>'+esc(w.code)+'</pre>':''}<p>${esc(w.speech)}</p></article>`}).join('')||`<section class="card space"><h2>No notes yet</h2><p>Write your first note inside a lesson. It saves here automatically.</p>${btn('Open lesson','go(4)','primary')}</section>`)}
const extra=[['print(type("21").__name__)','str'],['print(type(True).__name__)','bool'],['print(type(3.5).__name__)','float'],['score = 7; score = 9; print(score)','9']].map(([q,a])=>({q,a}))
function quizItems(i){let items=[days[i],...(i<25?days.slice(Math.max(0,i-4),i).reverse():phases[days[i].p].list.filter(k=>k!==i).sort((a,b)=>Math.abs(a-i)-Math.abs(b-i)).map(k=>days[k])),...extra].slice(0,5)
let scenario=capstone(i)
if(scenario)items[4]={q:scenario[0],a:scenario[1]}
return items}
function quiz(i){let scenario=capstone(i);return quizItems(i).map(({q,a},k)=>{
let alt=[...new Set([a,...(i<25?['str','int','float','bool','9','0','True','None','2','1','4','10']:[]),...days.filter(d=>d.p==days[i].p).map(d=>d.a)].filter(x=>x!=a))].sort(()=>Math.random()-.5)
if(q.includes('type(')&&q.includes('__name__'))alt=['int','str','float','bool'].filter(x=>x!==a)
else if(/^\d+$/.test(a))alt=[String(+a+1),String(+a-1),String(+a+2)]
if(scenario&&k===4)alt=scenario.slice(2,5)
const w=work(i)
w.quizOrder??={}
let options=w.quizOrder[k]
if(!Array.isArray(options)||options.length!==4||!options.includes(a)||new Set(options).size!==4){
 options=[a,...alt.slice(0,3)].sort(()=>Math.random()-.5);w.quizOrder[k]=options
}if(k===4)save()
return `<div class=space><b>${k+1}. ${k===4&&scenario?'Applied case':k?'Recall':'Today'}</b><pre>${esc(q.replaceAll('~','\n'))}</pre>${options.map((x,j)=>`<label><input type=radio name=q${k} required value="${x==a?1:0}">${esc(x)}</label>`).join('')}</div>`}).join('')}
const rubrics={practice:['I wrote the solution without copying.','I ran or verified my work independently.','I checked the expected result.','I tested an edge case.','I can explain each step.'],talk:['I gave a clear definition.','I explained how it works.','I used a real example.','I identified a limitation.','I answered without reading notes.']}
function rubric(k){return rubrics[k].map((t,j)=>`<label><input type=checkbox ${work(id)[k]?.[j]?'checked':''} onchange="rate('${k}',${j},this.checked)">${t}</label>`).join('')+`<b class=link id=${k}>${rating(k)}% self-check</b>`}
function rating(k){return (work(id)[k]||[]).filter(Boolean).length*20}
function rate(k,j,v){(work(id)[k]??=[])[j]=v;save();syncSteps(id);$('#'+k).textContent=rating(k)+'% self-check'}
function lesson(){
 let d=days[id],w=work(id);w.started=true;save()
 return `<div id=focusTop></div><div id=lessonHeading class=space>${head(esc(d.name),'Day '+(id+1)+' · '+phases[d.p].name)}</div><section id=stepStrip>${stepStrip(id)}</section><div class=grid><div class=stack>
 <section class=card id=part1><div class=over>01 &nbsp; Recall</div><p>${id&&!completed(id-1)?'What do you already know about '+esc(d.name)+'?':id?'Bina notes ke explain karo — '+esc(days[id-1].name)+'. Ek example bhi do.':'Predict karo — 21 aur "21" mein kya difference hai?'}</p></section>
 ${videoBox(id)}<section class=card id=part2><div class=over>02 &nbsp; Concept</div><h2 class=gap>${esc(d.name)}</h2><p>${esc(d.concept)}</p>${!id?`<pre>name = "Aman"    # str\nage = 21           # int\ncgpa = 8.2         # float\neligible = True    # bool\nprint(name, type(age))</pre><p>= value assign karta hai. 21 + 1 ka result 22 hai, lekin "21" + "1" ka result "211" hai. Text join hota hai. "21" + 1 TypeError dega. Pehle int("21") se convert karo.</p>`:''}<h3 class=space>Try to predict the answer</h3><pre>${esc(d.example.replaceAll('~','\n'))}</pre><details><summary>Reveal answer</summary><div class=note>${esc(d.answer)}</div></details>${id>=25?'<p>Recall prompt · '+esc(d.q)+'</p><details><summary>Check your answer</summary><div class=note>'+esc(d.a)+'</div></details>':''}${field('notes','Write a note in your own words')}</section>
 <section class=card id=part3><div class=over>03 &nbsp; Independent practice</div><h2 class=gap>${esc(d.name)}</h2>${d.p===2?btn('Open SQL playground','openSQL('+(id-45)+')','primary gap'):''}${id>=25?'<p>'+esc(d.task)+'</p><p>Focus on '+esc(d.name)+' today. Write one input, expected result and edge case. Verify by hand or in your own environment.</p>':''}${id<45?lab(id):field('code','Solution or worked example',true)}${id<25?'<details><summary>Using a local editor?</summary><label><input id=external type=checkbox '+(w.external?'checked':'')+' onchange="work('+id+').external=this.checked;save();syncSteps('+id+')">I verified this solution outside Stride. Record as self-checked.</label></details>':''}${rubric('practice')}</section>
 <section class=card id=part4><div class=over>04 &nbsp; Knowledge check</div><h2 class=gap>Lesson quiz</h2><p>Score at least 4/5, including today’s question. Best passing score is saved.</p><form onsubmit="grade(event)">${quiz(id)}<button class=primary>Check answers</button></form><div id=result class=note>Best qualifying score · ${w.score}%</div>${btn('Review mistakes','retryOne()')}</section>
 <section class=card id=part5><div class=over>05 &nbsp; Interview</div><h2 class=gap>Speak for 60 seconds</h2><p>Explain ${esc(d.name)} in English. How would you use it in a project? What could go wrong?</p>${field('speech','Summarize your spoken answer')}<details><summary>Answer guide</summary><p>${!id?'Python names refer to objects. For example, the integer 21 supports arithmetic, while the string “21” stores text. I convert numeric input before comparing it with a cutoff and handle invalid values.':'Start with a definition. Use “'+esc(d.q.replaceAll('~',' '))+'” as a follow-up. Include '+esc(d.a)+' and justify your answer.'}</p></details>${rubric('talk')}</section>
 <section class=card id=part6><div id=reviewGoals></div>${!completed(id)?btn(s.next===days.length-1?'Finish program':'Complete lesson','finish()','primary wide'):btn('Back to today','go(0)','primary wide')}<p id=reason role=status></p></section></div>
 <div class="stack lessonSide"><section class=card><h2>Lesson checklist</h2><p>80% in each section. Independent work is required. Take extra days whenever you need.</p>${['Recall','Concept & notes','Practice','Quiz','Interview'].map((x,i)=>btn(pad(i+1)+' &nbsp; '+x,'jump('+(i+1)+')','item')).join('')}</section>${experiment(id)}</div></div><div id=focusBottom></div>`}
function grade(e){e.preventDefault();let f=e.target,r=[...new FormData(f).values()],n=r.filter(x=>x=='1').length*20,w=work(id)
logQuiz(id,n);trackMistakes(id,r,f);f.querySelectorAll('input').forEach(x=>{let label=x.parentElement;label.querySelector('small')?.remove();label.style.color=x.value=='1'?'#067345':x.checked?'#b33120':'#64736d';if(x.checked||x.value=='1'){let note=document.createElement('small');note.textContent=x.value=='1'?'  ✓ Correct':'  ✗ Try again';label.append(note)}})
if(n>=80&&r[0]=='1'){if(w.score<80&&!completed(id)){recordDay();toast('Quiz passed · +30 XP')}w.score=Math.max(n,w.score)}save();syncSteps(id);$('#result').textContent='Score '+n+'% · '+(r[0]!='1'?'Review today’s question. ':n<80?'Try again. ':'Passed. ')+'Best qualifying score '+w.score+'%.';if(capstone(id)){let explanation=document.createElement('p');explanation.textContent='Applied case · '+capstone(id)[5];$('#result').append(explanation)}let review=r.map((v,k)=>v=='0'&&!(k===4&&capstone(id))&&quizItems(id)[k].concept?quizItems(id)[k]:null).filter(Boolean);for(const d of review){let p=document.createElement('p');p.textContent=d.name+' · '+d.concept;$('#result').append(p)}}
function finish(){let w=work(id),r=[];if(id<25&&!w.tested&&!w.external)r.push('Pass sample checks or confirm independent verification in your local editor.');if(w.score<80)r.push('Pass the quiz including question 1.');if(!w.code.trim()||!w.practice?.[0]||!w.practice?.[1]||rating('practice')<80)r.push('Add your solution and complete 4 practice checks, including the first two.');if(!w.speech.trim()||rating('talk')<80)r.push('Add your answer and complete 4 interview checks.');if(r.length){$('#reason').textContent=r.join(' ');return}if(!completed(id)){for(let j=1;j<6;j++)w.checks[j]=true;w.due=Date.now()+86400000;w.stage=0;w.finishedDay=localDay();recordDay();w.complete=true;s.next++
 s.current=[...days.slice(id+1),...days.slice(0,id)].find(d=>!completed(d.i))?.i??id
 save();let finished=id;go(0);celebrate(finished);return}go(0)}
function pop(t,html){endSQL();modal.scrollTop=0;modal.innerHTML=`<div class=row><h2>${t}</h2><button aria-label=Close onclick="modal.close()">${icon(13,22)}</button></div>`+html;if(!modal.open)modal.showModal()}
function jobs(){return `<div class="row wrap"><div>${head('Job tracker','Record applications manually and prepare for interviews.')}</div>${btn('+ Add job','editJob()','primary')}</div><div class=space>${btn('Resume day '+(curr()+1),'go(4)')} ${btn('Mock interview','mock()')} ${btn('JD practice','jd()')}</div>`+(s.jobs.map((j,i)=>`<article class="card space"><div class="row wrap"><h2>${esc(j.company)}</h2><span class=tag>${esc(j.status)}</span></div><p>${esc(j.role)} · ${esc(j.date)}</p>${j.when?'<p>Interview · '+esc(j.when.replace('T',' '))+'</p>':''}<p style="white-space:pre-wrap">${esc(j.notes)}</p><div class="flex wrap gap">${btn('Edit','editJob('+i+')')}${btn('JD practice','jd('+i+')')}${btn('Interview prep','mock('+i+')','primary')}</div></article>`).join('')||'<section class="card space"><h2>Track your first opportunity</h2><p>Add the company, role, application date, resume version and next interview.</p></section>')}
function editJob(i=-1){let j=s.jobs[i]||{}
pop(i<0?'Add job':'Edit job',`<form onsubmit="saveJob(event,${i})"><label>Company<input required pattern=".*\\S.*" name=company value="${esc(j.company)}"></label><label>Role<input required pattern=".*\\S.*" name=role value="${esc(j.role)}"></label><label>Status<select name=status>${['Saved','Applied','Assessment','Interview','Offer','Rejected','Withdrawn'].map(t=>'<option '+(t==j.status?'selected':'')+'>'+t+'</option>').join('')}</select></label><label>Tracking date<input type=date required name=date value="${esc(j.date||new Date().toLocaleDateString('sv-SE'))}"></label><label>Interview date and time<input type=datetime-local name=when value="${esc(j.when)}"></label><label>Job description<textarea name=description>${esc(j.description)}</textarea></label><label>Resume version and follow-up<textarea name=notes>${esc(j.notes)}</textarea></label><div class=row><button class=primary>Save job</button>${i>=0?'<button type=button class=danger onclick="removeJob('+i+')">Delete</button>':''}</div></form>`)}
function saveJob(e,i){e.preventDefault();let j=Object.fromEntries(new FormData(e.target));if(checkJob(i,j)&&!confirm('This company and role already exist. Save a separate entry?'))return;if(i<0)s.jobs.unshift(j);else Object.assign(s.jobs[i],j);save();modal.close();go(3)}
function removeJob(i){if(confirm('Delete this record?')){s.jobs.splice(i,1);save();modal.close();draw()}}
function mock(i){let j=s.jobs[i]||s,role=j.role||'AI Engineer Intern'
pop('Interview practice',`<p>${esc(role)} · ${esc(j.company||'General round')}</p><ol>${['Introduce yourself and connect one skill to this role.','Which requirement can you demonstrate with working code?',...matches(j.description||j.notes||'').slice(0,3).map(x=>x[3]),'How would you avoid data leakage in DeepGuard?','Which RepoMind features are implemented and which are planned?','Explain '+days[curr()].name+' with an example.'].map(q=>'<li class=gap>'+esc(q)+'</li>').join('')}</ol><textarea placeholder="Prep notes" id=prep>${esc(j.prep)}</textarea>${btn('Resume lesson','modal.close();go(4)','primary gap')}`);$('#prep').oninput=e=>{j.prep=e.target.value;save()}}
function settings(){pop('Study settings',`<form onsubmit="configure(event)"><label>Hours per day<input name=hours type=number step=1 min=1 max=12 required value="${s.hours}"></label><label>Focus session in minutes<input name=mins type=number min=1 max=120 required value="${s.minutes}"></label><button class=primary>Save settings</button></form><h3 class=space>Local backup</h3><p>Progress is stored in this browser. Export before clearing storage or switching devices. The backup includes job notes.</p>${btn('Export backup','backup()','light gap')}<label>Restore a backup<input type=file accept=".json" onchange="restore(this.files[0])"></label>`)}
function configure(e){e.preventDefault();s.hours=+e.target.hours.value;if(s.minutes!=+e.target.mins.value){s.minutes=+e.target.mins.value;reset()}save();modal.close();draw()}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,data:s})],{type:'application/json'}));a.download='Stride-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
async function restore(f){if(!f)return;try{let {version,data:d}=JSON.parse(await f.text());if(version!==1||![d.next,d.hours,d.minutes,d.left,d.end].every(Number.isSafeInteger)||d.next<0||d.next>days.length||d.hours<1||d.hours>12||d.minutes<1||d.minutes>120||!Array.isArray(d.jobs)||!d.jobs.every(j=>typeof j.company=='string'&&typeof j.role=='string'&&(!j.when||typeof j.when=='string'))||!d.work||typeof d.work!='object'||!Object.values(d.work).every(w=>Array.isArray(w.checks)&&typeof w.notes=='string'&&typeof w.code=='string'&&typeof w.speech=='string'&&Number.isInteger(w.score)&&(!w.practice||Array.isArray(w.practice))&&(!w.talk||Array.isArray(w.talk))))throw Error();if(d.misses&&typeof d.misses!='object'||d.sql&&typeof d.sql!='object')throw Error();if(confirm('Replace your current progress with this backup?')){s=d;normalize();save();modal.close();go(0)}}catch{alert('Invalid Stride backup.')}}
draw()
