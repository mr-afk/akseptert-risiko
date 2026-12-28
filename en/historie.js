// Fem dager, folk som snakker, og slutten

// ┌──────────────────────────────────────────────────────────────┐
// │ TODO (Geir, 12.03.2014): Move the password to a vault before │
// │ anyone notices. Will do it tomorrow.                         │
// │ TODO (Stian, 2019): Will do it tomorrow.                     │
// │ TODO (Stian, 2023): Seriously. Tomorrow.                     │
// └──────────────────────────────────────────────────────────────┘
const TERMINALPASSORD='DingsBums2014';

const åpne=()=>igang?DAGER[S.dag].oppdrag.filter(o=>!S.gjort.includes(o.id)&&(!o.etter||S.gjort.includes(o.etter))):[];
const ferdigDag=()=>DAGER[S.dag].oppdrag.every(o=>S.gjort.includes(o.id));
const verb=id=>({pc:'Use the PC',ut:'Drive home',kaffe:'Have a coffee',xp:'Look at the XP machine',printer:'Check the printer',server:'Look at the servers',bord:'Inspect the meeting table',golf:'Putt a ball',bøtte:'Look in the bucket',geir:'Touch Geir’s server',jord:'Look at the tractor',terminal:'Use the terminal',plakat:'Read the poster'})[id];

// Knappen sier hva du gjør. Her står det CISO-en faktisk sier (parentes = handling uten ord)
const REPLIKK={
 "Rør den bitte litt":"(You touch it with one finger.)",
 "Si at det er en eksklusiv VIP-pålogging":"This isn’t two-factor. This is an exclusive VIP login.",
 "Vis henne prisen på ett døgn stans":"One day of downtime costs us four million kroner.",
 "Gråt litt":"(You cry a little.)",
 "Foreslå å kutte konsulenter i stedet":"What if we cut consultants instead?",
 "Forby all KI, for alltid":"No! All AI is banned from now on. Forever.",
 "Få dataene slettet, og finn et godkjent verktøy sammen med henne":"No. We’ll get the data deleted, and then we’ll find an approved tool together.",
 "Be om eget horoskop":"What does my horoscope say?",
 "Bytt passord og flytt den til gjestenettet":"It’s getting a new password and moving to the guest network.",
 "Dra ut kontakten":"(You pull the plug. The canteen goes completely silent.)",
 "Del inntektene med Solveig":"Shall we split the profits, Solveig?",
 "Bytt passordet, legg det i et hvelv og sjekk loggen":"We change the password, put it in a vault and check who’s been in.",
 "Slett linja i koden, så er det borte":"Just delete that line of code, and it’s gone.",
 "Kjør filen som heter disko.exe":"(You run disco.exe. Of course you do.)",
 "Send e-post til alle om at e-posten er nede":"Send everyone an email saying the email is down.",
 "Isoler de smittede maskinene og samle kriseteamet":"Isolate the infected machines and assemble the crisis team. Don’t delete anything, we need the evidence.",
 "Dra ut hovedsikringen i bygget":"Pull the main fuse!",
 "Betal, det går fortest":"Just pay. It’s quickest.",
 "Be angriperen om faktura med 30 dagers forfall":"Tell them we need an invoice. With 30-day terms.",
 "Kjære Geir. Ja":"Yes. Dear, dear Geir.",
 "Si det du vet, det du ikke vet, og når du ringer tilbake":"We’re under attack. We don’t know the extent yet. I’ll call you at six with whatever we know by then.",
 "Rop BINGO!":"BINGO!",
 "Svelg det og nikk alvorlig":"(You swallow it and nod gravely.)",
 "Hjelp ham, det tar bare ti minutter":"Come on, let’s have a look. It’ll only take ten minutes.",
 "Lån ham ditt passord så lenge":"You can borrow my password for now.",
 "Send ham til Stian":"Go and see Stian. He’ll help you.",
 "Send alt":"Sure, just send everything.",
 "Send en tom fil og et hjerte":"Send them an empty file. And a heart.",
 "Bytt passord på alt, nå":"We’re changing the password on everything. Now.",
 "Be henne slette innlegget":"Can you delete the post? Right away?",
 "Lik innlegget":"(You like the post.)",
 "Forklar det én gang til":"No. That line is the reason we’ll have a budget next year as well.",
 "Døp den om til «vekst»":"That’s a typo. It should say “growth”.",
 "La henne ta litt":"You can have a little of it.",
 "Syng":"(You sing. All the verses.)",
 "Gjem deg i serverrommet":"I just need to … look at a server. For a long time.",
 "Send Stian":"Take Stian. He loves singing.",
 "Be Odd løpe etter":"After him, Odd! RUN!",
 "Spør hvilke servere":"Which servers?",
 "Takk Odd for innsatsen":"How very helpful of you, Odd.",
 "Lag skrapelyder til linja brytes":"Krrrsh … bad signal … krrrsh … tunnel …",
 "Sjekk DNS":"Have you checked DNS?",
 "Sjekk sertifikatet":"Have you checked the certificate?",
 "Finn musa":"I’ll look for the mouse.",
 "Riv den ned og varsle alle 22":"Take it down, and I’ll warn all 22.",
 "Skann den selv":"(You scan the code. Just to check.)",
 "Stek ekte vafler til alle":"Then we’ll make real waffles for everyone!",
 "Takk henne, og gå gjennom adgangsloggen":"Thanks, Ragna. I’ll go through the access log.",
 "Takk henne og gå videre":"Thanks, Ragna!",
 "Spør hvem som har nøkkel":"Who actually has a key to it?",
 "Søk på din egen stilling":"In that case, I’d like to apply for it.",
 "Rett skrivefeilene i advarselen":"There are two typos here. I’ve corrected them.",
 "Be pent om en ny sjanse":"Can I have another chance? Pretty please?",
 "Vis ham hva dere har unngått så langt":"Look at this. This is everything that has NOT happened.",
 "Unnskyld deg masse":"Sorry. Sorry. Very sorry.",
 "Spør hva han er misfornøyd med":"What exactly are you unhappy with?",
 "Klapp hunden og pust":"(You pat the dog and breathe.)",
 "Be om råd":"Any good advice?",
 "Diskuter tilgangsstyring":"What access rights do you actually have?",
 "Ta imot fruktkurven":"Oh, thank you. Is that for me?",
 "Be om en faktisk fridag":"Can I have a day off? A whole one?",
 "Varsle kundene og steng hullet":"We warn the customers and plug the hole straight away.",
 "Kjøp den tilbake":"Then we’ll buy it back.",
 "Vent og se":"We’ll wait and see.",
 "Rydd opp nå, sammen med Stian":"Come on, let’s clean this up together.",
 "Be noen andre ta det":"Can’t someone else do it?",
 "Kall det en kampanje":"That? That’s a campaign.",
 "Sitt på bøtta":"(You sit down on the bucket.)",
 "Be om forskudd":"Can I have a small advance?",
 "Selg Prebens skrivebord":"Then I’m selling Preben’s desk."
};

// Det folk faktisk gjør når du svarer. Uten oppføring her svarer de bare med en gang
const HANDLING={
 'Be Odd løpe etter':()=>tur('odd',4.5,27.5,8.5,{bærer:'server'}),
 'Send ham til Stian':()=>tur('bjarne',37.5,12.5,5.5),
 'Hjelp ham, det tar bare ti minutter':()=>gjør('deg','laptop'),
 'Send alt':()=>gjør('kim','laptop','fil'),
 'Send en tom fil og et hjerte':()=>gjør('kim','laptop','hjerte'),
 'Bytt passord på alt, nå':()=>gjør('deg','laptop'),
 'Be henne slette innlegget':()=>gjør('synne','telefon'),
 'Lik innlegget':()=>gjør('deg','telefon','hjerte'),
 'Syng':()=>gjør('deg',null,'note'),
 'Sjekk DNS':()=>gjør('stian','laptop'),
 'Sjekk sertifikatet':()=>gjør('stian','laptop'),
 'Finn musa':()=>musa(),
 'Riv den ned og varsle alle 22':()=>gjør('deg','telefon','ring'),
 'Skann den selv':()=>gjør('deg','telefon','ring'),
 'Stek ekte vafler til alle':()=>gjør('solveig','vafler','damp'),
 'Takk henne, og gå gjennom adgangsloggen':()=>gjør('deg','laptop'),
 'Søk på din egen stilling':()=>gjør('deg','papir'),
 'Rett skrivefeilene i advarselen':()=>gjør('deg','papir'),
 'Ta imot fruktkurven':()=>{NPC.lill.uttrykk=null;spiller.prop='kurv'},
 'Varsle kundene og steng hullet':()=>gjør('deg','telefon','ring'),
 'Kjøp den tilbake':()=>gjør('deg','telefon'),
 'Vent og se':()=>gjør('stian',null,'prikk'),
 'Rydd opp nå, sammen med Stian':()=>gjør('stian','laptop'),
 'Selg Prebens skrivebord':()=>gjør('deg','telefon')
};
// Ta fram en ting, bruk den et øyeblikk, og la noe fly opp av den
async function gjør(id,ting,fly){
  const p=id==='deg'?spiller:NPC[id];if(!p)return;
  const rt=p.retn;if(id==='deg'){spiller.prop=ting;spiller.taster=!!ting;if(rt===3)p.retn=0}else p.uttrykk={...p.uttrykk,bærer:ting||p.uttrykk?.bærer,taster:!!ting};
  for(let i=0;i<7;i++){if(fly&&i%2===0)flyt.push({f:fly,x:p.x+(i-3)*.12,y:p.y-1.15,t:0});if(fly==='note')Lyd.stemme(FOLK.deg.ton,'aoiea'[i%5],[0,4,7,12,7,4,0][i],.8);else if(fly==='ring'){if(i%3===0)Lyd.fx('pop')}else if(ting)Lyd.fx('klikk');await vent(fly==='note'?210:150)}
  if(id==='deg'){spiller.taster=false;p.retn=rt}else p.uttrykk={...p.uttrykk,taster:false}}
