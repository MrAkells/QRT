// ============================
// GSAP & ScrollTrigger Setup
// ============================
gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(CustomEase);

// ============================
// Hero Slide Intro Timeline
// ============================
const heroTimeline = gsap.timeline();

const heroEase = CustomEase.create('coverEase', '0.86, 0, 0.07, 1');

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
    )
    .fromTo(
      '.left',
      { scaleX: 0, x: 0 },
      {
        scaleX: 1,
        x: -25,
        duration: 2,
        ease: heroEase,
        transformOrigin: 'right center',
      },
      '-=1'
    )
    .fromTo(
      '.right',
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 2,
        ease: heroEase,
        transformOrigin: 'left center',
      },
      '<'
    )
    .fromTo(
      '.hero-slide--main .hero-description',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.5, ease: textEase },
      '-=0.2'
    )
    .fromTo(
      '.hero-slide--main .border-btn-box',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.5, ease: textEase },
      '-=0.4'
    );
});

// ============================
// Fade-In Elements on Scroll
// ============================
gsap.utils.toArray('[data-fade-in]').forEach((el) => {
  const translateY = +el.dataset.translateY || 60;

  gsap.from(el, {
    opacity: 0,
    y: translateY,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 80%',
      toggleActions: 'play none none none',
      once: true,
    },
  });
});

// ============================
// Animated Counters on Scroll
// ============================
gsap.utils.toArray('[data-counter]').forEach((el) => {
  const target = +el.dataset.to || 0;
  const duration = Math.min(3, Math.max(1, target / 50));

  ScrollTrigger.create({
    trigger: el,
    start: 'top 80%',
    once: true,
    onEnter: () => {
      gsap.fromTo(
        el,
        { innerText: 0 },
        {
          innerText: target,
          duration,
          ease: 'power1.out',
          snap: { innerText: 1 },
          onUpdate: () => {
            el.textContent = Math.floor(el.innerText);
          },
        }
      );
    },
  });
});

// ============================
// Staggered Reveal (e.g. cards)
// ============================
function staggerReveal(containerSelector, itemSelector, options = {}) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  const items = container.querySelectorAll(itemSelector);
  if (!items.length) return;

  gsap.set(items, { opacity: 0, y: 60 });

  const delay = options.stagger || 0.2;

  ScrollTrigger.create({
    trigger: container,
    start: options.start || 'top 80%',
    once: options.once !== false,
    onEnter: () => {
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: options.duration || 0.6,
        ease: options.ease || 'power2.out',
        stagger: {
          each: options.stagger || 0.2,
          onComplete() {
            if (typeof options.onReveal === 'function') {
              options.onReveal(this.targets()[0]);
            }
          },
        },
      });
    },
  });
}

staggerReveal('.counters-wrap', '[data-stairs]');

const isMobile = window.innerWidth <= 768;
if (isMobile) {
  staggerReveal('.why-us-list', '[data-stairs]', {
    onReveal: (item) =>
      item.querySelector('.feature').classList.add('highlight'),
  });
} else {
  staggerReveal('.why-us-list', '[data-stairs]');
}

// ============================
// Image Reveal with Slide Cover
// ============================
function revealImage(containerSelector) {
  const containers = gsap.utils.toArray(containerSelector);

  containers.forEach((container) => {
    const cover = container.querySelector('[data-image-cover]');
    if (!cover) return;

    const direction = cover.dataset.direction || 'right';
    const xValue = direction === 'left' ? -101 : 101;

    gsap
      .timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          once: true,
        },
      })
      .to(cover, {
        xPercent: xValue,
        duration: 1,
        ease: 'power2.out',
      });
  });
}

revealImage('.service-image');
revealImage('.project-img');
revealImage('.section-title-wrapper');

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
            target.classList.add('service-image--highlight');
          }
        },
      },
    });
  });
}

highlightImageOnScroll('.service-text-wrap', '.service-image');
