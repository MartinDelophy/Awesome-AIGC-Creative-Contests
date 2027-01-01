// Each cut has its own mobile framing. Fetch only when the section is in view.
export function initFilms(icons, t) {
  const stage = document.querySelector('.cinema');
  const transport = document.querySelector('#transport');
  const motion = document.querySelector('#motion');
  const tracks = document.querySelector('#tracks');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width: 700px)');
  const names = ['eclipse','pelagic','afterhours'];
  let current = 0;
  let running = !reduce.matches && !navigator.connection?.saveData;
  let visible = false;
  let film;
  const segments = names.map((name,i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.addEventListener('click', () => select(i));
    tracks.append(b);
    return b;
  });
  const updateProgress = () => {
    const progress = film?.duration ? film.currentTime / film.duration : 0;
    segments.forEach((b,i) => {
      const fill = i < current ? 1 : i > current ? 0 : running ? Math.max(.08,progress) : 1;
      b.style.setProperty('--progress',fill);
      b.setAttribute('aria-pressed',String(i===current));
    });
  };
  function label() {
    document.querySelector('#position').textContent = String(current+1).padStart(2,'0');
    motion.innerHTML = icons(running?'pause-fill':'play-fill');
    motion.setAttribute('aria-label',t(running?'pause':'play'));
    segments.forEach((b,i) => b.setAttribute('aria-label',t(names[i])));
    updateProgress();
  }
  function sync() {
    if (!visible || document.hidden || !running || document.querySelector('dialog[open]')) {
      film?.pause();
      return;
    }
    if (!film) { select(current); return; }
    const next = film;
    if (!next.getAttribute('src')) next.src = next.dataset.src;
    next.play().catch(err => {
      if (film !== next || err.name === 'AbortError') return;
      running = false;
      label();
    });
  }
  function select(i) {
    current = (i + names.length) % names.length;
    const base = `./assets/site/films/${names[current]}${small.matches?'-sm':''}`;
    const old = stage.querySelector('.showing');
    film?.pause();
    const next = document.createElement('video');
    next.className = 'scene';
    next.muted = next.defaultMuted = next.playsInline = true;
    next.preload = 'none';
    next.poster = base+'.webp';
    next.dataset.src = base+'.mp4';
    next.setAttribute('aria-hidden','true');
    next.addEventListener('timeupdate', updateProgress);
    next.addEventListener('ended', () => {
      if (next === film && running) select(current+1);
    });
    const reveal = () => {
      if (film !== next || next.classList.contains('showing')) return;
      next.classList.add('showing');
      if (old) {
        old.classList.remove('showing');
        setTimeout(() => old.remove(), 850);
      }
    };
    if (film && film !== old) film.remove();
    const poster = new Image();
    poster.onload = reveal;
    poster.src = next.poster;
    next.addEventListener('loadeddata',reveal,{once:true});
    stage.append(next);
    film = next;
    label();
    sync();
  }
  motion.addEventListener('click', () => { running = !running; label(); sync(); });
  document.querySelector('#previous').addEventListener('click', () => select(current-1));
  document.querySelector('#next').addEventListener('click', () => select(current+1));
  document.addEventListener('visibilitychange', sync);
  // The fixed navigation covers the last strip of the film after scrolling.
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= .2;
    sync();
  }, { threshold: .2 }).observe(stage);
  new MutationObserver(sync).observe(document.querySelector('dialog'),{attributeFilter:['open']});
  reduce.addEventListener('change', () => { running = !reduce.matches; label(); sync(); });
  small.addEventListener('change', () => { if (film) select(current); });
  transport.hidden = false;
  label();
  return label;
}

// A short silent preview starts only after deliberate hover or keyboard focus.
// Keep the poster on touch screens, in data saver mode and for reduced motion.
export function initPreviews(grid) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let active, timer, video;
  function stop() {
    clearTimeout(timer);
    active = null;
    if (!video) return;
    const old = video;
    video = null;
    old.pause();
    old.classList.remove('playing');
    setTimeout(() => old.remove(), 240);
  }
  function start(link) {
    if (!link || link === active || reduce.matches || navigator.connection?.saveData) return;
    stop();
    if (!link.querySelector('.art img')) return;
    active = link;
    timer = setTimeout(() => {
      if (!link.isConnected || document.hidden || document.querySelector('dialog[open]')) return stop();
      const wrap = link.querySelector('.art');
      const poster = wrap?.querySelector('img');
      if (!poster) return stop();
      const clip = document.createElement('video');
      video = clip;
      clip.setAttribute('aria-hidden','true');
      clip.muted = clip.defaultMuted = clip.playsInline = clip.disablePictureInPicture = true;
      clip.src = poster.src.replace(/\.webp$/,'.mp4');
      clip.addEventListener('playing', () => {
        if (clip === video) clip.classList.add('playing');
      },{ once:true });
      const finish = () => { if (clip === video) stop(); };
      clip.addEventListener('ended',finish,{ once:true });
      wrap.append(clip);
      clip.play().catch(finish);
    }, 160);
  }
  grid.addEventListener('pointerover', event => {
    if (event.pointerType === 'mouse') start(event.target.closest('.card-link'));
  });
  grid.addEventListener('focusin', event => {
    if (event.target.matches('.card-link:focus-visible')) start(event.target);
  });
  for (const type of ['pointerout','focusout']) {
    grid.addEventListener(type, event => {
      if (active?.contains(event.target) && !active.contains(event.relatedTarget)) stop();
    });
  }
  document.addEventListener('visibilitychange', stop);
  reduce.addEventListener('change', stop);
  return stop;
}
