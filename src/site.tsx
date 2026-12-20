import React,{useEffect,useState} from 'react';
import { createPortal } from 'react-dom';
import { GlassButton as LiquidGlassButton, GlassCard as LiquidGlassCard } from '@/components/liquid-glass';
import { ThreeBackground } from '@/components/ThreeBackground';
import { supabase, supabaseConfigured } from '@/lib/supabase';
import * as tus from 'tus-js-client';
type Page='home'|'about'|'setup'|'projects'|'activity'|'music'|'wishlist'|'guestbook';
const base=import.meta.env.BASE_URL;
const pages:{id:Page;label:string;href:string}[]=[{id:'home',label:'Главная',href:base},{id:'about',label:'Обо мне',href:`${base}about.html`},{id:'setup',label:'Сетап',href:`${base}setup.html`},{id:'projects',label:'Проекты',href:`${base}projects.html`},{id:'activity',label:'Активность',href:`${base}activity.html`},{id:'music',label:'Музыка',href:`${base}music.html`},{id:'wishlist',label:'Wishlist',href:`${base}wishlist.html`},{id:'guestbook',label:'Гостевая книга',href:`${base}guestbook.html`}];
const path=location.pathname.replace(/\/+$/,'')||'/';const page:Page=pages.find(p=>p.href.replace(/\/+$/,'')===path)?.id||'home';
function GlassCard({children,className=''}:{children:React.ReactNode;className?:string}){return <LiquidGlassCard tint={0.62} className={`p-6 ${className}`}>{children}</LiquidGlassCard>}
function GlassButton({children,href}:{children:React.ReactNode;href:string}){return <LiquidGlassButton asChild material="tinted" className="site-white-button bg-white text-black"><a href={href}>{children}</a></LiquidGlassButton>}
function Layout({children}:{children:React.ReactNode}){
 const [menuOpen,setMenuOpen]=useState(false);
 const [liteMode,setLiteMode]=useState(()=>{try{return localStorage.getItem('w0nez-lite-mode')==='true'}catch{return false}});
 useEffect(()=>{document.documentElement.classList.toggle('lite-mode',liteMode);try{localStorage.setItem('w0nez-lite-mode',String(liteMode))}catch{}},[liteMode]);
 useEffect(()=>{const closeOnEscape=(event:KeyboardEvent)=>{if(event.key==='Escape')setMenuOpen(false)};window.addEventListener('keydown',closeOnEscape);return()=>window.removeEventListener('keydown',closeOnEscape)},[]);
 useEffect(()=>{document.body.style.overflow=menuOpen?'hidden':'';return()=>{document.body.style.overflow=''}},[menuOpen]);
 return <>{!liteMode&&<ThreeBackground/>}<header className="topbar">
  <a className="brand" href={base}>W0nex<span className="brand-cursor">_</span></a>
  <div className="header-controls">
   <button type="button" className="menu-toggle" aria-label="Открыть меню" aria-expanded={menuOpen} aria-controls="site-menu" onClick={()=>setMenuOpen(true)}><span/><span/><span/></button>
  </div>
 </header>
 {menuOpen&&createPortal(<div className="site-menu-overlay" onClick={()=>setMenuOpen(false)}>
  <section className="site-menu-panel" id="site-menu" role="dialog" aria-modal="true" aria-label="Навигация" onClick={event=>event.stopPropagation()}>
   <div className="site-menu-top"><a className="brand" href={base}>W0nex<span className="brand-cursor">_</span></a><button type="button" className="menu-close" aria-label="Закрыть меню" onClick={()=>setMenuOpen(false)}>×</button></div>
   <p className="menu-heading">НАВИГАЦИЯ</p>
   <nav aria-label="Основная навигация">{pages.map(p=><a className={p.id===page?'active':''} href={p.href} key={p.id} onClick={()=>setMenuOpen(false)}>{p.label}<span>↗</span></a>)}</nav>
   <div className="menu-divider"/>
   <button type="button" className="lite-mode-toggle" role="switch" aria-checked={liteMode} onClick={()=>setLiteMode(v=>!v)}><span><strong>Лёгкая версия</strong><small>Без 3D и тяжёлых эффектов</small></span><span className={`mode-switch${liteMode?' enabled':''}`} aria-hidden="true"><i/></span></button>
  </section>
 </div>,document.body)}
 <main>{children}</main></>;
}
function Heading({title,subtitle}:{title:string;subtitle:string}){return <div className="page-heading"><p className="eyebrow">W0NEZ / PERSONAL</p><h1>{title}</h1><p>{subtitle}</p></div>}
const socialLinks=[
 {name:'GitHub',detail:'Проекты и исходный код',url:'https://github.com/W0nez',symbol:'GH'},
 {name:'Steam',detail:'Игровой профиль',url:'https://steamcommunity.com/id/Wonex2249/',symbol:'S'},
 {name:'Steam — добавить в друзья',detail:'Ссылка-приглашение',url:'https://s.team/p/hrfq-gwkj/dnjtfvfb',symbol:'+'},
 {name:'Telegram',detail:'Личный профиль · @wonexzxc',url:'https://t.me/wonexzxc',symbol:'TG'},
 {name:'Telegram-канал',detail:'Публикации и обновления',url:'https://t.me/wonexzxcc',symbol:'↗'},
 {name:'Анонимные сообщения',detail:'Оставить сообщение',url:'http://t.me/anonaskbot?start=slphr',symbol:'?'},
 {name:'YouTube',detail:'Мой канал',url:'https://youtube.com/@wonex01?si=tjqs83eHzGM-ov3g',symbol:'▶'},
 {name:'Twitch',detail:'Стриминговый профиль',url:'https://twitch.tv/wonex_xd',symbol:'TW'},
 {name:'TikTok',detail:'Короткие видео',url:'https://www.tiktok.com/@this_is_wonex?_r=1&_t=ZP-93cRDpGU1Ve',symbol:'TT'},
 {name:'Discord',detail:'Сервер сообщества',url:'https://discord.gg/urgjBdF8',symbol:'D'},
 {name:'Blinkmap',detail:'Моя карта',url:'https://blinkmap.com/s/i588793720',symbol:'◎'},
 {name:'Яндекс Музыка',detail:'Любимый трек — KYLÖM',url:'https://music.yandex.ru/album/45470385/track/159629321',symbol:'♫'}
];
function Home(){return <><div className="hero"><p className="eyebrow">PERSONAL SPACE / 2026</p><h1>Привет, я <span>W0nez</span></h1><p className="lead">Программирование, игры и технологии</p><div className="actions"><GlassButton href={`${base}about.html`}>Обо мне ↗</GlassButton><GlassButton href={`${base}projects.html`}>Мои проекты ↗</GlassButton></div></div>
 <section className="social-section" aria-labelledby="social-heading"><div className="social-section-heading"><div><p className="eyebrow">FIND ME ONLINE</p><h2 id="social-heading">Мои ссылки</h2></div><p>Все мои профили и площадки в одном месте.</p></div>
  <div className="social-links-grid">{socialLinks.map(link=><a className="social-link-card" href={link.url} target="_blank" rel="noopener noreferrer" key={link.name}><span className="social-link-symbol" aria-hidden="true">{link.symbol}</span><span className="social-link-copy"><strong>{link.name}</strong><small>{link.detail}</small></span><span className="social-link-arrow" aria-hidden="true">↗</span></a>)}</div>
 </section><div className="grid home-feature-grid"><GlassCard><p className="eyebrow">GITHUB</p><h2>Разработка</h2><p>Мои проекты и эксперименты с технологиями</p><GlassButton href={`${base}projects.html`}>Открыть проекты</GlassButton></GlassCard><GlassCard><p className="eyebrow">ACTIVITY</p><h2>Активность</h2><p>Steam и GitHub в одном месте</p><GlassButton href={`${base}activity.html`}>Посмотреть</GlassButton></GlassCard></div></>}
