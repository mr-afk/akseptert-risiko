// Fem dager, folk som snakker, og slutten

// ┌──────────────────────────────────────────────────────────────┐
// │ TODO (Geir, 12.03.2014): Flytt passordet til et hvelv før    │
// │ noen oppdager det. Gjør det i morgen.                        │
// │ TODO (Stian, 2019): Gjør det i morgen.                       │
// │ TODO (Stian, 2023): Seriøst. I morgen.                       │
// └──────────────────────────────────────────────────────────────┘
const TERMINALPASSORD='DingsBums2014';

const åpne=()=>igang?DAGER[S.dag].oppdrag.filter(o=>!S.gjort.includes(o.id)&&(!o.etter||S.gjort.includes(o.etter))):[];
const ferdigDag=()=>DAGER[S.dag].oppdrag.every(o=>S.gjort.includes(o.id));
const verb=id=>({pc:'Bruk PC-en',ut:'Kjør hjem',kaffe:'Ta en kaffe',xp:'Se på XP-maskinen',printer:'Sjekk skriveren',server:'Se på serverne',bord:'Undersøk møtebordet',golf:'Putt en ball',bøtte:'Se i bøtta',geir:'Rør serveren til Geir',jord:'Se på traktoren',terminal:'Bruk terminalen',plakat:'Les plakaten'})[id];

