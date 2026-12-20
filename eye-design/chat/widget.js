(() => {
  'use strict';
  if(document.querySelector('bb-consultation') || !window.HTMLDialogElement?.prototype.showModal)return;
  const assets=new URL('.',document.currentScript.src);
  const labels={
    "ko": {
      "name": "한국어",
      "lang": "ko",
      "brand": "뷰티블라썸",
      "title": "실시간 상담",
      "status": "온라인 상담",
      "greeting": "안녕하세요, 뷰티블라썸입니다 🌸",
      "help": "무엇이든 편하게 물어보세요",
      "ask": "어떤 시술이 궁금하세요?",
      "topics": [
        "눈밑 지방",
        "윗눈두덩",
        "눈가 리프팅",
        "보톡스",
        "필러",
        "아직 모르겠어요"
      ],
      "start": "대화 시작",
      "other": "메신저로 문의하기",
      "hint": "확인하는 대로 답변드립니다",
      "close": "닫기",
      "language": "상담 언어",
      "copy": "문의 문구 복사",
      "copied": "복사했어요. 상담창에 붙여 넣어 주세요.",
      "question": "{t} 상담을 받고 싶어요.",
      "unsure": "어떤 시술이 저에게 맞을지 상담받고 싶어요."
    },
    "en": {
      "name": "English",
      "lang": "en",
      "brand": "Beauty Blossom",
      "title": "Live chat",
      "status": "Online consultation",
      "greeting": "Hi, welcome to Beauty Blossom 🌸",
      "help": "How can we help you?",
      "ask": "What would you like to ask about?",
      "topics": [
        "Under-eye bags",
        "Upper eyelids",
        "Eye lifting",
        "Botox",
        "Fillers",
        "Not sure yet"
      ],
      "start": "Start chat",
      "other": "Message us on",
      "hint": "We’ll reply as soon as we can.",
      "close": "Close",
      "language": "Chat language",
      "copy": "Copy question",
      "copied": "Copied. Paste it in the chat.",
      "question": "I’d like to ask about {t}.",
      "unsure": "I’d like help choosing a treatment."
    },
    "jp": {
      "name": "日本語",
      "lang": "ja",
      "brand": "ビューティーブロッサム",
      "title": "チャット相談",
      "status": "オンライン相談",
      "greeting": "こんにちは 🌸",
      "help": "お気軽にご相談ください。",
      "ask": "気になるお悩みや施術はありますか？",
      "topics": [
        "目の下のふくらみ",
        "上まぶた",
        "目元のリフトアップ",
        "ボトックス",
        "ヒアルロン酸注入",
        "まだ決めていない"
      ],
      "start": "チャットを始める",
      "other": "メッセージで相談する",
      "hint": "確認でき次第、お返事いたします。",
      "close": "閉じる",
      "language": "相談言語",
      "copy": "相談文をコピー",
      "copied": "コピーしました。チャットに貼り付けてください。",
      "question": "{t}について相談したいです。",
      "unsure": "自分に合う施術について相談したいです。"
    },
    "cn": {
      "name": "简体中文",
      "lang": "zh-CN",
      "brand": "丽朵皮肤科",
      "title": "在线咨询",
      "status": "在线客服",
      "greeting": "您好，欢迎来到丽朵皮肤科 🌸",
      "help": "有什么问题都可以问我们。",
      "ask": "您想了解什么？",
      "topics": [
        "眼袋",
        "上眼睑",
        "眼周提升",
        "肉毒素",
        "玻尿酸填充",
        "还没想好"
      ],
      "start": "开始咨询",
      "other": "其他咨询方式",
      "hint": "我们会尽快回复您。",
      "close": "关闭",
      "language": "咨询语言",
      "copy": "复制咨询内容",
      "copied": "已复制，请粘贴到聊天框。",
      "question": "我想咨询{t}。",
      "unsure": "我想咨询一下自己适合什么项目。"
    },
    "tw": {
      "name": "繁體中文（台灣）",
      "lang": "zh-TW",
      "brand": "麗朵皮膚科",
      "title": "線上諮詢",
      "status": "線上客服",
      "greeting": "您好，歡迎來到麗朵皮膚科 🌸",
      "help": "有任何問題都可以問我們。",
      "ask": "想了解哪個部位或療程呢？",
      "topics": [
        "眼袋",
        "上眼皮",
        "眼周拉提",
        "肉毒桿菌",
        "玻尿酸填充",
        "還沒決定"
      ],
      "start": "開始諮詢",
      "other": "其他聯絡方式",
      "hint": "我們會盡快回覆您。",
      "close": "關閉",
      "language": "諮詢語言",
      "copy": "複製諮詢內容",
      "copied": "已複製，請貼到聊天室。",
      "question": "我想諮詢{t}。",
      "unsure": "想請問有哪些療程適合我？"
    },
    "th": {
      "name": "ภาษาไทย",
      "lang": "th",
      "brand": "Beauty Blossom",
      "title": "แชตปรึกษา",
      "status": "ปรึกษาออนไลน์",
      "greeting": "สวัสดีค่ะ ยินดีต้อนรับสู่ Beauty Blossom 🌸",
      "help": "สอบถามเราได้เลยค่ะ",
      "ask": "สนใจปรึกษาเรื่องไหนคะ",
      "topics": [
        "ถุงใต้ตา",
        "เปลือกตาบน",
        "ยกกระชับรอบดวงตา",
        "โบท็อกซ์",
        "ฟิลเลอร์",
        "ยังไม่แน่ใจ"
      ],
      "start": "เริ่มแชต",
      "other": "ติดต่อผ่านช่องทางอื่น",
      "hint": "เราจะรีบตอบกลับนะคะ",
      "close": "ปิด",
      "language": "ภาษาที่ใช้ปรึกษา",
      "copy": "คัดลอกข้อความ",
      "copied": "คัดลอกแล้ว วางในช่องแชตได้เลย",
      "question": "สนใจปรึกษาเรื่อง{t}ค่ะ",
      "unsure": "อยากปรึกษาว่าหัตถการไหนเหมาะกับฉันค่ะ"
    },
    "hk": {
      "name": "繁體中文（香港）",
      "lang": "zh-HK",
      "brand": "Beauty Blossom",
      "title": "即時對話",
      "status": "網上諮詢",
      "greeting": "你好，歡迎嚟到 Beauty Blossom 🌸",
      "help": "有咩想問都可以同我哋傾。",
      "ask": "想了解邊個部位或療程？",
      "topics": [
        "眼袋",
        "上眼皮",
        "眼周提升",
        "肉毒桿菌",
        "透明質酸填充",
        "仲未決定"
      ],
      "start": "開始對話",
      "other": "其他聯絡方式",
      "hint": "我哋會盡快回覆你。",
      "close": "關閉",
      "language": "對話語言",
      "copy": "複製查詢內容",
      "copied": "已複製，請貼到對話框。",
      "question": "我想了解{t}。",
      "unsure": "我想了解有咩療程適合我。"
    },
    "vn": {
      "name": "Tiếng Việt",
      "lang": "vi",
      "brand": "Beauty Blossom",
      "title": "Chat tư vấn",
      "status": "Tư vấn trực tuyến",
      "greeting": "Beauty Blossom xin chào bạn 🌸",
      "help": "Bạn cần tư vấn gì ạ?",
      "ask": "Bạn quan tâm đến vấn đề nào?",
      "topics": [
        "Bọng mắt",
        "Mí trên",
        "Nâng cơ vùng mắt",
        "Botox",
        "Filler",
        "Chưa quyết định"
      ],
      "start": "Bắt đầu chat",
      "other": "Liên hệ qua ứng dụng",
      "hint": "Chúng tôi sẽ phản hồi sớm nhất có thể.",
      "close": "Đóng",
      "language": "Ngôn ngữ tư vấn",
      "copy": "Sao chép câu hỏi",
      "copied": "Đã sao chép. Hãy dán vào khung chat.",
      "question": "Tôi muốn được tư vấn về {t}.",
      "unsure": "Tôi muốn được tư vấn để chọn liệu trình phù hợp."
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
  const services=[
    ['kakao','카카오톡','https://pf.kakao.com/_yrHCn'],
    ['line','LINE',null],
    ['whatsapp','WhatsApp','https://wa.me/821072157511']
  ];
  const line={jp:'https://lin.ee/TN3UkVE',tw:'https://lin.ee/94G9Vj9',th:'https://lin.ee/xjTYItX'};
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
          <i class="bbw-heart" aria-hidden="true"></i>
          <h2 id="bbw-title"><span></span> <b></b></h2>
          <p class="bbw-status"><i></i><span></span></p>
          <button type="button" data-press autofocus class="bbw-x clay-round clay-round--sm"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12"/></svg></button>
        </header>
        <i class="bbw-cloud bbw-cloud--l" aria-hidden="true"></i><i class="bbw-cloud bbw-cloud--r" aria-hidden="true"></i>
        <div class="bbw-stagebox"><div class="bbw-char"><img width="972" height="1040" alt=""></div></div>
        <div class="bbw-card">
          <div class="bbw-view">
            <p class="bbw-greet"><b></b><span></span></p>
            <p class="bbw-q" id="bbw-question"></p>
            <div class="bbw-chips" role="group" aria-labelledby="bbw-question"></div>
            <div class="bbw-context" hidden>
              <button type="button"></button><span role="status"></span><input hidden readonly>
            </div>
            <a class="clay-btn" data-press data-act="start" ${a11y}></a>
            <div class="bbw-or"></div>
            <div class="bbw-msgr">
              ${services.map(([id,name,url])=>{
                const tag=url?'a':'button';
                const action=url?`href="${url}" ${a11y}`:'type="button" aria-controls="line-links" aria-expanded="false"';
                return `<${tag} ${action} class="clay-round" data-press aria-label="${name}"><img data-src="${id}.webp" width="30" height="30" alt=""></${tag}>`;
              }).join('')}
            </div>
            <div class="bbw-line" id="line-links" hidden>
             ${Object.keys(line).map(k=>`<a lang="${labels[k].lang}" href="${line[k]}" ${a11y}>${labels[k].name}</a>`).join('')}
            </div>
            <p class="bbw-hint"></p>
          </div>
        </div>
      </section>
    </dialog>`;

  const dialog=q('dialog'), panel=q('.bbw-panel'), launcher=q('.bbw-launcher'), char=q('.bbw-char');
  const select=q('select'), start=q('[data-act=start]'), chips=q('.bbw-chips');
  const copy=q('.bbw-context button'), fallback=q('.bbw-context input'), result=q('[role=status]');
  const lineButton=q('.bbw-msgr button'), links=q('#line-links');
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  let selected=-1, opener, timer, ready=false;
  function setText(selector,value){q(selector).textContent=value}
  function resetCopy(){
    result.textContent='';
    fallback.hidden=true;
    copy.hidden=false;
    q('.bbw-context').hidden=selected<0;
    Array.from(chips.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(selected===i)));
  }
  function render(){
    const k=select.value, l=labels[k];
    host.lang=l.lang;
    setText('.bbw-launcher b',l.title);
    setText('#bbw-title span',l.brand);
    setText('#bbw-title b',l.title);
    setText('.bbw-status span',l.status);
    setText('.bbw-greet b',l.greeting);
    setText('.bbw-greet span',l.help);
    setText('.bbw-q',l.ask);
    setText('.bbw-or',l.other);
    setText('.bbw-hint',l.hint);
    q('.bbw-x').setAttribute('aria-label',l.close);
    select.setAttribute('aria-label',l.language);
    copy.textContent=l.copy;
    fallback.setAttribute('aria-label',l.copy);
    start.textContent=l.start;
    start.href=linkFor(k);
    for(const a of heroLinks)a.href=start.href;
    chips.replaceChildren(...l.topics.map(t=>{
      const b=document.createElement('button');
      b.type='button'; b.className='clay-chip'; b.dataset.press=''; b.textContent=t;
      return b;
    }));
    resetCopy();
    q('.bbw-card').scrollTop=0;
  }
  select.value=locale;
  render();
  select.addEventListener('change',render);
  function hop(){
    if(calm.matches)return;
    char.classList.remove('is-hop');
    void char.offsetWidth;
    char.classList.add('is-hop');
  }
  chips.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const index=Array.from(chips.children).indexOf(b);
    selected=selected===index?-1:index;
    resetCopy();
    if(selected>=0)hop();
  });
  copy.addEventListener('click',async()=>{
    const l=labels[select.value], index=selected;
    const message=index===l.topics.length-1?l.unsure:l.question.replace('{t}',l.topics[index]);
    try{
      await navigator.clipboard.writeText(message);
      if(l!==labels[select.value]||index!==selected)return;
      copy.hidden=true;
      result.textContent=l.copied;
    }catch{
      if(l!==labels[select.value]||index!==selected)return;
      fallback.value=message;
      fallback.hidden=false;
      fallback.focus();
      fallback.select();
    }
  });
  lineButton.addEventListener('click',()=>{
    links.hidden=!links.hidden;
    lineButton.setAttribute('aria-expanded',String(!links.hidden));
    if(!links.hidden)links.scrollIntoView({block:'nearest'});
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
  function open(e){
    if(!ready||dialog.open||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    opener=e.currentTarget;
    const pos=opener.getBoundingClientRect();
    if(!q('.bbw-char img').hasAttribute('src')){
      q('.bbw-char img').src=new URL('character.webp',assets);
      for(const img of root.querySelectorAll('[data-src]'))img.src=new URL(img.dataset.src,assets);
    }
    host.setAttribute('data-open','');
    dialog.showModal();
    q('.bbw-card').scrollTop=0;
    panel.style.transformOrigin=`${pos.left+pos.width/2-panel.offsetLeft}px ${pos.top+pos.height/2-panel.offsetTop}px`;
    void panel.offsetWidth;
    panel.classList.add('is-open');
    launcher.classList.remove('is-in');
    q('.bbw-x').focus({preventScroll:true});
    timer=setTimeout(hop,620);
  }
  function close(){
    if(!dialog.open)return;
    clearTimeout(timer);
    panel.classList.remove('is-open');
    launcher.classList.add('is-in');
    links.hidden=true;
    lineButton.setAttribute('aria-expanded','false');
    host.removeAttribute('data-open');
    dialog.close();
    opener?.focus({preventScroll:true});
  }
  q('.bbw-x').addEventListener('click',close);
  dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
  launcher.addEventListener('click',open);
  for(const a of heroLinks)a.addEventListener('click',open);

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
  sheet.href=new URL('widget.css?v=1',assets);
  sheet.onload=()=>{
    host.hidden=false;
    ready=true;
    for(const a of heroLinks){
      const icon=q('.bbw-launcher svg').cloneNode(true);
      icon.setAttribute('width','20');
      icon.setAttribute('height','20');
      a.prepend(icon);
      a.setAttribute('aria-haspopup','dialog');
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