function About(){const [d,s]=useState<any>(null),[p,sp]=useState<any>(null);useEffect(()=>{Promise.all([fetch(`${base}data/about.json`).then(r=>r.json()),fetch(`${base}data/profile.json`).then(r=>r.json())]).then(([a,b])=>{s(a);sp(b)}).catch(()=>{});},[]);return <><Heading title="Обо мне" subtitle="Немного информации и интересов"/><GlassCard><h2>{p?.name||'W0nez'} · {p?.nickname||'W0nez'}</h2><p>{p?.bio}</p><div className="tags">{d?.interests?.map((x:string)=><span key={x}>{x}</span>)}</div><p>Учёба: {d?.studying}</p><p>Игры: {d?.games?.join(', ')}</p><p>Музыка: {d?.music_genres?.join(', ')}</p></GlassCard></>}
function Setup(){const [items,s]=useState<any[]>([]);useEffect(()=>{fetch(`${base}data/setup.json`).then(r=>{if(!r.ok)throw Error('setup.json unavailable');return r.json();}).then(s).catch(()=>{});},[]);const cards=(group:string)=><div className="grid">{items.filter(x=>x.group===group).map(x=><GlassCard key={x.name}>{x.image&&<img className="device" src={x.image} alt={x.name} loading="lazy" referrerPolicy="no-referrer" onError={e=>{const img=e.currentTarget;const fallback=x.imageFallback?`${base}${x.imageFallback}`:'';if(fallback&&img.src!==new URL(fallback,location.href).href)img.src=fallback;else img.style.display='none';}}/>}<p className="eyebrow">{x.category}</p><h2>{x.name}</h2><p>{x.description}</p></GlassCard>)}</div>;return <><Heading title="Сетап" subtitle="Устройства и комплектующие"/><h2>Периферия</h2>{cards('Периферия')}<h2 className="section-title">Комплектующие</h2>{cards('Комплектующие')}</>}
function Projects(){const [repos,s]=useState<any[]>([]),[error,se]=useState('');useEffect(()=>{fetch('https://api.github.com/users/W0nez/repos?type=owner&sort=updated&per_page=100').then(r=>{if(!r.ok)throw Error();return r.json()}).then(s).catch(()=>se('Не удалось загрузить репозитории GitHub'));},[]);return <><Heading title="Проекты" subtitle="Публичные репозитории GitHub"/>{error&&<p>{error}</p>}<div className="grid">{repos.map(r=><GlassCard key={r.id}><p className="eyebrow">{r.language||'REPOSITORY'}</p><h2>{r.name}</h2><p>{r.description||'Описание пока не добавлено'}</p><a className="inline-link" href={r.html_url} target="_blank" rel="noreferrer">Открыть на GitHub ↗</a></GlassCard>)}</div></>}
function Activity(){
 const [steam,s]=useState<any>(null),[events,se]=useState<any[]>([]);
 useEffect(()=>{
  const update=()=>{
   fetch(`${base}data/steam.json`).then(r=>r.json()).then(s).catch(()=>{});
   fetch('https://api.github.com/users/W0nez/events/public?per_page=10').then(r=>r.json()).then(se).catch(()=>{});
  };
  update();
  const id=setInterval(update,300000);
  return()=>clearInterval(id);
 },[]);
 const recentGames=Array.isArray(steam?.recently_played)?steam.recently_played:[];
 const updatedAt=steam?.updated_at?new Date(steam.updated_at).toLocaleString('ru-RU',{dateStyle:'medium',timeStyle:'short'}):null;
 return <><Heading title="Активность" subtitle="Сначала Steam, затем GitHub"/>
  <h2>Steam</h2>
  <GlassCard className="steam-profile-card">
   <div className="steam-profile">
    {steam?.avatar?<img className="steam-avatar" src={steam.avatar} alt="Аватар Steam"/>:<div className="steam-avatar steam-avatar-placeholder">S</div>}
    <div className="steam-profile-info">
     <h3>{steam?.personaname||'Wonex2249'}</h3>
     <p className="steam-status">{steam?.status||'Ожидает обновления'}</p>
     {steam?.current_game&&<p className="steam-current-game">Сейчас играет: <strong>{steam.current_game}</strong></p>}
     {updatedAt&&<p className="steam-updated">Последнее изменение данных: {updatedAt}</p>}
     <a className="inline-link" href="https://steamcommunity.com/id/Wonex2249/" target="_blank" rel="noreferrer">Профиль Steam ↗</a>
    </div>
   </div>
   <div className="steam-recent">
    <h3>Недавно играл</h3>
    {recentGames.length?
     <div className="steam-games-grid">{recentGames.slice(0,6).map((game:any)=><a className="steam-game" href={game.url||'https://store.steampowered.com/'} target="_blank" rel="noreferrer" key={game.appid||game.name}>
      {game.icon?<img src={game.icon} alt="" loading="lazy"/>:<div className="steam-game-icon-placeholder">?</div>}
      <span className="steam-game-info"><strong>{game.name}</strong><small>За 2 недели: {Math.round((game.playtime_2weeks||0)/60)} ч</small></span>
     </a>)}</div>:
     <p className="steam-empty">Список недавних игр пока не получен. Проверь настройки приватности игрового профиля Steam.</p>}
   </div>
  </GlassCard>
  <h2 className="section-title">GitHub</h2>
  <div className="stack">{events.map(e=><GlassCard key={e.id}><p className="eyebrow">{new Date(e.created_at).toLocaleString('ru-RU')}</p><b>{e.type}</b><p>{e.repo?.name}</p></GlassCard>)}</div>
 </>;
}
function Music(){
 const [isAdmin,setIsAdmin]=useState(false);
 const [checkingAdmin,setCheckingAdmin]=useState(true);
 const [uploading,setUploading]=useState(false);
 const [progress,setProgress]=useState(0);
 const [uploadNotice,setUploadNotice]=useState('');
 const [uploadError,setUploadError]=useState(false);
 const [trackVersion,setTrackVersion]=useState(0);
 const [trackFailed,setTrackFailed]=useState(false);
 useEffect(()=>{
  if(!supabase){setCheckingAdmin(false);return;}
  let active=true;
  const checkAdmin=async(session:any)=>{
   if(!session){if(active){setIsAdmin(false);setCheckingAdmin(false);}return;}
   const {data,error}=await supabase.from('guestbook_admins').select('user_id').eq('user_id',session.user.id).maybeSingle();
   if(active){setIsAdmin(!error&&!!data);setCheckingAdmin(false);}
  };
  void supabase.auth.getSession().then(({data})=>checkAdmin(data.session));
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>{void Promise.resolve().then(()=>checkAdmin(session));});
  return()=>{active=false;subscription.unsubscribe();};
 },[]);
 const trackUrl='https://tmshmpbsqcaocnpctziw.supabase.co/storage/v1/object/public/music/kylom.mp3';
 const uploadTrack=async(e:React.ChangeEvent<HTMLInputElement>)=>{
  const file=e.target.files?.[0];
  e.target.value='';
  if(!file)return;
  if(!file.name.toLowerCase().endsWith('.mp3')&&file.type!=='audio/mpeg'){
   setUploadError(true);setUploadNotice('Выбери MP3-файл.');return;
  }
  if(file.size>50*1024*1024){
   setUploadError(true);setUploadNotice('Размер файла не должен превышать 50 МБ.');return;
  }
  if(!supabase){setUploadError(true);setUploadNotice('Supabase не настроен.');return;}
  const {data:{session}}=await supabase.auth.getSession();
  if(!session){setUploadError(true);setUploadNotice('Сначала войди в аккаунт администратора через гостевую книгу.');return;}
  setUploading(true);setProgress(0);setUploadError(false);setUploadNotice('Подготовка загрузки…');
  const upload=new tus.Upload(file,{
   endpoint:'https://tmshmpbsqcaocnpctziw.supabase.co/storage/v1/upload/resumable',
   retryDelays:[0,3000,5000,10000,20000],
   headers:{authorization:'Bearer '+session.access_token,apikey:import.meta.env.VITE_SUPABASE_ANON_KEY,'x-upsert':'true'},
   uploadDataDuringCreation:true,
   removeFingerprintOnSuccess:true,
   metadata:{bucketName:'music',objectName:'kylom.mp3',contentType:'audio/mpeg',cacheControl:'3600'},
   chunkSize:6*1024*1024,
   onError:(error)=>{setUploading(false);setUploadError(true);setUploadNotice('Ошибка загрузки: '+error.message);},
   onProgress:(bytesUploaded,bytesTotal)=>{setProgress(Math.round(bytesUploaded/bytesTotal*100));setUploadNotice('Загрузка файла…');},
   onSuccess:()=>{setUploading(false);setProgress(100);setTrackVersion(Date.now());setTrackFailed(false);setUploadError(false);setUploadNotice('Трек успешно загружен в Supabase Storage.');}
  });
  try{
   const previousUploads=await upload.findPreviousUploads();
   if(previousUploads.length)upload.resumeFromPreviousUpload(previousUploads[0]);
   upload.start();
  }catch(error){
   setUploading(false);setUploadError(true);setUploadNotice('Не удалось начать загрузку: '+(error instanceof Error?error.message:'неизвестная ошибка'));
  }
 };
 return <><Heading title="Музыка" subtitle="Трек, который часто слушаю"/>
  <GlassCard className="music-card music-player-card">
   <div className="music-track-heading">
    <div><p className="eyebrow">FAVOURITE TRACK</p><h2>KYLÖM</h2><p>CMH, маломира</p></div>
    <GlassButton href="https://music.yandex.ru/album/45470385/track/159629321">Открыть в Яндекс Музыке ↗</GlassButton>
   </div>
   <div className="music-audio-player">
    {trackUrl&&<audio key={trackVersion} controls preload="metadata" src={trackUrl+'?v='+trackVersion} onError={()=>setTrackFailed(true)} onCanPlay={()=>setTrackFailed(false)}/>}
    {trackFailed&&<p className="music-fallback">Аудиофайл пока недоступен. Проверь, создан ли bucket music и загружен ли в него файл kylom.mp3.</p>}
    {!trackUrl&&<p className="music-fallback">Для воспроизведения требуется настроить Supabase.</p>}
   </div>
   <div className="music-upload-area">
    <div><p className="eyebrow">ADMIN UPLOAD</p><h3>Управление аудиофайлом</h3></div>
    {checkingAdmin?<p className="music-fallback">Проверяем права администратора…</p>:isAdmin?
     <label className="music-upload-button">{uploading?'Загрузка…':'Загрузить или заменить MP3'}<input type="file" accept=".mp3,audio/mpeg" onChange={uploadTrack} disabled={uploading}/></label>:
     <p className="music-fallback">Загрузка доступна только администраторам. <a className="inline-link" href={base+'guestbook.html'}>Войди через панель администратора в гостевой книге</a>, затем вернись сюда.</p>}
    {uploading&&<div className="music-upload-progress" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}><span style={{width:progress+'%'}}/></div>}
    {uploadNotice&&<p className={uploadError?'guest-status error':'guest-status'} role="status">{uploadNotice}</p>}
   </div>
  </GlassCard>
 </>;
}
function Wishlist(){const [items,s]=useState<any[]>([]);useEffect(()=>{fetch(`${base}data/wishlist.json`).then(r=>r.json()).then(s).catch(()=>{});},[]);return <><Heading title="Wishlist" subtitle="То, что хотелось бы приобрести"/><div className="grid">{items.map(x=><GlassCard key={x.name}><p className="eyebrow">{x.priority}</p><h2>{x.name}</h2><p>{x.description}</p><p>{x.price}</p><a className="inline-link" href={x.url} target="_blank" rel="noreferrer">Посмотреть ↗</a></GlassCard>)}</div></>}
type GuestMessage={id:string;name:string;message:string;created_at:string};
function Guestbook(){
 const [messages,setMessages]=useState<GuestMessage[]>([]);
 const [loading,setLoading]=useState(true);
 const [sending,setSending]=useState(false);
 const [name,setName]=useState('');
 const [message,setMessage]=useState('');
 const [notice,setNotice]=useState('');
 const [noticeError,setNoticeError]=useState(false);
 const [adminOpen,setAdminOpen]=useState(false);
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [adminBusy,setAdminBusy]=useState(false);
 const [hasSession,setHasSession]=useState(false);
 const [isAdmin,setIsAdmin]=useState(false);
 const [adminNotice,setAdminNotice]=useState('');
 const [adminNoticeError,setAdminNoticeError]=useState(false);
 const tell=(text:string,error=false)=>{setNotice(text);setNoticeError(error)};
 const tellAdmin=(text:string,error=false)=>{setAdminNotice(text);setAdminNoticeError(error)};
 const loadMessages=async()=>{
  if(!supabase){setLoading(false);return;}
  setLoading(true);
  const {data,error}=await supabase.from('guestbook_messages').select('id,name,message,created_at').order('created_at',{ascending:false}).limit(100);
  if(error){tell('Не удалось загрузить сообщения. Проверь настройки Supabase и политики доступа.',true);}
  else{setMessages((data||[]) as GuestMessage[]);}
  setLoading(false);
 };
 useEffect(()=>{
  if(!supabase){setLoading(false);return;}
  let active=true;
  const syncAdmin=async(session:any)=>{
   if(!active)return;
   setHasSession(!!session);
   if(!session){setIsAdmin(false);return;}
   const {data,error}=await supabase.from('guestbook_admins').select('user_id').eq('user_id',session.user.id).maybeSingle();
   if(active)setIsAdmin(!error&&!!data);
  };
  void loadMessages();
  void supabase.auth.getSession().then(({data})=>syncAdmin(data.session));
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>{void Promise.resolve().then(()=>syncAdmin(session));});
  const timer=window.setInterval(()=>{void loadMessages();},30000);
  return()=>{active=false;window.clearInterval(timer);subscription.unsubscribe();};
 },[]);
 const submitMessage=async(e:React.FormEvent)=>{
  e.preventDefault();
  if(!supabase)return;
  const cleanName=name.trim(),cleanMessage=message.trim();
  if(cleanName.length<2||cleanName.length>40||cleanMessage.length<2||cleanMessage.length>1000){tell('Имя: 2–40 символов. Сообщение: 2–1000 символов.',true);return;}
  setSending(true);tell('');
  const {error}=await supabase.from('guestbook_messages').insert({name:cleanName,message:cleanMessage});
  setSending(false);
  if(error){tell('Не удалось отправить сообщение. Попробуй позже.',true);return;}
  setName('');setMessage('');tell('Сообщение опубликовано.');await loadMessages();
 };
 const login=async(e:React.FormEvent)=>{
  e.preventDefault();if(!supabase)return;
  setAdminBusy(true);tellAdmin('Выполняется вход…');
  const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password});
  setAdminBusy(false);
  if(error){tellAdmin('Не удалось войти. Проверь email и пароль.',true);return;}
  const {data:{session}}=await supabase.auth.getSession();
  setHasSession(!!session);
  if(session){
   const {data}=await supabase.from('guestbook_admins').select('user_id').eq('user_id',session.user.id).maybeSingle();
   setIsAdmin(!!data);
   tellAdmin(data?'Вход выполнен.':'Аккаунт вошёл, но ему не выданы права администратора.',!data);
  }
 };
 const logout=async()=>{
  if(!supabase)return;await supabase.auth.signOut();setHasSession(false);setIsAdmin(false);tellAdmin('Вы вышли из панели администратора.');
 };
 const removeMessage=async(id:string)=>{
  if(!supabase||!isAdmin||!window.confirm('Удалить это сообщение? Действие нельзя отменить.'))return;
  const {error}=await supabase.from('guestbook_messages').delete().eq('id',id);
  if(error){tellAdmin('Не удалось удалить сообщение. Проверь права администратора.',true);return;}
  tellAdmin('Сообщение удалено.');await loadMessages();
 };
 return <><Heading title="Гостевая книга" subtitle="Оставь сообщение — оно появится после отправки"/>
  {!supabaseConfigured&&<GlassCard className="guestbook-notice"><strong>Остался один шаг настройки</strong><p>Интерфейс готов, но не задан публичный ключ Supabase. Добавь переменную репозитория GitHub <code>SUPABASE_PUBLISHABLE_KEY</code> — инструкция находится в README.</p></GlassCard>}
  <div className="guestbook-layout">
   <GlassCard><h2>Оставить сообщение</h2><form className="guestbook-form" onSubmit={submitMessage}>
    <label htmlFor="guest-name">Имя</label><input id="guest-name" value={name} onChange={e=>setName(e.target.value)} minLength={2} maxLength={40} required placeholder="Как к тебе обращаться?" disabled={!supabaseConfigured||sending}/>
    <label htmlFor="guest-message">Сообщение</label><textarea id="guest-message" value={message} onChange={e=>setMessage(e.target.value)} minLength={2} maxLength={1000} rows={5} required placeholder="Напиши что-нибудь…" disabled={!supabaseConfigured||sending}/>
    <button className="guest-submit" type="submit" disabled={!supabaseConfigured||sending}>{sending?'Отправка…':'Отправить ↗'}</button>
    {notice&&<p className={noticeError?'guest-status error':'guest-status'} role="status">{notice}</p>}
   </form></GlassCard>
   <div className="guestbook-messages"><div className="guestbook-list-head"><h2>Сообщения</h2><button type="button" className="guest-refresh" onClick={()=>void loadMessages()} disabled={!supabaseConfigured||loading}>Обновить</button></div>
    {loading?<GlassCard><p>Загружаем сообщения…</p></GlassCard>:messages.length===0?<GlassCard><p>Пока сообщений нет. Будь первым!</p></GlassCard>:messages.map(item=><GlassCard key={item.id} className="guest-message"><div className="guest-message-head"><strong>{item.name}</strong><time>{new Date(item.created_at).toLocaleString('ru-RU',{dateStyle:'medium',timeStyle:'short'})}</time></div><p>{item.message}</p>{isAdmin&&<button type="button" className="guest-delete" onClick={()=>void removeMessage(item.id)}>Удалить</button>}</GlassCard>)}
   </div>
  </div>
  <GlassCard className="guest-admin"><button type="button" className="admin-toggle" onClick={()=>setAdminOpen(v=>!v)}>{adminOpen?'Скрыть панель администратора':'Панель администратора'}</button>
   {adminOpen&&<div className="admin-content">{hasSession?<><p>{isAdmin?'Администратор авторизован':'Выполнен вход без прав администратора'}</p><button type="button" className="guest-refresh" onClick={()=>void logout()}>Выйти</button></>:<form className="guestbook-form admin-form" onSubmit={login}><label htmlFor="admin-email">Email администратора</label><input id="admin-email" type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required disabled={!supabaseConfigured||adminBusy}/><label htmlFor="admin-password">Пароль</label><input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required disabled={!supabaseConfigured||adminBusy}/><button className="guest-submit" type="submit" disabled={!supabaseConfigured||adminBusy}>{adminBusy?'Вход…':'Войти'}</button></form>}
    {adminNotice&&<p className={adminNoticeError?'guest-status error':'guest-status'} role="status">{adminNotice}</p>}
   </div>}
  </GlassCard>
 </>;
}
export function App(){let content:React.ReactNode;switch(page){case'home':content=<Home/>;break;case'about':content=<About/>;break;case'setup':content=<Setup/>;break;case'projects':content=<Projects/>;break;case'activity':content=<Activity/>;break;case'music':content=<Music/>;break;case'wishlist':content=<Wishlist/>;break;default:content=<Guestbook/>;}return <Layout>{content}</Layout>}
