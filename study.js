const stages=['Recall','Hindi video','Concept','Practice','Quiz','Interview','Finish']
function currentStep(i){
 const pos=work(i).position
 return Number.isInteger(pos)&&pos>=0&&pos<7?pos:0
}
function guided(){return page===4&&s.guided!==false}
function launchLesson(){
 const label=s.guided===false?'Full lesson':stages[currentStep(curr())]
 return (work(curr()).started?'Resume · '+label:'Start lesson')
}
function focusBar(){
 const k=currentStep(id)
 return `<div class="row wrap"><div class=flex>${btn(icon(8)+' Focus mode','switchMode(true)',guided()?'primary':'light')}${btn('Full lesson','switchMode(false)',guided()?'light':'primary')}</div>${btn('Dashboard','go(0)','link')}</div>
 ${guided()?`<div class="studyBanner space"><div class="row wrap"><span class=over>Day ${id+1} · Step ${k+1} of 7</span><button class=focusTime onclick="timer()" id=studyClock></button></div><h1>${esc(days[id].name)}</h1><div class=stageTrack>${stages.map((t,n)=>`<button class="${n===k?'here':''}" aria-label="Step ${n+1} ${t}" ${n===k?'aria-current=step':''} onclick="positionAt(${n})">${n+1}</button>`).join('')}</div><div class=row><b>${stages[k]}</b><small>${steps(id).filter(Boolean).length}/3 goals · ${xp()} XP</small></div></div>`:''}`
}
function switchMode(on){
 s.guided=on;save();layoutLesson()
 window.scrollTo(0,0)
}
function positionAt(k){
 if(!Number.isInteger(k)||k<0||k>6)return
 work(id).position=k;save();layoutLesson()
 window.scrollTo(0,0)
}
function layoutLesson(){
 if(page!==4)return
 const on=guided(),k=currentStep(id)
 main.classList.toggle('guided',on)
 $('#focusTop').innerHTML=focusBar()
 const sections=['#part1','.clip','#part2','#part3','#part4','#part5','#part6']
 sections.forEach((q,n)=>{$(q).hidden=on&&n!==k})
 const bottom=$('#focusBottom')
 bottom.hidden=!on
 if(!on)return
 if(k===6)$('#reviewGoals').innerHTML=`<h2>Lesson check</h2><p>Complete all three goals to mark this lesson done. Switch topics anytime.</p>${steps(id).map((done,j)=>`<button class=item onclick="positionAt(${j+3})">${check(done)}<span>${stages[j+3]}</span><small>${done?'Done':'Continue'}</small></button>`).join('')}<br>`
 bottom.innerHTML=`<div class="row wrap">${k?btn('Previous','positionAt('+(k-1)+')'):btn('Save & exit','go(0)')}${k<6?btn((k===1?'Continue':'Next')+' · '+stages[k+1],'positionAt('+(k+1)+')','primary'):btn('Save & exit','go(0)')}</div><p class=gap><small>Resume at ${stages[k]} · ${k===1?'Video is optional.':'Your place is saved in this browser.'}</small></p>`
 updateStudyClock()
}
function updateStudyClock(){
 const el=$('#studyClock');if(!el)return
 const v=remain()
 el.textContent=(s.end?'Pause':v===s.minutes*60?'Start':v?'Resume':'Restart')+' · '+pad(Math.floor(v/60))+':'+pad(v%60)
}
function storeQuiz(e){
 if(!e.target.matches('#part4 input[type=radio]'))return
 const w=work(id);w.answers??={}
 w.answers[e.target.name]=e.target.nextSibling.textContent.trim();save()
}
function restoreQuiz(){
 const w=work(id)
 for(const input of document.querySelectorAll('#part4 input[type=radio]'))input.checked=w.answers?.[input.name]===input.nextSibling.textContent.trim()
}
function logQuiz(i,n){
 let w=work(i),today=localDay()
 if(!Array.isArray(w.attempts))w.attempts=[]
 let day=w.attempts.find(x=>x?.day===today)
 if(!day)w.attempts.push({day:today,first:n,best:n})
 else day.best=Math.max(+day.best||0,n)
}
function studyStats(today=localDay()){
 const counts=Array(14).fill(0),scores=[]
 for(const [k,w] of Object.entries(s.work)){
 let j=w.finishedDay-today+13
 if(completed(+k)&&Number.isInteger(w.finishedDay)&&j>=0&&j<14)counts[j]++
 if(Array.isArray(w.attempts))for(let a of w.attempts)if(a?.day>today-7&&a.day<=today&&Number.isFinite(a.first))scores.push(a)
 }
 const sum=a=>a.reduce((n,x)=>n+x,0),avg=key=>Math.round(sum(scores.map(a=>+a[key]||0))/scores.length)
 return {before:sum(counts.slice(0,7)),now:sum(counts.slice(7)),counts:counts.slice(7),first:scores.length?avg('first'):null,best:scores.length?avg('best'):null}
}
function progressReview(){
 const {now,before,counts,first,best}=studyStats(),today=localDay()
 const weak=new Map()
 for(let [key,m] of mistakes()){
 const i=key.startsWith('d')?Number(key.slice(1)):Number(m.day)-1
 if(!days[i])continue
 weak.set(i,(weak.get(i)||0)+(+m.count||1))
 }
 const list=[...weak].sort((a,b)=>b[1]-a[1])
 pop('Your last 7 days',`<div class="note"><div class=row><strong>${now} lessons</strong><span>Previous 7 days · ${before}</span></div>
 <div class=chart>${counts.map((v,k)=>`<div><b>${v}</b><span style="height:${Math.max(3,v/Math.max(...counts,1)*66)}px"></span><small>${stamp(today-6+k).split(' ')[0]}</small></div>`).join('')}</div><small>${stamp(today-6)} – ${stamp(today)}</small></div>
 <h3>Quiz scores</h3><p>${first===null?'Submit a quiz to start tracking.':'First try · '+first+'% &nbsp; Best · '+best+'%'}</p><small>Average of each lesson’s first and best score per day, from this update onward.</small>
 <h3 class=space>What to revise</h3>${list.length?'<p>Open mistakes, most missed first.</p>'+list.map(([i,n])=>`<button class=item onclick="modal.close();go(4,${i});jump(2)"><small>Day ${i+1}</small><span>${esc(days[i].name)}</span><small>${n} missed</small></button>`).join('')+btn('Retry mistakes','retryOne()','primary gap'):'<p>No open mistakes.</p>'}
 ${due().length?btn('Review due · '+due().length,'recall()','light gap'):''}
 <p class=gap><small>Only dated lessons are counted. Earlier activity may be incomplete.</small></p>`)
}
