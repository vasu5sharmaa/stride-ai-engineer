const drills=`
Create name (str), age (int), cgpa (float) and eligible (bool). Print their four type names in this order, separated by spaces.|type(name) is str and bool(name.strip())|Use a non-empty string for name.|type(age) is int|age must be an integer.|type(cgpa) is float|cgpa must be a float.|type(eligible) is bool|eligible must be True or False.|_output.split()==['str','int','float','bool']|Expected output is str int float bool. Try type(x).__name__.
Read 135 minutes using input(). Store whole hours in hours and the remainder in minutes.|hours==2 and type(hours) is int|Use // for whole hours.|minutes==15|Remainder should be 15.|any(isinstance(n,_ast.Call) and getattr(n.func,'id','')=='input' for n in _ast.walk(_tree))|Read input instead of hardcoding.
Read a score with input(). Set result to 'high' for 80+, 'pass' for 60–79 or 'retry' below 60.|result=='high'|80 is inclusive.|any(isinstance(n,_ast.If) for n in _ast.walk(_tree))|Use an if statement.
Read n=10 using input(). Store the sum of positive even numbers through n in total.|total==30|2 + 4 + 6 + 8 + 10 = 30.|any(isinstance(n,(_ast.For,_ast.While)) for n in _ast.walk(_tree))|Use a loop.
Print a left-aligned triangle with 4 rows of stars using nested loops.|_output.splitlines()==['*','**','***','****']|Each row gains one star.|sum(isinstance(n,(_ast.For,_ast.While)) for n in _ast.walk(_tree))>=2|Use two loops.
Read 'Never odd or even' with input(). Remove spaces, lowercase into clean and set palindrome to a boolean.|clean=='neveroddoreven'|Check case and spaces.|palindrome is True|Compare with the reverse.
Read integer marks on separate lines until q. Print only the mean.|float(_output)==75|For 60, 90, q the mean is 75.|any(isinstance(n,_ast.While) for n in _ast.walk(_tree))|Use a while loop.
Given values = [3,1,3,2,1], create a new list unique in first-seen order.|unique==[3,1,2]|Keep first occurrence order.|values==[3,1,3,2,1]|Preserve the input.
Use tuples a = ('SQL','AI') and b = ('AI','ML'). Store their shared skills in common as a set.|type(a) is tuple and type(b) is tuple|Both inputs must be tuples.|common=={'AI'}|Use set intersection.
Count words in 'ml ai ml' into a dictionary named counts.|counts=={'ml':2,'ai':1}|One entry per distinct word.|any(isinstance(n,_ast.For) for n in _ast.walk(_tree))|Use a for loop.
Create lengths from ['AI','','Python'] using a dictionary comprehension. Skip empty strings.|lengths=={'AI':2,'Python':6}|Keep only non-empty words.|any(isinstance(n,_ast.DictComp) for n in _ast.walk(_tree))|Use a dict comprehension.
Define percent(score, total=100). Return None for a zero total.|percent(70)==70|Check default argument.|percent(3,4)==75|Return percentage, not a fraction.|percent(5,0) is None|Handle zero totals.
Write even_squares(xs) using map and filter. Return the sum of squared even values.|even_squares([1,2,4])==20|Skip odd numbers.|even_squares([])==0|Empty input gives zero.|{'map','filter'}.issubset({n.id for n in _ast.walk(_tree) if isinstance(n,_ast.Name)})|Use both map and filter.
Write find(book, name). Return a phone number or None if missing. Do not modify book.|find({'Ana':'123'},'Ana')=='123'|Return existing number.|find({},'Ana') is None|Handle a missing entry.
Write recursive digit_sum(n) for nonnegative integers.|digit_sum(1234)==10|Sum all digits.|digit_sum(0)==0|Check base case.|digit_sum(9001)==10|Keep internal zeroes.
Import math and define root(n) returning the integer floor of the square root.|root(30)==5|Round down.|root(81)==9|Check exact square.|math.isqrt(0)==0|Import math.
Write pack(jobs) returning JSON text, then unpack(text) returning the records.|unpack(pack([{'role':'ML'}]))==[{'role':'ML'}]|Check round trip.|__import__('json').loads(pack([]))==[]|Return valid JSON.
Define safe_int(text). Return None when text is not an integer.|safe_int('15')==15|Convert valid text.|safe_int('oops') is None|Catch ValueError.|safe_int('-2')==-2|Accept negative numbers.
Define Job(role) with role and status fields. Start at 'Saved'. update(status) should change status.|Job('AI').role=='AI'|Keep the role.|Job('ML').status=='Saved'|Initialize status.|(lambda j:(j.update('Applied'),j.status)[1])(Job('AI'))=='Applied'|Update the same instance.
Define Model.predict(self) returning 0 and PositiveModel inheriting Model and predicting 1.|issubclass(PositiveModel,Model)|Inherit from Model.|Model().predict()==0 and PositiveModel().predict()==1|Override predict.
Define Score(value) with a read-only value property. Raise ValueError outside 0–100.|Score(0).value==0 and Score(100).value==100|Include both boundaries.|isinstance(Score.value,property) and Score.value.fset is None|Use a read-only property.
Write a generator squares(n) yielding squares of 0 through n-1.|list(squares(4))==[0,1,4,9]|Stop before n.|list(squares(0))==[]|Handle zero.|__import__('inspect').isgeneratorfunction(squares)|Use yield.
Write a decorator twice that returns twice the numeric result of the original function.|twice(lambda x:x+1)(2)==6|Double the result.|twice(lambda:7)()==14|Support no arguments.
Build a tracker core. add(jobs,role) appends a saved record, and dump(jobs) returns JSON.|(lambda xs:(add(xs,'AI'),xs)[1])([])==[{'role':'AI','status':'Saved'}]|Append a role and status dictionary.|__import__('json').loads(dump([{'role':'AI'}]))==[{'role':'AI'}]|Preserve records in JSON.
Write append_job(role,jobs=None). Return a fresh list when omitted, otherwise append to the given list.|append_job('AI')==['AI'] and append_job('ML')==['ML']|Avoid shared defaults.|append_job('ML',['AI'])==['AI','ML']|Keep existing entries.
`.trim().split('\n').map(line=>{const [title,...raw]=line.split('|'),tests=[];while(raw.length)tests.push(raw.splice(0,2));return {title,tests}})
const inputs=['','135','80','10','','Never odd or even','60\n90\nq']
let worker,kill,activeRun=0
function stopLab(message='Stopped. Your code is saved.'){
 activeRun++;clearTimeout(kill);worker?.terminate();worker=null
 let out=$('#output');if(out){out.textContent=message;$('#run').disabled=false;$('#stop').disabled=true}
}
function runLab(){
 const i=id, code=work(i).code,output=$('#output'),token=++activeRun
 if(!code.trim()){output.textContent='Write some Python first.';return}
 $('#run').disabled=true;$('#stop').disabled=false
 output.textContent='Starting Python… First load downloads about 14 MB.'
 const fail=()=>stopLab('Python could not start. Check your connection or use your own editor.')
 try{worker??=new Worker('runner.js')}catch{return fail()}
 worker.onerror=fail
 kill=setTimeout(fail,60000)
 worker.onmessage=({data:r})=>{
 if(token!==activeRun||page!==4||id!==i)return
 clearTimeout(kill)
 if(r.ready){output.textContent='Running…';kill=setTimeout(()=>stopLab('Stopped after 6 seconds. Check your loop or reduce the input.'),6000);return}
 $('#run').disabled=false;$('#stop').disabled=true
 const checks=r.checks||[],passed=checks.filter(x=>x[1]).length
 output.textContent=[r.stdout||(!r.error?'No printed output.':''),r.error,checks.length?passed+' / '+checks.length+' checks passed':'',...checks.map(([label,ok,err])=>(ok?'✓ ':'✗ ')+label+(err?' — '+err:''))].filter(Boolean).join('\n')
 if(code===work(i).code&&drills[i]){work(i).tested=!r.error&&checks.length===drills[i].tests.length&&passed===checks.length;save();syncSteps(i);$('#testState').textContent=work(i).tested?'Sample checks passed':'Review your solution'}
 }
 worker.postMessage({code,stdin:($('#stdin').value+'\n'),tests:drills[i]?.tests||[]})
}
function lab(i){return `<div class="row wrap gap"><b>Python lab</b><small id=testState>${work(i).tested?'Sample checks passed':'Browser runtime'}</small></div>
<p>${esc(drills[i]?.title||'Use Python to explore this exercise. Only the standard library is installed.')}</p>
${field('code','Write Python here',true)}
<details ${inputs[i]?'open':''}><summary>Standard input</summary><textarea id=stdin aria-label="Standard input" style="min-height:52px">${esc(inputs[i])}</textarea><small>One line per input(). Sample checks expect the original input.</small></details>
<div class="flex gap"><button id=run class=primary onclick="runLab()">${icon(8)} Run Python</button><button id=stop class=light disabled onclick="stopLab()">Stop</button></div>
<pre role=status id=output>Output appears here.</pre><small>Run only your own code. Files are temporary. The first run needs about 14 MB. Sample checks cover specific cases, so test another input too.</small>`}
function experiment(i){
 const p=days[i].p
 if(![5,6,7,8].includes(p))return ''
 let classification=p<7
 return `<section class="card experiment"><div class=over>Project lab · Illustrative data</div><h2 class=gap>${classification?'DeepGuard · Decision threshold':'RepoMind · Retrieval depth'}</h2>
 <p>${classification?'8 images, 4 actual fakes. A score at or above the cutoff flags an image. Try 0.30, then 0.80. Which setting misses fewer fakes?':'5 ranked chunks, 3 relevant to the question. Retrieve more chunks and compare precision with recall.'}</p>
 <label>${classification?'Threshold':'Top k'}<input type=range min=${classification?0:1} max=${classification?100:5} value=${classification?50:2} oninput="experimentResult(this.value,${classification})"></label>
 <div id=experimentResult aria-live=polite></div><details><summary>How to interpret this</summary><p>Precision = TP / (TP + FP). Recall = TP / (TP + FN). ${classification?'Cutoff badhane se false alarms kam ho sakte hain, par kuch fakes miss bhi ho sakte hain. Choose the threshold on validation data and evaluate once on a held-out test set.':'k badhane se more useful evidence mil sakta hai, lekin irrelevant chunks context consume karte hain. Check multiple queries before tuning k.'}</p></details></section>`
}
function experimentResult(n,c){
 let data=c?[[.94,1],[.85,0],[.72,1],[.64,1],[.42,0],[.36,1],[.23,0],[.1,0]]:[[1,1],[2,0],[3,1],[4,0],[5,1]]
 let tp=0,fp=0,fn=0,rows=data.map(([v,y])=>{let yes=c?v>=n/100:v<=+n;if(yes)y?tp++:fp++;else if(y)fn++;return '<div class="row sample"><span>'+(c?v.toFixed(2):'Rank '+v)+'</span><span>'+(c?y?'Fake':'Real':y?'Relevant':'Other')+'</span><b class="'+(yes!=!!y?'danger':'link')+'">'+(yes?y?'TP':'FP':y?'FN':'TN')+'</b></div>'}).join('')
 let pct=(a,b)=>b?Math.round(a/b*100)+'%':'Undefined'
 $('#experimentResult').innerHTML='<strong>'+(c?'Cutoff '+(n/100).toFixed(2):'Top '+n)+'</strong><div class="note row wrap"><b>Precision '+pct(tp,tp+fp)+'</b><b>Recall '+pct(tp,tp+fn)+'</b></div>'+rows
}
function challenges(i){
 let w=work(i)
 return `<div class="note"><b>Active recall</b><p>${esc(days[i].q.replaceAll('~','\n'))}</p><details><summary>Think first, then reveal</summary><b>${esc(days[i].a)}</b></details></div>`
}
function due(){return days.filter(d=>completed(d.i)&&(s.work[d.i]?.due??0)<=Date.now())}
function reviewCard(){
 let a=due()
 return a.length?`<section class=card><div class=over>Spaced review</div><h2 class=gap>${a.length} topic${a.length>1?'s':''} due</h2><p>${esc(a[0].name)}</p>${btn('Review one topic','recall()','primary gap')}</section>`:''
}
function recall(){let d=due()[0];if(!d)return
 pop('Day '+(d.i+1)+' · '+esc(d.name),`<pre>${esc(d.q.replaceAll('~','\n'))}</pre><details><summary>Reveal answer</summary><div class=note>${esc(d.a)}</div><p>${esc(d.concept)}</p><div class="flex gap wrap">${btn('Review tomorrow','remember('+d.i+',false)')}${btn('Remembered','remember('+d.i+',true)','primary')}</div></details>`)}
