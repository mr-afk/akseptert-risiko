// Henter ut (og bytter ut) tekst i kildekoden. Brukes av bygg.py
const fs=require('fs');let acorn,walk;try{acorn=require('acorn');walk=require('acorn-walk')}catch(e){acorn=require('/tmp/ac/node_modules/acorn');walk=require('/tmp/ac/node_modules/acorn-walk')}
const biter=(kode)=>{const L=[];walk.full(acorn.parse(kode,{ecmaVersion:2023,sourceType:'script'}),n=>{if(n.type==='Literal'&&typeof n.value==='string')L.push({a:n.start+1,b:n.end-1,q:kode[n.start]});if(n.type==='TemplateElement')L.push({a:n.start,b:n.end,q:'`'})});return L.sort((x,y)=>x.a-y.a)};
const deler=s=>s.split(/(<[^<>]*>)/);
module.exports={biter,deler};
if(require.main===module){const[,,mål,...filer]=process.argv;const sett=new Map();
  for(const f of filer){const k=fs.readFileSync(f,'utf8');for(const x of biter(k))for(const d of deler(k.slice(x.a,x.b))){const t=d.trim();if(d[0]==='<'||!/[a-zæøåA-ZÆØÅ]{2}/.test(t))continue;if(!sett.has(t))sett.set(t,f)}}
  fs.writeFileSync(mål,JSON.stringify([...sett],null,0))}
