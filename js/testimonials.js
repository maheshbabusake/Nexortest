document.addEventListener("DOMContentLoaded", () => {
  const AUTOPLAY_INTERVAL = 2000;
  const AUTOPLAY_RESUME   = 1500;

  document.querySelectorAll(".home-testimonials .ht-track").forEach(track => {
    // find the buttons near this track
    const scroller = track.closest(".ht-scroller");
    const prevBtn  = scroller?.querySelector(".ht-prev");
    const nextBtn  = scroller?.querySelector(".ht-next");

    let isDown = false, startX = 0, startScroll = 0;
    let dragMoved = false;
    const DRAG_THRESHOLD = 5;

    track.addEventListener("dragstart", e => e.preventDefault());

    track.addEventListener("pointerdown", e => {
      isDown = true;
      dragMoved = false;
      startX = e.clientX;
      startScroll = track.scrollLeft;
      track.setPointerCapture(e.pointerId);
      track.classList.add("is-dragging");
      stopAutoplay();
    });

    track.addEventListener("pointermove", e => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > DRAG_THRESHOLD) dragMoved = true;
      track.scrollLeft = startScroll - dx;
      if (dragMoved) e.preventDefault();
    }, { passive: false });

    function endDrag(e){
      if (!isDown) return;
      isDown = false;
      track.releasePointerCapture?.(e.pointerId);
      track.classList.remove("is-dragging");
      queueAutoplay();
    }
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    track.addEventListener("pointerleave", endDrag);

    track.addEventListener("click", (e) => {
      if (dragMoved) { e.preventDefault(); e.stopPropagation(); }
    }, true);

    // --- Autoplay (unchanged) ---
    let timer = null, resumeTimer = null;

    const getStep = () => {
      const card = track.querySelector(".ht-card");
      if (!card) return 300;
      const gap = parseInt(getComputedStyle(track).columnGap || "16", 10);
      return card.getBoundingClientRect().width + gap;
    };

    function atEnd(){ return track.scrollLeft >= (track.scrollWidth - track.clientWidth - 2); }
    function nextSlide(){
      if (atEnd()) track.scrollTo({ left: 0, behavior: "smooth" });
      else track.scrollBy({ left: getStep(), behavior: "smooth" });
    }
    function startAutoplay(){ if (!timer) timer = setInterval(nextSlide, AUTOPLAY_INTERVAL); }
    function stopAutoplay(){ if (timer) { clearInterval(timer); timer = null; } if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; } }
    function queueAutoplay(){ if (resumeTimer) clearTimeout(resumeTimer); resumeTimer = setTimeout(startAutoplay, AUTOPLAY_RESUME); }

    track.addEventListener("mouseenter", stopAutoplay);
    track.addEventListener("mouseleave", queueAutoplay);
    document.addEventListener("visibilitychange", () => { if (document.hidden) stopAutoplay(); else queueAutoplay(); });

    // --- Button clicks ---
    prevBtn?.addEventListener("click", () => {
      stopAutoplay();
      track.scrollBy({ left: -getStep(), behavior: "smooth" });
      queueAutoplay();
    });
    nextBtn?.addEventListener("click", () => {
      stopAutoplay();
      track.scrollBy({ left:  getStep(), behavior: "smooth" });
      queueAutoplay();
    });

    // go!
    queueAutoplay();
    window.addEventListener("resize", () => { stopAutoplay(); queueAutoplay(); }, { passive: true });
  });
});