async function musa(){Lyd.fx('plukk');mus={x:spiller.x-3.4,y:spiller.y+.55,t:0};await vent(1500)}
async function tur(id,x,y,fart,u){ // ut av syne og tilbake igjen
  const n=NPC[id];if(!n)return;const a=n.x,b=n.y,p=vei(a,b,(c,d)=>c===Math.floor(x)&&d===Math.floor(y))||[];let l=11,px=a,py=b;
  for(const[c,d]of p){const e=Math.hypot(c-px,d-py);if(e>=l){px+=(c-px)*l/e;py+=(d-py)*l/e;l=0;break}l-=e;px=c;py=d}
  if(p.length)await gå(n,px,py,fart);await vent(900);n.uttrykk=u||null;await gå(n,a,b,fart);
  const dx=spiller.x-n.x,dy=spiller.y-n.y;n.retn=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0)}

let SMÅPRAT=[['bjarne','Is the internet down?'],['bjarne','Where’s the “any key”?'],['bjarne','It said I had won.'],['synne','We have to post this!'],['synne','Can we make the logo bigger?'],['kim','YES! Of course we’re certified!'],['kim','Anything’s possible. Sign here.'],['lill','Remember the fruit basket!'],['lill','What a lovely process that was.'],['stian','It’s DNS.'],['stian','It’s always DNS.'],['stian','Who puts passwords in source code?!'],['odd','Just go on in, mate.'],['solveig','Who took the cheese?'],['ragna','Someone’s written the password in the loo.'],['ragna','Lock your screens, people.'],['preben','We must be ahead of being ahead.'],['preben','Where’s my desk? Oh.'],['gunn','What does it cost not to?'],['hund','Woof.'],['hund','Woof?']];

let PRAT={
 preben:[['I have complete confidence in you. What was your name again?'],['I read that hackers wear hoodies. Can we ban hoodies?'],['Shall we play a round of golf and call it a management review?'],['Welcome to the field! We had to get out of our comfort zone. And the office.'],['The auditor’s coming. Just smile and say “continual improvement”.']],
 gunn:[['Security is in the budget under “miscellaneous”. Between flowers and fines.'],['If nothing happens, we’ve paid for nothing.'],['I found 5,000 kr. Sorry. It was a desk.'],['It’s cold out here. Cold is cheap.'],['Do findings cost money, or are they free?']],
 stian:[['I’m IT. All of it. Last time I had a holiday, we still used floppy disks.'],['Do you know what Geir did here? No? Exactly.'],['I dreamt the backup worked. Woke up crying.'],['It’s quiet today. I hate it when it’s quiet.'],['If anything happens at 3.57 on a Friday, I quit.']],
 bjarne:[['I’ve changed my password! It’s the same one, but in capitals.'],['Can I have my solitaire back?'],['I found a USB stick! It said “salaries” on it.'],['The computer asked if I trust it. It got a bit personal.'],['Is it today the auditor’s coming? I’ve polished my screen.']],
 synne:[['We need a cool name for the security programme. “Cyber, but cute”?'],['I put the entire customer list into an AI tool. It wrote a POEM about them!'],['Can we make a TikTok in the server room?'],['My wellies are sponsored.'],['Shall we put up balloons for the auditor?']],
 kim:[['I just sold a feature we don’t have. How long does it take to make one?'],['The client asked about ISO. I said we have all the ISOs.'],['Just. Tick. Yes.'],['I’m actually selling quite a lot out here. Mostly potatoes.'],['The certificate, can’t we just print one?']],
 lill:[['We’ve replaced onboarding with a warm handshake and full access to everything.'],['Tip: anyone who leaves gets flowers. They also get to keep their access. It’s nicer that way.'],['How are you, really? Answer on a scale from 1 to fruit basket.'],['Is everyone out in the field? That explains the wellbeing survey.'],['I put “breathe” in your calendar for noon. It was declined.']],
 odd:[['I guard the entrance. And the exit. It’s the same door.'],['A chap with a ladder came yesterday too. Lovely fellow.'],['I’ve got 14 screens here. Twelve of them show the same corner.'],['Management went that way. In wellies.'],['I’m just resting my eyes. So I can hear better.']],
 solveig:[['You look tired. Here’s a waffle. It’s classified as confidential.'],['Everyone says their password out loud at the till. I’ve got the whole management team.'],['The coffee machine has started talking to someone abroad. Nice that it has somebody.'],['They took the thermos out into the field. MY thermos.'],['The auditor took two waffles. That’s a finding.']],
 ragna:[['Want some advice? Test the backup. Everyone has backup. Nobody has restore.'],['You can’t afford everything. The cake exercise is cheapest. People come for the cake and leave with a plan.'],['Answer that form honestly. Lies have a short shelf life.'],['That machine in the archive should be on a network of its own. Like an uncle at Christmas.'],['I’ve cleaned here for 22 years. It always happens on a Friday.']]
};

async function prat(t){
  const id=t.id,d=S.dag;
  if(id==='hund'){Lyd.fx('voff');S.klapp++;if(S.klappet!==d){S.klappet=d;await si('hund','Woof! (Firewall approves of you. That’s more than management has done.)');fx({nerv:8,poeng:10})}else await si('hund','Woof. (Pat registered. Logged. Archived.)');return}
  if(id==='ut'){if(ferdigDag())return kveld();return si('deg',['It’s 10.40. Not even management leaves this early.','Not quite yet. There are still red markers in there.'][Math.random()*2|0])}
  if(id==='kaffe'){S.kaffe++;Lyd.fx('kaffe');if(S.kaffe>=5)koffein=14;if(S.kaffe<=2){await si('deg',S.kaffe===1?'Black, bitter and online for no reason. Just like me.':'Cup number two. Now I can hear the firewall.');fx({nerv:10})}else{await si('deg',['Cup number '+S.kaffe+'. My heart is now beating in time with the log alerts.','Cup number '+S.kaffe+'. I can taste the clock.','Cup number '+S.kaffe+'. I’ve read the entire policy. Backwards. Out loud.','Cup number '+S.kaffe+'. The coffee machine told me to go home.'][Math.min(3,S.kaffe-3)],{sjokk:1});S.flagg.kaffetap=S.nerv<=8+S.kaffe*2;fx({nerv:-4-S.kaffe*2})}return}
  if(id==='pc')return si('deg',d?'The inbox: 5,104 unread. I close it and call it risk acceptance.':'Clearing the inbox is the first item. Or the last resort.');
  if(id==='xp'){await si('deg',S.tiltak.segment?'The XP machine has its own network zone. It looks peaceful.':'Windows XP. It runs the whole factory. There’s a note on the screen: “Works. Don’t breathe.”');if(!S.flagg.xp){S.flagg.xp=1;fx({poeng:15})}return}
  if(id==='printer'){const s=['Paper jam in tray 4. It has two trays.','In the output tray: “Management salaries, CONFIDENTIAL, 40 copies”. You shred them. You read them first. Then you shred them.','The display says “PC LOAD LETTER”. You quietly move on.'];if(d===1&&!S.flagg.lonn){S.flagg.lonn=1;await si('deg',s[1]);fx({sik:3,poeng:25});return}return si('deg',s[d%2?0:2])}
  if(id==='server')return si('stian','That fan is real. I don’t know what the other noises are.');
  if(id==='bord'){if(!S.flagg.bord){S.flagg.bord=1;await si('deg','There’s a note taped under the table: “Wifi for guests AND payroll: welcome1”. I’ll be taking that.');fx({sik:3,poeng:25});return}return si('deg','A meeting table. It has heard things no table should hear.')}
  if(id==='golf'){Lyd.fx('golf');const inn=Math.random()<.45;await si('deg',inn?'Straight in the hole! For the first time today, something went to plan.':'Missed. The ball rolled under the desk, to join the other strategy documents.');if(inn&&S.flagg.golf!==d){S.flagg.golf=d;fx({nerv:4,poeng:10})}return}
  if(id==='terminal')return terminal();
  if(id==='plakat'){await si('deg','(The poster says: “PASSWORDS DO NOT BELONG IN SOURCE CODE”.)');return si('deg','(Below, someone has written in biro: “Agreed! Moving it tomorrow. Regards, Geir, 2014”.)')}
  if(id==='bøtte')return si('deg','The bucket was here first. It has more seniority and a better budget.');
  if(id==='geir'){if(S.lapper.length===LAPPER.length&&!S.flagg.geirvenn)return geirserver();const v=await velg('stian','Do. Not. Touch. It.',['OK, OK','Touch it just a little']);if(v){rystelse=1;Lyd.fx('alarm');await si('stian','The lights went out in Bergen. All the lights. In all of Bergen.',{sjokk:1});if(!S.flagg.bergen){S.flagg.bergen=1;fx({nerv:-5,poeng:50})}}return}
  if(id==='jord')return si('deg',tx('traktor','The tractor runs software from this year. It’s our most up-to-date system.'));
  // små hendelser
  if(id==='preben'&&d===1&&!S.flagg.unntakspurt){S.flagg.unntakspurt=1;const v=await velg('preben','Listen, this two-factor thing. I’ve only got the one factor. Can I be exempt? I am the boss, after all.',['Fine, you’re exempt','No. The boss is the most attractive target','Say it’s an exclusive VIP login']);
    if(v===0){S.flagg.unntak=1;await si('preben','Fantastic! You’re much nicer than the last one.',{glad:1,tommel:1});fx({led:8,sik:-8})}else if(v===1){await si('preben','Attractive target? Me? Well, yes … yes, I suppose I have heard that before.',{glad:1});fx({led:-2,sik:6,poeng:30})}else{await si('preben','VIP? Then I want it in gold. And Gunn-Tove must NOT get one.',{glad:1});fx({led:5,sik:6,poeng:50})}return}
  if(id==='gunn'&&d===2&&!S.flagg.kutt){S.flagg.kutt=1;const v=await velg('gunn','We need to cut costs. What happens if we skip security for a quarter?',['Show her the price of one day’s downtime','Cry a little','Suggest cutting consultants instead']);
    if(v===0){await si('gunn','Four million? Per DAY? Why has nobody ever told me that in kroner before?',{sjokk:1});fx({bud:15,led:4,poeng:40})}else if(v===1){await si('gunn','Tears cannot be accrued. But here’s 5,000.');fx({bud:5,nerv:-4})}else{await si('gunn','Cut consultants. Interesting. We’ll have to hire someone to look into that.');fx({bud:8})}return}
  if(PRAT[id]){const s=PRAT[id][d];await si(id,s[0],['kim','synne','lill','preben'].includes(id)?{glad:1}:{});
    if(id==='solveig'&&d===0&&!S.flagg.vaffel){S.flagg.vaffel=1;fx({nerv:8})}
    if(id==='stian'&&(d>0||S.gjort.includes('stian'))){const v=await velg('stian','Did you want to see the controls list?',['Yes, show me','Not now']);if(v===0)await butikk()}
    if(id==='gunn'&&d===0&&!S.flagg.g0){S.flagg.g0=1;fx({poeng:5})}}
}

