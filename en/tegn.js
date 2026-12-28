// Alt som tegnes: folk, hund, møbler og tittelbildet
const INK='#2a2030';
const HUD=['#f3c7a4','#e9b48e','#c98d63','#8d5a3b','#f7d4b8'];
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}}
function sirk(c,x,y,r,f,ry){c.beginPath();c.ellipse(x,y,r,ry??r,0,0,7);if(f){c.fillStyle=f;c.fill()}}
function mork(hex,k=.8){const n=parseInt(hex.slice(1),16);return `rgb(${[n>>16,n>>8&255,n&255].map(v=>Math.min(255,v*k|0)).join()})`}
function tekst(c,s,x,y,str,f=INK,al='center',vekt=700){c.save();c.translate(x,y);c.scale(str/40,str/40);c.font=`${vekt} 40px Rubik,system-ui,sans-serif`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=f;c.fillText(s,0,0);c.restore()}

const FOLK={
 deg:{navn:'You',hud:0,har:'kort',hf:'#5b3a26',sk:'#e4382d',bu:'#2f3b55',skjegg:'#5b3a26',kort:1,ton:240},
 preben:{navn:'Preben Rask, group CEO',hud:1,har:'slikk',hf:'#d9b56a',sk:'#27408f',bu:'#1f2742',slips:'#ffb02e',jakke:1,smil:1,ton:180},
 gunn:{navn:'Gunn-Tove Øre, finance director',dame:1,hud:4,har:'bob',hf:'#b9b6bd',sk:'#6b2742',bu:'#33202c',briller:1,jakke:1,ton:330},
 stian:{navn:'Stian, the entire IT department',hud:0,har:'hette',hf:'#2b2b33',sk:'#3d3a49',bu:'#4a5a78',skjegg:'#7a4a2a',poser:1,ton:200},
 bjarne:{navn:'Bjarne Bilag, accounts',hud:1,har:'skalle',hf:'#9a8b7a',sk:'#d9c27a',bu:'#6b5a41',briller:1,slips:'#7a5030',ton:160},
 synne:{navn:'Synne Viral, marketing',dame:1,hud:2,har:'lang',hf:'#e0568a',sk:'#f59b2f',bu:'#2a2a38',smil:1,ton:400},
 kim:{navn:'Kim-Andre Provis, sales',hud:1,har:'slikk',hf:'#3a2418',sk:'#ffffff',bu:'#22304f',slips:'#e4382d',smil:1,ton:270},
 lill:{navn:'Lill-Mette Trivsel, HR',dame:1,hud:3,har:'krøll',hf:'#2d1b14',sk:'#4fae9b',bu:'#3b3b52',smil:1,ton:370},
 odd:{navn:'Odd, security and reception',hud:0,har:'caps',hf:'#1f3a5c',sk:'#2c5a88',bu:'#1d2738',bart:'#8a8178',ton:140},
 solveig:{navn:'Solveig, canteen',dame:1,hud:4,har:'bolle',hf:'#c9c2ba',sk:'#c94f4f',bu:'#5a4038',forkle:1,ton:310},
 ragna:{navn:'Ragna, cleaning',dame:1,hud:2,har:'skaut',hf:'#3f7fbf',sk:'#5f9bd0',bu:'#33475e',ton:290},
 torfinn:{navn:'Torfinn Avviksen, auditor',hud:4,har:'kort',hf:'#8c8c92',sk:'#7b7f72',bu:'#5b5e54',briller:1,slips:'#3c4038',jakke:1,ton:150},
 stige:{navn:'Man with ladder',hud:1,har:'hjelm',hf:'#ffd21f',sk:'#ff8a1f',bu:'#3a4358',vest:1,smil:1,ton:210},
 berit:{navn:'Berit Bolt, supplier',dame:1,hud:3,har:'bob',hf:'#1c1512',sk:'#3f8f5f',bu:'#2d3340',jakke:1,ton:350},
 pizza:{navn:'Pizza delivery',hud:0,har:'caps',hf:'#d43b2a',sk:'#d43b2a',bu:'#333',ton:300},
 konsulent:{navn:'“Kjell from computers”',hud:1,har:'slikk',hf:'#111',sk:'#222',bu:'#111',briller:1,ton:190},
 gamle:{navn:'Previous CISO',hud:1,har:'lue',hf:'#a33',sk:'#6b7a4a',bu:'#4a4030',skjegg:'#8a6a4a',stort:1,poser:1,ton:170},
 jonas:{navn:'Jonas (14)',hud:4,har:'caps',hf:'#7b4fd0',sk:'#48b0e0',bu:'#4a5a78',ton:420},
 geir:{navn:'Geir. THE Geir.',hud:2,har:'caps',hf:'#1d8a5b',sk:'#f59b2f',bu:'#f3efe6',briller:1,smil:1,bart:'#b9b6bd',ton:155},
 journalist:{navn:'Journalist, The Dings Post',dame:1,hud:2,har:'lang',hf:'#4a2c1a',sk:'#e9e4d6',bu:'#5a4a3a',briller:1,ton:340}
};

