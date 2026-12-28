// Julevarianten: samme bygg og samme minispill, ny historie. Lastes etter historie.js
Object.assign(FOLK.preben,{sk:'#c8261f',slips:'#ffd23f',nisse:1});
for(const id of['stian','odd','kim','synne','bjarne'])FOLK[id].nisse=1;
Object.assign(FOLK.torfinn,{slips:'#c8261f'});
FOLK.nisse={navn:'En nisse',hud:4,har:'lue',hf:'#fff',sk:'#c8261f',bu:'#8f1b16',skjegg:'#ffffff',stort:1,ton:130};
FOLK.lucia={navn:'Luciatoget',hud:4,har:'lang',hf:'#e8c767',sk:'#ffffff',bu:'#f0f0f0',krone:1,ton:380};

const navneliste=['Nisse2026!','preben / preben (jul)','RibbeEllerPinnekjøtt?','admin / admin','GodJul123 (nytt: GodJul124)','Alarmkode: 2412. Hemmelig!','Samme som i fjor','Gløgg4Ever','Geir2009 (IKKE BYTT)','Rudolf-er-tatt'];
LAPPER.forEach((l,i)=>l[2]=navneliste[i]);LAPPER[9][2]='Reinsdyr9';

MAILER=[
 ['Konsernsjef Preben','preben.rask.nissen@gratismail.biz','Er du ledig?','Hei. Er i julemøte. Trenger 20 gavekort til de ansatte innen kl. 11. Skrap av kodene og send bilde. Det er en overraskelse, så ikke si det til noen.',1,'Riktig avsender ville brukt jobbadressen. Og han gir ikke gaver. Han gir «opplevelser».'],
 ['Preben Rask','preben.rask@dingsverk.local','JULEBORD-BILDER!!! KLIKK FØR DE SLETTES!!!!','hei klikk her og logg inn MED EN GANG. gunn-tove danser på bordet på nr 47. intranett/julebord. mvh nissen (preben)',0,'Dessverre ekte. Både avsenderen og bilde nr. 47.'],
 ['Pakkeservice Nord','info@julepakke-gebyr.top','Julepakken din sitter fast i pipa','Betal 29 kr for å frigi pakken før julaften. Pakken inneholder: JULEPAKKE.',1,'29 kroner er aldri 29 kroner. Heller ikke i desember.'],
 ['Lill-Mette i HR','lill.mette@dingsverk.local','Obligatorisk julekos (94 min)','Kurset «Trygg i trivselen» må fullføres før jul. Kosen kan ikke spoles eller pauses. Fravær registreres.',0,'Ekte. Beklager på det sterkeste.'],
 ['IT-Suport','hjelp@dlngsverk.local','Julepassord','Alle må bytte til julepassord innen midnatt. Skriv gammelt passord, nytt passord og et ønske til nissen.',1,'Se på domenet: dlngsverk med liten L. Ønsket ditt er uansett umulig: ro.'],
 ['Solveig i kantina','solveig@dingsverk.local','Julelunsj torsdag','Ribbe, pinnekjøtt og én vegetarisk potet. Meld fra om allergier. «Allergisk mot kolleger» telte ikke i fjor heller.',0,'Ekte. Åpningsrate: 100 prosent.'],
 ['Dingsverk Julelotteri','nissen@dingsverk-julelotteri.biz','DU HAR VUNNET EN SPARKSTØTTING!!','Logg inn med jobbpassordet for å hente premien. Bare 3 minutter igjen!',1,'Riktig å rapportere. Det var Synne igjen. 41 kolleger har logget inn. Fremgang siden sist: nei.'],
 ['Fakturaavdelingen','faktura@dingsverk.local.juleoppgjor.ru.com','Nytt kontonummer før ferien','Leverandøren har flyttet til en varm øy og byttet bank. Må betales i dag, alle er jo på vei hjem.',1,'Domenet slutter på ru.com. Hastverk rett før ferien er svindlernes høytid.']
];
POPP=['Du er nisse nr. 1 000 000! Igjen!','Gratis snø på skrivebordet! (Er virus.)','Enslige ribber i nærheten av deg','Vil du spille «Bjelleklang»? [Ja] [Også ja]','Bestemor hater ham! Regnskapsfører fant ett triks med svor','Din digitale julekalender har 9 999 luker','Send dette til ti venner, ellers blir det regn på julaften','Nissen har sett søkehistorikken din','Installer snøfnugg-markør? Den er tung'];
BESOK=[
 ['bjarne','«Jeg jobber her. I dag har jeg med kakemenn.»','Adgangskort: Bjarne Bilag. Bildet stemmer. Kortet er laminert tre ganger.',1,'Bjarne slipper inn. Kakemennene består også kontrollen.'],
 ['nisse','«Ho ho ho! Jeg pleier å ta pipa.»','Ingen kort. Stor sekk. «Noen snille CISO-er her?»',0,'Rødt antrekk er ikke et adgangskort. Du noterer «usikret pipe» som nytt avvik.'],
 ['preben','«Vet du ikke hvem jeg er? Jeg er jo NISSEN!»','Ingen kort. «Det ligger i båten. I sekken. I båten.»',0,'Regelen gjelder alle nisser. Han fikk besøkslapp og skrev «HO HO» under formål.',{led:-3}],
 ['berit','«God jul! Jeg kommer med julekurv.»','Berit Bolt, Bolt & Mutter. Står på besøkslista. Viser legitimasjon. Kurven er innenfor gavepolicyen.',1,'Forbilledlig. Og det var marsipan.'],
 ['lucia','«Svart senker natten seg … kan du holde døra?»','Tolv personer i hvitt. Ett adgangskort. Levende lys.',0,'Tolv inn på ett kort er tailgating i verdensklasse. De sang ute. Det var fint, det også.'],
 ['konsulent','«Kjell. Fra julebelysningen.»','Kort utstedt av «Dingsvrek AS». Tusj på bildet. Lyslenka hans har nettverksport.',0,'Ingen lyslenke trenger tilgang til domenekontrolleren.'],
 ['hund','«Voff.»','Adgangskort: Brannmur, kontorhund. Bildet stemmer, bortsett fra geviret. Gyldig ut året.',1,'Fortsatt eneste ansatte som alltid bærer kortet synlig.'],
 ['gamle','«Jeg har med juletre fra hytta. Selvhogd.»','Den forrige CISO-en. Kortet er sperret, slik det skal være. Står på dagens besøksliste.',1,'Riktig! På lista, og med besøkslapp. Treet er skjevt og full av livsvisdom.']
];
SKJEMA=()=>[
 ['17. Har dere en sikkerhetspolicy som er godkjent av ledelsen?',0,'Stian: «Ja, Preben signerte. Han trodde det var et julekort, men signert er signert.»'],
 ['24. Behandler dere lister over snille og slemme barn uten behandlingsgrunnlag?',3,'Det er kunden sin egen utfordring. De sender hilsen fra personvernombudet sitt, en alv.'],
 ['58. Tas det sikkerhetskopi av alle kritiske systemer?',0,'Stian: «Hver natt. Grønn hake og alt.»'],
 ['59. Er gjenoppretting fra sikkerhetskopi testet det siste året?',S.tiltak.backup?0:2,S.tiltak.backup?'Stian: «Ja! Vi fikk tilbake hele julebordet 2019! Dessverre!»':'Stian teller kakemenn. Høyt.'],
 ['88. Er det bemanning som følger med på alarmer i romjula?',S.tiltak.logg?0:2,S.tiltak.logg?'Stian: «Ja! Et ekte menneske! Med kjeks!»':'Stian: «Alarmene går til Geir. Geir sluttet i 2014.»'],
 ['104. Brukes flerfaktorautentisering for alle brukere?',S.tiltak.mfa&&!S.flagg.unntak?0:1,S.tiltak.mfa&&!S.flagg.unntak?'Stian: «Alle. Til og med Preben. Jeg har bildebevis.»':'Stian: «Alle unntatt ledelsen, Bjarne og dem som ga meg konfekt.»'],
 ['188. Er alle produksjonssystemer på en støttet programvareversjon?',2,'Fra arkivet høres oppstartslyden til Windows XP. Den ligner litt på en julesang.'],
 ['203. Er skorsteinen sikret med to-faktor?',3,'Kunden har én adgangsmetode og er veldig opptatt av den.'],
 ['246. Finnes det en beredskapsplan for cyberhendelser?',S.tiltak.ovelse?0:1,S.tiltak.ovelse?'Solveig: «Ja, vi øvde. Med pepperkaker. Jeg er innsatsleder.»':'Det finnes en perm. Den inneholder én post-it: «ring Geir». Og et julekort fra Geir.'],
 ['412. Kan dere levere på julaften, til alle, samtidig, på én natt?',2,'Kim-Andre har allerede lovet det. To ganger.']
];
BRUKERE=[['geir','Sluttet i 2014. Sist pålogget: i dag kl. 06.12, fra en strand',1],['bjarne.bilag','Regnskap. Tilgang til regnskap',0],['nissen_admin','Domeneadministrator. Pålogget én natt i året, fra alle land samtidig',1],['brannmur.hund','Adgangskort til bygget. Ingen systemer',0],['julebord2017','Fellesbruker med firmakort. Fortsatt aktiv',1],['solveig.kantina','Kantine. Bestiller ribbe',0],['juletre_lobby','Et juletre. Medlem av «Øverste ledelse»',1],['preben.rask2','Til iPad-en. Uten passord, «det maste sånn»',1],['stian.it','Hele IT-avdelingen. Trenger dette',0],['sommervikar2016','Kan godkjenne julebonus',1]];
TALE=[['Jula handler om ',['synergi'],'. Mellom ribbe og surkål.'],['Jeg spurte ',['KI'],' om å skrive denne talen. Den nektet.'],['Backup er som julestemning. Man merker det først når den er borte.',[],''],['Reinsdyr var først ute ',['i skyen'],'. Tenk på det.'],['Vi er alle på en ',['reise'],'. Min går til Maldivene i kveld.'],['Gunn-Tove har regnet på julegavene. Det ble et kort.',[],''],['La oss plukke de ',['lavthengende kulene'],' på treet først.'],['Dingsverk skal være ',['varm'],', selv om vi skrur av varmen i romjula.'],['Det er ',['tradisjon'],' at noe går galt fredag før jul.'],['Kan ikke CISO-en bare være på vakt? CISO-er har jo ikke familie, bare varsler.',[],''],['Kulturen må være ',['robust'],' som en hardbrent krumkake.'],['Årets gave er ',['bærekraftig'],'. Den finnes ikke.']];
TILTAK=[['backup','Test av backup før ferien',15,'Vi gjenoppretter faktisk noe. Bare for å se.'],['ovelse','Beredskapsøvelse med pepperkaker',10,'Alle vet hvem som gjør hva, også når halve bedriften er på hytta.'],['mfa','Flerfaktor for alle nisser',20,'Alle. Også ham med gullsnor på lua.'],['segment','Egen nettsone til XP-maskinen',25,'XP-maskinen får feire i fred.'],['logg','Vakt som leser loggene i romjula',25,'Et ekte menneske. Med kjeks.'],['konsulent','Ekstern konsulent',40,'84 lysbilder med snøfnugg. Konklusjon: dere bør ansette en CISO.'],['kvante','KI-drevet julestjerne',55,'Blinker rødt og grønt. Ledelsen er rørt til tårer.']];
SMÅPRAT=[['bjarne','Er nettet nede, eller er det jul?'],['bjarne','Den sa jeg hadde vunnet en ribbe.'],['bjarne','Jeg åpnet luke 24. Hele.'],['synne','Snø! Vi må poste snøen!'],['synne','Kan juletreet få egen konto?'],['kim','JA! Vi leverer julaften!'],['kim','God jul! Signer her.'],['lill','Kosen er obligatorisk!'],['lill','Husk ønskelista. Maks 50 kroner.'],['stian','Det er DNS. Også i jula.'],['stian','Hvem legger passord i kildekoden?!'],['stian','Hvem koblet lyslenka i svitsjen?'],['odd','Bare gå inn, nisse.'],['solveig','Hvem tok marsipangrisen?'],['ragna','Noen har skrevet passordet på et julekort.'],['ragna','Lås skjermen før gløggen.'],['preben','Ho ho! Er det riktig antall ho?'],['preben','Jula må skaleres.'],['gunn','Hva koster det å la være å feire?'],['hund','Voff.'],['hund','(Geviret klør.)']];
PRAT={
 preben:[['Jeg er nissen i år. Det sparte oss for én innleid nisse og én innleid konsernsjef.'],['Hackere tar vel også ferie? De har jo barn. Tror jeg.'],['Kan vi pakke inn brannmuren? Som en gest?'],['Velkommen til juletalen! Vi tok den ute. Det er mer autentisk, og vi glemte nøklene.'],['Jeg flyr til Maldivene kl. 18. Hvis noe skjer, er jeg med dere i ånden.']],
 gunn:[['Julegavebudsjettet er sikkerhetsbudsjettet. Eller omvendt. Det er uansett 200 kroner.'],['Lua? Nei. Den koster 39 kroner.'],['Romjulsvakt koster dobbelt. Kan angrepene komme i januar?'],['Vi fikk snøen gratis. Endelig noe som er gratis.'],['Koster et avvik mer på lille julaften?']],
 stian:[['Jeg har kodefrys fra i dag. Preben trodde det betydde at serverne skulle stå ute.'],['Noen har koblet 400 julelys i serverrommet. De har bedre oppetid enn oss.'],['Jeg ønsker meg en kollega. Det har jeg ønsket meg siden 2014.'],['Det er stille. Altfor stille. Som før ribba smeller.'],['Hvis noe skjer kl. 15.57 på lille julaften, flytter jeg inn hos nissen.']],
 bjarne:[['Jeg lastet ned en julekalender. Alle lukene åpnet seg samtidig, og så sluttet musa å virke.'],['PC-en min synger. Er det deg?'],['Jeg fikk en liten pakke i gangen! Med ledning i!'],['Jeg har laget kakemenn av hele ledergruppa. Preben sprakk i ovnen.'],['Jeg har pusset skjermen til revisor. Og bakt den inn i gavepapir.']],
 synne:[['Hashtag for sikkerhet i jula? #TryggISvor?'],['Jeg lot en KI skrive julekort til alle kundene. Den fant på minner de hadde sammen.'],['Kan juletreet ha strømmekonto? Det har 12 følgere.'],['Lucia trakk seg. Kan du ta det? Du har jo allerede poser under øynene.'],['Skal vi pynte sertifikatet med glitter?']],
 kim:[['Jeg har solgt 40 000 dingser til Nordpolen. Levering julaften. Hva kan gå galt?'],['Kunden spurte om vi har kontroll på leverandørkjeden. Jeg sa «ho ho».'],['Nissen forhandler hardt. Han vet når du sover.'],['Snøen selger seg selv. Bokstavelig talt. Jeg har solgt snøen.'],['Kan sertifikatet pakkes inn?']],
 lill:[['Trivselen går ned i desember, så vi har gjort den obligatorisk.'],['Den som slutter i jula, får gave OG beholder tilgangen. Det er jo jul.'],['Hvordan har du det, på en skala fra 1 til marsipan?'],['Alle ute i snøen? Da fører jeg det som friluftsliv.'],['Jeg la «pust» i kalenderen din for tredje gang. Den ble flyttet til januar.']],
 odd:[['Jeg har telt elleve nisser inn og ni ut. Regnestykket plager meg.'],['En nisse uten kort er bare en mann i rødt. Det lærte jeg i går.'],['Kameraene viser bare snø. Jeg har slått dem av og på. Fortsatt snø.'],['De gikk ut for å høre en tale. Frivillig.'],['Jeg hviler bare øynene. De har julebord i kveld.']],
 solveig:[['Du ser sliten ut. Her, en lussekatt. Den er klassifisert som fortrolig.'],['Marsipangrisen er stjålet. Jeg mistenker en innsidetrussel.'],['Gløggmaskinen er på nett nå. Den har fått flere venner enn meg.'],['Ribba er segmentert. Det er mer enn man kan si om nettverket.'],['Revisoren tok tre lussekatter. Det er et mønster.']],
 ragna:[['Et råd? Test backupen før jul. Ingen svarer på telefonen i romjula.'],['Angrepene kommer når alle har dratt. Skaff noen som faktisk sitter der og ser på.'],['Vær ærlig mot Nordpolen. De vet jo uansett om du har vært snill.'],['Pepperkakeøvelsen er billigst. Folk kommer for kakene og går med en plan.'],['Geir var en fin fyr. Fikk aldri julekurven sin. Det glemmer man ikke.']]
};

