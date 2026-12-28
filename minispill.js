// Minispillene. Hvert spill returnerer en poengsum fra 0 til 1
const ov=$('ov');
// Tekster som kan byttes ut av julevarianten
let TX={};const tx=(k,s)=>TX[k]??s;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function vindu(html,kl='ark'){ov.hidden=false;ov.innerHTML=`<div class="${kl}">${html}</div>`;ov.scrollTop=0;return ov.firstElementChild}
const lukk=()=>{ov.hidden=true;ov.innerHTML=''};
const q=(e,s)=>e.querySelector(s), bland=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const klikk=(e,s)=>new Promise(r=>q(e,s).onclick=()=>{Lyd.fx('klikk');r()});
async function innled(t,s,k='Kjør på'){const w=vindu(`<h2>${t}</h2>${s}<button class="stor">${k}</button>`);await klikk(w,'.stor')}
async function kvitter(t,p,s,o={}){
  p=Math.max(0,Math.min(1,p));const [n,f]=p>=.75?['SAMSVAR','#1d8a5b']:p>=.4?['OBSERVASJON','#c77700']:['AVVIK','#e4382d'];
  const w=vindu(`<h2>${t}</h2><span class="stempel" style="--k:${f}">${n}</span><p>${s}</p><p class="liten">${Math.round(p*100)} av 100 poeng</p><button class="stor">Videre</button>`);
  setTimeout(()=>Lyd.fx('stempel'),180);await klikk(w,'.stor');lukk();
  fx({sik:(p-.65)*17,led:(p-.75)*16,nerv:-19+p*6,bud:p>=.75?8:p>=.4?4:0,poeng:p*100,...o,...(o.led!=null?{led:(p-.75)*16+o.led}:{})});return p;
}

/* Innboksen */
let MAILER=[
 ['Konsernsjef Preben','preben.rask.ceo@gratismail.biz','Er du ledig?','Hei. Sitter i møte og kan ikke snakke. Trenger 10 gavekort til en kunde innen kl. 11. Skrap av kodene og send bilde. Ikke spør.',1,'Riktig avsender ville brukt jobbadressen. Og ville aldri klart å sende bilde.'],
 ['Preben Rask','preben.rask@dingsverk.local','HASTER!!! KLIKK HER!!!!','hei klikk på linken og logg inn MED EN GANG ellers mister vi alt. intranett/julebord-bilder. mvh sjefen. sendt fra min ipad',0,'Dessverre ekte. Dette er faktisk slik han skriver.'],
 ['IT-Suport','hjelp@dlngsverk.local','Passordet ditt er utløpt','Ditt passord utløper om 0 dager. Bekreft gammelt passord, nytt passord og ønskepassord i skjemaet.',1,'Se på domenet: dlngsverk med liten L. Og «Suport», da.'],
 ['Lill-Mette i HR','lill.mette@dingsverk.local','Obligatorisk e-læring (94 min)','Kurset «Trygg på trapp» må fullføres i dag. Det kan ikke spoles, pauses eller forstås.',0,'Ekte. Beklager på det sterkeste.'],
 ['Pakkeservice Nord','info@pakke-gebyr.top','Pakken din er stoppet i tollen','Betal 29 kr for å frigi pakken. Pakken inneholder: PAKKE.',1,'29 kroner er aldri 29 kroner.'],
 ['Solveig i kantina','solveig@dingsverk.local','Taco i dag','Det er taco. Meny ligger vedlagt som meny_endelig_v7_NY.pdf. Den som tok osten sist, vet hvem du er.',0,'Ekte, og ukas viktigste melding. Åpningsrate: 100 prosent.'],
 ['Dingsverk Kampanje','vinn@dingsverk-ipad-vinner.biz','DU HAR VUNNET!!','Logg inn med jobbpassordet for å hente premien. Kun 3 minutter igjen!',1,'Riktig å rapportere. Det var Synne i markedsføring som hadde «testet litt». 38 kolleger har logget inn.'],
 ['Fakturaavdelingen','faktura@dingsverk.local.betaling.ru.com','Nytt kontonummer','Leverandøren har byttet bank til en hyggelig øy. Vennligst oppdater kontonummer før lunsj.',1,'Domenet slutter på ru.com, ikke dingsverk.local. Nytt kontonummer på e-post? Ring og sjekk.']
];
async function mailspill(){
  await innled('Innboksen','<p>'+tx('uleste','4 812')+' uleste. Vi tar de åtte øverste.</p><p>Er e-posten ekte, eller er det phishing? Interne adresser slutter alltid på <b>@dingsverk.local</b>.</p>');
  let r=0;const L=bland(MAILER);
  for(let i=0;i<L.length;i++){const m=L[i];
    const w=vindu(`<div class="liten">E-post ${i+1} av ${L.length}</div><div class="mail"><header>${m[0]} &lt;${m[1]}&gt;<b>${m[2]}</b></header><div>${m[3]}</div></div><div id="s"><div class="to"><button class="stor lys" data-v="0">Ekte</button><button class="stor" data-v="1">Phishing</button></div></div>`);
    const v=await new Promise(res=>w.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>res(+b.dataset.v)));const ok=v===m[4];r+=ok;Lyd.fx(ok?'bra':'feil');
    q(w,'#s').innerHTML=`<div class="svar ${ok?'bra':'feil'}">${ok?'Riktig.':'Feil.'} ${m[5]}</div><button class="stor">${i<L.length-1?'Neste':'Lukk innboksen'}</button>`;await klikk(w,'.stor')}
  return kvitter('Innboksen er tom*',r/L.length,`${r} av ${L.length} riktige. *Det har kommet 61 nye mens du leste.`);
}

