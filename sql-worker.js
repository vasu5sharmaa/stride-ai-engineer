importScripts('./sql-wasm.js')
const engine=initSqlJs({locateFile:f=>'./'+f})
onmessage=async({data:query})=>{
 let db
 try{
 const SQL=await engine;db=new SQL.Database()
 db.run("CREATE TABLE companies(id INTEGER PRIMARY KEY,name TEXT); INSERT INTO companies VALUES (1,'Orbit'),(2,'Fern'),(3,'Lumen'),(4,'Vale'); CREATE TABLE jobs(id INTEGER PRIMARY KEY,company_id INTEGER,role TEXT,pay INTEGER,status TEXT); INSERT INTO jobs VALUES (1,1,'AI',25,'Applied'),(2,2,'ML',30,'Saved'),(3,1,'Python',20,'Interview'),(4,3,'AI',35,'Applied'),(5,2,'Data',30,'Applied'),(6,1,'ML',40,'Interview');")
 postMessage({ready:true})
 let result={values:[],columns:[]}
 for(let st of db.iterateStatements(query)){
 result={columns:st.getColumnNames(),values:[]}
 while(st.step()){if(result.values.length===100)throw Error('Over 100 rows. Add LIMIT 100.');result.values.push(st.get().map(x=>x instanceof Uint8Array?'[binary]':typeof x==='string'?x.slice(0,500):x))}
 }
 postMessage(result)
 }catch(e){postMessage({error:e.message})}finally{db?.close()}
}
