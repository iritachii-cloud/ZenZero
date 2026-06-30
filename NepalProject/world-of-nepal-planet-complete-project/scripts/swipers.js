(function () {
  'use strict';

  const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  class MythicSwiper {
    constructor(root) {
      this.root = root;
      this.track = root.querySelector('.swiper-track');
      this.slides = Array.from(root.querySelectorAll('.swiper-slide'));
      this.prev = root.querySelector('[data-swiper-prev]');
      this.next = root.querySelector('[data-swiper-next]');
      this.pagination = root.querySelector('.swiper-pagination');
      this.index = Number(root.dataset.start || 0);
      this.autoplay = root.dataset.autoplay !== 'false';
      this.timer = null;
      this.touchStartX = 0;
      this.touchDeltaX = 0;
      this.bound = false;
      this.init();
    }

    init() {
      if (!this.root || !this.track || !this.slides.length || this.bound) return;
      this.bound = true;
      this.root.__mythicSwiper = this;
      this.index = Math.max(0, Math.min(this.index, this.slides.length - 1));
      this.createPagination();
      this.bind();
      this.update(false);
      this.start();
    }

    visibleCount() {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 900) return 2;
      return 3;
    }

    maxIndex() {
      return Math.max(0, this.slides.length - 1);
    }

    createPagination() {
      if (!this.pagination) return;
      this.pagination.innerHTML = this.slides
        .map((_, i) => `<button type="button" class="swiper-bullet" data-swiper-bullet="${i}" aria-label="Go to slide ${i + 1}"></button>`)
        .join('');
      this.bullets = Array.from(this.pagination.querySelectorAll('[data-swiper-bullet]'));
    }

    bind() {
      this.prev?.addEventListener('click', () => this.go(this.index - 1));
      this.next?.addEventListener('click', () => this.go(this.index + 1));
      this.bullets?.forEach((b) => b.addEventListener('click', () => this.go(Number(b.dataset.swiperBullet))));

      this.root.addEventListener('mouseenter', () => this.stop());
      this.root.addEventListener('mouseleave', () => this.start());
      this.root.addEventListener('focusin', () => this.stop());
      this.root.addEventListener('focusout', () => this.start());

      this.track.addEventListener('touchstart', (e) => {
        this.touchStartX = e.touches[0].clientX;
        this.touchDeltaX = 0;
        this.stop();
      }, { passive: true });

      this.track.addEventListener('touchmove', (e) => {
        this.touchDeltaX = e.touches[0].clientX - this.touchStartX;
      }, { passive: true });

      this.track.addEventListener('touchend', () => {
        if (Math.abs(this.touchDeltaX) > 45) this.go(this.index + (this.touchDeltaX < 0 ? 1 : -1));
        this.start();
      });

      window.addEventListener('resize', () => this.update(false));
    }

    go(nextIndex) {
      if (!this.slides.length) return;
      const max = this.maxIndex();
      if (nextIndex < 0) nextIndex = max;
      if (nextIndex > max) nextIndex = 0;
      this.index = nextIndex;
      this.update(true);
    }

    update(animated = true) {
      const visible = this.visibleCount();
      const gap = parseFloat(getComputedStyle(this.track).gap || '24') || 24;
      const rootWidth = this.root.querySelector('.swiper-viewport')?.clientWidth || this.root.clientWidth;
      const slideWidth = this.slides[0]?.getBoundingClientRect().width || (rootWidth - gap * (visible - 1)) / visible;
      const centerOffset = (rootWidth - slideWidth) / 2;
      const x = centerOffset - this.index * (slideWidth + gap);

      this.track.style.transitionDuration = animated ? '' : '0ms';
      this.track.style.transform = `translate3d(${x}px, 0, 0)`;
      if (!animated) requestAnimationFrame(() => { this.track.style.transitionDuration = ''; });

      this.slides.forEach((slide, i) => {
        const distance = i - this.index;
        slide.classList.toggle('is-active', i === this.index);
        slide.classList.toggle('is-prev', distance === -1);
        slide.classList.toggle('is-next', distance === 1);
        slide.classList.toggle('is-far', Math.abs(distance) > 1);
        slide.style.setProperty('--distance', distance);
        slide.setAttribute('aria-hidden', Math.abs(distance) > Math.ceil(visible / 2) ? 'true' : 'false');
      });

      this.bullets?.forEach((b, i) => b.classList.toggle('is-active', i === this.index));
      if (this.prev) this.prev.setAttribute('aria-label', 'Previous slide');
      if (this.next) this.next.setAttribute('aria-label', 'Next slide');
    }

    start() {
      if (!this.autoplay || reduceMotion() || this.slides.length <= 1) return;
      this.stop();
      const speed = Number(this.root.dataset.speed || 5200);
      this.timer = setInterval(() => this.go(this.index + 1), speed);
    }

    stop() {
      if (this.timer) clearInterval(this.timer);
      this.timer = null;
    }
  }

  window.MythicSwipers = {
    initAll(root = document) {
      root.querySelectorAll('.mythic-swiper').forEach((el) => {
        if (el.__mythicSwiper) {
          el.__mythicSwiper.update(false);
        } else {
          new MythicSwiper(el);
        }
      });
    },
    refresh(root = document) {
      root.querySelectorAll('.mythic-swiper').forEach((el) => el.__mythicSwiper?.update(false));
    }
  };
})();