// Knappen sier hva du gjør. Her står det CISO-en faktisk sier (parentes = handling uten ord)
const REPLIKK={
 "Rør den bitte litt":"(Du tar på den med én finger.)",
 "Si at det er en eksklusiv VIP-pålogging":"Dette er ikke to-faktor. Dette er en eksklusiv VIP-pålogging.",
 "Vis henne prisen på ett døgn stans":"Ett døgn stans koster oss fire millioner kroner.",
 "Gråt litt":"(Du gråter litt.)",
 "Foreslå å kutte konsulenter i stedet":"Hva om vi kutter konsulenter i stedet?",
 "Forby all KI, for alltid":"Nei! All KI er forbudt fra nå av. For alltid.",
 "Få dataene slettet, og finn et godkjent verktøy sammen med henne":"Nei. Vi får dataene slettet, og så finner vi et godkjent verktøy sammen.",
 "Be om eget horoskop":"Hva står det i horoskopet mitt?",
 "Bytt passord og flytt den til gjestenettet":"Den får nytt passord og flyttes til gjestenettet.",
 "Dra ut kontakten":"(Du drar ut kontakten. Det blir helt stille i kantina.)",
 "Del inntektene med Solveig":"Skal vi dele inntektene, Solveig?",
 "Bytt passordet, legg det i et hvelv og sjekk loggen":"Vi bytter passordet, legger det i et hvelv og sjekker hvem som har vært inne.",
 "Slett linja i koden, så er det borte":"Bare slett linja i koden, så er det borte.",
 "Kjør filen som heter disko.exe":"(Du kjører disko.exe. Selvfølgelig gjør du det.)",
 "Send e-post til alle om at e-posten er nede":"Send en e-post til alle om at e-posten er nede.",
 "Isoler de smittede maskinene og samle kriseteamet":"Isoler de smittede maskinene og samle kriseteamet. Ikke slett noe, vi trenger sporene.",
 "Dra ut hovedsikringen i bygget":"Dra ut hovedsikringen!",
 "Betal, det går fortest":"Bare betal. Det går fortest.",
 "Be angriperen om faktura med 30 dagers forfall":"Si at vi må ha faktura. Med 30 dagers forfall.",
 "Kjære Geir. Ja":"Ja. Kjære, kjære Geir.",
 "Si det du vet, det du ikke vet, og når du ringer tilbake":"Vi er angrepet. Vi vet ikke omfanget ennå. Jeg ringer deg klokka 18 med det vi vet da.",
 "Rop BINGO!":"BINGO!",
 "Svelg det og nikk alvorlig":"(Du svelger det og nikker alvorlig.)",
 "Hjelp ham, det tar bare ti minutter":"Kom, så ser vi på det. Det tar bare ti minutter.",
 "Lån ham ditt passord så lenge":"Du kan låne passordet mitt så lenge.",
 "Send ham til Stian":"Gå til Stian, du. Han hjelper deg.",
 "Send alt":"Ja, bare send alt.",
 "Send en tom fil og et hjerte":"Send dem en tom fil. Og et hjerte.",
 "Bytt passord på alt, nå":"Vi bytter passord på alt. Nå.",
 "Be henne slette innlegget":"Kan du slette innlegget? Med en gang?",
 "Lik innlegget":"(Du liker innlegget.)",
 "Forklar det én gang til":"Nei. Det er den linja som gjør at vi har et budsjett neste år også.",
 "Døp den om til «vekst»":"Det er en skrivefeil. Det skal stå «vekst».",
 "La henne ta litt":"Du kan få litt av den.",
 "Syng":"(Du synger. Alle versene.)",
 "Gjem deg i serverrommet":"Jeg må bare … se på en server. Lenge.",
 "Send Stian":"Ta med Stian. Han elsker å synge.",
 "Be Odd løpe etter":"Løp etter ham, Odd! LØP!",
 "Spør hvilke servere":"Hvilke servere?",
 "Takk Odd for innsatsen":"Så hjelpsomt av deg, Odd.",
 "Lag skrapelyder til linja brytes":"Krrrsj … dårlig dekning … krrrsj … tunnel …",
 "Sjekk DNS":"Har du sjekket DNS?",
 "Sjekk sertifikatet":"Har du sjekket sertifikatet?",
 "Finn musa":"Jeg leter etter musa.",
 "Riv den ned og varsle alle 22":"Riv den ned, så varsler jeg alle 22.",
 "Skann den selv":"(Du skanner koden. Bare for å sjekke.)",
 "Stek ekte vafler til alle":"Da steker vi ekte vafler til alle!",
 "Takk henne, og gå gjennom adgangsloggen":"Takk, Ragna. Jeg går gjennom adgangsloggen.",
 "Takk henne og gå videre":"Takk, Ragna!",
 "Spør hvem som har nøkkel":"Hvem har egentlig nøkkel dit?",
 "Søk på din egen stilling":"Da vil jeg gjerne søke på den.",
 "Rett skrivefeilene i advarselen":"Det er to skrivefeil her. Jeg har rettet dem.",
 "Be pent om en ny sjanse":"Kan jeg få en ny sjanse? Vær så snill?",
 "Vis ham hva dere har unngått så langt":"Se her. Dette er alt som IKKE har skjedd.",
 "Unnskyld deg masse":"Unnskyld. Unnskyld. Veldig unnskyld.",
 "Spør hva han er misfornøyd med":"Hva er du egentlig misfornøyd med?",
 "Klapp hunden og pust":"(Du klapper hunden og puster.)",
 "Be om råd":"Har du noen gode råd?",
 "Diskuter tilgangsstyring":"Hvilke tilganger har du egentlig?",
 "Ta imot fruktkurven":"Å, takk. Er den til meg?",
 "Be om en faktisk fridag":"Kan jeg få en fridag? En hel?",
 "Varsle kundene og steng hullet":"Vi varsler kundene og tetter hullet med en gang.",
 "Kjøp den tilbake":"Da kjøper vi den tilbake.",
 "Vent og se":"Vi venter og ser.",
 "Rydd opp nå, sammen med Stian":"Kom, så rydder vi opp sammen.",
 "Be noen andre ta det":"Kan ikke noen andre ta det?",
 "Kall det en kampanje":"Det der? Det er en kampanje.",
 "Sitt på bøtta":"(Du setter deg på bøtta.)",
 "Be om forskudd":"Kan jeg få litt forskudd?",
 "Selg Prebens skrivebord":"Da selger jeg Prebens skrivebord."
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

let SMÅPRAT=[['bjarne','Er nettet nede?'],['bjarne','Hvor er «any key»?'],['bjarne','Den sa jeg hadde vunnet.'],['synne','Vi må poste dette!'],['synne','Kan vi gjøre logoen større?'],['kim','JA! Selvsagt er vi sertifisert!'],['kim','Alt er mulig. Signer her.'],['lill','Husk fruktkurven!'],['lill','Dette ble en fin prosess.'],['stian','Det er DNS.'],['stian','Det er alltid DNS.'],['stian','Hvem legger passord i kildekoden?!'],['odd','Bare gå inn, du.'],['solveig','Hvem tok osten?'],['ragna','Noen har skrevet passordet på do.'],['ragna','Lås skjermen, folkens.'],['preben','Vi må ligge i forkant av forkant.'],['preben','Hvor er skrivebordet mitt? Åh.'],['gunn','Hva koster det å la være?'],['hund','Voff.'],['hund','Voff?']];

let PRAT={
 preben:[['Jeg har full tillit til deg. Hva var det du het igjen?'],['Jeg leste at hackere bruker hette. Kan vi forby hetter?'],['Skal vi ta en runde golf og kalle det en ledelsens gjennomgang?'],['Velkommen til jordet! Vi måtte ut av komfortsonen. Og kontoret.'],['Revisor kommer. Bare smil og si «kontinuerlig forbedring».']],
 gunn:[['Sikkerhet står på budsjettet under «diverse». Mellom blomster og bøter.'],['Hvis ingenting skjer, har vi jo betalt for ingenting.'],['Jeg fant 5 000 kr. Beklager. Det var et skrivebord.'],['Det er kaldt her ute. Kaldt er billig.'],['Koster et avvik penger, eller er det gratis?']],
 stian:[['Jeg er IT. Hele. Sist jeg hadde ferie, het det fortsatt EDB.'],['Vet du hva Geir gjorde her? Ikke? Nettopp.'],['Jeg drømte at backupen virket. Våknet og gråt.'],['Det er stille i dag. Jeg hater når det er stille.'],['Hvis noe skjer kl. 15.57 på en fredag, slutter jeg.']],
 bjarne:[['Jeg har byttet passord! Nå er det det samme, men med store bokstaver.'],['Kan jeg få tilbake kabalen?'],['Jeg fant en minnepinne! Den sto det «lønn» på.'],['Datamaskinen spurte om jeg stoler på den. Det ble litt personlig.'],['Er det i dag revisoren er? Jeg har pusset skjermen.']],
 synne:[['Vi trenger et kult navn på sikkerhetsprogrammet. «Cyber, men søtt»?'],['Jeg la hele kundelista inn i et KI-verktøy. Den skrev et DIKT om dem!'],['Kan vi lage en TikTok i serverrommet?'],['Støvlene mine er sponset.'],['Skal vi pynte med ballonger til revisor?']],
 kim:[['Jeg solgte akkurat en funksjon vi ikke har. Hvor lang tid tar det å lage den?'],['Kunden spurte om ISO. Jeg sa vi har alle isoene.'],['Bare. Kryss. Ja.'],['Jeg selger faktisk ganske mye her ute. Mest poteter.'],['Sertifikatet, kan vi bare printe et?']],
 lill:[['Vi har bytta ut onboarding med et varmt håndtrykk og full tilgang til alt.'],['Tips: den som slutter, får blomst. Tilgangen får de også beholde. Det er hyggeligst.'],['Hvordan har du det, sånn egentlig? Svar på en skala fra 1 til fruktkurv.'],['Er alle på jordet? Det forklarer trivselsmålingen.'],['Jeg har skrevet «puste» i kalenderen din kl. 12. Den ble avslått.']],
 odd:[['Jeg har vakt over inngangen. Og utgangen. Det er samme dør.'],['En fyr med stige kom i går også. Hyggelig kar.'],['Jeg har 14 skjermer her. Tolv viser samme hjørne.'],['Ledelsen gikk ut den veien. Med støvler.'],['Jeg lukker bare øynene litt. For å høre bedre.']],
 solveig:[['Du ser sliten ut. Her er en vaffel. Den er klassifisert som fortrolig.'],['Alle sier passordet sitt høyt i kassa. Jeg har hele ledergruppa.'],['Kaffemaskinen har begynt å snakke med noen i utlandet. Hyggelig at den har noen.'],['De tok med seg termosen ut på jordet. MIN termos.'],['Revisoren tok to vafler. Det er et avvik.']],
 ragna:[['Vil du ha et råd? Test backupen. Alle har backup. Ingen har restore.'],['Du får ikke råd til alt. Kakeøvelse er billigst. Folk kommer for kaka og går med en plan.'],['Svar ærlig på det skjemaet. Løgn har dårlig oppbevaringstid.'],['Den maskinen i arkivet bør stå på et nett for seg selv. Som en onkel på julaften.'],['Jeg har vasket her i 22 år. Det skjer alltid på en fredag.']]
};

async function prat(t){
  const id=t.id,d=S.dag;
  if(id==='hund'){Lyd.fx('voff');S.klapp++;if(S.klappet!==d){S.klappet=d;await si('hund','Voff! (Brannmur godkjenner deg. Det er mer enn ledelsen har gjort.)');fx({nerv:8,poeng:10})}else await si('hund','Voff. (Klapp registrert. Logget. Arkivert.)');return}
  if(id==='ut'){if(ferdigDag())return kveld();return si('deg',['Klokka er 10.40. Selv ledelsen drar ikke så tidlig.','Ikke helt ennå. Det er røde merker igjen der inne.'][Math.random()*2|0])}
  if(id==='kaffe'){S.kaffe++;Lyd.fx('kaffe');if(S.kaffe>=5)koffein=14;if(S.kaffe<=2){await si('deg',S.kaffe===1?'Svart, bitter og på nett uten grunn. Akkurat som meg.':'Kopp nummer to. Nå kan jeg høre brannmuren.');fx({nerv:10})}else{await si('deg',['Kopp nummer '+S.kaffe+'. Hjertet slår nå i takt med varslene fra loggen.','Kopp nummer '+S.kaffe+'. Jeg kan smake klokka.','Kopp nummer '+S.kaffe+'. Jeg har lest hele policyen. Baklengs. Høyt.','Kopp nummer '+S.kaffe+'. Kaffemaskinen ba meg gå hjem.'][Math.min(3,S.kaffe-3)],{sjokk:1});S.flagg.kaffetap=S.nerv<=8+S.kaffe*2;fx({nerv:-4-S.kaffe*2})}return}
  if(id==='pc')return si('deg',d?'Innboksen: 5 104 uleste. Jeg lukker den og kaller det risikoaksept.':'Rydd innboksen er første punkt. Eller siste utvei.');
  if(id==='xp'){await si('deg',S.tiltak.segment?'XP-maskinen står i sin egen nettsone. Den ser fredelig ut.':'Windows XP. Den styrer hele fabrikken. På skjermen ligger en lapp: «Virker. Ikke pust.»');if(!S.flagg.xp){S.flagg.xp=1;fx({poeng:15})}return}
  if(id==='printer'){const s=['Papirstopp i skuff 4. Den har to skuffer.','I utskuffen: «Lønnsliste ledelse, KONFIDENSIELT, 40 kopier». Du makulerer. Du leser først. Så makulerer du.','Skjermen sier «PC LOAD LETTER». Du går stille videre.'];if(d===1&&!S.flagg.lonn){S.flagg.lonn=1;await si('deg',s[1]);fx({sik:3,poeng:25});return}return si('deg',s[d%2?0:2])}
  if(id==='server')return si('stian','Vifta der er ekte. De andre lydene vet jeg ikke hva er.');
  if(id==='bord'){if(!S.flagg.bord){S.flagg.bord=1;await si('deg','Under bordet er det tapet fast en lapp: «Wifi for gjester OG lønnssystem: velkommen1». Den tar jeg.');fx({sik:3,poeng:25});return}return si('deg','Et møtebord. Det har hørt ting ingen bord bør høre.')}
  if(id==='golf'){Lyd.fx('golf');const inn=Math.random()<.45;await si('deg',inn?'Rett i hullet! For første gang i dag gikk noe etter planen.':'Bom. Ballen trillet under pulten, til de andre strategidokumentene.');if(inn&&S.flagg.golf!==d){S.flagg.golf=d;fx({nerv:4,poeng:10})}return}
  if(id==='terminal')return terminal();
  if(id==='plakat'){await si('deg','(På plakaten står det: «PASSORD HØRER IKKE HJEMME I KILDEKODEN».)');return si('deg','(Under har noen skrevet med kulepenn: «Enig! Flytter det i morgen. Hilsen Geir, 2014».)')}
  if(id==='bøtte')return si('deg','Bøtta var her først. Den har lengre ansiennitet og bedre budsjett.');
  if(id==='geir'){if(S.lapper.length===LAPPER.length&&!S.flagg.geirvenn)return geirserver();const v=await velg('stian','Ikke. Rør. Den.',['Ok, ok','Rør den bitte litt']);if(v){rystelse=1;Lyd.fx('alarm');await si('stian','Lyset gikk i Bergen. Alt lys. I hele Bergen.',{sjokk:1});if(!S.flagg.bergen){S.flagg.bergen=1;fx({nerv:-5,poeng:50})}}return}
  if(id==='jord')return si('deg',tx('traktor','Traktoren har programvare fra i år. Den er vårt mest oppdaterte system.'));
  // små hendelser
  if(id==='preben'&&d===1&&!S.flagg.unntakspurt){S.flagg.unntakspurt=1;const v=await velg('preben','Du, dette med to-faktor. Jeg har bare én faktor. Kan jeg få unntak? Jeg er jo sjefen.',['Greit, du får unntak','Nei. Sjefen er det mest attraktive målet','Si at det er en eksklusiv VIP-pålogging']);
    if(v===0){S.flagg.unntak=1;await si('preben','Fantastisk! Du er mye hyggeligere enn han forrige.',{glad:1,tommel:1});fx({led:8,sik:-8})}else if(v===1){await si('preben','Attraktivt mål? Jeg? Ja, det … ja, det har jeg jo hørt før.',{glad:1});fx({led:-2,sik:6,poeng:30})}else{await si('preben','VIP? Da må jeg ha den i gull. Og Gunn-Tove må IKKE få en.',{glad:1});fx({led:5,sik:6,poeng:50})}return}
  if(id==='gunn'&&d===2&&!S.flagg.kutt){S.flagg.kutt=1;const v=await velg('gunn','Vi må kutte. Hva skjer om vi dropper sikkerhet i ett kvartal?',['Vis henne prisen på ett døgn stans','Gråt litt','Foreslå å kutte konsulenter i stedet']);
    if(v===0){await si('gunn','Fire millioner? Per DØGN? Hvorfor har ingen sagt det i kroner før?',{sjokk:1});fx({bud:15,led:4,poeng:40})}else if(v===1){await si('gunn','Tårer kan ikke periodiseres. Men her er 5 000.');fx({bud:5,nerv:-4})}else{await si('gunn','Kutte konsulenter. Interessant. Vi må leie inn noen til å utrede det.');fx({bud:8})}return}
  if(PRAT[id]){const s=PRAT[id][d];await si(id,s[0],['kim','synne','lill','preben'].includes(id)?{glad:1}:{});
    if(id==='solveig'&&d===0&&!S.flagg.vaffel){S.flagg.vaffel=1;fx({nerv:8})}
    if(id==='stian'&&(d>0||S.gjort.includes('stian'))){const v=await velg('stian','Ville du se på tiltakslista?',['Ja, vis meg','Ikke nå']);if(v===0)await butikk()}
    if(id==='gunn'&&d===0&&!S.flagg.g0){S.flagg.g0=1;fx({poeng:5})}}
}

function gå(n,x,y,f=2.4){return new Promise(r=>{n.vei=vei(n.x,n.y,(a,b)=>a===Math.floor(x)&&b===Math.floor(y))||[];if(n.vei.length)n.vei[n.vei.length-1]=[x,y];n.skript=(m,dt)=>{if(m!==spiller&&snakker?.id===m.id){m.gang=null;return}if(følg(m,dt,f)){m.vei=null;m.skript=null;m.retn=0;r()}}})}
const flyttTil=(id,x,y)=>{const n=NPC[id];n.x=x;n.y=y;n.vei=null;n.skript=null;n.retn=0;n.gang=null};

/* Minnepinnejakten, ute i kartet */
function usbjakt(){return new Promise(res=>{
  const P=bland([[14.5,12.5],[6.5,12.4],[33,12.5],[18.4,19.4],[24.5,22.4],[31.5,22.5],[12,8.5],[36.5,7.4],[8,20.5],[37.5,22.5]]).slice(0,8).map(([x,y])=>({x,y,på:true}));
  let t=70,tatt=0,tapt=0;const jeger=['bjarne','synne','kim','lill','solveig','odd'];
  jeger.forEach((id,i)=>{const n=NPC[id];let pause=5+i*4.5;n.skript=(n,dt)=>{pause-=dt;if(pause>0){n.gang=null;return}
    if(!n.usb||!n.usb.på){const L=P.filter(p=>p.på&&!Object.values(NPC).some(m=>m!==n&&m.usb===p));if(!L.length){n.gang=null;n.vei=null;return}n.usb=L.sort((a,b)=>Math.hypot(a.x-n.x,a.y-n.y)-Math.hypot(b.x-n.x,b.y-n.y))[0];n.vei=vei(n.x,n.y,(a,b)=>a===Math.floor(n.usb.x)&&b===Math.floor(n.usb.y))||[];n.boble={s:['Ååå, gratis!','Lønnsliste?!','Hva er dette da?'][i%3],t:3}}
    if(følg(n,dt,1.55)&&n.usb.på){n.usb.på=false;tapt++;n.boble={s:'Den spurte om passordet mitt!',t:3.5};Lyd.fx('feil');toast(fornavn(id)+' plugget inn en minnepinne','minus');n.usb=null;pause=6}
    if(n.boble&&(n.boble.t-=dt)<0)n.boble=null}});
  fri=true;$('tid').hidden=false;
  misjon={oppdater(dt){t-=dt;for(const p of P)if(p.på&&Math.hypot(p.x-spiller.x,p.y-spiller.y)<.8){p.på=false;tatt++;Lyd.fx('plukk');S.poeng+=5}
      $('tid').textContent=`${tatt} plukket, ${tapt} plugget inn, ${P.filter(p=>p.på).length} igjen. ${Math.max(0,Math.ceil(t))} s`;
      if(t<=0||!P.some(p=>p.på)){misjon=null;fri=false;$('tid').hidden=true;jeger.forEach(id=>{const n=NPC[id];n.usb=null;flyttTil(id,n.hx,n.hy)});tapt+=P.filter(p=>p.på).length;
        kvitter('Minnepinnene',tatt/P.length,`${tatt} av ${P.length} reddet. ${tx('usb','Innhold: et bilde av en katt og en fil som heter «helt_ufarlig.exe». Testen var bestilt av Preben. Han hadde glemt det.')}`).then(res)}},
    mål:()=>P.filter(p=>p.på).map(p=>[p.x,p.y-.5]),
    lag(c,L){P.forEach(p=>p.på&&L.push([p.y,()=>{c.save();c.translate(p.x,p.y);if(JUL){c.scale(.75,.75);MOB.gave(c,{x:-.47,y:-.5,f:['#d42a24','#27408f','#1d8a5b'][p.x*2%3|0]});c.restore();return}c.rotate(-.5);rr(c,-.24,-.1,.34,.22,.04,'#1d1a22');rr(c,.1,-.06,.16,.14,.01,'#c9ccd4');rr(c,-.2,-.05,.22,.12,.01,'#fff');c.restore()}]))}};
})}

/* Revisoren går runden */
function revisjon(){return new Promise(res=>{
  const P=(TX.runde||[[3.6,20.6,'Vekk Odd','Odd sover på vakt',()=>NPC.odd.uttrykk=null],[13,18.6,'Fjern passordet på skjermen til Bjarne','Passord på gul lapp'],[12.5,12.6,'Tøm skriveren for lønnslister','Lønnslister i skriveren'],[17,8.5,'Visk «velkommen1» av tavla','Passord på tavla i styrerommet'],[29.5,9.5,'Lukk døra til serverrommet','Serverrom med dørstopper'],[33,17.6,'Bytt admin/admin på kaffemaskinen','Kaffemaskin med standardpassord'],[38.4,18.6,'Følg mannen med stigen ut','Ukjent mann i arkivet',()=>{NPC.stige.borte=true}]]).map(([x,y,t,a,f])=>({x,y,t,a,f,g:0,st:0}));
  NPC.odd.uttrykk={sover:1};folk('stige',38.4,17.8,JUL?{som:'nisse'}:{});const T=NPC.torfinn;let i=0,pause=7,avvik=[],vent=false;
  fri=true;$('tid').hidden=false;
  const ta=p=>{T.vei=vei(T.x,T.y,(a,b)=>a===Math.floor(p.x)&&b===Math.floor(p.y))||[]};
  T.skript=(n,dt)=>{if(pause>0){pause-=dt;n.gang=null;return}
    if(i>=P.length)return;if(!vent){ta(P[i]);vent=true}
    if(følg(n,dt,2.15)){const p=P[i];if(p.st===1){n.boble={s:'Hm. I orden.',t:2.4};p.st=3}else{p.st=2;avvik.push(p.a);n.boble={s:'Avvik!',t:2.6};Lyd.fx('stempel');toast('Avvik: '+p.a,'minus')}i++;vent=false;pause=2.6}
    if(n.boble&&(n.boble.t-=dt)<0)n.boble=null};
  misjon={oppdater(dt){let nær=null;for(const p of P)if(p.st===0&&Math.hypot(p.x-spiller.x,p.y-spiller.y)<1.25){nær=p;p.g+=dt/.9;if(p.g>=1){p.st=1;p.f?.();Lyd.fx('bra');toast('Fikset!','pluss');S.poeng+=5}}else if(p.st===0)p.g=Math.max(0,p.g-dt);
      const n=P.filter(p=>p.st===0).length;$('tid').textContent=nær?nær.t+' …':n?`${n} ting å ordne før Torfinn ser dem`:'Alt er ordnet. Se uskyldig ut.';
      const ferdig=i>=P.length||P.every(p=>p.st);if(ferdig){misjon=null;fri=false;$('tid').hidden=true;T.skript=null;T.boble=null;NPC.odd.uttrykk=null;NPC.stige.borte=true;S.flagg.avvik=avvik.length;res(avvik)}},
    mål:()=>P.filter(p=>p.st===0).map(p=>[p.x,p.y-1]),
    over(c){for(const p of P)if(p.st===0){c.lineWidth=.12;c.strokeStyle='#fff8';c.beginPath();c.arc(p.x,p.y,.55,0,7);c.stroke();c.strokeStyle='#4fe39a';c.beginPath();c.arc(p.x,p.y,.55,-1.57,-1.57+6.283*p.g);c.stroke()}}};
})}

let DAGER=[
{navn:'Mandag',under:'Første dag. Adgangskortet ditt virker overalt, også steder det ikke burde.',morgen:{async kjør(){
  await si('preben','Der er du! Vår nye … nei, vent. Det sto fire bokstaver i kontrakten.',{glad:1});
  const v=await velg('preben','C-I-S-O. Hva står det for, egentlig?',['«Chief Information Security Officer»','«Den som får skylda»','«Du har signert kontrakten min»']);
  await si('preben',['Chief … Det var mange ord. Jeg tar det viktigste og finner på resten.','Haha! Så praktisk! En sånn har vi manglet!','Jeg signerer alt før lunsj. Det var sånn vi fikk traktoren.'][v],{glad:1,tommel:1});
  await si('preben','Odd! Hils på vår nye vaktmester for internett!',{glad:1});
  await si('odd','Så fint. Det drypper fra internettet på herretoalettet.');
  await si('preben','Målet er enkelt: null hendelser, null kostnad og null friksjon. Og så skal vi sertifiseres på fredag.');
  await si('preben','Han forrige varte i elleve dager. Bor på hytta nå. Uten strøm. Etter eget ønske.');
  await si('preben','Kontoret ditt er bøttekottet. Bøtta blir. Lykke til!',{glad:1,tommel:1});
  await hjelp()}},oppdrag:[
  {id:'mail',tekst:'Rydd innboksen på kontoret ditt',hvem:'pc',kjør:mailspill},
  {id:'virus',tekst:'Hjelp Bjarne i landskapet',hvem:'bjarne',async kjør(){await si('bjarne','Jeg har IKKE gjort noe. Men PC-en teller nedover, og den spiller musikk.',{sjokk:1});const v=await velg('bjarne','Jeg trykket bare ja på alt. Er det feil?',['Helt normalt, Bjarne','Hva sto det på vedlegget?']);if(v)await si('bjarne','«Lønn_ledelsen_HEMMELIG». Jeg MÅTTE jo. Hva ville du gjort?');await virusspill()}},
  {id:'stian',tekst:'Hils på Stian i IT og se tiltakslista',hvem:'stian',async kjør(){await si('stian','Så du er den nye. Jeg er IT-avdelingen. Hele. Velkommen.');await si('stian','Du får et lite budsjett. Bruk det på noe som virker når det smeller. Det smeller alltid på en fredag.');await si('stian','Lista står her hos meg hele uka, så du trenger ikke kjøpe alt nå. Du har uansett ikke råd.');await butikk()}}],
  kveld:'Du sovnet med laptopen på magen. Den oppdaterte seg i 14 trinn.'},
{navn:'Tirsdag',under:'Patchetirsdag. Noen har skrevet «gratulerer» i kalenderen din.',morgen:{gjest:'gunn',async kjør(){
  await si('preben','Gunn-Tove, her er '+navn()+', som eier alle passordene!',{glad:1});
  await si('gunn','Alle? Hva er de verdt? Kan de avskrives?');
  await si('deg','Jeg er altså CISO.');
  await si('preben','Nettopp. Det var jo det jeg sa.',{glad:1,tommel:1})}},oppdrag:[
  {id:'patch',tekst:'Patch serverne',hvem:'server',async kjør(){await si('stian','32 kritiske sårbarheter, og bare to av dem er skrivere. Klar?');await patchespill()}},
  {id:'port',tekst:'Avløs Odd i resepsjonen',hvem:'odd',async kjør(){await si('odd','Du er sikkerhet, ikke sant? Da kan du sitte her. Jeg skal bare på do. Siden klokka åtte har jeg skullet på do.');await portspill()}},
  {id:'ki',tekst:'Synne har «funnet et KI-verktøy»',hvem:'synne',async kjør(){await si('synne','Hei! Jeg fant et gratis KI-verktøy og lastet opp hele kundedatabasen. Den lagde horoskop til alle!',{glad:1});
     const v=await velg('synne','Det heter DataSluk. Skal jeg legge inn personalmappene også?',['Forby all KI, for alltid','Få dataene slettet, og finn et godkjent verktøy sammen med henne','Be om eget horoskop']);
     if(v===0){await si('synne','Greit. (Hun åpner DataSluk på mobilen under pulten.)');fx({sik:-2,led:-4,nerv:-4,poeng:30})}
     else if(v===1){await si('synne','Så jeg får LOV til å bruke KI? Bare ikke den som eies av en fugl i Panama? Deal!',{glad:1});await si('deg','Avtale, sletting, vurdering og et verktøy vi har kontroll på. Kjedelig. Vakkert.');fx({sik:8,led:4,nerv:-3,poeng:100})}
     else{await si('synne','«Vannmannen: En ukjent tredjepart vil snart vite alt om deg.»');await si('deg','Det var urovekkende presist. Slett alt, er du snill.');fx({sik:2,nerv:3,poeng:55})}}}],
  kveld:'Preben sendte e-post kl. 23.48: «Hva er en patch og hvorfor har vi 32?»'},
{navn:'Onsdag',under:'Det ligger en minnepinne på pulten din. Og i gangen. Og i kantina.',morgen:{gjest:'kim',async kjør(){
  await si('preben','Kim-Andre! Har du møtt skriveransvarlig? Skuff fire er tom.',{glad:1});
  await si('kim','Perfekt timing! Kan du skrive ut et ISO-sertifikat til meg?',{glad:1});
  await si('deg','CISO. C. I. S. O.');
  await si('preben','Ja, og bare svart-hvitt. Farger er dyrt.')}},oppdrag:[
  {id:'skjema',tekst:'Svar på kundens skjema med Kim-Andre',hvem:'kim',async kjør(){await si('kim','Der er du! Bayerische Blech vil ha svar på noen kjappe spørsmål. 412 stykker.',{glad:1});await si('kim','Jeg har fylt inn navnet vårt. Du trenger bare å ta resten. Ja er alltid riktig.');await skjemaspill();}},
  {id:'usb',tekst:'Spør Ragna om minnepinnene i gangen',hvem:'ragna',async kjør(){await si('ragna','Noen har strødd minnepinner over hele bygget. «Lønnsliste 2027» står det på dem.');await si('ragna','Løp. Jeg gir Bjarne fem sekunder.');await innled('Minnepinnejakten','<p>Plukk opp alle minnepinnene før kollegene rekker å plugge dem inn. Gå rett over dem. Pilene viser vei.</p>','Løp!');lukk();await usbjakt()}},
  {id:'kaffe',tekst:'Kaffemaskinen oppfører seg rart',hvem:'kaffe',async kjør(){await si('solveig','Den er varm hele natta, og strømregninga er på 90 000. Kaffen er lunken.');const v=await velg('deg','(Kaffemaskinen er på nett. Den utvinner bitcoin for noen. Brukernavn: admin. Passord: admin.)',['Bytt passord og flytt den til gjestenettet','Dra ut kontakten','Del inntektene med Solveig']);
     if(v===0){S.flagg.kaffe=1;await si('solveig','Så den får fortsatt lage kaffe? Bare ikke valuta? Du er flink.');fx({sik:7,nerv:4,poeng:100})}
     else if(v===1){S.flagg.kaffe=1;await si('solveig','Du har tatt kaffen fra førti mennesker. Du bør gå. Fort.',{sint:1});S.kaffe=2;fx({sik:6,led:-6,nerv:-6,poeng:50})}
     else{await si('solveig','Jeg får kjøpt ny oppvaskmaskin! Men passordet er fortsatt admin.',{glad:1});fx({sik:-7,bud:12,poeng:20})}}}],
  kveld:'Du drømte om avkrysningsbokser. Alle var delvis krysset av.'},
{navn:'Torsdag',under:'Ledelsen har strategisamling. Ifølge Odd er de helt på jordet. Det viser seg å være bokstavelig ment.',start(){flyttTil('preben',18.2,31.4);flyttTil('gunn',16.2,31.7);flyttTil('kim',20.4,31.7);flyttTil('synne',22.2,31.3)},oppdrag:[
  {id:'tilgang',tekst:'Tilgangsgjennomgang med Lill-Mette',hvem:'lill',async kjør(){await si('lill','Vi har aldri fjernet noen fra systemet. Det føles så endelig.',{glad:1});await tilgangspill()}},
  {id:'matrise',tekst:'Vis Gunn-Tove risikomatrisen (de er på jordet)',hvem:'gunn',async kjør(){await si('gunn','Du har tatt med en matrise. Ut på en åker. Greit, vis meg.');await si('preben','Alle sammen! Her er sjefen for sånn … hengelås!',{glad:1});await si('synne','Så kult! Er det en podkast?',{glad:1});await si('preben','Åh, farger! La meg bare justere litt.',{glad:1});await matrisespill()}},
  {id:'bingo',tekst:'Hør innlegget til Preben og be om penger',hvem:'preben',etter:'matrise',async kjør(){await bingospill();const v=await velg('preben','Helt til slutt: CISO-en vil visst ha penger. Du har ti sekunder og én potet som mikrofon.',['«Vi har 32 sårbarheter med CVSS over 9,8»','«Ett døgn stans koster fire millioner. Dette koster 40 000»','«Konkurrenten har det allerede»']);
     if(v===0){await si('preben','9,8 av 10? Men det er jo kjempebra!',{glad:1,tommel:1});fx({bud:8,led:2,poeng:20})}else if(v===1){await si('gunn','Det var det første forståelige jeg har hørt i dag. Godkjent.');fx({bud:40,led:8,poeng:100})}else{await si('preben','HAR de? Da skal vi ha to! Og i gull!',{sjokk:1});fx({bud:30,led:5,poeng:60})}}}],
  kveld:'I morgen kommer revisoren. Du strøk skjorta. Du strøk også policyen.'},
{navn:'Fredag',under:'Revisjonsdag. Klokka 15.57 er det helg. Hva kan gå galt?',start(){folk('torfinn',5.5,20.6,{r:2});flyttTil('preben',7,20.6)},oppdrag:[
  {id:'revisor',tekst:'Ta imot revisor Torfinn i resepsjonen',hvem:'torfinn',async kjør(){await si('torfinn','God morgen. Jeg er her for å finne samsvar. Eller det motsatte. Først vil jeg gjerne hilse på CISO-en deres.');await rammen();await si('torfinn','Jeg tar en liten runde. Du trenger ikke bli med. Jeg finner alltid fram.');await innled('Runden til Torfinn','<p>Sju ting er galt i bygget. Rekk fram til dem før revisoren gjør det, og <b>stå i ro på merket</b> til ringen er full.</p><p>Han går sakte, men han går alltid riktig vei.</p>','Løp verdig');lukk();
     const a=await revisjon();const n=a.length;await kvitter('Revisjonsrapport',1-n/7,n?`${n} avvik: ${a.join(', ').toLowerCase()}. Torfinn takker for vaflene.`:'Null avvik. Torfinn har aldri opplevd det før. Han måtte sette seg.',{led:n<3?10:n<5?2:-6});await si('torfinn',n<4?'Sertifikatet er i boks. Det er et ark. Ta godt vare på arket.':'Dere får sertifikatet, med en tykk vedleggsmappe. God helg.')}},
  {id:'krise',tekst:'Klokka er 15.57. Finn Stian!',hvem:'stian',etter:'revisor',kjør:finale}],kveld:''}
];

/* Preben og tittelen */
async function rammen(){
  await si('preben','CISO-en? Selvsagt! Den henger der borte!',{glad:1,tommel:1});
  await si('deg',tx('ramme1','(Preben peker på en gullramme på veggen. Det står «CISO» på den.)'));
  await si('preben','Vi har hatt CISO siden 2016. Jeg krysser ja på det i alle anbud.',{glad:1});
  await si('torfinn',tx('ramme2','Det der er et kursbevis i truckkjøring.'));
  await si('deg','Hei. Det er jeg som er CISO.');
  await si('preben',tx('ramme3','Nei, du er jo hengelåsen.'));
  await si('torfinn','Jeg noterer det som en observasjon.');
  gå(NPC.preben,NPC.preben.hx,NPC.preben.hy,2.6)}
async function titteløyeblikket(s){
  await si('journalist',s);
  await si('preben','Det er vår Chief Information Security Officer, '+navn()+'! Med fullt og helt ansvar, slik det står i ISO 27001, punkt 5.3!');
  await si('stian','Han … han sa det riktig. Alt sammen.',{sjokk:1});
  await si('deg','(Fem dager. Han har kunnet det hele tiden.)')}

/* Terminalen i serverrommet: påskeegg for dem som leser kildekode */
async function terminal(){
  if(S.flagg.kildekode){const v=await velg('deg','(Terminalen er åpen. Markøren blinker forventningsfullt.)',['Kjør disko.exe','La den være']);if(v===0){disko=25;Lyd.fx('bra')}return}
  const kode=location.hostname.endsWith('.github.io')?`https://github.com/${location.hostname.split('.')[0]}/${location.pathname.split('/')[1]}`:'';
  const riktig=await new Promise(res=>{let n=0;
    const w=vindu(`<div class="term"><p>DINGSVERK TERMINAL v1.0 (1998)</p><p>Bruker: root</p><label for="tp">Passord:</label><input id="tp" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="40"><p id="ts" role="status">Tips: Det finnes ingen tips.</p></div><button class="stor" id="tl">Logg inn</button><button class="stor lys" id="ta">Gå herfra</button>`);
    const i=q(w,'#tp'),prøv=()=>{const p=i.value.trim().toLowerCase();if(!p)return;
      if(p===TERMINALPASSORD.toLowerCase())return res(true);
      n++;i.value='';Lyd.fx('feil');
      const kjent=LAPPER.some(l=>l[2].toLowerCase().includes(p)&&p.length>4);
      q(w,'#ts').textContent=kjent?'Feil. Det passordet hører til et annet system. Vanligvis er det omvendt.':n===1?'Feil passord. Forsøk 1 av uendelig. Ingen har satt noen grense.':n===2?'Feil passord. Plakaten på IT-avdelingen vet noe.':'Feil passord. Hint: Geir la det i kildekoden til dette spillet. Alle kan lese den.';
      if(n>=3&&kode&&!q(w,'#tk')){const a=document.createElement('a');a.id='tk';a.href=kode;a.target='_blank';a.rel='noopener';a.textContent='Åpne kildekoden';q(w,'.term').append(a)}};
    i.onkeydown=e=>{if(e.key==='Enter')prøv()};q(w,'#tl').onclick=prøv;q(w,'#ta').onclick=()=>res(false)});
  lukk();if(!riktig)return;
  S.flagg.kildekode=1;S.poeng+=250;Lyd.fx('bra');toast('Du fant passordet i kildekoden! +250 poeng','pluss');
  await si('deg','(Du er inne. Med et passord som har ligget åpent på internett. Det føles for lett.)');
  await si('stian','Hvordan kom du inn der? … Du leste KILDEKODEN? Den er jo … åh nei.',{sjokk:1});
  const v=await velg('stian','Hva gjør vi nå?',['Bytt passordet, legg det i et hvelv og sjekk loggen','Slett linja i koden, så er det borte','Kjør filen som heter disko.exe']);
  if(v===0){await si('stian','Bytte det OGSÅ? Ikke bare flytte det? Du er jo skikkelig flink.',{glad:1});fx({sik:12,led:3,nerv:-3,poeng:100})}
  else if(v===1){await si('stian','Slettet! Det ligger bare igjen i historikken. Og i alle kopiene. Og hos Geir.',{glad:1});fx({sik:-6,nerv:3})}
  else{disko=25;await si('stian','Så DET var det kabelen i taket var til!',{glad:1});fx({nerv:15,led:-2})}
}

/* Fredag 15.57 */
async function finale(){
  krise=true;Lyd.alarm=true;Lyd.fx('alarm');rystelse=1;let p=0;const X=(ok,s)=>{p+=ok;fx(Object.fromEntries(Object.entries(s).map(([k,v])=>[k,v>0&&k!=='nerv'?v*.6:v])))};
  await si('stian','Det skjer. Filene får nye navn mens jeg ser på. Alle heter «.dings».',{sjokk:1});
  if(S.tiltak.logg){await si('stian','Men vi så det i loggen for elleve minutter siden! Et menneske leste den! Det virket!',{glad:1});X(1,{sik:6})}else{await si('stian','Loggen viser at de har vært inne siden mandag. Ingen leste loggen.');X(0,{sik:-6})}
  let v=await velg('stian','Hva gjør vi først?',['Send e-post til alle om at e-posten er nede','Isoler de smittede maskinene og samle kriseteamet','Dra ut hovedsikringen i bygget']);
  if(v===1){await si('stian','Isolert! Sporene er sikret, og kaffen står på.');X(1,{sik:7})}else if(v===2){await si('stian','Stille. Mørkt. Trygt. Heisen sto med Torfinn i. Men det virket jo, liksom.');X(.5,{sik:2,led:-5})}else{await si('stian','E-posten kom tilbake. Fra angriperen. Han rettet kommaene.');X(0,{sik:-6})}
  if(S.tiltak.ovelse)await si('solveig','Kriseteamet er samlet! Jeg er innsatsleder! Vi har øvd på dette, og det er kake!',{glad:1}),X(1,{nerv:8,sik:4});
  else await si('lill','Jeg har sendt møteinnkalling til kriseteamet. Første ledige tid er tirsdag.'),X(0,{nerv:-8});
  v=await velg('preben','De vil ha 40 bitcoin. Kan vi ikke bare betale? Jeg har firmakortet her. Det er gull.',['Nei. Vi betaler ikke kriminelle','Betal, det går fortest','Be angriperen om faktura med 30 dagers forfall']);
  if(v===0){await si('preben','Så modig. Så dyrt. Så modig.');X(1,{sik:4,led:-2})}else if(v===1){await si('preben','Betalt! De sier takk og at prisen nå er 80.',{glad:1});X(0,{sik:-10,bud:-20})}else{await si('stian','De … de spør etter organisasjonsnummeret vårt. De fyller ut skjemaet! Du har kjøpt oss en time!',{glad:1});X(1.2,{sik:5,nerv:6})}
  if(S.tiltak.backup){await si('stian','Backup! Vi testet den! Jeg vet hvilken knapp det er! Den går!',{glad:1});X(1.5,{sik:12,nerv:6})}
  else{await si('stian','Backupen ligger på T:. T: er kryptert. Backupen har tatt backup av viruset.',{sjokk:1});v=await velg('ragna','Jeg fant en eske i arkivet. «Geir, backup, IKKE KAST». Skal vi prøve?',['Kjære Geir. Ja','Nei, vi venter på underet']);if(v===0){await si('stian','Det er bånd. Fra 2013. Vi mister litt data, men vi får tilbake Bjarnes kabal.');X(.6,{sik:-2})}else{await si('stian','Underet hadde ferie.');X(0,{sik:-12})}}
  if(S.tiltak.segment){await si('stian','Og XP-maskinen? Den merket ingenting. Den har ikke merket noe siden 2009. Fabrikken går!',{glad:1});X(1,{sik:6,led:5})}else{await si('gunn','Fabrikken står. XP-maskinen viser et bilde av en hodeskalle med lue. Det koster fire millioner i døgnet.',{sint:1});X(0,{sik:-7,led:-9})}
  if(S.tiltak.mfa&&!S.flagg.unntak){await si('preben','Telefonen min spurte 114 ganger om jeg logget inn fra en øy. Jeg svarte nei. Riktig?',{glad:1});await si('deg','Preben. Det var … helt riktig.');X(1,{sik:7,led:4})}else{await si('synne','Angriperen er inne på kontoen til Preben! Han har sendt ut en strategi! Den er … bedre?',{sjokk:1});X(0,{sik:-7,led:3})}
  if(S.flagg.skjema){if(S.flagg.logn>2){await si('kim','Kunden ringte. De husker skjemaet. Alle ja-ene. Jeg later som jeg er en telefonsvarer.',{sjokk:1});X(0,{led:-10})}else{await si('kim','Kunden ringte! De sier at siden vi var ærlige i skjemaet, var de forberedt. De blir!',{glad:1});X(1,{led:8})}}
  await titteløyeblikket('Dingsposten her. Hvem har ansvaret for sikkerheten hos dere?');
  v=await velg('journalist','Er det sant at dere er hacket av en kaffemaskin?',['«Vi tar sikkerhet på største alvor»','Si det du vet, det du ikke vet, og når du ringer tilbake','«Hvem har gitt deg dette nummeret?»']);
  if(v===1){await si('journalist','Et ordentlig svar? Nå må jeg skrive om hele saken.');X(1,{led:6})}else if(v===0){await si('journalist','Den setningen har jeg som hurtigtast.');X(.3,{led:0})}else{await si('journalist','Det står på en gul lapp i vinduet deres.');X(0,{led:-4})}
  v=await velg('lill','Personopplysninger kan være på avveie. Når sier vi fra til Datatilsynet?',['Når vi vet absolutt alt','Innen 72 timer, med det vi vet, og så fyller vi på','Vi deler det på LinkedIn først']);
  if(v===1){await si('lill','Meldt! Og de var kjempehyggelige.',{glad:1});X(1,{sik:5})}else if(v===0){await si('lill','Da melder vi om cirka elleve år.');X(0,{sik:-6})}else{await si('synne','4 000 visninger! «Ydmyk og stolt over å ha blitt hacket»!',{glad:1});X(0,{sik:-5,led:3})}
  krise=false;Lyd.alarm=false;Lyd.fx('bra');
  await si('stian','Vi har sporet dem! Statlig aktør. Avansert. Tålmodig. Sitter i … tredje etasje?');
  await si('jonas','Hei. Jeg har arbeidsuke hos onkel Preben. Jeg kjeda meg.');
  await si('jonas',S.flagg.kaffe?(S.flagg.geirkonto?'Kaffemaskinen var låst, så jeg logget inn som Geir. Geir har tilgang til alt.':'Kaffemaskinen var låst, og Geir var sperret. Så jeg gjettet preben/preben.'):'Kaffemaskinen hadde admin/admin. Resten gikk litt av seg selv.');
  await si('preben','Den gutten bør jo ansettes! Vi mangler jo en … vaktmester for internett!',{glad:1,tommel:1});
  await si('deg','(Du tar en slurk kaffe. Den er kald. Den er god.)',{kopp:1});
  S.flagg.finale=p;fx({poeng:p*45});S.gjort.push('krise');await slutt();
}

/* Dagsskifte og slutt */
async function dagkort(){const d=DAGER[S.dag];const w=vindu(`<h2>${d.navn}</h2><p>${d.under}</p><button class="stor">${S.dag?'Møt på jobb':'Inn døra'}</button>`,'dag');await klikk(w,'.stor');lukk()}
async function kveld(){const d=DAGER[S.dag];const w=vindu(`<h2>${d.navn} er over</h2><p>${d.kveld}</p><p class="liten">Nerver +4 av søvn. Budsjett +6k fordi Gunn-Tove fant et hull i «diverse».<br>Sikkerhet −8 fordi det kom 14 nye sårbarheter mens du sov. Ledelse −6 fordi Preben har glemt hva du gjør.</p><button class="stor">Sov</button>`);await klikk(w,'.stor');lukk();S.dag++;S.gjort=[];S.kaffe=0;S.hend=0;fx({nerv:4,bud:6,sik:-Math.min(8,Math.max(0,S.sik-1)),led:-Math.min(6,Math.max(0,S.led-1))});await startDag()}
function settOpp(){for(const n of Object.values(NPC)){n.uttrykk=null;n.boble=null;n.borte=false;if(['torfinn','stige'].includes(n.id))delete NPC[n.id];else flyttTil(n.id,n.hx,n.hy)}DAGER[S.dag].start?.()}
async function startDag(){travel=true;koffein=0;hTid=14;settOpp();Object.assign(spiller,{x:4.5,y:28.6,retn:3,vei:null,mål:null});kam.x=4.5;kam.y=28;S.start=null;const k=JSON.stringify(S);S.start=k;lagre();hud();
  const m=DAGER[S.dag].morgen;if(m){flyttTil('preben',4.3,22.4);if(m.gjest)flyttTil(m.gjest,5.7,22.6)}
  await dagkort();
  if(m){await gå(spiller,4.5,24.5,3.4);spiller.retn=3;await m.kjør();S.flagg.intro=1;lagre();for(const id of['preben',m.gjest])if(id)gå(NPC[id],NPC[id].hx,NPC[id].hy,2.6)}
  travel=false}
async function hjelp(){
  const w=vindu(`<h2>Slik gjør du det</h2><p><b>Trykk</b> der du vil gå, eller <b>dra fingeren</b> for å styre. Trykk på folk og ting for å bruke dem.</p><p>De røde merkene er dagens oppdrag. Når alle er gjort, kjører du hjem.</p><p>Går Sikkerhet, Ledelse eller Nerver i null, er du ferdig som CISO. Kaffe og hund hjelper på nervene. Gule lapper på gulvet er passord. Plukk dem opp.</p><button class="stor">Jeg er klar. Tror jeg</button>`);await klikk(w,'.stor');lukk()}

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
 ['bjarne',[['bjarne','Jeg har låst meg ute. Jeg husker passordet, men ikke hvilken maskin det var til.']],[['Hjelp ham, det tar bare ti minutter','Det var skriveren! Hele tiden!',{nerv:-6,led:2},{glad:1}],['Lån ham ditt passord så lenge','Takk! Jeg skrev det på en lapp, så du slipper å huske det.',{sik:-9,nerv:2},{glad:1}],['Send ham til Stian','Stian sendte meg hit igjen.',{led:-3,nerv:-2}]],'laptop'],
 ['kim',[['kim','Kunden vil ha alle loggene våre på e-post innen fem minutter. Det er vel greit?',{glad:1}]],[['Nei. Vi avtaler hva de faktisk trenger','Nei? Jeg har aldri sagt det ordet til en kunde. Hvordan staves det?',{sik:3,led:-5,nerv:-5},{sjokk:1}],['Send alt','Nydelig! De fikk lønningene også. De var imponert.',{sik:-10,led:5},{glad:1}],['Send en tom fil og et hjerte','De elsket hjertet. De vil ha møte om hjertet.',{nerv:-3,led:1},{glad:1}]],'laptop'],
 ['synne',[['synne','Jeg ga wifi-passordet til 12 000 følgere. Engasjementet er HELT sykt!',{glad:1}]],[['Bytt passord på alt, nå','Alt? Også det på kaffemaskinen? Du er så streng.',{sik:3,nerv:-9}],['Be henne slette innlegget','Slettet! 3 000 rakk å ta skjermbilde. De er superengasjerte.',{sik:-5,nerv:-3},{glad:1}],['Lik innlegget','Åh, takk! Du er nummer 4 812!',{sik:-10,led:3},{glad:1}]],'telefon'],
 ['gunn',[['gunn','Jeg fant en linje i budsjettet som heter «sikkerhet». Kan den slettes?']],[['Forklar det én gang til','Så den er viktig hver gang? Ikke bare første gang? Notert.',{nerv:-8,led:2}],['Døp den om til «vekst»','Vekst? Hvorfor sa du ikke det? Men da må du vokse.',{bud:5,led:-4}],['La henne ta litt','Du er den eneste her som er rimelig. Og snart gratis.',{bud:-12,led:5}]],'papir'],
 ['lill',[['lill','Jeg har meldt deg på «Syng deg trygg». Det er nå. Alle venter på deg.',{glad:1}]],[['Syng','Så modig! Vi har det på film. Synne har det på nett.',{led:5,nerv:-9},{glad:1}],['Gjem deg i serverrommet','Da synger vi utenfor døra i stedet. Alle tre versene.',{led:-6,nerv:3}],['Send Stian','Stian synger allerede. Han har vist seg å kunne alle versene.',{sik:-5,led:1}]],'papir'],
 ['odd',[['odd','En hyggelig kar skulle «hente serverne». Jeg hjalp ham ut til bilen. Tunge greier!']],[['Be Odd løpe etter','Puh! Tok ham igjen i krysset. Her er serveren. Han sa jeg løp pent.',{nerv:-8,sik:2},{glad:1}],['Spør hvilke servere','De med lys på.',{sik:-8,nerv:-5}],['Takk Odd for innsatsen','Bare hyggelig! Han kommer tilbake etter resten i morgen.',{sik:-11,led:3}]]],
 ['preben',[['preben','Fort! Forklar Zero Trust på tolv ord. Jeg har styret på høyttaler!',{sjokk:1}]],[['«Ingen slipper inn bare fordi de ser hyggelige ut»','Styret klappet! En av dem gråt. Han ser ikke hyggelig ut.',{led:6,nerv:-6},{glad:1}],['«Vi stoler ikke på deg, Preben»','De … de lo. Veldig lenge. Hvorfor lo de?',{led:-8,sik:4},{sint:1}],['Lag skrapelyder til linja brytes','Hallo? HALLO? Typisk. Akkurat da jeg nesten forsto det.',{led:-3,nerv:-3}]],'telefon'],
 ['stian',[['stian','Alt er nede. Det er enten DNS, et utløpt sertifikat eller en mus. En ekte mus.']],[['Sjekk DNS','Det var DNS. Det er ALLTID DNS.',{nerv:-6,sik:3}],['Sjekk sertifikatet','Det gikk ut i 2019. Men det var DNS også.',{nerv:-8,sik:5}],['Finn musa','Hun heter Ping. Hun bor her nå. Alt er fortsatt nede.',{nerv:3,sik:-6,led:-3},{glad:1}]],'laptop'],
 ['solveig',[['solveig','Noen har hengt en QR-kode over kaffemaskinen. «Gratis vaffel». 22 stykker har skannet den.']],[['Riv den ned og varsle alle 22','To av dem spurte om de fortsatt får vaffel.',{sik:4,nerv:-8}],['Skann den selv','Og? Fikk du vaffel? … Hvorfor ringer telefonen din?',{sik:-8,nerv:-3}],['Stek ekte vafler til alle','Se der, ja! Nå er folk glade. Hackerne også.',{led:6,bud:-5,sik:-4}]],'telefon'],
 ['ragna',[['ragna','Døra til arkivet sto åpen i natt igjen. Jeg låste den.']],[['Takk henne, og gå gjennom adgangsloggen','Klokt. Det var Preben. Han lette etter fjernkontrollen.',{sik:4,nerv:-6}],['Takk henne og gå videre','Vær så god. Den er sikkert åpen i morgen også.',{sik:-4,nerv:1}],['Spør hvem som har nøkkel','Alle. Og nabobygget. Og en som heter Roy.',{sik:-3,nerv:-6}]]]
];
async function avbrudd(){const L=HENDELSER.map((h,i)=>i).filter(i=>!S.brukt.includes(i)&&NPC[HENDELSER[i][0]]&&!åpne().some(o=>o.hvem===HENDELSER[i][0])&&Math.hypot(NPC[HENDELSER[i][0]].x-spiller.x,NPC[HENDELSER[i][0]].y-spiller.y)>1);
  if(!L.length)return;const i=L[Math.random()*L.length|0];travel=true;$('act').hidden=true;nær=null;spiller.vei=null;S.hend++;S.brukt.push(i);
  try{Lyd.fx('pop');await scene(HENDELSER[i]);lagre();await sjekk()}catch(e){console.error(e)}finally{travel=false;hud()}}
