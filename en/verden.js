// Tilstand, kart, bevegelse og tegnesløyfe
const $=i=>document.getElementById(i), KEY='akseptert-risiko-'+(JUL?'jul-':'')+'v1', TOPP='akseptert-risiko-'+(JUL?'jul-':'')+'topp';
const NYSPILL=()=>({dag:0,sik:35,led:55,nerv:75,bud:30,poeng:0,tiltak:{},flagg:{},lapper:[],klapp:0,gjort:[],kaffe:0,klappet:-1,hend:0,brukt:[]});
let S=NYSPILL(), krise=false, travel=false, fri=false, misjon=null, spiller={x:4.5,y:22.5,retn:3,gang:null}, igang=false;
const lagre=()=>{S.pos=[spiller.x,spiller.y];try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const hentLagret=()=>{try{return vask(JSON.parse(localStorage.getItem(KEY)))}catch(e){return null}};
const vent=ms=>new Promise(r=>setTimeout(r,ms));

const B=42,H=38;
const ROM=[
 {id:'dir',navn:'The CEO’s office',x:1,y:2,w:8,h:8,g:'teppe',f:'#8a3642',v:'#e9d6b4'},
 {id:'styre',navn:'The boardroom',x:10,y:2,w:10,h:8,g:'teppe',f:'#23686c',v:'#d7e2dc'},
 {id:'ciso',navn:'Your office (the broom closet)',x:21,y:5,w:4,h:5,g:'betong',f:'#aaa193',v:'#cfc7b8'},
 {id:'server',navn:'The server room',x:26,y:2,w:7,h:8,g:'hev',f:'#59627a',v:'#b9c2d2'},
 {id:'it',navn:'The IT department',x:34,y:2,w:7,h:8,g:'teppe',f:'#5d4c8c',v:'#d3cbe4'},
 {id:'gang',navn:'The corridor',x:1,y:11,w:40,h:3,g:'lino',f:'#ddd6c6',v:'#f0e6d2'},
 {id:'resep',navn:'Reception',x:1,y:15,w:9,h:10,g:'tre',f:'#d6a062',v:'#f3e4c8'},
 {id:'land',navn:'The open-plan office',x:11,y:15,w:15,h:10,g:'teppe',f:'#5f8fb0',v:'#e6edf0'},
 {id:'kant',navn:'The canteen',x:27,y:15,w:8,h:10,g:'sjakk',f:'#f2e8d5',f2:'#d9705a',v:'#fbe9b8'},
 {id:'ark',navn:'The archive',x:36,y:15,w:5,h:10,g:'betong',f:'#7d766d',v:'#9a9186'},
 {id:'park',navn:'The car park',x:1,y:27,w:10,h:10,g:'asfalt',f:'#565b66',ute:1},
 {id:'jord',navn:'The field',x:11,y:27,w:18,h:10,g:'jord',f:'#7d5a3c',ute:1}
];
if(JUL){ROM[10].f='#cdd9e1';ROM[11].f='#e9f1f6'}
const DORER=[[4,10],[5,10],[14,10],[15,10],[22,10],[23,10],[29,10],[30,10],[37,10],[38,10],[4,14],[5,14],[17,14],[18,14],[19,14],[30,14],[31,14],[38,14],[39,14],[4,25],[5,25],[4,26],[5,26]];
const gulv=Array.from({length:H},()=>Array(B).fill(null)), stengt=Array.from({length:H},()=>Array(B).fill(true));
ROM.forEach(r=>{for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)gulv[y][x]=r});
const DOR={id:'dor',g:'dor',f:'#b98a52'}; DORER.forEach(([x,y])=>gulv[y][x]=DOR);
const M=(t,x,y,w=1,h=1,o={})=>({t,x,y,w,h,...o});
const MOBLER=[
 M('sjefspult',3,4,3,1),M('plante',1,2),M('plante',8,2),M('sofa',1,8,2,1,{f:'#3d2a4a'}),
 M('bord',12,4,6,3),M('flipp',18,8),M('plante',10,9),...[12,14,16].map(x=>M('krakk',x+.4,7.1,1,.8,{los:1})),
 M('pult',21,5,2,1,{frem:1,f:'#9a8a70'}),M('hylle',23,5,2,1),M('mopp',24,8),
 ...[26,27,28,30,31,32].map(x=>M('rack',x,3,1,1,{lapp:x===31})),...[26,27,31,32].map(x=>M('rack',x,7,1,1)),M('terminal',26,9),
 M('pult',34,4,2,1),M('pult',38,4,2,1),M('pcer',34,8,2,1),M('sekk',39,8,2,1),
 M('printer',12,11),M('vann',25,11),M('plante',1,11),M('plante',40,11),M('plante',34,11),
 M('disk',2,19,4,1,{skilt:'WELCOME',g:'#0f5c60'}),M('sofa',7,16,2,1),M('plante',9,18),M('sluse',1,22,2,1),M('sluse',7,22,3,1),
 ...[17,20,23].flatMap(y=>[12,15,20,23].map(x=>M('pult',x,y,2,1,{virus:x===12&&y===17}))),
 M('disk',28,17,4,1,{mat:1,g:'#c94f3a'}),M('kaffe',33,15),M('kjol',34,15),M('rundt',28,20,2,1),M('rundt',32,20,2,1,{f:'#5fa34a'}),M('rundt',30,23,2,1,{f:'#d9b56a'}),
 M('hylle',36,17,2,1),M('hylle',36,20,2,1),M('hylle',36,23,2,1),M('xp',39,16,2,1),M('esker',40,21),M('esker',40,23),
 M('bil',1,29,2,2,{f:'#2f7fd6',s:'YOU'}),M('bil',7,29,2,2,{f:'#1d1a22',s:'BOSS'}),M('bil',1,33,2,2,{f:'#b9b4a8',s:'1998'}),
 M('traktor',24,29,3,2),M('ball',13,34,1,1),M('ball',14,35,1,1),M('ball',27,35,1,1),M('flipp',19,29)
];
if(JUL)MOBLER.push(M('juletre',8,20,1,1,{s:1.2}),M('juletre',34,24),M('juletre',18,24),M('juletre',10,28,1,1,{s:1.25}),M('juletre',22,35,1,1,{s:1.3}),M('juletre',19,9),...[[7,20,'#27408f'],[9,20,'#d42a24',.55],[7,21,'#ffd23f',.5],[33,24,'#1d8a5b'],[17,24,'#d42a24'],[19,24,'#7b4fd0',.55],[18,9,'#1d8a5b',.55],[21,8,'#d42a24',.55],[39,5,'#27408f',.55]].map(([x,y,f,b])=>M('gave',x,y,1,1,{f,b,los:1})));
for(let y=0;y<H;y++)for(let x=0;x<B;x++)stengt[y][x]=!gulv[y][x];
MOBLER.forEach(m=>{if(!m.los)for(let y=m.y;y<m.y+m.h;y++)for(let x=m.x;x<m.x+m.w;x++)stengt[y][x]=true});
const romVed=(x,y)=>gulv[Math.floor(y)]?.[Math.floor(x)];
const vegg=(x,y)=>!romVed(x,y);

