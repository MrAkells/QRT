gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(CustomEase);

const heroTimeline = gsap.timeline();

const heroEase = CustomEase.create('coverEase', '0.86, 0, 0.07, 1');

// ============================
// Service Image Highlight on Scroll (Mobile)
// ============================
function highlightImageOnScroll(triggerSelector, targetSelector) {
  const triggers = gsap.utils.toArray(triggerSelector);

  triggers.forEach((trigger, i) => {
    const target = document.querySelectorAll(targetSelector)[i];
    if (!target) return;

    gsap.timeline({
      scrollTrigger: {
        trigger: trigger,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          if (window.innerWidth <= 768) {
            target.classList.add('highlight');
          }
        },
      },
    });
  });
}

highlightImageOnScroll('.feature-title', '.feature-img');
highlightImageOnScroll('.services-list', '.services-img');

const initBurgerMenu = () => {
  const wrapper = document.querySelector('.header-nav-wrapper');
  if (!wrapper) return;

  const burger = wrapper.querySelector('.header-burger');
  const navLinks = wrapper.querySelectorAll('.header-nav-link');

  const toggleMenu = () => wrapper.classList.toggle('js-opened');
  const closeMenu = () => wrapper.classList.remove('js-opened');

  const handleOutsideClick = (e) => {
    if (!wrapper.contains(e.target)) closeMenu();
  };

  burger?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();

    const isOpen = wrapper.classList.contains('js-opened');
    document[isOpen ? 'addEventListener' : 'removeEventListener'](
      'click',
      handleOutsideClick
    );
  });

  navLinks.forEach((link) => link.addEventListener('click', closeMenu));
};

const handleCustomCursor = () => {
  const cursor = document.querySelector('.custom-cursor');
  if (!cursor) return;

  const hoverTargets = document.querySelectorAll('a, button, .cursor-hover');
  const specialSections = [
    ...document.querySelectorAll('.connect'),
    ...document.querySelectorAll('.hero-image'),
  ];

  const moveCursor = (e) => {
    cursor.style.top = `${e.clientY}px`;
    cursor.style.left = `${e.clientX}px`;
  };

  const addHover = () => cursor.classList.add('hover');
  const removeHover = () => cursor.classList.remove('hover');

  document.addEventListener('mousemove', moveCursor);

  hoverTargets.forEach((el) => {
    el.addEventListener('mouseenter', addHover);
    el.addEventListener('mouseleave', removeHover);
  });

  if (specialSections.length) {
    specialSections.forEach((item) => {
      item.addEventListener('mouseenter', () => {
        cursor.classList.add('custom-cursor--on-accent');
      });
      item.addEventListener('mouseleave', () => {
        cursor.classList.remove('custom-cursor--on-accent');
      });
    });
  }
};

// ============================
// Page transitions
// ============================
function initPageTransitions() {
  const preloader = document.querySelector('.preloader');
  const cover = document.querySelector('.preloader-cover');
  if (!preloader || !cover) return;

  const heroEase = 'power2.out';

  document.querySelectorAll('a[href]').forEach((link) => {
    const url = link.getAttribute('href');

    if (
      !url ||
      url.startsWith('#') ||
      link.target === '_blank' ||
      url.startsWith('http')
    )
      return;

    link.addEventListener('click', (e) => {
      e.preventDefault();

      preloader.style.display = 'flex';
      gsap.set(preloader, { xPercent: -101 });
      gsap.set(cover, { xPercent: -101 });

      const tl = gsap.timeline({
        defaults: { ease: heroEase },
      });

      tl.to(cover, {
        xPercent: 0,
        duration: 1,
      }).to(
        preloader,
        {
          xPercent: 0,
          duration: 0.7,
          onComplete: () => {
            window.location.href = url;
          },
        },
        '-=0.7'
      );
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  heroTimeline
    .to('.preloader-cover', {
      xPercent: 101,
      duration: 1.5,
      ease: 'linear',
    })
    .to(
      '.preloader',
      {
        xPercent: 101,
        duration: 1,
        ease: heroEase,
        onComplete: () => {
          document.querySelector('.preloader').style.display = 'none';
        },
      },
      '+=0.2'
    );

  initBurgerMenu();
  handleCustomCursor();
  initPageTransitions();
});
