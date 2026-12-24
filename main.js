(function(){
'use strict';
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var targets=[].slice.call(document.querySelectorAll('.rv,.tcard.flip,.tape,.road,.hfan'));
function count(n){
  if(n._done)return;n._done=1;if(reduce)return;
  var to=parseFloat(n.getAttribute('data-count')),dec=+n.getAttribute('data-dec')||0,pre=n.getAttribute('data-pre')||'',suf=n.getAttribute('data-suf')||'';
  var t0=null,dur=1400,final=n.textContent;
  function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);n.textContent=pre+(to*e).toFixed(dec)+suf;if(p<1)requestAnimationFrame(step);else n.textContent=final;}
  requestAnimationFrame(step);
}
function show(e){e.classList.add('in');[].forEach.call(e.querySelectorAll('[data-count]'),count);}
if(reduce||!('IntersectionObserver' in window)){targets.forEach(function(e){e.classList.add('in');});}
else{
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){show(en.target);io.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.08});
  targets.forEach(function(e){io.observe(e);});
}
var CARDS={"john": {"id": "john", "num": "001", "name": "John Wick", "faction": "Independent \u00b7 Baba Yaga", "epithet": "The Boogeyman", "color": "#FF3DA5", "hp": 20, "atk": 4, "trigName": "Focus, Commitment, Will", "trig": "The first time each turn John retires an Operative, collect 1 coin and ready John.", "ultCost": 5, "ultName": "Impossible Task", "ult": "Deal 3 damage to every enemy Operative. John cannot be intercepted this turn."}, "winston": {"id": "winston", "num": "002", "name": "Winston", "faction": "The Continental \u00b7 New York", "epithet": "The Manager", "color": "#FFC93C", "hp": 18, "atk": 2, "trigName": "House Rules", "trig": "Your first Service each turn costs 1 coin less.", "ultCost": 4, "ultName": "Grounds Closed", "ult": "Draw 2. No one may attack until the start of your next turn."}, "charon": {"id": "charon", "num": "003", "name": "Charon", "faction": "The Continental \u00b7 New York", "epithet": "The Concierge", "color": "#3DE8FF", "hp": 17, "atk": 2, "trigName": "Your Usual Room", "trig": "Your Lounge guests pay no Curfew fee and heal 2 at each Curfew.", "ultCost": 3, "ultName": "Very Good, Sir", "ult": "Search your deck for a Service or Gear card and play it for free."}, "caine": {"id": "caine", "num": "004", "name": "Caine", "faction": "The High Table", "epithet": "The Blind Blade", "color": "#8B7BFF", "hp": 18, "atk": 4, "trigName": "He Hears Everything", "trig": "When your opponent hires an Operative, deal 1 damage to it.", "ultCost": 4, "ultName": "A Father\u2019s Debt", "ult": "Caine attacks twice this turn, with +1 ATK on each attack."}, "bowery": {"id": "bowery", "num": "005", "name": "The Bowery King", "faction": "The Bowery", "epithet": "King of the Pigeons", "color": "#7CF25A", "namesize": 40, "hp": 19, "atk": 3, "trigName": "Eyes on Every Corner", "trig": "At Dawn, if your opponent holds more coins than you, collect 1 extra coin.", "ultCost": 3, "ultName": "Pigeon Network", "ult": "Look at your opponent\u2019s hand, then take up to 3 coins from their Vault."}, "sofia": {"id": "sofia", "num": "006", "name": "Sofia", "faction": "The Continental \u00b7 Casablanca", "epithet": "Keeper of the Dogs", "color": "#FF9A2E", "hp": 17, "atk": 3, "trigName": "The Dogs Know", "trig": "When Sofia attacks, first deal 1 damage to the defender.", "ultCost": 4, "ultName": "Sic \u2019Em", "ult": "Deal 5 damage, split as you choose among enemy Operatives and their Principal."}};
function set(id,t){var e=document.getElementById(id);if(e)e.textContent=t;}
var tiles=[].slice.call(document.querySelectorAll('.rar figure'));
function pick(f){
  var c=CARDS[f.getAttribute('data-card')];if(!c)return;
  tiles.forEach(function(x){x.classList.toggle('active',x===f);});
  set('ci-rarity','Legendary \u00b7 JW1 '+c.num);set('ci-role',c.faction);set('ci-name',c.name);set('ci-hp',c.hp+' HP');set('ci-dmg',c.atk+' ATK');set('ci-cost',c.ultCost+' coins');
  set('ci-trig-t','Triggered: '+c.trigName);set('ci-trig-p',c.trig);set('ci-ult-t','Ultimate, once per game: '+c.ultName);set('ci-ult-p',c.ult);
}
tiles.forEach(function(f){
  f.addEventListener('click',function(){pick(f);var i=document.getElementById('card-inspector');var r=i.getBoundingClientRect();if(r.top>window.innerHeight*0.85)i.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'});});
  f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(f);}});
});