// Statisk lag
const RU=60, kart=document.createElement('canvas');
function tegnKart(){
  kart.width=B*RU;kart.height=H*RU;const c=kart.getContext('2d');c.scale(RU,RU);c.fillStyle='#12282c';c.fillRect(0,0,B,H);
  const frø=(x,y,k=1)=>{const v=Math.sin(x*127.1+y*311.7+k*74.7)*43758.5;return v-Math.floor(v)};
  for(let y=0;y<H;y++)for(let x=0;x<B;x++){const r=gulv[y][x];if(!r)continue;const a=frø(x,y);
    c.fillStyle=r.g==='sjakk'&&(x+y)%2?r.f2:r.f;c.fillRect(x-.01,y-.01,1.02,1.02);
    if(r.g==='teppe'){c.fillStyle='#ffffff12';for(let i=0;i<4;i++)c.fillRect(x+.12+(i%2)*.5,y+.12+(i>>1)*.5,.12,.12);if((x+y)%2){c.fillStyle='#0000000d';c.fillRect(x,y,1,1)}}
    if(r.g==='lino'){c.fillStyle=(x+y)%2?'#ffffff30':'#0000000a';c.fillRect(x,y,1,1);if(y===12){c.fillStyle='#0f5c6022';c.fillRect(x,y+.35,1,.3)}}
    if(r.g==='hev'){c.strokeStyle='#0003';c.lineWidth=.04;c.strokeRect(x+.02,y+.02,.96,.96);c.fillStyle='#0002';if(a>.6)for(let i=0;i<9;i++)sirk(c,x+.25+(i%3)*.25,y+.25+(i/3|0)*.25,.04,'#0003')}
    if(r.g==='tre'){c.fillStyle=a>.5?'#ffffff1c':'#00000010';c.fillRect(x,y,1,.5);c.fillStyle='#0000001c';c.fillRect(x,y+.49,1,.03);c.fillRect(x,y+.98,1,.03);c.fillRect(x+a,y,.03,.5);c.fillRect(x+(a*3%1),y+.5,.03,.5)}
    if(r.g==='betong'){sirk(c,x+a,y+.5,.3,'#ffffff0e',.2);if(a>.8){c.strokeStyle='#0002';c.lineWidth=.03;c.beginPath();c.moveTo(x,y+a);c.lineTo(x+.5,y+.4);c.lineTo(x+.8,y+.6);c.stroke()}}
    if(r.g==='asfalt'){for(let i=0;i<5;i++)sirk(c,x+frø(x,y,i),y+frø(y,x,i),.03,'#ffffff1c')}
    if(r.g==='jord'){c.fillStyle=JUL?'#cbd9e3':'#5e4129';for(let i=0;i<3;i++)c.fillRect(x,y+.1+i*.34,1.01,JUL?.05:.12);c.fillStyle=JUL?'#fff':'#a07a52';for(let i=0;i<3;i++)c.fillRect(x,y+.06+i*.34,1.01,.04);;if(a<.08){sirk(c,x+.4,y+.6,.13,'#d9b56a',.1);sirk(c,x+.6,y+.55,.1,'#c9a050',.08)}}
  }
  for(let y=28;y<36;y++)for(let x=12;x<28;x++){const a=frø(x,y);if(a>.8){const u=frø(y,x,5);sirk(c,x+u,y+a*.8,.2+u*.7,'#f4f8fb',.12+u*.2);sirk(c,x+u+.4,y+a*.8+.1,.2+u*.3,'#f4f8fb',.14)}}
  c.fillStyle=JUL?'#aebcc6':'#fff';for(const y of[28.6,32.6])for(const x of[1,3.2,6.8,9])c.fillRect(x,y,.08,2.6);
  // tepper og detaljer
  rr(c,2,5.6,5,3,.2,'#0002');rr(c,5.6,6.4,2.6,1.3,.6,'#3f9a57');sirk(c,7.6,7,.11,'#12301c',.08);sirk(c,6.1,7.1,.07,'#fff');c.fillStyle='#e4382d';c.fillRect(7.58,6.2,.04,.8);c.beginPath();c.moveTo(7.62,6.2);c.lineTo(8,6.35);c.lineTo(7.62,6.5);c.fill();
  c.strokeStyle='#e4382d';c.lineWidth=.07;c.beginPath();c.moveTo(28.5,4);c.bezierCurveTo(29,6,27.5,6,28.5,7.5);c.stroke();c.strokeStyle='#ffe04a';c.beginPath();c.moveTo(30.4,4);c.bezierCurveTo(29.6,5.4,31,6.2,30.8,8);c.stroke();
  // vinduslys på gulvet
  c.fillStyle='#fff3c81f';for(const[x,y]of[[2.4,2],[5.8,2],[11.5,2],[16.5,2],[36,2]]){c.beginPath();c.moveTo(x,y);c.lineTo(x+1.4,y);c.lineTo(x+2.6,y+3.4);c.lineTo(x+1,y+3.4);c.fill()}
  // gulvskrift mot rommene i nederste rekke
  for(const[s,x]of[['Reception',5],['Open plan',18.5],['Canteen',31],['Archive',39]])tekst(c,s,x,13.5,.4,'#0f5c60');
  // vegger
  for(let y=0;y<H;y++)for(let x=0;x<B;x++){ if(gulv[y][x])continue;
    const ned=gulv[y+1]?.[x],opp=gulv[y-1]?.[x];let nær=false;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if(gulv[y+i]?.[x+j])nær=true;
    if(!nær&&!gulv[y+2]?.[x])continue;
    if(y>26||(y===26&&x>B)){ // hekk
      rr(c,x-.05,y-.05,1.1,1.1,.2,'#1d4a35');for(let i=0;i<5;i++)sirk(c,x+frø(x,y,i),y+frø(y,x,i+9),.22,i%2?'#2a6547':'#235a3e');if(frø(x,y,3)>.5)sirk(c,x+.5,y+.3,.25,'#f4f8fb',.12);continue }
    c.fillStyle='#3b2f42';c.fillRect(x-.01,y-.01,1.02,1.02);
    if(ned){const full=!opp,v=ned.v||(ned.ute?'#a35b46':'#f0e6d2'),t=full?0:.32;c.fillStyle=v;c.fillRect(x-.01,y+t,1.02,1-t);
      if(ned.ute){c.fillStyle='#0002';for(let i=0;i<4;i++)c.fillRect(x,y+t+i*.25,1,.03)}
      c.fillStyle='#0001';c.fillRect(x-.01,y+t,1.02,.1);c.fillStyle='#6b4a36';c.fillRect(x-.01,y+.9,1.02,.1);}
  }
  for(let y=1;y<H;y++)for(let x=0;x<B;x++)if(gulv[y][x]&&!gulv[y-1][x]){const g=c.createLinearGradient(0,y,0,y+.5);g.addColorStop(0,'#0005');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(x,y,1,.5)}
  for(let y=1;y<H;y++)for(let x=1;x<B;x++)if(gulv[y][x]&&!gulv[y][x-1]){const g=c.createLinearGradient(x,0,x+.3,0);g.addColorStop(0,'#0003');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(x,y,.3,1)}
  DORER.forEach(([x,y])=>{c.fillStyle='#6b4a36';c.fillRect(x,y,1,.1);c.fillRect(x,y+.9,1,.1)});
  // vinduer, bilder, skilt
  for(const x of[2.4,5.8,11.5,16.5,36]){rr(c,x,1.1,1.4,.62,.04,'#6b4a36');rr(c,x+.07,1.17,1.26,.48,.02,JUL?'#23406b':'#a9dcea');c.fillStyle='#fff9';c.beginPath();c.moveTo(x+.3,1.65);c.lineTo(x+.6,1.17);c.lineTo(x+.8,1.17);c.lineTo(x+.5,1.65);c.fill()}
  rr(c,4.05,1.02,1.5,.8,.04,'#c9973a');rr(c,4.13,1.1,1.34,.64,.02,'#23686c');c.save();c.translate(4.8,2.02);c.scale(.011,.011);c.beginPath();c.rect(-60,-83,120,58);c.clip();person(c,FOLK.preben,{skygge:0,glad:1});c.restore();
  rr(c,13.4,1.03,2.7,.8,.04,'#1d1a22');rr(c,13.48,1.1,2.54,.65,.02,'#fff');tekst(c,'All is green.',14.75,1.43,.27,'#1d8a5b');
  const skilt=(s,x,y)=>{const w=s.length*.145+.3;rr(c,x,y,w,.34,.03,'#1d1a22');tekst(c,s,x+w/2,y+.18,.21,'#fff')};
  skilt('CEO',2.2,10.42);skilt('Boardroom',12.2,10.42);skilt('CISO (closet)',19.1,10.42);skilt('Server',27.4,10.42);skilt('IT',36.2,10.42);
  rr(c,38.6,1.08,1.5,.66,.02,'#e98b3a');tekst(c,'HAVE YOU TRIED',39.35,1.28,.15,'#fff');tekst(c,'OFF AND ON?',39.35,1.54,.18,'#fff');
  rr(c,34.06,1.05,1.86,.72,.02,'#e4382d');rr(c,34.12,1.11,1.74,.6,.01,'#fff');tekst(c,'NO PASSWORDS',34.99,1.28,.21,'#e4382d');tekst(c,'IN SOURCE CODE',34.99,1.54,.21,'#1d1a22');
  rr(c,12,14.4,1.9,.46,.02,'#fff');tekst(c,'0 days since a click',12.95,14.64,.17,'#e4382d');rr(c,21,14.4,2.2,.46,.02,'#ffe04a');tekst(c,'Think before you click*',22.1,14.64,.17);
  rr(c,6.6,14.38,2.5,.46,.02,'#0f5c60');tekst(c,'DINGSVERK AS',7.85,14.62,.26,'#fff');
  rr(c,1.5,14.36,1.5,.54,.03,'#c9973a');rr(c,1.57,14.42,1.36,.42,.02,'#fffdf4');tekst(c,'CISO',2.25,14.64,.3,'#8a6414');
  tekst(c,'DINGSVERK AS',8.4,26.5,.44,'#fff');
}

