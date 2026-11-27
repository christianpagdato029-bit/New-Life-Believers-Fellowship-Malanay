 const header = document.querySelector('header');
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelectorAll('#site-nav a');

  function setMenu(open) {
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Isara ang menu' : 'Buksan ang menu');
  }

  toggle.addEventListener('click', () => {
    setMenu(!header.classList.contains('menu-open'));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('click', (e) => {
    if (!header.contains(e.target)) setMenu(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 720) setMenu(false);
  });





  (() => {
  const carousel = document.querySelector('.carousel');
  const viewport = carousel.querySelector('.carousel-viewport');
  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(track.children);
  const dotsWrap = carousel.querySelector('.carousel-dots');
  let index = 0;
  let startX = 0;
  let startedOnVideo = false;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Pumunta sa slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;

    slides.forEach((slide, n) => {
      const video = slide.querySelector('video');
      if (video) video.pause();
      slide.inert = n !== index;
    });
    dots.forEach((dot, n) => dot.classList.toggle('active', n === index));
  }

  carousel.querySelector('.prev').addEventListener('click', () => goTo(index - 1));
  carousel.querySelector('.next').addEventListener('click', () => goTo(index + 1));

  carousel.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'VIDEO') return;
    if (e.key === 'ArrowLeft') goTo(index - 1);
    if (e.key === 'ArrowRight') goTo(index + 1);
  });

  viewport.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    startedOnVideo = e.target.tagName === 'VIDEO';
  }, { passive: true });

  viewport.addEventListener('touchend', (e) => {
    if (startedOnVideo) return;
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 50) goTo(index + (diff < 0 ? 1 : -1));
  });

  goTo(0);
})();