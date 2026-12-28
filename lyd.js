// Lyd: alt lages i nettleseren. Egen låt i kontor-mockumentary-stil (piano, trekkspill, bass og visper), julesanger med samme band, og stemmer
const Lyd = {
  ctx:null, pa:true, alarm:false, fart:1, steg:0, neste:0, sang:0,
  start(){
    if(this.ctx){ if(this.ctx.state!=='running') this.ctx.resume?.().catch?.(()=>{}); return }
    try{
      const A=window.AudioContext||window.webkitAudioContext; if(!A) return;
      this.koble(new A()); this.ctx.resume?.();
      this.neste=this.ctx.currentTime+.15; setInterval(()=>this.planlegg(),60);
    }catch(e){ this.ctx=null }
  },
  koble(c){
    this.ctx=c; const k=c.createDynamicsCompressor(); k.threshold.value=-14; k.ratio.value=4; const hg=c.createGain(),myk=c.createWaveShaper(),kv=new Float32Array(1025);for(let i=0;i<1025;i++)kv[i]=.92*Math.tanh((i/512-1)*2.4/.92);hg.gain.value=1/2.4;myk.curve=kv;k.connect(hg).connect(myk).connect(c.destination);
    this.ut=c.createGain(); this.ut.gain.value=this.pa?.9:0; this.ut.connect(k);
    this.mus=c.createGain(); this.mus.gain.value=1; this.mus.connect(this.ut);
    const lag=(s,f)=>{const n=c.createBuffer(1,c.sampleRate*s,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*f(i/d.length);return n};
    this.stoy=lag(.3,()=>1);
    // litt kontorrom rundt musikken
    const r=c.createConvolver(); r.buffer=lag(.9,x=>(1-x)**3.5); this.rom=c.createGain(); this.rom.gain.value=.13; this.rom.connect(r).connect(this.mus);
  },
  bytt(){ this.pa=!this.pa; this.start(); if(this.ut)this.ut.gain.value=this.pa?.9:0; return this.pa },
  demp(ja){ if(this.ctx)this.mus.gain.setTargetAtTime(ja?.38:1,this.ctx.currentTime,.15) },
  hz:m=>440*2**((m-69)/12),
  tone(f,t,len,type='sine',vol=.2,ut=this.mus,til){
    const c=this.ctx,o=c.createOscillator(),g=c.createGain(); o.type=type; o.frequency.setValueAtTime(f,t); if(til)o.frequency.exponentialRampToValueAtTime(til,t+len);
    g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(vol,t+.008); g.gain.exponentialRampToValueAtTime(.0001,t+len);
    o.connect(g).connect(ut); if(ut===this.mus)g.connect(this.rom); o.start(t); o.stop(t+len+.03);
  },
  sus(t,len,vol,frek=6000,ut=this.mus){
    const c=this.ctx,b=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(); b.buffer=this.stoy; f.type='highpass'; f.frequency.value=frek;
    g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.0001,t+len); b.connect(f).connect(g).connect(ut); b.start(t); b.stop(t+len);
  },
  piano(m,t,v){ const f=this.hz(m); this.tone(f,t,1.2,'triangle',v); this.tone(f*2.003,t,.55,'sine',v*.4); this.tone(f*4.01,t,.12,'sine',v*.22) },
  trekk(m,t,len,v){ // trekkspill: to litt ustemte tunger
    const c=this.ctx,g=c.createGain(),lp=c.createBiquadFilter(),l=c.createOscillator(),lg=c.createGain(),f=this.hz(m); lp.type='lowpass'; lp.frequency.value=2100;
    g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(v,t+.045); g.gain.setValueAtTime(v*.85,t+Math.max(.06,len-.06)); g.gain.linearRampToValueAtTime(.0001,t+len+.04);
    l.frequency.value=5.3; lg.gain.value=f*.0028; l.connect(lg); const os=[-7,6].map(d=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=d;lg.connect(o.frequency);o.connect(lp);return o});
    lp.connect(g).connect(this.mus); g.connect(this.rom); for(const o of[l,...os]){o.start(t);o.stop(t+len+.08)}
  },
  // Akkorder: bass og fire pianotoner
  AKK:{D:[38,62,66,69,74],A:[37,61,64,69,73],Bm:[35,59,62,66,71],G:[43,59,62,67,71],Fm:[42,61,66,69,73],Em:[40,59,64,67,71],A4:[33,62,64,69,74],
       C:[36,60,64,67,72],F:[41,60,65,69,72],D7:[38,60,66,69,72],G7:[43,59,65,67,71]},
  // Melodi: [tone, sekstendeler], 0 er pause. Kontorlåta er skrevet for dette spillet
  SANGER:(()=>{
    const A=[[0,4],[69,2],[74,4],[76,2],[78,4],[76,6],[73,2],[69,8],[0,4],[71,2],[74,4],[76,2],[78,4],[79,6],[78,2],[76,4],[74,4],[0,4],[78,2],[81,4],[78,2],[76,4],[73,6],[76,2],[73,8],[71,4],[74,4],[79,4],[78,4]],
      B=[[78,3],[78,3],[76,2],[74,8],[74,3],[76,3],[78,2],[79,8],[78,3],[78,3],[76,2],[74,4],[69,4],[73,6],[74,2],[76,8],[78,3],[78,3],[81,2],[78,8],[79,3],[78,3],[76,2],[74,8],[76,4],[79,4],[78,4],[76,4],[73,4],[71,4],[69,8]];
    const aA='D A Bm G D Fm G ',kontor={bpm:112,opp:0,trommer:4,mel:[[0,64],...A,[76,12],[0,4],...B,...A,[73,8],[76,8],[74,16],[0,48]],akk:('D A Bm G '+aA+'A Bm G D A Bm G Em A4 '+aA+'A D G D A4').split(' ')};
    // Bjelleklang og Deck the Halls, begge fra 1800-tallet eller eldre
    const jul={bpm:112,opp:0,trommer:0,bjeller:1,mel:[[64,4],[64,4],[64,8],[64,4],[64,4],[64,8],[64,4],[67,4],[60,6],[62,2],[64,16],[65,4],[65,4],[65,6],[65,2],[65,4],[64,4],[64,4],[64,2],[64,2],[64,4],[62,4],[62,4],[64,4],[62,8],[67,8],
      [64,4],[64,4],[64,8],[64,4],[64,4],[64,8],[64,4],[67,4],[60,6],[62,2],[64,16],[65,4],[65,4],[65,6],[65,2],[65,4],[64,4],[64,4],[64,2],[64,2],[67,4],[67,4],[65,4],[62,4],[60,16],
      [67,6],[65,2],[64,4],[62,4],[60,4],[62,4],[64,4],[60,4],[62,2],[64,2],[65,2],[62,2],[64,6],[62,2],[60,4],[59,4],[60,8],[67,6],[65,2],[64,4],[62,4],[60,4],[62,4],[64,4],[60,4],[62,2],[64,2],[65,2],[62,2],[64,6],[62,2],[60,4],[59,4],[60,8],
      [62,6],[64,2],[65,4],[62,4],[64,6],[65,2],[67,4],[62,4],[64,2],[66,2],[67,4],[69,2],[71,2],[72,4],[71,4],[69,4],[67,8],[67,6],[65,2],[64,4],[62,4],[60,4],[62,4],[64,4],[60,4],[69,2],[69,2],[69,2],[69,2],[67,6],[65,2],[64,4],[62,4],[60,8]].map(([n,l])=>[n+12,l]),
      akk:'C C C C F C D7 G7 C C C C F C G7 C C C G7 C C C G7 C G7 C D7 G7 C C F C'.split(' ')};
    for(const s of[kontor,jul]){s.kart=[];let t=0;for(const[n,l]of s.mel){if(n)s.kart[t]=[n,l];t+=l}s.len=s.akk.length*16;s.sum=t}
    return{kontor,jul};
  })(),
  planlegg(){ const c=this.ctx; if(!c||c.state!=='running'||document.hidden){ if(c)this.neste=c.currentTime+.15; return } if(this.neste<c.currentTime)this.neste=c.currentTime+.05; this.fyll(c.currentTime+.25) },
  fyll(til){
    while(this.neste<til){ const t=this.neste;
      if(!this.alarm&&this.steg>=512)this.steg=0;
      if(this.alarm){ const s=this.steg%16,a=[[50,57,60,65],[49,56,59,65],[48,55,60,63],[49,56,61,64]][(this.steg>>4)%4];
        if(s%4===0)this.tone(this.hz(a[0]-12),t,.18,'triangle',.5); if(s%4!==0)this.tone(this.hz(a[s%4]+12),t,.12,'square',.05); this.sus(t,.03,s%4?.05:.12,7000); if(s===4||s===12)this.sus(t,.12,.22,1800);
        this.neste+=60/152/4; this.steg++; continue }
      const L=JUL?['jul','kontor']:['kontor'],S0=this.SANGER[L[this.sang%L.length]],k=this.steg,sek=60/S0.bpm/4/(this.fart||1),s=k%16,bar=k>>4,a=this.AKK[S0.akk[bar]],full=bar>=S0.trommer;
      // piano i brutte åttendeler
      if(s%2===0){ const m=a[[1,3,2,3,4,3,2,3][s/2]]; this.piano(m,t,s===0?.21:s%8===0?.17:.12) }
      if(s===0)this.piano(a[0]+12,t,.16);
      if(full){ if(s===0||s===8||s===14)this.tone(this.hz(a[0]+(s===8?7:0)),t,s===14?.16:.42,'triangle',.42);
        if(s===0||s===10)this.tone(120,t,.16,'sine',.4,this.mus,44);
        if(s===4||s===12){this.sus(t,.13,.17,1700);this.tone(190,t,.07,'triangle',.12)}
        if(s%2===0)this.sus(t,.035,s%4?.05:.07,7500) }
      if(S0.bjeller&&s%4===0)this.sus(t,.09,.1,9500);
      const m=S0.kart[k]; if(m){ this.trekk(m[0],t,m[1]*sek*.94,.085); if(bar>=20)this.piano(m[0]+12,t,.06) }
      this.neste+=sek; if(++this.steg>=S0.len){this.steg=0;this.sang++}
    }
  },
  // Blip-blop-stemmer: hver figur har sitt toneleie, og vokalen former klangen
  VOK:{a:[820,1250],e:[460,2100],i:[320,2500],o:[460,850],u:[340,800],y:[310,2000],'æ':[720,1700],'ø':[430,1500],'å':[520,870]},
  stemme(ton,ch,loft=0,vol=1){
    const c=this.ctx; if(!c||c.state!=='running'&&!this.test)return; const t=this.test??c.currentTime,V=this.VOK[ch]||this.VOK.e;
    const f=ton*2**(([0,2,4,-1,-3,5][Math.random()*6|0]+loft)/12),o=c.createOscillator(),g=c.createGain(),len=.085; o.type='sawtooth'; o.frequency.setValueAtTime(f*1.06,t); o.frequency.exponentialRampToValueAtTime(f*.94,t+len);
    g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(.5*vol,t+.01); g.gain.setValueAtTime(.5*vol,t+len*.55); g.gain.exponentialRampToValueAtTime(.0001,t+len);
    V.forEach((h,i)=>{const b=c.createBiquadFilter(),v=c.createGain();b.type='bandpass';b.frequency.value=h;b.Q.value=3.5;v.gain.value=i?.7:1;o.connect(b).connect(v).connect(g)}); const r=c.createGain();r.gain.value=.12;o.connect(r).connect(g);
    g.connect(this.ut); o.start(t); o.stop(t+len+.02);
  },
  fx(n){
    const c=this.ctx; if(!c||c.state!=='running')return; const t=c.currentTime,u=this.ut;
    if(n==='klikk') this.tone(620,t,.05,'triangle',.14,u);
    if(n==='bra'){ [523,659,784].forEach((f,i)=>this.tone(f,t+i*.07,.2,'triangle',.17,u)) }
    if(n==='feil'){ this.tone(190,t,.28,'sawtooth',.1,u,90) }
    if(n==='plukk') this.tone(700,t,.12,'square',.06,u,1400);
    if(n==='pop') this.tone(900,t,.08,'square',.04,u,500);
    if(n==='stempel'){ this.tone(120,t,.2,'sine',.6,u,45); this.sus(t,.09,.2,900,u) }
    if(n==='kaffe'){ for(let i=0;i<7;i++)this.sus(t+i*.09,.12,.09,2500,u) }
    if(n==='voff'){ this.tone(420,t,.1,'sawtooth',.13,u,180); this.tone(400,t+.17,.12,'sawtooth',.13,u,160) }
    if(n==='alarm'){ for(let i=0;i<4;i++)this.tone(i%2?660:880,t+i*.22,.22,'square',.07,u) }
    if(n==='golf'){ this.tone(1500,t,.05,'sine',.2,u); this.tone(300,t+.5,.14,'sine',.2,u,200) }
  }
};
// Telefoner stanser lyden når appen legges bort. Neste trykk vekker den igjen
for(const e of['pointerup','touchend','keydown'])addEventListener(e,()=>{if(Lyd.ctx)Lyd.start()},{passive:true});