// Folk i huset
const LYS=[];if(JUL)for(let y=1;y<26;y++)for(let x=0;x<B;x++)if(!gulv[y][x]&&gulv[y+1]?.[x]&&!gulv[y+1][x].ute){const o=gulv[y-1]?.[x]?.36:.06;for(const d of[.17,.5,.83])LYS.push([x+d,y+o+Math.sin(d*Math.PI)*.13,x*3+d*3|0])}
const NPC={};
function folk(id,x,y,o={}){NPC[id]={id,x,y,hx:x,hy:y,retn:0,gang:null,r:2.3,...o}}
folk('preben',4.5,3.5);folk('gunn',14.9,3.6);folk('stian',35,3.6);folk('bjarne',13,16.5);folk('synne',21,16.5);folk('kim',24,16.5);folk('lill',16,19.5);
folk('odd',3.6,18.5);folk('solveig',30,16.4);folk('ragna',20,12.6,{r:1.6,vandre:1});folk('hund',17.8,21.5,{r:1.5,vandre:1,hund:1});
let LAPPER=[[2.4,9.5,'preben / preben'],[19.5,2.5,'Summer2026!'],[24.5,7.4,'DontWriteThisDown1'],[29.5,4.6,'admin / admin'],[40.4,7.4,'Password123 (new: Password124)'],[9.45,15.7,'Alarm code: 1234. Secret!'],[25.4,24.4,'Same as last time'],[27.5,24.5,'Coffee4Ever'],[38.4,22.5,'Geir2009 (DO NOT CHANGE)'],[28.3,28.5,'Tractor1']];