/* PC-en til Bjarne */
let POPP=['Du er besøkende nr. 1 000 000! Igjen!','Gratis antivirus! (Er virus.)','Enslige skrivere i nærheten av deg','PC-en din er treg. Vil du at den skal bli tregere?','Installer verktøylinje? [Ja] [Også ja]','Bitcoin eller Bjarne-bilder. Velg nå.','Lege hater ham! Regnskapsfører fant ett triks','Oppdatering 1 av 9 999 er klar','Skjermspareren din vil ha lønn'];
function virusspill(){return innled('PC-en til Bjarne','<p>Bjarne har åpnet <b>'+tx('fil','Lønn_ledelsen_HEMMELIG.xlsm.exe')+'</b>. Maskinen krypterer seg selv mens dere ser på.</p><p>1. Hold inne nettverkskabelen nederst til den er ute.<br>2. Lukk vinduer som er i veien.<br>3. Avslutt de <b>tre</b> skadelige prosessene. La Excel være, ellers gråter han.</p>').then(()=>new Promise(res=>{
  const P=bland(TX.pros||[['explorer.exe','4 %'],['excel.exe (budsjett)','11 %'],['svch0st.exe','31 %',1],['svchost.exe','2 %'],['kabal.exe (14 timer)','9 %'],['ikke_virus.exe','22 %',1],['møter.exe','97 %',2],['gratis_værmelding.exe','18 %',1]]);
  const w=vindu(`<div class="krypt"><span id="kt">Krypterer filene dine … 0 %</span><div class="bar"><i></i></div></div><div class="vin opg"><header>Oppgavebehandling</header><div style="padding:0">${P.map((p,i)=>`<button class="pr" data-p="${i}"><span>${p[0]}</span><span>${p[1]}</span></button>`).join('')}</div></div><button id="kabel">Hold inne for å dra ut nettverkskabelen</button>`,'pcen');
  let k=0,ute=false,hold=0,holder=false,neste=.6,fanget=0,feil=0,slutt=false;const kb=q(w,'#kabel');
  kb.onpointerdown=e=>{e.preventDefault();holder=true};addEventListener('pointerup',opp);addEventListener('pointercancel',opp);function opp(){holder=false}
  const pop=()=>{if(w.querySelectorAll('.pop').length>=(ute?3:6))return;const d=document.createElement('div');d.className='vin pop';d.style.left=Math.random()*26+'%';d.style.top=12+Math.random()*52+'%';let hopp=Math.random()<.28;
    d.innerHTML=`<header><span>Viktig</span><button aria-label="Lukk">X</button></header><div><p>${POPP[Math.random()*POPP.length|0]}</p></div>`;
    q(d,'button').onclick=()=>{if(hopp){hopp=false;d.style.left=Math.random()*26+'%';d.style.top=12+Math.random()*52+'%';Lyd.fx('feil');return}Lyd.fx('klikk');d.remove()};w.append(d);Lyd.fx('pop')};
  w.querySelectorAll('.pr').forEach(b=>b.onclick=()=>{if(b.classList.contains('dod')||slutt)return;const p=P[b.dataset.p];b.classList.add('dod');
    if(p[2]===1){fanget++;Lyd.fx('bra')}else if(p[2]===2){toast('Møtet ble avsluttet. Elleve personer takker deg.','pluss')}else{feil++;k+=6;Lyd.fx('feil');toast(p[0].startsWith('excel')?'Bjarne gråter stille.':p[0].startsWith('kabal')?'«Jeg hadde NESTEN gått ut!»':'Den trengte vi egentlig.','minus')}});
  const ur=setInterval(()=>{const dt=.1;k+=(ute?.55:1.9)*dt*(1-fanget*.22);neste-=dt;if(neste<0){pop();neste=ute?3.6:1.7}
    if(holder&&!ute){hold+=dt;kb.textContent=`Drar … ${Math.min(100,Math.round(hold/1.6*100))} %`;if(hold>=1.6){ute=true;kb.className='ute';kb.textContent='Kabelen er ute. Smitten er isolert.';Lyd.fx('plukk')}}else if(!ute&&hold>0){hold=Math.max(0,hold-dt);if(!hold)kb.textContent='Hold inne for å dra ut nettverkskabelen'}
    q(w,'#kt').textContent=`Krypterer filene dine … ${Math.min(100,k|0)} %`;q(w,'.krypt i').style.width=Math.min(100,k)+'%';
    if((k>=100||fanget===3&&ute)&&!slutt){slutt=true;clearInterval(ur);removeEventListener('pointerup',opp);removeEventListener('pointercancel',opp);const p=k>=100?.1:Math.max(.4,1.12-k/75-feil*.1);
      setTimeout(()=>kvitter('Maskinen er '+(k>=100?'en murstein':'reddet'),p,k>=100?'Alt ble kryptert. Bjarne spør om han kan «angre med Ctrl+Z».':`Stoppet på ${k|0} prosent. Bjarne lover å aldri åpne vedlegg igjen. Han åpner et vedlegg mens han sier det.`).then(res),700)}
  },100)}))}

