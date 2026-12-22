const exercises=[
 ['Return role and pay for Applied jobs, highest pay first.',"Filter status with WHERE and sort pay DESC.",[['AI',35],['Data',30],['AI',25]]],
 ['Change job 2 to Applied. Then select its id and status.',"Use UPDATE with WHERE id = 2, then a SELECT in the same run.",[[2,'Applied']]],
 ['Return company_id and job count, ordered by company_id.',"Group by company_id and count all rows.",[[1,3],[2,2],[3,1]]],
 ['Return company_id for companies with at least two jobs, smallest first.',"Filter grouped rows with HAVING COUNT(*) >= 2.",[[1],[2]]],
 ['Return company name and job count including companies with zero jobs. Sort by name.',"Start from companies, LEFT JOIN jobs and count jobs.id.",[['Fern',2],['Lumen',1],['Orbit',3],['Vale',0]]],
 ['Select job id and pay above the overall mean. Sort by id.',"Compare pay to a subquery using AVG(pay).",[[4,35],[6,40]]],
 ['Use a CTE for Interview jobs. Return their count and total pay.',"WITH interviews AS (...) SELECT ... FROM interviews",[[2,60]]],
 ['Return id and running sum of pay in job id order.',"Use SUM(pay) OVER (ORDER BY id).",[[1,25],[2,55],[3,75],[4,110],[5,140],[6,180]]],
 ['Return job id and dense rank by descending pay. Display in id order.',"DENSE_RANK() OVER (ORDER BY pay DESC) handles ties.",[[1,4],[2,3],[3,5],[4,2],[5,3],[6,1]]],
 ['Return company name and maximum pay for each company with an Applied job. Count only Applied jobs and sort by name.',"Join, filter status, group by company, then order by name.",[['Fern',30],['Lumen',35],['Orbit',25]]]
]
let sqlWorker,sqlTimeout,sqlIndex=0
function openSQL(n=0){
 sqlIndex=n
 const saved=s.sql?.[n],ex=exercises[n]
 pop('SQL playground',`<p>SQLite · Sample data resets with every run.</p><select class=gap aria-label="SQL exercise" onchange="openSQL(+this.value)">${exercises.map((_,k)=>`<option value="${k}" ${k===n?'selected':''}>${k+1}. ${esc(days[45+k].name)} ${s.sql?.[k]?.passed?'✓':''}</option>`).join('')}</select>
 <div class=note>${esc(ex[0])}</div><small>jobs(id, company_id, role, pay, status)<br>companies(id, name) · Pay in ₹ thousands/month</small>
 <div class="flex gap wrap">${btn('View jobs','runQuery(1)','link')}${btn('View companies','runQuery(2)','link')}</div>
 <textarea class="code gap" id=query aria-label="SQL query" spellcheck=false oninput="saveSQL()" placeholder="Write SQL here">${esc(saved?.query??(n===0?'SELECT * FROM jobs;':''))}</textarea>
 <div class="flex wrap">${btn('Run SQL','runQuery()','primary')}${btn('Clear','clearSQL()')}${btn('Next task','openSQL('+(n+1)%10+')','link')}</div>
 <div id=rows aria-live=polite class=gap></div><details><summary>Hint</summary><p>${esc(ex[1])}</p></details><small>Checks the last result’s values and order on this dataset. Practice here does not advance the roadmap.</small>`)
 modal.scrollTop=0
}
function saveSQL(){let choice=$('dialog select').selectedOptions[0];choice.textContent=choice.textContent.replace('✓','').trim();s.sql??={};s.sql[sqlIndex]={query:$('#query').value,passed:false};save();$('#rows').innerHTML=''}
function clearSQL(){$('#query').value='';saveSQL()}
function table(cols,rows){return '<div style="overflow:auto"><table><thead><tr>'+cols.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x??'NULL')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function endSQL(){clearTimeout(sqlTimeout);sqlWorker?.terminate();sqlWorker=null}
function runQuery(preview=0){
 endSQL()
 let target=$('#rows'),input=$('#query').value,i=sqlIndex
 if(!preview&&!input.trim()){target.textContent='Enter a query first.';return}
 target.textContent='Loading SQLite…'
 const stop=msg=>{endSQL();target.textContent=msg}
 try{sqlWorker=new Worker('sql-worker.js')}catch{return stop('SQLite unavailable in this browser.')}
 sqlTimeout=setTimeout(()=>stop('Loading timed out. Check your connection.'),20000)
 sqlWorker.onerror=()=>stop('SQLite could not start. Try reloading.')
 sqlWorker.onmessage=({data:r})=>{
 if(r.ready){clearTimeout(sqlTimeout);sqlTimeout=setTimeout(()=>stop('Query stopped after 3 seconds.'),3000);return}
 endSQL()
 if(r.error){target.textContent=r.error;return}
 if($('#rows')!==target||input!==$('#query').value)return
 if(!r.columns.length){target.textContent='Add a SELECT at the end to check your result.';return}
 const passed=JSON.stringify(r.values)===JSON.stringify(exercises[i][2])
 if(!preview){saveSQL();s.sql[i].passed=passed;save();let option=$('dialog select').selectedOptions[0];option.textContent=option.textContent.replace('✓','').trim()+(passed?' ✓':'')}
 target.innerHTML='<b>'+(preview?'Sample data':passed?'✓ Expected rows matched':'Result differs · check columns and sorting')+'</b>'+table(r.columns,r.values)+(!preview&&!passed?'<details><summary>Expected rows</summary>'+table(exercises[i][2][0].map((_,k)=>'Col '+(k+1)),exercises[i][2])+'</details>':'')
 }
 sqlWorker.postMessage(preview?'SELECT * FROM '+(preview===1?'jobs':'companies'):input)
}
const guide=[
 ['Python',/\bpython(?:3)?\b/i,0,'How would you process a file too large for memory?','Read one line at a time or use chunks. Mention what still grows in memory.'],
 ['DSA',/\b(dsa|data structures?|algorithms?)\b/i,1,'When is a set preferable to a list?','Compare membership time, memory, order and duplicates.'],
 ['SQL',/\b(sql|postgres(?:ql)?|mysql|sqlite)\b/i,2,'How would you retain companies with no job listings?','LEFT JOIN, then count a non-null column from jobs.'],
 ['Statistics',/\b(statistics|probability|statistical)\b/i,3,'When is median salary more useful than mean salary?','Explain skew and demonstrate with one extreme value.'],
 ['Data analysis',/\b(pandas|numpy|data analysis|eda)\b/i,4,'How would you audit missing salary data?','Measure missingness by group before imputing.'],
 ['Machine learning',/\b(ml|machine learning|scikit[- ]learn|sklearn|xgboost)\b/i,5,'How would you evaluate rare positives?','Use precision, recall and a baseline. Tune on validation data.'],
 ['Deep learning',/\b(deep learning|pytorch|torch|tensorflow|computer vision|opencv|cnn)\b/i,6,'How would you prevent frame leakage in DeepGuard?','Group by source video before splitting. Distinguish proposed steps from actual tests.'],
 ['NLP',/\b(nlp|natural language processing|transformers?|embeddings?)\b/i,7,'Why normalize embeddings before comparing them by inner product?','Unit vectors make their dot product equal cosine similarity.'],
 ['RAG & LLMs',/\b(rag|retrieval[- ]augmented|llms?|large language models?|generative ai|genai|faiss|vector databases?)\b/i,8,'How would you test RepoMind retrieval separately from generation?','Label correct source lines and measure recall at k across queries.'],
 ['AI agents',/\b(langchain|langgraph|mcp|ai agents?|agentic|tool calling)\b/i,9,'What happens if a tool times out after an action?','Check existing state before retrying and cap retries.'],
 ['Backend',/\b(fastapi|flask|django|rest(?:ful)?|apis?|backend)\b/i,10,'How would you validate a prediction request?','Give a schema, an invalid input and a corresponding test.'],
 ['Deployment',/\b(aws|azure|gcp|cloud|docker|kubernetes|mlops|ci\/cd|deployment)\b/i,11,'What would you monitor after a model deployment?','Track latency, errors, drift and version-specific quality. Explain rollback.']
]
function matches(text){return guide.filter(x=>x[1].test(text))}
function jd(i=-1){
 let j=s.jobs[i]||s
 pop('JD practice',`<p>${i<0?'Paste a job description to prepare one skill at a time.':esc(j.company)+' · '+esc(j.role)}</p><textarea id=jdText class=gap aria-label="Job description" placeholder="Paste job description here">${esc(j.description??j.notes??'')}</textarea><small>Saved in this browser. Keyword matches suggest topics, not hiring chances.</small><div id=skills></div>`)
 $('#jdText').oninput=e=>{j.description=e.target.value;save();listSkills(j)}
 listSkills(j)
}
function listSkills(j){
 let items=matches($('#jdText').value)
 $('#skills').innerHTML=items.length?'<h3 class=gap>Choose a topic</h3><div class="flex wrap gap">'+items.map(([name,,p])=>btn(name,'promptSkill('+p+')','light')).join('')+'</div><div id=jdQuestion></div>':'<p>No recognized skills yet. Try Python, SQL or FastAPI.</p>'
 if(items.length)promptSkill(items[0][2])
}
function promptSkill(p){
 let [name,,,q,hint]=guide[p],phase=phases[p],count=Math.max(0,Math.min(s.next-phase.first,phase.list.length))
 $('#jdQuestion').innerHTML=`<section class=note><div class=over>${name} · ${count}/${phase.list.length} lessons</div><h3 class=gap>${q}</h3><details><summary>Answer guide</summary><p>${hint}</p></details></section>${p===2?btn('Try SQLite','openSQL()'):''}`
}
function trackMistakes(i,answers,form){
 const items=quizItems(i)
 s.misses??={}
 answers.forEach((v,k)=>{
 let {q,a}=items[k],key=i>=k?'d'+(i-k):'x'+(k-i-1)
 if(k===4&&capstone(i))key='case'+i
 if(v==='1'){delete s.misses[key];return}
 const options=[...form.querySelectorAll('[name=q'+k+']')].map(x=>x.nextSibling.textContent.trim())
 s.misses[key]={q,a,options,count:(+s.misses[key]?.count||0)+1,day:i+1,reason:k===4&&capstone(i)?capstone(i)[5]:items[k].concept||'Check the value and its Python type.'}
 })
 save()
}
function mistakes(){return Object.entries(s.misses||{}).filter(([k,v])=>/^(d|case|x)\d+$/.test(k)&&typeof v?.q==='string'&&Array.isArray(v.options)).sort((a,b)=>b[1].count-a[1].count)}
function retryOne(){
 let list=mistakes()
 if(!list.length){pop('Mistake review','<p>Nothing pending. Incorrect quiz answers will appear here for practice.</p>');return}
 let [key,item]=list[0]
 pop('Mistake review',`<p>${list.length} pending · From day ${esc(item.day)} · Missed ${esc(item.count)} time(s)</p><pre>${esc(item.q.replaceAll('~','\n'))}</pre><div id=choices class=stack></div><div id=verdict role=status></div>`)
 for(let option of [...item.options].sort(()=>Math.random()-.5)){
 let button=document.createElement('button');button.className='light';button.textContent=option
 button.onclick=()=>{
 const correct=option===item.a
 if(correct){delete s.misses[key];$('dialog p').textContent=mistakes().length+' pending';$('#choices').innerHTML='';if($('#missCount'))$('#missCount').textContent=mistakes().length}
 else{button.disabled=true;item.count++}
 save()
 $('#verdict').innerHTML='<div class=note>'+esc(correct?'✓ Correct. '+item.reason:'Try again. '+item.reason)+'</div>'+(correct?mistakes().length?btn('Next question','retryOne()','primary'):btn('Done','modal.close()','primary'):'')
 }
 $('#choices').append(button)
 }
}
function toolkit(){return `<section class="card tools"><h2>Practice tools</h2><div class="flex wrap gap">${btn(icon(5)+' SQL playground','openSQL()')}${btn(icon(3)+' JD practice','jd()')}${btn(icon(7)+' Mistakes <span id=missCount>'+mistakes().length+'</span>','retryOne()')}</div></section>`}
