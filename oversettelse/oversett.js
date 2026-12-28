// Lager engelske utgaver av spillfilene fra de norske, med en.json som ordliste. node oversett.js <fra> <til> fil…
const fs=require('fs'),path=require('path'),{biter,deler}=require('./tekster.js');
const T=JSON.parse(fs.readFileSync(path.join(__dirname,'en.json'),'utf8')),[,,fra,til,...filer]=process.argv;let mangler=[];
const NORSK=/[æøåÆØÅ]|(^|[^a-z.\/_-])(og|ikke|jeg|det|på|med|som|til|har|er|den|du|av|hva|kan|vi|ble|sin|deg|mens|bare|uten)([^a-z.\/_-]|$)/i, NAVN=/Gunn-Tove Øre/g; // id-er som ikke vises
const ID=new Set(['deg','har','krøll','bøtte']);
for(const f of filer){let k=fs.readFileSync(path.join(fra,f),'utf8');const ord=t=>T[f+':'+t]??T[t];
  for(const x of biter(k).reverse()){const rå=k.slice(x.a,x.b);let ny=T[f+':'+rå];
    if(ny==null)ny=deler(rå).map(d=>{if(d[0]==='<'&&d.endsWith('>'))return d.replace(/(placeholder|aria-label)="([^"$]+)"/g,(m,a,t)=>`${a}="${ord(t)??t}"`);const t=d.trim();const o=t&&ord(t);return o!=null&&o!==''?d.replace(t,()=>o):d}).join('');
    ny=ny.replace(/«/g,'“').replace(/»/g,'”');if(x.q!=='`'&&ny.includes(x.q))throw Error('Anførselstegn i '+f+': '+ny);
    if(!ID.has(ny)&&NORSK.test(ny.replace(NAVN,'').replace(/<[^>]*>/g,' '))&&/[a-zæøå]/i.test(ny))mangler.push(f+': '+ny.slice(0,150));k=k.slice(0,x.a)+ny+k.slice(x.b)}
  if(f==='historie.js')k=k.replace(/\/\/ ┌[\s\S]*?┘\n/,`// ┌──────────────────────────────────────────────────────────────┐
// │ TODO (Geir, 12.03.2014): Move the password to a vault before │
// │ anyone notices. Will do it tomorrow.                         │
// │ TODO (Stian, 2019): Will do it tomorrow.                     │
// │ TODO (Stian, 2023): Seriously. Tomorrow.                     │
// └──────────────────────────────────────────────────────────────┘
`);
  fs.writeFileSync(path.join(til,f),k)}
if(mangler.length){console.log('MULIG UOVERSATT ('+mangler.length+'):');for(const m of mangler)console.log('  '+m)}else console.log('Alt er oversatt.');
