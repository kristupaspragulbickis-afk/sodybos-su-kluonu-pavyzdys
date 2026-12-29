// The page itself, made for "Pagulbis": white shutters like the ones on their house close and open on the room the visitor picks.
Base.start((t,lang)=>{
const G=Base.G,e=Base.esc,$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const tall={w:1200,h:1593},pic=(n,s,alt,o)=>Base.pic(n,s,{alt,...o}),shot=['kluonas','veranda','biblioteka','virtuve','miegamasis','sodas'],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let at=Base.kept('room'),top=Base.kept('topic');if(!(at>=0&&at<6))at=0;if(!(top>=0&&top<4))top=0;
const rows=(x,c)=>`<dl class="${c}">${x.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
$('#app').innerHTML=`
<header><a class="name" href="#top">Pagulbis</a><a class="tel" href="${G.tel}">${G.phone}</a><div class="langs">${['lt','en','ru'].map(l=>`<button type="button" data-lang="${l}">${l.toUpperCase()}</button>`).join('')}</div></header>
<main id="top"><section class="house">
 <div class="say"><h1>${t.h1}</h1><p>${t.lead} <span class="demo">${t.demo}</span></p></div>
 <div class="window shut"><div class="view"></div><i class="left"></i><i class="right"></i></div>
 <div class="rooms"><h2 id="look">${t.pickH}</h2><div role="group" aria-labelledby="look">${t.rooms.map((r,i)=>`<button type="button" data-room="${i}">${r}</button>`).join('')}</div><p class="tell" aria-live="polite"></p><a class="go" id="want" href="#form">${t.want}</a></div>
</section>
<section class="barn"><div class="pair2"><h2>${t.barnH}</h2><p>${t.barnP}</p>${rows(t.barn,"parts")}</div>${pic('zvakes','(min-width:960px) 42vw,100vw',t.altBarn,tall)}</section>
<section class="rate"><h2>${t.rateH}</h2><ul>${t.rate.map(([n,w])=>`<li><b>${n}</b>${w}</li>`).join('')}</ul><a class="read" href="${e(G.reviewsUrl)}" target="_blank" rel="noopener">${t.revA}</a></section>
<section class="beds">${pic('siena','(min-width:960px) 58vw,100vw',t.altWall)}<div><h2>${t.bedH}</h2>${rows(t.beds,'parts')}<p>${t.bedP}</p></div></section>
<section class="garden"><div><h2>${t.gardenH}</h2><p>${t.gardenP}</p><h3>${t.knowH}</h3>${rows(t.know,'facts')}</div>${pic('sodas','(min-width:960px) 42vw,100vw',t.altGarden,tall)}</section>
<section class="book" id="book"><div class="words"><h2>${t.formH}</h2><p>${t.formP}</p><p class="ring"><a href="${G.tel}">${G.phone}</a></p></div>
 <div id="box"><form id="form"><fieldset><legend>${t.topic}</legend>${t.picks.map((x,i)=>`<button type="button" data-pick="${i}">${x}</button>`).join('')}</fieldset>
 <div class="pair"><div><label for="car">${t.fCar}</label><input id="car" name="car" autocomplete="off" placeholder="${t.hCar}" maxlength="80"><p class="err" data-err="car"></p></div>
 <div><label for="phone">${t.fPhone}</label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="30"><p class="err" data-err="phone"></p></div></div>
 <label for="name">${t.fName}</label><input id="name" name="name" autocomplete="name" maxlength="80"><p class="err" data-err="name"></p>
 <label for="message">${t.fMsg}</label><textarea id="message" name="message" rows="3" maxlength="1000" placeholder="${t.hMsg}"></textarea><p class="err" data-err="message"></p>
 <button class="go" type="submit">${t.send}</button></form></div></section>
</main>
<footer id="contacts"><h2>${t.conH}</h2><p>${t.addr} ${t.far}</p><p class="links"><a href="${G.tel}">${G.phone}</a><a href="${e(G.map)}" target="_blank" rel="noopener">${t.map}</a><a href="${G.facebook}" target="_blank" rel="noopener">Facebook</a><a href="${G.instagram}" target="_blank" rel="noopener">Instagram</a></p><p class="demo">${t.demo}</p></footer>
<div class="dock" id="dock"><a href="${G.tel}">${t.call}</a><a href="#form">${t.ask}</a></div>`;
const press=(k,i)=>{for(const b of all(`[data-${k}]`))b.setAttribute('aria-pressed',+b.dataset[k]===i)},box=$('.window');
const choose=i=>{top=i;Base.keep('topic',i);press('pick',i)};
let turn=0;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// Shutters close, the room behind them changes, and they open when its photo is ready (or after 1.2 s on a slow connection).
const look=async i=>{const mine=++turn;at=i;Base.keep('room',i);press('room',i);$('.tell').textContent=t.says[i];
 const first=!$('.view img');if(!first&&!still){box.classList.add('shut');await wait(380);if(mine!==turn)return}
 $('.view').innerHTML=pic(shot[i],'(min-width:960px) 34vw,68vw',t.altR[i],{...tall,first:true});
 if(!still)await Promise.race([$('.view img').decode().catch(()=>{}),wait(1200)]);if(mine!==turn)return;
 if(first&&!still)await wait(120);box.classList.remove('shut')};
for(const b of all('[data-room]'))b.onclick=()=>look(+b.dataset.room);
for(const b of all('[data-pick]'))b.onclick=()=>choose(+b.dataset.pick);
look(at);choose(top);
Base.form($('#form'),{marked:()=>[t.picks[top]],sent:v=>{$('#box').innerHTML=`<div class="done" id="form" tabindex="-1"><h3>${t.okH}</h3><dl>${[[t.topic,t.picks[top]],[t.fCar,v.car],[t.fMsg.replace(/ \(.*/,''),v.message],[t.fName,v.name],[t.fPhone,v.phone]].filter(x=>x[1]).map(([a,c])=>`<div><dt>${a}</dt><dd>${e(c)}</dd></div>`).join('')}</dl><p>${t.okP}</p><button type="button" class="redo" id="again">${t.again}</button></div>`;$('.done').focus();$('#again').onclick=()=>{Base.forget();$(`[data-lang=${lang}]`).click();$('#book').scrollIntoView()}}});
Base.dock($('#dock'),'.window','#form','.done','footer','#want');
});