// Ting man kan bruke
const TING=[
 {id:'pc',navn:'Your PC',x:22,y:6.2,r:1.5},{id:'ut',navn:'Your car',x:2,y:31.3,r:1.7},{id:'kaffe',navn:'The coffee machine',x:33.5,y:16.2,r:1.4},
 {id:'xp',navn:'The XP machine',x:40,y:17.2,r:1.4},{id:'printer',navn:'The printer',x:12.5,y:12.2,r:1.2},{id:'server',navn:'The server racks',x:29.5,y:5,r:1.7},{id:'bord',navn:'The meeting table',x:15,y:7.4,r:1.5},
 {id:'golf',navn:'The golf hole',x:6.6,y:7,r:1},{id:'bøtte',navn:'The bucket',x:24.2,y:9,r:.9},{id:'geir',navn:'Geir’s server',x:31.5,y:4.3,r:1.1},{id:'terminal',navn:'The terminal',x:26.5,y:9.4,r:1.5},{id:'plakat',navn:'The poster',x:35.6,y:2.1,r:1.3},{id:'jord',navn:'The tractor',x:25.5,y:31.4,r:1.3}
];
const finn=id=>NPC[id]||TING.find(t=>t.id===id);

// Veifinning
function ser(x1,y1,x2,y2){const n=Math.ceil(Math.hypot(x2-x1,y2-y1)*4);for(let i=1;i<n;i++)if(vegg(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n))return false;return true}
// Rett ut sikksakk: hopp over punkter det er fri bane forbi
function rettUt(fx,fy,L){
  const fri=(ax,ay,bx,by)=>{const n=Math.ceil(Math.hypot(bx-ax,by-ay)*7);for(let i=1;i<=n;i++)if(!kan(ax+(bx-ax)*i/n,ay+(by-ay)*i/n))return false;return true};
  const ut=[];let x=fx,y=fy,i=0;while(i<L.length){let k=i;for(let j=i+1;j<L.length;j++)if(fri(x,y,L[j][0],L[j][1]))k=j;ut.push(L[k]);[x,y]=L[k];i=k+1}return ut}
function vei(fx,fy,mål){
  const s=[Math.floor(fx),Math.floor(fy)],fra=new Map([[s[1]*B+s[0],-1]]),kø=[s];
  while(kø.length){const[x,y]=kø.shift();if(mål(x,y)){const ut=[];let k=y*B+x;while(k!==-1){ut.unshift([k%B+.5,(k/B|0)+.5]);k=fra.get(k)}ut.shift();return rettUt(fx,fy,ut)}
    for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=x+dx,ny=y+dy,k=ny*B+nx;if(nx<0||ny<0||nx>=B||ny>=H||stengt[ny][nx]||fra.has(k))continue;if(dx&&dy&&(stengt[y][nx]||stengt[ny][x]))continue;fra.set(k,y*B+x);kø.push([nx,ny])}}
  return null;
}
const veiTil=(a,t,r=t.r||1)=>vei(a.x,a.y,(x,y)=>Math.hypot(x+.5-t.x,y+.5-t.y)<=r-.15&&ser(x+.5,y+.5,t.x,t.y));
const kan=(x,y)=>{const r=.27;for(const[a,b]of[[-r,-r],[r,-r],[-r,.12],[r,.12]])if(stengt[Math.floor(y+b)]?.[Math.floor(x+a)]!==false)return false;return true};
function flytt(p,dx,dy){if(kan(p.x+dx,p.y))p.x+=dx;if(kan(p.x,p.y+dy))p.y+=dy}
function følg(p,dt,fart){ // langs p.vei i jevn fart, returnerer true når framme
  if(!p.vei?.length){p.gang=null;return true}
  let st=fart*dt,rx=0,ry=0;
  while(st>0&&p.vei.length){const[tx,ty]=p.vei[0],dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy);
    if(d>.001){rx=dx;ry=dy}
    if(d<=st){p.x=tx;p.y=ty;p.vei.shift();st-=d}else{p.x+=dx/d*st;p.y+=dy/d*st;st=0}}
  if(rx||ry){const ax=Math.abs(rx),ay=Math.abs(ry),side=p.retn===1||p.retn===2,vann=side?ax*1.5>ay:ax>ay*1.5;p.retn=vann?(rx<0?1:2):(ry<0?3:0)}
  p.gang=(p.gang??0)+dt*fart*3.1;return false;
}

// Styring
const taster={},stikke={på:false,x0:0,y0:0,dx:0,dy:0};let peker=null;
addEventListener('keydown',e=>{taster[e.key.toLowerCase()]=1;if(!igang)return;
  if([' ','enter','e'].includes(e.key.toLowerCase())){ if(!$('dlg').hidden&&!$('dv').children.length){e.preventDefault();$('dlg').click()} else if(!$('act').hidden&&$('ov').hidden&&$('dlg').hidden){e.preventDefault();$('act').click()} }
  if(/^[1-4]$/.test(e.key)&&!$('dlg').hidden)$('dv').children[e.key-1]?.click();
  if(e.key.startsWith('Arrow')&&e.target.tagName!=='INPUT')e.preventDefault()});
