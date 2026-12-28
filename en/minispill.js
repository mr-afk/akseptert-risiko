// Minispillene. Hvert spill returnerer en poengsum fra 0 til 1
const ov=$('ov');
// Tekster som kan byttes ut av julevarianten
let TX={};const tx=(k,s)=>TX[k]??s;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function vindu(html,kl='ark'){ov.hidden=false;ov.innerHTML=`<div class="${kl}">${html}</div>`;ov.scrollTop=0;return ov.firstElementChild}
const lukk=()=>{ov.hidden=true;ov.innerHTML=''};
const q=(e,s)=>e.querySelector(s), bland=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const klikk=(e,s)=>new Promise(r=>q(e,s).onclick=()=>{Lyd.fx('klikk');r()});
async function innled(t,s,k='Let’s go'){const w=vindu(`<h2>${t}</h2>${s}<button class="stor">${k}</button>`);await klikk(w,'.stor')}
async function kvitter(t,p,s,o={}){
  p=Math.max(0,Math.min(1,p));const [n,f]=p>=.75?['CONFORMITY','#1d8a5b']:p>=.4?['OBSERVATION','#c77700']:['FINDING','#e4382d'];
  const w=vindu(`<h2>${t}</h2><span class="stempel" style="--k:${f}">${n}</span><p>${s}</p><p class="liten">${Math.round(p*100)} out of 100 points</p><button class="stor">Continue</button>`);
  setTimeout(()=>Lyd.fx('stempel'),180);await klikk(w,'.stor');lukk();
  fx({sik:(p-.65)*17,led:(p-.75)*16,nerv:-19+p*6,bud:p>=.75?8:p>=.4?4:0,poeng:p*100,...o,...(o.led!=null?{led:(p-.75)*16+o.led}:{})});return p;
}

/* Innboksen */
let MAILER=[
 ['CEO Preben','preben.rask.ceo@freemail.biz','Are you available?','Hi. I’m in a meeting and can’t talk. Need 10 gift cards for a client by 11. Scratch off the codes and send a photo. Don’t ask.',1,'The real sender would have used his work address. And would never have managed to send a photo.'],
 ['Preben Rask','preben.rask@dingsverk.local','URGENT!!! CLICK HERE!!!!','hi click the link and log in RIGHT NOW or we lose everything. intranet/christmas-party-photos. rgds the boss. sent from my ipad',0,'Sadly genuine. This really is how he writes.'],
 ['IT Suport','help@dlngsverk.local','Your password has expired','Your password expires in 0 days. Confirm old password, new password and dream password in the form.',1,'Look at the domain: dlngsverk, with a lowercase L. And “Suport”, come on.'],
 ['Lill-Mette in HR','lill.mette@dingsverk.local','Mandatory e-learning (94 min)','The course “Safe on Stairs” must be completed today. It cannot be skipped, paused or understood.',0,'Genuine. Our deepest condolences.'],
 ['Parcel Service North','info@parcel-fee.top','Your parcel is stuck in customs','Pay 29 kr to release your parcel. The parcel contains: PARCEL.',1,'29 kroner is never 29 kroner.'],
 ['Solveig in the canteen','solveig@dingsverk.local','Tacos today','It’s tacos. Menu attached as menu_final_v7_NEW.pdf. Whoever took the cheese last time, you know who you are.',0,'Genuine, and the most important message of the week. Open rate: 100 per cent.'],
 ['Dingsverk Campaign','win@dingsverk-ipad-winner.biz','YOU HAVE WON!!','Log in with your work password to claim your prize. Only 3 minutes left!',1,'Right to report it. It was Synne in marketing “just testing something”. 38 colleagues have logged in.'],
 ['Invoice department','invoice@dingsverk.local.payment.ru.com','New bank account','The supplier has moved its bank to a lovely island. Please update the account number before lunch.',1,'The domain ends in ru.com, not dingsverk.local. New account number by email? Call and check.']
];
async function mailspill(){
  await innled('The inbox','<p>'+tx('uleste','4 812')+' unread. Let’s do the top eight.</p><p>Is the email genuine, or is it phishing? Internal addresses always end in <b>@dingsverk.local</b>.</p>');
  let r=0;const L=bland(MAILER);
  for(let i=0;i<L.length;i++){const m=L[i];
    const w=vindu(`<div class="liten">Email ${i+1} of ${L.length}</div><div class="mail"><header>${m[0]} &lt;${m[1]}&gt;<b>${m[2]}</b></header><div>${m[3]}</div></div><div id="s"><div class="to"><button class="stor lys" data-v="0">Genuine</button><button class="stor" data-v="1">Phishing</button></div></div>`);
    const v=await new Promise(res=>w.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>res(+b.dataset.v)));const ok=v===m[4];r+=ok;Lyd.fx(ok?'bra':'feil');
    q(w,'#s').innerHTML=`<div class="svar ${ok?'bra':'feil'}">${ok?'Correct.':'Wrong.'} ${m[5]}</div><button class="stor">${i<L.length-1?'Next':'Close the inbox'}</button>`;await klikk(w,'.stor')}
  return kvitter('The inbox is empty*',r/L.length,`${r} of ${L.length} correct. *61 new ones arrived while you were reading.`);
}