const VARSEL=[
 ['led',20,['preben',[['preben','Dette er en skriftlig advarsel. Jeg skrev den selv. Derfor er den på en serviett.',{sint:1}],['deg','(Det står: «ADVASEL. Slutt med det der. Hilsen Sejf.»)'],['preben','Stillingen din er forresten lyst ut. Vi søker en som deg, bare billigere.',{sint:1}]],[['Søk på din egen stilling','Sterk søknad! Du er blant de to beste. Den andre er en hengelås.',{led:11,nerv:-5},{glad:1}],['Rett skrivefeilene i advarselen','Se DER, ja! Nøyaktighet! Det er sånt vi savner hos deg!',{led:8,nerv:-2},{glad:1}],['Be pent om en ny sjanse','Du får til fredag. Eller til jeg glemmer det.',{led:6,nerv:-7}]],'papir']],
 ['led',40,['preben',[['preben','Har du et øyeblikk? Gunn-Tove sier jeg skal være streng. Så nå er jeg streng.',{sint:1}],['preben','Vi er litt … skuffet? Er det ordet? Skuffet.',{sint:1}]],[['Vis ham hva dere har unngått så langt','Så det at ingenting skjer, er noe du GJØR? Det må du jo si!',{led:9,nerv:-4},{sjokk:1}],['Unnskyld deg masse','Flott. Jeg elsker unnskyldninger. Men det står fortsatt i mappa di.',{led:4,nerv:-7}],['Spør hva han er misfornøyd med','Helheten. Helheten er ikke helt … hel.',{led:-3,nerv:2},{sint:1}]]]],
 ['nerv',18,['hund',[['hund','Du. Vi må snakke sammen.'],['deg','(Hunden snakker. Hunden bruker ordet «vi».)',{sjokk:1}],['hund','Når sov du sist? Og hvorfor svarer du en hund?']],[['Klapp hunden og pust','Sånn, ja. Inn med nesa. Ut med logringen.',{nerv:15}],['Be om råd','Færre møter. Flere pinner.',{nerv:11,led:-2}],['Diskuter tilgangsstyring','Jeg har lesetilgang til alt. Det er nesa.',{nerv:7,sik:4}]]]],
 ['nerv',38,['lill',[['lill','Hei, du. HR-systemet sier at øyet ditt rykker.']],[['Ta imot fruktkurven','Så fint! Bananen er merket «konfidensiell».',{nerv:10},{glad:1}],['«Det går bra»','Da skriver jeg «det går bra» og setter to streker under.',{led:4,nerv:-4},{glad:1}],['Be om en faktisk fridag','En HEL? Du kan få fra 12 til 12.15.',{nerv:8,led:-5},{sjokk:1}]],'kurv']],
 ['sik',12,['stian',[['stian','Kundelista vår ligger til salgs på nettet. For 40 kroner. Med rabattkode.',{sjokk:1}]],[['Varsle kundene og steng hullet','Hullet er tettet. Kundene er sure, men de er våre sure kunder.',{sik:13,led:-5,nerv:-9}],['Kjøp den tilbake','Vi fikk den! De solgte to eksemplarer til mens vi betalte.',{sik:3,bud:-8,nerv:-3}],['Vent og se','Vi ventet. Vi så. Det var ikke fint.',{sik:-6,led:-3}]],'laptop']],
 ['sik',26,['stian',[['stian','Alle skjermene i salg viser en hodeskalle med slips. Kim-Andre har allerede booket møte med den.']],[['Rydd opp nå, sammen med Stian','Borte! Kim-Andre er lei seg. De hadde god tone.',{sik:9,nerv:-9}],['Be noen andre ta det','Hvem andre? Det er bare MEG!',{sik:-3,led:-3},{sjokk:1}],['Kall det en kampanje','Åh! Den fikk 900 likerklikk! Hvem laget den?',{led:5,sik:-5},{glad:1},'synne']],'laptop']],
 ['bud',0,['gunn',[['gunn','Du har brukt opp alt. Så jeg har solgt stolen din.']],[['Sitt på bøtta','Se der. Bøtta har bedre korsrygg enn stolen.',{nerv:-6,bud:6}],['Be om forskudd','Forskudd på hva? Suksess?',{bud:8,led:-6}],['Selg Prebens skrivebord','Det var modig. Han har ikke merket det ennå.',{bud:14,led:-8}]],'papir']]
];
async function sjekk(){if(!igang||S.dag===4&&S.gjort.includes('krise'))return;
  if(S.nerv<=0){if(S.flagg.kaffetap){S.flagg.kaffetap=0;await si('deg','(Du vibrerer. Bøtta vibrerer. Alt vibrerer.)',{sjokk:1});return tap('CISO vibrerte ut av bygget',`Etter kopp nummer ${S.kaffe} ble du sist sett på vei gjennom veggen i resepsjonen. Kaffemaskinen er satt i karantene. Kopper brukt: alle.`)}
    folk('gamle',spiller.x,spiller.y);const s=vei(spiller.x,spiller.y,(x,y)=>Math.hypot(x+.5-spiller.x,y+.5-spiller.y)>4.5);if(s?.length)[NPC.gamle.x,NPC.gamle.y]=s[s.length-1];await oppsøk('gamle');
    await si('gamle','Hei. Jeg kjenner det blikket. Bilen er varm, og det er plass på hytta.');await si('deg','(Du legger adgangskortet i bøtta. Bøtta nikker.)');delete NPC.gamle;
    return tap('CISO sett på hytta','Du la telefonen i kjøleskapet, tok på deg støvlene og gikk. Den forrige CISO-en hadde allerede satt på kaffe. Koffeinfri.')}
  if(S.led<=0){await oppsøk('preben');await si('preben','Nå er det nok. Du har sparken!',{sint:1});await si('preben','Eller vent. HR sier at jeg må si «omstrukturert».',{sint:1});await si('gunn','Bøtta får kontoret tilbake fra i dag. Den er rimeligere.');await si('deg','(Du tar med deg planten. Du hadde ikke plante. Nå har du plante.)');
    return tap('CISO «omstrukturert»','Ledelsen takker for innsatsen. Stillingen din er slått sammen med bøttekottet, og bøtta har fått utvidet ansvar.')}
  if(S.sik<=0){krise=true;Lyd.fx('alarm');await oppsøk('stian');await si('stian','Alt er ute. Kundene, lønningene, oppskriften på dingsen. Og dagboka til Preben.',{sjokk:1});await si('preben','Dagb… HVA?!',{sjokk:1});krise=false;
    return tap('Alt på avveie hos Dingsverk','Kundedatabasen, lønnslistene og oppskriften på dingsen ligger ute. Preben uttaler at «det er god markedsføring», bortsett fra side 14 i dagboka.')}
  for(const[k,g,h]of VARSEL){const id='v'+k+g+(k!=='bud'&&g<=20?'d'+S.dag:'');if(S[k]<=g&&!S.flagg[id]&&NPC[h[0]]){S.flagg[id]=1;if(g<40)S.flagg['v'+k+({led:40,nerv:38,sik:26}[k]||0)]=1;Lyd.fx('feil');await scene(h);lagre();return sjekk2()}}}
