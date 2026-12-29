// The page itself, made for "Pagulbis": the barn by candlelight under a large name, the old house as a page of uneven photos, and a request written as one sentence.
Base.start((t,lang)=>{
const G=Base.G,e=Base.esc,$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
// Full width and height of every photo. The browser takes the smallest copy that is still sharp on its screen.
const size={sale:[3002,4002],kluonas:[1440,1920],sodas:[2000,2667],siena:[2000,1333],veranda:[2000,2662],virtuve:[2000,2656],miegamasis:[2000,2656],biblioteka:[2000,2656]};
const pic=(n,s,alt,first)=>{const[w,h]=size[n];return `<img src="photos/${n}-1200.jpg" srcset="${[480,800,1200,1600].filter(x=>x<w-200).map(x=>`photos/${n}-${x}.jpg ${x}w`).join()},photos/${n}.jpg ${w}w" sizes="${s}" width="${w}" height="${h}" alt="${e(alt)}" ${first?'fetchpriority="high" decoding="sync"':'loading="lazy" decoding="async"'}>`};
const room=['veranda','biblioteka','virtuve','miegamasis'],show=[['sale',t.altBarn],['kluonas',t.altR[0]],...room.map((r,i)=>[r,t.altR[i+1]]),['siena',t.altWall],['sodas',t.altGarden]];
let top=Base.kept('topic');if(!(top>=0&&top<4))top=0;
const rows=(x,c)=>`<dl class="${c}">${x.map(([a,b,c])=>`<div><dt>${a}<small>${c}</small></dt><dd>${b}</dd></div>`).join('')}</dl>`,shot=(n,s)=>{const i=show.findIndex(x=>x[0]===n);return `<button type="button" class="shot" data-shot="${i}" aria-label="${t.zoom}: ${e(show[i][1])}">${pic(n,s,'')}</button>`};
const menu=t.nav.map((x,i)=>`<a href="#${['fest','beds','facts','contacts'][i]}">${x}</a>`).join('');
// The mark is their own window: white shutters with slanting boards.
const slant=(x,d)=>[14,30,46,62,78].map(y=>`M${x} ${y+(d>0?0:14)}L${x+20} ${y+(d>0?14:0)}`).join(''),mark=`<svg class="mark" viewBox="0 0 120 112" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M30 6h60M34 12h52v84H34zM30 102h60M60 12v84M34 38h52M34 68h26M60 68h26M8 12h22v84H8zM90 12h22v84H90z${slant(9,1)}${slant(91,-1)}"/></svg>`;
$('#app').innerHTML=`
<main id="top"><section class="hero">${pic('sale','(min-width:960px) 100vw,130vw',t.altBarn,true)}
 <header><a class="home" href="#top" aria-label="Pagulbis">${mark}</a><nav>${menu}</nav><a class="tel" href="${G.tel}">${G.phone}</a><div class="langs">${['lt','en','ru'].map(l=>`<button type="button" data-lang="${l}">${l.toUpperCase()}</button>`).join('')}</div></header>
 <div class="say"><h1><span class="word">Pagulbis</span> <span class="what">${t.h1}</span></h1><div class="acts"><a class="go" id="want" href="#form">${t.want}</a><a class="see" href="#about">${t.see}</a><span class="demo">${t.demo}</span></div></div>
</section>
<section class="tale" id="about"><p>${t.tale}</p></section>
<section class="fest" id="fest"><div class="hall">${shot('kluonas','(min-width:960px) 64vw,100vw')}</div><div class="words"><h2>${t.festH}</h2><p>${t.festP}</p><p>${t.festQ}</p></div></section>
<section class="garden">${shot('sodas','(min-width:960px) 64vw,100vw')}<div class="words"><h2>${t.yardH}</h2><p>${t.yardP}</p><p>${t.yardQ}</p></div></section>
<section class="beds" id="beds">${shot('siena','100vw')}<div class="under"><div class="head"><h2>${t.bedH}</h2><p>${t.bedP}</p><p>${t.roomsP}</p></div>${rows(t.beds,'list')}</div></section>
<section class="rooms">${room.map((r,i)=>`<figure class="r${i}">${shot(r,'(min-width:960px) 54vw,100vw')}<figcaption><b>${t.rooms[i+1]}</b></figcaption></figure>`).join('')}</section>
<section class="facts" id="facts"><h2>${t.factsH}</h2><dl>${t.facts.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
<section class="rate"><p>${t.rateP}</p><a class="read" href="${e(G.reviewsUrl)}" target="_blank" rel="noopener">${t.revA}</a></section>
<section class="book" id="book"><div class="words"><h2>${t.formH}</h2><p>${t.formP} <a class="ring" href="${G.tel}">${G.phone}</a></p></div>
 <div id="box"><form id="form"><fieldset><legend>${t.topic}</legend>${t.picks.map((x,i)=>`<button type="button" data-pick="${i}">${x}</button>`).join('')}</fieldset>
 <div class="line"><label for="car">${t.lCar}</label><div class="slot wide"><input id="car" name="car" autocomplete="off" placeholder="${t.hCar}" maxlength="80"><p class="err" data-err="car"></p></div>
 <label for="name">${t.lName}</label><div class="slot"><input id="name" name="name" autocomplete="name" placeholder="${t.hName}" maxlength="80"><p class="err" data-err="name"></p></div>
 <label for="phone">${t.lPhone}</label><div class="slot"><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="${t.hPhone}" maxlength="30"><p class="err" data-err="phone"></p></div></div>
 <div class="note"><label class="extra" for="message">${t.fMsg}</label><textarea id="message" name="message" rows="2" maxlength="1000" placeholder="${t.hMsg}"></textarea><p class="err" data-err="message"></p>
 <button class="go" type="submit">${t.send}</button></div></form></div></section>
</main>
<footer id="contacts">${mark}<div class="where"><h2>${t.conH}</h2><p>${t.addr}<br>${t.far}</p><p class="links"><a href="${G.tel}">${G.phone}</a><a href="${e(G.map)}" target="_blank" rel="noopener">${t.map}</a><a href="${G.facebook}" target="_blank" rel="noopener">Facebook</a><a href="${G.instagram}" target="_blank" rel="noopener">Instagram</a></p></div>
 <p class="end"><a href="taisykles.html">${t.rules}</a><a href="privatumas.html">${t.priv}</a><span>${t.demo}</span></p></footer>
<dialog aria-label="${t.see}"><div id="big"></div><button type="button" id="prev" aria-label="${t.prev}">‹</button><button type="button" id="next" aria-label="${t.next}">›</button><button type="button" id="shut">${t.shut}</button></dialog>
<div class="dock" id="dock"><a href="${G.tel}">${t.call}</a><a href="#form">${t.ask}</a></div>`;
const choose=i=>{top=i;Base.keep('topic',i);for(const b of all('[data-pick]'))b.setAttribute('aria-pressed',+b.dataset.pick===i)};
for(const b of all('[data-pick]'))b.onclick=()=>choose(+b.dataset.pick);
choose(top);
// A tap on any photo shows it whole. Arrow keys, a swipe and the buttons go to the next one.
const box=$('dialog');let at=0,down=0;
const look=i=>{at=(i+show.length)%show.length;const[n,a]=show[at];$('#big').innerHTML=pic(n,n==='siena'?'96vw':'(min-width:960px) 70vw,96vw',a,true)};
for(const b of all('[data-shot]'))b.onclick=()=>{look(+b.dataset.shot);box.showModal()};
$('#prev').onclick=()=>look(at-1);$('#next').onclick=()=>look(at+1);$('#shut').onclick=()=>box.close();
box.onclick=v=>{if(v.target===box||v.target.id==='big')box.close()};
box.onkeydown=v=>{if(v.key==='ArrowLeft')look(at-1);if(v.key==='ArrowRight')look(at+1)};
box.ontouchstart=v=>{down=v.touches[0].clientX};box.ontouchend=v=>{const d=v.changedTouches[0].clientX-down;if(Math.abs(d)>50)look(at+(d<0?1:-1))};
Base.form($('#form'),{marked:()=>[t.picks[top]],sent:v=>{$('#box').innerHTML=`<div class="done" id="form" tabindex="-1"><h3>${t.okH}</h3><dl>${[[t.topic,t.picks[top]],[t.fCar,v.car],[t.fMsg.replace(/ \(.*/,''),v.message],[t.fName,v.name],[t.fPhone,v.phone]].filter(x=>x[1]).map(([a,c])=>`<div><dt>${a}</dt><dd>${e(c)}</dd></div>`).join('')}</dl><p>${t.okP}</p><button type="button" class="redo" id="again">${t.again}</button></div>`;$('.done').focus();$('#again').onclick=()=>{Base.forget();$(`[data-lang=${lang}]`).click();$('#book').scrollIntoView()}}});
Base.dock($('#dock'),'.hero','#form','.done','footer');
});