function gå(n,x,y,f=2.4){return new Promise(r=>{n.vei=vei(n.x,n.y,(a,b)=>a===Math.floor(x)&&b===Math.floor(y))||[];if(n.vei.length)n.vei[n.vei.length-1]=[x,y];n.skript=(m,dt)=>{if(m!==spiller&&snakker?.id===m.id){m.gang=null;return}if(følg(m,dt,f)){m.vei=null;m.skript=null;m.retn=0;r()}}})}
const flyttTil=(id,x,y)=>{const n=NPC[id];n.x=x;n.y=y;n.vei=null;n.skript=null;n.retn=0;n.gang=null};

/* Minnepinnejakten, ute i kartet */
function usbjakt(){return new Promise(res=>{
  const P=bland([[14.5,12.5],[6.5,12.4],[33,12.5],[18.4,19.4],[24.5,22.4],[31.5,22.5],[12,8.5],[36.5,7.4],[8,20.5],[37.5,22.5]]).slice(0,8).map(([x,y])=>({x,y,på:true}));
  let t=70,tatt=0,tapt=0;const jeger=['bjarne','synne','kim','lill','solveig','odd'];
  jeger.forEach((id,i)=>{const n=NPC[id];let pause=5+i*4.5;n.skript=(n,dt)=>{pause-=dt;if(pause>0){n.gang=null;return}
    if(!n.usb||!n.usb.på){const L=P.filter(p=>p.på&&!Object.values(NPC).some(m=>m!==n&&m.usb===p));if(!L.length){n.gang=null;n.vei=null;return}n.usb=L.sort((a,b)=>Math.hypot(a.x-n.x,a.y-n.y)-Math.hypot(b.x-n.x,b.y-n.y))[0];n.vei=vei(n.x,n.y,(a,b)=>a===Math.floor(n.usb.x)&&b===Math.floor(n.usb.y))||[];n.boble={s:['Ooooh, free!','Salary list?!','What’s this, then?'][i%3],t:3}}
    if(følg(n,dt,1.55)&&n.usb.på){n.usb.på=false;tapt++;n.boble={s:'It asked for my password!',t:3.5};Lyd.fx('feil');toast(fornavn(id)+' plugged in a USB stick','minus');n.usb=null;pause=6}
    if(n.boble&&(n.boble.t-=dt)<0)n.boble=null}});
  fri=true;$('tid').hidden=false;
  misjon={oppdater(dt){t-=dt;for(const p of P)if(p.på&&Math.hypot(p.x-spiller.x,p.y-spiller.y)<.8){p.på=false;tatt++;Lyd.fx('plukk');S.poeng+=5}
      $('tid').textContent=`${tatt} picked up, ${tapt} plugged in, ${P.filter(p=>p.på).length} left. ${Math.max(0,Math.ceil(t))} s`;
      if(t<=0||!P.some(p=>p.på)){misjon=null;fri=false;$('tid').hidden=true;jeger.forEach(id=>{const n=NPC[id];n.usb=null;flyttTil(id,n.hx,n.hy)});tapt+=P.filter(p=>p.på).length;
        kvitter('The USB sticks',tatt/P.length,`${tatt} of ${P.length} rescued. ${tx('usb','Contents: a photo of a cat and a file called “totally_harmless.exe”. The test was ordered by Preben. He had forgotten.')}`).then(res)}},
    mål:()=>P.filter(p=>p.på).map(p=>[p.x,p.y-.5]),
    lag(c,L){P.forEach(p=>p.på&&L.push([p.y,()=>{c.save();c.translate(p.x,p.y);if(JUL){c.scale(.75,.75);MOB.gave(c,{x:-.47,y:-.5,f:['#d42a24','#27408f','#1d8a5b'][p.x*2%3|0]});c.restore();return}c.rotate(-.5);rr(c,-.24,-.1,.34,.22,.04,'#1d1a22');rr(c,.1,-.06,.16,.14,.01,'#c9ccd4');rr(c,-.2,-.05,.22,.12,.01,'#fff');c.restore()}]))}};
})}

/* Revisoren går runden */
function revisjon(){return new Promise(res=>{
  const P=(TX.runde||[[3.6,20.6,'Waking Odd','Odd asleep on duty',()=>NPC.odd.uttrykk=null],[13,18.6,'Removing the password from Bjarne’s screen','Password on sticky note'],[12.5,12.6,'Clearing salary lists from the printer','Salary lists in the printer'],[17,8.5,'Wiping “welcome1” off the whiteboard','Password on the boardroom whiteboard'],[29.5,9.5,'Closing the server room door','Server room with a doorstop'],[33,17.6,'Changing admin/admin on the coffee machine','Coffee machine with default password'],[38.4,18.6,'Showing the man with the ladder out','Unknown man in the archive',()=>{NPC.stige.borte=true}]]).map(([x,y,t,a,f])=>({x,y,t,a,f,g:0,st:0}));
  NPC.odd.uttrykk={sover:1};folk('stige',38.4,17.8,JUL?{som:'nisse'}:{});const T=NPC.torfinn;let i=0,pause=7,avvik=[],vent=false;
  fri=true;$('tid').hidden=false;
  const ta=p=>{T.vei=vei(T.x,T.y,(a,b)=>a===Math.floor(p.x)&&b===Math.floor(p.y))||[]};
  T.skript=(n,dt)=>{if(pause>0){pause-=dt;n.gang=null;return}
    if(i>=P.length)return;if(!vent){ta(P[i]);vent=true}
    if(følg(n,dt,2.15)){const p=P[i];if(p.st===1){n.boble={s:'Hm. In order.',t:2.4};p.st=3}else{p.st=2;avvik.push(p.a);n.boble={s:'Finding!',t:2.6};Lyd.fx('stempel');toast('Finding: '+p.a,'minus')}i++;vent=false;pause=2.6}
    if(n.boble&&(n.boble.t-=dt)<0)n.boble=null};
  misjon={oppdater(dt){let nær=null;for(const p of P)if(p.st===0&&Math.hypot(p.x-spiller.x,p.y-spiller.y)<1.25){nær=p;p.g+=dt/.9;if(p.g>=1){p.st=1;p.f?.();Lyd.fx('bra');toast('Fixed!','pluss');S.poeng+=5}}else if(p.st===0)p.g=Math.max(0,p.g-dt);
      const n=P.filter(p=>p.st===0).length;$('tid').textContent=nær?nær.t+' …':n?`${n} things to sort out before Torfinn sees them`:'Everything’s sorted. Look innocent.';
      const ferdig=i>=P.length||P.every(p=>p.st);if(ferdig){misjon=null;fri=false;$('tid').hidden=true;T.skript=null;T.boble=null;NPC.odd.uttrykk=null;NPC.stige.borte=true;S.flagg.avvik=avvik.length;res(avvik)}},
    mål:()=>P.filter(p=>p.st===0).map(p=>[p.x,p.y-1]),
    over(c){for(const p of P)if(p.st===0){c.lineWidth=.12;c.strokeStyle='#fff8';c.beginPath();c.arc(p.x,p.y,.55,0,7);c.stroke();c.strokeStyle='#4fe39a';c.beginPath();c.arc(p.x,p.y,.55,-1.57,-1.57+6.283*p.g);c.stroke()}}};
})}