/* PC-en til Bjarne */
let POPP=['You are visitor number 1,000,000! Again!','Free antivirus! (Is a virus.)','Lonely printers in your area','Your PC is slow. Would you like it to be slower?','Install toolbar? [Yes] [Also yes]','Bitcoin or photos of Bjarne. Choose now.','Doctors hate him! Accountant found one weird trick','Update 1 of 9,999 is ready','Your screensaver is asking for a raise'];
function virusspill(){return innled('Bjarne’s PC','<p>Bjarne has opened <b>'+tx('fil','Salaries_management_SECRET.xlsm.exe')+'</b>. The machine is encrypting itself while you both watch.</p><p>1. Press and hold the network cable at the bottom until it’s out.<br>2. Close any windows in the way.<br>3. End the <b>three</b> malicious processes. Leave Excel alone, or he’ll cry.</p>').then(()=>new Promise(res=>{
  const P=bland(TX.pros||[['explorer.exe','4 %'],['excel.exe (budget)','11 %'],['svch0st.exe','31 %',1],['svchost.exe','2 %'],['solitaire.exe (14 hours)','9 %'],['not_a_virus.exe','22 %',1],['meetings.exe','97 %',2],['free_weather.exe','18 %',1]]);
  const w=vindu(`<div class="krypt"><span id="kt">Encrypting your files … 0 %</span><div class="bar"><i></i></div></div><div class="vin opg"><header>Task Manager</header><div style="padding:0">${P.map((p,i)=>`<button class="pr" data-p="${i}"><span>${p[0]}</span><span>${p[1]}</span></button>`).join('')}</div></div><button id="kabel">Press and hold to pull out the network cable</button>`,'pcen');
  let k=0,ute=false,hold=0,holder=false,neste=.6,fanget=0,feil=0,slutt=false;const kb=q(w,'#kabel');
  kb.onpointerdown=e=>{e.preventDefault();holder=true};addEventListener('pointerup',opp);addEventListener('pointercancel',opp);function opp(){holder=false}
  const pop=()=>{if(w.querySelectorAll('.pop').length>=(ute?3:6))return;const d=document.createElement('div');d.className='vin pop';d.style.left=Math.random()*26+'%';d.style.top=12+Math.random()*52+'%';let hopp=Math.random()<.28;
    d.innerHTML=`<header><span>Important</span><button aria-label="Lukk">X</button></header><div><p>${POPP[Math.random()*POPP.length|0]}</p></div>`;
    q(d,'button').onclick=()=>{if(hopp){hopp=false;d.style.left=Math.random()*26+'%';d.style.top=12+Math.random()*52+'%';Lyd.fx('feil');return}Lyd.fx('klikk');d.remove()};w.append(d);Lyd.fx('pop')};
  w.querySelectorAll('.pr').forEach(b=>b.onclick=()=>{if(b.classList.contains('dod')||slutt)return;const p=P[b.dataset.p];b.classList.add('dod');
    if(p[2]===1){fanget++;Lyd.fx('bra')}else if(p[2]===2){toast('The meeting was ended. Eleven people thank you.','pluss')}else{feil++;k+=6;Lyd.fx('feil');toast(p[0].startsWith('excel')?'Bjarne weeps silently.':p[0].startsWith('solitaire')?'“I had NEARLY finished it!”':'We actually needed that one.','minus')}});
  const ur=setInterval(()=>{const dt=.1;k+=(ute?.55:1.9)*dt*(1-fanget*.22);neste-=dt;if(neste<0){pop();neste=ute?3.6:1.7}
    if(holder&&!ute){hold+=dt;kb.textContent=`Pulling … ${Math.min(100,Math.round(hold/1.6*100))} %`;if(hold>=1.6){ute=true;kb.className='ute';kb.textContent='The cable is out. The infection is contained.';Lyd.fx('plukk')}}else if(!ute&&hold>0){hold=Math.max(0,hold-dt);if(!hold)kb.textContent='Press and hold to pull out the network cable'}
    q(w,'#kt').textContent=`Encrypting your files … ${Math.min(100,k|0)} %`;q(w,'.krypt i').style.width=Math.min(100,k)+'%';
    if((k>=100||fanget===3&&ute)&&!slutt){slutt=true;clearInterval(ur);removeEventListener('pointerup',opp);removeEventListener('pointercancel',opp);const p=k>=100?.1:Math.max(.4,1.12-k/75-feil*.1);
      setTimeout(()=>kvitter('The machine is '+(k>=100?'a brick':'saved'),p,k>=100?'Everything was encrypted. Bjarne asks whether he can “undo with Ctrl+Z”.':`Stopped at ${k|0} per cent. Bjarne promises never to open an attachment again. He opens an attachment while saying it.`).then(res),700)}
  },100)}))}