/* Patchetirsdag */
function patchespill(){return innled('Patchetirsdag','<p>Røde servere må patches før de går ned. Trykk på dem så fort de lyser.</p><p>Den gule er <b>Geir sin</b>. Geir sluttet i 2014. Ingen vet hva serveren gjør. <b>Ikke rør den</b>, uansett hva den sier.</p>'+tx('frys',''),'Skru av telefonen').then(()=>new Promise(res=>{
  const N=['WEB-01','WEB-02','FIL','E-POST','LØNN','DINGS-ERP','GEIR','BACKUP?','PRINT','TEST (PROD)',tx('srv','AD'),'KAFFE'],w=vindu(`<h2>Patchetirsdag</h2><div class="bar"><i style="width:100%"></i></div><div class="rack">${N.map((n,i)=>`<button data-i="${i}" class="${i===6?'geir':''}">${n}</button>`).join('')}</div><div class="boble" id="b">Stian: «Jeg holder lommelykta.»</div>`);
  const T0=30,kn=[...w.querySelectorAll('[data-i]')],st=N.map(()=>0);let t=T0,treff=0,bom=0,geir=0,neste=.5;
  const G=['trykk på meg','det går bra','du vil jo','bare én gang','Geir sier ja'];
  kn.forEach((b,i)=>b.onpointerdown=e=>{e.preventDefault();if(i===6){geir++;Lyd.fx('feil');rystelse=.3;q(w,'#b').textContent=['Heisen stoppet. Og fontenen i Drammen.','Alle lønnsslipper er nå på nynorsk.','Noe startet i kjelleren. Det synger.'][Math.min(2,geir-1)];return}if(st[i]>0){st[i]=0;treff++;b.className='';b.textContent='Patchet';setTimeout(()=>{if(!st[i])b.textContent=N[i]},500);Lyd.fx('plukk')}});
  const ur=setInterval(()=>{t-=.1;neste-=.1;q(w,'.bar i').style.width=t/T0*100+'%';
    for(let i=0;i<12;i++){if(st[i]>0){st[i]-=.1;if(st[i]<=0){st[i]=-3;bom++;kn[i].className='nede';kn[i].textContent=N[i]+' nede';Lyd.fx('feil')}}else if(st[i]<0){st[i]+=.1;if(st[i]>=0){st[i]=0;kn[i].className='';kn[i].textContent=N[i]}}}
    if(neste<0&&t>1){neste=.42+.5*t/T0;const f=st.map((s,i)=>s===0&&i!==6?i:-1).filter(i=>i>=0);if(f.length){const i=f[Math.random()*f.length|0];st[i]=1.15+.7*t/T0;kn[i].className='syk';kn[i].textContent=N[i]+' sårbar'}if(Math.random()<.35)kn[6].textContent=G[Math.random()*G.length|0]}
    if(t<=0){clearInterval(ur);S.flagg.geir=geir;kvitter('Patchevinduet er stengt',treff/(treff+bom||1)-geir*.2,`${treff} patchet, ${bom} gikk ned. ${geir?`Du rørte serveren til Geir ${geir} ${geir>1?'ganger':'gang'}.`:'Serveren til Geir står urørt. Den virker skuffet.'}`).then(res)}
  },100)}))}