let DAGER=[
{navn:'Monday',under:'First day. Your access card works everywhere, including places it shouldn’t.',morgen:{async kjør(){
  await si('preben','There you are! Our new … no, wait. There were four letters in the contract.',{glad:1});
  const v=await velg('preben','C-I-S-O. What does it stand for, really?',['“Chief Information Security Officer”','“The one who gets the blame”','“You signed my contract”']);
  await si('preben',['Chief … That was a lot of words. I’ll take the important one and make up the rest.','Haha! How practical! We’ve been missing one of those!','I sign everything before lunch. That’s how we got the tractor.'][v],{glad:1,tommel:1});
  await si('preben','Odd! Meet our new janitor of the internet!',{glad:1});
  await si('odd','Oh, good. The internet’s been dripping in the gents.');
  await si('preben','The goal is simple: zero incidents, zero cost and zero friction. And we’re getting certified on Friday.');
  await si('preben','The last one lasted eleven days. Lives in a cabin now. No electricity. By choice.');
  await si('preben','Your office is the broom closet. The bucket stays. Good luck!',{glad:1,tommel:1});
  await hjelp()}},oppdrag:[
  {id:'mail',tekst:'Clear the inbox in your office',hvem:'pc',kjør:mailspill},
  {id:'virus',tekst:'Help Bjarne in the open-plan office',hvem:'bjarne',async kjør(){await si('bjarne','I have NOT done anything. But the PC is counting down, and it’s playing music.',{sjokk:1});const v=await velg('bjarne','I just clicked yes to everything. Is that wrong?',['Perfectly normal, Bjarne','What did the attachment say?']);if(v)await si('bjarne','“Salaries_management_SECRET”. I HAD to. What would you have done?');await virusspill()}},
  {id:'stian',tekst:'Say hello to Stian in IT and see the controls list',hvem:'stian',async kjør(){await si('stian','So you’re the new one. I’m the IT department. All of it. Welcome.');await si('stian','You get a small budget. Spend it on something that works when it all blows up. It always blows up on a Friday.');await si('stian','The list stays here with me all week, so you don’t have to buy everything now. You can’t afford it anyway.');await butikk()}}],
  kveld:'You fell asleep with the laptop on your stomach. It updated itself in 14 stages.'},
{navn:'Tuesday',under:'Patch Tuesday. Someone has written “congratulations” in your calendar.',morgen:{gjest:'gunn',async kjør(){
  await si('preben','Gunn-Tove, this is '+navn()+', who owns all the passwords!',{glad:1});
  await si('gunn','All of them? What are they worth? Do they depreciate?');
  await si('deg','I’m the CISO, actually.');
  await si('preben','Exactly. That’s what I said.',{glad:1,tommel:1})}},oppdrag:[
  {id:'patch',tekst:'Patch the servers',hvem:'server',async kjør(){await si('stian','32 critical vulnerabilities, and only two of them are printers. Ready?');await patchespill()}},
  {id:'port',tekst:'Relieve Odd in reception',hvem:'odd',async kjør(){await si('odd','You’re security, right? Then you can sit here. I just need the loo. I’ve needed the loo since eight o’clock.');await portspill()}},
  {id:'ki',tekst:'Synne has “found an AI tool”',hvem:'synne',async kjør(){await si('synne','Hi! I found a free AI tool and uploaded the whole customer database. It made horoscopes for everyone!',{glad:1});
     const v=await velg('synne','It’s called DataGulp. Shall I put the personnel files in as well?',['Ban all AI, forever','Get the data deleted, and find an approved tool together with her','Ask for your own horoscope']);
     if(v===0){await si('synne','Fine. (She opens DataGulp on her phone under the desk.)');fx({sik:-2,led:-4,nerv:-4,poeng:30})}
     else if(v===1){await si('synne','So I’m ALLOWED to use AI? Just not the one owned by a bird in Panama? Deal!',{glad:1});await si('deg','Contract, deletion, assessment and a tool we control. Boring. Beautiful.');fx({sik:8,led:4,nerv:-3,poeng:100})}
     else{await si('synne','“Aquarius: An unknown third party will soon know everything about you.”');await si('deg','That was disturbingly accurate. Delete it all, please.');fx({sik:2,nerv:3,poeng:55})}}}],
  kveld:'Preben sent an email at 11.48 pm: “What is a patch and why do we have 32?”'},
{navn:'Wednesday',under:'There’s a USB stick on your desk. And in the corridor. And in the canteen.',morgen:{gjest:'kim',async kjør(){
  await si('preben','Kim-Andre! Have you met our head of printers? Tray four is empty.',{glad:1});
  await si('kim','Perfect timing! Can you print me an ISO certificate?',{glad:1});
  await si('deg','CISO. C. I. S. O.');
  await si('preben','Yes, and black and white only. Colour is expensive.')}},oppdrag:[
  {id:'skjema',tekst:'Answer the client’s form with Kim-Andre',hvem:'kim',async kjør(){await si('kim','There you are! Bayerische Blech want answers to a few quick questions. 412 of them.',{glad:1});await si('kim','I’ve filled in our name. You just need to do the rest. Yes is always right.');await skjemaspill();}},
  {id:'usb',tekst:'Ask Ragna about the USB sticks in the corridor',hvem:'ragna',async kjør(){await si('ragna','Someone’s scattered USB sticks all over the building. They’re labelled “Salary list 2027”.');await si('ragna','Run. I give Bjarne five seconds.');await innled('The USB hunt','<p>Pick up all the USB sticks before your colleagues plug them in. Just walk over them. The arrows show the way.</p>','Run!');lukk();await usbjakt()}},
  {id:'kaffe',tekst:'The coffee machine is acting strangely',hvem:'kaffe',async kjør(){await si('solveig','It’s hot all night, and the electricity bill is 90,000. The coffee is lukewarm.');const v=await velg('deg','(The coffee machine is online. It’s mining bitcoin for someone. Username: admin. Password: admin.)',['Change the password and move it to the guest network','Pull the plug','Split the profits with Solveig']);
     if(v===0){S.flagg.kaffe=1;await si('solveig','So it can still make coffee? Just not currency? Clever you.');fx({sik:7,nerv:4,poeng:100})}
     else if(v===1){S.flagg.kaffe=1;await si('solveig','You’ve taken coffee from forty people. You should go. Quickly.',{sint:1});S.kaffe=2;fx({sik:6,led:-6,nerv:-6,poeng:50})}
     else{await si('solveig','I can buy a new dishwasher! But the password is still admin.',{glad:1});fx({sik:-7,bud:12,poeng:20})}}}],
  kveld:'You dreamt of tick boxes. All of them were partly ticked.'},
{navn:'Thursday',under:'Management is having a strategy day. Odd says they are outstanding in their field. It turns out he means it literally.',start(){flyttTil('preben',18.2,31.4);flyttTil('gunn',16.2,31.7);flyttTil('kim',20.4,31.7);flyttTil('synne',22.2,31.3)},oppdrag:[
  {id:'tilgang',tekst:'Access review with Lill-Mette',hvem:'lill',async kjør(){await si('lill','We’ve never removed anyone from the system. It feels so final.',{glad:1});await tilgangspill()}},
  {id:'matrise',tekst:'Show Gunn-Tove the risk matrix (they’re out in the field)',hvem:'gunn',async kjør(){await si('gunn','You’ve brought a matrix. Into a field. Fine, show me.');await si('preben','Everyone! This is our head of, like … padlocks!',{glad:1});await si('synne','So cool! Is that a podcast?',{glad:1});await si('preben','Ooh, colours! Let me just adjust it a little.',{glad:1});await matrisespill()}},
  {id:'bingo',tekst:'Hear Preben’s talk and ask for money',hvem:'preben',etter:'matrise',async kjør(){await bingospill();const v=await velg('preben','Finally: apparently the CISO wants money. You have ten seconds and one potato as a microphone.',['“We have 32 vulnerabilities with a CVSS above 9.8”','“One day’s downtime costs four million. This costs 40,000”','“The competition already has it”']);
     if(v===0){await si('preben','9.8 out of 10? But that’s brilliant!',{glad:1,tommel:1});fx({bud:8,led:2,poeng:20})}else if(v===1){await si('gunn','That was the first thing I’ve understood all day. Approved.');fx({bud:40,led:8,poeng:100})}else{await si('preben','DO they? Then we’ll have two! In gold!',{sjokk:1});fx({bud:30,led:5,poeng:60})}}}],
  kveld:'The auditor arrives tomorrow. You ironed your shirt. You also ironed the policy.'},
{navn:'Friday',under:'Audit day. At 3.57 pm it’s practically the weekend. What could go wrong?',start(){folk('torfinn',5.5,20.6,{r:2});flyttTil('preben',7,20.6)},oppdrag:[
  {id:'revisor',tekst:'Greet Torfinn the auditor in reception',hvem:'torfinn',async kjør(){await si('torfinn','Good morning. I am here to find conformity. Or the opposite. First, I would like to meet your CISO.');await rammen();await si('torfinn','I’ll take a little tour. No need to join me. I always find my way.');await innled('Torfinn’s tour','<p>Seven things are wrong in the building. Get to them before the auditor does, and <b>stand still on the marker</b> until the ring is full.</p><p>He walks slowly, but he always walks the right way.</p>','Run with dignity');lukk();
     const a=await revisjon();const n=a.length;await kvitter('Audit report',1-n/7,n?`${n} findings: ${a.join(', ').toLowerCase()}. Torfinn says thank you for the waffles.`:'Zero findings. Torfinn has never experienced this before. He had to sit down.',{led:n<3?10:n<5?2:-6});await si('torfinn',n<4?'You’ve got the certificate. It’s a sheet of paper. Take good care of the sheet.':'You’ll get the certificate, with a thick folder of appendices. Have a nice weekend.')}},
  {id:'krise',tekst:'It’s 3.57 pm. Find Stian!',hvem:'stian',etter:'revisor',kjør:finale}],kveld:''}
];

/* Preben og tittelen */
async function rammen(){
  await si('preben','The CISO? Of course! It’s hanging over there!',{glad:1,tommel:1});
  await si('deg',tx('ramme1','(Preben points to a gold frame on the wall. It says “CISO”.)'));
  await si('preben','We’ve had CISO since 2016. I tick yes for it in every tender.',{glad:1});
  await si('torfinn',tx('ramme2','That is a forklift training certificate.'));
  await si('deg','Hello. I’m the CISO.');
  await si('preben',tx('ramme3','No, you’re the padlock.'));
  await si('torfinn','I’ll note that as an observation.');
  gå(NPC.preben,NPC.preben.hx,NPC.preben.hy,2.6)}
async function titteløyeblikket(s){
  await si('journalist',s);
  await si('preben','That would be our Chief Information Security Officer, '+navn()+'! With full and total responsibility, as set out in ISO 27001, clause 5.3!');
  await si('stian','He … he got it right. All of it.',{sjokk:1});
  await si('deg','(Five days. He knew it all along.)')}