/* Patchetirsdag */
function patchespill(){return innled('Patch Tuesday','<p>Red servers must be patched before they go down. Tap them as soon as they light up.</p><p>The yellow one is <b>Geir’s</b>. Geir left in 2014. Nobody knows what the server does. <b>Do not touch it</b>, whatever it tells you.</p>'+tx('frys',''),'Switch off your phone').then(()=>new Promise(res=>{
  const N=['WEB-01','WEB-02','FILES','EMAIL','PAYROLL','DINGS-ERP','GEIR','BACKUP?','PRINT','TEST (PROD)',tx('srv','AD'),'LATTE'],w=vindu(`<h2>Patch Tuesday</h2><div class="bar"><i style="width:100%"></i></div><div class="rack">${N.map((n,i)=>`<button data-i="${i}" class="${i===6?'geir':''}">${n}</button>`).join('')}</div><div class="boble" id="b">Stian: “I’ll hold the torch.”</div>`);
  const T0=30,kn=[...w.querySelectorAll('[data-i]')],st=N.map(()=>0);let t=T0,treff=0,bom=0,geir=0,neste=.5;
  const G=['press me','it’ll be fine','you know you want to','just the once','Geir says yes'];
  kn.forEach((b,i)=>b.onpointerdown=e=>{e.preventDefault();if(i===6){geir++;Lyd.fx('feil');rystelse=.3;q(w,'#b').textContent=['The lift stopped. So did the fountain in Drammen.','All payslips are now in Old Norse.','Something started up in the basement. It’s singing.'][Math.min(2,geir-1)];return}if(st[i]>0){st[i]=0;treff++;b.className='';b.textContent='Patched';setTimeout(()=>{if(!st[i])b.textContent=N[i]},500);Lyd.fx('plukk')}});
  const ur=setInterval(()=>{t-=.1;neste-=.1;q(w,'.bar i').style.width=t/T0*100+'%';
    for(let i=0;i<12;i++){if(st[i]>0){st[i]-=.1;if(st[i]<=0){st[i]=-3;bom++;kn[i].className='nede';kn[i].textContent=N[i]+' down';Lyd.fx('feil')}}else if(st[i]<0){st[i]+=.1;if(st[i]>=0){st[i]=0;kn[i].className='';kn[i].textContent=N[i]}}}
    if(neste<0&&t>1){neste=.42+.5*t/T0;const f=st.map((s,i)=>s===0&&i!==6?i:-1).filter(i=>i>=0);if(f.length){const i=f[Math.random()*f.length|0];st[i]=1.15+.7*t/T0;kn[i].className='syk';kn[i].textContent=N[i]+' vulnerable'}if(Math.random()<.35)kn[6].textContent=G[Math.random()*G.length|0]}
    if(t<=0){clearInterval(ur);S.flagg.geir=geir;kvitter('The patch window is closed',treff/(treff+bom||1)-geir*.2,`${treff} patched, ${bom} went down. ${geir?`You touched Geir’s server ${geir} ${geir>1?'times':'time'}.`:'Geir’s server remains untouched. It seems disappointed.'}`).then(res)}
  },100)}))}