/* Resepsjonen */
let BESOK=[
 ['bjarne','«Jeg jobber her. Tror jeg.»','Adgangskort: Bjarne Bilag. Bildet stemmer. Kortet er laminert to ganger.',1,'Bjarne slipper inn og går i feil etasje.'],
 ['stige','«Jeg skal bare … opp. Med stigen.»','Ingen kort. Gul vest. Peker oppover og nikker selvsikkert.',0,'En gul vest er ikke et adgangskort. Han gikk rett til nabobygget og kom inn der.'],
 ['preben','«Vet du ikke hvem jeg er?»','Ingen kort. «Det ligger i båten.»',0,'Regelen gjelder alle. Han fikk besøkslapp og skrev «Sjef» under formål.',{led:-3}],
 ['berit','«Hei! Jeg har avtale kl. 10.»','Berit Bolt, Bolt & Mutter. Står på dagens besøksliste. Viser legitimasjon.',1,'Forbilledlig. Du blir litt rørt.'],
 ['pizza','«14 pizzaer! Holder du døra?»','Ingen bestilling registrert. Hendene er veldig fulle. Lukter fantastisk.',0,'Klassisk triks. Pizzaene måtte dessverre beslaglegges.'],
 ['konsulent','«Kjell. Fra data.»','Kort utstedt av «Dingsvrek AS». Tusj på bildet.',0,'Dingsvrek. Han var så nær.'],
 ['hund','«Voff.»','Adgangskort: Brannmur, kontorhund. Bildet stemmer. Gyldig ut året.',1,'Eneste ansatte som alltid bærer kortet synlig.'],
 ['gamle','«Jeg glemte bare laderen min.»','Kortet er fortsatt aktivt. Han sluttet for tre uker siden. Lukter bål.',0,'Tilgangen hans var aldri sperret. Du sendte laderen ut til ham, og en klem.']
];
async function portspill(){
  await innled('Vakt i resepsjonen','<p>Odd må på do. Du passer porten.</p><p>Slipp inn dem som har <b>gyldig kort eller står på besøkslista</b>. Stopp resten, uansett tittel.</p><p>Besøksliste i dag: <b>'+tx('liste','Berit Bolt')+'</b>.</p>');
  let r=0,L=[BESOK[0],...bland(BESOK.slice(1))],led=0;
  for(let i=0;i<L.length;i++){const b=L[i];
    const w=vindu(`<div class="port"><canvas></canvas></div><div class="boble" style="margin-top:9px">${b[1]}</div><div class="kort">${b[2]}</div><div class="bar"><i style="width:100%"></i></div><div id="s"><div class="to"><button class="stor lys" data-v="1">Slipp inn</button><button class="stor" data-v="0">Stopp</button></div></div>`);
    let p=0,kjør=true,svar=null;const cv=q(w,'canvas');
    const tegnP=()=>{if(!kjør||!cv.isConnected)return;const d=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;cv.width=W*d;cv.height=H*d;const c=cv.getContext('2d');c.scale(d,d);c.fillStyle='#e9cfa0';c.fillRect(0,0,W,H);c.fillStyle='#bfe0e6';c.fillRect(W*.08,H*.08,W*.84,H*.7);c.fillStyle='#8fb7c0';c.fillRect(W*.08,H*.6,W*.84,H*.18);c.fillStyle='#6b4a36';for(const x of[.08,.49,.9])c.fillRect(W*x,H*.06,W*.02,H*.76);c.fillStyle='#c48b50';c.fillRect(0,H*.8,W,H*.2);
      p=Math.min(1,p+.045);const ut=svar==null?0:(svar?W*.7:-W*.7)*Math.min(1,(ferd+=.05)),x=W*(-.2+.7*p)+ut,s=H/118;c.save();c.translate(x,H*.96);c.scale(s*(b[0]==='hund'?1.5:1),s*(b[0]==='hund'?1.5:1));
      if(b[0]==='stige'){c.save();c.rotate(-.1);c.strokeStyle='#c9ccd4';c.lineWidth=4;c.strokeRect(-46,-112,16,112);for(let i=0;i<7;i++){c.beginPath();c.moveTo(-46,-14*i-12);c.lineTo(-30,-14*i-12);c.stroke()}c.restore()}
      if(b[0]==='hund')hund(c,performance.now()/1000,p<1);else person(c,FOLK[b[0]],{gang:p<1||svar!=null?performance.now()/90:null,prat:svar==null?Math.abs(Math.sin(performance.now()/90))*.8:0,sint:svar===0});
      if(b[0]==='pizza')for(let i=0;i<7;i++){rr(c,-22+(i%2)*3,-36-i*8,44,8,1,i%2?'#e6c79a':'#d9b27c');c.strokeStyle=INK;c.lineWidth=1.5;c.stroke()}
      c.restore();requestAnimationFrame(tegnP)};let ferd=0;tegnP();babl(b[0],b[1]);
    const v=await new Promise(res=>{let t=14;const ur=setInterval(()=>{t-=.1;const e=q(w,'.bar i');if(e)e.style.width=t/14*100+'%';if(t<=0){clearInterval(ur);res(-1)}},100);w.querySelectorAll('[data-v]').forEach(k=>k.onclick=()=>{clearInterval(ur);res(+k.dataset.v)})});
    svar=v===-1?1:v;const ok=v===b[3];r+=ok;if(b[4+1]&&v===0)led+=b[5].led;Lyd.fx(b[0]==='hund'?'voff':ok?'bra':'feil');
    q(w,'#s').innerHTML=`<div class="svar ${ok?'bra':'feil'}">${v===-1?'Du nølte, og døra gled opp av seg selv. ':ok?'':(b[3]?'Den personen skulle faktisk inn. ':'Slapp inn. Uff. ')}${v===-1&&b[3]===1?'Heldigvis var det greit denne gangen.':b[4]}</div><button class="stor">${i<L.length-1?'Neste':'Gi Odd nøklene'}</button>`;await klikk(w,'.stor');kjør=false}
  return kvitter('Vakten er over',r/L.length,`${r} av ${L.length} riktige avgjørelser. Odd er imponert. ${tx('odd','Han pleier å vinke inn alle med hjelm.')}`,{led});
}

