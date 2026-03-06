(function () {
  const body = document.body;
  const header = document.querySelector('.site-header');
  const nav = document.getElementById('site-nav');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navGroups = nav ? nav.querySelectorAll('.nav-group') : [];
  const navLinks = document.querySelectorAll('.site-nav a');
  const mobileBreakpoint = 980;

  const closeNavGroups = function () {
    navGroups.forEach(function (group) {
      group.removeAttribute('open');
    });
  };

  const closeNav = function () {
    body.classList.remove('nav-open');
    closeNavGroups();
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', 'false');
    }
  };

  const setHeaderState = function () {
    if (!header) {
      return;
    }
    if (window.scrollY > 12) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      const isOpen = body.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('click', function (event) {
    if (!((nav && nav.contains(event.target)) || (navToggle && navToggle.contains(event.target)))) {
      closeNavGroups();
    }

    if (!body.classList.contains('nav-open')) {
      return;
    }
    if ((nav && nav.contains(event.target)) || (navToggle && navToggle.contains(event.target))) {
      return;
    }
    closeNav();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeNav();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > mobileBreakpoint) {
      closeNav();
    }
  });

  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  const revealElements = document.querySelectorAll('[data-reveal]');
  if (!revealElements.length) {
    return;
  }

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
    return;
  }

  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.14,
      rootMargin: '0px 0px -8% 0px'
    }
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });
})();
