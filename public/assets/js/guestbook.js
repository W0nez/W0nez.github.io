(()=>{
  const $=s=>document.querySelector(s);
  const cfg=window.SUPABASE_CONFIG||{};
  const list=$('#guestbook-list'),form=$('#guestbook-form'),submit=$('#guest-submit');
  const status=$('#guest-form-status'),adminStatus=$('#admin-status');
  if(!list||!form)return;
  const configured=cfg.url&&cfg.anonKey&&!cfg.url.includes('YOUR-PROJECT')&&!cfg.anonKey.includes('YOUR_');
  if(!window.supabase||!configured){list.innerHTML='<p class="muted">Гостевая книга подготовлена. Для запуска добавь URL и публичный ключ проекта в <code>assets/js/supabase-config.js</code> и выполни SQL из <code>supabase/guestbook.sql</code>.</p>';form.querySelectorAll('input,textarea,button').forEach(x=>x.disabled=true);$('#admin-login-form')?.querySelectorAll('input,button').forEach(x=>x.disabled=true);return;}
  const client=window.supabase.createClient(cfg.url,cfg.anonKey);
  let isAdmin=false;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const say=(el,msg,error=false)=>{if(el){el.textContent=msg;el.classList.toggle('error',error)}};
  const fmt=d=>new Date(d).toLocaleString('ru-RU',{dateStyle:'medium',timeStyle:'short'});
  async function loadMessages(){
    list.innerHTML='<p class="muted">Загружаем сообщения…</p>';
    const {data,error}=await client.from('guestbook_messages').select('id,name,message,created_at').order('created_at',{ascending:false}).limit(100);
    if(error){list.innerHTML='<p class="muted">Не удалось загрузить сообщения. Проверь настройки Supabase и политики доступа.</p>';return;}
    if(!data.length){list.innerHTML='<div class="card guest-message"><p class="muted">Пока сообщений нет. Будь первым!</p></div>';return;}
    list.innerHTML=data.map(m=>`<article class="card guest-message"><div class="guest-message-head"><strong>${esc(m.name)}</strong><time>${esc(fmt(m.created_at))}</time></div><p>${esc(m.message).replace(/\n/g,'<br>')}</p>${isAdmin?`<button class="delete-message" type="button" data-delete="${esc(m.id)}">Удалить</button>`:''}</article>`).join('');
  }
  form.addEventListener('submit',async e=>{
    e.preventDefault();say(status,'');const name=$('#guest-name').value.trim(),message=$('#guest-message').value.trim();
    if(name.length<2||message.length<2){say(status,'Имя и сообщение должны содержать минимум 2 символа.',true);return;}
    submit.disabled=true;submit.textContent='Отправка…';
    const {error}=await client.from('guestbook_messages').insert({name,message});
    submit.disabled=false;submit.textContent='Отправить ↗';
    if(error){say(status,'Не удалось отправить сообщение. Попробуй позже.',true);return;}
    form.reset();say(status,'Сообщение опубликовано.');await loadMessages();
  });
  $('#guest-refresh')?.addEventListener('click',loadMessages);
  $('#admin-login-form')?.addEventListener('submit',async e=>{
    e.preventDefault();say(adminStatus,'Выполняется вход…');
    const email=$('#admin-email').value.trim(),password=$('#admin-password').value;
    const {error}=await client.auth.signInWithPassword({email,password});
    if(error){say(adminStatus,'Не удалось войти. Проверь email и пароль.',true);return;}
    await syncAdmin();say(adminStatus,isAdmin?'Вход выполнен.':'Аккаунт вошёл, но ему не выданы права администратора.',!isAdmin);
  });
  $('#admin-logout')?.addEventListener('click',async()=>{await client.auth.signOut();await syncAdmin();say(adminStatus,'Вы вышли из панели администратора.');});
  async function syncAdmin(){
    const {data:{session}}=await client.auth.getSession();
    if(!session){isAdmin=false;}else{
      const {data,error}=await client.from('guestbook_admins').select('user_id').eq('user_id',session.user.id).maybeSingle();
      isAdmin=!error&&!!data;
    }
    $('#admin-state').textContent=isAdmin?'Администратор авторизован':'Режим администратора выключен';
    $('#admin-login-wrap').hidden=!!session;$('#admin-logged-wrap').hidden=!session;
    await loadMessages();
  }
  list.addEventListener('click',async e=>{
    const btn=e.target.closest('[data-delete]');if(!btn||!isAdmin)return;
    if(!confirm('Удалить это сообщение? Действие нельзя отменить.'))return;
    btn.disabled=true;const {error}=await client.from('guestbook_messages').delete().eq('id',btn.dataset.delete);
    if(error){btn.disabled=false;say(adminStatus,'Не удалось удалить сообщение. Проверь права администратора.',true);return;}
    say(adminStatus,'Сообщение удалено.');await loadMessages();
  });
  client.auth.onAuthStateChange(()=>{setTimeout(syncAdmin,0)});
  syncAdmin();setInterval(loadMessages,30000);
})();