/* Kundens sikkerhetsskjema */
let SKJEMA=()=>[
 ['17. Har dere en sikkerhetspolicy som er godkjent av ledelsen?',0,'Stian: «Ja, Preben signerte. Han trodde det var en bursdagshilsen, men signert er signert.»'],
 ['23. Er alle ansatte kjent med policyen?',2,'Lill-Mette: «Hvilken policy?»'],
 ['58. Tas det sikkerhetskopi av alle kritiske systemer?',0,'Stian: «Backup? Hver natt. Grønn hake og alt.»'],
 ['59. Er gjenoppretting fra sikkerhetskopi testet det siste året?',S.tiltak.backup?0:2,S.tiltak.backup?'Stian: «Ja! Forrige dagen! Det var skikkelig ekkelt, men det gikk!»':'Stian ser på skoene sine. Lenge.'],
 ['104. Brukes flerfaktorautentisering for alle brukere?',S.tiltak.mfa&&!S.flagg.unntak?0:1,S.tiltak.mfa&&!S.flagg.unntak?'Stian: «Alle. Til og med Preben. Jeg har bildebevis.»':'Stian: «Alle unntatt ledelsen, Bjarne og dem som spurte pent.»'],
 ['188. Er alle produksjonssystemer på en støttet programvareversjon?',2,'Fra arkivet høres oppstartslyden til Windows XP.'],
 ['203. Er brannmuren dyrevennlig?',3,'Oversettelsesfeil fra tysk. Brannmur logrer med halen.'],
 ['246. Finnes det en beredskapsplan for cyberhendelser?',S.tiltak.ovelse?0:1,S.tiltak.ovelse?'Solveig: «Ja, vi øvde. Med kake. Jeg er innsatsleder.»':'Det finnes en perm. Den heter «Beredskap». Den inneholder én post-it: «ring Geir».'],
 ['311. Har underleverandørene deres signert databehandleravtale?',1,'Gunn-Tove: «De viktige. Og de uviktige. Men ikke de i midten.»'],
 ['412. Bekreft at ingen romvesener har domeneadministrator.',3,'Noen hos kunden sjekker om du leser skjemaet. Respekt.']
];
function skjemaspill(){return innled(tx('skjemat','412 spørsmål fra Bayerische Blech'),tx('skjemai','<p>Kunden vil vite om dere er sikre før de bestiller 40 000 dingser. Fristen var i går.</p>')+'<p>Kim-Andre fra salg står bak deg og puster «bare kryss ja». Svar <b>ærlig</b>, og spør kollegene hvis du er usikker (koster litt tid).</p>','Åpne skjemaet').then(()=>new Promise(res=>{
  const Q=SKJEMA(),A=['Ja','Delvis','Nei','Ikke relevant'],sv=Q.map(()=>null);let spurt=0;
  const w=vindu(`<h2>${tx('skjemah','Supplier Security Questionnaire')}</h2><p class="liten">${tx('skjemaf','Bayerische Blech GmbH, versjon 9.3.')} Vi viser 10 av 412. Resten har du tatt i tankene.</p>${Q.map((s,i)=>`<div class="sp"><p>${s[0]}</p><div class="kr" role="radiogroup">${A.map((a,j)=>`<button data-q="${i}" data-a="${j}" role="radio" aria-checked="false">${a}</button>`).join('')}</div><button class="spor" data-s="${i}">Spør noen som vet</button></div>`).join('')}<div class="boble" id="kim">Kim-Andre: «Bare JA nedover, så er vi ferdige før lunsj!»</div><button class="stor" disabled style="opacity:.5">Send inn (0 av ${Q.length})</button>`);
  const K=['«Ja er et fint ord. Kort. Positivt.»','«Nei? NEI? Tenk på bonusen min!»','«Delvis høres ut som nei med slips.»','«Kan vi skrive JA* og så glemme stjernen?»','«Jeg har allerede lovet dem alt dette.»'];
  w.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.s!=null){const h=document.createElement('div');h.className='hint';h.textContent=Q[b.dataset.s][2];b.replaceWith(h);spurt++;Lyd.fx('klikk');return}
    if(b.dataset.q!=null){const i=+b.dataset.q;sv[i]=+b.dataset.a;w.querySelectorAll(`[data-q="${i}"]`).forEach(x=>{x.classList.toggle('pa',x===b);x.setAttribute('aria-checked',x===b)});Lyd.fx('klikk');q(w,'#kim').textContent='Kim-Andre: '+K[sv[i]===2?1:sv[i]===1?2:[0,3,4][Math.random()*3|0]];const n=sv.filter(x=>x!=null).length,k=q(w,'.stor');k.textContent=`Send inn (${n} av ${Q.length})`;if(n===Q.length){k.disabled=false;k.style.opacity=1}return}
    if(b.classList.contains('stor')&&!b.disabled){w.onclick=null;let r=0,l=0;Q.forEach((s,i)=>{if(sv[i]===s[1])r++;else if(s[1]<3&&sv[i]<s[1])l++});S.flagg.logn=l;S.flagg.skjema=1;
      kvitter('Skjemaet er sendt',r/Q.length,(l>2?`Du pyntet på sannheten ${l} ganger. Kim-Andre har tårer i øynene av stolthet. Kunden har notert alt.`:l?`${l} svar var litt rosa. Resten var ærlige.`:tx('aerlig','Ærlig hele veien. Kunden svarte: «Endelig noen som ikke har krysset ja på romvesenene.»')),{nerv:-6-spurt*.5,led:l>2?8:l?0:-4,bud:l>2?12:10}).then(res)}}
}))}