// Én figur, 100 enheter høy, føttene i (0,0). retn: 0 ned, 1 venstre, 2 høyre, 3 opp
function person(c,L,o={}){
  const st=o.stress||0;if(st){o={...o};L={...L};if(st>=1)L.poser=1;if(st>=2){L.smil=0;if(!o.glad)o.uro=1}if(st>=3)o.sjokk=1}
  const {retn=0,gang=null,prat=0,blunk=0,skygge=1}=o, hud=HUD[L.hud], s=gang==null?0:Math.sin(gang), bak=retn===3, side=retn===1||retn===2;
  c.save(); if(st>=3)c.translate(Math.sin(Date.now()/23)*1.1,0); if(retn===1)c.scale(-1,1);
  if(skygge)sirk(c,0,0,24,'#0003',8);
  c.lineWidth=2.6;c.strokeStyle=INK;c.lineJoin='round';c.lineCap='round';
  const dm=L.dame, bw=dm?15:17, f=side?7:0, b=gang==null?0:Math.abs(s)*-2.5;
  const S=()=>c.stroke();
  // bein
  for(const d of [-1,1]){const l=s*d*7; rr(c,(side?d*3-5+l*.9:d*7-6),-18,11,side?18:18+Math.min(0,-l*.6),3,L.bu);S(); rr(c,(side?d*3-5+l*.9:d*7-7),-6+(side?0:Math.min(0,-l*.6)),side?16:13,7,3,'#241d2b');}
  c.translate(0,b);
  // hår bak hodet
  if(L.har==='lang'){rr(c,-26,-84,52,46,18,L.hf);S()}
  if(L.har==='hestehale'){c.beginPath();c.moveTo(8,-86);c.quadraticCurveTo(40,-92,37,-60);c.quadraticCurveTo(36,-44,27,-38);c.quadraticCurveTo(28,-58,16,-74);c.closePath();c.fillStyle=L.hf;c.fill();S()}
  if(L.har==='fletter')for(const d of[-1,1])for(let i=0;i<4;i++){sirk(c,d*(23+i*.6),-60+i*8,5.4-i*.5,L.hf);S()}
  if(L.har==='hijab'){c.beginPath();c.moveTo(-26,-66);c.quadraticCurveTo(-27,-94,0,-94);c.quadraticCurveTo(27,-94,26,-66);c.quadraticCurveTo(27,-46,19,-38);c.lineTo(-19,-38);c.quadraticCurveTo(-27,-46,-26,-66);c.fillStyle=L.hf;c.fill();S()}
  if(L.har==='bolle'){sirk(c,0,-93,10,L.hf);S()}
  if(L.har==='hette'&&!bak){sirk(c,0,-65,27,L.sk,26);S()}
  // arm bak, kropp, arm foran
  const arm=(d)=>{c.save();c.translate(d*(side?2:bw),-43);c.rotate(side?s*d*.6:d*-.12+(o.tommel&&d<0?2.5:0));rr(c,-5.5,-2,11,25,5.5,L.sk);S();sirk(c,0,24,5.5,hud);S();if(o.tommel&&d<0){rr(c,-2.5,25,5,10,2.5,hud);S()}c.restore()};
  if(side)arm(-1);
  if(dm&&!side){c.beginPath();c.moveTo(-8,-49);c.quadraticCurveTo(-bw,-48,-bw,-38);c.quadraticCurveTo(-10.5,-29,-16,-13);c.lineTo(16,-13);c.quadraticCurveTo(10.5,-29,bw,-38);c.quadraticCurveTo(bw,-48,8,-49);c.closePath();c.fillStyle=L.sk;c.fill()}else rr(c,-bw,-48,bw*2,36,[12,12,6,6],L.sk);S();
  c.save();c.clip();rr(c,8,-50,12,40,0,'#0002');
  if(!bak){
    if(L.jakke){c.beginPath();c.moveTo(f-8,-49);c.lineTo(f,-26);c.lineTo(f+8,-49);c.fillStyle='#fff';c.fill()}
    if(L.forkle){rr(c,-11+f,-40,22,30,3,'#fff')}
    if(L.vest){c.fillStyle='#e9ff4d';c.fillRect(-17,-32,34,6);c.fillRect(-10,-50,5,40);c.fillRect(6,-50,5,40)}
    if(L.slips){c.beginPath();c.moveTo(f-3,-48);c.lineTo(f+3,-48);c.lineTo(f+4.5,-26);c.lineTo(f,-20);c.lineTo(f-4.5,-26);c.fillStyle=L.slips;c.fill()}
    if(L.kort){c.strokeStyle='#ffe04a';c.beginPath();c.moveTo(f-8,-49);c.lineTo(f,-32);c.lineTo(f+8,-49);c.stroke();rr(c,f-5,-33,10,13,2,'#fff');rr(c,f-3,-31,6,5,1,'#0f4346');c.strokeStyle=INK}
  }
  c.restore();
  if(!side){arm(-1);arm(1)} else arm(1);
  if(o.bærer&&o.bærer!=='server'&&!bak){const t=o.taster?Math.sin(Date.now()/45)*1.4:0,b=o.bærer,hånd=(x,y)=>{sirk(c,x,y,5.2,hud);S()};
    if(b==='laptop'){rr(c,-19,-43,38,24,3,'#c3c8d2');S();sirk(c,0,-31,3.4,'#fff');rr(c,-22,-20,44,5,2,'#8b919e');S();hånd(-18,-19+t);hånd(18,-19-t)}
    if(b==='telefon'){rr(c,9,-41,11,19,2.5,'#1d1a22');S();rr(c,11,-38.5,7,12,1,'#7cc7ea');hånd(15,-23+t)}
    if(b==='papir'){rr(c,-13,-44,27,27,1.5,'#fff');S();c.fillStyle='#8b8694';for(let i=0;i<4;i++)c.fillRect(-9,-39+i*5,i===3?10:19,1.8);hånd(-14,-24);hånd(15,-24+t)}
    if(b==='vafler'){sirk(c,0,-23,21,'#fff',6);S();for(const[x,y]of[[-7,-29],[6,-28],[0,-34]]){sirk(c,x,y,8.5,'#e0a04a',6);S();c.strokeStyle='#b5762c';c.lineWidth=1.3;c.beginPath();c.moveTo(x-5,y);c.lineTo(x+5,y);c.moveTo(x,y-4);c.lineTo(x,y+4);S();c.strokeStyle=INK;c.lineWidth=2.6}hånd(-20,-21);hånd(20,-21)}
    if(b==='kurv'){sirk(c,-8,-36,6.5,'#e4382d');S();sirk(c,4,-38,6.5,'#f59b2f');S();c.beginPath();c.moveTo(6,-33);c.quadraticCurveTo(20,-36,18,-48);c.lineWidth=6;c.strokeStyle='#f4cf3f';S();c.strokeStyle=INK;c.lineWidth=2.6;rr(c,-20,-34,40,18,5,'#b07b45');S();c.fillStyle='#8a5a2c';c.fillRect(-18,-27,36,2.4);hånd(-20,-24);hånd(20,-24)}}
  if(o.bærer==='server'&&!bak){rr(c,-21,-37,42,19,3,'#2b3040');S();rr(c,-17,-33,34,4,2,'#4b5266');for(let i=0;i<4;i++)sirk(c,-13+i*6,-24,1.8,i%2?'#ff5a3a':'#4fe39a');sirk(c,-20,-20,5.5,hud);S();sirk(c,20,-20,5.5,hud);S()}
  if(o.kopp){c.save();c.translate(17,-24);rr(c,-1,-12,14,14,3,'#fff');S();sirk(c,15,-5,4);S();c.restore()}
  // hode
  if(!side&&L.har!=='hijab'){sirk(c,-22,-64,4.5,hud);S();sirk(c,22,-64,4.5,hud);S()}
  sirk(c,0,-66,22.5,hud,21.5);S();
  if(bak){ if(L.har==='hestehale'){sirk(c,0,-67,22.5,L.hf,21.5);S();rr(c,-6,-80,12,38,6,L.hf);S();rr(c,-6,-80,12,5,2,'#e4382d')} else if(L.har!=='skalle'){sirk(c,0,-67,22.5,L.har==='hette'?L.sk:L.hf,21.5);S()} else {rr(c,-22,-68,44,14,7,L.hf)} }
  else{
    // ansikt
    const ex=8.5;
    if(L.skjegg){c.save();sirk(c,0,-66,21.5,null,20.5);c.clip();rr(c,-24,-60,48,L.stort?30:18,6,L.skjegg);c.restore();if(L.stort){rr(c,-15+f,-54,30,19,10,L.skjegg)}}
    c.fillStyle=INK;
    for(const d of [-1,1]){ if(blunk||o.sover){c.beginPath();c.moveTo(f+d*ex-4,-67);c.lineTo(f+d*ex+4,-67);S()} else {sirk(c,f+d*ex,-67,o.sjokk?5.5:4.6,'#fff',o.sjokk?6.5:5.4);sirk(c,f+d*ex+(side?1.5:0)+(st>=3?d*1.4:0),-66.4+(st>=3?d:0),st>=3?1.5:2.5,INK);if(st===2){c.fillStyle=hud;c.fillRect(f+d*ex-5.6,-73,11.2,4.6);c.beginPath();c.moveTo(f+d*ex-5,-68.6);c.lineTo(f+d*ex+5,-68.6);S()}}
      if(L.poser){c.strokeStyle='#8a5a6a';c.lineWidth=1.8;c.beginPath();c.arc(f+d*ex,-63,5,.5,2.6);S();c.strokeStyle=INK;c.lineWidth=2.6}
      const br=o.sjokk?-77:-74.5; if(dm&&!o.sover){c.lineWidth=2;for(const k of[0,1]){c.beginPath();c.moveTo(f+d*(ex+3.4),-70+k*2.6);c.lineTo(f+d*(ex+7.2),-73+k*3.4);S()}c.lineWidth=2}
      c.beginPath();c.moveTo(f+d*(ex-5),br+(o.sint?3:o.uro?-3:0));c.lineTo(f+d*(ex+5),br+(o.sint?-2:o.uro?2:0));S();c.lineWidth=2.6; }
    if(dm&&L.perler)for(const d of side?[-1]:[-1,1]){sirk(c,d*22.5,-57,2.8,'#ffcf4a');c.lineWidth=1.4;S();c.lineWidth=2.6}
    if(L.briller){c.lineWidth=2.2;for(const d of[-1,1]){sirk(c,f+d*ex,-66.5,7.2);S()}c.beginPath();c.moveTo(f-1.5,-67);c.lineTo(f+1.5,-67);S();c.lineWidth=2.6}
    c.beginPath();c.arc(f+1,-60,2.6,-.3,2.2);S();
    if(L.bart)rr(c,f-8,-58,16,5,2.5,L.bart);
    if(st>=2&&prat<=.3){c.beginPath();c.moveTo(f-7,-51);for(let i=0;i<4;i++)c.quadraticCurveTo(f-5.2+i*3.5,-51+(i%2?3:-3),f-3.5+i*3.5,-51);S()}
    else if(prat>.3||o.sjokk){sirk(c,f,-52,5,'#7a1f2b',1.5+prat*4)}
    else if(L.smil||o.glad){c.beginPath();c.arc(f,-56,7,.3,2.84);c.closePath();c.fillStyle='#fff';c.fill();S()}
    else if(dm){c.beginPath();c.moveTo(f-5,-53);c.quadraticCurveTo(f-2,-55.4,f,-53.8);c.quadraticCurveTo(f+2,-55.4,f+5,-53);c.quadraticCurveTo(f,-48.6,f-5,-53);c.fillStyle=['#c4413f','#b83a3a','#9c2f34','#7d2430','#c4413f'][L.hud];c.fill()}
    else{c.beginPath();c.moveTo(f-5,-52);c.lineTo(f+5,-52);S()}
    // hår foran
    c.fillStyle=L.hf;c.beginPath();
    switch(L.har){
      case'kort':case'bolle':case'hestehale':c.moveTo(-22,-68);c.quadraticCurveTo(-24,-91,0,-90);c.quadraticCurveTo(24,-91,22,-68);c.quadraticCurveTo(17,-79,6,-79);c.quadraticCurveTo(-8,-77,-15,-79);c.closePath();c.fill();S();break;
      case'slikk':c.moveTo(-23,-66);c.quadraticCurveTo(-25,-94,5,-93);c.quadraticCurveTo(25,-91,22,-68);c.quadraticCurveTo(14,-82,-12,-80);c.closePath();c.fill();S();break;
      case'lang':case'bob':c.moveTo(-24,L.har==='bob'?-50:-62);c.quadraticCurveTo(-29,-92,0,-91);c.quadraticCurveTo(29,-92,24,L.har==='bob'?-50:-62);c.lineTo(18,-60);c.quadraticCurveTo(20,-76,4,-80);c.quadraticCurveTo(-12,-74,-17,-60);c.closePath();c.fill();S();break;
      case'fletter':c.moveTo(-24,-60);c.quadraticCurveTo(-28,-92,0,-91);c.quadraticCurveTo(28,-92,24,-60);c.quadraticCurveTo(21,-76,0,-85);c.quadraticCurveTo(-21,-76,-24,-60);c.fill();S();break;
      case'hijab':c.moveTo(-25,-66);c.quadraticCurveTo(-26,-94,0,-94);c.quadraticCurveTo(26,-94,25,-66);c.quadraticCurveTo(25,-42,0,-39);c.quadraticCurveTo(-25,-42,-25,-66);c.closePath();c.moveTo(-18,-65);c.quadraticCurveTo(-18,-47,0,-45.5);c.quadraticCurveTo(18,-47,18,-65);c.quadraticCurveTo(17,-81,0,-81);c.quadraticCurveTo(-17,-81,-18,-65);c.closePath();c.fill('evenodd');S();break;
      case'krøll':for(const[x,y,r]of[[-20,-72,9],[-14,-84,10],[0,-89,11],[14,-84,10],[20,-72,9]]){sirk(c,x,y,r,L.hf)}break;
      case'skalle':for(const d of[-1,1])rr(c,d*21-3.5,-70,7,13,3,L.hf);break;
      case'hette':c.moveTo(-16,-78);c.quadraticCurveTo(0,-74,16,-78);c.quadraticCurveTo(0,-88,-16,-78);c.fill();break;
      case'caps':c.moveTo(-23,-73);c.quadraticCurveTo(-22,-92,0,-92);c.quadraticCurveTo(22,-92,23,-73);c.closePath();c.fill();S();rr(c,-20+f*2.4,-76,40,6,3,mork(L.hf.length<7?'#d43b2a':L.hf,.7));S();break;
      case'hjelm':c.moveTo(-25,-74);c.quadraticCurveTo(-23,-97,0,-97);c.quadraticCurveTo(23,-97,25,-74);c.closePath();c.fill();S();rr(c,-4,-98,8,22,3,'#ffe773');break;
      case'lue':break;
      case'lue0':c.moveTo(-23,-72);c.quadraticCurveTo(-20,-96,0,-96);c.quadraticCurveTo(20,-96,23,-72);c.closePath();c.fillStyle='#aa3333';c.fill();S();rr(c,-24,-79,48,9,4,'#fff');S();sirk(c,0,-98,6,'#fff');S();break;
      case'skaut':c.moveTo(-24,-66);c.quadraticCurveTo(-25,-92,0,-91);c.quadraticCurveTo(25,-92,24,-66);c.quadraticCurveTo(0,-88,-24,-66);c.fill();S();break;
    }
    if(L.krone){c.beginPath();c.ellipse(0,-84,21,6,0,0,7);c.fillStyle='#2f8f5a';c.fill();S();for(const x of[-15,-5,5,15]){rr(c,x-2,-101,4,15,1,'#fff');sirk(c,x,-105,3,'#ffcf4a',4.5)}}
  }
  if(st>=2&&!bak){const n=Date.now()/900;for(let i=0;i<st;i++){const p=(n+i*.37)%1,x=[-19,18,-12][i];c.beginPath();c.moveTo(x,-84+p*22);c.quadraticCurveTo(x+4,-77+p*22,x,-75.5+p*22);c.quadraticCurveTo(x-4,-77+p*22,x,-84+p*22);c.fillStyle='#8fd8ff';c.fill();c.lineWidth=1.3;S();c.lineWidth=2.6}}
  if(st>=3&&!['hijab','skalle'].includes(L.har)&&!L.nisse){c.strokeStyle=L.hf;c.lineWidth=3;for(const[x,y]of[[-12,-103],[-3,-107],[7,-105],[15,-99]]){c.beginPath();c.moveTo(x*.7,-87);c.lineTo(x,y);S()}c.strokeStyle=INK;c.lineWidth=2.6}
  if(L.har==='lue'||L.nisse){const u=Math.sin(Date.now()/500+L.hud)*2;c.beginPath();c.moveTo(-23,-76);c.quadraticCurveTo(-18,-104,4,-106);c.quadraticCurveTo(24,-106,29+u,-84);c.quadraticCurveTo(22,-92,20,-76);c.closePath();c.fillStyle='#d42a24';c.fill();S();rr(c,-25,-82,49,10,5,'#fff');S();sirk(c,30+u,-81,6.5,'#fff');S()}
  c.restore();
}