function remember(i,ok){let w=work(i);w.stage=ok?Math.min(4,(Number(w.stage)||0)+1):0;w.due=Date.now()+86400000*[1,3,7,14,30][w.stage];recordDay();save();modal.close();draw()}
function recordCode(i,value){const w=work(i);w.code=value;w.tested=false;w.external=false;if($('#testState'))$('#testState').textContent='Code changed · run again';if($('#external'))$('#external').checked=false;if($('#output'))$('#output').textContent='Code changed. Run again to check this version.';save();syncSteps(i)}
function checkJob(i,data){return s.jobs.some((j,k)=>k!==i&&['company','role'].every(f=>j[f].toLowerCase().trim()===data[f].toLowerCase().trim()))}
function fixMinutes(k){let amounts=[0,30,50,110,170,215,240];return Math.round(amounts[k+1]*s.hours/4)-Math.round(amounts[k]*s.hours/4)}
const scenarios=[
 ['A learner enters 9. Which expression gives the integer 10?','int("9") + 1','"9" + "1"','"9" + 1','int("9" + "1")','input() gives text. Convert the value before adding.'],
 ['A sorted array has a million distinct IDs. Which lookup avoids a full scan without building another index?','Binary search','Linear scan','Nested loops','Re-sort before every query','Each comparison can discard half of the remaining range.'],
 ['How do you count jobs per company including companies with no jobs?','LEFT JOIN and COUNT(jobs.id)','INNER JOIN and COUNT(*)','LEFT JOIN and COUNT(*)','CROSS JOIN and COUNT(*)','A left join preserves unmatched rows. COUNT of a non-nullable job ID excludes null matches.'],
 ['A loss gradient is 4 at weight 2. What is the next weight with learning rate 0.1 using plain gradient descent?','1.6','2.4','0.4','1.9','Subtract 0.1 × 4 from 2.'],
 ['A salary field has 40% missing values. What should you do first?','Check which roles are missing salaries','Replace all missing values with zero','Delete every row with a missing salary','Replace with the highest salary','Missingness can differ across roles. Inspect the pattern before choosing a strategy.'],
 ['Your classifier gets 99% accuracy on a set with 1% positives. What could still be true?','It missed every positive','Recall is at least 99%','Precision must be 100%','The threshold is optimal','Always predicting negative gets 99% accuracy and zero recall here.'],
 ['Adjacent frames from the same clip appear in training and testing. What is the best fix?','Split by source video before extracting frames','Randomly shuffle all frames again','Train for more epochs','Lower the learning rate','Near-duplicate frames crossing the split inflate the apparent performance.'],
 ['Two nonzero embeddings point in the same direction but differ in length. What is their cosine similarity?','1','0','−1','It depends on their lengths','Normalization cancels the lengths.'],
 ['RepoMind returns irrelevant code chunks. What should you measure before changing the generator?','Retrieval recall on labeled questions','Generated answer length','API response format','LLM temperature','Check that the necessary evidence reaches the model in the first place.'],
 ['An agent times out after requesting an external action. What should it do before retrying?','Check if the action already completed','Repeat indefinitely','Assume nothing happened','Increase temperature','A timeout does not prove failure. Check status to prevent duplicate actions.'],
 ['Two dependent database writes must both succeed. What should group them?','One transaction','Two separate commits','An HTTP redirect','Two independent background tasks','Rollback can undo both uncommitted changes together.'],
 ['Error rate spikes after a model release. What is the fastest reversible response with a known healthy version?','Roll back and compare logs','Retrain from scratch','Disable monitoring','Delete the old model','Restore known behavior while keeping the failed version available for diagnosis.']
]
function capstone(i){let d=days[i],p=phases[d.p];return p.list.at(-1)===i?scenarios[d.p]:null}