const sjekk2=()=>S.nerv<=0||S.led<=0||S.sik<=0?sjekk():undefined;
async function geirserver(){S.flagg.geirvenn=1;Lyd.fx('plukk');
  await si('stian','Vent. Du har alle ti passordene. Da kan du faktisk … logge inn.',{sjokk:1});
  await si('deg','(Du skriver «Geir2009». Skjermen lyser grønt. Det ligger én mappe her: «IKKE RØR».)');
  await si('deg','(Den inneholder en fungerende backup av hele Dingsverk. Fra i natt.)',{sjokk:1});
  await si('geir','Noen må jo gjøre det. Jeg har tatt den hver natt siden 2014. Dere sperret meg aldri.',{glad:1});
  await si('stian','Han bare … fortsatte?',{sjokk:1});
  const hadde=S.tiltak.backup;S.tiltak.backup=1;fx({sik:12,nerv:14,bud:hadde?15:0,poeng:350});toast(hadde?'Du sparte en backuptest':'Testet backup er på plass','pluss');lagre()}
function avisbilde(cv,L){const d=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;cv.width=W*d;cv.height=H*d;const c=cv.getContext('2d');c.scale(d,d);const bra=!L;c.fillStyle=bra?'#bcdad8':'#5f7d6a';c.fillRect(0,0,W,H);
  if(bra){for(let i=0;i<Math.ceil(W/70);i++){rr(c,i*74+6,14,58,H*.7,4,'#27404a');for(let r=0;r<6;r++)rr(c,i*74+12,24+r*20,46,12,2,'#38596a')}}else{for(let i=0;i<W/34;i++){c.beginPath();c.moveTo(i*36,H*.8);c.lineTo(i*36+20,H*.12+(i%3)*18);c.lineTo(i*36+40,H*.8);c.fillStyle=i%2?'#2f5a45':'#24483a';c.fill()}rr(c,W*.62,H*.36,W*.26,H*.45,2,'#7d3a2a');c.beginPath();c.moveTo(W*.58,H*.38);c.lineTo(W*.75,H*.1);c.lineTo(W*.92,H*.38);c.fillStyle='#33262a';c.fill();rr(c,W*.67,H*.5,W*.06,H*.14,1,'#ffe9a0')}
  c.fillStyle=bra?'#d6a062':'#4a6b45';c.fillRect(0,H*.78,W,H);const k=H/120;const P=bra?[['stian',.16,{glad:1}],['ragna',.33,{}],['deg',.5,{kopp:1,glad:1}],['preben',.67,{glad:1,tommel:1}],['bjarne',.84,{blunk:1}]]:[['gamle',.24,{glad:1}],['deg',.44,{kopp:1}]];P.forEach(([id,x,o])=>{c.save();c.translate(W*x,H*.97);c.scale(k,k);person(c,FOLK[id],o);c.restore()})}
