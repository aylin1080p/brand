const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const initResizableNavbar = () => {
  const navShell = document.getElementById('nav-shell');
  const menuToggle = document.getElementById('menu-toggle');
  const siteNav = document.getElementById('site-nav');

  if (!navShell || !menuToggle || !siteNav) return;

  const updateCompactState = () => {
    navShell.classList.toggle('is-compact', window.scrollY > 42);
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('scroll', updateCompactState, { passive: true });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  updateCompactState();
};

const initHeroTextParallax = () => {
  const hero = document.getElementById('hero');
  const heroCopy = document.querySelector('.hero__copy');

  if (!hero || !heroCopy) return;

  let rafId = 0;

  const updateFrame = () => {
    rafId = 0;
    const rect = hero.getBoundingClientRect();
    const scrollRange = Math.max(hero.offsetHeight - window.innerHeight, 1);
    const progress = clamp(-rect.top / scrollRange, 0, 1);

    const eased = progress * progress * (3 - 2 * progress);
    const textY = `${-eased * 140}px`;
    heroCopy.style.setProperty('--hero-text-y', textY);
  };

  const requestTick = () => {
    if (rafId) return;
    rafId = window.requestAnimationFrame(updateFrame);
  };

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick);
  requestTick();
};

initResizableNavbar();
initHeroTextParallax();