/* Risikomatrisen */
function matrisespill(){return innled('Risikomatrisen','<p>Du har plassert risikoene riktig. Preben synes matrisen er «litt rød» og drar dem mot det grønne hjørnet.</p><p><b>Trykk på en risiko</b> for å sette den tilbake der den hører hjemme. Den som ligger i rødt til slutt, får kanskje budsjett.</p>').then(()=>new Promise(res=>{
  const R=TX.risiko||[['Løsepenge-virus',4,0,0,4],['Ingen testet backup',3,1,1,4],['XP styrer fabrikken',4,2,0,3],['Preben sitt passord',2,0,1,3],['Kantina går tom for rømme',0,4,4,0]];
  const farge=(x,y)=>{const v=x+(4-y);return v<3?'#4fae78':v<5?'#f2cf45':v<6?'#f2923a':'#e4382d'};
  const w=vindu(`<h2>Risikomatrisen</h2><div class="bar"><i style="width:100%"></i></div><div class="mx">${Array.from({length:25},(_,i)=>`<i style="background:${farge(i%5,i/5|0)}"></i>`).join('')}${R.map((r,i)=>`<button data-r="${i}">${r[0]}</button>`).join('')}</div><div class="liten" style="display:flex;justify-content:space-between"><span>Opp: sannsynlighet</span><span>Høyre: konsekvens</span></div><div class="boble" id="b">Preben: «Rødt gir dårlig stemning i styret.»</div>`);
  const kn=[...w.querySelectorAll('[data-r]')],hj=R.map(()=>true),sett=i=>{const r=R[i],[x,y]=hj[i]?[r[1],r[2]]:[r[3],r[4]],f=[0,.02,-.02,.0,0][i];kn[i].style.left=Math.min(84,Math.max(16,(x+.5)*20))+'%';kn[i].style.top=Math.max(8,Math.min(92,(y+.5+f)*20))+'%';kn[i].className=hj[i]?'':'sjef'};R.forEach((_,i)=>sett(i));
  const P=['Kan vi ikke si oransje-ish?','Min svoger har aldri blitt hacket.','Hva om vi bare endrer aksene?','Vi har jo forsikring. Tror jeg.',tx('rom','Rømme derimot. Rømme er kritisk.'),'Grønt er merkevaren vår.','Jeg føler ikke den sannsynligheten.'];
  kn.forEach((b,i)=>b.onpointerdown=e=>{e.preventDefault();if(!hj[i]){hj[i]=true;sett(i);Lyd.fx('plukk')}});
  const T0=28;let t=T0,neste=1,sum=0,n=0;const ur=setInterval(()=>{t-=.1;neste-=.1;q(w,'.bar i').style.width=t/T0*100+'%';sum+=hj.filter(Boolean).length/5;n++;
    if(neste<0){neste=.42+.62*t/T0;const f=hj.map((h,i)=>h?i:-1).filter(i=>i>=0);if(f.length){const i=f[Math.random()*f.length|0];hj[i]=false;sett(i);Lyd.fx('pop');if(Math.random()<.4)q(w,'#b').textContent=i===4?'Preben: «'+tx('rom','Rømme derimot. Rømme er kritisk.')+'»':'Preben: «'+P[Math.random()*P.length|0]+'»'}}
    if(t<=0){clearInterval(ur);const p=(sum/n-.3)/.5;S.flagg.matrise=p;kvitter('Matrisen er låst',p,p>.7?'Risikoene ligger der de hører hjemme. Preben har godtatt rødt, «men bare i år».':'Protokollen sier at bedriften har fem risikoer, alle grønne, bortsett fra '+tx('rom2','rømme')+'.').then(res)}},100)}))}