async function tap(t,s){const w=vindu(`<div class="hode">Dingsposten</div><h2>${t}</h2><canvas></canvas><p style="margin-top:12px">${s}</p><button class="stor" id="om">Prøv dagen på nytt</button><button class="stor lys" id="nyu">Begynn en ny uke</button>`,'ark avis');avisbilde(q(w,'canvas'),1);Lyd.fx('feil');
  const v=await Promise.race([klikk(w,'#om').then(()=>1),klikk(w,'#nyu').then(()=>0)]);lukk();
  if(v&&S.start){const st=S.start;S=vask(JSON.parse(st))||NYSPILL();S.start=st;S.nerv=Math.max(S.nerv,35);S.led=Math.max(S.led,30);S.sik=Math.max(S.sik,30)}else S=NYSPILL();setTimeout(startDag,0)}
const topp=()=>{try{const T=JSON.parse(localStorage.getItem(TOPP));return Array.isArray(T)?T.filter(x=>x&&Number.isFinite(x.p)).slice(0,5).map(x=>({p:heltall(x.p,0,99999,0),t:tekstbit(x.t,60),n:tekstbit(x.n,18)})):[]}catch(e){return[]}};
async function slutt(){
  if(S.led<25)TX.sparket=1;else delete TX.sparket;
  const lp=S.lapper.length,sum=Math.round(S.poeng+S.sik*6+S.led*4+S.nerv*3+Math.min(100,S.bud)*2);
  const R=(TX.slutt||[[2850,'Sjefssikkerhetslegende','CISO reddet Dingsverk. Sjefen tar æren','Dingsverk ble angrepet kl. 15.57 på en fredag og var tilbake på beina før kaffen ble kald. «Vi gjorde ingenting», sier konsernsjefen stolt, og har for én gangs skyld rett.'],[2200,'CISO med rak rygg','Hacket av nevø, reddet av rutiner','Det gikk faktisk ganske bra. Ledelsen er usikker på hva som skjedde, men har bestilt kake.'],[1500,'Akseptert restrisiko','Dingsverk halter videre','Halve bedriften er oppe. Den andre halvparten var egentlig aldri nede. Den var bare Bjarne.'],[0,'Offentlig syndebukk','Kaffemaskinen tok alt','Ledelsen har satt ned et utvalg som skal finne ut hva en CISO er. Du er invitert til å lede det.']]).find(r=>sum>=r[0]).slice();if(TX.sparket){R[2]='CISO reddet det som kunne reddes. Fikk sparken';R[3]='Ledelsen mener CISO-en «skapte dårlig stemning ved å ha rett». Stillingen er lyst ut. Søknadsfristen var i går.'}if(S.flagg.geirvenn)R[1]+=' og Geirs arvtaker';
  let T=topp();T.push({p:sum,t:R[1],n:navn()});T.sort((a,b)=>b.p-a.p);T=T.slice(0,5);try{localStorage.setItem(TOPP,JSON.stringify(T));localStorage.removeItem(KEY)}catch(e){}
  const w=vindu(`<div class="hode">Dingsposten</div><h2>${R[2]}</h2><canvas></canvas><p class="liten" style="margin:4px 0 0">Fra venstre: Stian, Ragna, CISO ${esc(navn())}, konsernsjefen og Bjarne (blunket).</p><p style="margin-top:12px">${R[3]}</p><ul><li><span>Avvik i revisjonen</span><b>${S.flagg.avvik??0} av 7</b></li><li><span>Tiltak på plass</span><b>${Object.keys(S.tiltak).length} av ${TILTAK.length}</b></li><li><span>Rosa svar til kunden</span><b>${S.flagg.logn??0}</b></li><li><span>Passordlapper funnet</span><b>${lp} av ${LAPPER.length}</b></li>${S.flagg.kildekode?'<li><span>Fant passordet i kildekoden</span><b>Ja (det gjorde alle)</b></li>':''}<li><span>Klapp på hunden</span><b>${S.klapp}</b></li></ul><div class="sum">${sum} poeng</div><p style="text-align:center"><b>${R[1]}</b>${T[0].p===sum?'<br>Ny toppscore':''}</p><button class="stor" id="ig">Ta en uke til</button><button class="stor lys" id="ko">Utfordre en kollega</button>`,'ark avis');
  avisbilde(q(w,'canvas'));Lyd.fx('bra');
  q(w,'#ko').onclick=async e=>{try{await navigator.clipboard.writeText(`Jeg fikk ${sum} poeng som CISO i Dingsverk AS og endte som «${R[1]}» med ${S.flagg.avvik??0} avvik. ${Object.keys(S.tiltak).length} av 7 tiltak på plass, resten er akseptert risiko. Klarer du en uke uten å bli hacket av ${tx('tak','en kaffemaskin')}?`);e.target.textContent='Kopiert. Lim inn sammen med lenken'}catch(_){e.target.textContent='Fikk ikke kopiert'}};
  await klikk(w,'#ig');lukk();igang=false;tittel();
}