/* Resepsjonen */
let BESOK=[
 ['bjarne','“I work here. I think.”','Access card: Bjarne Bilag. The photo matches. The card has been laminated twice.',1,'Bjarne gets in and goes to the wrong floor.'],
 ['stige','“I’m just going … up. With the ladder.”','No card. Yellow vest. Points upwards and nods confidently.',0,'A yellow vest is not an access card. He went straight to the building next door and got in there.'],
 ['preben','“Don’t you know who I am?”','No card. “It’s on the boat.”',0,'The rule applies to everyone. He got a visitor badge and wrote “Boss” under purpose of visit.',{led:-3}],
 ['berit','“Hi! I have a ten o’clock.”','Berit Bolt, Bolt & Nut. On today’s visitor list. Shows ID.',1,'Exemplary. You’re a little moved.'],
 ['pizza','“14 pizzas! Can you get the door?”','No order registered. Hands very full. Smells fantastic.',0,'Classic trick. The pizzas, regrettably, had to be confiscated.'],
 ['konsulent','“Kjell. From computers.”','Card issued by “Dingsvrek AS”. Photo touched up with a marker pen.',0,'Dingsvrek. He was so close.'],
 ['hund','“Woof.”','Access card: Firewall, office dog. The photo matches. Valid until New Year’s Eve.',1,'The only employee who always wears the card visibly.'],
 ['gamle','“I just forgot my charger.”','The card is still active. He left three weeks ago. Smells of campfire.',0,'Nobody ever revoked his access. You sent the charger out to him, along with a hug.']
];
async function portspill(){
  await innled('On guard in reception','<p>Odd needs the loo. You’re minding the gate.</p><p>Let in anyone with a <b>valid card or a place on the visitor list</b>. Stop everyone else, whatever their title.</p><p>Visitor list for today: <b>'+tx('liste','Berit Bolt')+'</b>.</p>');
  let r=0,L=[BESOK[0],...bland(BESOK.slice(1))],led=0;
  for(let i=0;i<L.length;i++){const b=L[i];
    const w=vindu(`<div class="port"><canvas></canvas></div><div class="boble" style="margin-top:9px">${b[1]}</div><div class="kort">${b[2]}</div><div class="bar"><i style="width:100%"></i></div><div id="s"><div class="to"><button class="stor lys" data-v="1">Let in</button><button class="stor" data-v="0">Stop</button></div></div>`);
    let p=0,kjør=true,svar=null;const cv=q(w,'canvas');
    const tegnP=()=>{if(!kjør||!cv.isConnected)return;const d=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;cv.width=W*d;cv.height=H*d;const c=cv.getContext('2d');c.scale(d,d);c.fillStyle='#e9cfa0';c.fillRect(0,0,W,H);c.fillStyle='#bfe0e6';c.fillRect(W*.08,H*.08,W*.84,H*.7);c.fillStyle='#8fb7c0';c.fillRect(W*.08,H*.6,W*.84,H*.18);c.fillStyle='#6b4a36';for(const x of[.08,.49,.9])c.fillRect(W*x,H*.06,W*.02,H*.76);c.fillStyle='#c48b50';c.fillRect(0,H*.8,W,H*.2);
      p=Math.min(1,p+.045);const ut=svar==null?0:(svar?W*.7:-W*.7)*Math.min(1,(ferd+=.05)),x=W*(-.2+.7*p)+ut,s=H/118;c.save();c.translate(x,H*.96);c.scale(s*(b[0]==='hund'?1.5:1),s*(b[0]==='hund'?1.5:1));
      if(b[0]==='stige'){c.save();c.rotate(-.1);c.strokeStyle='#c9ccd4';c.lineWidth=4;c.strokeRect(-46,-112,16,112);for(let i=0;i<7;i++){c.beginPath();c.moveTo(-46,-14*i-12);c.lineTo(-30,-14*i-12);c.stroke()}c.restore()}
      if(b[0]==='hund')hund(c,performance.now()/1000,p<1);else person(c,FOLK[b[0]],{gang:p<1||svar!=null?performance.now()/90:null,prat:svar==null?Math.abs(Math.sin(performance.now()/90))*.8:0,sint:svar===0});
      if(b[0]==='pizza')for(let i=0;i<7;i++){rr(c,-22+(i%2)*3,-36-i*8,44,8,1,i%2?'#e6c79a':'#d9b27c');c.strokeStyle=INK;c.lineWidth=1.5;c.stroke()}
      c.restore();requestAnimationFrame(tegnP)};let ferd=0;tegnP();babl(b[0],b[1]);
    const v=await new Promise(res=>{let t=14;const ur=setInterval(()=>{t-=.1;const e=q(w,'.bar i');if(e)e.style.width=t/14*100+'%';if(t<=0){clearInterval(ur);res(-1)}},100);w.querySelectorAll('[data-v]').forEach(k=>k.onclick=()=>{clearInterval(ur);res(+k.dataset.v)})});
    svar=v===-1?1:v;const ok=v===b[3];r+=ok;if(b[4+1]&&v===0)led+=b[5].led;Lyd.fx(b[0]==='hund'?'voff':ok?'bra':'feil');
    q(w,'#s').innerHTML=`<div class="svar ${ok?'bra':'feil'}">${v===-1?'You hesitated, and the door slid open by itself. ':ok?'':(b[3]?'That person was actually supposed to get in. ':'Let in. Ouch. ')}${v===-1&&b[3]===1?'Luckily it was fine this time.':b[4]}</div><button class="stor">${i<L.length-1?'Next':'Give Odd his keys back'}</button>`;await klikk(w,'.stor');kjør=false}
  return kvitter('Your shift is over',r/L.length,`${r} of ${L.length} decisions correct. Odd is impressed. ${tx('odd','He normally waves in anyone with a helmet.')}`,{led});
}