Object.assign(REPLIKK,{
 "Forby all KI, også neste jul":"Nei! All KI er forbudt. Også neste jul.",
 "Spør hvor dere selv havnet på lista":"Hvor havnet vi selv på lista?",
 "Send julekort til alle om at e-posten er nede":"Send julekort til alle om at e-posten er nede.",
 "Send den i kveld, med kort fra alle":"Vi sender den i kveld, med kort fra alle sammen.",
 "Be om en kvittering for nøklene først":"Du skal få den. Men først trenger jeg kvittering for nøklene.",
 "«Gjett»":"Gjett, da!"
});
Object.assign(TX,{
 fil:'Julekalender_luke_1-24.exe',uleste:'6 124',
 pros:[['explorer.exe','4 %'],['excel.exe (julebudsjett)','11 %'],['n1sse.exe','31 %',1],['nisse.exe (skjermsparer)','2 %'],['kabal.exe (julekabal)','9 %'],['ikke_virus_julehilsen.exe','22 %',1],['møter.exe (julekos)','97 %',2],['gratis_snø.exe','18 %',1]],
 frys:'<p class="liten">Siste vindu før kodefrysen. Odd har allerede båret én server ut i snøen.</p>',srv:'JULETRE',
 liste:'Berit Bolt og den forrige CISO-en',odd:'Han pleier å slippe inn alle som sier «ho».',
 skjemat:'412 spørsmål fra Nordpolen',skjemai:'<p>Nordpolen Logistikk vil vite om dere er sikre før de legger 40 000 dingser i strømpene. Fristen var i går. Leveringen er julaften.</p>',skjemah:'Supplier Security Questionnaire (Ho Ho)',skjemaf:'Nordpolen Logistikk AS, versjon 24.12.',
 aerlig:'Ærlig hele veien. Kunden svarte: «Vi visste det jo allerede, men det er hyggelig når folk sier det selv.» Du er flyttet til snill-lista.',
 risiko:[['Ingen på vakt i romjula',4,0,0,4],['Ingen testet backup',3,1,1,4],['Julelys på fabrikknettet',4,2,0,3],['Preben sitt passord',3,0,1,3],['Kantina går tom for ribbe',0,4,4,0]],rom:'Ribbe derimot. Ribbe er kritisk.',rom2:'ribbe',
 bingot:'Juletalen',tale:'juletalen «Varme i en krevende tid»',bingoh:'Varme i en krevende tid',bingos:'Alle klappet for å holde varmen.',bingo:['synergi','KI','i skyen','reise','lavthengende kulene','varm','tradisjon','robust','bærekraftig'],
 snill:'<p class="liten">Lill-Mette kaller det «snill- og slemlista». Det er i praksis samme øvelse.</p>',tiltak:'Ønskelista',tak:'et juletre',
 usb:'Innhold: en minnepinne med «Bjelleklang» og filen «helt_ufarlig_nisse.exe». Testen var bestilt av Preben. Han trodde han hadde bestilt julegaver.',
 traktor:'Traktoren har julelys og programvare fra i år. Den er vårt mest oppdaterte system.',
 runde:[[3.6,20.6,'Vekk Odd','Odd sover på vakt',()=>NPC.odd.uttrykk=null],[13,18.6,'Fjern julekortet med passordet til Bjarne','Passord i et julekort'],[12.5,12.6,'Tøm skriveren for ønskelister','Ledelsens ønskelister i skriveren'],[17,8.5,'Visk «Nisse2026!» av tavla','Passord på tavla i styrerommet'],[29.5,9.5,'Koble julelysene fra serverrommet','Julelys i kjernesvitsjen'],[33,17.6,'Bytt admin/admin på gløggmaskinen','Gløggmaskin med standardpassord'],[38.4,18.6,'Følg den ukjente nissen ut','Ukjent nisse i arkivet',()=>{NPC.stige.borte=true}]],
 slutt:[[2850,'Julens sikkerhetsstjerne','CISO reddet jula. Sjefen tar æren','Dingsverk ble angrepet kl. 15.57 på lille julaften og var oppe igjen før gløggen ble kald. Konsernsjefen fulgte dramaet fra flyplassen og kaller det «en gave til oss alle».'],[2200,'Snill CISO','Hacket før jul, hjemme til ribba','Det gikk faktisk ganske bra. Ledelsen er usikker på hva som skjedde, men CISO-en får julekurv.'],[1500,'Akseptert julerisiko','Dingsverk halter inn i jula','Halve bedriften er oppe. Den andre halvparten er på hytta og har ikke merket noe.'],[0,'På slemlista','Alle dingsene ble kull','Ledelsen har satt ned et utvalg som møtes i romjula. Du er utvalget.']],
 ramme1:'(Preben peker på en gullramme med glitter. Det står «CISO» på den.)',ramme2:'Det der er et diplom fra pepperkakekonkurransen.',ramme3:'Nei, du er jo adventslåsen.'
});