function hund(c,t,gang){ // Brannmur, kontorhunden
  c.save();c.lineWidth=2.6;c.strokeStyle=INK;c.lineJoin='round';sirk(c,0,0,24,'#0003',6);
  const s=gang?Math.sin(t*14)*4:0;
  for(const[x,d]of[[-14,1],[-7,-1],[8,-1],[15,1]]){rr(c,x-3,-13+Math.min(0,s*d),7,14,3,'#b9652b');c.stroke()}
  c.save();c.translate(-19,-24);c.rotate(-.7+Math.sin(t*12)*.45);rr(c,-14,-4,16,7,3.5,'#d9803a');c.stroke();c.restore();
  rr(c,-21,-31,40,21,10,'#d9803a');c.stroke();rr(c,-9,-15,20,5,2.5,'#fff4e2');
  rr(c,8,-32,8,16,3,'#e4382d');
  sirk(c,20,-38,14,'#d9803a',13);c.stroke();sirk(c,29,-34,8,'#fff4e2',6);c.stroke();sirk(c,35,-37,3,INK);sirk(c,21,-41,2.6,INK);
  c.beginPath();c.moveTo(10,-47);c.lineTo(5,-28);c.lineTo(15,-34);c.closePath();c.fillStyle='#8f4a1c';c.fill();c.stroke();
  rr(c,9,-19,7,9,1.5,'#fff');c.stroke();
  if(JUL){c.strokeStyle='#7a4a24';c.lineWidth=3;for(const d of[0,9]){c.beginPath();c.moveTo(14+d,-49);c.lineTo(10+d*1.6,-64);c.moveTo(12+d*1.3,-57);c.lineTo(5+d*2.4,-62);c.stroke()}}
  c.restore();
}

