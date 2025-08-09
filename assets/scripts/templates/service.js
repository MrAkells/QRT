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
  console.log(cursor);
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

document.addEventListener('DOMContentLoaded', () => {
  initBurgerMenu();
  handleCustomCursor();
});
