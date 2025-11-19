/* Init function so you can mount multiple sections if needed */
(function(){
  function initComplianceSection(root){
    const level1 = root.querySelector('#rcs-level1');
    const level2Groups = root.querySelectorAll('.rcs__lvl2');
    const level3Groups = root.querySelectorAll('.rcs__lvl3');
    const cards = root.querySelector('#rcs-cards');
    const crumbs = root.querySelector('#rcs-crumbs');

    let region = 'India';
    let category = 'Medical Device/Healthcare';
    let scheme = 'CDSCO';

    // Initial render
    showOnly(level2Groups, el => el.dataset.region === region);
    showOnly(level3Groups, el => el.dataset.key === `${region}|${category}`);
    renderCards(); updateCrumbs();

    // Level 1: Regions
    level1.querySelectorAll('.rcs__btn').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        region = btn.dataset.region;
        setActive(level1, btn);

        // Show correct category row + set default category
        showOnly(level2Groups, el => el.dataset.region === region);
        const catRow = root.querySelector(`.rcs__lvl2[data-region="${region}"]`);
        const firstCatBtn = catRow.querySelector('.rcs__btn');
        category = firstCatBtn.textContent.trim();
        setActive(catRow, firstCatBtn);

        // Show schemes row for region|category + default scheme (prefer CDSCO for India/MDH)
        showOnly(level3Groups, el => el.dataset.key === `${region}|${category}`);
        const schemeRow = root.querySelector(`.rcs__lvl3[data-key="${region}|${category}"]`);
        const prefer = (region==='India' && category==='Medical Device/Healthcare')
                       ? schemeRow.querySelector('.rcs__btn[data-scheme="CDSCO"]') : null;
        const firstSchemeBtn = prefer || schemeRow.querySelector('.rcs__btn');
        scheme = firstSchemeBtn.textContent.trim();
        setActive(schemeRow, firstSchemeBtn);

        updateCrumbs(); renderCards();
      });
    });

    // Level 2: Categories (event delegation)
    root.addEventListener('click', (e)=>{
      const btn = e.target.closest('.rcs__lvl2 .rcs__btn');
      if(!btn) return;
      const row = btn.closest('.rcs__lvl2');
      if(row.dataset.region !== region) return;

      category = btn.textContent.trim();
      setActive(row, btn);

      showOnly(level3Groups, el => el.dataset.key === `${region}|${category}`);
      const schemeRow = root.querySelector(`.rcs__lvl3[data-key="${region}|${category}"]`);
      const firstSchemeBtn = schemeRow.querySelector('.rcs__btn');
      scheme = firstSchemeBtn.textContent.trim();
      setActive(schemeRow, firstSchemeBtn);

      updateCrumbs(); renderCards();
    });

    // Level 3: Schemes
    root.addEventListener('click', (e)=>{
      const btn = e.target.closest('.rcs__lvl3 .rcs__btn');
      if(!btn) return;
      const row = btn.closest('.rcs__lvl3');
      if(row.dataset.key !== `${region}|${category}`) return;

      scheme = btn.textContent.trim();
      setActive(row, btn);
      updateCrumbs(); renderCards();
    });

    function renderCards(){
      const id = `rcs-tpl-${region}|${category}|${scheme}`;
      const tpl = root.querySelector(`#${cssEscape(id)}`);
      cards.innerHTML = '';
      if(!tpl){
        cards.innerHTML = `<div class="rcs__empty">No content for <b>${esc(region)} › ${esc(category)} › ${esc(scheme)}</b>.</div>`;
        return;
      }
      cards.appendChild(tpl.content.cloneNode(true));
        // >>> ADD THIS LINE <<<
      if (window.NXStepsScan) window.NXStepsScan(cards);
    }

    function updateCrumbs(){
      crumbs.innerHTML = `<b>${esc(region)}</b> › <b>${esc(category)}</b> › <b>${esc(scheme)}</b>`;
    }
  }

  // Utilities
  function setActive(container, btn){
    container.querySelectorAll('.rcs__btn').forEach(x=>x.classList.remove('rcs--active'));
    if(btn) btn.classList.add('rcs--active');
  }
  function showOnly(nodeList, predicate){
    nodeList.forEach(el => el.classList.toggle('rcs--hidden', !predicate(el)));
  }
  function esc(s){return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}

  // Polyfill-ish for CSS.escape (older browsers)
  function cssEscape(id){
    return id.replace(/[^a-zA-Z0-9_-]/g, m => `\\${m}`);
  }

  // Auto-init any section with data-rcs
  document.addEventListener('DOMContentLoaded', ()=>{
    document.querySelectorAll('[data-rcs]').forEach(initComplianceSection);
  });
})();

