// The page itself, made for "Pagulbis": their own photos carry it. The barn by candlelight opens the page, the rooms follow as large photos.
Base.start((t,lang)=>{
const G=Base.G,e=Base.esc,$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const tall={w:1200,h:1593},pic=(n,s,alt,o)=>Base.pic(n,s,{alt,...o}),room=['veranda','biblioteka','virtuve','miegamasis'],show=[['zvakes',t.altBarn],['kluonas',t.altR[0]],...room.map((r,i)=>[r,t.altR[i+1]]),['siena',t.altWall],['sodas',t.altGarden]];
let top=Base.kept('topic');if(!(top>=0&&top<4))top=0;
const rows=(x,c)=>`<dl class="${c}">${x.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`,shot=(n,s)=>{const i=show.findIndex(x=>x[0]===n);return `<button type="button" class="shot" data-shot="${i}" aria-label="${t.zoom}: ${e(show[i][1])}">${pic(n,s,'',n==='siena'?{}:tall)}</button>`};
const menu=t.nav.map((x,i)=>`<a href="#${['fest','rooms','beds','contacts'][i]}">${x}</a>`).join('');
$('#app').innerHTML=`
<main id="top"><section class="hero">${pic('zvakes','(min-width:960px) 100vw,130vw',t.altBarn,{...tall,first:true})}
 <header><a class="name" href="#top">Pagulbis</a><nav>${menu}</nav><a class="tel" href="${G.tel}">${G.phone}</a><div class="langs">${['lt','en','ru'].map(l=>`<button type="button" data-lang="${l}">${l.toUpperCase()}</button>`).join('')}</div></header>
 <div class="say"><h1>${t.h1}</h1><p>${t.lead}</p><div class="acts"><a class="go" id="want" href="#form">${t.want}</a><a class="see" href="#rooms">${t.see}</a></div></div><p class="demo">${t.demo}</p>
</section>
<section class="fest" id="fest"><div class="words"><h2>${t.barnH}</h2><p class="big">${t.barnP}</p>${rows(t.barn,'parts')}</div>${rows(t.fits,'fits')}<div class="hall">${shot('kluonas','(min-width:960px) 50vw,100vw')}</div></section>
<section class="rooms" id="rooms"><h2>${t.roomsH}</h2><div class="row">${room.map((r,i)=>`<figure>${shot(r,'(min-width:960px) 24vw,74vw')}<figcaption><b>${t.rooms[i+1]}</b>${t.says[i+1]}</figcaption></figure>`).join('')}</div></section>
<section class="beds" id="beds">${shot('siena','(min-width:960px) 60vw,100vw')}<div class="words"><h2>${t.bedH}</h2>${rows(t.beds,'parts')}<p>${t.bedP}</p></div></section>
<section class="garden"><div class="words"><h2>${t.gardenH}</h2><p class="big">${t.gardenP}</p><h3>${t.knowH}</h3>${rows(t.know,'facts')}</div>${shot('sodas','(min-width:960px) 42vw,100vw')}</section>
<section class="rate"><h2>${t.rateH}</h2><ul>${t.rate.map(([n,w])=>`<li><b>${n}</b>${w}</li>`).join('')}</ul><a class="read" href="${e(G.reviewsUrl)}" target="_blank" rel="noopener">${t.revA}</a></section>
<section class="book" id="book"><div class="words"><h2>${t.formH}</h2><div><p class="big">${t.formP}</p><p class="ring"><a href="${G.tel}">${G.phone}</a></p></div></div>
 <div id="box"><form id="form"><fieldset><legend>${t.topic}</legend>${t.picks.map((x,i)=>`<button type="button" data-pick="${i}">${x}</button>`).join('')}</fieldset>
 <div class="trio"><div><label for="car">${t.fCar}</label><input id="car" name="car" autocomplete="off" placeholder="${t.hCar}" maxlength="80"><p class="err" data-err="car"></p></div>
 <div><label for="phone">${t.fPhone}</label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="30"><p class="err" data-err="phone"></p></div>
 <div><label for="name">${t.fName}</label><input id="name" name="name" autocomplete="name" maxlength="80"><p class="err" data-err="name"></p></div></div>
 <label for="message">${t.fMsg}</label><textarea id="message" name="message" rows="3" maxlength="1000" placeholder="${t.hMsg}"></textarea><p class="err" data-err="message"></p>
 <button class="go" type="submit">${t.send}</button></form></div></section>
</main>
<footer id="contacts"><div class="where"><h2>${t.conH}</h2><p>${t.addr}<br>${t.far}</p></div>
 <p class="links"><a href="${G.tel}">${G.phone}</a><a href="${e(G.map)}" target="_blank" rel="noopener">${t.map}</a></p><p class="links"><a href="${G.facebook}" target="_blank" rel="noopener">Facebook</a><a href="${G.instagram}" target="_blank" rel="noopener">Instagram</a></p><nav class="links">${menu}</nav>
 <p class="end"><span>Pagulbis</span><a href="privatumas.html">${t.priv}</a><span>${t.demo}</span></p></footer>
<dialog aria-label="${t.see}"><div id="big"></div><button type="button" id="prev" aria-label="${t.prev}">‹</button><button type="button" id="next" aria-label="${t.next}">›</button><button type="button" id="shut">${t.shut}</button></dialog>
<div class="dock" id="dock"><a href="${G.tel}">${t.call}</a><a href="#form">${t.ask}</a></div>`;
const choose=i=>{top=i;Base.keep('topic',i);for(const b of all('[data-pick]'))b.setAttribute('aria-pressed',+b.dataset.pick===i)};
for(const b of all('[data-pick]'))b.onclick=()=>choose(+b.dataset.pick);
choose(top);
// A tap on any photo shows it whole. Arrow keys, a swipe and the buttons go to the next one.
const box=$('dialog');let at=0,down=0;
const look=i=>{at=(i+show.length)%show.length;const[n,a]=show[at];$('#big').innerHTML=pic(n,'90vw',a,{...(n==='siena'?{}:tall),first:true})};
for(const b of all('[data-shot]'))b.onclick=()=>{look(+b.dataset.shot);box.showModal()};
$('#prev').onclick=()=>look(at-1);$('#next').onclick=()=>look(at+1);$('#shut').onclick=()=>box.close();
box.onclick=v=>{if(v.target===box||v.target.id==='big')box.close()};
box.onkeydown=v=>{if(v.key==='ArrowLeft')look(at-1);if(v.key==='ArrowRight')look(at+1)};
box.ontouchstart=v=>{down=v.touches[0].clientX};box.ontouchend=v=>{const d=v.changedTouches[0].clientX-down;if(Math.abs(d)>50)look(at+(d<0?1:-1))};
Base.form($('#form'),{marked:()=>[t.picks[top]],sent:v=>{$('#box').innerHTML=`<div class="done" id="form" tabindex="-1"><h3>${t.okH}</h3><dl>${[[t.topic,t.picks[top]],[t.fCar,v.car],[t.fMsg.replace(/ \(.*/,''),v.message],[t.fName,v.name],[t.fPhone,v.phone]].filter(x=>x[1]).map(([a,c])=>`<div><dt>${a}</dt><dd>${e(c)}</dd></div>`).join('')}</dl><p>${t.okP}</p><button type="button" class="redo" id="again">${t.again}</button></div>`;$('.done').focus();$('#again').onclick=()=>{Base.forget();$(`[data-lang=${lang}]`).click();$('#book').scrollIntoView()}}});
Base.dock($('#dock'),'.hero','#form','.done','footer');
});