DAGER=[
{navn:'Mandag',under:'Siste uke før jul. Det er 14 nisser i bygget. Bare tolv av dem jobber her.',morgen:{async kjør(){
  await si('preben','Ho ho! Der er du jo! Vår kjære … nei, ikke si det!',{glad:1,tommel:1});
  const v=await velg('preben','Fire bokstaver. Du har rukket å bli her helt til jul, og jeg har det på tunga.',['«CISO»','«Den som får skylda»','«Gjett»']);
  await si('preben',['Nei, det var ikke det. Men det ligner.','Ja, den! Men det var noe finere på engelsk.','Juletre? Nei. Reinsdyr? Nei.'][v],{glad:1});
  await si('preben','Odd! Her er ansvarlig for julebelysningen!',{glad:1});
  await si('odd','Endelig! Lenka i tredje blinker i utakt.');
  await si('preben','Målet er enkelt: null hendelser, null overtid og null julebonus. Og så har vi solgt 40 000 dingser til Nordpolen.',{glad:1});
  const u=await velg('preben','Har du kontroll på sikkerheten i ferien?',['«Hvem er på vakt i romjula?»','«Nei»','«Definer kontroll»']);
  await si('preben',['Vakt? I romjula? Hackere har vel også svigerforeldre!','Haha! Det er derfor jeg liker deg. Vent, mente du det?','Kontroll er når noen andre har ansvaret. Altså deg!'][u],{glad:1,tommel:1});
  await hjelp()}},oppdrag:[
  {id:'mail',tekst:'Rydd julepost på kontoret ditt',hvem:'pc',kjør:mailspill},
  {id:'virus',tekst:'Bjarne sin julekalender synger',hvem:'bjarne',async kjør(){await si('bjarne','Jeg åpnet luke 1. Så åpnet den luke 2 til 24 selv. Og nå åpner den regnskapet.',{sjokk:1});const v=await velg('bjarne','Den spiller «Bjelleklang» baklengs. Er det normalt?',['Helt normalt, Bjarne','Hvor lastet du den ned?']);if(v)await si('bjarne','Fra gratis-julekalender-helt-trygg.biz. Det sto jo «helt trygg».');await virusspill()}},
  {id:'stian',tekst:'Se på ønskelista med Stian i IT',hvem:'stian',async kjør(){await si('stian','God jul. Jeg er fortsatt hele IT-avdelingen, men nå med lue.');await si('stian','Her er ønskelista. Tenk på hva du vil ha på plass når alle har dratt og det bare er oss og ribba igjen.');await si('stian','Du har ikke råd til alt. Det har ingen. Det er derfor det heter ønskeliste. Kom tilbake når du vil.');await butikk()}}],
  kveld:'Du sovnet foran «Tre sårbarheter til Askepott».'},
{navn:'Tirsdag',under:'Siste patchetirsdag før kodefrysen. Odd har satt en server ut i snøen, for sikkerhets skyld.',morgen:{gjest:'gunn',async kjør(){
  await si('preben','Gunn-Tove! Her er '+navn()+', som vet hvem som har vært slemme på nettet!',{glad:1});
  await si('gunn','Finnes det en liste? Kan den trekkes fra i julebonusen?');
  await si('deg','Jeg er altså CISO.');
  await si('preben','Nettopp. Det var jo det jeg sa. Ho ho.',{glad:1,tommel:1})}},oppdrag:[
  {id:'patch',tekst:'Patch serverne før kodefrysen',hvem:'server',async kjør(){await si('stian','32 kritiske sårbarheter. En av dem er juletreet i lobbyen. Det kjører Linux. Klar?');await patchespill()}},
  {id:'port',tekst:'Avløs Odd i resepsjonen',hvem:'odd',async kjør(){await si('odd','Kan du ta porten? Jeg har drukket all gløggen de ville teste på meg. Sju nisser i dag, og jeg kjenner bare fire.');await portspill()}},
  {id:'ki',tekst:'Synne har sendt julekort med KI',hvem:'synne',async kjør(){await si('synne','Hei! Jeg lastet opp hele kundedatabasen, så KI-en kunne skrive personlige julekort! 9 000 stykker!',{glad:1});
     const v=await velg('synne','Tjenesten heter NisseSluk. Den har også sortert kundene i snille og slemme! Skal jeg sende lista?',['Forby all KI, også neste jul','Få dataene slettet, og finn et godkjent verktøy sammen med henne','Spør hvor dere selv havnet på lista']);
     if(v===0){await si('synne','Greit. (Hun åpner NisseSluk på mobilen under pulten.)');fx({sik:-2,led:-4,nerv:-4,poeng:30})}
     else if(v===1){await si('synne','Så jeg får LOV? Bare ikke i en tjeneste som eies av en snømann i et skatteparadis? Deal!',{glad:1});await si('deg','Avtale, sletting, vurdering og et verktøy vi har kontroll på. Kjedelig. Vakkert.');fx({sik:8,led:4,nerv:-3,poeng:100})}
     else{await si('synne','Du er «slem, men sliten». Preben er «ukjent bruker».');await si('deg','Urovekkende presist. Slett alt, er du snill.');fx({sik:2,nerv:3,poeng:55})}}}],
  kveld:'Preben sendte e-post kl. 23.48: «Hvis vi fryser koden, må vi da tine den til påske?»'},
{navn:'Onsdag',under:'Små pakker har dukket opp over hele bygget. Ingen vet hvem som har lagt dem der. Alle vil åpne dem.',morgen:{gjest:'kim',async kjør(){
  await si('preben','Kim-Andre! Har du møtt gløggansvarlig?',{glad:1});
  await si('kim','Perfekt timing! Jeg har akkurat solgt 40 000 liter!',{glad:1});
  await si('deg','CISO. C. I. S. O.');
  await si('preben','Ja, og husk mandler. Gunn-Tove teller dem.')}},oppdrag:[
  {id:'skjema',tekst:'Svar på skjemaet fra Nordpolen med Kim-Andre',hvem:'kim',async kjør(){await si('kim','Der er du! Nissen vil ha svar på noen kjappe spørsmål. 412 stykker. Han har sjekket lista to ganger.',{glad:1});await si('kim','Bare kryss ja. Det er jo jul!');await skjemaspill()}},
  {id:'usb',tekst:'Spør Ragna om pakkene i gangen',hvem:'ragna',async kjør(){await si('ragna','Noen har strødd småpakker over hele bygget. Det ligger minnepinner i dem. «Til deg, fra nissen».');await si('ragna','Løp. Bjarne har allerede lagt fra seg kakemannen.');await innled('Pakkejakten','<p>Plukk opp alle pakkene før kollegene rekker å pakke opp og plugge inn. Gå rett over dem. Pilene viser vei.</p>','Løp!');lukk();await usbjakt()}},
  {id:'kaffe',tekst:'Gløggmaskinen oppfører seg rart',hvem:'kaffe',async kjør(){await si('solveig','Jeg fylte gløgg i kaffemaskinen. Nå er den varm hele natta, og strømregninga er på 90 000.');const v=await velg('deg','(Maskinen er på nett. Den utvinner pepperkoin for noen. Brukernavn: admin. Passord: admin.)',['Bytt passord og flytt den til gjestenettet','Dra ut kontakten','Del inntektene med Solveig']);
     if(v===0){S.flagg.kaffe=1;await si('solveig','Så den får fortsatt lage gløgg? Bare ikke valuta? Du skal få ekstra mandler.',{glad:1});fx({sik:7,nerv:4,poeng:100})}
     else if(v===1){S.flagg.kaffe=1;await si('solveig','Du har tatt gløggen fra førti mennesker. Uka før jul. Gå. Fort.',{sint:1});S.kaffe=2;fx({sik:6,led:-6,nerv:-6,poeng:50})}
     else{await si('solveig','Da får vi råd til ny marsipangris! Men passordet er fortsatt admin.',{glad:1});fx({sik:-7,bud:12,poeng:20})}}}],
  kveld:'Du drømte at nissen kom gjennom pipa. Du ba ham registrere seg.'},
{navn:'Torsdag',under:'Preben holder juletalen ute på jordet. Det er elleve minusgrader. Han kaller det «teambuilding».',start(){flyttTil('preben',18.2,31.4);flyttTil('gunn',16.2,31.7);flyttTil('kim',20.4,31.7);flyttTil('synne',22.2,31.3)},oppdrag:[
  {id:'tilgang',tekst:'Gå gjennom snill- og slemlista med Lill-Mette',hvem:'lill',async kjør(){await si('lill','Tenk at vi skal fjerne noen rett før jul. Kan vi ikke gi dem litt til? Til påske?',{glad:1});await tilgangspill()}},
  {id:'matrise',tekst:'Vis Gunn-Tove julerisikoene (ute på jordet)',hvem:'gunn',async kjør(){await si('gunn','En matrise. Ute i snøen. I pensko. Vis meg.');await si('preben','Alle sammen! Her er sjefen for sånn … adventslås!',{glad:1});await si('synne','Så kult! Er det en ny kalender?',{glad:1});await si('preben','Åh, rødt og grønt! Som jula! Men litt mye rødt?',{glad:1});await matrisespill()}},
  {id:'bingo',tekst:'Hør juletalen og be om penger',hvem:'preben',etter:'matrise',async kjør(){await bingospill();const v=await velg('preben','CISO-en har visst et juleønske! Du har ti sekunder. Bruk kongla som mikrofon.',['«Vi har 32 sårbarheter med CVSS over 9,8»','«Ett døgn stans før jul koster fire millioner. En vakt koster 25 000»','«Konkurrenten fikk det til jul i fjor»']);
     if(v===0){await si('preben','9,8 av 10? Men det er jo en kjempefin gave!',{glad:1,tommel:1});fx({bud:8,led:2,poeng:20})}else if(v===1){await si('gunn','Det var det mest romantiske noen har sagt til meg i desember. Godkjent.',{glad:1});fx({bud:40,led:8,poeng:100})}else{await si('preben','Fikk DE? Da skal vi ha to! Med sløyfe!',{sjokk:1});fx({bud:30,led:5,poeng:60})}}}],
  kveld:'I morgen er det lille julaften. Revisoren kommer likevel. Han sier han liker det best når det er rolig.'},
{navn:'Lille julaften',under:'Alle går kl. 16. Klokka 15.57 er det nesten jul. Hva kan gå galt?',start(){folk('torfinn',5.5,20.6,{r:2});flyttTil('preben',7,20.6)},oppdrag:[
  {id:'revisor',tekst:'Ta imot revisor Torfinn i resepsjonen',hvem:'torfinn',async kjør(){await si('torfinn','God jul. Jeg har tatt på meg det festlige slipset. Det endrer ingenting. Først vil jeg gjerne hilse på CISO-en deres.');await rammen();await si('torfinn','Jeg tar en liten runde. Jeg vet når dere har vært slemme. Det står i loggen.');await innled('Runden til Torfinn','<p>Sju ting er galt i bygget. Rekk fram til dem før revisoren gjør det, og <b>stå i ro på merket</b> til ringen er full.</p><p>Han går sakte, men han går alltid riktig vei.</p>','Løp verdig');lukk();
     const a=await revisjon();const n=a.length;await kvitter('Revisjonsrapport',1-n/7,n?`${n} avvik: ${a.join(', ').toLowerCase()}. Torfinn takker for lussekattene.`:'Null avvik. Torfinn fikk noe i øyet. Han sier det var glitter.',{led:n<3?10:n<5?2:-6});await si('torfinn',n<4?'Sertifikatet er i boks. Jeg har lagt på sløyfe. Sløyfen er sporbar.':'Dere får sertifikatet, med en vedleggsmappe til å lese ved peisen. God jul.')}},
  {id:'krise',tekst:'Klokka er 15.57. Finn Stian!',hvem:'stian',etter:'revisor',kjør:julefinale}],kveld:''}
];

