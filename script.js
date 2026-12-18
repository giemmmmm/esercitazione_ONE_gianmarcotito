/* ===== GMT STUDIO — UNIFICATO (DESKTOP + MOBILE) ===== */

/* ==================== DESKTOP VIEW ==================== */
const desktop = document.querySelector('.desktop-view');
if (desktop) {
  // Menu hamburger (tra 769px e 1100px)
  const dBurger = desktop.querySelector('#d-burger');
  const dNav = desktop.querySelector('#d-nav');
  dBurger.addEventListener('click', () => {
    const open = dNav.classList.toggle('is-open');
    dBurger.classList.toggle('is-open', open);
    dBurger.setAttribute('aria-expanded', open);
  });
  dNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    dNav.classList.remove('is-open');
    dBurger.classList.remove('is-open');
    dBurger.setAttribute('aria-expanded', false);
  }));

  // Header che si rimpicciolisce quando scorri
  const dHeader = desktop.querySelector('.header');
  window.addEventListener('scroll', () => {
    dHeader.classList.toggle('is-small', window.scrollY > 40);
  });

  // Comparsa degli elementi durante lo scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  desktop.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Caroselli: frecce, pallini, trascinamento col mouse
  desktop.querySelectorAll('[data-carousel]').forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const slides = [...track.children];
    const dotsBox = carousel.querySelector('.dots');

    const dots = slides.map((_, i) => {
      const d = document.createElement('button');
      d.className = 'dot' + (i === 0 ? ' is-active' : '');
      d.setAttribute('aria-label', 'Vai alla foto ' + (i + 1));
      d.addEventListener('click', () => goTo(i));
      dotsBox.appendChild(d);
      return d;
    });

    const current = () => {
      let best = 0, min = Infinity;
      slides.forEach((s, i) => {
        const dist = Math.abs(s.offsetLeft - track.offsetLeft - track.scrollLeft);
        if (dist < min) { min = dist; best = i; }
      });
      return best;
    };
    const goTo = i => {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: 'smooth' });
    };

    carousel.querySelector('.arrow--prev').addEventListener('click', () => goTo(current() - 1));
    carousel.querySelector('.arrow--next').addEventListener('click', () => goTo(current() + 1));

    // contatore "1 / 4"
    const counter = document.createElement('span');
    counter.className = 'counter';
    carousel.querySelector('.carousel-controls').appendChild(counter);
    const update = () => {
      const c = current();
      dots.forEach((d, i) => d.classList.toggle('is-active', i === c));
      counter.textContent = (c + 1) + ' / ' + slides.length;
    };
    track.addEventListener('scroll', update);
    update();

    // trascina con il mouse
    let down = false, startX = 0, startScroll = 0;
    track.addEventListener('mousedown', e => {
      down = true; startX = e.pageX; startScroll = track.scrollLeft; track.classList.add('is-dragging');
    });
    window.addEventListener('mouseup', () => {
      if (!down) return;
      down = false; track.classList.remove('is-dragging'); goTo(current());
    });
    track.addEventListener('mousemove', e => {
      if (!down) return;
      e.preventDefault();
      track.scrollLeft = startScroll - (e.pageX - startX);
    });
  });

  // Modulo contatti desktop (demo)
  const dForm = desktop.querySelector('#d-form');
  dForm.addEventListener('submit', e => {
    e.preventDefault();
    dForm.querySelector('.form-ok').hidden = false;
    dForm.reset();
  });
}

/* ==================== MOBILE VIEW ==================== */
const mobile = document.querySelector('.mobile-view');
if (mobile) {
  // Menu hamburger
  const mBurger = mobile.querySelector('#m-burger');
  const mMenu = mobile.querySelector('#m-menu');
  const toggleMenu = force => {
    const open = mMenu.classList.toggle('is-open', force);
    mBurger.classList.toggle('is-open', open);
    mBurger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  mBurger.addEventListener('click', () => toggleMenu());
  mMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  // Progetti a fisarmonica: il "+" apre e chiude
  mobile.querySelectorAll('.project-head').forEach(head => {
    head.addEventListener('click', () => {
      const project = head.parentElement;
      const open = project.classList.toggle('is-open');
      head.setAttribute('aria-expanded', open);
    });
  });

  // "Leggi tutto" per Controcanto
  mobile.querySelectorAll('.more').forEach(btn => {
    const p = mobile.querySelector('#' + btn.dataset.target);
    if (!p) return;
    btn.addEventListener('click', () => {
      const expanded = p.classList.toggle('is-expanded');
      btn.textContent = expanded ? 'Chiudi −' : 'Leggi tutto +';
    });
  });

  // Caroselli: scorrimento col dito + pallini
  mobile.querySelectorAll('[data-carousel]').forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const slides = [...track.children];
    const dotsBox = carousel.querySelector('.dots');

    const goTo = i => track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft - 16, behavior: 'smooth' });
    const dots = slides.map((_, i) => {
      const d = document.createElement('button');
      d.className = 'dot' + (i === 0 ? ' is-active' : '');
      d.setAttribute('aria-label', 'Vai alla foto ' + (i + 1));
      d.addEventListener('click', () => goTo(i));
      dotsBox.appendChild(d);
      return d;
    });

    track.addEventListener('scroll', () => {
      let best = 0, min = Infinity;
      slides.forEach((s, i) => {
        const dist = Math.abs(s.offsetLeft - track.offsetLeft - 16 - track.scrollLeft);
        if (dist < min) { min = dist; best = i; }
      });
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) best = slides.length - 1;
      dots.forEach((d, i) => d.classList.toggle('is-active', i === best));
    });
  });

  // Modulo contatti mobile (demo)
  const mForm = mobile.querySelector('#m-form');
  mForm.addEventListener('submit', e => {
    e.preventDefault();
    mForm.querySelector('.form-ok').hidden = false;
    mForm.reset();
  });
}