var STEPS=["Ready your cards, collect 3 coins from the Bank and draw 1. Coins you did not spend are still in your Vault.", "Hire Operatives, buy Services and Gear, post a Contract, swear or call a Marker, and move cards into or out of the Lounge.", "Your ready Principal and Operatives attack the enemy Principal or an Operative on the Street. The defender may intercept with one ready Operative.", "Pay 1 coin for each card resting in your Lounge or send it back to the Street. Keep at most 10 coins."];
var P=[
 {turn:'TURN 3 \u00b7 DAWN',coins:5,hero:'John Wick \u00b7 20 HP \u00b7 Ultimate ready',on:'lane-left',s:['Two Operatives ready','Contract posted','Charon on duty']},
 {turn:'TURN 3 \u00b7 BUSINESS',coins:2,hero:'John Wick \u00b7 Sommelier visit: +2 ATK',on:'lane-center',s:['Assassin hired (2 coins)','Night at the Opera posted (1 coin)','Doctor available']},
 {turn:'TURN 3 \u00b7 THE JOB',coins:6,hero:'John Wick attacks for 6 \u00b7 Contract claimed',on:'lane-left',s:['Operative retired: +1 Bounty coin','Payout: +4 coins','Untouchable, by the code']},
 {turn:'TURN 3 \u00b7 CURFEW',coins:5,hero:'John Wick \u00b7 1 of 3 Contracts claimed',on:'lane-right',s:['Two Operatives stay out','One job still open','Lounge fee paid (1 coin)']}
];
var steps=[].slice.call(document.querySelectorAll('.step')),cur=0,manual=false;
function phase(i){
  cur=i;var p=P[i];
  steps.forEach(function(s,n){s.classList.toggle('on',n===i);});
  set('ab-turn',p.turn);set('ab-hero-txt',p.hero);set('ab-elx-txt',p.coins+' of 10 coins');
  set('ab-cap','Step 0'+(i+1)+', '+['Dawn','Business','The Job','Curfew'][i]+': '+STEPS[i]);
  [].forEach.call(document.querySelectorAll('.elx-pip'),function(x,n){x.classList.toggle('on',n<p.coins);});
  ['lane-left','lane-center','lane-right'].forEach(function(id,n){var e=document.getElementById(id);e.classList.toggle('active',id===p.on);e.querySelector('.lane-status').textContent=p.s[n];});
  [].forEach.call(document.querySelectorAll('.ab-crown'),function(x,n){x.classList.toggle('on',i>=2&&n===0);});
}
steps.forEach(function(s,i){s.addEventListener('click',function(){manual=true;phase(i);});});
if(steps.length)phase(0);
var btn=document.getElementById('wager-btn'),st=document.getElementById('wager-stakes'),sworn=false;
if(btn)btn.addEventListener('click',function(){
  sworn=!sworn;btn.classList.toggle('on',sworn);btn.textContent=sworn?'Marker sworn (+4 coins)':'Swear a Marker';
  st.innerHTML=sworn?'Your Marker: <b>held by your opponent</b>, to be called on a later turn':'Your Marker: <b>in your hand</b>';
  var c=Math.min(10,P[cur].coins+(sworn?4:0));set('ab-elx-txt',c+' of 10 coins');
  [].forEach.call(document.querySelectorAll('.elx-pip'),function(x,n){x.classList.toggle('on',n<c);});
});
var prog=document.getElementById('progress'),loop=document.getElementById('loop'),ticking=false;
function onScroll(){
  var y=window.scrollY||window.pageYOffset,h=document.documentElement.scrollHeight-window.innerHeight;
  if(prog)prog.style.transform='scaleX('+(h>0?Math.min(1,y/h):0)+')';
  if(loop&&!manual&&window.innerWidth>920){
    var r=loop.getBoundingClientRect(),vh=window.innerHeight,p=(vh*0.85-r.top)/(r.height+vh*0.25);
    if(p>0.04&&p<1){var i=Math.min(3,Math.floor(p*4));if(i!==cur)phase(i);}
  }
  ticking=false;
}
window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll);}},{passive:true});
onScroll();
})();