addEventListener('keyup',e=>delete taster[e.key.toLowerCase()]);addEventListener('blur',()=>{for(const k in taster)delete taster[k]});
const cv=$('c'),cx=cv.getContext('2d');let T=44,kam={x:4.5,y:20},bred=0,høy=0,dpr=1;
cv.addEventListener('pointerdown',e=>{if(peker!=null)return;peker=e.pointerId;try{cv.setPointerCapture(peker)}catch(_){ }Object.assign(stikke,{på:false,x0:e.clientX,y0:e.clientY,dx:0,dy:0})});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==peker)return;const dx=e.clientX-stikke.x0,dy=e.clientY-stikke.y0,d=Math.hypot(dx,dy);if(d>12)stikke.på=true;if(stikke.på){const m=Math.min(1,d/46);stikke.dx=dx/d*m;stikke.dy=dy/d*m;stikke.d=d}});
const slipp=e=>{if(e.pointerId!==peker)return;peker=null;const trykk=!stikke.på&&e.type==='pointerup';stikke.på=false;stikke.dx=stikke.dy=0;
  if(trykk&&kanGå()){const wx=(e.clientX-bred/2)/T+kam.x,wy=(e.clientY-høy/2)/T+kam.y;let best=null,bd=1.1;
    if(!misjon)for(const t of[...Object.values(NPC),...TING]){if(t.borte)continue;const d=Math.hypot(t.x-wx,(t.y-(NPC[t.id]?.7:.3)-wy)*.8);if(d<bd){bd=d;best=t}}
    if(best){if(Math.hypot(best.x-spiller.x,best.y-spiller.y)<=(best.r||1.4)&&ser(spiller.x,spiller.y,best.x,best.y))bruk(best);else{spiller.vei=veiTil(spiller,best);spiller.mål=best}}
    else{const gx=Math.floor(wx),gy=Math.floor(wy);spiller.mål=null;spiller.vei=stengt[gy]?.[gx]===false?vei(spiller.x,spiller.y,(x,y)=>x===gx&&y===gy):vei(spiller.x,spiller.y,(x,y)=>Math.hypot(x+.5-wx,y+.5-wy)<1.3)}
  }};
cv.addEventListener('pointerup',slipp);cv.addEventListener('pointercancel',slipp);
const stress=()=>!igang?0:S.nerv>=62?0:S.nerv>=42?1:S.nerv>=20?2:3;
let flyt=[],mus=null,tTegn=0,disko=0,koffein=0,hTid=14;
const kanGå=()=>igang&&(!travel||fri);

let nær=null,klokke=0,rystelse=0;
function oppdater(dt){
  klokke+=dt;if(koffein>0)koffein-=dt;if(disko>0){disko-=dt;Lyd.fart=1.3;if(disko<=0)hud()}
  if(igang&&!travel&&!misjon&&!spiller.skript&&S.hend<3&&åpne().length&&(hTid-=dt)<0){hTid=16+Math.random()*12;avbrudd()}
  if(spiller.skript) spiller.skript(spiller,dt);
  else if(kanGå()){
    let dx=stikke.dx+(taster.arrowright||taster.d?1:0)-(taster.arrowleft||taster.a?1:0),dy=stikke.dy+(taster.arrowdown||taster.s?1:0)-(taster.arrowup||taster.w?1:0);const l=Math.hypot(dx,dy);
    if(l>.12){spiller.vei=null;spiller.mål=null;const m=Math.min(1,l),f=(koffein>0?7.5:5)*dt*m/l;flytt(spiller,dx*f,dy*f);spiller.retn=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0);spiller.gang=(spiller.gang??0)+dt*14*m}
    else if(spiller.vei){if(følg(spiller,dt,koffein>0?7.5:5)){spiller.vei=null;const m=spiller.mål;spiller.mål=null;if(m&&!misjon&&Math.hypot(m.x-spiller.x,m.y-spiller.y)<(m.r||1.4)+.4)bruk(m)}}
    else spiller.gang=null;
  } else spiller.gang=null;
  for(const n of Object.values(NPC)){
    if(n.skript){n.skript(n,dt);continue}
    if(n.vandre&&!(travel&&!fri)){ n.pause=(n.pause??1)-dt; if(n.vei)(følg(n,dt,n.hund?2.6:1.3))&&(n.vei=null,n.pause=2+Math.random()*4);
      else if(n.pause<0){const r=n.hund?ROM[7]:ROM[5],x=r.x+Math.floor(Math.random()*r.w),y=r.y+Math.floor(Math.random()*r.h);if(!stengt[y][x])n.vei=vei(n.x,n.y,(a,b)=>a===x&&b===y)} }
    else n.gang=null;
    if(n.boble&&(n.boble.t-=dt)<0)n.boble=null;
  }
  // små utbrudd i landskapet
  if(!travel&&igang&&Math.random()<dt*.16){const l=SMÅPRAT,[id,s]=l[Math.random()*l.length|0],n=NPC[id];if(n&&!n.boble&&!n.borte)n.boble={s,t:3.4}}
  for(let i=0;i<LAPPER.length;i++)if(igang&&!travel&&!S.lapper.includes(i)&&Math.hypot(LAPPER[i][0]-spiller.x,LAPPER[i][1]-spiller.y)<.75){S.lapper.push(i);S.poeng+=20;Lyd.fx('plukk');toast(`Password note ${S.lapper.length} of ${LAPPER.length}: “${LAPPER[i][2]}”`);if(S.lapper.length===LAPPER.length){S.poeng+=200;toast('All the password notes! Try Geir’s server','pluss')}}
  misjon?.oppdater(dt);
  // nærmeste ting
  let ny=null;if(igang&&!travel&&!misjon){let bd=99;for(const t of[...Object.values(NPC),...TING]){if(t.borte)continue;const d=Math.hypot(t.x-spiller.x,t.y-spiller.y),q=åpne().some(o=>o.hvem===t.id);if(d<=(t.r||1.4)&&d-(q?3:0)<bd&&ser(spiller.x,spiller.y,t.x,t.y)){bd=d-(q?3:0);ny=t}}}
  if(ny!==nær){nær=ny;const a=$('act');a.hidden=!ny;if(ny)a.textContent=NPC[ny.id]?(ny.hund?'Pat Firewall':'Talk to '+fornavn(ny.id)):verb(ny.id)}
  else if(!ny&&!$('act').hidden)$('act').hidden=true;
  if(rystelse>0)rystelse-=dt;
}
const fornavn=id=>FOLK[id].navn.split(/[ ,]/)[0];
$('act').onclick=()=>nær&&bruk(nær);

