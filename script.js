/* =============================================
   ADIL HUSSAIN — Portfolio Interactions V2
   Orchestrated editorial animations
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // =============================================
  // 1. LOADING SCREEN — editorial entrance
  // =============================================
  const loader = document.getElementById('loader');
  let loaderHidden = false;

  function hideLoader() {
    if (loaderHidden) return;
    loaderHidden = true;

    // Add exit animation class (scale up + fade out over 0.8s)
    loader.classList.add('exit');

    // After exit animation completes, remove from flow & trigger hero
    setTimeout(() => {
      loader.style.display = 'none';
      document.body.style.overflow = '';
      startHeroSequence();
    }, 900);

    // Show nav slightly after hero starts
    setTimeout(() => {
      document.getElementById('nav-header').classList.add('nav-visible');
    }, 1400);
  }

  // Block scroll during loader
  document.body.style.overflow = 'hidden';

  // Fixed 2.5s display — enough for text slide-up + progress bar fill
  setTimeout(hideLoader, 2500);

  // =============================================
  // 2. HERO ENTRANCE — word-by-word slide up
  // =============================================
  function startHeroSequence() {
    // Animate eyebrow
    const eyebrow = document.getElementById('hero-eyebrow');
    if (eyebrow) eyebrow.classList.add('animate');

    // Stagger word animations with delays
    const words = document.querySelectorAll('.hero-word-inner');
    words.forEach((word, i) => {
      word.style.animationDelay = `${0.2 + i * 0.12}s`;
      word.classList.add('animate');
    });

    // Animate inline image (slightly after words start)
    setTimeout(() => {
      const inlineImg = document.querySelector('.hero-image-inline');
      if (inlineImg) inlineImg.classList.add('animate');
    }, 600);

    // Animate hero body and CTA
    setTimeout(() => {
      const heroBody = document.getElementById('hero-body');
      const heroCta = document.getElementById('hero-cta-area');
      if (heroBody) heroBody.classList.add('visible');
      if (heroCta) heroCta.classList.add('visible');

      // Animate hero tick
      const heroTick = document.getElementById('hero-tick');
      if (heroTick) heroTick.classList.add('visible');
    }, 1200);
  }

  // =============================================
  // 3. SCROLL REVEAL — Intersection Observer
  // =============================================
  const revealSelectors = '.reveal, .reveal-left, .reveal-scale, .stagger-children';
  const revealElements = document.querySelectorAll(revealSelectors);

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // Animate accent ticks inside
        const ticks = entry.target.querySelectorAll('.accent-tick');
        ticks.forEach(tick => {
          setTimeout(() => tick.classList.add('visible'), 200);
        });

        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => {
    // Don't observe hero elements (they have their own sequence)
    if (!el.closest('.hero')) {
      revealObserver.observe(el);
    }
  });

  // Also observe standalone accent ticks
  const standaloneTicks = document.querySelectorAll('.accent-tick');
  const tickObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), 200);
        tickObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  standaloneTicks.forEach(tick => {
    if (!tick.closest('.hero')) {
      tickObserver.observe(tick);
    }
  });

  // =============================================
  // 4. NAV — Show after loader, hide/show on scroll
  // =============================================
  const navHeader = document.getElementById('nav-header');
  let lastScrollY = window.scrollY;
  let ticking = false;
  let navActive = false;

  function updateNav() {
    const currentScrollY = window.scrollY;

    if (!navActive && currentScrollY < 100) {
      // Keep nav visible near top
      navHeader.classList.add('nav-visible');
      navHeader.classList.remove('nav-hidden');
    } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
      navHeader.classList.add('nav-hidden');
      navHeader.classList.remove('nav-visible');
    } else if (currentScrollY < lastScrollY) {
      navHeader.classList.add('nav-visible');
      navHeader.classList.remove('nav-hidden');
    }

    lastScrollY = currentScrollY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNav);
      ticking = true;
    }
  }, { passive: true });

  // =============================================
  // 5. MENU OVERLAY — with clip-path reveal
  // =============================================
  const menuToggle = document.getElementById('menu-toggle');
  const menuOverlay = document.getElementById('menu-overlay');
  const menuClose = document.getElementById('menu-close');
  const menuLinks = document.querySelectorAll('[data-nav]');
  const menuCounter = document.getElementById('menu-counter');

  // Track which link is hovered to update counter
  menuLinks.forEach((link, i) => {
    link.addEventListener('mouseenter', () => {
      if (menuCounter) {
        menuCounter.textContent = String(i + 1).padStart(2, '0');
      }
    });
  });

  function openMenu() {
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    navActive = true;
  }

  function closeMenu() {
    menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
    // Reset link opacity for next open
    setTimeout(() => {
      menuLinks.forEach(link => {
        link.style.opacity = '';
        link.style.transform = '';
      });
      navActive = false;
    }, 600);
  }

  menuToggle.addEventListener('click', openMenu);
  menuClose.addEventListener('click', closeMenu);

  menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('href');
      closeMenu();
      setTimeout(() => {
        const section = document.querySelector(target);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 400);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOverlay.classList.contains('active')) {
      closeMenu();
    }
  });

  // =============================================
  // 6. SMOOTH SCROLL for all anchor links
  // =============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      if (this.closest('.menu-overlay-nav')) return; // handled above
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Wordmark = scroll to top
  document.getElementById('wordmark').addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // =============================================
  // 7. PARALLAX on hero image
  // =============================================
  if (window.matchMedia('(hover: hover)').matches) {
    let rafId;
    window.addEventListener('scroll', () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const heroImg = document.querySelector('.hero-image-inline');
        if (heroImg && scrollY < 900) {
          heroImg.style.transform = `scale(1) translateY(${scrollY * 0.06}px)`;
        }
      });
    }, { passive: true });
  }

  // =============================================
  // 8. EXPERIENCE CARDS — stagger on reveal
  // =============================================
  const expCards = document.querySelectorAll('.experience-card');
  const expObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Add delay based on card index
        const idx = Array.from(expCards).indexOf(entry.target);
        entry.target.style.transitionDelay = `${idx * 0.15}s`;
        entry.target.classList.add('visible');

        // Animate the tick inside
        const tick = entry.target.querySelector('.accent-tick');
        if (tick) {
          setTimeout(() => tick.classList.add('visible'), 400 + idx * 150);
        }

        expObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  expCards.forEach(card => expObserver.observe(card));

  // =============================================
  // 9. STAT NUMBERS — count up animation
  // =============================================
  const statsRow = document.getElementById('stats-row');
  if (statsRow) {
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStats();
          statObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    statObserver.observe(statsRow);
  }

  function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(el => {
      const text = el.textContent;
      const num = parseInt(text);
      if (isNaN(num)) return;

      const accent = el.querySelector('.stat-accent');
      const accentText = accent ? accent.textContent : '';

      let current = 0;
      const duration = 1200;
      const step = Math.max(1, Math.floor(num / (duration / 30)));
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        current = Math.round(eased * num);

        if (accent) {
          el.innerHTML = `${current}<span class="stat-accent">${accentText}</span>`;
        } else {
          el.textContent = current;
        }

        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }
      requestAnimationFrame(tick);
    });
  }

  // =============================================
  // 10. DYNAMIC YEAR
  // =============================================
  const yearEl = document.querySelector('.footer-copyright');
  if (yearEl) {
    yearEl.textContent = `© ${new Date().getFullYear()} Adil Hussain. All rights reserved.`;
  }

  // =============================================
  // 11. MAGNETIC BUTTON EFFECT on CTA
  // =============================================
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.btn-voltage').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
        btn.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease';
      });

      btn.addEventListener('mouseenter', () => {
        btn.style.transition = 'box-shadow 0.4s ease';
      });
    });
  }

  // =============================================
  // 12. CURSOR TRAIL on image tiles (subtle)
  // =============================================
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.image-tile').forEach(tile => {
      tile.addEventListener('mousemove', (e) => {
        const rect = tile.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        tile.querySelector('img').style.transformOrigin = `${x}% ${y}%`;
      });
    });
  }

  // =============================================
  // 13. VARIABLE PROXIMITY FONT EFFECT
  // =============================================
  class VariableProximity {
    constructor(elements, options = {}) {
      this.elements = elements;
      this.radius = options.radius || 150;
      this.fromWeight = options.fromWeight || 300;
      this.toWeight = options.toWeight || 900;
      this.falloff = options.falloff || 'linear';
      
      this.letterElements = [];
      this.mousePos = { x: -1000, y: -1000 };
      this.lastMousePos = { x: null, y: null };
      
      this.initLetters();
      this.bindEvents();
      this.startLoop();
    }

    initLetters() {
      this.elements.forEach(wordEl => {
        const text = wordEl.textContent.trim();
        wordEl.textContent = ''; // clear
        
        // Wrap each character in a span
        for (let i = 0; i < text.length; i++) {
          const charSpan = document.createElement('span');
          // Preserve spaces if any exist inside the word block
          if (text[i] === ' ') {
            charSpan.innerHTML = '&nbsp;';
          } else {
            charSpan.textContent = text[i];
          }
          charSpan.style.display = 'inline-block';
          // Use will-change for performance since we animate this continuously on mousemove
          charSpan.style.willChange = 'font-variation-settings';
          charSpan.style.fontVariationSettings = `'wght' ${this.fromWeight}`;
          
          wordEl.appendChild(charSpan);
          this.letterElements.push(charSpan);
        }
      });
    }

    bindEvents() {
      window.addEventListener('mousemove', (e) => {
        this.mousePos.x = e.clientX;
        this.mousePos.y = e.clientY;
      });
      
      window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
          this.mousePos.x = e.touches[0].clientX;
          this.mousePos.y = e.touches[0].clientY;
        }
      });
    }

    calculateFalloff(distance) {
      const norm = Math.max(0, 1 - distance / this.radius);
      switch (this.falloff) {
        case 'exponential': return norm ** 2;
        case 'gaussian': return Math.exp(-((distance / (this.radius / 2)) ** 2) / 2);
        case 'linear':
        default: return norm;
      }
    }

    startLoop() {
      const tick = () => {
        if (this.mousePos.x !== this.lastMousePos.x || this.mousePos.y !== this.lastMousePos.y) {
          this.lastMousePos.x = this.mousePos.x;
          this.lastMousePos.y = this.mousePos.y;

          this.letterElements.forEach(letter => {
            const rect = letter.getBoundingClientRect();
            // Calculate center of letter relative to viewport
            const letterCenterX = rect.left + rect.width / 2;
            const letterCenterY = rect.top + rect.height / 2;
            
            const distance = Math.sqrt((this.mousePos.x - letterCenterX) ** 2 + (this.mousePos.y - letterCenterY) ** 2);
            
            if (distance >= this.radius) {
              letter.style.fontVariationSettings = `'wght' ${this.fromWeight}`;
            } else {
              const falloffValue = this.calculateFalloff(distance);
              const interpolatedWeight = this.fromWeight + (this.toWeight - this.fromWeight) * falloffValue;
              letter.style.fontVariationSettings = `'wght' ${interpolatedWeight}`;
            }
          });
        }
        
        requestAnimationFrame(tick);
      };
      
      requestAnimationFrame(tick);
    }
  }

  // Target the proximity words if we are on a device with hover
  if (window.matchMedia('(hover: hover)').matches) {
    const proximityWords = document.querySelectorAll('.proximity-word');
    if (proximityWords.length > 0) {
      new VariableProximity(proximityWords, {
        radius: 300, // A massive 300px radius looks good on large typography
        fromWeight: 300,
        toWeight: 900,
        falloff: 'gaussian' // Smooth rounded transition
      });
    }
  }

});