/* Bingo */
let TALE=[['Vi må tenke ',['synergi'],' på tvers av siloene, eller i hvert fall ved siden av dem.'],['Jeg var på et seminar om ',['KI'],'. Det sto på døra i hvert fall.'],['Backup er vel egentlig bare en følelse.',[],''],['Alt ligger trygt ',['i skyen'],'. Den er jo høyt oppe.'],['Vi er ikke i mål, men vi er på en ',['reise'],'.'],['Gunn-Tove har regnet på det. Det ble et tall.',[],''],['La oss starte med de ',['lavthengende fruktene'],', altså potetene her.'],['Vi skal være ',['smidige'],', men etter en fast femårsplan.'],['Sikkerhet handler om ',['kultur'],'. Særlig teater.'],['Kan ikke CISO-en bare sikre ferdig?',[],''],['Plattformen må være ',['robust'],' nok til å tåle meg.'],['Har vi vurdert ',['blokkjede'],'? Jeg spør for en svoger.']];
function bingospill(){return innled(tx('bingot','Strategisamlingen'),'<p>Preben holder '+tx('tale','innlegget «Dingsverk mot 2040»')+'. Du har laget bingobrett, slik profesjonelle gjør.</p><p>Trykk på ordet <b>når han sier det</b>. Tre på rad gir bingo. Trykker du feil, fniser du høyt og alle ser på deg.</p>','Se interessert ut').then(()=>new Promise(res=>{
  const O=bland(TX.bingo||['synergi','KI','i skyen','reise','lavthengende fruktene','smidige','kultur','robust','blokkjede']),truff=O.map(()=>false);
  const w=vindu(`<h2>${tx('bingoh','Dingsverk mot 2040')}</h2><div class="port scene" style="height:130px"><canvas></canvas></div><div class="boble" id="b" style="margin-top:9px;min-height:76px"></div><div class="bar"><i></i></div><div class="bg">${O.map((o,i)=>`<button data-o="${i}">${(o[0].toUpperCase()+o.slice(1)).replace('thengende','t&shy;hengende')}</button>`).join('')}</div>`);
  const L=bland(TALE);let i=-1,t=0,feil=0,sagt='',ferdig=false;const len=3.7,cv=q(w,'canvas');
  const tegnB=()=>{if(!cv.isConnected||ferdig)return;const d=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;cv.width=W*d;cv.height=H*d;const c=cv.getContext('2d');c.scale(d,d);c.fillStyle='#b9dbe6';c.fillRect(0,0,W,H);sirk(c,W*.2,H*.75,W*.35,'#e8f2f4',H*.3);sirk(c,W*.8,H*.75,W*.4,'#d5e6ea',H*.35);c.fillStyle=JUL?'#eef4f8':'#7d5a3c';c.fillRect(0,H*.72,W,H);c.fillStyle=JUL?'#cbd9e3':'#5e4129';for(let k=0;k<5;k++)c.fillRect(0,H*(.76+k*.06),W,3);
    const k=H/125,n=performance.now()/1000;[['gunn',.22,{blunk:1}],['kim',.38,{glad:1}],['preben',.62,{tommel:Math.sin(n*2)>0,prat:Math.abs(Math.sin(n*12)),glad:1}],['synne',.82,{}]].forEach(([id,x,o])=>{c.save();c.translate(W*x,H*.97);c.scale(k,k);person(c,FOLK[id],o);c.restore()});requestAnimationFrame(tegnB)};tegnB();
  const linjer=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const neste=()=>{i++;t=len;if(i>=L.length)return slutt();sagt=L[i][1][0]||'';q(w,'#b').textContent='Preben: «'+L[i][0]+sagt+L[i][2]+'»';babl('preben',L[i][0]+sagt+L[i][2])};
  w.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const k=+b.dataset.o;if(truff[k]||ferdig)return;if(O[k]===sagt){truff[k]=true;b.className='pa';Lyd.fx('plukk')}else{feil++;Lyd.fx('feil');toast('Du fniste. Gunn-Tove noterte det.','minus')}});
  const ur=setInterval(()=>{if(ferdig)return;t-=.1;q(w,'.bar i').style.width=(1-t/len)*100+'%';if(t<=0)neste()},100);neste();
  const slutt=async()=>{ferdig=true;clearInterval(ur);const n=truff.filter(Boolean).length,rad=linjer.filter(l=>l.every(k=>truff[k])).length;lukk();let o={};
    if(rad){const v=await velg('deg','(Du har bingo. Hele kroppen din har bingo.)',['Rop BINGO!','Svelg det og nikk alvorlig']);if(v===0){await si('preben','Bingo! Ja! Akkurat! Endelig en som forstår strategien!',{glad:1,tommel:1});o={led:6,nerv:12}}else{await si('gunn','Du nikket. Jeg setter pris på folk som nikker.');o={led:3}}}
    res(await kvitter('Samlingen er over',n/9-feil*.06+(rad?.12:0),`${n} av 9 ord, ${rad} ${rad===1?'rad':'rader'}. ${tx('bingos','Strategien ble vedtatt. Ingen vet hva den er.')}`,o))}
}))}