function tegn(){
  const w=cv.clientWidth,h=cv.clientHeight;dpr=Math.min(2,devicePixelRatio||1);if(w!==bred||h!==høy||cv.width!==Math.round(w*dpr)){bred=w;høy=h;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);T=Math.max(38,Math.min(66,Math.min(w/8.6,h/8.2)))}
  const snakk=!$('dlg').hidden||travel&&!fri&&igang&&ov.hidden, my=spiller.y+(snakk?h/T*.16:-.4);
  const kf=1-Math.exp(-7.5*Math.min(.1,Math.max(0,klokke-(kam.t??klokke))));kam.t=klokke;kam.x+=(spiller.x-kam.x)*kf;kam.y+=(my-kam.y)*kf;
  const rx=rystelse>0?(Math.random()-.5)*.2:0,c=cx;c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#12282c';c.fillRect(0,0,w,h);
  c.setTransform(T*dpr,0,0,T*dpr,(w/2-(kam.x+rx)*T)*dpr,(h/2-kam.y*T)*dpr);
  c.drawImage(kart,0,0,B,H);
  if(JUL)for(const[x,y,i]of LYS)if(Math.abs(x-kam.x)<w/T/2+1&&Math.abs(y-kam.y)<h/T/2+1){const p=Math.sin(klokke*3+i*1.9)>-.3;sirk(c,x,y,.055,p?['#ffd23f','#ff5a4a','#5fc4ff','#7fe08a'][i%4]:'#6a5f55')}
  const vx=w/T/2+3,vy=h/T/2+3,inn=(x,y)=>Math.abs(x-kam.x)<vx&&Math.abs(y-kam.y)<vy,L=[];
  for(const m of MOBLER)if(inn(m.x+m.w/2,m.y+m.h/2))L.push([m.y+m.h-.02,()=>MOB[m.t](c,m,klokke)]);
  LAPPER.forEach(([x,y],i)=>{if(!S.lapper.includes(i)&&inn(x,y))L.push([y-.3,()=>{c.save();c.translate(x,y);c.rotate(.12*Math.sin(klokke*2+i));rr(c,-.17,-.17,.36,.36,.02,'#0003');rr(c,-.19,-.2,.36,.36,.02,'#ffe04a');c.fillStyle='#1d1a22';c.fillRect(-.12,-.1,.22,.035);c.fillRect(-.12,-.01,.16,.035);c.restore()}])});
  const fig=(p,L0)=>{c.save();c.translate(p.x,p.y+.1);c.scale(.0165,.0165);if(p.hund)hund(c,klokke,!!p.vei);else person(c,L0,{retn:p.retn,gang:p.gang,blunk:(klokke+p.x)%4<.12,...p.uttrykk});c.restore()};
  for(const n of Object.values(NPC))if(!n.borte&&inn(n.x,n.y))L.push([n.y,()=>fig(n.id==='preben'&&S.led<30?{...n,uttrykk:{sint:1,...n.uttrykk}}:n,FOLK[n.som||n.id])]);
  L.push([spiller.y,()=>fig({...spiller,x:spiller.x+(koffein>0?Math.sin(klokke*60)*.05:0),uttrykk:{stress:stress(),bærer:spiller.prop,taster:spiller.taster}},FOLK.deg)]);
  misjon?.lag?.(c,L);
  L.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]());
  // oppdragsmarkører
  const mk=(x,y,f='#e4382d')=>{const b=Math.sin(klokke*4)*.08;c.save();c.translate(x,y+b);c.beginPath();c.moveTo(0,0);c.lineTo(-.26,-.36);c.quadraticCurveTo(-.4,-.95,0,-.98);c.quadraticCurveTo(.4,-.95,.26,-.36);c.closePath();c.fillStyle=f;c.fill();c.lineWidth=.06;c.strokeStyle='#fff';c.stroke();rr(c,-.055,-.82,.11,.32,.04,'#fff');sirk(c,0,-.38,.065,'#fff');c.restore()};
  const peke=[];if(igang&&!misjon&&!travel)for(const o of åpne()){const t=finn(o.hvem);if(t)peke.push([t.x,t.y-(NPC[t.id]?1.75:1.2)])}
  if(igang&&!misjon&&!travel&&S.lapper.length===LAPPER.length&&!S.flagg.geirvenn)peke.push([31.5,2.4]);
  misjon?.mål?.().forEach(m=>peke.push(m));
  peke.forEach(p=>mk(...p));
  for(const n of Object.values(NPC))if(n.boble&&inn(n.x,n.y)&&!snakk){const b=n.boble.s,bw=Math.min(5,b.length*.135+.5);rr(c,n.x-bw/2,n.y-2.45,bw,.5,.14,'#fff');c.beginPath();c.moveTo(n.x-.12,n.y-1.97);c.lineTo(n.x+.12,n.y-1.97);c.lineTo(n.x,n.y-1.78);c.fill();tekst(c,b,n.x,n.y-2.19,.25,INK,'center',500)}
  const dT=Math.min(.05,Math.max(0,klokke-tTegn));tTegn=klokke;
  if(mus){mus.t+=dT;const X=mus.x+mus.t*4.6,Y=mus.y+Math.sin(mus.t*9)*.06;c.save();c.translate(X,Y);sirk(c,0,.06,.17,'#0003',.05);c.strokeStyle='#e79aa6';c.lineWidth=.035;c.beginPath();c.moveTo(-.14,0);c.quadraticCurveTo(-.3,-.12+Math.sin(mus.t*30)*.05,-.42,0);c.stroke();sirk(c,0,-.03,.17,'#8d8794',.1);sirk(c,.15,-.05,.09,'#a29cab',.08);sirk(c,.1,-.14,.055,'#e79aa6');sirk(c,.19,-.07,.018,INK);sirk(c,.24,-.04,.02,'#e79aa6');c.restore();if(mus.t>1.7)mus=null}
  flyt=flyt.filter(p=>(p.t+=dT)<1.3);for(const p of flyt){const y=p.y-p.t*1.1,x=p.x+Math.sin(p.t*5+p.x*9)*.12;c.save();c.globalAlpha=Math.min(1,(1.3-p.t)*2.2);c.translate(x,y);
    if(p.f==='hjerte'){c.beginPath();c.moveTo(0,.17);c.bezierCurveTo(-.3,-.05,-.16,-.27,0,-.1);c.bezierCurveTo(.16,-.27,.3,-.05,0,.17);c.fillStyle='#e4382d';c.fill()}
    else if(p.f==='note'){c.strokeStyle='#1d1a22';sirk(c,0,.08,.085,'#1d1a22',.065);c.lineWidth=.045;c.beginPath();c.moveTo(.075,.08);c.lineTo(.075,-.2);c.lineTo(.2,-.12);c.stroke()}
    else if(p.f==='fil'){rr(c,-.12,-.16,.24,.31,.02,'#fff');c.strokeStyle=INK;c.lineWidth=.03;c.stroke();c.fillStyle='#5f8fb0';for(let i=0;i<3;i++)c.fillRect(-.07,-.08+i*.07,.14,.025)}
    else if(p.f==='ring'){c.strokeStyle='#fff';c.lineWidth=.05;c.beginPath();c.arc(0,.1,.1+p.t*.25,-2.4,-.7);c.stroke()}
    else sirk(c,0,0,.06+(p.f==='damp'?p.t*.1:0),'#ffffffcc');c.restore()}
  misjon?.over?.(c);
  if(JUL&&kam.y>18){for(let i=0;i<110;i++){const X=(i*7.31+Math.sin(klokke*.7+i)*.5+30)%30,Y=27+(i*3.77+klokke*(.7+i%5*.18))%10;sirk(c,X,Y,.035+i%3*.017,'#fff')}}
  c.setTransform(dpr,0,0,dpr,0,0);
  // piler i skjermkanten
  for(const[px,py]of peke){const sx=(px-kam.x)*T+w/2,sy=(py-kam.y)*T+h/2,m=34,topp=150;if(sx>10&&sx<w-10&&sy>60&&sy<h-10)continue;const a=Math.atan2(sy-h/2,sx-w/2),X=Math.max(m,Math.min(w-m,sx)),Y=Math.max(topp,Math.min(h-m-60,sy));c.save();c.translate(X,Y);c.rotate(a);sirk(c,0,0,20,'#e4382d');c.beginPath();c.moveTo(12,0);c.lineTo(-5,-9);c.lineTo(-5,9);c.fillStyle='#fff';c.fill();c.restore()}
  if(disko>0){c.fillStyle='#1a083866';c.fillRect(0,0,w,h);c.globalCompositeOperation='screen';for(let i=0;i<9;i++){const X=w*(.5+.55*Math.sin(klokke*.9+i*2.1)),Y=h*(.5+.5*Math.cos(klokke*.7+i*1.7));sirk(c,X,Y,46+i%3*14,`hsla(${(i*80+klokke*40)%360},90%,60%,.42)`)}c.globalCompositeOperation='source-over'}
  if(krise){c.fillStyle=`rgba(228,30,20,${.13+.12*Math.sin(klokke*5)})`;c.fillRect(0,0,w,h)}
  if(stikke.på&&kanGå()){sirk(c,stikke.x0,stikke.y0,46,'#fff3');const m=Math.min(46,stikke.d||0);sirk(c,stikke.x0+stikke.dx*46,stikke.y0+stikke.dy*46,22,'#fffb')}
}

