
// Dark mode (no flash: see inline script in <head>)
(function(){
  const root=document.documentElement;
  const btn=document.getElementById('themeToggle');
  function setIcon(){
    if(!btn) return;
    const dark=root.classList.contains('dark');
    btn.querySelector('.icon').textContent = dark ? '☀️' : '🌙';
    btn.querySelector('.label').textContent = dark ? 'Light' : 'Dark';
    btn.setAttribute('aria-label', dark ? 'Schakel naar light mode' : 'Schakel naar dark mode');
  }
  setIcon();
  btn && btn.addEventListener('click',()=>{
    root.classList.toggle('dark');
    try{localStorage.setItem('theme', root.classList.contains('dark')?'dark':'light');}catch(e){}
    setIcon();
  });

  // Smooth page transitions for internal links
  document.addEventListener('click',(e)=>{
    const a=e.target.closest('a');
    if(!a) return;
    const href=a.getAttribute('href');
    if(!href || href.startsWith('#') || a.target==='_blank' || a.hasAttribute('download')) return;
    const url=new URL(href, location.href);
    if(url.origin!==location.origin) return;
    if(url.pathname===location.pathname) return; // same page anchor
    e.preventDefault();
    document.body.classList.add('page-leave');
    setTimeout(()=>{location.href=url.href;},220);
  });
})();

// Quotes (rotates on each load, and every 7s)
(function(){
  const QUOTES=[
    "Leren is als roeien tegen de stroom in: stop je, dan drijf je terug.",
    "Een investering in kennis betaalt altijd het beste rendement.",
    "Wie de berg beklimt, ziet uiteindelijk verder.",
    "Zelfs de langste reis begint met één stap.",
    "Vandaag een lezer, morgen een leider.",
    "Discipline is de brug tussen doelen en resultaten.",
    "Wie geen risico neemt, drinkt geen champagne.",
    "Eerst zweten, dan glimlachen op de toetsdag.",
    "Niet de talentvolste wint, maar wie het langste doorzet.",
    "Kleine vooruitgang elke dag bouwt grote resultaten.",
    "Boeken zijn de stille leraren van het leven.",
    "Wie veel vraagt, wordt veel wijzer.",
    "Het brein is een spier: train hem dagelijks.",
    "Wie zaait, zal oogsten.",
    "Een toets is een momentopname, geen oordeel.",
    "Goed begonnen is half gewonnen.",
    "Rust is geen luiheid; het is onderdeel van het werk."
  ];
  const el=document.getElementById('quote');
  if(!el) return;
  let i=Math.floor(Math.random()*QUOTES.length);
  el.textContent='"'+QUOTES[i]+'"';
  setInterval(()=>{
    el.classList.add('fade');
    setTimeout(()=>{
      i=(i+1)%QUOTES.length;
      el.textContent='"'+QUOTES[i]+'"';
      el.classList.remove('fade');
    },420);
  },7000);
})();
