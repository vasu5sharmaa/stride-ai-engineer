importScripts('./pyodide.js')
const runtime=loadPyodide({indexURL:new URL('./',location.href).href})
onmessage=async ({data})=>{
 try{
 const py=await runtime
 postMessage({ready:true})
 py.globals.set('_request',JSON.stringify(data))
 const response=py.runPython(`
import sys, io, contextlib, traceback, json, ast
def execute(req):
    tests=req.get("tests",[])
    namespace={"__name__":"__main__"}
    out=io.StringIO()
    result={"checks":[],"error":""}
    class Limit(io.TextIOBase):
        def write(self,t):
            if out.tell()+len(t)>12000: raise RuntimeError("Output limit reached. Print fewer lines.")
            return out.write(t)
        def flush(self): pass
    old=sys.stdin
    sys.stdin=io.StringIO(req["stdin"])
    try:
        with contextlib.redirect_stdout(Limit()),contextlib.redirect_stderr(Limit()):
            tree=ast.parse(req["code"],"solution.py")
            exec(compile(tree,"solution.py","exec"),namespace)
            for expr,label in tests:
                try:
                    valid=bool(eval(expr,dict(namespace,_output=out.getvalue().strip(),_tree=tree,_ast=ast)))
                    result["checks"].append([label,valid,""])
                except BaseException as exc:
                    result["checks"].append([label,False,str(exc)[:160]])
    except BaseException as exc:
        result["error"]="".join(traceback.format_exception(type(exc),exc,exc.__traceback__.tb_next))[-2000:]
    finally: sys.stdin=old
    result["stdout"]=out.getvalue()
    return json.dumps(result)
execute(json.loads(_request))
`)
 postMessage(JSON.parse(response))
 }catch(e){postMessage({error:String(e).slice(-900),checks:[]})}
}