// Skilt og målere
const MÅL=[['sik','Security','#1d8a5b'],['led','Bosses','#27408f'],['nerv','Nerves','#e4382d'],['bud','Budget','#e0a100']];
function hud(){
  $('maal').innerHTML=MÅL.map(([k,n,f])=>`<div class="${k!=='bud'&&S[k]<20?'lav':''}">${n}<p><i style="--v:${Math.min(100,S[k])}%;--k:${f}"></i><b>${S[k]}${k==='bud'?'k':''}</b></p></div>`).join('');
  $('puls').hidden=!(igang&&S.nerv<18);Lyd.fart=!igang||S.nerv>=38?1:S.nerv>=18?1.12:1.28;
  const o=DAGER[S.dag].oppdrag.filter(q=>!q.etter||S.gjort.includes(q.etter)),l=$('lapp'),åp=l.getAttribute('aria-expanded')==='true';
  const igjen=o.filter(q=>!S.gjort.includes(q.id)).length;
  l.innerHTML=`<strong>${DAGER[S.dag].navn}${åp?'':`: ${igjen} left`}</strong>`+(åp?o.map(q=>`<span class="${S.gjort.includes(q.id)?'ok':''}">${q.tekst}</span>`).join('')+(igjen?'':'<span>Drive home (your car is in the car park)</span>'):'');
}
$('lapp').onclick=()=>{const l=$('lapp');l.setAttribute('aria-expanded',l.getAttribute('aria-expanded')!=='true');hud()};
function toast(s,k=''){const d=document.createElement('div');d.textContent=s;d.className=k;$('toasts').append(d);setTimeout(()=>d.remove(),2400)}
const HUMØR=['Well rested. Suspiciously well rested.','A bit tired. The eye only twitches in meetings.','Sweating in time with the printer.','Hearing logs that don’t exist.'];
$('fjes').onclick=()=>toast(HUMØR[stress()],S.nerv<38?'minus':'');
let føl={t:0};
function fjes(){const c=$('fjes').firstElementChild.getContext('2d'),s=stress(),n=klokke;c.setTransform(1,0,0,1,0,0);c.fillStyle=['#7fc4bf','#e8d38a','#f0a86a','#e4604f'][s];c.fillRect(0,0,116,116);c.translate(58+Math.round(Math.sin(n*.7))*3,JUL?190:182);c.scale(JUL?1.7:1.85,JUL?1.7:1.85);const f=n<føl.t?føl.u:{};person(c,FOLK.deg,{skygge:0,blunk:n%3.1<.12,stress:s,...f})}
function fx(o){const sum=(o.sik||0)+(o.led||0)+(o.nerv||0);føl={t:klokke+1.6,u:sum>2?{glad:1,stress:Math.min(1,stress())}:sum<-2?{sjokk:1}:{}};for(const[k,n]of MÅL){const v=Math.round(o[k]||0);if(!v)continue;S[k]=Math.max(0,k==='bud'?S[k]+v:Math.min(100,S[k]+v));toast(`${n} ${v>0?'+':'−'}${Math.abs(v)}${k==='bud'?'k':''}`,v>0?'pluss':'minus')}if(o.poeng)S.poeng+=Math.round(o.poeng);hud()}

