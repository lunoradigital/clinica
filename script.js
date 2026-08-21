  // ---------- Data ----------
  const services = [
    {seed:"whiten", tag:"Estética", title:"Branqueamento dentário", bullets:["Resultados visíveis","Tratamento acompanhado","Cuidados para manter o resultado"], before:"assets/img/transformations-antes-branqueamento.webp", after:"assets/img/transformations-depois-branqueamento.webp"},
    {seed:"ortho", tag:"Ortodontia", title:"Ortodontia", bullets:["Aparelhos fixos ou transparentes","Acompanhamento durante o tratamento","Plano adaptado ao seu caso"], before:"assets/img/transformations-antes-ortodontia.webp", after:"assets/img/transformations-depois-ortodontia.webp"},
    {seed:"implant", tag:"Reabilitação", title:"Implantes dentários", bullets:["Substituição de dentes em falta","Planeamento digital","Materiais biocompatíveis"], before:"assets/img/transformations-antes-implante-dentario.webp", after:"assets/img/transformations-depois-implante-dentario.webp"},
    {seed:"veneer", tag:"Estética", title:"Facetas de porcelana", bullets:["Melhoria da forma e cor","Resultado natural","Planeamento personalizado"], before:"assets/img/transformations-antes-facetas-porcelana.webp", after:"assets/img/transformations-depois-facetas-porcelana.webp"},
    {seed:"clean", tag:"Prevenção", title:"Limpeza e profilaxia", bullets:["Remoção de tártaro e placa","Avaliação preventiva","Orientação para os cuidados em casa"], before:"assets/img/transformations-antes-limpeza-profilaxia.webp", after:"assets/img/transformations-depois-limpeza-profilaxia.webp"},
    {seed:"rehab", tag:"Reabilitação", title:"Reabilitação oral", bullets:["Plano completo de tratamento","Recuperação da função oral","Acompanhamento em todas as fases"], before:"assets/img/transformations-antes-reabilitacao-oral.webp", after:"assets/img/transformations-depois-reabilitacao-oral.webp"},
  ];

  const results = [
    {seed:"case1", num:"01", cat:"Ortodontia", title:"Alinhamento em 14 meses", before:"assets/img/transformations-antes-ortodontia.webp", after:"assets/img/transformations-depois-ortodontia.webp"},
    {seed:"case2", num:"02", cat:"Facetas", title:"Um sorriso renovado", before:"assets/img/transformations-antes-facetas-porcelana.webp", after:"assets/img/transformations-depois-facetas-porcelana.webp"},
    {seed:"case3", num:"03", cat:"Implantes", title:"Reabilitação do sorriso", before:"assets/img/transformations-antes-implante-dentario.webp", after:"assets/img/transformations-depois-implante-dentario.webp"},
    {seed:"case4", num:"04", cat:"Branqueamento", title:"Até 6 níveis mais claro", before:"assets/img/transformations-antes-branqueamento.webp", after:"assets/img/transformations-depois-branqueamento.webp"},
    {seed:"case5", num:"05", cat:"Reabilitação", title:"Recuperação da mordida", before:"assets/img/transformations-antes-reabilitacao-oral.webp", after:"assets/img/transformations-depois-reabilitacao-oral.webp"},
  ];

  function resultCardHTML(r){
    return `
      <div class="ba-frame">
        <span class="ba-tag" data-label>Antes</span>
        <img class="ba-img active" src="${r.before}" alt="${r.title} — antes" loading="lazy" decoding="async">
        <img class="ba-img" src="${r.after}" alt="${r.title} — depois" loading="lazy" decoding="async">
      </div>
      <span class="result-number">${r.num}</span>
      <div class="result-content">
        <span class="result-cat">${r.cat}</span>
        <h3>${r.title}</h3>
        <span class="result-cta-link">
          Veja o antes e depois <span>→</span>
        </span>
      </div>`;
  }

  // ---------- Render services ----------
  const grid = document.getElementById('servicesGrid');
  services.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'service-card reveal';
    card.style.transitionDelay = `${(i % 3) * 0.1}s`;
    card.innerHTML = `
      <div class="ba-frame">
        <span class="ba-tag" data-label>Antes</span>
        <img class="ba-img active" src="${s.before}" alt="${s.title} — antes" loading="lazy" decoding="async">
        <img class="ba-img" src="${s.after}" alt="${s.title} — depois" loading="lazy" decoding="async">
      </div>
      <div class="service-body">
        <span class="eyebrow" style="font-size:0.62rem;">${s.tag}</span>
        <h3>${s.title}</h3>
        <ul>${s.bullets.map(b=>`
          <li>
            <svg class="check-icon" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="7"/>
              <path d="M4.5 8.2 L7 10.5 L11.5 5.5" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            ${b}
          </li>`).join('')}</ul>
        <button type="button" class="btn-line contact-trigger">Quero este serviço</button>
      </div>`;
    grid.appendChild(card);
  });

  // ---------- Render results (duplicated so there's more to browse) ----------
  const track = document.getElementById('carouselTrack');
  function makeResultCard(r, i){
    const c = document.createElement('div');
    c.className = 'result-card reveal';
    c.style.transitionDelay = `${(i % 4) * 0.08}s`;
    c.innerHTML = resultCardHTML(r);
    c.setAttribute('data-open-case', '');
    c.setAttribute('role', 'button');
    c.setAttribute('tabindex', '0');
    c.dataset.seed = r.seed;
    c.dataset.title = r.title;
    c.dataset.cat = r.cat;
    c.dataset.num = r.num;
    c.dataset.before = r.before;
    c.dataset.after = r.after;
    return c;
  }
  results.forEach((r, i) => track.appendChild(makeResultCard(r, i)));

  // ---------- Synced crossfade (all cards in a group fade together) ----------
  function setupSyncedCrossfade(selector, interval){
    const cards = document.querySelectorAll(selector);
    let after = false;
    setInterval(() => {
      after = !after;
      cards.forEach(card => {
        const imgs = card.querySelectorAll('.ba-img');
        const label = card.querySelector('[data-label]');
        if(imgs.length < 2) return;
        imgs[0].classList.toggle('active', !after);
        imgs[1].classList.toggle('active', after);
        if(label) label.textContent = after ? 'Depois' : 'Antes';
      });
    }, interval);
  }
  setupSyncedCrossfade('.service-card', 5800);
  setupSyncedCrossfade('.result-card', 9000);

  // ---------- Case modal (Ver o caso: antes/depois estático) ----------
  const caseModalOverlay = document.getElementById('caseModalOverlay');
  const caseModalClose = document.getElementById('caseModalClose');
  const caseModalCat = document.getElementById('caseModalCat');
  const caseModalTitle = document.getElementById('caseModalTitle');
  const caseModalBefore = document.getElementById('caseModalBefore');
  const caseModalAfter = document.getElementById('caseModalAfter');

  function openCaseModal(data){
    caseModalCat.textContent = `Caso nº ${data.num} · ${data.cat}`;
    caseModalTitle.textContent = data.title;
    caseModalBefore.src = data.before;
    caseModalBefore.alt = `${data.title} — antes`;
    caseModalAfter.src = data.after;
    caseModalAfter.alt = `${data.title} — depois`;
    caseModalOverlay.classList.add('open');
    document.body.classList.add('modal-open');
  }
  function closeCaseModal(){
    caseModalOverlay.classList.remove('open');
    document.body.classList.remove('modal-open');
  }
  track.addEventListener('click', (e) => {
    if(dragMoved) return; // ignore click that ends a swipe/drag
    const trigger = e.target.closest('[data-open-case]');
    if(!trigger) return;
    e.preventDefault();
    openCaseModal(trigger.dataset);
  });
  track.addEventListener('keydown', (e) => {
    if(e.key !== 'Enter' && e.key !== ' ') return;
    const trigger = e.target.closest('[data-open-case]');
    if(!trigger) return;
    e.preventDefault();
    openCaseModal(trigger.dataset);
  });
  caseModalClose.addEventListener('click', closeCaseModal);
  caseModalOverlay.addEventListener('click', (e) => { if(e.target === caseModalOverlay) closeCaseModal(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape' && caseModalOverlay.classList.contains('open')) closeCaseModal(); });

  // ---------- Manual drag-to-scroll (mouse + touch) ----------
  let isDown = false, startX, scrollStart, dragMoved = false;
  track.addEventListener('pointerdown', (e) => {
    isDown = true;
    dragMoved = false;
    track.classList.add('dragging');
    startX = e.pageX;
    scrollStart = track.scrollLeft;
  });
  window.addEventListener('pointerup', () => {
    if(isDown){ isDown = false; track.classList.remove('dragging'); }
  });
  window.addEventListener('pointermove', (e) => {
    if(!isDown) return;
    if(Math.abs(e.pageX - startX) > 6) dragMoved = true;
    track.scrollLeft = scrollStart - (e.pageX - startX);
  });

  // Arrow buttons: nudge one card at a time
  function scrollByCard(dir){
    const card = track.querySelector('.result-card');
    const gap = 22;
    track.scrollBy({left: dir * (card.offsetWidth + gap), behavior:'smooth'});
  }
  document.getElementById('prevArrow').addEventListener('click', () => scrollByCard(-1));
  document.getElementById('nextArrow').addEventListener('click', () => scrollByCard(1));

  // ---------- Header shadow on scroll ----------
  const header = document.getElementById('siteHeader');
  function onScroll(){
    header.querySelector('.nav-pill').style.boxShadow = window.scrollY > 40
      ? '0 12px 34px -14px rgba(11,31,58,0.32)'
      : '0 8px 30px -14px rgba(11,31,58,0.25)';
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  // ---------- Mobile menu ----------
  const mobileMenu = document.getElementById('mobileMenu');
  document.getElementById('hamburgerBtn').addEventListener('click', () => mobileMenu.classList.add('open'));
  document.getElementById('closeMenuBtn').addEventListener('click', () => mobileMenu.classList.remove('open'));
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

  // ---------- Floating contact: hidden while Home is in view ----------
  const floatingContact = document.getElementById('floatingContact');
  const homeSection = document.getElementById('home');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      floatingContact.classList.toggle('visible', !entry.isIntersecting);
    });
  }, {threshold:0.35});
  io.observe(homeSection);

  // ---------- Global "Entrar em contacto" popup (shared by every contact-trigger button) ----------
  const globalPopup = document.getElementById('globalChannelPopup');
  let activePopupTrigger = null;

  function positionPopup(trigger){
    const rect = trigger.getBoundingClientRect();
    const margin = 14;
    globalPopup.style.visibility = 'hidden';
    globalPopup.classList.add('open');
    const popupWidth = globalPopup.offsetWidth || 220;
    const popupHeight = globalPopup.offsetHeight || 150;
    globalPopup.classList.remove('open');
    globalPopup.style.visibility = '';

    let left = rect.left;
    if(left + popupWidth > window.innerWidth - margin){
      left = rect.right - popupWidth;
    }
    if(left < margin) left = margin;

    let top = rect.bottom + 10;
    if(top + popupHeight > window.innerHeight - margin){
      top = rect.top - popupHeight - 10;
    }
    if(top < margin) top = margin;

    globalPopup.style.left = `${left}px`;
    globalPopup.style.top = `${top}px`;
  }

  function openGlobalPopup(trigger){
    activePopupTrigger = trigger;
    positionPopup(trigger);
    globalPopup.classList.add('open');
  }
  function closeGlobalPopup(){
    globalPopup.classList.remove('open');
    activePopupTrigger = null;
  }

  document.querySelectorAll('.contact-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if(activePopupTrigger === btn){ closeGlobalPopup(); return; }
      openGlobalPopup(btn);
    });
  });
  document.addEventListener('click', (e) => {
    if(!globalPopup.contains(e.target) && e.target !== activePopupTrigger && !(activePopupTrigger && activePopupTrigger.contains(e.target))){
      closeGlobalPopup();
    }
  });
  window.addEventListener('scroll', () => { if(activePopupTrigger) positionPopup(activePopupTrigger); }, {passive:true});
  window.addEventListener('resize', () => { if(activePopupTrigger) positionPopup(activePopupTrigger); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeGlobalPopup(); });

  // ---------- Count-up numbers (animate once when scrolled into view) ----------
  const countEls = document.querySelectorAll('.count-up');
  if(countEls.length && 'IntersectionObserver' in window){
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const duration = 1100;
        const start = performance.now();
        function tick(now){
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if(progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        countObserver.unobserve(el);
      });
    }, {threshold:0.6});
    countEls.forEach(el => countObserver.observe(el));
  } else {
    countEls.forEach(el => { el.textContent = el.dataset.target + (el.dataset.suffix || ''); });
  }

  // ---------- Scroll reveal (subtle entrance for key sections) ----------
  const revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {threshold:0.15, rootMargin:'0px 0px -40px 0px'});
    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }