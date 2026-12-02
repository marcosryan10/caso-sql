const fs=require('node:fs'),path=require('node:path');
const target=path.join(__dirname,'../dist/vendor');fs.mkdirSync(target,{recursive:true});
for(const name of ['sql-wasm.js','sql-wasm.wasm'])fs.copyFileSync(require.resolve('sql.js/dist/'+name),path.join(target,name));
fs.copyFileSync(path.join(path.dirname(require.resolve('sql.js/package.json')),'LICENSE'),path.join(target,'LICENSE-sql.js.txt'));
console.log('SQLite copiado para dist/vendor.');
