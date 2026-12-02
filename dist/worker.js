importScripts('vendor/sql-wasm.js','case-data.js','engine.js');
let engine;
self.onmessage=async({data:m})=>{try{
 if(m.type==='init'){const SQL=await initSqlJs({locateFile:f=>'vendor/'+f});engine=createEngine(SQL,CaseData.createCase(m.character),m.bytes);postMessage({id:m.id,ok:true,bytes:engine.export()});return;}
 const value=m.type==='browse'?engine.browse(m.table):engine.run(m.sql,m.step);
 postMessage({id:m.id,ok:true,value,bytes:m.type==='run'&&value.passed?engine.export():null});
}catch(e){postMessage({id:m.id,ok:false,error:e.message});}};