/* Kundens sikkerhetsskjema */
let SKJEMA=()=>[
 ['17. Do you have a security policy approved by management?',0,'Stian: “Yes, Preben signed it. He thought it was a birthday card, but signed is signed.”'],
 ['23. Are all employees familiar with the policy?',2,'Lill-Mette: “What policy?”'],
 ['58. Are all critical systems backed up?',0,'Stian: “Backups? Every night. Green tick and everything.”'],
 ['59. Has restoring from backup been tested in the last year?',S.tiltak.backup?0:2,S.tiltak.backup?'Stian: “Yes! The other day! It was really scary, but it worked!”':'Stian looks at his shoes. For a long time.'],
 ['104. Is multi-factor authentication used for all users?',S.tiltak.mfa&&!S.flagg.unntak?0:1,S.tiltak.mfa&&!S.flagg.unntak?'Stian: “Everyone. Even Preben. I have photographic evidence.”':'Stian: “Everyone except management, Bjarne and the ones who asked nicely.”'],
 ['188. Do all production systems run on a supported software version?',2,'From the archive comes the sound of Windows XP starting up.'],
 ['203. Is the firewall animal-friendly?',3,'Translation error from the German. Firewall wags his tail.'],
 ['246. Is there a contingency plan for cyber incidents?',S.tiltak.ovelse?0:1,S.tiltak.ovelse?'Solveig: “Yes, we rehearsed. With cake. I’m the incident commander.”':'There is a binder. It’s called “Contingency”. It contains one sticky note: “call Geir”.'],
 ['311. Have your subcontractors signed a data processing agreement?',1,'Gunn-Tove: “The important ones. And the unimportant ones. But not the ones in the middle.”'],
 ['412. Confirm that no extraterrestrials have domain admin.',3,'Someone at the client is checking that you actually read the form. Respect.']
];
function skjemaspill(){return innled(tx('skjemat','412 questions from Bayerische Blech'),tx('skjemai','<p>The client wants to know that you’re secure before ordering 40,000 dingses. The deadline was yesterday.</p>')+'<p>Kim-Andre from sales is standing behind you, breathing “just tick yes”. Answer <b>honestly</b>, and ask your colleagues if you’re unsure (costs a little time).</p>','Open the form').then(()=>new Promise(res=>{
  const Q=SKJEMA(),A=['Yes','Partly','No','Not relevant'],sv=Q.map(()=>null);let spurt=0;
  const w=vindu(`<h2>${tx('skjemah','Supplier Security Questionnaire')}</h2><p class="liten">${tx('skjemaf','Bayerische Blech GmbH, version 9.3.')} Showing 10 of 412. You did the rest in your head.</p>${Q.map((s,i)=>`<div class="sp"><p>${s[0]}</p><div class="kr" role="radiogroup">${A.map((a,j)=>`<button data-q="${i}" data-a="${j}" role="radio" aria-checked="false">${a}</button>`).join('')}</div><button class="spor" data-s="${i}">Ask someone who knows</button></div>`).join('')}<div class="boble" id="kim">Kim-Andre: “Just YES all the way down and we’ll be done by lunch!”</div><button class="stor" disabled style="opacity:.5">Submit (0 of ${Q.length})</button>`);
  const K=['“Yes is a lovely word. Short. Positive.”','“No? NO? Think of my bonus!”','“Partly sounds like a no wearing a tie.”','“Can we write YES* and then forget the asterisk?”','“I’ve already promised them all of this.”'];
  w.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.s!=null){const h=document.createElement('div');h.className='hint';h.textContent=Q[b.dataset.s][2];b.replaceWith(h);spurt++;Lyd.fx('klikk');return}
    if(b.dataset.q!=null){const i=+b.dataset.q;sv[i]=+b.dataset.a;w.querySelectorAll(`[data-q="${i}"]`).forEach(x=>{x.classList.toggle('pa',x===b);x.setAttribute('aria-checked',x===b)});Lyd.fx('klikk');q(w,'#kim').textContent='Kim-Andre: '+K[sv[i]===2?1:sv[i]===1?2:[0,3,4][Math.random()*3|0]];const n=sv.filter(x=>x!=null).length,k=q(w,'.stor');k.textContent=`Submit (${n} of ${Q.length})`;if(n===Q.length){k.disabled=false;k.style.opacity=1}return}
    if(b.classList.contains('stor')&&!b.disabled){w.onclick=null;let r=0,l=0;Q.forEach((s,i)=>{if(sv[i]===s[1])r++;else if(s[1]<3&&sv[i]<s[1])l++});S.flagg.logn=l;S.flagg.skjema=1;
      kvitter('The form has been submitted',r/Q.length,(l>2?`You dressed up the truth ${l} times. Kim-Andre has tears of pride in his eyes. The client has written everything down.`:l?`${l} answers were a little rosy. The rest were honest.`:tx('aerlig','Honest all the way through. The client replied: “Finally, someone who didn’t tick yes on the extraterrestrials.”')),{nerv:-6-spurt*.5,led:l>2?8:l?0:-4,bud:l>2?12:10}).then(res)}}
}))}