/* NX Steps — rescannable + resize-safe + DRAG/SWIPE */
(function(){
  function init(root){
    if (!root || root.dataset.nxInited === "1") return;

    const viewport = root.querySelector('.nx-steps__viewport');
    const track    = root.querySelector('.nx-steps__track');
    const prevBtn  = root.querySelector('[data-prev]');
    const nextBtn  = root.querySelector('[data-next]');
    if (!viewport || !track || !prevBtn || !nextBtn) return;

    root.dataset.nxInited = "1";

    const peekDesktop = parseInt(root.dataset.peekDesktop || '80', 10);
    const peekTablet  = parseInt(root.dataset.peekTablet  || '72', 10);
    const peekMobile  = parseInt(root.dataset.peekMobile  || '56', 10);

    const CLONE_COUNT = 2;
    const slides = Array.from(track.children);
    const total  = slides.length;

    // Seamless loop clones
    const head = slides.slice(0, CLONE_COUNT).map(n => n.cloneNode(true));
    const tail = slides.slice(-CLONE_COUNT).map(n => n.cloneNode(true));
    tail.forEach(c => track.insertBefore(c, track.firstChild));
    head.forEach(c => track.appendChild(c));

    let index  = CLONE_COUNT;
    let locked = false;
    let perView = 2;

    const gap  = () => parseFloat(getComputedStyle(track).gap) || 0;
    const hpad = () => {
      const cs = getComputedStyle(track);
      return (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    };
    const vw   = () => Math.max(0, viewport.getBoundingClientRect().width - hpad());

    function applyMode(){
      const w = vw();
      if (window.innerWidth >= 1024){       // Desktop: 2 full + peek
        perView = 2;
        const cardW = (w - peekDesktop - gap()) / 2;
        root.style.setProperty('--nx-slide-width', Math.max(0, cardW) + 'px');
      }else if (window.innerWidth > 640){   // Tablet: 1 + peek
        perView = 1;
        const cardW = w - peekTablet;
        root.style.setProperty('--nx-slide-width', Math.max(0, cardW) + 'px');
      }else{                                 // Mobile: 1 + peek
        perView = 1;
        const cardW = w - peekMobile;
        root.style.setProperty('--nx-slide-width', Math.max(0, cardW) + 'px');
      }
    }

    function slideWidth(){
      const v = getComputedStyle(root).getPropertyValue('--nx-slide-width').trim();
      return v ? parseFloat(v) : vw() / perView;
    }

    // Keep track of the current translate (in px) for smooth dragging
    let currentOffset = 0;
    function targetOffsetFor(i){ return Math.round(i * (slideWidth() + gap())); }

    function go(i, animate=true){
      currentOffset = targetOffsetFor(i);
      track.style.transition = animate ? 'transform .4s ease' : 'none';
      track.style.transform  = `translateX(${-currentOffset}px)`;
    }

    function layout(){
      applyMode();
      go(index, false);
    }
    layout();
    window.addEventListener('resize', layout, {passive:true});
    new ResizeObserver(layout).observe(viewport);

    function next(){ if(locked) return; locked = true; index++; go(index); }
    function prev(){ if(locked) return; locked = true; index--; go(index); }
    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);

    viewport.addEventListener('keydown', e=>{
      if(e.key === 'ArrowRight') next();
      if(e.key === 'ArrowLeft')  prev();
    });

    track.addEventListener('transitionend', ()=>{
      locked = false;
      if(index >= total + CLONE_COUNT){ index = CLONE_COUNT; go(index, false); track.offsetHeight; }
      else if(index < CLONE_COUNT){ index = total + CLONE_COUNT - 1; go(index, false); track.offsetHeight; }
    });

    /* ---------- Drag / Swipe ---------- */
    let dragging = false;
    let startX   = 0;            // pointer start X
    let baseOff  = 0;            // offset at drag start
    let moved    = 0;            // total movement
    let lastX    = 0, lastT = 0; // for simple velocity
    let velX     = 0;

    const THRESHOLD = () => Math.min(140, Math.max(60, slideWidth() * 0.18)); // distance to change slide
    const MAX_SWIPE_TIME = 260;  // fast swipe window (ms)
    const MIN_SWIPE_VEL  = 0.35; // px/ms

    function onPointerDown(e){
      if (locked) return;
      dragging = true;
      moved = 0;
      const now = performance.now();
      lastT = now;
      lastX = pointerX(e);

      startX = lastX;
      baseOff = currentOffset;

      viewport.classList.add('is-dragging');
      track.style.transition = 'none';

      // Capture pointer so even if you leave the element, we keep receiving moves
      viewport.setPointerCapture?.(e.pointerId);
      e.preventDefault();
    }

    function onPointerMove(e){
      if (!dragging) return;
      const x = pointerX(e);
      const dx = x - startX; // positive -> dragging right
      moved = dx;

      const now = performance.now();
      const dt = Math.max(1, now - lastT);
      velX = (x - lastX) / dt; // px per ms
      lastX = x; lastT = now;

      const newOffset = Math.max(0, baseOff - dx); // subtract to move track with cursor
      currentOffset = newOffset;
      track.style.transform = `translateX(${-currentOffset}px)`;
      e.preventDefault();
    }

    function onPointerUp(e){
      if (!dragging) return;
      dragging = false;
      viewport.classList.remove('is-dragging');

      // Decide: snap to next/prev based on distance or quick swipe velocity
      const dist = moved; // +right, -left (relative to start)
      const quickSwipe = (performance.now() - lastT) < MAX_SWIPE_TIME && Math.abs(velX) > MIN_SWIPE_VEL;

      let advanced = false;
      if (quickSwipe){
        if (velX < 0){ next(); advanced = true; }  // swiped left quickly
        else if (velX > 0){ prev(); advanced = true; } // swiped right quickly
      }
      if (!advanced){
        if (dist <= -THRESHOLD()){ next(); }         // dragged left far enough
        else if (dist >= THRESHOLD()){ prev(); }     // dragged right far enough
        else { go(index); }                          // snap back
      }

      // Release capture if used
      try{ viewport.releasePointerCapture?.(e.pointerId); }catch(_){}
    }

    function pointerX(e){
      // Works for MouseEvent, PointerEvent, TouchEvent
      if (e.touches && e.touches[0]) return e.touches[0].clientX;
      if (e.changedTouches && e.changedTouches[0]) return e.changedTouches[0].clientX;
      return e.clientX;
    }

    // Pointer events (best), fallback to mouse/touch if needed
    if (window.PointerEvent){
      viewport.addEventListener('pointerdown', onPointerDown, {passive:false});
      viewport.addEventListener('pointermove', onPointerMove, {passive:false});
      viewport.addEventListener('pointerup',   onPointerUp,   {passive:false});
      viewport.addEventListener('pointercancel', onPointerUp,  {passive:false});
      viewport.addEventListener('pointerleave',  onPointerUp,  {passive:false});
    }else{
      // Fallback
      viewport.addEventListener('mousedown', (e)=>{ onPointerDown(e); document.addEventListener('mousemove', onPointerMove, {passive:false}); document.addEventListener('mouseup', onDocUp, {passive:false}); }, {passive:false});
      function onDocUp(e){ onPointerUp(e); document.removeEventListener('mousemove', onPointerMove); document.removeEventListener('mouseup', onDocUp); }
      viewport.addEventListener('touchstart', onPointerDown, {passive:false});
      viewport.addEventListener('touchmove',  onPointerMove, {passive:false});
      viewport.addEventListener('touchend',   onPointerUp,   {passive:false});
      viewport.addEventListener('touchcancel',onPointerUp,   {passive:false});
    }
  }

  function scan(scope){ (scope || document).querySelectorAll('[data-nx-steps]').forEach(init); }
  window.NXStepsScan = scan;
  document.addEventListener('DOMContentLoaded', ()=> scan());
})();


// Product Design / Testing dropdown toggle
(function () {
  const btn = document.querySelector('.pdTest [data-toggle]');
  const panel = document.querySelector('.pdTest #testing-dd');
  if (!btn || !panel) return;

  function toggle(open) {
    const willOpen = open ?? panel.hasAttribute('hidden');
    if (willOpen) {
      panel.removeAttribute('hidden');
      btn.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    } else {
      panel.setAttribute('hidden', '');
      btn.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }
  }

  btn.addEventListener('click', () => toggle());

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (
      !panel.hasAttribute('hidden') &&
      !panel.contains(e.target) &&
      e.target !== btn &&
      !btn.contains(e.target)
    ) {
      toggle(false);
    }
  });

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggle(false);
  });
})();