(function(){
'use strict';
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* falling gold coins in the hero */
var sky=document.querySelector('.coins-fall');
if(sky&&!reduce){
  for(var i=0;i<9;i++){
    var c=document.createElement('img');
    c.className='fall';c.src='assets/img/coin-sm.png';c.alt='';
    c.style.left=(3+i*11.5)+'%';
    c.style.width=(14+((i*7)%16))+'px';
    c.style.animationDuration=(11+(i*3)%9)+'s';
    c.style.animationDelay=(-i*2.3)+'s';
    sky.appendChild(c);
  }
}
/* shell casings drifting through the gameplay board */
var cz=document.querySelector('.casings');
if(cz&&!reduce){
  for(var j=0;j<10;j++){
    var s=document.createElement('i');s.className='casing';
    s.style.left=(4+j*9.6)+'%';
    s.style.animationDuration=(5+(j*1.7)%5)+'s';
    s.style.animationDelay=(-j*1.1)+'s';
    cz.appendChild(s);
  }
}
/* blood oath stamp on swearing a Marker */
var btn=document.getElementById('wager-btn'),stamp=document.getElementById('stamp');
if(btn&&stamp)btn.addEventListener('click',function(){
  if(!btn.classList.contains('on')){stamp.classList.remove('hit');return;}
  stamp.classList.remove('hit');void stamp.offsetWidth;stamp.classList.add('hit');
});
/* ledger page turn */
var led=document.querySelector('.ledger');
if(led){
  if(reduce||!('IntersectionObserver' in window))led.classList.add('in');
  else{var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){led.classList.add('in');io.disconnect();}});},{threshold:.15});io.observe(led);}
}
/* art style and layout switcher */
var style='painted',layout='full';
try{var sv=JSON.parse(localStorage.getItem('jw_cards')||'null');if(sv){if(/^(anime|arcane|painted)$/.test(sv.s))style=sv.s;if(/^(full|half)$/.test(sv.l))layout=sv.l;}}catch(e){}
var imgs=[].slice.call(document.querySelectorAll('img[data-card]'));
var groups=[document.querySelector('.hfan'),document.querySelector('.fan'),document.querySelector('.rar')];
function apply(animate){
  imgs.forEach(function(im){im.src='assets/cards/'+style+'-'+im.getAttribute('data-card')+'-'+layout+'.webp';});
  if(animate&&!reduce)groups.forEach(function(g){if(!g)return;g.classList.remove('swap');void g.offsetWidth;g.classList.add('swap');});
  [].forEach.call(document.querySelectorAll('.sw[data-style]'),function(b){var on=b.getAttribute('data-style')===style;b.classList.toggle('on',on);b.setAttribute('aria-checked',on);});
  [].forEach.call(document.querySelectorAll('.sw[data-layout]'),function(b){var on=b.getAttribute('data-layout')===layout;b.classList.toggle('on',on);b.setAttribute('aria-checked',on);});
  try{localStorage.setItem('jw_cards',JSON.stringify({s:style,l:layout}));}catch(e){}
}
[].forEach.call(document.querySelectorAll('.sw[data-style]'),function(b){b.addEventListener('click',function(){style=b.getAttribute('data-style');apply(true);});});
[].forEach.call(document.querySelectorAll('.sw[data-layout]'),function(b){b.addEventListener('click',function(){layout=b.getAttribute('data-layout');apply(true);});});
apply(false);
/* card tilt */
[].forEach.call(document.querySelectorAll('.rar figure .card'),function(c){
  c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty('--ry',(x*14).toFixed(1)+'deg');c.style.setProperty('--rx',(-y*14).toFixed(1)+'deg');});
  c.addEventListener('pointerleave',function(){c.style.setProperty('--ry','0deg');c.style.setProperty('--rx','0deg');});
});
})();
