(() => {
  'use strict';
  if(document.querySelector('bb-consultation') || !window.HTMLDialogElement?.prototype.showModal)return;
  const assets=new URL('.',document.currentScript.src);
  // Public website channel identifiers, verified against chat.beautyblossom.kr.
  const labels={
    "ko": {
      "name": "한국어",
      "lang": "ko",
      "brand": "뷰티블라썸",
      "title": "실시간 상담",
      "status": "온라인 상담",
      "greeting": "안녕하세요, 뷰티블라썸입니다🌸",
      "help": "무엇이든 편하게 물어보세요",
      "close": "닫기",
      "language": "상담 언어",
      "placeholder": "메시지를 입력해 주세요",
      "send": "보내기",
      "error": "메시지를 보내지 못했습니다. 다시 시도해 주세요.",
      "privacy": "보내 주신 내용은 상담 답변을 위해 저장됩니다.",
      "privacyLink": "개인정보처리방침",
      "hint": "확인하는 대로 답변드립니다",
      "inbox": "hipEfshGY25nrgs7YJpdh5Se"
    },
    "en": {
      "name": "English",
      "lang": "en",
      "brand": "Beauty Blossom",
      "title": "Live chat",
      "status": "Online consultation",
      "greeting": "Hi, welcome to Beauty Blossom 🌸",
      "help": "How can we help you?",
      "close": "Close",
      "language": "Chat language",
      "placeholder": "Type your message",
      "send": "Send",
      "error": "Your message could not be sent. Please try again.",
      "privacy": "Messages you send are stored to answer your inquiry.",
      "privacyLink": "Privacy policy",
      "hint": "We reply as soon as we can · English available",
      "inbox": "EA2RRjWopC8fuxVY4VtF7JWQ"
    },
    "jp": {
      "name": "日本語",
      "lang": "ja",
      "brand": "ビューティーブロッサム",
      "title": "チャット相談",
      "status": "オンライン相談",
      "greeting": "こんにちは 🌸",
      "help": "お気軽にご相談ください。",
      "close": "閉じる",
      "language": "相談言語",
      "placeholder": "メッセージを入力してください",
      "send": "送信",
      "error": "送信できませんでした。もう一度お試しください。",
      "privacy": "送信いただいた内容はご相談のために保存されます。",
      "privacyLink": "プライバシーポリシー",
      "hint": "確認でき次第お返事します・日本語対応",
      "inbox": "AHtjqXAwLjWL1iBSqQrYQ7YR"
    },
    "cn": {
      "name": "简体中文",
      "lang": "zh-CN",
      "brand": "丽朵皮肤科",
      "title": "在线咨询",
      "status": "在线客服",
      "greeting": "您好，欢迎来到丽朵皮肤科 🌸",
      "help": "有什么问题都可以问我们。",
      "close": "关闭",
      "language": "咨询语言",
      "placeholder": "请输入消息",
      "send": "发送",
      "error": "消息发送失败，请重试。",
      "privacy": "您发送的内容将被保存，用于回复您的咨询。",
      "privacyLink": "隐私政策",
      "hint": "我们会尽快回复・可用中文咨询",
      "inbox": "xQxV6G5hRxFYfryN3ufcgh1X"
    },
    "tw": {
      "name": "繁體中文（台灣）",
      "lang": "zh-TW",
      "brand": "麗朵皮膚科",
      "title": "線上諮詢",
      "status": "線上客服",
      "greeting": "您好，歡迎來到麗朵皮膚科 🌸",
      "help": "有任何問題都可以問我們。",
      "close": "關閉",
      "language": "諮詢語言",
      "placeholder": "請輸入訊息",
      "send": "傳送",
      "error": "訊息傳送失敗，請再試一次。",
      "privacy": "您傳送的內容會被保存，用於回覆您的諮詢。",
      "privacyLink": "隱私權政策",
      "hint": "我們會盡快回覆・可用中文諮詢",
      "inbox": "yN1MfkXNnrM9C4sqCGTgEc8C"
    },
    "th": {
      "name": "ภาษาไทย",
      "lang": "th",
      "brand": "Beauty Blossom",
      "title": "แชตปรึกษา",
      "status": "ปรึกษาออนไลน์",
      "greeting": "สวัสดีค่ะ ยินดีต้อนรับสู่ Beauty Blossom 🌸",
      "help": "สอบถามเราได้เลยค่ะ",
      "close": "ปิด",
      "language": "ภาษาที่ใช้ปรึกษา",
      "placeholder": "พิมพ์ข้อความ",
      "send": "ส่ง",
      "error": "ส่งข้อความไม่สำเร็จ กรุณาลองอีกครั้ง",
      "privacy": "ข้อความที่คุณส่งจะถูกเก็บไว้เพื่อใช้ตอบคำถามของคุณ",
      "privacyLink": "นโยบายความเป็นส่วนตัว",
      "hint": "เราจะตอบกลับโดยเร็วที่สุดค่ะ",
      "inbox": "LQEp6EhaGdVZ8TrKRsJnbEbu"
    },
    "hk": {
      "name": "繁體中文（香港）",
      "lang": "zh-HK",
      "brand": "Beauty Blossom",
      "title": "即時對話",
      "status": "網上諮詢",
      "greeting": "你好，歡迎嚟到 Beauty Blossom 🌸",
      "help": "有咩想問都可以同我哋傾。",
      "close": "關閉",
      "language": "對話語言",
      "placeholder": "請輸入訊息",
      "send": "傳送",
      "error": "訊息傳送失敗，請再試一次。",
      "privacy": "你傳送的內容會被保存，用於回覆你的查詢。",
      "privacyLink": "私隱政策",
      "hint": "我們會盡快回覆・可用中文查詢",
      "inbox": "zkbxcJHMAXC3ZZDo4EuHKouC"
    },
    "vn": {
      "name": "Tiếng Việt",
      "lang": "vi",
      "brand": "Beauty Blossom",
      "title": "Chat tư vấn",
      "status": "Tư vấn trực tuyến",
      "greeting": "Beauty Blossom xin chào bạn 🌸",
      "help": "Bạn cần tư vấn gì ạ?",
      "close": "Đóng",
      "language": "Ngôn ngữ tư vấn",
      "placeholder": "Nhập tin nhắn",
      "send": "Gửi",
      "error": "Không gửi được tin nhắn. Vui lòng thử lại.",
      "privacy": "Nội dung bạn gửi sẽ được lưu lại để trả lời yêu cầu tư vấn.",
      "privacyLink": "Chính sách bảo mật",
      "hint": "Chúng tôi sẽ trả lời sớm nhất có thể · Tư vấn bằng tiếng Việt",
      "inbox": "ZTMCVG9S8WiBWLK6Lc3JKntM"
    }
  };
  const codes=Object.keys(labels);
  const siteLanguage=document.documentElement.lang.toLowerCase();
  const locale=codes.find(k=>labels[k].lang.toLowerCase()===siteLanguage)
    || (codes.includes(siteLanguage)?siteLanguage:undefined)
    || (/^zh-.*\bhk$/.test(siteLanguage)?'hk':/^zh-(?:hant|tw)\b/.test(siteLanguage)?'tw':undefined)
    || ({ko:'ko',ja:'jp',zh:'cn',vi:'vn',en:'en',th:'th'})[siteLanguage.split('-')[0]] || 'ko';
  const linkFor=key=>'https://chat.beautyblossom.kr/'+key+'/';
  const heroLinks=Array.from(document.querySelectorAll('a[data-bb-chat]'));
  for(const a of heroLinks)a.href=linkFor(locale);
  const host=document.createElement('bb-consultation');
  host.hidden=true;
  const root=host.attachShadow({mode:'open'});
  const q=selector=>root.querySelector(selector);
  const a11y='target="_blank" rel="noopener noreferrer"';
  root.innerHTML=`
    <button type="button" class="bbw-launcher" aria-haspopup="dialog" aria-controls="bbw-dialog" data-press>
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4.2 14v-2.3a7.8 7.8 0 0 1 15.6 0V14"/><path d="M19.6 17.6c0 2-1.7 3.2-4.2 3.2"/><g fill="#fff" stroke="none"><rect x="2.4" y="11.8" width="5" height="7.4" rx="2.3"/><rect x="16.6" y="11.8" width="5" height="7.4" rx="2.3"/><rect x="10.6" y="19" width="5.6" height="3.6" rx="1.8"/></g></svg><b></b>
    </button>
    <dialog id="bbw-dialog" aria-labelledby="bbw-title">
      <section class="bbw-panel">
        <header class="bbw-head">
          <label class="bbw-lang clay-round clay-round--sm">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true">
              <circle cx="12" cy="12" r="9.3"/><ellipse cx="12" cy="12" rx="4.1" ry="9.3"/><path d="M3 12h18M5 6.4Q12 10 19 6.4M5 17.6Q12 14 19 17.6"/>
            </svg>
            <select>${codes.map(k=>`<option lang="${labels[k].lang}" value="${k}">${labels[k].name}</option>`).join('')}</select>
          </label>
          <i class="bbw-mini" aria-hidden="true"></i>
          <h2 id="bbw-title"><span></span> <b></b></h2>
          <p class="bbw-status"><i></i><span></span></p>
          <button type="button" data-press autofocus class="bbw-x clay-round clay-round--sm"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12"/></svg></button>
        </header>

        <div class="bbw-card">
          <div class="bbw-msgs" role="log" aria-live="polite" tabindex="0"></div>
          <div class="bbw-feedback" role="status" hidden><span></span> <a target="_blank" rel="noopener noreferrer"></a></div>
          <form class="bbw-compose" autocomplete="off">
            <textarea rows="1" maxlength="2000" required></textarea>
            <button class="clay-btn bbw-send" data-press type="submit" disabled>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 3.6 22 12 3 20.4V14l12-2-12-2z"/></svg>
            </button>
          </form>
          <p class="bbw-privacy"><span></span> <a href="https://global.beautyblossom.kr/privacy" target="_blank" rel="noopener noreferrer"></a></p>
        </div>
      </section>
    </dialog>`;

  const dialog=q('dialog'), panel=q('.bbw-panel'), launcher=q('.bbw-launcher');
  const select=q('select'), form=q('form'), input=q('textarea'), send=q('.bbw-send');
  const log=q('.bbw-msgs'), feedback=q('.bbw-feedback');
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  const touch=matchMedia('(pointer: coarse)');
  // Keep visitor IDs and conversation history off shared-origin persistent storage.
  const sessions=new Map();
  let active, pollTimer;
  const text=(selector,value)=>{q(selector).textContent=value};
  const korean={ko:'한국',en:'영어',jp:'일본',cn:'중국',tw:'대만',th:'태국',hk:'홍콩',vn:'베트남'};

  function switchLanguage(){
    const key=select.value, l=labels[key];
    if(!l)return;
    if(active)active.draft=input.value;
    clearTimeout(pollTimer);
    if(!sessions.has(key)){
      sessions.set(key,{key,l,messages:new Map(),draft:'',sending:false,reading:false,activity:Date.now()});
    }
    active=sessions.get(key);
    host.lang=l.lang;
    text('.bbw-launcher b',l.title);
    text('#bbw-title span',l.brand);
    text('#bbw-title b',l.title);
    text('.bbw-status span',l.status);
    text('.bbw-privacy span',l.privacy);
    text('.bbw-privacy a',l.privacyLink);
    text('.bbw-feedback a',l.title+' ↗');
    q('.bbw-feedback a').href=linkFor(key);
    for(const a of heroLinks)a.href=linkFor(key);
    q('.bbw-x').setAttribute('aria-label',l.close);
    select.setAttribute('aria-label',l.language);
    send.setAttribute('aria-label',l.send);
    input.setAttribute('aria-label',l.placeholder);
    input.placeholder=l.placeholder;
    input.value=active.draft;
    log.setAttribute('aria-label',l.title);
    log.replaceChildren();
    appendBubble(false,l.greeting+'\n'+l.help,l.hint);
    for(const msg of active.messages.values())display(msg);
    updateForm();
    log.scrollTop=log.scrollHeight;
    refresh(active);
  }

  function appendBubble(mine,content,hint,attachments=[]){
    const row=document.createElement('div');
    row.className='bbw-row bbw-row--'+(mine?'me':'them');
    if(!mine)row.append(document.createElement('i'));
    const bubble=document.createElement('div');
    bubble.className='bbw-bubble';
    function link(href,title){
      const a=document.createElement('a');
      a.href=href;
      a.target='_blank';
      a.rel='noopener noreferrer';
      a.textContent=title;
      bubble.append(a);
    }
    for(const part of String(content||'').split(/(https?:\/\/[^\s]+)/g)){
      if(/^https?:\/\//.test(part))link(part,part);
      else bubble.append(part);
    }
    for(const file of attachments||[]){
      if(/^https:\/\//.test(file?.data_url||''))link(file.data_url,'📎 '+(file.file_type||'')+' ↗');
    }
    if(hint){
      const note=document.createElement('small');
      note.textContent=hint;
      bubble.append(note);
    }
    row.append(bubble);
    log.append(row);
  }
  function display(m){appendBubble(m.message_type===0,m.content,null,m.attachments)}
  function receive(s,list){
    const stick=log.scrollHeight-log.clientHeight-log.scrollTop<64;
    for(const m of list.sort((a,b)=>a.created_at-b.created_at||a.id-b.id)){
      if(!m.id||m.private||s.messages.has(m.id)||![0,1].includes(m.message_type))continue;
      if(!m.content&&!m.attachments?.length)continue;
      s.messages.set(m.id,m);
      s.activity=Date.now();
      if(active===s)display(m);
    }
    if(active===s&&stick)log.scrollTop=log.scrollHeight;
  }
  function updateForm(){
    send.disabled=active.sending||!input.value.trim();
    input.readOnly=active.sending;
    send.setAttribute('aria-busy',String(active.sending));
    send.classList.toggle('is-fly',active.sending);
    feedback.hidden=!active.error&&!active.loadFailed;
    q('.bbw-status i').classList.toggle('offline',!!active.loadFailed);
    text('.bbw-feedback span',active.error||'');
    input.style.height='auto';
    input.style.height=Math.min(input.scrollHeight,100)+'px';
  }
  async function request(s,path,body){
    const abort=new AbortController(), timeout=setTimeout(()=>abort.abort(),15000);
    try{
      const url='https://app.chatwoot.com/public/api/v1/inboxes/'+s.l.inbox+path;
      const res=await fetch(url,{
        method:body?'POST':'GET',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',
        headers:body?{'Content-Type':'application/json'}:undefined,
        body:body?JSON.stringify(body):undefined,signal:abort.signal
      });
      if(!res.ok)throw Object.assign(new Error('chat'),{status:res.status});
      return await res.json();
    }finally{clearTimeout(timeout)}
  }
  const pathFor=s=>'/contacts/'+encodeURIComponent(s.src)+'/conversations';
  const messagesPath=s=>pathFor(s)+'/'+encodeURIComponent(s.conv)+'/messages';
  const visible=s=>active===s&&dialog.open&&!document.hidden;
  function schedule(s){
    if(!visible(s)||!s.conv||s.sending||s.reading)return;
    clearTimeout(pollTimer);
    pollTimer=setTimeout(()=>refresh(s),Date.now()-s.activity<300000?3000:15000);
  }
  async function refresh(s){
    if(!visible(s)||!s.conv||s.sending||s.reading)return;
    s.reading=true;
    const id=s.conv;
    try{
      const list=await request(s,messagesPath(s));
      if(s.conv!==id)return;
      receive(s,list);
      s.loadFailed=false;
    }catch(err){
      if(s.conv===id&&!s.sending){
        if(err.status===404){s.src=null;s.conv=null}
        s.loadFailed=true;
      }
    }finally{
      s.reading=false;
      if(s===active){
        q('.bbw-status i').classList.toggle('offline',!!s.loadFailed);
        if(!s.error)feedback.hidden=!s.loadFailed;
      }
      schedule(s);
    }
  }
  function visitorName(key){
    const kst=new Date(Date.now()+9*3600000).toISOString();
    return korean[key]+' '+kst.slice(5,10).replace('-','/')+' '+kst.slice(11,16)+' · 홈페이지';
  }
  async function deliver(s,content){
    const custom_attributes={entry:'chat_link',lang:s.key};
    if(!s.src){
      const person=await request(s,'/contacts',{name:visitorName(s.key),avatar_url:'https://global.beautyblossom.kr/icons/flags/'+s.key+'.png',custom_attributes});
      if(!person.source_id)throw Error('contact');
      s.src=person.source_id;
    }
    if(!s.conv){
      const conversation=await request(s,pathFor(s),{custom_attributes});
      if(!conversation.id)throw Error('conversation');
      s.conv=conversation.id;
    }
    const message=await request(s,messagesPath(s),{content});
    if(!message.id)throw Error('message');
    receive(s,[{id:message.id,content,message_type:0}]);
  }
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const s=active, content=input.value.trim();
    if(!dialog.open||!content||s.sending||content.length>2000)return;
    clearTimeout(pollTimer);
    s.sending=true;
    s.error='';
    s.draft=input.value;
    updateForm();
    try{
      await deliver(s,content);
      s.draft='';
      s.loadFailed=false;
      if(s===active){input.value='';log.scrollTop=log.scrollHeight}
    }catch(err){
      if(err.status===404){s.src=null;s.conv=null}
      s.error=s.l.error;
    }finally{
      s.sending=false;
      if(s===active)updateForm();
      schedule(s);
    }
  });
  input.addEventListener('input',updateForm);
  input.addEventListener('keydown',e=>{
    if(e.key!=='Enter'||e.shiftKey||touch.matches||e.isComposing||e.keyCode===229)return;
    e.preventDefault();
    if(!e.repeat)form.requestSubmit();
  });
  select.value=locale;
  select.addEventListener('change',switchLanguage);
  switchLanguage();
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)clearTimeout(pollTimer);
    else refresh(active);
  });
  const down=new WeakMap();
  function press(el,x,y){
    const box=el.getBoundingClientRect();
    el.style.setProperty('--px',x===undefined?'50%':((x-box.left)*100/box.width)+'%');
    el.style.setProperty('--py',y===undefined?'50%':((y-box.top)*100/box.height)+'%');
    el.classList.add('is-down');
    down.set(el,performance.now());
  }
  function release(){
    for(const el of root.querySelectorAll('.is-down')){
      const time=down.get(el);
      setTimeout(()=>{if(down.get(el)===time)el.classList.remove('is-down')},Math.max(0,110-performance.now()+time));
    }
  }
  root.addEventListener('pointerdown',e=>{
    const b=e.target.closest('[data-press]');
    if(b&&e.button===0)press(b,e.clientX,e.clientY);
  });
  root.addEventListener('keydown',e=>{
    if(!e.repeat&&(e.key===' '||e.key==='Enter')&&e.target.matches('[data-press]'))press(e.target);
  });
  for(const event of ['pointerup','pointercancel','keyup','blur'])addEventListener(event,release);

  function resizePanel(){
    if(!dialog.open)return;
    const vv=window.visualViewport;
    panel.style.setProperty('--space',(vv?.height||innerHeight)+'px');
    panel.style.setProperty('--keyboard',Math.max(0,innerHeight-(vv?.height||innerHeight)-(vv?.offsetTop||0))+'px');
  }
  window.visualViewport?.addEventListener('resize',resizePanel);
  window.visualViewport?.addEventListener('scroll',resizePanel);
  launcher.addEventListener('click',()=>{
    if(dialog.open)return;
    const pos=launcher.getBoundingClientRect();
    host.setAttribute('data-open','');
    dialog.showModal();
    resizePanel();
    panel.style.transformOrigin=`${pos.left+pos.width/2-panel.offsetLeft}px ${pos.top+pos.height/2-panel.offsetTop}px`;
    void panel.offsetWidth;
    panel.classList.add('is-open');
    launcher.classList.remove('is-in');
    updateForm();
    log.scrollTop=log.scrollHeight;
    if(!touch.matches)input.focus({preventScroll:true});
    refresh(active);
  });
  function close(){
    if(!dialog.open)return;
    clearTimeout(pollTimer);
    panel.classList.remove('is-open');
    launcher.classList.add('is-in');
    host.removeAttribute('data-open');
    dialog.close();
    launcher.focus({preventScroll:true});
  }
  q('.bbw-x').addEventListener('click',close);
  dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});

  // Scroll displacement is expressed in CSS pixels and decays with elapsed time.
  let lastY=scrollY, lag=0, frame=0, lastTick=0;
  // Keep the floating control clear of the treatment index and hero actions.
  const keepClear=Array.from(document.querySelectorAll('.subnav,.hero .actions'));
  function dock(){
    const inline=innerWidth<=760 && heroLinks.some(a=>{
      const b=a.getBoundingClientRect();
      return b.bottom>8 && b.top<innerHeight-16;
    });
    launcher.classList.toggle('is-inline',inline);
    if(inline)return;
    const y=launcher.offsetTop, h=launcher.offsetHeight;
    let lift=0;
    for(const el of keepClear){
      const b=el.getBoundingClientRect();
      if(b.bottom+10>y-lift && b.top<y+h+18-lift)lift=y+h+18-b.top;
    }
    launcher.style.setProperty('--lift',Math.round(lift)+'px');
  }
  function glide(now){
    lag*=Math.exp(-Math.max(0,Math.min(now-lastTick,50))/130);
    lastTick=now;
    if(Math.abs(lag)<.3)lag=0;
    launcher.style.setProperty('--lag',lag.toFixed(1)+'px');
    frame=lag?requestAnimationFrame(glide):0;
  }
  addEventListener('scroll',()=>{
    const dy=scrollY-lastY;
    lastY=scrollY;
    dock();
    if(calm.matches||innerWidth<=600||dialog.open)return;
    lag=Math.max(-46,Math.min(5,lag-dy*.35));
    if(!frame){lastTick=performance.now();frame=requestAnimationFrame(glide)}
  },{passive:true});
  const sheet=document.createElement('link');
  sheet.rel='stylesheet';
  sheet.href=new URL('widget.css?v=2',assets);
  sheet.onload=()=>{
    host.hidden=false;
    for(const a of heroLinks){
      const icon=q('.bbw-launcher svg').cloneNode(true);
      icon.setAttribute('width','20');
      icon.setAttribute('height','20');
      a.prepend(icon);
    }
    dock();
    addEventListener('resize',dock);
    if(window.ResizeObserver){
      const observer=new ResizeObserver(dock);
      for(const el of [launcher,...keepClear])observer.observe(el);
    }
    setTimeout(()=>{if(!dialog.open)launcher.classList.add('is-in')},calm.matches?0:550);
  };
  sheet.onerror=()=>host.remove();
  root.prepend(sheet);
  document.body.append(host);
})();
