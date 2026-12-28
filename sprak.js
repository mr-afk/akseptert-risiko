// Språk: norsk er standard. Flagget oppe i hjørnet bytter, og valget huskes i nettleseren
const SPRAK=(()=>{try{return localStorage.getItem('akseptert-risiko-sprak')==='en'?'en':'no'}catch(e){return 'no'}})();
const FLAGG={
  en:'<svg viewBox="0 0 60 40" aria-hidden="true"><path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="M0 0l60 40M60 0L0 40"/><path fill="#C8102E" d="M0 0l30 20h-6L0 4zM60 0L30 20v-3.6L54.6 0zM60 40L30 20h6l24 16zM0 40l30-20v3.6L5.4 40z"/><path stroke="#fff" stroke-width="13.4" d="M30 0v40M0 20h60"/><path stroke="#C8102E" stroke-width="8" d="M30 0v40M0 20h60"/></svg>',
  no:'<svg viewBox="0 0 66 48" preserveAspectRatio="none" aria-hidden="true"><path fill="#BA0C2F" d="M0 0h66v48H0z"/><path stroke="#fff" stroke-width="12" d="M24 0v48M0 24h66"/><path stroke="#00205B" stroke-width="6" d="M24 0v48M0 24h66"/></svg>'
};
function flaggknapp(før){const b=document.createElement('button'),til=SPRAK==='en'?'no':'en';b.className='flagg';b.type='button';b.innerHTML=FLAGG[til];b.setAttribute('aria-label',til==='en'?'Switch to English':'Bytt til norsk');b.lang=til==='en'?'en':'nb';
  b.onclick=()=>{try{før?.();localStorage.setItem('akseptert-risiko-sprak',til)}catch(e){}location.reload()};return b}
document.getElementById('flagg').append(flaggknapp());
if(SPRAK==='en'){
  const $$=s=>document.querySelector(s),t=JUL?'Accepted Xmas Risk':'Accepted Risk';
  document.documentElement.lang='en';document.title=t;$$('#title h1').textContent=t;
  $$('#title p').textContent=JUL?'The last week before Christmas as CISO of Dingsverk AS. Everyone gets time off. Except the hackers. And you.':'Five days as the new CISO of Dingsverk AS. Management has everything under control. They just don’t know what.';
  $$('#ny').textContent='Go to work';$$('#fortsett').textContent='Continue';
  for(const[s,l]of[['#c','The Dingsverk AS office seen from above'],['#fjes','How is the CISO doing?'],['#lyd','Sound on and off'],['#meny','Menu']])$$(s).setAttribute('aria-label',l);
}
// Last spillet på valgt språk, i riktig rekkefølge
{const s=document.currentScript,rot=s.getAttribute('src').replace('sprak.js','');for(const f of s.dataset.filer.split(' ')){const e=document.createElement('script');e.src=rot+(SPRAK==='en'?'en/':'')+f+'.js';e.async=false;document.body.append(e)}}
