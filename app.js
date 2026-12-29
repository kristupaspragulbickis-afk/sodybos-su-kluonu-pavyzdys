// The page itself, made for "Pagulbis" (fourth design, 2026-12-29). Calm like an old manor hotel's page, with the homestead's own Lithuanian signs:
// its carved roof horses as the emblem, the wooden lace of its granary roof as the edge of every blue part, the lattice of its hay barn between the names.
Base.start((t,lang)=>{
const G=Base.G,e=Base.esc,$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],L=['lt','en','ru'].indexOf(lang),alt=n=>ALT[n][L];
// The browser takes the smallest copy that is still sharp on its screen.
const set=n=>[480,800,1200,1600].filter(x=>x<SIZE[n][0]-200).map(x=>`photos/${n}-${x}.jpg ${x}w`).concat(`photos/${n}.jpg ${SIZE[n][0]}w`).join();
const pic=(n,s,a,first)=>`<img src="photos/${n}-800.jpg" srcset="${set(n)}" sizes="${s}" width="${SIZE[n][0]}" height="${SIZE[n][1]}" alt="${e(a)}" ${first?'fetchpriority="high" decoding="sync"':'loading="lazy" decoding="async"'}>`;
const strip=['vakariene','stalas','servizas','lempos','sale','skrybele','scena','sokis','paveikslas','svetes','supynes','gaubtai','priebutis','taure','naktis','ziema'],spots=['sviesos','darzine','veranda','biblioteka','virtuve','sodas','mergu'];
const show=['kluonas','namas','zirgeliai','kletis','pieva','ratas','ceremonija','kambarys',...strip,'sviesos','darzine','veranda','biblioteka','virtuve','sodas','mergu'];
const shot=(n,s,c='')=>`<button type="button" class="shot ${c}" data-shot="${show.indexOf(n)}" aria-label="${t.zoom}: ${e(alt(n))}">${pic(n,s,'')}</button>`;
const mark=`<svg class="mark" viewBox="0 0 837 363" aria-hidden="true"><use href="#zirgeliai" width="837" height="363"/></svg>`,lattice=`<svg class="lattice" viewBox="0 0 22 22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M11 1 21 11 11 21 1 11ZM7.7 4.3 17.7 14.3M4.3 7.7 14.3 17.7M14.3 4.3 4.3 14.3M17.7 7.7 7.7 17.7"/></svg>`;
const ids=['kluonas','sodyba','sventes','nakvyne','galerija','contacts'],menu=t.nav.map((x,i)=>`<a href="#${ids[i]}">${x}</a>`).join(''),langs=`<div class="langs">${['lt','en','ru'].map(l=>`<button type="button" data-lang="${l}">${l.toUpperCase()}</button>`).join('')}</div>`;
let top=Base.kept('topic');if(!(top>=0&&top<4))top=0;
$('#app').innerHTML=`
<header><a class="home" href="#top" aria-label="Pagulbis">${mark}<span>Pagulbis</span></a><nav>${menu}</nav>${langs}<button type="button" class="open" id="open">${t.menu}</button></header>
<main id="top">
<section class="hero"><picture><source media="(max-aspect-ratio:1/1)" srcset="${set('pora')}" sizes="100vw">${pic('dangus','100vw',alt('dangus'),true)}</picture>
 <h1><span class="word">Pagulbis</span>${mark}<span class="own" lang="lt">Tavo namai</span><span class="what">${t.h1}</span></h1><p class="demo">${t.demo}</p></section>
<section class="pair" id="kluonas">${shot('kluonas','(min-width:900px) 58vw,100vw')}<div class="words"><h2>${t.festH}</h2><p>${t.festP}</p><p>${t.festQ}</p><a class="more" id="want" href="#form">${t.want}</a></div></section>
<section class="tale" id="about"><p>${t.tale}</p></section>
<section class="pair back" id="sodyba">${shot('namas','(min-width:900px) 58vw,100vw')}<div class="words"><h2>${t.homeH}</h2><p>${t.homeP}</p><p>${t.homeQ}</p></div></section>
<section class="three">${shot('kletis','(min-width:900px) 30vw,50vw')}${shot('zirgeliai','(min-width:900px) 40vw,100vw','high')}${shot('pieva','(min-width:900px) 30vw,50vw')}</section>
<section class="blue spots"><div class="lace"></div><h2>${t.placeH}</h2><div class="names">${t.places.map((x,i)=>`<button type="button" data-spot="${i}" aria-pressed="false">${x}<sup>0${i+1}</sup></button>${i<6?lattice:''}`).join('')}</div>
 <div class="view" id="view"></div></section>
<section class="rite"><div class="words"><h2>${t.yardH}</h2><p>${t.yardP} ${t.yardQ}</p></div>${shot('ratas','(min-width:900px) 56vw,100vw')}${shot('ceremonija','(min-width:900px) 44vw,62vw')}</section>
<section class="feasts" id="sventes"><h2>${t.partyH}</h2><div>${['sutuoktiniai','seimos','seminaras'].map((n,i)=>`<a href="#form" data-topic="${i}">${pic(n,'(min-width:900px) 32vw,100vw','')}<span>${t.parties[i]}</span></a>`).join('')}</div></section>
<section class="pair back sleep" id="nakvyne">${shot('kambarys','(min-width:900px) 42vw,100vw')}<div class="words"><h2>${t.bedH}</h2><p>${t.bedP} ${t.roomsP}</p><dl>${t.beds.map(([a,b,c])=>`<div><dt>${a}</dt><dd><b>${b}</b>${c}</dd></div>`).join('')}</dl></div></section>
<section class="gallery" id="galerija"><div class="bar"><h2>${t.galH}</h2><p><button type="button" id="back" aria-label="${t.back}">←</button><button type="button" id="fwd" aria-label="${t.fwd}">→</button></p></div><div class="strip" id="strip" tabindex="0" role="group" aria-label="${t.galH}">${strip.map(n=>shot(n,'(min-width:900px) 30vw,70vw')).join('')}</div></section>
<section class="know" id="facts"><h2>${t.factsH}</h2><dl>${t.facts.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
<section class="tale rate"><p>${t.rateP}</p><a class="more" href="${e(G.reviewsUrl)}" target="_blank" rel="noopener">${t.revA}</a></section>
<section class="blue book" id="book"><div class="lace"></div><div class="words"><h2>${t.formH}</h2><p>${t.formP} <a class="ring" href="${G.tel}">${G.phone}</a></p></div>
 <div id="box"><form id="form"><fieldset><legend>${t.topic}</legend>${t.picks.map((x,i)=>`<button type="button" data-pick="${i}">${x}</button>`).join('')}</fieldset>
 ${[['car',t.lCar,t.hCar,'autocomplete="off" maxlength="80"'],['name',t.lName,'','autocomplete="name" maxlength="80"'],['phone',t.lPhone,t.hPhone,'type="tel" autocomplete="tel" maxlength="30"']].map(([k,a,h,x])=>`<div class="f-${k}"><label for="${k}">${a}</label><input id="${k}" name="${k}" placeholder="${h}" ${x}><p class="err" data-err="${k}"></p></div>`).join('')}
 <div class="f-message"><label for="message">${t.fMsg}</label><textarea id="message" name="message" rows="2" maxlength="1000" placeholder="${t.hMsg}"></textarea><p class="err" data-err="message"></p></div>
 <button class="go" type="submit">${t.send}</button></form></div></section>
</main>
<footer id="contacts"><div class="foot"><div><img class="mark" src="logotipas.svg" width="837" height="363" alt=""><b class="fname">Pagulbis</b></div><div><h2>${t.menu}</h2>${menu}<a href="taisykles.html">${t.rules}</a><a href="privatumas.html">${t.priv}</a></div>
 <div><h2>${t.conH}</h2><p>${t.addr}<br>${t.far}</p><a class="big" href="${G.tel}">${G.phone}</a><a href="${e(G.map)}" target="_blank" rel="noopener">${t.map}</a><a href="${G.facebook}" target="_blank" rel="noopener">Facebook</a><a href="${G.instagram}" target="_blank" rel="noopener">Instagram</a></div></div><p class="end">Pagulbis. ${t.demo}</p></footer>
<dialog id="photo" aria-label="${t.galH}"><div id="big"></div><button type="button" id="prev" aria-label="${t.prev}">←</button><button type="button" id="next" aria-label="${t.next}">→</button><button type="button" id="shut">${t.shut}</button></dialog>
<dialog id="menu" aria-label="${t.menu}"><button type="button" id="hide">${t.shut}</button>${mark}<nav>${menu}</nav></dialog>
<div class="dock" id="dock"><a class="ringer" href="${G.tel}">${t.call}</a><a href="#form">${t.want}</a></div>`;
const choose=i=>{top=i;Base.keep('topic',i);for(const b of all('[data-pick]'))b.setAttribute('aria-pressed',+b.dataset.pick===i)};
for(const b of all('[data-pick]'))b.onclick=()=>choose(+b.dataset.pick);
for(const a of all('[data-topic]'))a.addEventListener('click',()=>choose(+a.dataset.topic));
choose(top);
// The names: pointing at one, or tapping it, shows that place.
const spot=i=>{if($('#view').dataset.on===String(i))return;$('#view').dataset.on=i;$('#view').innerHTML=shot(spots[i],'(min-width:900px) 46vw,100vw');$('#view .shot').onclick=()=>{look(show.indexOf(spots[i]));box.showModal()};for(const b of all('[data-spot]'))b.setAttribute('aria-pressed',+b.dataset.spot===i)};
for(const b of all('[data-spot]')){b.onclick=()=>spot(+b.dataset.spot);b.onpointerenter=v=>{if(v.pointerType==='mouse')spot(+b.dataset.spot)}}
// A tap on any photo shows it whole. Arrow keys, a swipe and the buttons go to the next one.
const box=$('#photo');let at=0,down=0;
const look=i=>{at=(i+show.length)%show.length;const n=show[at];$('#big').innerHTML=pic(n,SIZE[n][0]>SIZE[n][1]?'96vw':'(min-width:900px) 60vw,96vw',alt(n),true)};
spot(0);
for(const b of all('main [data-shot]'))b.onclick=()=>{look(+b.dataset.shot);box.showModal()};
$('#prev').onclick=()=>look(at-1);$('#next').onclick=()=>look(at+1);$('#shut').onclick=()=>box.close();
box.onclick=v=>{if(v.target===box||v.target.id==='big')box.close()};
box.onkeydown=v=>{if(v.key==='ArrowLeft')look(at-1);if(v.key==='ArrowRight')look(at+1)};
box.ontouchstart=v=>{down=v.touches[0].clientX};box.ontouchend=v=>{const d=v.changedTouches[0].clientX-down;if(Math.abs(d)>50)look(at+(d<0?1:-1))};
const list=$('#menu');$('#open').onclick=()=>list.showModal();$('#hide').onclick=()=>list.close();for(const a of all('#menu a'))a.addEventListener('click',()=>list.close());
const roll=$('#strip'),slide=k=>roll.scrollBy({left:k*roll.clientWidth*.7,behavior:'smooth'});$('#back').onclick=()=>slide(-1);$('#fwd').onclick=()=>slide(1);
const ends=()=>{$('#back').disabled=roll.scrollLeft<4;$('#fwd').disabled=roll.scrollLeft>roll.scrollWidth-roll.clientWidth-4};roll.onscroll=ends;ends();
// Headings rise into place once, when they come on screen. Without this the page is simply still.
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const o=new IntersectionObserver(x=>{for(const k of x)if(k.isIntersecting){k.target.classList.remove('wait');o.unobserve(k.target)}},{rootMargin:'0px 0px -8% 0px'});for(const h of all('main h2,.tale p')){if(h.getBoundingClientRect().top>innerHeight){h.classList.add('wait');o.observe(h)}}}
Base.form($('#form'),{marked:()=>[t.picks[top]],sent:v=>{$('#box').innerHTML=`<div class="done" id="form" tabindex="-1"><h3>${t.okH}</h3><dl>${[[t.topic,t.picks[top]],[t.fCar,v.car],[t.fMsg.replace(/ \(.*/,''),v.message],[t.fName,v.name],[t.fPhone,v.phone]].filter(x=>x[1]).map(([a,c])=>`<div><dt>${a}</dt><dd>${e(c)}</dd></div>`).join('')}</dl><p>${t.okP}</p><button type="button" class="redo" id="again">${t.again}</button></div>`;$('.done').focus();$('#again').onclick=()=>{Base.forget();$(`[data-lang=${lang}]`).click();$('#book').scrollIntoView()}}});
Base.dock($('#dock'),'#form','.done','footer');
});