/* Risikomatrisen */
function matrisespill(){return innled('The risk matrix','<p>You’ve placed the risks correctly. Preben thinks the matrix is “a bit red” and keeps dragging them to the green corner.</p><p><b>Tap a risk</b> to put it back where it belongs. Whatever is red at the end might get a budget.</p>').then(()=>new Promise(res=>{
  const R=TX.risiko||[['Ransomware',4,0,0,4],['No tested backup',3,1,1,4],['XP runs the factory',4,2,0,3],['Preben’s password',2,0,1,3],['Canteen runs out of sour cream',0,4,4,0]];
  const farge=(x,y)=>{const v=x+(4-y);return v<3?'#4fae78':v<5?'#f2cf45':v<6?'#f2923a':'#e4382d'};
  const w=vindu(`<h2>The risk matrix</h2><div class="bar"><i style="width:100%"></i></div><div class="mx">${Array.from({length:25},(_,i)=>`<i style="background:${farge(i%5,i/5|0)}"></i>`).join('')}${R.map((r,i)=>`<button data-r="${i}">${r[0]}</button>`).join('')}</div><div class="liten" style="display:flex;justify-content:space-between"><span>Up: likelihood</span><span>Right: impact</span></div><div class="boble" id="b">Preben: “Red creates a bad atmosphere on the board.”</div>`);
  const kn=[...w.querySelectorAll('[data-r]')],hj=R.map(()=>true),sett=i=>{const r=R[i],[x,y]=hj[i]?[r[1],r[2]]:[r[3],r[4]],f=[0,.02,-.02,.0,0][i];kn[i].style.left=Math.min(84,Math.max(16,(x+.5)*20))+'%';kn[i].style.top=Math.max(8,Math.min(92,(y+.5+f)*20))+'%';kn[i].className=hj[i]?'':'sjef'};R.forEach((_,i)=>sett(i));
  const P=['Can’t we say orange-ish?','My brother-in-law has never been hacked.','What if we just change the axes?','We’ve got insurance. I think.',tx('rom','Sour cream, on the other hand. Sour cream is critical.'),'Green is our brand.','I’m just not feeling that likelihood.'];
  kn.forEach((b,i)=>b.onpointerdown=e=>{e.preventDefault();if(!hj[i]){hj[i]=true;sett(i);Lyd.fx('plukk')}});
  const T0=28;let t=T0,neste=1,sum=0,n=0;const ur=setInterval(()=>{t-=.1;neste-=.1;q(w,'.bar i').style.width=t/T0*100+'%';sum+=hj.filter(Boolean).length/5;n++;
    if(neste<0){neste=.42+.62*t/T0;const f=hj.map((h,i)=>h?i:-1).filter(i=>i>=0);if(f.length){const i=f[Math.random()*f.length|0];hj[i]=false;sett(i);Lyd.fx('pop');if(Math.random()<.4)q(w,'#b').textContent=i===4?'Preben: “'+tx('rom','Sour cream, on the other hand. Sour cream is critical.')+'”':'Preben: “'+P[Math.random()*P.length|0]+'”'}}
    if(t<=0){clearInterval(ur);const p=(sum/n-.3)/.5;S.flagg.matrise=p;kvitter('The matrix is locked',p,p>.7?'The risks are where they belong. Preben has accepted red, “but only this year”.':'The minutes state that the company has five risks, all green, except '+tx('rom2','sour cream')+'.').then(res)}},100)}))}

