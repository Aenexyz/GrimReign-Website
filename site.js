"use strict";
const $=i=>document.getElementById(i);
// ---------- gallery: painted scenes and real screenshots ----------
const PICS=[
 ['play_sorcerer_boss','The Sorcerer throws a Fireball at Asterion, boss of floor 90',1],['art_heroes','Six heroes at the mouth of the dungeon'],['play_ranger_bear','The Ranger calls a bear into the fight',1],['art_rimewing','Rimewing in the Frozen Halls'],
 ['duel_assassin_gravecaller','Assassin against Gravecaller: Haunting Skulls',1],['art_village','Hearthstead, the village above'],['duel_sorcerer_ranger','Sorcerer against Ranger: Ice Lances',1],['art_arena','A duel in the arena'],
 ['play_knight_dawn','The Knight’s ultimate, Sword of Dawn',1],['art_crypt','The dead are patient, loyal and free'],['duel_knight_warrior','Knight against Warrior, blade to blade',1],['art_valroth','Valroth, the Digging King'],
 ['game_town','The dungeon entrance in Hearthstead',1],['game_bag','Your gear, colored by rarity',1],['game_skills','One of the skill trees',1]];
$('strip').innerHTML=PICS.map(([f,t,g],i)=>`<button data-i="${i}" aria-label="Enlarge: ${t}"><img src="img/${f}.webp" width="1600" height="900" alt="" ${i>1?'loading="lazy"':''}><span>${t}<em>${g?'In the game':'Artwork'}</em></span></button>`).join('');
const S=$('strip'),step=()=>S.children[1].offsetLeft-S.children[0].offsetLeft;
$('gl').onclick=()=>S.scrollBy({left:-step(),behavior:'smooth'});$('gr').onclick=()=>S.scrollBy({left:step(),behavior:'smooth'});
const ends=()=>{$('gl').disabled=S.scrollLeft<8;$('gr').disabled=S.scrollLeft>S.scrollWidth-S.clientWidth-8};S.addEventListener('scroll',ends,{passive:true});addEventListener('resize',ends);ends();
let at=0;const D=$('big'),show=i=>{at=(i+PICS.length)%PICS.length;$('bi').src=`img/${PICS[at][0]}.webp`;$('bi').alt=$('bt').textContent=PICS[at][1]};
S.onclick=e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);D.showModal()}};
$('bx').onclick=()=>D.close();D.onclick=e=>{if(e.target===D)D.close()};
D.onkeydown=e=>{if(e.key=='ArrowRight')show(at+1);if(e.key=='ArrowLeft')show(at-1)};
let tx=null;D.addEventListener('touchstart',e=>{tx=e.touches.length==1?e.touches[0].clientX:null},{passive:true});
D.addEventListener('touchend',e=>{if(tx==null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(at+(d<0?1:-1));tx=null});
// ---------- classes ----------
$('cls').innerHTML=[['knight','Knight','Steel, shield and stubbornness. Stands in the middle and does not move.','Blade, Bulwark, Crusade','#5b5346'],['ranger','Ranger','Kills from across the room and is gone before the body falls.','Marksman, Trickster, Wild','#4a5a34'],['sorcerer','Sorcerer','Fire, frost and storm. Very little armor, very few survivors.','Fire, Frost, Storm','#7a3a1e'],['gravecaller','Gravecaller','Never fights alone. The dead are patient, loyal and free.','Bone, Blood, Shade','#4b3a66'],['assassin','Assassin','Two short blades and no patience. Gone before the second drop lands.','Blades, Shadow, Venom','#5a2430'],['warrior','Warrior','One sword, both hands. Whatever it reaches does not get up.','Fury, Might, Will','#6b4526']]
 .map(([k,n,t,s,c])=>`<article class="cl" style="--c:${c}"><img src="img/hero_${k}.webp" alt="" loading="lazy"><h3>${n}</h3><p>${t}</p><p class="dim">${s}</p></article>`).join('');
// ---------- top bar, and only one Play button in view at a time ----------
const bar=$('bar'),on=()=>bar.classList.toggle('on',scrollY>innerHeight*.6);addEventListener('scroll',on,{passive:true});on();
// ---------- embers over the campfire ----------
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('ash'),g=c.getContext('2d');let w,h,P=[],vis=1,last=0;
const size=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight};size();addEventListener('resize',size);
const born=a=>({x:w/2+(Math.random()-.5)*w*(a?1:.3),y:a?Math.random()*h:h*.8,v:18+Math.random()*46,s:.7+Math.random()*1.7,p:Math.random()*6.3,l:1});
const n=Math.min(70,w/14|0);for(let i=0;i<n;i++)P.push(born(1));
new IntersectionObserver(e=>{if(vis=e[0].isIntersecting)requestAnimationFrame(go)}).observe(c);
function go(t){if(!vis)return;const dt=Math.min(.05,(t-last)/1000);last=t;g.clearRect(0,0,w,h);for(let i=0;i<n;i++){const q=P[i];q.y-=q.v*dt;q.x+=Math.sin(t/900+q.p)*14*dt;q.l-=dt*.1;if(q.y<-5||q.l<=0)P[i]=born();g.globalAlpha=Math.max(0,q.l)*(.55+.45*Math.sin(t/160+q.p));g.fillStyle='#ffa04a';g.beginPath();g.arc(q.x,q.y,q.s,0,7);g.fill()}requestAnimationFrame(go)}})();