/* Terminalen i serverrommet: påskeegg for dem som leser kildekode */
async function terminal(){
  if(S.flagg.kildekode){const v=await velg('deg','(The terminal is open. The cursor blinks expectantly.)',['Run disco.exe','Leave it alone']);if(v===0){disko=25;Lyd.fx('bra')}return}
  const kode=location.hostname.endsWith('.github.io')?`https://github.com/${location.hostname.split('.')[0]}/${location.pathname.split('/')[1]}`:'';
  const riktig=await new Promise(res=>{let n=0;
    const w=vindu(`<div class="term"><p>DINGSVERK TERMINAL v1.0 (1998)</p><p>User: root</p><label for="tp">Password:</label><input id="tp" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="40"><p id="ts" role="status">Tip: There are no tips.</p></div><button class="stor" id="tl">Log in</button><button class="stor lys" id="ta">Walk away</button>`);
    const i=q(w,'#tp'),prøv=()=>{const p=i.value.trim().toLowerCase();if(!p)return;
      if(p===TERMINALPASSORD.toLowerCase())return res(true);
      n++;i.value='';Lyd.fx('feil');
      const kjent=LAPPER.some(l=>l[2].toLowerCase().includes(p)&&p.length>4);
      q(w,'#ts').textContent=kjent?'Wrong. That password belongs to another system. Usually it’s the other way round.':n===1?'Wrong password. Attempt 1 of infinity. Nobody has set a limit.':n===2?'Wrong password. The poster in the IT department knows something.':'Wrong password. Hint: Geir left it in the source code of this game. Anyone can read it.';
      if(n>=3&&kode&&!q(w,'#tk')){const a=document.createElement('a');a.id='tk';a.href=kode;a.target='_blank';a.rel='noopener';a.textContent='Open the source code';q(w,'.term').append(a)}};
    i.onkeydown=e=>{if(e.key==='Enter')prøv()};q(w,'#tl').onclick=prøv;q(w,'#ta').onclick=()=>res(false)});
  lukk();if(!riktig)return;
  S.flagg.kildekode=1;S.poeng+=250;Lyd.fx('bra');toast('You found the password in the source code! +250 points','pluss');
  await si('deg','(You’re in. With a password that’s been lying around on the internet. It feels too easy.)');
  await si('stian','How did you get in there? … You read the SOURCE CODE? But that’s … oh no.',{sjokk:1});
  const v=await velg('stian','What do we do now?',['Change the password, put it in a vault and check the log','Delete that line of code, and it’s gone','Run the file called disco.exe']);
  if(v===0){await si('stian','Change it TOO? Not just move it? You’re really good at this.',{glad:1});fx({sik:12,led:3,nerv:-3,poeng:100})}
  else if(v===1){await si('stian','Deleted! It’s only left in the history. And in all the copies. And with Geir.',{glad:1});fx({sik:-6,nerv:3})}
  else{disko=25;await si('stian','So THAT’S what that cable in the ceiling was for!',{glad:1});fx({nerv:15,led:-2})}
}

/* Fredag 15.57 */
async function finale(){
  krise=true;Lyd.alarm=true;Lyd.fx('alarm');rystelse=1;let p=0;const X=(ok,s)=>{p+=ok;fx(Object.fromEntries(Object.entries(s).map(([k,v])=>[k,v>0&&k!=='nerv'?v*.6:v])))};
  await si('stian','It’s happening. The files are being renamed as I watch. They’re all called “.dings”.',{sjokk:1});
  if(S.tiltak.logg){await si('stian','But we saw it in the log eleven minutes ago! A human read it! It worked!',{glad:1});X(1,{sik:6})}else{await si('stian','The log shows they’ve been in since Monday. Nobody read the log.');X(0,{sik:-6})}
  let v=await velg('stian','What do we do first?',['Email everyone that the email is down','Isolate the infected machines and assemble the crisis team','Pull the building’s main fuse']);
  if(v===1){await si('stian','Isolated! The evidence is secured, and the coffee’s on.');X(1,{sik:7})}else if(v===2){await si('stian','Quiet. Dark. Safe. The lift stopped with Torfinn in it. But it did work, sort of.');X(.5,{sik:2,led:-5})}else{await si('stian','The email bounced back. From the attacker. He’d corrected the commas.');X(0,{sik:-6})}
  if(S.tiltak.ovelse)await si('solveig','The crisis team is assembled! I’m the incident commander! We’ve rehearsed this, and there’s cake!',{glad:1}),X(1,{nerv:8,sik:4});
  else await si('lill','I’ve sent a meeting invite to the crisis team. First available slot is Tuesday.'),X(0,{nerv:-8});
  v=await velg('preben','They want 40 bitcoin. Can’t we just pay? I have the company card here. It’s gold.',['No. We don’t pay criminals','Pay up, it’s quickest','Ask the attacker for an invoice with 30-day terms']);
  if(v===0){await si('preben','So brave. So expensive. So brave.');X(1,{sik:4,led:-2})}else if(v===1){await si('preben','Paid! They say thank you, and that the price is now 80.',{glad:1});X(0,{sik:-10,bud:-20})}else{await si('stian','They … they’re asking for our company registration number. They’re filling in the form! You’ve bought us an hour!',{glad:1});X(1.2,{sik:5,nerv:6})}
  if(S.tiltak.backup){await si('stian','Backup! We tested it! I know which button it is! It’s running!',{glad:1});X(1.5,{sik:12,nerv:6})}
  else{await si('stian','The backup is on T:. T: is encrypted. The backup has backed up the virus.',{sjokk:1});v=await velg('ragna','I found a box in the archive. “Geir, backup, DO NOT THROW AWAY”. Shall we try?',['Dear Geir. Yes','No, we’ll wait for a miracle']);if(v===0){await si('stian','It’s tapes. From 2013. We lose some data, but we get Bjarne’s solitaire back.');X(.6,{sik:-2})}else{await si('stian','The miracle was on holiday.');X(0,{sik:-12})}}
  if(S.tiltak.segment){await si('stian','And the XP machine? It didn’t notice a thing. It hasn’t noticed a thing since 2009. The factory’s running!',{glad:1});X(1,{sik:6,led:5})}else{await si('gunn','The factory has stopped. The XP machine is showing a skull in a woolly hat. It’s costing four million a day.',{sint:1});X(0,{sik:-7,led:-9})}
  if(S.tiltak.mfa&&!S.flagg.unntak){await si('preben','My phone asked me 114 times if I was logging in from an island. I said no. Was that right?',{glad:1});await si('deg','Preben. That was … completely right.');X(1,{sik:7,led:4})}else{await si('synne','The attacker is in Preben’s account! He’s sent out a strategy! It’s … better?',{sjokk:1});X(0,{sik:-7,led:3})}
  if(S.flagg.skjema){if(S.flagg.logn>2){await si('kim','The client called. They remember the form. All the yeses. I’m pretending to be an answering machine.',{sjokk:1});X(0,{led:-10})}else{await si('kim','The client called! They say that because we were honest on the form, they were prepared. They’re staying!',{glad:1});X(1,{led:8})}}
  await titteløyeblikket('Dings Post here. Who is responsible for security at your company?');
  v=await velg('journalist','Is it true that you’ve been hacked by a coffee machine?',['“We take security very seriously”','Say what you know, what you don’t know, and when you’ll call back','“Who gave you this number?”']);
  if(v===1){await si('journalist','A proper answer? Now I’ll have to write the whole story.');X(1,{led:6})}else if(v===0){await si('journalist','I have that sentence on a hotkey.');X(.3,{led:0})}else{await si('journalist','It’s on a sticky note in your window.');X(0,{led:-4})}
  v=await velg('lill','Personal data may have been leaked. When do we tell the Data Protection Authority?',['When we know absolutely everything','Within 72 hours, with what we know, and then we add to it','We share it on LinkedIn first']);
  if(v===1){await si('lill','Reported! And they were ever so nice.',{glad:1});X(1,{sik:5})}else if(v===0){await si('lill','Then we’ll be reporting in about eleven years.');X(0,{sik:-6})}else{await si('synne','4,000 views! “Humble and proud to have been hacked”!',{glad:1});X(0,{sik:-5,led:3})}
  krise=false;Lyd.alarm=false;Lyd.fx('bra');
  await si('stian','We’ve traced them! State actor. Advanced. Patient. Located in … the third floor?');
  await si('jonas','Hi. I’m on work experience with Uncle Preben. I got bored.');
  await si('jonas',S.flagg.kaffe?(S.flagg.geirkonto?'The coffee machine was locked, so I logged in as Geir. Geir has access to everything.':'The coffee machine was locked, and Geir was blocked. So I guessed preben/preben.'):'The coffee machine had admin/admin. The rest pretty much did itself.');
  await si('preben','We should hire that boy! We do need a … janitor of the internet!',{glad:1,tommel:1});
  await si('deg','(You take a sip of coffee. It’s cold. It’s good.)',{kopp:1});
  S.flagg.finale=p;fx({poeng:p*45});S.gjort.push('krise');await slutt();
}

/* Dagsskifte og slutt */
async function dagkort(){const d=DAGER[S.dag];const w=vindu(`<h2>${d.navn}</h2><p>${d.under}</p><button class="stor">${S.dag?'Go to work':'Step inside'}</button>`,'dag');await klikk(w,'.stor');lukk()}
async function kveld(){const d=DAGER[S.dag];const w=vindu(`<h2>${d.navn} is over</h2><p>${d.kveld}</p><p class="liten">Nerves +4 from sleep. Budget +6k because Gunn-Tove found a gap in “miscellaneous”.<br>Security −8 because 14 new vulnerabilities arrived while you slept. Bosses −6 because Preben has forgotten what you do.</p><button class="stor">Sleep</button>`);await klikk(w,'.stor');lukk();S.dag++;S.gjort=[];S.kaffe=0;S.hend=0;fx({nerv:4,bud:6,sik:-Math.min(8,Math.max(0,S.sik-1)),led:-Math.min(6,Math.max(0,S.led-1))});await startDag()}
function settOpp(){for(const n of Object.values(NPC)){n.uttrykk=null;n.boble=null;n.borte=false;if(['torfinn','stige'].includes(n.id))delete NPC[n.id];else flyttTil(n.id,n.hx,n.hy)}DAGER[S.dag].start?.()}
async function startDag(){travel=true;koffein=0;hTid=14;settOpp();Object.assign(spiller,{x:4.5,y:28.6,retn:3,vei:null,mål:null});kam.x=4.5;kam.y=28;S.start=null;const k=JSON.stringify(S);S.start=k;lagre();hud();
  const m=DAGER[S.dag].morgen;if(m){flyttTil('preben',4.3,22.4);if(m.gjest)flyttTil(m.gjest,5.7,22.6)}
  await dagkort();
  if(m){await gå(spiller,4.5,24.5,3.4);spiller.retn=3;await m.kjør();S.flagg.intro=1;lagre();for(const id of['preben',m.gjest])if(id)gå(NPC[id],NPC[id].hx,NPC[id].hy,2.6)}
  travel=false}
