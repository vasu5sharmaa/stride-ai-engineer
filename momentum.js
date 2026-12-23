// Daily activity uses the learner's calendar day, including local daylight-saving changes.
function localDay(d=new Date()){
 return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)
}
function historyDays(){return Array.isArray(s.activeDays)?[...new Set(s.activeDays.filter(Number.isInteger))].sort((a,b)=>a-b):[]}
function streak(today=localDay()){
 const dates=historyDays().filter(x=>x<=today)
 let best=0,count=0,prev
 for(const date of dates){count=date===prev+1?count+1:1;best=Math.max(best,count);prev=date}
 return {current:prev>=today-1?count:0,best,active:prev===today}
}
function steps(i){
 const w=work(i),done=completed(i)
 return [done||!!(w.code.trim()&&w.practice?.[0]&&w.practice?.[1]&&w.practice.filter(Boolean).length>=4&&(i>=25||w.tested||w.external)),done||w.score>=80,done||!!(w.speech.trim()&&w.talk?.filter(Boolean).length>=4)]
}
function xp(){
 const partial=days.reduce((n,{i})=>{const w=s.work[i];return n+(completed(i)?0:(w?.practiceAward?30:0)+(w?.score>=80?30:0))},0)
 return 100*s.next+partial+15*(Array.isArray(s.challengeDays)?new Set(s.challengeDays.filter(Number.isInteger)).size:0)
}
function recordDay(){
 s.activeDays=[...new Set([...historyDays(),localDay()])]
}
function toast(msg){
 let el=$('#rewardToast');if(!el)return
 el.textContent=msg;el.hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.hidden=true,3400)
}
function syncSteps(i){
 if(page!==4||i!==id)return
 let w=work(i)
 if(!completed(i)&&steps(i)[0]&&!w.practiceAward){
 w.practiceAward=true;recordDay();save();toast('Practice complete · +30 XP')
 }
 let el=$('#stepStrip');if(el)el.innerHTML=stepStrip(i);if(guided()&&$('#focusTop small'))$('#focusTop small').textContent=steps(i).filter(Boolean).length+'/3 goals · '+xp()+' XP'
}
function stepStrip(i){
 const flags=steps(i),n=flags.filter(Boolean).length
 return `<div class="row wrap"><b>${completed(i)?'Completed':n===3?'Ready to finish':n+' of 3 goals'}</b><span class=tag>${xp()} XP</span></div><div class=ladder>${['Practice','Quiz','Interview'].map((l,k)=>btn((flags[k]?'✓ ':'')+l,'jump('+(k+3)+')',flags[k]?'reached':'')).join('')}</div>${n===3&&!completed(i)?btn(s.next===days.length-1?'Finish program':'Complete lesson','finish()','primary gap'):''}`
}
function nextStep(i){
 const k=steps(i).indexOf(false)
 if(completed(i))return ['Review lesson',2]
 if(k===-1)return ['Finish lesson',6]
 if(k===0&&!work(i).code.trim()&&!work(i).notes.trim()&&!work(i).watched)return ['Start with the concept',2]
 return [['Continue practice',3],['Take the quiz',4],['Practise your answer',5]][k]
}
function resumeStep(){const n=nextStep(curr())[1];if(page!==4)go(4);jump(n)}
function wonToday(){return Array.isArray(s.challengeDays)&&s.challengeDays.includes(localDay())}
function rankName(n){return ['First steps','Code builder','Problem solver','Model builder','AI practitioner','Final stretch'][Math.min(5,Math.floor(n/8))]}
function emblem(){return '<svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="#7b4a12" stroke-width="2.5" stroke-linejoin="round"><path d="M13 11H5q0 17 13 16M35 11h8q0 17-13 16M24 30v9m-10 3h20"/><path d="M12 6h24v9q0 15-12 17-12-2-12-17z" fill="#ffce65"/><path fill="white" stroke="none" d="M24 10l2.4 5 5.6.8-4 4 1 5.4-5-2.6-5 2.6 1-5.4-4-4 5.6-.8z"/></svg>'}
function momentum(){
 const x=xp(),level=Math.floor(x/500),info=streak(),today=localDay(),active=historyDays(),recent=active.filter(v=>v<=today&&v>today-7).length
 const week=Array.from({length:7},(_,k)=>{let n=today-6+k,d=new Date(n*86400000).toLocaleDateString('en-IN',{day:'numeric',month:'short',timeZone:'UTC'});return `<span title="${d}" aria-label="${d} ${active.includes(n)?'active':'no activity'}" class="${active.includes(n)?'lit':''}">${active.includes(n)?'✓':new Date(n*86400000).toLocaleDateString('en-IN',{weekday:'short',timeZone:'UTC'}).slice(0,2)}</span>`}).join('')
 return `<section class=momentum><div><div class=flex><button class=trophy aria-label="Open rewards" onclick="rewards()">${emblem()}</button><div><b>Level ${level+1} · ${rankName(level)}</b><div><small>${x} XP earned</small></div></div></div>${bar(x%500,500)}${btn('Rewards · '+(500-x%500)+' XP to next level','rewards()','link')}</div>
 <div><div class=row><b>${info.current} day streak</b><small>Best ${info.best}</small></div><div class=seven>${week}</div><small>${recent} of last 7 days · ${info.active?'Today counts':'Start small today'}</small></div>
 <div><b>${wonToday()?'Daily challenge complete':'Got two minutes?'}</b><p>${wonToday()?'15 XP earned today.':'3 questions · Earn 15 XP'}</p>${btn(wonToday()?nextStep(curr())[0]:'Quick challenge',wonToday()?'resumeStep()':'startQuick()','primary gap')}</div>${weekCard()}</section>`
}
function rewards(){
 const p=phases[days[curr()].p],left=p.list.length-phaseCount(p)
 const badges=[['First lesson',s.next,1],['Three days in a row',streak().best,3],['Seven days in a row',streak().best,7],['Python graduate',phaseCount(phases[0]),25],['Halfway there',s.next,93],['AI program complete',s.next,186]]
 pop('Your achievements',`<div class="flex gap">${emblem()}<h2>${xp()} XP · ${s.next} lessons</h2></div><p>${left?left+' lessons left in '+p.name:'Current phase complete.'}</p>${palette()}${badges.map(([label,n,total])=>`<div class=item>${check(n>=total)}<span>${label}</span><small>${Math.min(n,total)}/${total}</small></div>`).join('')}<details><summary>How points and streaks work</summary><p>Practice +30, qualifying quiz +30, finish after interview +40. Each counts once per lesson. Completed lessons already count for 100 XP each. Every 500 XP adds a level.</p><p>Earn XP or complete a scheduled review to count today. The daily challenge gives 15 XP once per local day. Streak history starts with this update. Missing a day resets the streak, but you keep your XP, highest streak and lessons.</p></details>`)
}
let quick
function startQuick(){
 if(wonToday()){resumeStep();return}
 quick={index:0,day:localDay(),items:challengeSet(curr())}
 quickView()
}
function quickView(){
 const {items,index}=quick,q=items[index]
 pop('Quick challenge',`<div class="row gap"><b>Question ${index+1} of 3</b><small>+15 XP for all three</small></div>${bar(index,3)}<pre>${esc(q.q.replaceAll('~','\n'))}</pre><div class="stack picks">${q.choices.map((x,j)=>btn(esc(x),'answerQuick('+j+',this)')).join('')}</div><div id=quickResult aria-live=polite></div><small class="quickHint">Retry as often as needed. This warm-up doesn’t replace your lesson quiz.</small>`)
}
function answerQuick(j,b){
 const item=quick.items[quick.index],el=$('#quickResult')
 if(quick.day!==localDay()){startQuick();return}
 if(item.choices[j]!==item.a){b.disabled=true;el.innerHTML='<div class=note>Try again · '+esc(item.hint)+'</div>';return}
 document.querySelectorAll('.picks button').forEach(x=>x.disabled=true)
 b.classList.add('correct');quick.index++
 if(quick.index<3){el.innerHTML='<div class=note>✓ Correct. '+esc(item.hint)+'</div>'+btn('Next question','quickView()','primary');return}
 if(!wonToday()){s.challengeDays=[...(Array.isArray(s.challengeDays)?s.challengeDays:[]),localDay()];recordDay();save()}
 draw()
 pop('3 out of 3 · +15 XP',`<div class=win>${emblem()}<h2>Shabash!</h2><p>Warm-up ho gaya. Ab ${esc(days[curr()].name)} pe focus karte hain.</p></div>${btn(nextStep(curr())[0],'modal.close();resumeStep()','primary wide gap')}${btn('Back to dashboard','modal.close()','light wide gap')}`)
}
function celebrate(i){
 const phase=phases[days[i].p],complete=s.next===days.length,phaseDone=phaseCount(phase)===phase.list.length
 pop(complete?'186 lessons complete!':phaseDone?'Phase complete!':'Lesson '+(i+1)+' complete!',`<div class=win>${emblem()}<h2>${esc(phaseDone?phase.name:days[i].name)}</h2><p>+40 XP · 100 XP for this lesson</p><p>Best quiz ${work(i).score}% · ${streak().current} day streak</p>${bar(phaseCount(phase),phase.list.length)}<b>${phaseCount(phase)} of ${phase.list.length} lessons in this phase</b></div>${weeklyWin()}${unlockCard()}${complete?btn('View achievements','rewards()','primary wide gap'):'<p>Up next · '+esc(days[curr()].name)+'</p>'+btn('Start next lesson','modal.close();go(4)','primary wide gap')}${btn('Take a break','modal.close()','light wide gap')}`)
}
