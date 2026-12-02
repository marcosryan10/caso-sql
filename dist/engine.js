(function(root){
function createEngine(SQL, data, bytes){
 let db=bytes?new SQL.Database(new Uint8Array(bytes)):new SQL.Database();
 if(!bytes)db.run(data.seed);
 const dump=d=>JSON.stringify(data.tables.map(t=>d.exec('SELECT * FROM '+t+' ORDER BY id')));
 const rows=(r,ordered)=>{const list=(r?.values||[]).map(x=>JSON.stringify(x));return JSON.stringify(ordered?list:list.sort());};
 return {
 export:()=>Array.from(db.export()),
 browse:table=>{if(!data.tables.includes(table))throw Error('Tabela desconhecida.');return {schema:db.exec('PRAGMA table_info('+table+')')[0],result:db.exec('SELECT * FROM '+table+' ORDER BY id')[0]};},
 run(sql,step){
  const mission=data.missions[step]; if(!mission)throw Error('O caso já foi encerrado. Reinicie para jogar novamente.');
  if(sql.length>12000)throw Error('Comando muito longo.');
  const candidate=new SQL.Database(db.export()), expected=new SQL.Database(db.export());
  try{
   const statements=[];for(const stmt of candidate.iterateStatements(sql)){statements.push(stmt.getSQL());}
   if(statements.length!==1)throw Error('Execute um único comando por tentativa.');
   const clean=statements[0].replace(/\/\*[\s\S]*?\*\/|--[^\n]*/g,'').trim();
   if(!/^(SELECT|WITH|INSERT|UPDATE|DELETE)\b/i.test(clean))throw Error('Use SELECT, INSERT, UPDATE ou DELETE neste terminal.');
   candidate.run('PRAGMA foreign_keys=ON;');expected.run('PRAGMA foreign_keys=ON;');
   const result=candidate.exec(sql); const target=expected.exec(mission.sql);
   const stateOK=dump(candidate)===dump(expected);
   const passed=mission.write?stateOK:stateOK && result.length===1 && rows(result[0],mission.ordered)===rows(target[0],mission.ordered) && result[0].columns.length===target[0].columns.length;
   const changes=candidate.getRowsModified();
   if(passed && mission.write){db.close();db=new SQL.Database(candidate.export());}
   return {passed,result:result[0]?{columns:result[0].columns,values:result[0].values.slice(0,150)}:null,changes,clue:passed?mission.clue:null,message:passed?'Evidência confirmada.':mission.write?'A alteração não corresponde à missão. A tentativa foi desfeita; confira o registro e preserve os outros dados.':'A consulta foi executada, mas o resultado ainda não corresponde à missão. Confira as colunas, os filtros e as linhas.'};
  }finally{candidate.close();expected.close();}
 },close:()=>db.close()
 };
}
root.createEngine=createEngine;if(typeof module!=='undefined')module.exports=createEngine;
})(typeof self!=='undefined'?self:globalThis);