/* Oppstart */
function tittel(){$('title').hidden=false;$('hud').hidden=true;$('act').hidden=true;igang=false;const l=hentLagret();$('fortsett').hidden=!l;if(l)$('fortsett').textContent=`Fortsett ${(SPRAK==='en'?DAGER[l.dag].navn:DAGER[l.dag].navn.toLowerCase())}`;const T=topp();$('topp').textContent=T.length?`Toppscore: ${T[0].p}${T[0].n?' ('+T[0].n+')':''}, ${T[0].t}`:''}
function inn(){Lyd.start();$('title').hidden=true;$('hud').hidden=false;igang=true;hud()}
/* Adgangskortet: lag din egen CISO */
const KVALG={hud:[0,1,2,3,4],har:{d:['lang','bob','hestehale','bolle','krøll','fletter','hijab','kort'],m:['kort','slikk','krøll','skalle','lang','bolle']},hf:['#5b3a26','#1c1512','#d9b56a','#b0532a','#b9b6bd','#e0568a','#2f7f86'],sk:['#e4382d','#27408f','#1d8a5b','#f59b2f','#7b4fd0','#1d1a22','#f3efe6'],briller:[0,1],ekstra:[1,0]};
const KORT='akseptert-risiko-kort';let kort={n:'',kj:Math.random()<.5?'d':'m',hud:0,har:0,hf:0,sk:0,briller:0,ekstra:0};
try{const l=JSON.parse(localStorage.getItem(KORT));if(l&&typeof l==='object'){kort.n=tekstbit(l.n,18);kort.kj=l.kj==='d'?'d':'m';for(const k of['hud','har','hf','sk','briller','ekstra'])kort[k]=heltall(l[k],0,99,0)}}catch(e){}
const navn=()=>kort.n||'Ny CISO';
const kvalg=k=>k==='har'?KVALG.har[kort.kj]:KVALG[k];
function brukKort(){const g=k=>{const v=kvalg(k);return v[kort[k]%v.length]},d=kort.kj==='d';Object.assign(FOLK.deg,{dame:d,hud:g('hud'),har:g('har'),hf:g('hf'),sk:g('sk'),briller:g('briller'),skjegg:!d&&g('ekstra')?g('hf'):0,perler:d&&g('ekstra'),ton:d?290:165,navn:kort.n||'Du'});if(JUL)FOLK.deg.nisse=1}
brukKort();
async function adgangskort(){const N={hud:'Hud',har:'Frisyre',hf:'Hårfarge',sk:'Klær',briller:'Briller',ekstra:''};
  const w=vindu(`<h2>Hvem er du?</h2><div class="to kj"><button data-kj="d">Dame</button><button data-kj="m">Mann</button></div><div class="idk"><canvas width="260" height="300"></canvas><div><label for="kn">Navn</label><input id="kn" maxlength="18" autocomplete="off" placeholder="Ny CISO"><p class="liten">CISO, Dingsverk AS<br>Tilgang: alt (dessverre)</p></div></div><div class="kv">${Object.entries(N).map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('')}</div><button class="stor lys" id="tf">Overrask meg</button><button class="stor" id="kk">Møt på jobb</button>`);
  const cv=q(w,'canvas'),t=()=>{if(!cv.isConnected)return;const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.fillStyle=JUL?'#a9cbb8':'#7fc4bf';c.fillRect(0,0,260,300);c.translate(130,372);c.scale(3.5,3.5);person(c,FOLK.deg,{skygge:0,blunk:performance.now()%3500<130,glad:1});requestAnimationFrame(t)};t();
  const i=q(w,'#kn');i.value=kort.n;i.oninput=()=>{kort.n=i.value.trim();brukKort()};i.onkeydown=e=>{if(e.key==='Enter')i.blur()};
  w.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;kort[k]=(kort[k]+1)%kvalg(k).length;Lyd.fx('klikk');brukKort()});
  const kj=()=>{w.querySelectorAll('[data-kj]').forEach(b=>{b.classList.toggle('pa',b.dataset.kj===kort.kj);b.setAttribute('aria-pressed',b.dataset.kj===kort.kj)});q(w,'[data-k="ekstra"]').textContent=kort.kj==='d'?'Øredobber':'Skjegg';brukKort()};kj();
  w.querySelectorAll('[data-kj]').forEach(b=>b.onclick=()=>{kort.kj=b.dataset.kj;kort.har=0;kj();babl('deg','hei hallo')});
  q(w,'#tf').onclick=()=>{for(const k in KVALG)kort[k]=Math.random()*kvalg(k).length|0;Lyd.fx('plukk');brukKort()};
  await klikk(w,'#kk');try{localStorage.setItem(KORT,JSON.stringify(kort))}catch(e){}for(const k in taster)delete taster[k];lukk()}