/* Bingo */
let TALE=[['We need to think ',['synergy'],' across the silos, or at least next to them.'],['I went to a seminar on ',['AI'],'. That’s what it said on the door, anyway.'],['Backup is really just a feeling, isn’t it.',[],''],['Everything is safe ',['in the cloud'],'. It’s ever so high up.'],['We’re not there yet, but we’re on a ',['journey'],'.'],['Gunn-Tove has done the maths. It came out as a number.',[],''],['Let’s start with the ',['low-hanging fruit'],', meaning these potatoes.'],['We must be ',['agile'],', but according to a fixed five-year plan.'],['Security is all about ',['culture'],'. Musicals, mostly.'],['Can’t the CISO just finish securing things?',[],''],['The platform must be ',['robust'],' enough to survive me.'],['Have we considered ',['blockchain'],'? Asking for a brother-in-law.']];
function bingospill(){return innled(tx('bingot','The strategy day'),'<p>Preben is giving '+tx('tale','his talk “Dingsverk Towards 2040”')+'. You’ve made a bingo card, as professionals do.</p><p>Tap the word <b>when he says it</b>. Three in a row is bingo. Tap the wrong one and you giggle out loud while everyone stares.</p>','Look interested').then(()=>new Promise(res=>{
  const O=bland(TX.bingo||['synergy','AI','in the cloud','journey','low-hanging fruit','agile','culture','robust','blockchain']),truff=O.map(()=>false);
  const w=vindu(`<h2>${tx('bingoh','Dingsverk Towards 2040')}</h2><div class="port scene" style="height:130px"><canvas></canvas></div><div class="boble" id="b" style="margin-top:9px;min-height:76px"></div><div class="bar"><i></i></div><div class="bg">${O.map((o,i)=>`<button data-o="${i}">${(o[0].toUpperCase()+o.slice(1)).replace('thengende','t&shy;hengende')}</button>`).join('')}</div>`);
  const L=bland(TALE);let i=-1,t=0,feil=0,sagt='',ferdig=false;const len=3.7,cv=q(w,'canvas');
  const tegnB=()=>{if(!cv.isConnected||ferdig)return;const d=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;cv.width=W*d;cv.height=H*d;const c=cv.getContext('2d');c.scale(d,d);c.fillStyle='#b9dbe6';c.fillRect(0,0,W,H);sirk(c,W*.2,H*.75,W*.35,'#e8f2f4',H*.3);sirk(c,W*.8,H*.75,W*.4,'#d5e6ea',H*.35);c.fillStyle=JUL?'#eef4f8':'#7d5a3c';c.fillRect(0,H*.72,W,H);c.fillStyle=JUL?'#cbd9e3':'#5e4129';for(let k=0;k<5;k++)c.fillRect(0,H*(.76+k*.06),W,3);
    const k=H/125,n=performance.now()/1000;[['gunn',.22,{blunk:1}],['kim',.38,{glad:1}],['preben',.62,{tommel:Math.sin(n*2)>0,prat:Math.abs(Math.sin(n*12)),glad:1}],['synne',.82,{}]].forEach(([id,x,o])=>{c.save();c.translate(W*x,H*.97);c.scale(k,k);person(c,FOLK[id],o);c.restore()});requestAnimationFrame(tegnB)};tegnB();
  const linjer=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const neste=()=>{i++;t=len;if(i>=L.length)return slutt();sagt=L[i][1][0]||'';q(w,'#b').textContent='Preben: “'+L[i][0]+sagt+L[i][2]+'”';babl('preben',L[i][0]+sagt+L[i][2])};
  w.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const k=+b.dataset.o;if(truff[k]||ferdig)return;if(O[k]===sagt){truff[k]=true;b.className='pa';Lyd.fx('plukk')}else{feil++;Lyd.fx('feil');toast('You giggled. Gunn-Tove made a note.','minus')}});
  const ur=setInterval(()=>{if(ferdig)return;t-=.1;q(w,'.bar i').style.width=(1-t/len)*100+'%';if(t<=0)neste()},100);neste();
  const slutt=async()=>{ferdig=true;clearInterval(ur);const n=truff.filter(Boolean).length,rad=linjer.filter(l=>l.every(k=>truff[k])).length;lukk();let o={};
    if(rad){const v=await velg('deg','(You have bingo. Your whole body has bingo.)',['Shout BINGO!','Swallow it and nod gravely']);if(v===0){await si('preben','Bingo! Yes! Exactly! Finally someone who gets the strategy!',{glad:1,tommel:1});o={led:6,nerv:12}}else{await si('gunn','You nodded. I appreciate people who nod.');o={led:3}}}
    res(await kvitter('The meeting is over',n/9-feil*.06+(rad?.12:0),`${n} of 9 words, ${rad} ${rad===1?'row':'rows'}. ${tx('bingos','The strategy was adopted. Nobody knows what it is.')}`,o))}
}))}

