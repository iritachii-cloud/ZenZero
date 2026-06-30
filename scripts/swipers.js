/* ============================================================
   Zen Zero Swipers — isolated slider behavior
   Edit this file when you only want to change homepage sliders.
   ============================================================ */
(() => {
  'use strict';

  const TYPE_MOTION = {
    continents: { speed: 760, slideClass: 'motion-orbit' },
    gods: { speed: 900, slideClass: 'motion-ascend' },
    demons: { speed: 840, slideClass: 'motion-eclipse' },
    heroes: { speed: 720, slideClass: 'motion-strike' },
    rulers: { speed: 780, slideClass: 'motion-crown' },
    beasts: { speed: 820, slideClass: 'motion-hunt' },
    landmarks: { speed: 880, slideClass: 'motion-map' }
  };

  function init(selector, type = 'default') {
    const el = document.querySelector(selector);
    if (!el || typeof window.Swiper === 'undefined') return null;
    const slides = el.querySelectorAll('.swiper-slide').length;
    if (!slides) return null;

    if (el.swiper) el.swiper.destroy(true, true);

    const motion = TYPE_MOTION[type] || { speed: 760, slideClass: 'motion-default' };
    el.classList.add('zz-swiper-ready', motion.slideClass);
    el.dataset.motion = motion.slideClass;

    return new Swiper(el, {
      effect: 'slide',
      initialSlide: 0,
      slidesPerView: 1.08,
      slidesPerGroup: 1,
      centeredSlides: false,
      centeredSlidesBounds: false,
      spaceBetween: 18,
      loop: false,
      rewind: false,
      grabCursor: true,
      watchSlidesProgress: true,
      watchOverflow: true,
      slideToClickedSlide: true,
      centerInsufficientSlides: true,
      resistanceRatio: 0.72,
      touchReleaseOnEdges: true,
      speed: motion.speed,
      roundLengths: true,
      normalizeSlideIndex: true,
      slidesOffsetBefore: 0,
      slidesOffsetAfter: 0,
      observer: true,
      observeParents: true,
      keyboard: { enabled: true, onlyInViewport: true },
      pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
      navigation: {
        nextEl: el.querySelector('.swiper-button-next'),
        prevEl: el.querySelector('.swiper-button-prev')
      },
      breakpoints: {
        640: { slidesPerView: Math.min(1.35, slides), spaceBetween: 20, centeredSlides: false },
        820: { slidesPerView: Math.min(2.18, slides), spaceBetween: 24, centeredSlides: true, centeredSlidesBounds: false },
        1040: { slidesPerView: Math.min(3, slides), spaceBetween: 28, centeredSlides: true, centeredSlidesBounds: false },
        1360: { slidesPerView: Math.min(3.18, slides), spaceBetween: 32, centeredSlides: true, centeredSlidesBounds: false }
      },
      on: {
        init(swiper) {
          swiper.slideTo(0, 0, false);
          markSelected(swiper);
        },
        slideChangeTransitionStart(swiper) { markSelected(swiper); },
        transitionEnd(swiper) { markSelected(swiper); }
      }
    });
  }

  function markSelected(swiper) {
    if (!swiper?.slides) return;
    swiper.slides.forEach((slide, index) => {
      slide.classList.remove('zz-slide-selected');
      slide.dataset.motionSide = index < swiper.activeIndex ? 'prev' : index > swiper.activeIndex ? 'next' : 'active';
    });
    const active = swiper.slides[swiper.activeIndex];
    if (active) active.classList.add('zz-slide-selected');
  }

  window.ZenZeroSwipers = { init };
})();