$('ny').onclick=async()=>{Lyd.start();await adgangskort();S=NYSPILL();inn();startDag()};
function fortsett(l){l=vask(l);if(!l)return tittel();S=l;inn();if(S.dag===0&&!S.flagg.intro&&!S.gjort.length){S=NYSPILL();return startDag()}settOpp();const p=S.pos&&kan(...S.pos)?S.pos:[4.5,28.6];Object.assign(spiller,{x:p[0],y:p[1],vei:null,mål:null,skript:null});kam.x=p[0];kam.y=spiller.y;travel=false}
$('fortsett').onclick=()=>{const l=hentLagret();if(l)fortsett(l)};
const IKON=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="#1d1a22" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const lydikon=()=>$('lyd').innerHTML=IKON('<path d="M4 9v6h4l5 4V5L8 9z" fill="#1d1a22"/>'+(Lyd.pa?'<path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>':'<path d="M17 9l5 6M22 9l-5 6"/>'));
$('lyd').onclick=()=>{Lyd.bytt();lydikon()};$('meny').innerHTML=IKON('<path d="M4 6h16M4 12h16M4 18h16"/>');
$('meny').onclick=async()=>{if(travel||misjon||!ov.hidden)return;travel=true;const w=vindu(`<h2>Pause</h2><p>Trykk for å gå, eller dra fingeren for å styre. Tastatur: piltaster eller WASD, og mellomrom for å bruke ting. Spillet lagres etter hvert oppdrag.</p><p>Poeng så langt: <b>${S.poeng}</b>. Passordlapper: <b>${S.lapper.length} av ${LAPPER.length}</b>.</p><button class="stor" id="a">Tilbake til kaoset</button><button class="stor lys" id="b">Til forsiden</button>`);q(w,'h2').append(flaggknapp(lagre));const v=await Promise.race([klikk(w,'#a').then(()=>0),klikk(w,'#b').then(()=>1)]);lukk();travel=false;if(v){lagre();tittel()}};
