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
  // 13. DECRYPTED TEXT EFFECT
  // =============================================
  class DecryptedText {
    constructor(element, options = {}) {
      this.element = element;
      this.text = element.dataset.text || element.textContent;
      this.speed = options.speed || 50;
      this.maxIterations = options.maxIterations || 10;
      this.sequential = options.sequential || false;
      this.revealDirection = options.revealDirection || 'start';
      this.useOriginalCharsOnly = options.useOriginalCharsOnly || false;
      this.characters = options.characters || 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+';
      
      this.isAnimating = false;
      this.revealedIndices = new Set();
      this.interval = null;
      this.direction = 'forward';
      this.currentIteration = 0;
      
      this.availableChars = this.useOriginalCharsOnly 
        ? Array.from(new Set(this.text.split(''))).filter(c => c !== ' ')
        : this.characters.split('');

      this.order = this.computeOrder(this.text.length);
      this.pointer = 0;

      // Encrypt initially
      this.element.textContent = this.shuffleText(new Set());
      
      this.initObserver();
    }

    shuffleText(currentRevealed) {
      return this.text.split('').map((char, i) => {
        if (char === ' ') return ' ';
        if (currentRevealed.has(i)) return this.text[i];
        return this.availableChars[Math.floor(Math.random() * this.availableChars.length)];
      }).join('');
    }

    computeOrder(len) {
      const order = [];
      if (len <= 0) return order;
      if (this.revealDirection === 'start') {
        for (let i = 0; i < len; i++) order.push(i);
      } else if (this.revealDirection === 'end') {
        for (let i = len - 1; i >= 0; i--) order.push(i);
      } else { // center
        const middle = Math.floor(len / 2);
        let offset = 0;
        while (order.length < len) {
          if (offset % 2 === 0) {
            const idx = middle + offset / 2;
            if (idx >= 0 && idx < len) order.push(idx);
          } else {
            const idx = middle - Math.ceil(offset / 2);
            if (idx >= 0 && idx < len) order.push(idx);
          }
          offset++;
        }
      }
      return order.slice(0, len);
    }

    triggerDecrypt() {
      if (this.sequential) {
        this.order = this.computeOrder(this.text.length);
        this.pointer = 0;
        this.revealedIndices = new Set();
      } else {
        this.revealedIndices = new Set();
      }
      this.direction = 'forward';
      this.isAnimating = true;
      this.currentIteration = 0;
      
      this.startAnimation();
    }
    
    startAnimation() {
      clearInterval(this.interval);
      
      this.interval = setInterval(() => {
        if (this.sequential) {
          if (this.revealedIndices.size < this.text.length) {
             // For start direction, order[pointer] might be out of bounds if pointer > len. Protected by size < text.length.
             if (this.pointer < this.order.length) {
               const nextIndex = this.order[this.pointer++];
               this.revealedIndices.add(nextIndex);
             }
             this.element.textContent = this.shuffleText(this.revealedIndices);
          } else {
             clearInterval(this.interval);
             this.isAnimating = false;
             this.element.textContent = this.text;
          }
        } else {
          // Non-sequential
          this.element.textContent = this.shuffleText(this.revealedIndices);
          this.currentIteration++;
          if (this.currentIteration >= this.maxIterations) {
             clearInterval(this.interval);
             this.isAnimating = false;
             this.element.textContent = this.text;
          }
        }
      }, this.speed);
    }

    initObserver() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Delay slightly to sync with the hero entrance slide-up animation
            setTimeout(() => {
              this.triggerDecrypt();
            }, 500); 
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      
      observer.observe(this.element);
    }
  }

  const decryptedTarget = document.getElementById('decrypted-architecting');
  if (decryptedTarget) {
    new DecryptedText(decryptedTarget, {
      speed: 60,
      maxIterations: 20,
      sequential: true,
      revealDirection: 'start'
    });
  }

});
