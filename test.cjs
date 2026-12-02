const assert=require('node:assert/strict');
const init=require('./dist/vendor/sql-wasm.js');
const data=require('./dist/case-data.js'),create=require('./dist/engine.js');
(async()=>{const SQL=await init({locateFile:f=>require('node:path').join(__dirname,'dist/vendor',f)});const e=create(SQL,data);
assert.equal(e.run('SELECT nome, id FROM pessoas',0).passed,false);
assert.equal(e.run('SELECT nome FROM pessoas',0).passed,false);
assert.equal(e.run('SELECT pessoas.id, pessoas.nome FROM pessoas ORDER BY id DESC',0).passed,true);
assert.throws(()=>e.run('SELECT 1; SELECT 2;',0));
assert.throws(()=>e.run('DROP TABLE pessoas;',0));
assert.throws(()=>e.run('SELECT sem_coluna FROM pessoas;',0));
for(let i=0;i<data.missions.length;i++){
 if(i===2)assert.equal(e.run('SELECT local_id, horario FROM acessos WHERE pessoa_id=3 ORDER BY horario ASC',i).passed,false);
 if(i===9){const before=e.export();assert.equal(e.run("INSERT INTO evidencias VALUES(4,'errado',1)",i).passed,false);assert.deepEqual(e.export(),before);}
 if(i===10){assert.equal(e.run('UPDATE emprestimos SET pessoa_id=2',i).passed,false);assert.throws(()=>e.run('UPDATE emprestimos SET pessoa_id=999 WHERE id=6',i));}
 if(i===11)assert.equal(e.run('DELETE FROM evidencias',i).passed,false);
 assert.equal(e.run(data.missions[i].sql,i).passed,true,'Missão '+(i+1));
 const restored=create(SQL,data,e.export());assert.deepEqual(restored.browse('evidencias'),e.browse('evidencias'));restored.close();
}
assert.equal(e.browse('evidencias').result.values.length,2);e.close();
for(const character of data.characters){
 const variant=data.createCase(character),game=create(SQL,variant);
 assert.equal(game.browse('pessoas').result.values.find(r=>r[0]===3)[1],character);
 for(let i=0;i<variant.missions.length;i++)assert.equal(game.run(variant.missions[i].sql,i).passed,true,character+' missão '+(i+1));
 assert.match(game.browse('evidencias').result.values.find(r=>r[0]===3)[1],new RegExp(variant.first));
 const restored=create(SQL,variant,game.export());assert.deepEqual(restored.browse('pessoas'),game.browse('pessoas'));restored.close();game.close();
 if(character!=='Lucas Almeida')assert.equal(JSON.stringify(variant).includes('Lucas'),false);
}
console.log('PASS: 12 personagens × 12 desafios; nomes, evidências e restauração coerentes. Regressão: consultas equivalentes, ordenação, rollback e integridade.');})().catch(e=>{console.error(e);process.exit(1);});