/* Tilgangsgjennomgang */
let BRUKERE=[['geir','Sluttet i 2014. Sist pålogget: i dag kl. 06.12',1],['bjarne.bilag','Regnskap. Tilgang til regnskap',0],['test_test','Domeneadministrator. Passord: test',1],['brannmur.hund','Adgangskort til bygget. Ingen systemer',0],['forrige.ciso','Sluttet for tre uker siden. Full tilgang til alt',1],['solveig.kantina','Kantine. Bestiller varer',0],['skriver3','En skriver. Medlem av «Øverste ledelse»',1],['preben.rask2','Til iPad-en. Uten passord, «det maste sånn»',1],['stian.it','Hele IT-avdelingen. Trenger dette',0],['sommervikar2016','Kan godkjenne utbetalinger',1]];
function tilgangspill(){return innled('Tilgangsgjennomgang','<p>Lill-Mette har skrevet ut en liste over alle med tilgang. Den var på 300 sider. Her er høydepunktene.</p>'+tx('snill','')+'<p>Kryss av for kontoene som skal <b>sperres</b>.</p>','Finn fram rødpennen').then(()=>new Promise(res=>{
  const L=bland(BRUKERE),v=new Set(),w=vindu(`<h2>Hvem skal ut?</h2>${L.map((b,i)=>`<div class="vare"><p><b>${b[0]}</b><br>${b[1]}</p><button data-i="${i}" aria-pressed="false">Sperr</button></div>`).join('')}<button class="stor">Ferdig, sperr de valgte</button>`);
  w.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.i!=null){const i=+b.dataset.i;v.has(i)?v.delete(i):v.add(i);b.setAttribute('aria-pressed',v.has(i));b.textContent=v.has(i)?'Sperres ✓':'Sperr';b.style.cssText=v.has(i)?'background:#e4382d;color:#fff':'';Lyd.fx('klikk');return}
    w.onclick=null;const r=L.filter((b,i)=>v.has(i)===!!b[2]).length;S.flagg.geirkonto=!v.has(L.findIndex(b=>b[0]==='geir'));S.flagg.tilgang=1;kvitter('Tilgangene er ryddet',(r/L.length-.3)/.7,`${r} av ${L.length} riktige. ${S.flagg.geirkonto?'Geir er fortsatt pålogget. Geir er alltid pålogget.':'Kontoen til Geir er sperret. Et sted i Spania slukket en skjerm.'}`).then(res)}
}))}

/* Tiltak */
let TILTAK=[['backup','Test av backup',15,'Vi gjenoppretter faktisk noe. Bare for å se.'],['ovelse','Beredskapsøvelse med kake',10,'Alle vet hvem som gjør hva. Oppmøtet er 100 prosent på grunn av kaka.'],['mfa','Flerfaktor for alle',20,'Alle. Også dem med eget parkeringsskilt.'],['segment','Egen nettsone til XP-maskinen',25,'XP-maskinen får være i fred. Vi får være i fred for XP-maskinen.'],['logg','Noen som leser loggene',25,'Loggene finnes allerede. Nå skal et menneske se på dem.'],['konsulent','Ekstern konsulent',40,'84 lysbilder. Konklusjon: dere bør ansette en CISO.'],['kvante','KI-drevet kvantebrannmur',55,'Blinker blått. Ledelsen elsker den.']];
function butikk(){return new Promise(res=>{const tegnB=()=>{const w=vindu(`<h2>${tx('tiltak','Tiltakslista')}</h2><p>Du har <b>${S.bud} 000 kr</b>. Alt du velger bort, er per definisjon akseptert risiko.</p>${TILTAK.map(([id,n,p,s])=>`<div class="vare"><p><b>${n}</b><br>${s}</p><button data-t="${id}" ${S.tiltak[id]||S.bud<p?'disabled':''}>${S.tiltak[id]?'På plass':p+'k'}</button></div>`).join('')}<button class="stor">Lukk lista</button>`);
  w.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.t){const t=TILTAK.find(x=>x[0]===b.dataset.t);S.tiltak[t[0]]=1;Lyd.fx('bra');const y=ov.scrollTop;fx({bud:-t[2],...{backup:{sik:7},ovelse:{sik:5,nerv:4},mfa:{sik:8,led:-4},segment:{sik:8},logg:{sik:7},konsulent:{led:5},kvante:{led:15}}[t[0]],poeng:20});lagre();tegnB();ov.scrollTop=y}else{Lyd.fx('klikk');lukk();res()}}};tegnB()})}
