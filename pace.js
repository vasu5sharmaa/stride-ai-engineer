const themes=[['Forest',0,'#116849','#a0f7b3',0],['Ocean',1,'#165695','#abe5ff',66],['Twilight',5,'#6241a2','#e2d2ff',130],['Sunset',10,'#a34020','#ffd692',235],['Rose',25,'#922958','#ffd2e7',185]]
function themeIndex(){return Number.isInteger(s.theme)&&themes[s.theme]?.[1]<=s.next?s.theme:0}
function applyTheme(){
 const [name,,tone,accent,angle]=themes[themeIndex()]
 const root=document.documentElement
 root.style.setProperty('--tone',tone)
 root.style.setProperty('--accent',accent)
 root.style.setProperty('--rotate',angle+'deg')
 root.dataset.style=name
}
function setTheme(k){
 if(!themes[k]||s.next<themes[k][1])return
 s.theme=k;save();applyTheme();rewards()
}
function palette(){
 return '<h3 class=space>Unlock a new look</h3><div class=palette>'+themes.map(([name,n,tone,accent,angle],k)=>`<button class="swatch ${k===themeIndex()?'selected':''}" onclick="setTheme(${k})" ${s.next<n?'disabled':''}><span style="background:linear-gradient(135deg,${tone} 55%,${accent} 55%)"></span>${name}<small>${s.next<n?n+(n===1?' lesson':' lessons'):k===themeIndex()?'Active':'Use'}</small></button>`).join('')+'</div>'
}
function unlockCard(){
 const t=themes.find(x=>x[1]===s.next)
 return t?'<div class="note row wrap"><b>'+t[0]+' theme unlocked</b>'+btn('Try theme','setTheme('+themes.indexOf(t)+')','primary')+'</div>':''
}
const stamp=n=>new Date(n*86400000).toLocaleDateString('en-IN',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'})
function weekInfo(today=localDay()){
 const monday=today-((today+3)%7+7)%7
 const dates=Object.entries(s.work).filter(([i,w])=>Number(i)<s.next&&Number.isInteger(w.finishedDay)&&w.finishedDay<=today).map(([,w])=>w.finishedDay)
 return {monday,count:dates.filter(n=>n>=monday).length,rolling:dates.filter(n=>n>today-7).length}
}
function goal(){return Number.isInteger(s.weekly)&&s.weekly>0&&s.weekly<=21?s.weekly:7}
function deadline(rate,left=days.length-s.next){return left?stamp(localDay()+Math.ceil(left*7/rate)):'Complete'}
function prize(){return typeof s.prize==='string'&&s.prize.trim()?s.prize.slice(0,80):'A movie night'}
function weekCard(){
 const {count}=weekInfo(),target=goal(),done=count>=target||s.next===days.length
 return `<section class=weekBox><div class=row><b>${done?'Weekly goal reached!':'This week'} &nbsp; ${count}/${target} lessons</b><div class="flex wrap">${btn('Weekly review','progressReview()','link')}${btn('Set goal','planWeek()','link')}</div></div>
 ${bar(Math.min(count,target),target)}
 <div class="row wrap"><small>${done?'Enjoy your reward':target-count+' to go'} · ${esc(prize())}</small>${btn('Finish estimate · '+deadline(target),'planWeek()','link')}</div></section>`
}
function planWeek(){
 const info=weekInfo(),target=goal()
 pop('Your weekly target',`<p>${stamp(info.monday)} – ${stamp(info.monday+6)} · ${info.count} completed</p>
 <form onsubmit="savePlan(event)"><label class=row>Lessons per week<b id=paceValue>${target}</b></label>
 <input aria-label="Lessons per week" type=range id=pace min=1 max=21 value="${target}" oninput="projectPace()">
 <div class="row wrap">${[3,7,10,14].map(n=>'<button class=light type=button onclick="document.getElementById(\'pace\').value='+n+';projectPace()">'+n+' / week</button>').join('')}</div>
 <div class=note id=forecast></div>
 <label>My reward for hitting the target<input maxlength=80 id=prize value="${esc(prize())}" placeholder="A favourite snack, a movie night…"></label>
 <small>Pick something you can give yourself. The target repeats every Monday. Earlier completions still count toward your course total. Weekly tracking begins with this update.</small>
 <button class="primary wide gap">Save my target</button></form>`)
 projectPace()
}
function projectPace(){
 const n=Number($('#pace').value),info=weekInfo(),left=days.length-s.next,phase=phases[days[curr()].p],remaining=phase.first+phase.list.length-s.next
 $('#paceValue').textContent=n
 $('#forecast').innerHTML=`<b>${left} lessons remaining</b><p>At ${n} per week, ${phase.name} · ${deadline(n,remaining)}</p><p>Full program · ${deadline(n)}</p><p>Last 7 days · ${info.rolling} lessons${info.rolling&&localDay()-s.paceStart>=6?' · At that pace, finish by '+deadline(info.rolling):''}</p><small>Estimates assume a steady pace. Take extra time for difficult topics.</small>`
}
function savePlan(e){e.preventDefault();s.weekly=Number($('#pace').value);s.prize=$('#prize').value.trim();save();modal.close();draw();toast('Weekly target saved')}
function weeklyWin(){return weekInfo().count===goal()?'<div class=note><b>Weekly goal reached!</b><p>Time for your reward · '+esc(prize())+'</p></div>':''}
function mixed(arr){arr=arr.slice();for(let i=arr.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
function question(q,a,wrong,hint){
 return {q,a,choices:mixed([a,...mixed([...new Set(wrong)].filter(x=>x!==a)).slice(0,3)]),hint}
}
function pythonWarmup(i,day){
 let n=2+Math.abs(day)%8,m=n+1
 const num=(code,v,hint)=>question('Predict the output\n'+code,String(v),[v+1,v-1,v+2].map(String),hint)
 const type=(key,val,t)=>question('What type is '+key+'?\n'+key+' = '+val,t,['int','str','float','bool'],'Quotes mean text. True and False are booleans. Decimal literals are floats.')
 let pool=[
 type('roll','"00'+n+'"','str'),type('passed',n%2?'True':'False','bool'),type('rating',n+'.0','float'),type('attempts',n,'int'),
 question('Which value preserves leading zeroes in a roll number?', '"00'+n+'"',[String(n),n+'.0','True'],'An identifier can be stored as text even when it contains digits.'),
 question('What will print?\npoints = '+n+'\ncopy = points\npoints = '+m+'\nprint(copy)',String(n),[String(m),'None','Error'],'Reassigning points does not reassign copy.')]
 const newer=[
 num('print('+n+' * 2 + 1)',2*n+1,'Multiplication runs first.'),
 num('print('+n+' if '+n+' > '+m+' else '+m+')',m,'The condition is false, so use the else branch.'),
 num('print(len(range(1, '+m+')))',n,'The stop value is excluded.'),
 num('print(sum(1 for i in range('+n+') for j in range(2)))',2*n,'Each outer iteration runs twice inside.'),
 num('print(len("AI" * '+n+'))',2*n,'Two letters per repetition.'),
 num('print(sum(range('+m+')))',n*m/2,'Add the numbers from zero to the stop minus one.'),
 num('a = ['+n+']\na.append(7)\nprint(len(a))',2,'Appending adds one item.'),
 num('print(len({'+n+', '+n+', '+m+'}))',2,'Sets remove duplicates.'),
 num('print({"jobs": '+n+'}.get("jobs", 0))',n,'The default is used only for a missing key.'),
 num('print(len([x for x in range('+n+') if x % 2 == 0]))',Math.ceil(n/2),'The first even number is zero.'),
 num('def score(x, b=3): return x+b\nprint(score('+n+'))',n+3,'The second parameter uses its default.'),
 num('print((lambda x: x*3)('+n+'))',n*3,'Substitute the argument for x.')]
 if(i)pool=[...pool,...newer.slice(0,i)]
 return i?[pool.at(-1),...mixed(pool.slice(0,-1)).slice(0,2)]:mixed(pool).slice(0,3)
}
function challengeSet(i,day=localDay()){
 if(i<=12)return pythonWarmup(i,day)
 const phase=phases[days[i].p]
 const earlier=phase.list.filter(k=>k<i)
 const review=mixed([...new Set([...earlier.slice(-6),...Array.from({length:Math.min(i,5)},(_,j)=>i-j-1)])])
 return [i,...review.slice(0,2)].map(k=>{
 if(k<13)return pythonWarmup(k,day+k)[0]
 let d=days[k],group=phases[d.p].list.map(j=>days[j])
 const unrelated=group.filter(x=>x.concept!==d.concept)
 return question('Which topic fits this task?\n'+cases[k-13],d.name,unrelated.map(x=>x.name),d.concept)
 })
}
const cases=`
Contact directory mein functions aur dictionaries ko combine karke week ka revision karo.
Ek function apne aap ko call karta hai aur har step mein input chhota hota hai.
Project A aur B ko library ke alag versions chahiye.
Job records ko disk par save karke kal dobara load karna hai.
Invalid age enter hone par ValueError ko handle karna hai.
Ek blueprint se alag-alag Job instances banane hain.
Child class mein predict method ka behaviour change karna hai.
Property ke through invalid scores ko reject karna hai.
Ek badi file ki lines ko yield se lazily process karna hai.
Existing function ka code badle bina call count track karna hai.
Menu, JSON aur classes ko jod kar ek complete CLI app banana hai.
Live round mein mutable default argument ka bug samjhana hai.
Input double hone par operations kitne badhenge?
Index 4 par stored value ko seedha read karna hai.
Bahut saare range sums ke liye cumulative totals pehle se store karne hain.
Unsorted data mein ek-ek value check karni hai.
Word ko reverse karke palindrome test karna hai.
Student ID se marks ka fast lookup banana hai.
Unique skills ka intersection nikalna hai.
Do indices chahiye jinke numbers ka sum target ke equal ho.
Unordered salaries ko smallest se largest arrange karna hai.
Sorted list mein exact match ke liye har comparison par half range hatao.
Sorted scores mein pehla index chahiye jahan value target se kam na ho.
Sorted array ke dono ends se start karke inward move karna hai.
Har consecutive 5 readings ka average calculate karna hai.
Variable length ka shortest continuous segment chahiye with sum at least K, positive numbers only.
Editor ka undo feature most recent action ko pehle hatata hai.
First request received ko pehle serve karna hai.
Har node data ke saath next node ka reference rakhta hai.
Previous, current aur next pointers se links ki direction badalni hai.
Slow aur fast pointers se infinite loop ka pata lagana hai.
Interview mein approach code karke time aur space costs defend karni hain.
Sirf un records ki role column chahiye jinka status Applied hai.
Saved record create, read, update aur delete karna hai.
Company ke hisaab se rows ko buckets mein combine karna hai.
Aggregation ke baad sirf 3 se zyada applications wali companies rakhni hain.
Company ID ke through do tables ka data combine karna hai.
Salary compare karni hai ek nested SELECT ke average se.
WITH clause se intermediate result ko naam dena hai.
Rows collapse kiye bina running total chahiye.
Equal scores ko same position deni hai, next position mein gap nahi chahiye.
Timed database round mein join aur aggregation dono demonstrate karne hain.
Skewed income data ka centre describe karne ke do common measures compare karo.
Mean se squared distances ka population average nikalna hai.
Spread ko original units mein express karna hai using square root.
Fair die par 6 aane ka chance calculate karna hai.
Interview shortlist given that candidate passed the test ka chance estimate karo.
New evidence milne par prior ko posterior mein update karo.
Direction aur magnitude ko ordered components se represent karo.
Rows aur columns wali values ka multiplication karna hai.
Corresponding vector components multiply karke sum karne hain.
Curve ke ek point par instantaneous slope chahiye.
Nested functions ke local slopes multiply karne hain.
Loss reduce karne ke liye weights opposite gradient direction mein update karo.
Same dtype ki values ka multidimensional numerical container chahiye.
Tensor ke har axis ki length check karni hai.
Matrix ki har row mein ek compatible vector add karna hai.
Python loop ki jagah whole-array operations use karne hain.
DataFrame ki first 3 rows iloc se select karo.
NaN cells ko identify karke filling strategy choose karo.
Repeated applications ki extra copies remove karo.
Pandas mein role ke hisaab se aggregate salary nikalni hai.
Python mein pyplot se axes aur labels set karo.
Statistical heatmap ke liye sns.heatmap use karo.
Unusually high salaries ko IQR rule se flag karo.
Dataset ki quality, distributions aur observations ki summary present karo.
Labeled vs unlabeled examples ke basis par task category select karo.
Final evaluation ke liye records alag rakhne hain.
Numeric features ko zero mean aur unit variance par scale karo.
Training mein future information accidentally use ho rahi hai.
Scaler aur estimator ko ek reusable sequence mein fit karo.
Numeric outcome ke liye straight line fit karo.
Absolute aur squared prediction errors par based metrics compare karo.
Linear score ko sigmoid se binary probability mein convert karo.
Closest training points ke votes se prediction chahiye.
Class ke given features ko independent assume karke probabilistic classification karo.
Rule-based splits follow karke leaf prediction tak jaana hai.
Bagged randomized trees ki predictions average karo.
Weak learners ko sequence mein fit karke existing errors correct karo.
Regularized gradient tree boosting ke liye Extreme Gradient Boosting library chahiye.
Two classes ke beech maximum margin boundary choose karo.
TP, FP, FN aur TN ek table mein show karo.
Predicted positives ki quality aur actual positives ki coverage compare karo.
Precision aur recall ka harmonic mean chahiye.
ROC curve ke neeche ka area calculate karna hai.
0.5 ki jagah 0.8 cutoff set karke prediction labels change karo.
Nearest centroid assign karo aur repeatedly cluster centres update karo.
Maximum variance axes par linear projection karo.
Multiple folds rotate karke model evaluate karo.
Model settings ka best combination validation par select karo.
End-to-end baseline aur final model ki reproducible comparison deliver karo.
PyTorch mein multidimensional numeric data represent karna hai.
Single threshold unit se binary classification karni hai.
Neurons ko connected groups mein organize karna hai.
Linear transformations ke beech nonlinearity introduce karni hai.
Current weights se input ko output prediction tak bhejo.
Prediction aur target ka difference ek training objective mein convert karo.
Output error se earlier weights ke gradients calculate karo.
Adam ya SGD se parameter updates choose karo.
Dataset ko 32 examples ke groups mein process karo.
Har epoch mein zero_grad, backward aur step repeat karo.
Image par shared local filters slide karo.
Har region se maximum value lekar spatial size kam karo.
Mini-batch statistics se activations normalize karo.
Training time par random units mask karo.
Random crops aur flips se training variety badhao.
Pretrained backbone ko naye dataset ke liye reuse karo.
EfficientNet family ka baseline architecture choose karna hai.
Mobile inverted bottleneck block ke expansion aur projection explain karo.
Squeeze-and-excitation se channels ko importance weights dene hain.
Deepfake detector ki mistakes aur video split strategy interview mein defend karo.
Text se extra spaces remove karke lowercase karo.
Sentence ko subword units mein break karo.
Vocabulary ke term counts store karo, order ignore karo.
Corpus mein common terms ka weight ghatao.
Words ko dense numeric vectors mein represent karo.
Do nonzero vectors ki direction compare karo, length ignore karo.
Sequential tokens ke beech ek recurrent hidden state pass karo.
Forget gate se decide karo ki memory ka kaunsa hissa rakhna hai.
Decoder query se encoder states ka weighted combination banao.
Queries, keys aur values ek hi sequence se derive karo.
Token order ki information representation mein add karo.
Multi-head attention aur feed-forward layers ko residual connections ke saath combine karo.
Autoregressive language model ki next-token prediction samjhao.
Instructions ke saath example outputs include karo.
Prompt aur completion ko available token window mein fit karo.
Temperature aur top-p change karke output diversity control karo.
Response ko predefined JSON schema mein enforce karo.
PDF ko read karke document objects banao.
Long files ko smaller overlapping segments mein divide karo.
Har segment ke saath source path aur page number attach karo.
Dense vector search ke liye Facebook AI Similarity Search index banao.
Exact keyword absent hone par bhi meaning ke basis par match karo.
Answer banane se pehle relevant passages fetch karo.
Retriever ko limit karo ki woh sirf 5 candidates return kare.
Initial candidates ko second model se dubara score karo.
LLM ko sirf supplied evidence ke basis par answer dene ko bolo.
Answer ke specific claim ke saath reference lines dikhao.
Model ne confidently aisa fact bola jo evidence mein hai hi nahi.
Labeled queries par relevant chunks ki coverage measure karo.
Pretrained model ko new examples par further train karo.
Frozen base ke saath trainable low-rank matrices add karo.
Repository question se cited source code tak ka walkthrough dikhao.
Agent ke liye external calculator function expose karo.
Callable operation ke arguments aur required fields describe karo.
Workflow steps ke beech persistent context carry karo.
Current result ke basis par next branch choose karo.
Nodes aur edges se stateful agent workflow implement karo using LangChain ecosystem.
Standard protocol se AI client ko external tool server se connect karo.
Read-only assistant ko write access mat do.
Temporary error par maximum 2 extra attempts allow karo.
External message send karne se pehle user approval lo.
Multiple runs par task success rate measure karo.
Web request methods aur status codes explain karo.
GET /jobs ko correct handler se map karo.
BaseModel se typed request body define karo.
Out-of-range payload reject karo before processing.
Valid aur invalid API calls ke expected response codes assert karo.
Relational database mein psql client se connect karo.
Do related writes ko ek unit mein commit ya rollback karo.
Network response ka wait karte waqt await se event loop free karo.
Request ID ke saath structured error records likho.
Ek working jobs service mein database aur endpoints integrate karo.
Terminal mein pwd aur ls se folders inspect karo.
Feature branch bana kar changes commit karo.
Container build instructions ko FROM aur COPY se define karo.
Versioned immutable application build artifact registry mein store karo.
Same image se multiple running instances launch karo.
Managed compute aur object storage services mein difference samjho.
Har push pe automated tests aur deployment workflow run karo.
Production prediction ko exact trained artifact se trace karo.
Production latency aur input drift time ke saath track karo.
End-to-end technical round mein projects, deployment aur rollback defend karo.
`.trim().split('\n')