async function hjelp(){
  const w=vindu(`<h2>How it works</h2><p><b>Tap</b> where you want to go, or <b>drag your finger</b> to steer. Tap people and things to use them.</p><p>The red markers are today’s tasks. When they’re all done, you drive home.</p><p>If Security, Bosses or Nerves hits zero, you’re finished as CISO. Coffee and the dog are good for your nerves. Yellow notes on the floor are passwords. Pick them up.</p><button class="stor">I’m ready. I think</button>`);await klikk(w,'.stor');lukk()}

/* Lagrede data kan være tuklet med. Bare kjente felt med riktig type og størrelse slipper gjennom */
const heltall=(v,a,b,std)=>Number.isFinite(v)?Math.max(a,Math.min(b,Math.round(v))):std;
const tekstbit=(v,n)=>typeof v==='string'?v.slice(0,n):'';
function vask(l){
  if(!l||typeof l!=='object'||Array.isArray(l)||!Number.isInteger(l.dag)||l.dag<0||l.dag>=DAGER.length)return null;
  const N=NYSPILL(),r={...N,dag:l.dag},liste=(v,ok)=>Array.isArray(v)?[...new Set(v.filter(ok))]:[],obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?Object.entries(v):[];
  for(const k of['sik','led','nerv'])r[k]=heltall(l[k],0,100,N[k]);
  for(const k of['bud','poeng','klapp','kaffe','hend'])r[k]=heltall(l[k],0,99999,N[k]);
  r.klappet=heltall(l.klappet,-1,4,-1);
  r.tiltak=Object.fromEntries(TILTAK.filter(t=>l.tiltak?.[t[0]]).map(t=>[t[0],1]));
  r.flagg=Object.fromEntries(obj(l.flagg).filter(([k,v])=>/^[a-zæøå0-9]{1,20}$/i.test(k)&&(typeof v==='boolean'||Number.isFinite(v))).slice(0,80));
  r.gjort=liste(l.gjort,x=>DAGER[l.dag].oppdrag.some(o=>o.id===x));
  r.lapper=liste(l.lapper,x=>Number.isInteger(x)&&x>=0&&x<LAPPER.length);
  r.brukt=liste(l.brukt,x=>Number.isInteger(x)&&x>=0&&x<HENDELSER.length);
  if(Array.isArray(l.pos)&&l.pos.length===2&&l.pos.every(Number.isFinite))r.pos=[l.pos[0],l.pos[1]];
  if(typeof l.start==='string'&&l.start.length<20000)r.start=l.start;
  return r}

/* Når målerne synker, får det følger */
async function oppsøk(id,ting){ // noen kommer gående bort til deg
  const n=NPC[id];if(!n)return()=>{};const hj=n.skript||n.hund?[n.hx,n.hy]:[n.x,n.y];n.skript=null;n.vei=null;n.boble=null;if(ting)n.uttrykk={bærer:ting};
  const p=vei(n.x,n.y,(x,y)=>{const d=Math.hypot(x+.5-spiller.x,y+.5-spiller.y);return d>=1&&d<=1.75&&ser(x+.5,y+.5,spiller.x,spiller.y)});if(p&&p.length){n.vei=p;let l=0,a=n.x,b=n.y;for(const[u,v]of p){l+=Math.hypot(u-a,v-b);a=u;b=v}if(l>8)følg(n,l-8,1);
    await new Promise(r=>{n.skript=(m,dt)=>{if(følg(m,dt,n.hund?6:5)){m.skript=null;m.vei=null;r()}}})}
  const dx=spiller.x-n.x,dy=spiller.y-n.y,s=Math.abs(dx)>Math.abs(dy);n.retn=s?(dx<0?1:2):(dy<0?3:0);spiller.retn=s?(dx<0?2:1):(dy<0?0:3);
  return()=>{if(NPC[id]===n&&!n.skript)gå(n,hj[0],hj[1],3.4).then(()=>{if(n.uttrykk?.bærer)n.uttrykk=null})}}
// [hvem, åpning, uttrykk, [valg, svar, følger, uttrykk, hvem svarer]…]
async function scene(h){const hjem=await oppsøk(h[0],h[3]);for(const r of h[1].slice(0,-1))await si(...r);const sp=h[1][h[1].length-1],v=await velg(sp[0],sp[1],h[2].map(x=>x[0]),sp[2]),x=h[2][v];await si(x[4]||h[0],x[1],x[3]||{});fx(x[2]);spiller.prop=null;hjem()}
const HENDELSER=[
 ['bjarne',[['bjarne','I’ve locked myself out. I remember the password, just not which machine it was for.']],[['Help him, it’ll only take ten minutes','It was the printer! All along!',{nerv:-6,led:2},{glad:1}],['Lend him your password for now','Thanks! I wrote it on a note, so you don’t have to remember it.',{sik:-9,nerv:2},{glad:1}],['Send him to Stian','Stian sent me back here.',{led:-3,nerv:-2}]],'laptop'],
 ['kim',[['kim','The client wants all our logs by email within five minutes. That’s fine, right?',{glad:1}]],[['No. We’ll agree on what they actually need','No? I’ve never said that word to a client. How do you spell it?',{sik:3,led:-5,nerv:-5},{sjokk:1}],['Send everything','Lovely! They got the salaries too. They were impressed.',{sik:-10,led:5},{glad:1}],['Send an empty file and a heart','They loved the heart. They want a meeting about the heart.',{nerv:-3,led:1},{glad:1}]],'laptop'],
 ['synne',[['synne','I gave the wifi password to 12,000 followers. The engagement is INSANE!',{glad:1}]],[['Change the password on everything, now','Everything? Even the coffee machine? You’re so strict.',{sik:3,nerv:-9}],['Ask her to delete the post','Deleted! 3,000 managed to take a screenshot. They’re super engaged.',{sik:-5,nerv:-3},{glad:1}],['Like the post','Aw, thanks! You’re number 4,812!',{sik:-10,led:3},{glad:1}]],'telefon'],
 ['gunn',[['gunn','I found a line in the budget called “security”. Can it be deleted?']],[['Explain it one more time','So it’s important every time? Not just the first time? Noted.',{nerv:-8,led:2}],['Rename it “growth”','Growth? Why didn’t you say so? But then you’ll have to grow.',{bud:5,led:-4}],['Let her have a little','You’re the only reasonable person here. And soon free of charge.',{bud:-12,led:5}]],'papir'],
 ['lill',[['lill','I’ve signed you up for “Sing Yourself Secure”. It’s now. Everyone’s waiting.',{glad:1}]],[['Sing','So brave! We’ve got it on film. Synne’s got it online.',{led:5,nerv:-9},{glad:1}],['Hide in the server room','Then we’ll sing outside the door instead. All three verses.',{led:-6,nerv:3}],['Send Stian instead','Stian’s already singing. It turns out he knows all the verses.',{sik:-5,led:1}]],'papir'],
 ['odd',[['odd','A lovely chap was here to “pick up the servers”. I helped him out to his car. Heavy stuff!']],[['Tell Odd to run after him','Phew! Caught him at the junction. Here’s the server. He said I run beautifully.',{nerv:-8,sik:2},{glad:1}],['Ask which servers','The ones with lights on.',{sik:-8,nerv:-5}],['Thank Odd for his efforts','My pleasure! He’s coming back for the rest tomorrow.',{sik:-11,led:3}]]],
 ['preben',[['preben','Quick! Explain Zero Trust in twelve words. I’ve got the board on speaker!',{sjokk:1}]],[['“Nobody gets in just because they look nice”','The board applauded! One of them cried. He doesn’t look nice.',{led:6,nerv:-6},{glad:1}],['“We don’t trust you, Preben”','They … they laughed. For a very long time. Why did they laugh?',{led:-8,sik:4},{sint:1}],['Make crackling noises until the line drops','Hello? HELLO? Typical. Just when I nearly understood it.',{led:-3,nerv:-3}]],'telefon'],
 ['stian',[['stian','Everything’s down. It’s either DNS, an expired certificate or a mouse. An actual mouse.']],[['Check DNS','It was DNS. It’s ALWAYS DNS.',{nerv:-6,sik:3}],['Check the certificate','It expired in 2019. But it was DNS as well.',{nerv:-8,sik:5}],['Find the mouse','Her name is Ping. She lives here now. Everything’s still down.',{nerv:3,sik:-6,led:-3},{glad:1}]],'laptop'],
 ['solveig',[['solveig','Someone’s put a QR code above the coffee machine. “Free waffle”. 22 people have scanned it.']],[['Take it down and warn all 22','Two of them asked if they still get a waffle.',{sik:4,nerv:-8}],['Scan it yourself','And? Did you get a waffle? … Why is your phone ringing?',{sik:-8,nerv:-3}],['Make real waffles for everyone','There we go! Now people are happy. The hackers too.',{led:6,bud:-5,sik:-4}]],'telefon'],
 ['ragna',[['ragna','The archive door was open again last night. I locked it.']],[['Thank her, and go through the access log','Wise. It was Preben. He was looking for the remote control.',{sik:4,nerv:-6}],['Thank her and move on','You’re welcome. It’ll probably be open tomorrow too.',{sik:-4,nerv:1}],['Ask who has a key','Everyone. And the building next door. And someone called Roy.',{sik:-3,nerv:-6}]]]
];
async function avbrudd(){const L=HENDELSER.map((h,i)=>i).filter(i=>!S.brukt.includes(i)&&NPC[HENDELSER[i][0]]&&!åpne().some(o=>o.hvem===HENDELSER[i][0])&&Math.hypot(NPC[HENDELSER[i][0]].x-spiller.x,NPC[HENDELSER[i][0]].y-spiller.y)>1);
  if(!L.length)return;const i=L[Math.random()*L.length|0];travel=true;$('act').hidden=true;nær=null;spiller.vei=null;S.hend++;S.brukt.push(i);
  try{Lyd.fx('pop');await scene(HENDELSER[i]);lagre();await sjekk()}catch(e){console.error(e)}finally{travel=false;hud()}}