// Kasse i tre-fjerdedels perspektiv, i ruteenheter
function kasse(c,x,y,w,h,H,topp,front,r=.05){
  c.fillStyle='#0002';c.beginPath();c.roundRect(x+.06,y+h-.12,w+.02,.26,.1);c.fill();
  rr(c,x,y+h-H,w,H,r,front||mork(topp,.68)); rr(c,x,y-H+ (H>.0?0:0),w,h,r,topp);
  c.fillStyle='#ffffff30';c.fillRect(x+.05,y-H+.03,w-.1,.05);
}
function skjerm(c,x,y,farge='#5fd0c5',bak){ // forside mot oss, eller ryggen
  rr(c,x-.1,y-.12,.2,.14,.02,'#55505e'); rr(c,x-.36,y-.62,.72,.5,.05,'#3a3643');
  if(!bak){rr(c,x-.31,y-.57,.62,.38,.03,farge);c.fillStyle='#fff6';c.fillRect(x-.26,y-.51,.3,.05);c.fillRect(x-.26,y-.41,.42,.05)} else {rr(c,x-.1,y-.45,.2,.14,.03,'#59546a')}
}
const MOB={
 pult(c,m,t){kasse(c,m.x,m.y,m.w,m.h,.55,m.f||'#d9a866',m.f?undefined:'#a87439');skjerm(c,m.x+m.w/2,m.y+.1,(m.virus&&S.dag===0&&!S.gjort.includes('virus')||S.sik<=25&&(m.x*7+m.y)%3<2)?(Math.sin(t*9)>0?'#e4382d':'#1d1a22'):'#5fd0c5',!m.frem);
   rr(c,m.x+.16,m.y-.3,.36,.26,.02,'#fff');rr(c,m.x+.2,m.y-.35,.36,.26,.02,'#f3efe6');sirk(c,m.x+m.w-.3,m.y-.2,.1,['#e4382d','#27408f','#1d8a5b'][(m.x+m.y)%3|0],.08)},
 sjefspult(c,m){kasse(c,m.x,m.y,m.w,m.h,.62,'#6b3526','#47211a');rr(c,m.x+.2,m.y-.48,.75,.4,.03,'#27408f');rr(c,m.x+2.1,m.y-.55,.5,.38,.03,'#fff');tekst(c,'BOSS',m.x+2.35,m.y-.36,.17,'#6b3526');sirk(c,m.x+1.5,m.y-.42,.2,'#ffcf4a');rr(c,m.x+1.42,m.y-.26,.16,.12,.02,'#b98b1c')},
 bord(c,m){kasse(c,m.x,m.y,m.w,m.h,.5,'#8a5a3a','#5d3a24',.4);for(let i=0;i<4;i++){rr(c,m.x+.6+i*1.4,m.y-.25+(i%2)*1.4,.4,.5,.02,'#fff')}rr(c,m.x+2.6,m.y+.4,.8,.3,.1,'#1d1a22')},
 rundt(c,m){sirk(c,m.x+.95,m.y+.95,.85,'#0002',.45);rr(c,m.x+.75,m.y+.1,.3,.8,.05,'#77727f');sirk(c,m.x+.9,m.y+.32,.82,'#b0a48f',.6);sirk(c,m.x+.9,m.y+.22,.82,'#f7f1e4',.6);sirk(c,m.x+.7,m.y+.14,.2,'#fff',.14);sirk(c,m.x+.7,m.y+.14,.12,m.f||'#e98b3a',.08);rr(c,m.x+1.12,m.y+.1,.2,.2,.03,'#e4382d')},
 rack(c,m,t){kasse(c,m.x,m.y,m.w,m.h,1.35,'#4b5266','#222735');for(let i=0;i<5;i++){const y=m.y+m.h-1.25+i*.24;rr(c,m.x+.1,y,m.w-.2,.17,.02,'#39405299');rr(c,m.x+.1,y,m.w-.2,.17,.02,'#383f52');for(let j=0;j<4;j++){const p=Math.sin(t*(2+((i*7+j*3+m.x*5)%5))+i*j+m.x);sirk(c,m.x+.2+j*.15,y+.085,.04,krise?(p>0?'#ff4a3a':'#5a1a16'):p>.2?'#4fe39a':'#1f5a40')}}
   if(m.lapp){rr(c,m.x+.2,m.y-.12,.6,.42,.02,'#ffe04a');tekst(c,'DO NOT',m.x+.5,m.y+.0,.15);tekst(c,'TOUCH',m.x+.5,m.y+.17,.15)}},
 hylle(c,m){kasse(c,m.x,m.y,m.w,m.h,1.5,'#b07b45','#7d5229');const F=['#e4382d','#fff','#0f4346','#27408f','#ffe04a','#6b2742'];for(let r=0;r<2;r++){rr(c,m.x+.08,m.y+m.h-1.42+r*.7,m.w-.16,.6,.02,'#4a3018');const n=Math.floor((m.w-.2)/.17);for(let i=0;i<n;i++)if((i*3+r+m.x)%7)rr(c,m.x+.11+i*.17,m.y+m.h-1.33+r*.7,.15,.5,.02,F[(i*5+r*2+m.x|0)%6])}},
 plante(c,m,t){sirk(c,m.x+.5,m.y+.85,.36,'#0002',.14);c.beginPath();c.moveTo(m.x+.2,m.y+.4);c.lineTo(m.x+.8,m.y+.4);c.lineTo(m.x+.7,m.y+.9);c.lineTo(m.x+.3,m.y+.9);c.fillStyle='#c9573a';c.fill();for(let i=0;i<7;i++){c.save();c.translate(m.x+.5,m.y+.42);c.rotate((i-3)*.42+Math.sin(t+m.x)*.02);c.beginPath();c.ellipse(0,-.5,.13,.5,0,0,7);c.fillStyle=i%2?'#2f8f5a':'#23734a';c.fill();c.restore()}},
 printer(c,m){kasse(c,m.x,m.y,m.w,m.h,.85,'#e9e5dc','#b9b4a8');rr(c,m.x+.15,m.y+.2,.7,.2,.02,'#55505e');rr(c,m.x+.22,m.y+.27,.56,.32,.01,'#fff');rr(c,m.x+.6,m.y-.65,.28,.18,.02,'#e4382d')},
 vann(c,m){kasse(c,m.x+.15,m.y+.2,.7,.7,.7,'#f3f3f3','#cfcfcf');rr(c,m.x+.26,m.y-1,.48,.62,.15,'#7cc7ea');rr(c,m.x+.3,m.y-.96,.12,.5,.05,'#fff8')},
 kaffe(c,m,t){kasse(c,m.x,m.y,m.w,m.h,1.2,'#7a2a24','#4d1a17');rr(c,m.x+.14,m.y-.12,.72,.3,.03,'#9cf0c0');tekst(c,S.dag===2&&!S.gjort.includes('kaffe')?'₿₿₿':JUL?'GLOGG':'LATTE',m.x+.5,m.y+.03,.2,'#0f4346');rr(c,m.x+.25,m.y+.28,.5,.42,.03,'#1d1012');rr(c,m.x+.4,m.y+.46,.2,.22,.03,'#fff');for(let i=0;i<3;i++){const p=(t*.5+i/3)%1;sirk(c,m.x+.5+Math.sin(p*6+i)*.08,m.y-.95-p*.7,.1+p*.1,`rgba(255,255,255,${.4*(1-p)})`)}},
 kjol(c,m){kasse(c,m.x,m.y,m.w,m.h,1.5,'#f4f2ee','#dcd8cf');rr(c,m.x+.1,m.y+.0,.07,.4,.02,'#77727f');rr(c,m.x+.4,m.y-.35,.4,.35,.01,'#ffe04a')},
 disk(c,m){kasse(c,m.x,m.y,m.w,m.h,.7,m.f||'#e9dcc0',m.g||'#a8794a');if(m.skilt)tekst(c,m.skilt,m.x+m.w/2,m.y+m.h-.36,.3,'#fff');if(m.mat){for(let i=0;i<3;i++){sirk(c,m.x+.5+i*.95,m.y-.3,.34,'#fff',.2);sirk(c,m.x+.5+i*.95,m.y-.35,.22,['#e98b3a','#5fa34a','#d9b56a'][i],.13)}}else{skjerm(c,m.x+.8,m.y-.1,'',1)}},
 sofa(c,m){kasse(c,m.x,m.y,m.w,m.h,.4,m.f||'#c94f3a');rr(c,m.x,m.y-.75,m.w,.5,.12,mork(m.f||'#c94f3a',.85));rr(c,m.x+.12,m.y-.32,m.w/2-.16,.5,.08,mork(m.f||'#c94f3a',1.12));rr(c,m.x+m.w/2+.04,m.y-.32,m.w/2-.16,.5,.08,mork(m.f||'#c94f3a',1.12))},
 sluse(c,m){kasse(c,m.x,m.y,m.w,m.h,.7,'#c7ccd4','#7d8492');rr(c,m.x+.1,m.y-.55,.25,.2,.03,'#4fe39a')},
 xp(c,m,t){kasse(c,m.x,m.y,m.w,m.h,.55,'#8d8577');kasse(c,m.x+.5,m.y+.1,1,.6,.85,'#e2d8bd','#cfc3a2');rr(c,m.x+.62,m.y-.02,.76,.48,.06,Math.sin(t*3)>-.9?'#2f7fd6':'#16305a');c.fillStyle='#5fb04a';c.fillRect(m.x+.62,m.y+.3,.76,.16);tekst(c,'XP',m.x+1,m.y+.14,.2,'#fff');if(S.tiltak.segment||S.flagg.xpmerke){rr(c,m.x+1.35,m.y-.4,.55,.38,.02,'#ffe04a');tekst(c,'NC',m.x+1.62,m.y-.26,.13);tekst(c,'#1',m.x+1.62,m.y-.12,.13)}},
 esker(c,m){kasse(c,m.x,m.y,m.w,m.h,.6,'#cfa26b','#a87d4a');kasse(c,m.x+.15,m.y-.45,.7,.6,.5,'#d9b07c','#b0864f');tekst(c,'1998–',m.x+.5,m.y+m.h-.3,.22,'#5d3a24')},
 pcer(c,m){for(const[a,b]of[[0,.2],[.9,.3],[.4,-.35]])kasse(c,m.x+a,m.y+b,.85,.6,.5,'#d9d1bd','#aca28a')},
 mopp(c,m){rr(c,m.x+.25,m.y+.35,.5,.5,.08,'#e4382d');sirk(c,m.x+.5,m.y+.36,.25,'#8fd0e8',.1);c.save();c.translate(m.x+.55,m.y+.4);c.rotate(.25);rr(c,-.03,-1.3,.06,1.3,.02,'#a87439');c.restore()},
 terminal(c,m,t){kasse(c,m.x,m.y,m.w,m.h,.5,'#7a7468');kasse(c,m.x+.12,m.y+.12,.76,.6,.95,'#cfc6ad','#b5ab90');rr(c,m.x+.2,m.y-.12,.6,.44,.06,'#0b2414');tekst(c,S.flagg.kildekode?'root>':'login:',m.x+.45,m.y+.06,.15,'#5dff8f');if(t%1<.5){c.fillStyle='#5dff8f';c.fillRect(m.x+.28,m.y+.17,.09,.06)}},
 flipp(c,m){c.strokeStyle='#5d3a24';c.lineWidth=.07;c.beginPath();c.moveTo(m.x+.1,m.y+.95);c.lineTo(m.x+.4,m.y-.8);c.lineTo(m.x+1,m.y+.95);c.stroke();rr(c,m.x-.05,m.y-1,1.1,1.25,.03,'#fff');c.strokeStyle='#1d8a5b';c.beginPath();c.moveTo(m.x+.1,m.y-.0);c.lineTo(m.x+.4,m.y-.3);c.lineTo(m.x+.6,m.y-.15);c.lineTo(m.x+.95,m.y-.75);c.stroke();tekst(c,'SYNERGY',m.x+.5,m.y+.12,.17,'#e4382d')},
 bil(c,m){sirk(c,m.x+1,m.y+1.65,1.1,'#0003',.35);rr(c,m.x+.05,m.y+.2,1.9,1.5,.3,m.f);rr(c,m.x+.05,m.y+1.2,1.9,.5,.15,mork(m.f,.7));rr(c,m.x+.25,m.y-.35,1.5,1.05,.25,mork(m.f,.9));rr(c,m.x+.35,m.y+.25,1.3,.45,.1,'#bfe4ee');rr(c,m.x+.4,m.y-.3,1.2,.4,.12,mork(m.f,1.15));for(const d of[.2,1.45])rr(c,m.x+d,m.y+1.28,.35,.18,.06,'#fff6c2');rr(c,m.x+.7,m.y+1.42,.6,.18,.02,'#fff');tekst(c,m.s||'',m.x+1,m.y+1.515,.14)},
 traktor(c,m){sirk(c,m.x+1.5,m.y+1.7,1.6,'#0003',.35);rr(c,m.x+1.1,m.y+.1,1.8,.9,.12,'#c9302a');rr(c,m.x+.3,m.y-.9,1.1,1.5,.1,'#a3261c');rr(c,m.x+.42,m.y-.75,.86,.75,.06,'#bfe4ee');rr(c,m.x+2.4,m.y-.5,.12,.7,.03,'#333');for(const[x,r]of[[.7,.72],[2.5,.46]]){sirk(c,m.x+x,m.y+1.7-r,r,'#26222b');sirk(c,m.x+x,m.y+1.7-r,r*.5,'#ffcf4a');sirk(c,m.x+x,m.y+1.7-r,r*.18,'#26222b')}},
 ball(c,m){sirk(c,m.x+.6,m.y+.55,.66,'#0002',.4);sirk(c,m.x+.6,m.y+.3,.66,'#cfb24a',.6);sirk(c,m.x+.5,m.y+.2,.4,'#e2c866',.34);sirk(c,m.x+.5,m.y+.2,.18,'#cfb24a',.15)},
 krakk(c,m){rr(c,m.x+.2,m.y+.1,.6,.55,.12,'#0002');rr(c,m.x+.18,m.y-.12,.64,.6,.14,m.f||'#3a4a5c');rr(c,m.x+.18,m.y-.12,.64,.2,.1,mork(m.f||'#3a4a5c',.75))},
 sekk(c,m){sirk(c,m.x+.75,m.y+.7,.75,'#0002',.3);sirk(c,m.x+.7,m.y+.35,.72,'#e98b3a',.52);sirk(c,m.x+.62,m.y+.2,.45,'#f2a55c',.28)}
};