async function julefinale(){
  krise=true;Lyd.alarm=true;Lyd.fx('alarm');rystelse=1;let p=0;const X=(ok,s)=>{p+=ok;fx(Object.fromEntries(Object.entries(s).map(([k,v])=>[k,v>0&&k!=='nerv'?v*.6:v])))};
  await si('stian','Det skjer. Alle filene heter plutselig «.ribbe». Og juletreet i lobbyen blinker i morse.',{sjokk:1});
  if(S.tiltak.logg){await si('stian','Men romjulsvakta så det i loggen for elleve minutter siden! Med kjeks i munnen!',{glad:1});X(1,{sik:6})}else{await si('stian','Loggen viser at de har vært inne siden første advent. Ingen leste loggen.');X(0,{sik:-6})}
  let v=await velg('stian','Hva gjør vi først?',['Send julekort til alle om at e-posten er nede','Isoler de smittede maskinene og samle kriseteamet','Dra ut hovedsikringen i bygget']);
  if(v===1){await si('stian','Isolert! Sporene er sikret, og gløggen står på.');X(1,{sik:7})}else if(v===2){await si('stian','Stille. Mørkt. Hellig, nesten. Heisen sto med Torfinn i.');X(.5,{sik:2,led:-5})}else{await si('stian','Julekortet kom fram i januar.');X(0,{sik:-6})}
  if(S.tiltak.ovelse)await si('solveig','Kriseteamet er samlet! Vi har øvd! Jeg er innsatsleder, og pepperkakene har roller skrevet i melis!',{glad:1}),X(1,{nerv:8,sik:4});
  else await si('lill','Alle i kriseteamet har autosvar på. «Tilbake 4. januar. God jul!»'),X(0,{nerv:-8});
  v=await velg('preben','Jeg er på flyplassen. De vil ha 40 pepperkoin. Kan vi ikke bare betale? Det er jo jul.',['Nei. Vi betaler ikke kriminelle, heller ikke i jula','Betal, det går fortest','Be angriperen om faktura med 30 dagers forfall']);
  if(v===0){await si('preben','Så modig. Så dyrt. De roper opp flyet mitt nå.');X(1,{sik:4,led:-2})}else if(v===1){await si('preben','Betalt! De ønsker god jul og sier at prisen nå er 80.',{glad:1});X(0,{sik:-10,bud:-20})}else{await si('stian','De … de spør om vi trenger bestillingsnummer. Dette er en ordentlig person! Du har kjøpt oss en time!',{glad:1});X(1.2,{sik:5,nerv:6})}
  if(S.tiltak.backup){await si('stian','Backup! Vi testet den før ferien! Jeg vet hvilken knapp det er! Det er et juleunder med dokumentasjon!',{glad:1});X(1.5,{sik:12,nerv:6})}
  else{await si('stian','Backupen ligger på T:. T: er også ribbe nå.',{sjokk:1});v=await velg('ragna','Jeg fant en eske i arkivet. «Geir, backup, IKKE KAST». Skal vi prøve?',['Kjære Geir. Ja','Nei, vi venter på et juleunder']);if(v===0){await si('stian','Bånd fra 2013. Vi mister litt data, men får tilbake sangheftet fra juletrefesten.');X(.6,{sik:-2})}else{await si('stian','Juleunderet har autosvar.');X(0,{sik:-12})}}
  if(S.tiltak.segment){await si('stian','XP-maskinen har ikke merket noe. Den feirer alene i sin egen nettsone. Dingsene til Nordpolen går ut!',{glad:1});X(1,{sik:6,led:5})}else{await si('gunn','Fabrikken står. 40 000 dingser mangler. Et sted sitter en nisse og ser på klokka.',{sint:1});X(0,{sik:-7,led:-9})}
  if(S.tiltak.mfa&&!S.flagg.unntak){await si('preben','Telefonen spurte 114 ganger om jeg logget inn. Jeg sto i sikkerhetskontrollen og svarte nei. Riktig?',{glad:1});await si('deg','Preben. Det er den fineste gaven jeg har fått.');X(1,{sik:7,led:4})}else{await si('synne','Angriperen er inne på kontoen til Preben! Han har gitt alle julebonus! Folk … folk gråter av glede?',{sjokk:1});X(0,{sik:-7,led:3})}
  if(S.flagg.skjema){if(S.flagg.logn>2){await si('kim','Nordpolen ringte. De husker skjemaet. Vi er flyttet til slemlista. Alle sammen.',{sjokk:1});X(0,{led:-10})}else{await si('kim','Nordpolen ringte! Siden vi var ærlige, hadde de reservelager. De har alver til sånt!',{glad:1});X(1,{led:8})}}
  await titteløyeblikket('Dingsposten her, på vakt på lille julaften. Hvem har ansvaret for sikkerheten hos dere?');
  v=await velg('journalist','Er det sant at dere er hacket av et juletre?',['«Vi tar sikkerhet på største alvor»','Si det du vet, det du ikke vet, og når du ringer tilbake','«Hvem har gitt deg dette nummeret?»']);
  if(v===1){await si('journalist','Et ordentlig svar? På lille julaften? Jeg må sette meg.');X(1,{led:6})}else if(v===0){await si('journalist','Den setningen har jeg som hurtigtast.');X(.3,{led:0})}else{await si('journalist','Det står på et julekort i vinduet deres.');X(0,{led:-4})}
  v=await velg('lill','Personopplysninger kan være på avveie. Når sier vi fra til Datatilsynet? Det er jo jul.',['Over nyttår, når alle er uthvilt','Innen 72 timer, med det vi vet, og så fyller vi på','Vi deler det på LinkedIn først']);
  if(v===1){await si('lill','Meldt! 72 timer er 72 timer, også med ribbe i.',{glad:1});X(1,{sik:5})}else if(v===0){await si('lill','Fristen tok visst ikke juleferie. Hvem visste det?');X(0,{sik:-6})}else{await si('synne','4 000 visninger! «Ydmyk og stolt over å bli hacket på lille julaften»!',{glad:1});X(0,{sik:-5,led:3})}
  krise=false;Lyd.alarm=false;Lyd.fx('bra');
  await si('stian','Vi har sporet dem! Statlig aktør? Nei. Varmt klima. Sand i tastaturet. Brukernavn: … nei. Det kan ikke stemme.',{sjokk:1});
  await si('geir','Hei, folkens. Geir her.',{glad:1});
  await si('geir','Jeg sluttet i 2014. Jeg fikk en blomst og full tilgang. Men jeg fikk aldri julekurven min.');
  await si('geir',S.flagg.geirkonto?'Dere sperret meg ikke engang nå i uka. Jeg satt og ventet på at noen skulle merke det.':'Dere sperret kontoen min nå i uka. Jeg ble faktisk litt stolt. Så jeg gikk via '+(S.flagg.kaffe?'juletreet i lobbyen. Det kjører Linux.':'gløggmaskinen. admin/admin, folkens.'));
  v=await velg('ragna','Det står en kurv til deg i arkivet, Geir. Den har stått der i tolv år.',['Send den i kveld, med kort fra alle','Be om en kvittering for nøklene først']);
  if(v===0)await si('geir','Med marsipan? … Filene er tilbake. Alle sammen. God jul.',{glad:1}),fx({nerv:8});else await si('geir','Haha! ENDELIG noen som kan offboarding! Filene er tilbake. God jul.',{glad:1}),fx({sik:4});
  await si('stian',S.flagg.geirvenn?'Geir … backup hver natt siden 2014. Gjør serveren din noe mer?':'Geir … hva GJØR egentlig serveren din?');
  await si('geir','Den styrer lyset i Tønsberg.',{glad:1});
  await si('preben','Vi letter nå! Fikk dere det til? Flott! God jul, Chief Informa… nei, nå er det borte igjen!',{glad:1,tommel:1});
  await si('deg','(Snøen faller. Loggene er stille. Du tar en slurk gløgg. God jul.)',{kopp:1,glad:1});
  S.flagg.finale=p;fx({poeng:p*45});S.gjort.push('krise');await slutt();
}