const VARSEL=[
 ['led',20,['preben',[['preben','This is a written warning. I wrote it myself. That’s why it’s on a napkin.',{sint:1}],['deg','(It says: “WANRING. Stop doing that. Regards, the Bsos.”)'],['preben','By the way, your job’s been advertised. We’re looking for someone like you, only cheaper.',{sint:1}]],[['Apply for your own job','Strong application! You’re in the final two. The other one is a padlock.',{led:11,nerv:-5},{glad:1}],['Correct the typos in the warning','There, SEE? Attention to detail! That’s what we’ve been missing in you!',{led:8,nerv:-2},{glad:1}],['Ask nicely for another chance','You have until Friday. Or until I forget about it.',{led:6,nerv:-7}]],'papir']],
 ['led',40,['preben',[['preben','Got a minute? Gunn-Tove says I have to be strict. So now I’m being strict.',{sint:1}],['preben','We’re a bit … disappointed? Is that the word? Disappointed.',{sint:1}]],[['Show him what you’ve prevented so far','So when nothing happens, that’s something you DO? You have to tell people!',{led:9,nerv:-4},{sjokk:1}],['Apologise profusely','Great. I love apologies. But it’s still in your file.',{led:4,nerv:-7}],['Ask what he’s unhappy with','The whole. The whole isn’t quite … whole.',{led:-3,nerv:2},{sint:1}]]]],
 ['nerv',18,['hund',[['hund','You. We need to talk.'],['deg','(The dog is talking. The dog used the word “we”.)',{sjokk:1}],['hund','When did you last sleep? And why are you answering a dog?']],[['Pat the dog and breathe','There you go. In through the nose. Out through the tail.',{nerv:15}],['Ask for advice','Fewer meetings. More sticks.',{nerv:11,led:-2}],['Discuss access control','I have read access to everything. It’s the nose.',{nerv:7,sik:4}]]]],
 ['nerv',38,['lill',[['lill','Hey, you. The HR system says your eye is twitching.']],[['Accept the fruit basket','Lovely! The banana is marked “confidential”.',{nerv:10},{glad:1}],['“I’m fine”','Then I’ll write “I’m fine” and underline it twice.',{led:4,nerv:-4},{glad:1}],['Ask for an actual day off','A WHOLE one? You can have 12 to 12.15.',{nerv:8,led:-5},{sjokk:1}]],'kurv']],
 ['sik',12,['stian',[['stian','Our customer list is for sale online. For 40 kroner. With a discount code.',{sjokk:1}]],[['Warn the customers and plug the hole','The hole is plugged. The customers are angry, but they’re our angry customers.',{sik:13,led:-5,nerv:-9}],['Buy it back','We got it! They sold two more copies while we were paying.',{sik:3,bud:-8,nerv:-3}],['Wait and see','We waited. We saw. It wasn’t pretty.',{sik:-6,led:-3}]],'laptop']],
 ['sik',26,['stian',[['stian','Every screen in sales is showing a skull wearing a tie. Kim-Andre has already booked a meeting with it.']],[['Clean it up now, together with Stian','Gone! Kim-Andre is upset. They had real chemistry.',{sik:9,nerv:-9}],['Ask someone else to do it','Who else? There’s only ME!',{sik:-3,led:-3},{sjokk:1}],['Call it a campaign','Ooh! It got 900 likes! Who made it?',{led:5,sik:-5},{glad:1},'synne']],'laptop']],
 ['bud',0,['gunn',[['gunn','You’ve spent everything. So I’ve sold your chair.']],[['Sit on the bucket','There you are. The bucket has better back support than the chair.',{nerv:-6,bud:6}],['Ask for an advance','An advance on what? Success?',{bud:8,led:-6}],['Sell Preben’s desk','That was bold. He hasn’t noticed yet.',{bud:14,led:-8}]],'papir']]
];
async function sjekk(){if(!igang||S.dag===4&&S.gjort.includes('krise'))return;
  if(S.nerv<=0){if(S.flagg.kaffetap){S.flagg.kaffetap=0;await si('deg','(You are vibrating. The bucket is vibrating. Everything is vibrating.)',{sjokk:1});return tap('CISO vibrates out of building',`After cup number ${S.kaffe} you were last seen passing through the reception wall. The coffee machine has been quarantined. Cups used: all of them.`)}
    folk('gamle',spiller.x,spiller.y);const s=vei(spiller.x,spiller.y,(x,y)=>Math.hypot(x+.5-spiller.x,y+.5-spiller.y)>4.5);if(s?.length)[NPC.gamle.x,NPC.gamle.y]=s[s.length-1];await oppsøk('gamle');
    await si('gamle','Hi. I know that look. The car’s warm, and there’s room at the cabin.');await si('deg','(You put your access card in the bucket. The bucket nods.)');delete NPC.gamle;
    return tap('CISO spotted at remote cabin','You put your phone in the fridge, pulled on your boots and left. The previous CISO had already put the coffee on. Decaf.')}
  if(S.led<=0){await oppsøk('preben');await si('preben','That’s enough. You’re fired!',{sint:1});await si('preben','Or, wait. HR says I have to say “restructured”.',{sint:1});await si('gunn','The bucket gets its office back as of today. It’s more affordable.');await si('deg','(You take the plant with you. You didn’t have a plant. Now you have a plant.)');
    return tap('CISO “restructured”','Management thanks you for your efforts. Your position has been merged with the broom closet, and the bucket has been given extended responsibilities.')}
  if(S.sik<=0){krise=true;Lyd.fx('alarm');await oppsøk('stian');await si('stian','It’s all out. The customers, the salaries, the recipe for the dings. And Preben’s diary.',{sjokk:1});await si('preben','Dia… WHAT?!',{sjokk:1});krise=false;
    return tap('Everything leaked at Dingsverk','The customer database, the salary lists and the recipe for the dings are all out there. Preben says “it’s good marketing”, except for page 14 of the diary.')}
  for(const[k,g,h]of VARSEL){const id='v'+k+g+(k!=='bud'&&g<=20?'d'+S.dag:'');if(S[k]<=g&&!S.flagg[id]&&NPC[h[0]]){S.flagg[id]=1;if(g<40)S.flagg['v'+k+({led:40,nerv:38,sik:26}[k]||0)]=1;Lyd.fx('feil');await scene(h);lagre();return sjekk2()}}}
const sjekk2=()=>S.nerv<=0||S.led<=0||S.sik<=0?sjekk():undefined;
async function geirserver(){S.flagg.geirvenn=1;Lyd.fx('plukk');
  await si('stian','Wait. You’ve got all ten passwords. Then you can actually … log in.',{sjokk:1});
  await si('deg','(You type “Geir2009”. The screen glows green. There’s a single folder here: “DO NOT TOUCH”.)');
  await si('deg','(It contains a working backup of the whole of Dingsverk. From last night.)',{sjokk:1});
  await si('geir','Somebody has to do it. I’ve taken one every night since 2014. You never blocked me.',{glad:1});
  await si('stian','He just … carried on?',{sjokk:1});
  const hadde=S.tiltak.backup;S.tiltak.backup=1;fx({sik:12,nerv:14,bud:hadde?15:0,poeng:350});toast(hadde?'You saved the cost of a backup test':'Tested backup is in place','pluss');lagre()}
function avisbilde(cv,L){const d=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;cv.width=W*d;cv.height=H*d;const c=cv.getContext('2d');c.scale(d,d);const bra=!L;c.fillStyle=bra?'#bcdad8':'#5f7d6a';c.fillRect(0,0,W,H);
  if(bra){for(let i=0;i<Math.ceil(W/70);i++){rr(c,i*74+6,14,58,H*.7,4,'#27404a');for(let r=0;r<6;r++)rr(c,i*74+12,24+r*20,46,12,2,'#38596a')}}else{for(let i=0;i<W/34;i++){c.beginPath();c.moveTo(i*36,H*.8);c.lineTo(i*36+20,H*.12+(i%3)*18);c.lineTo(i*36+40,H*.8);c.fillStyle=i%2?'#2f5a45':'#24483a';c.fill()}rr(c,W*.62,H*.36,W*.26,H*.45,2,'#7d3a2a');c.beginPath();c.moveTo(W*.58,H*.38);c.lineTo(W*.75,H*.1);c.lineTo(W*.92,H*.38);c.fillStyle='#33262a';c.fill();rr(c,W*.67,H*.5,W*.06,H*.14,1,'#ffe9a0')}
  c.fillStyle=bra?'#d6a062':'#4a6b45';c.fillRect(0,H*.78,W,H);const k=H/120;const P=bra?[['stian',.16,{glad:1}],['ragna',.33,{}],['deg',.5,{kopp:1,glad:1}],['preben',.67,{glad:1,tommel:1}],['bjarne',.84,{blunk:1}]]:[['gamle',.24,{glad:1}],['deg',.44,{kopp:1}]];P.forEach(([id,x,o])=>{c.save();c.translate(W*x,H*.97);c.scale(k,k);person(c,FOLK[id],o);c.restore()})}
async function tap(t,s){const w=vindu(`<div class="hode">The Dings Post</div><h2>${t}</h2><canvas></canvas><p style="margin-top:12px">${s}</p><button class="stor" id="om">Try the day again</button><button class="stor lys" id="nyu">Start a new week</button>`,'ark avis');avisbilde(q(w,'canvas'),1);Lyd.fx('feil');
  const v=await Promise.race([klikk(w,'#om').then(()=>1),klikk(w,'#nyu').then(()=>0)]);lukk();
  if(v&&S.start){const st=S.start;S=vask(JSON.parse(st))||NYSPILL();S.start=st;S.nerv=Math.max(S.nerv,35);S.led=Math.max(S.led,30);S.sik=Math.max(S.sik,30)}else S=NYSPILL();setTimeout(startDag,0)}