// Samtaler
let snakker=null;
const pctx=$('pc').getContext('2d');
function portrett(){if(!snakker)return;const c=pctx,L=FOLK[snakker.id];c.setTransform(1,0,0,1,0,0);c.fillStyle=snakker.id==='hund'?'#ffe04a':['#7fc4bf','#f2b84a','#f0a08c','#a9b8e0'][snakker.id.length%4];c.fillRect(0,0,240,240);
  if(snakker.id==='hund'){c.translate(105,190);c.scale(3.2,3.2);hund(c,klokke);return}
  c.translate(120,305);c.scale(3.15,3.15);person(c,L,{skygge:0,prat:snakker.skriver?Math.abs(Math.sin(klokke*13)):0,blunk:klokke%3.7<.13,...(snakker.id==='deg'?{stress:stress(),bærer:spiller.prop}:{bærer:NPC[snakker.id]?.uttrykk?.bærer}),...snakker.u})}
const blip=(id,ch,loft)=>{if(id==='hund'){if(Math.random()<.3)Lyd.fx('voff')}else Lyd.stemme(FOLK[id]?.ton||240,ch,loft,.8)};
// Bare lyd, for replikker inne i minispillene
function babl(id,s){const v=s.toLowerCase().match(/[aeiouyæøå]/g)||[];let i=0;const n=Math.min(16,v.length),ur=setInterval(()=>{if(i>=n)return clearInterval(ur);blip(id,v[i++],0)},92)}
function si(id,s,u={},valg,auto){return new Promise(res=>{let sist=0;Lyd.demp(true);
  const d=$('dlg'),x=$('dx'),v=$('dv');d.hidden=false;v.innerHTML='';$('dm').hidden=true;$('dn').textContent=id==='hund'?'Firewall, office dog':FOLK[id].navn;snakker={id,u,skriver:true};x.textContent='';$('act').hidden=true;nær=null;d.scrollTop=0;
  let i=0;const ferdig=()=>{clearInterval(ur);x.textContent=s;snakker.skriver=false;if(valg){v.innerHTML=valg.map((t,i)=>`<button data-i="${i}">${t}</button>`).join('')}else $('dm').hidden=false;klar=Date.now();if(auto)autoUr=setTimeout(()=>slutt(),650+s.length*13)};let autoUr;let klar=0;
  const ur=setInterval(()=>{i+=2;x.textContent=s.slice(0,i);const v=s.slice(i-2,i).toLowerCase().match(/[aeiouyæøå]/);if(v&&performance.now()-sist>88){sist=performance.now();blip(id,v[0],(/\?\s*$/.test(s)&&i>s.length-12?4:0)+(u.sjokk?3:u.sint?-2:0))}if(i>=s.length)ferdig()},32);
  d.onclick=e=>{if(!klar){ferdig();return}if(Date.now()-klar<120)return;if(valg){const b=e.target.closest('[data-i]');if(!b)return;slutt(+b.dataset.i)}else slutt()};
  const slutt=r=>{clearTimeout(autoUr);clearInterval(ur);Lyd.demp(false);if(!auto)Lyd.fx('klikk');d.onclick=null;d.hidden=true;v.innerHTML='';snakker=null;res(r)};
})}
const velg=async(id,s,valg,u)=>{const i=await si(id,s,u,valg),r=REPLIKK[valg[i]];if(r||id!=='deg')await si('deg',r||valg[i].replace(/^[«“]|[»”]$/g,'').replace(/([^.!?…)])$/,'$1.'),{},null,true);if(HANDLING[valg[i]])await HANDLING[valg[i]]();return i};

async function bruk(t){if(travel||misjon)return;travel=true;$('act').hidden=true;nær=null;spiller.vei=null;const n=NPC[t.id];
  const dx=t.x-spiller.x,dy=t.y-spiller.y;spiller.retn=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0);
  try{const o=åpne().find(o=>o.hvem===t.id);if(o){await o.kjør();if(!S.gjort.includes(o.id)&&!o.avbrutt)S.gjort.push(o.id);o.avbrutt=false;hud();lagre()}else{await prat(t);if(igang)lagre()}await sjekk()}
  catch(e){console.error(e)}finally{travel=false;fri=false;hud()}}

let forrige=0;
function sløyfe(ts){const dt=Math.min(.05,(ts-forrige)/1000||0);forrige=ts;
  if(!$('title').hidden){klokke+=dt;tittelbilde($('tc'),klokke)}else{oppdater(dt);document.body.classList.toggle('opptatt',travel&&!fri);tegn();portrett();fjes()}
  requestAnimationFrame(sløyfe)}