/* Tilgangsgjennomgang */
let BRUKERE=[['geir','Left in 2014. Last login: today at 06:12',1],['bjarne.bilag','Accounts. Has access to accounts',0],['test_test','Domain administrator. Password: test',1],['brannmur.hund','Access card to the building. No systems',0],['previous.ciso','Left three weeks ago. Full access to everything',1],['solveig.canteen','Canteen. Orders supplies',0],['skriver3','A printer. Member of “Senior Management”',1],['preben.rask2','For the iPad. No password, “it kept nagging me”',1],['stian.it','The entire IT department. Needs this',0],['sommervikar2016','Can approve payments',1]];
function tilgangspill(){return innled('Access review','<p>Lill-Mette has printed a list of everyone with access. It was 300 pages long. Here are the highlights.</p>'+tx('snill','')+'<p>Tick the accounts that should be <b>blocked</b>.</p>','Find the red pen').then(()=>new Promise(res=>{
  const L=bland(BRUKERE),v=new Set(),w=vindu(`<h2>Who’s got to go?</h2>${L.map((b,i)=>`<div class="vare"><p><b>${b[0]}</b><br>${b[1]}</p><button data-i="${i}" aria-pressed="false">Block</button></div>`).join('')}<button class="stor">Done, block the selected ones</button>`);
  w.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.i!=null){const i=+b.dataset.i;v.has(i)?v.delete(i):v.add(i);b.setAttribute('aria-pressed',v.has(i));b.textContent=v.has(i)?'Blocked ✓':'Block';b.style.cssText=v.has(i)?'background:#e4382d;color:#fff':'';Lyd.fx('klikk');return}
    w.onclick=null;const r=L.filter((b,i)=>v.has(i)===!!b[2]).length;S.flagg.geirkonto=!v.has(L.findIndex(b=>b[0]==='geir'));S.flagg.tilgang=1;kvitter('The access list has been cleaned up',(r/L.length-.3)/.7,`${r} of ${L.length} correct. ${S.flagg.geirkonto?'Geir is still logged in. Geir is always logged in.':'Geir’s account has been blocked. Somewhere in Spain, a screen went dark.'}`).then(res)}
}))}

/* Tiltak */
let TILTAK=[['backup','Backup test',15,'We actually restore something. Just to see.'],['ovelse','Incident exercise with cake',10,'Everyone knows who does what. Attendance is 100 per cent because of the cake.'],['mfa','Multi-factor for everyone',20,'Everyone. Including those with their own parking sign.'],['segment','Separate network zone for the XP machine',25,'The XP machine gets some peace. We get some peace from the XP machine.'],['logg','Someone who reads the logs',25,'The logs already exist. Now a human will look at them.'],['konsulent','External consultant',40,'84 slides. Conclusion: you should hire a CISO.'],['kvante','AI-powered quantum firewall',55,'Blinks blue. Management loves it.']];
function butikk(){return new Promise(res=>{const tegnB=()=>{const w=vindu(`<h2>${tx('tiltak','The controls list')}</h2><p>You have <b>${S.bud} 000 kr</b>. Everything you turn down is, by definition, accepted risk.</p>${TILTAK.map(([id,n,p,s])=>`<div class="vare"><p><b>${n}</b><br>${s}</p><button data-t="${id}" ${S.tiltak[id]||S.bud<p?'disabled':''}>${S.tiltak[id]?'In place':p+'k'}</button></div>`).join('')}<button class="stor">Close the list</button>`);
  w.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.t){const t=TILTAK.find(x=>x[0]===b.dataset.t);S.tiltak[t[0]]=1;Lyd.fx('bra');const y=ov.scrollTop;fx({bud:-t[2],...{backup:{sik:7},ovelse:{sik:5,nerv:4},mfa:{sik:8,led:-4},segment:{sik:8},logg:{sik:7},konsulent:{led:5},kvante:{led:15}}[t[0]],poeng:20});lagre();tegnB();ov.scrollTop=y}else{Lyd.fx('klikk');lukk();res()}}};tegnB()})}