const topp=()=>{try{const T=JSON.parse(localStorage.getItem(TOPP));return Array.isArray(T)?T.filter(x=>x&&Number.isFinite(x.p)).slice(0,5).map(x=>({p:heltall(x.p,0,99999,0),t:tekstbit(x.t,60),n:tekstbit(x.n,18)})):[]}catch(e){return[]}};
async function slutt(){
  if(S.led<25)TX.sparket=1;else delete TX.sparket;
  const lp=S.lapper.length,sum=Math.round(S.poeng+S.sik*6+S.led*4+S.nerv*3+Math.min(100,S.bud)*2);
  const R=(TX.slutt||[[2850,'Chief security legend','CISO saves Dingsverk. Boss takes the credit','Dingsverk was attacked at 3.57 pm on a Friday and was back on its feet before the coffee went cold. “We didn’t do anything,” says the proud CEO, and for once he is right.'],[2200,'CISO with a spine','Hacked by nephew, saved by routines','It actually went quite well. Management isn’t sure what happened, but has ordered cake.'],[1500,'Accepted residual risk','Dingsverk limps on','Half the company is up. The other half was never really down. It was just Bjarne.'],[0,'Public scapegoat','Coffee machine takes everything','Management has appointed a committee to find out what a CISO is. You are invited to chair it.']]).find(r=>sum>=r[0]).slice();if(TX.sparket){R[2]='CISO saves what could be saved. Gets sacked';R[3]='Management says the CISO “created a bad atmosphere by being right”. The position has been advertised. The deadline was yesterday.'}if(S.flagg.geirvenn)R[1]+=' and heir to Geir';
  let T=topp();T.push({p:sum,t:R[1],n:navn()});T.sort((a,b)=>b.p-a.p);T=T.slice(0,5);try{localStorage.setItem(TOPP,JSON.stringify(T));localStorage.removeItem(KEY)}catch(e){}
  const w=vindu(`<div class="hode">The Dings Post</div><h2>${R[2]}</h2><canvas></canvas><p class="liten" style="margin:4px 0 0">From left: Stian, Ragna, CISO ${esc(navn())}, the CEO and Bjarne (blinked).</p><p style="margin-top:12px">${R[3]}</p><ul><li><span>Audit findings</span><b>${S.flagg.avvik??0} of 7</b></li><li><span>Controls in place</span><b>${Object.keys(S.tiltak).length} of ${TILTAK.length}</b></li><li><span>Rosy answers to the client</span><b>${S.flagg.logn??0}</b></li><li><span>Password notes found</span><b>${lp} of ${LAPPER.length}</b></li>${S.flagg.kildekode?'<li><span>Found the password in the source code</span><b>Yes (so did everyone)</b></li>':''}<li><span>Pats given to the dog</span><b>${S.klapp}</b></li></ul><div class="sum">${sum} poeng</div><p style="text-align:center"><b>${R[1]}</b>${T[0].p===sum?'<br>New high score':''}</p><button class="stor" id="ig">Have another week</button><button class="stor lys" id="ko">Challenge a colleague</button>`,'ark avis');
  avisbilde(q(w,'canvas'));Lyd.fx('bra');
  q(w,'#ko').onclick=async e=>{try{await navigator.clipboard.writeText(`I scored ${sum} points as CISO of Dingsverk AS and ended up as “${R[1]}” with ${S.flagg.avvik??0} audit findings. ${Object.keys(S.tiltak).length} of 7 controls in place, the rest is accepted risk. Can you last a week without being hacked by ${tx('tak','a coffee machine')}?`);e.target.textContent='Copied. Paste it along with the link'}catch(_){e.target.textContent='Couldn’t copy'}};
  await klikk(w,'#ig');lukk();igang=false;tittel();
}

/* Oppstart */
function tittel(){$('title').hidden=false;$('hud').hidden=true;$('act').hidden=true;igang=false;const l=hentLagret();$('fortsett').hidden=!l;if(l)$('fortsett').textContent=`Continue ${(SPRAK==='en'?DAGER[l.dag].navn:DAGER[l.dag].navn.toLowerCase())}`;const T=topp();$('topp').textContent=T.length?`High score: ${T[0].p}${T[0].n?' ('+T[0].n+')':''}, ${T[0].t}`:''}
function inn(){Lyd.start();$('title').hidden=true;$('hud').hidden=false;igang=true;hud()}
/* Adgangskortet: lag din egen CISO */
const KVALG={hud:[0,1,2,3,4],har:{d:['lang','bob','hestehale','bolle','krøll','fletter','hijab','kort'],m:['kort','slikk','krøll','skalle','lang','bolle']},hf:['#5b3a26','#1c1512','#d9b56a','#b0532a','#b9b6bd','#e0568a','#2f7f86'],sk:['#e4382d','#27408f','#1d8a5b','#f59b2f','#7b4fd0','#1d1a22','#f3efe6'],briller:[0,1],ekstra:[1,0]};
const KORT='akseptert-risiko-kort';let kort={n:'',kj:Math.random()<.5?'d':'m',hud:0,har:0,hf:0,sk:0,briller:0,ekstra:0};
try{const l=JSON.parse(localStorage.getItem(KORT));if(l&&typeof l==='object'){kort.n=tekstbit(l.n,18);kort.kj=l.kj==='d'?'d':'m';for(const k of['hud','har','hf','sk','briller','ekstra'])kort[k]=heltall(l[k],0,99,0)}}catch(e){}
const navn=()=>kort.n||'New CISO';
const kvalg=k=>k==='har'?KVALG.har[kort.kj]:KVALG[k];
function brukKort(){const g=k=>{const v=kvalg(k);return v[kort[k]%v.length]},d=kort.kj==='d';Object.assign(FOLK.deg,{dame:d,hud:g('hud'),har:g('har'),hf:g('hf'),sk:g('sk'),briller:g('briller'),skjegg:!d&&g('ekstra')?g('hf'):0,perler:d&&g('ekstra'),ton:d?290:165,navn:kort.n||'You'});if(JUL)FOLK.deg.nisse=1}
brukKort();
async function adgangskort(){const N={hud:'Skin',har:'Hairstyle',hf:'Hair colour',sk:'Clothes',briller:'Glasses',ekstra:''};
  const w=vindu(`<h2>Who are you?</h2><div class="to kj"><button data-kj="d">Woman</button><button data-kj="m">Man</button></div><div class="idk"><canvas width="260" height="300"></canvas><div><label for="kn">Name</label><input id="kn" maxlength="18" autocomplete="off" placeholder="New CISO"><p class="liten">CISO, Dingsverk AS<br>Access: everything (sadly)</p></div></div><div class="kv">${Object.entries(N).map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('')}</div><button class="stor lys" id="tf">Surprise me</button><button class="stor" id="kk">Go to work</button>`);
  const cv=q(w,'canvas'),t=()=>{if(!cv.isConnected)return;const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.fillStyle=JUL?'#a9cbb8':'#7fc4bf';c.fillRect(0,0,260,300);c.translate(130,372);c.scale(3.5,3.5);person(c,FOLK.deg,{skygge:0,blunk:performance.now()%3500<130,glad:1});requestAnimationFrame(t)};t();
  const i=q(w,'#kn');i.value=kort.n;i.oninput=()=>{kort.n=i.value.trim();brukKort()};i.onkeydown=e=>{if(e.key==='Enter')i.blur()};
  w.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;kort[k]=(kort[k]+1)%kvalg(k).length;Lyd.fx('klikk');brukKort()});
  const kj=()=>{w.querySelectorAll('[data-kj]').forEach(b=>{b.classList.toggle('pa',b.dataset.kj===kort.kj);b.setAttribute('aria-pressed',b.dataset.kj===kort.kj)});q(w,'[data-k="ekstra"]').textContent=kort.kj==='d'?'Earrings':'Beard';brukKort()};kj();
  w.querySelectorAll('[data-kj]').forEach(b=>b.onclick=()=>{kort.kj=b.dataset.kj;kort.har=0;kj();babl('deg','hi hello')});
  q(w,'#tf').onclick=()=>{for(const k in KVALG)kort[k]=Math.random()*kvalg(k).length|0;Lyd.fx('plukk');brukKort()};
  await klikk(w,'#kk');try{localStorage.setItem(KORT,JSON.stringify(kort))}catch(e){}for(const k in taster)delete taster[k];lukk()}
$('ny').onclick=async()=>{Lyd.start();await adgangskort();S=NYSPILL();inn();startDag()};
function fortsett(l){l=vask(l);if(!l)return tittel();S=l;inn();if(S.dag===0&&!S.flagg.intro&&!S.gjort.length){S=NYSPILL();return startDag()}settOpp();const p=S.pos&&kan(...S.pos)?S.pos:[4.5,28.6];Object.assign(spiller,{x:p[0],y:p[1],vei:null,mål:null,skript:null});kam.x=p[0];kam.y=spiller.y;travel=false}
$('fortsett').onclick=()=>{const l=hentLagret();if(l)fortsett(l)};
const IKON=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="#1d1a22" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const lydikon=()=>$('lyd').innerHTML=IKON('<path d="M4 9v6h4l5 4V5L8 9z" fill="#1d1a22"/>'+(Lyd.pa?'<path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>':'<path d="M17 9l5 6M22 9l-5 6"/>'));
$('lyd').onclick=()=>{Lyd.bytt();lydikon()};$('meny').innerHTML=IKON('<path d="M4 6h16M4 12h16M4 18h16"/>');
$('meny').onclick=async()=>{if(travel||misjon||!ov.hidden)return;travel=true;const w=vindu(`<h2>Pause</h2><p>Tap to walk, or drag your finger to steer. Keyboard: arrow keys or WASD, and space to use things. The game saves after every task.</p><p>Points so far: <b>${S.poeng}</b>. Password notes: <b>${S.lapper.length} of ${LAPPER.length}</b>.</p><button class="stor" id="a">Back to the chaos</button><button class="stor lys" id="b">To the front page</button>`);q(w,'h2').append(flaggknapp(lagre));const v=await Promise.race([klikk(w,'#a').then(()=>0),klikk(w,'#b').then(()=>1)]);lukk();travel=false;if(v){lagre();tittel()}};