MOB.juletre=(c,m,t)=>{const s=m.s||1;c.save();c.translate(m.x+.5,m.y+.85);c.scale(s,s);sirk(c,0,0,.75,'#0003',.2);rr(c,-.09,-.4,.18,.4,.02,'#6b4a2a');
  for(const[y,w,h]of[[-.3,.82,1],[-.85,.65,.9],[-1.35,.46,.8]]){c.beginPath();c.moveTo(-w,y);c.quadraticCurveTo(0,y+.18,w,y);c.lineTo(0,y-h);c.closePath();c.fillStyle='#1f6b45';c.fill();c.beginPath();c.moveTo(w,y);c.quadraticCurveTo(.3,y+.13,.1,y+.09);c.lineTo(0,y-h);c.closePath();c.fillStyle='#17543a';c.fill()}
  for(let i=0;i<13;i++){const y=-.36-i*.125,w=.62-i*.043,x=Math.sin(i*2.3)*w;sirk(c,x,y,.055,Math.sin(t*3+i*1.7)>-.2?['#ffe04a','#ff5a4a','#7fd4ff'][i%3]:'#5a4a30')}
  c.save();c.translate(0,-2.18);c.beginPath();for(let i=0;i<10;i++){const r=i%2?.09:.22,a=i*Math.PI/5-Math.PI/2;c[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fillStyle='#ffd23f';c.fill();c.restore();c.restore()};
MOB.gave=(c,m)=>{const f=m.f||'#d42a24';kasse(c,m.x+.12,m.y+.3,m.b||.7,.45,.42,f);const w=m.b||.7;rr(c,m.x+.12+w/2-.05,m.y-.12,.1,.88,0,'#fff3c8');sirk(c,m.x+.02+w/2,m.y-.14,.12,'#fff3c8',.08);sirk(c,m.x+.22+w/2,m.y-.14,.12,'#fff3c8',.08)};

// Tittelbildet: rolig CISO, brennende serverrom, begeistret sjef
function tittelbilde(cv,t){
  const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight; if(!w)return;
  if(cv.width!==Math.round(w*d)){cv.width=Math.round(w*d)} if(cv.height!==Math.round(h*d)){cv.height=Math.round(h*d)}
  const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  const land=w>h*1.25, gulv=h*(land?.84:.735), cx=land?w*.73:w/2, k=Math.min(land?h*.62:h*.40,(land?w*.5:w)*.62);
  const g=c.createLinearGradient(0,0,0,gulv);g.addColorStop(0,JUL?'#14402f':'#0f4346');g.addColorStop(.5,JUL?'#1c5a41':'#14585a');g.addColorStop(1,'#e0683a');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle=JUL?'#0e2f22':'#0b3033';c.fillRect(0,gulv,w,h-gulv);
  // serverskap i to dybder
  const rw=k*.36;
  for(let l=0;l<2;l++)for(let x=(l?0:-rw*.5)-rw*.2,i=0;x<w;x+=rw*1.12,i++){
    if(land&&x<w*.42)continue;
    const H=k*(l?.94:land?1.24:1.1),y=gulv-(l?0:k*.06)-H;rr(c,x,y,rw,H,6,l?'#1b2430':JUL?'#256b4e':'#1f6164');
    if(l)for(let r=0;r<8;r++){rr(c,x+rw*.1,y+H*.05+r*H*.116,rw*.8,H*.075,3,'#2c3747');for(let j=0;j<4;j++)sirk(c,x+rw*(.2+j*.13),y+H*.087+r*H*.116,rw*.028,Math.sin(t*4+r*3+j*5+i)>0?'#ff5a3a':'#6a231a')}
    // flammer
    if((i+l)%2===0&&(l||land))for(let f=0;f<5;f++){const fx=x+rw*(.12+f*.19),fh=k*(.2+.1*Math.sin(t*7+f*2+i)+.05*Math.sin(t*13+f));for(const[a,col]of[[1,'#e4382d'],[.68,'#ff8a2a'],[.36,'#ffe04a']]){c.beginPath();c.moveTo(fx-rw*.13*a,y+4);c.quadraticCurveTo(fx-rw*.16*a,y-fh*a*.5,fx+Math.sin(t*6+f)*4,y-fh*a);c.quadraticCurveTo(fx+rw*.16*a,y-fh*a*.5,fx+rw*.13*a,y+4);c.fillStyle=col;c.fill()}}
  }
  if(JUL)for(let i=0;i<w/16;i++){const a=i/(w/16),y=gulv-k*.9+Math.abs(Math.sin(i*.42))*k*.13;if(land&&a<.44)continue;sirk(c,i*16,y,4.5,Math.sin(t*3+i*1.9)>-.2?['#ffe04a','#ff5a4a','#7fd4ff','#8be08a'][i%4]:'#4a4038')}
  const fig=(L,x,s,o)=>{c.save();c.translate(x,gulv+k*.17);c.scale(s,s);person(c,L,o);c.restore()};
  const s=k/100;
  fig(FOLK.stian,cx-k*.5,s*.86,{sjokk:1,skygge:1});
  fig(FOLK.preben,cx+k*.54,s*.96,{tommel:1,glad:1,prat:Math.sin(t*9)>.4?.7:0});
  c.save();c.translate(cx-k*.1,gulv+k*.3);c.scale(s*1.24,s*1.24);person(c,FOLK.deg,{kopp:1,blunk:t%3.4<.13});
  for(let i=0;i<3;i++){const p=(t*.4+i/3)%1;sirk(c,24+Math.sin(p*7+i)*3,-42-p*26,3+p*4,`rgba(255,255,255,${.5*(1-p)})`)}c.restore();
  if(w>330){c.save();c.translate(cx-k*.62,gulv+k*.36);c.scale(s*.85,s*.85);hund(c,t);c.restore()}
  if(JUL)for(let i=0;i<70;i++){const v=20+i%7*7;sirk(c,(i*97.3+Math.sin(t*.8+i)*18+w)%w,(i*61.7+t*v)%h,1.3+i%4*.7,'#ffffffcc')}
}
