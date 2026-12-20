const $=(s)=>document.querySelector(s);const load=async p=>{try{const r=await fetch(p);if(!r.ok)throw Error(r.status);return await r.json()}catch(e){return null}};const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));(async()=>{const profile=await load('data/profile.json');if(profile){document.querySelectorAll('[data-profile]').forEach(el=>{const k=el.dataset.profile;if(profile[k])el.textContent=profile[k]});if(profile.github)renderProjects(profile.github)}const socials=await load('data/socials.json');if(socials&&$('#socials'))$('#socials').innerHTML=socials.map(x=>`<a class="card social-card" href="${esc(x.url)}" target="_blank" rel="noopener"><span><strong>${esc(x.name)}</strong><small>${esc(x.handle||x.description||'Открыть профиль')}</small></span><span class="card-arrow">↗</span></a>`).join('');const wish=await load('data/wishlist.json');if(wish&&$('#wishlist'))$('#wishlist').innerHTML=wish.map(x=>`<article class="card"><span class="eyebrow">${esc(x.priority||'WISHLIST')}</span><h2>${esc(x.name)}</h2><p>${esc(x.description||'')}</p><p><strong>${esc(x.price||'Цена не указана')}</strong></p>${x.url?`<a class="text-link" href="${esc(x.url)}" target="_blank" rel="noopener">Посмотреть ↗</a>`:''}</article>`).join('');const setup=await load('data/setup.json');if(setup){const card=x=>`<article class="card setup-card">${x.image?`<img class="setup-photo" src="${esc(x.image)}" alt="${esc(x.name)}" loading="lazy">`:`<div class="setup-photo-placeholder" aria-hidden="true">${esc(x.category||'DEVICE')}</div>`}<span class="eyebrow">${esc(x.category||'DEVICE')}</span><h2>${esc(x.name)}</h2><p>${esc(x.description||'')}</p></article>`;const peripherals=setup.filter(x=>x.group==='Периферия'),parts=setup.filter(x=>x.group==='Комплектующие');if($('#setup-peripherals'))$('#setup-peripherals').innerHTML=peripherals.map(card).join('');if($('#setup-components'))$('#setup-components').innerHTML=parts.map(card).join('');if($('#setup'))$('#setup').innerHTML=setup.map(card).join('');}const activity=await load('data/activity.json');if(activity&&$('#activity'))$('#activity').innerHTML=activity.map(x=>`<article class="timeline-item"><time>${esc(x.date)}</time><h2>${esc(x.title)}</h2><p>${esc(x.description||'')}</p></article>`).join('');const music=await load('data/music.json');if(music){const t=$('[data-music="track"]'),a=$('[data-music="artist"]'),l=$('[data-music-link]');if(t)t.textContent=music.track||'Трек пока не указан';if(a)a.textContent=music.artist||'';if(l&&music.url){l.href=music.url;l.hidden=false}}const about=await load('data/about.json');if(about){if($('#interests'))$('#interests').innerHTML=(about.interests||[]).map(x=>`<span class="tag">${esc(x)}</span>`).join('');const rows=[['Возраст',profile?.age ? `${profile.age} лет` : ''],['Учёба',about.studying],['Игры',about.games?.join(', ')],['Фильмы',about.movies?.join(', ')],['Любимый цвет',about.favorite_color],['Часовой пояс',about.timezone]];const details=$('#about-details');if(details)details.innerHTML=rows.filter(x=>x[1]).map(x=>`<div class="about-detail"><span>${esc(x[0])}</span><strong>${esc(x[1])}</strong></div>`).join('');const artists=$('#about-artists');if(artists)artists.textContent=(about.music_genres||[]).join(' · ')+(about.artists?.length?' — '+about.artists.join(', '):'')}})();async function renderProjects(user){const root=$('#projects');if(!root)return;try{const r=await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?type=owner&sort=updated&per_page=100`);if(!r.ok)throw Error(r.status);const repos=await r.json();root.innerHTML=repos.map(x=>`<a class="card" href="${esc(x.html_url)}" target="_blank" rel="noopener"><span class="eyebrow">${esc(x.language||'REPOSITORY')}</span><h2>${esc(x.name)}</h2><p>${esc(x.description||'Описание пока не добавлено.')}</p><small class="muted">★ ${x.stargazers_count}　⑂ ${x.forks_count}</small><span class="card-arrow">↗</span></a>`).join('')||'<article class="card">Публичные проекты пока не найдены.</article>'}catch(e){root.innerHTML='<article class="card">Не удалось загрузить GitHub. Проверь логин в data/profile.json.</article>'}}const toggle=$('.menu-toggle');if(toggle)toggle.addEventListener('click',()=> $('nav')?.classList.toggle('open'));const year=$('#year');if(year)year.textContent=new Date().getFullYear();if(matchMedia('(pointer:fine)').matches){const glow=$('.cursor-glow');addEventListener('pointermove',e=>{if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'}})}if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const glitch=()=>{document.body.classList.add('glitching');setTimeout(()=>document.body.classList.remove('glitching'),240);setTimeout(glitch,18000+Math.random()*26000)};setTimeout(glitch,12000+Math.random()*12000)}
// Home-only ambient particles and rotating 3D wireframe polyhedra.
(()=>{
 const canvas=document.getElementById('hero-canvas');
 if(!canvas)return;
 const ctx=canvas.getContext('2d');let w=0,h=0,dpr=1,raf=0,t=0,stars=[];
 const shapes=[
  {x:.73,y:.38,r:82,type:'icosa',speed:.003,phase:0},
  {x:.88,y:.68,r:48,type:'cube',speed:-.004,phase:1.2},
  {x:.59,y:.76,r:35,type:'octa',speed:.005,phase:2.1}
 ];
 const data={
  cube:{v:[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],e:[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]},
  octa:{v:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],e:[[0,2],[2,1],[1,3],[3,0],[0,4],[2,4],[1,4],[3,4],[0,5],[2,5],[1,5],[3,5]]},
  icosa:{v:(()=>{const p=(1+Math.sqrt(5))/2;return [[-1,p,0],[1,p,0],[-1,-p,0],[1,-p,0],[0,-1,p],[0,1,p],[0,-1,-p],[0,1,-p],[p,0,-1],[p,0,1],[-p,0,-1],[-p,0,1]]})(),e:[[0,11],[0,5],[0,1],[0,7],[0,10],[1,5],[5,11],[11,10],[10,7],[7,1],[1,9],[5,9],[11,4],[10,2],[7,6],[1,8],[3,9],[3,4],[3,2],[3,6],[3,8],[4,9],[4,2],[2,10],[6,7],[6,8],[8,9]]}
 };
 function resize(){const r=canvas.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(devicePixelRatio||1,1.7);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);stars=Array.from({length:Math.max(45,Math.floor(w*h/9000))},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.1+.2,a:Math.random()*.32+.08,v:Math.random()*.18+.035}));}
 function rotate(v,a,b){let [x,y,z]=v;let ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);let y1=y*ca-z*sa,z1=y*sa+z*ca;return [x*cb+z1*sb,y1,-x*sb+z1*cb]}
 function drawShape(s){const g=data[s.type],a=t*s.speed+s.phase,b=t*s.speed*.72+s.phase*.6;const projected=g.v.map(v=>{const q=rotate(v,a,b),depth=3.8+q[2]*.55,scale=s.r/depth*2.15;return [w*s.x+q[0]*scale,h*s.y+q[1]*scale,depth]});ctx.beginPath();for(const [i,j] of g.e){ctx.moveTo(...projected[i].slice(0,2));ctx.lineTo(...projected[j].slice(0,2));}ctx.stroke();for(const q of projected){ctx.beginPath();ctx.arc(q[0],q[1],1.2,0,Math.PI*2);ctx.fill();}}
 function draw(){t+=1;ctx.clearRect(0,0,w,h);for(const p of stars){p.y-=p.v;if(p.y<0){p.y=h;p.x=Math.random()*w;}ctx.fillStyle=`rgba(205,220,244,${p.a})`;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}ctx.lineWidth=.85;ctx.strokeStyle='rgba(126,164,215,.34)';ctx.fillStyle='rgba(156,190,232,.48)';shapes.forEach(drawShape);raf=requestAnimationFrame(draw);}
 resize();addEventListener('resize',resize);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)draw();else {ctx.strokeStyle='rgba(126,164,215,.3)';shapes.forEach(drawShape)}
})();

// Live public GitHub events and periodically refreshed Steam data.
(async()=>{
  const ghRoot=$('#github-activity');
  if(ghRoot){
    const user=(await load('data/profile.json'))?.github||'W0nez';
    const renderGitHub=async()=>{
      try{
        const response=await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/events/public?per_page=15`,{headers:{'Accept':'application/vnd.github+json'}});
        if(!response.ok)throw Error(response.status);
        const events=await response.json();
        const labels={PushEvent:'Опубликовал коммиты',CreateEvent:'Создал ветку или репозиторий',PullRequestEvent:'Работа с pull request',IssuesEvent:'Обновил issue',ReleaseEvent:'Выпустил релиз',WatchEvent:'Добавил репозиторий в избранное',ForkEvent:'Создал форк',PublicEvent:'Открыл репозиторий'};
        ghRoot.innerHTML=events.length?events.map(event=>{
          const repo=event.repo?.name||'GitHub';
          let detail='';
          if(event.type==='PushEvent')detail=`${event.payload?.size||event.payload?.commits?.length||1} комм. ${event.payload?.ref?`в ${event.payload.ref.replace('refs/heads/','')}`:''}`;
          else if(event.type==='CreateEvent')detail=`${esc(event.payload?.ref_type||'объект')}${event.payload?.ref?': '+esc(event.payload.ref):''}`;
          else if(event.type==='PullRequestEvent')detail=esc(event.payload?.pull_request?.title||'Pull request');
          else if(event.type==='IssuesEvent')detail=esc(event.payload?.issue?.title||'Issue');
          else if(event.type==='ReleaseEvent')detail=esc(event.payload?.release?.tag_name||'Release');
          return `<article class="timeline-item"><time>${new Date(event.created_at).toLocaleString('ru-RU',{dateStyle:'medium',timeStyle:'short'})}</time><h2>${esc(labels[event.type]||event.type)}</h2><p><a href="https://github.com/${encodeURIComponent(repo)}" target="_blank" rel="noopener">${esc(repo)}</a>${detail?' · '+detail:''}</p></article>`;
        }).join(''):'<p class="muted">Публичных событий пока нет.</p>';
        const stamp=$('#github-updated');if(stamp)stamp.textContent='Обновлено: '+new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
      }catch(error){ghRoot.innerHTML='<p class="muted">Не удалось загрузить публичную активность GitHub. Попробуй обновить страницу позже.</p>';}
    };
    await renderGitHub();
    setInterval(renderGitHub,10*60*1000);
  }
  const steamRoot=$('#steam-status'),gamesRoot=$('#steam-activity');
  if(steamRoot){
    const renderSteam=async()=>{
      const steam=await load('data/steam.json');
      if(!steam){steamRoot.innerHTML='<p class="muted">Не удалось прочитать данные Steam.</p>';return;}
      const online=Number(steam.personastate)>0;
      steamRoot.innerHTML=`<div class="steam-status-main"><span class="status-dot ${online?'online':''}"></span><div><strong>${esc(steam.personaname||'Wonex2249')}</strong><small>${esc(steam.status||'Статус неизвестен')}${steam.current_game?' · Сейчас играет в '+esc(steam.current_game):''}</small></div></div><a class="text-link" href="${esc(steam.profile_url||'https://steamcommunity.com/id/Wonex2249/')}" target="_blank" rel="noopener">Профиль ↗</a>`;
      const updated=$('#steam-updated');if(updated)updated.textContent=steam.updated_at?'Обновлено: '+new Date(steam.updated_at).toLocaleString('ru-RU',{dateStyle:'short',timeStyle:'short'}):'Ожидает настройки автообновления';
      const games=steam.recently_played||[];
      gamesRoot.innerHTML=games.length?games.map(game=>`<article class="card steam-game">${game.icon?`<img src="${esc(game.icon)}" alt="" loading="lazy">`:''}<div><h2>${esc(game.name)}</h2><p>За 2 недели: ${Math.round((game.playtime_2weeks||0)/60*10)/10} ч</p><small class="muted">Всего: ${Math.round((game.playtime_forever||0)/60*10)/10} ч</small><p><a class="text-link" href="${esc(game.url||'https://store.steampowered.com/')}" target="_blank" rel="noopener">Страница игры ↗</a></p></div></article>`).join(''):'<article class="card"><p class="muted">Недавно запущенные игры пока не получены. Проверь публичность игровых данных Steam и настройку GitHub Actions.</p></article>';
    };
    await renderSteam();
    setInterval(renderSteam,5*60*1000);
  }
})();
