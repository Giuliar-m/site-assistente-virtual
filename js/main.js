/* ==========================================================================
   Giulia Ribeiro — Interações de Navegação, Filtro de Serviços e FAQ
   ========================================================================== */

(() => {
  'use strict';

  /* 1. Header adaptativo ao scroll + botão flutuante do WhatsApp */
  const header = document.querySelector('[data-header]');
  const hero = document.getElementById('inicio');
  const floatingWa = document.querySelector('[data-floating-wa]');
  const navLinks = Array.from(document.querySelectorAll('.nav-desktop a[href^="#"]'));

  const updateScrollUI = () => {
    const scrollY = window.scrollY;
    const heroHeight = hero ? hero.offsetHeight : 500;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > Math.min(heroHeight - 100, 520));
    }

    if (scrollY < 240) {
      navLinks.forEach((link) => link.classList.remove('is-active'));
    }

    if (floatingWa) {
      floatingWa.classList.toggle('is-visible', scrollY > Math.min(heroHeight * 0.65, 420));
    }
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  updateScrollUI();

  /* 2. Menu mobile acessível */
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileNav = document.getElementById('mobile-nav');

  const closeMobileMenu = () => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu de navegação');
    mobileNav.hidden = true;
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Abrir menu de navegação' : 'Fechar menu de navegação'
      );
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        closeMobileMenu();
        menuToggle.focus();
      }
    });
  }

  /* 3. Link ativo na navegação conforme seção visível */
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 240) return;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeHref = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === activeHref);
          });
        });
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: 0 }
    );

    observedSections.forEach((section) => navObserver.observe(section));
  }

  /* 4. Filtro de categorias na seção de serviços */
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const serviceGroups = Array.from(document.querySelectorAll('[data-category]'));

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;

      filterButtons.forEach((btn) => {
        const isCurrent = btn === button;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-selected', String(isCurrent));
      });

      serviceGroups.forEach((group) => {
        const matches = selected === 'todos' || group.dataset.category === selected;
        group.hidden = !matches;
      });
    });
  });

  /* 5. Acordeão de Perguntas Frequentes (FAQ) */
  const faqList = document.querySelector('[data-faq-list]');

  if (faqList) {
    const items = Array.from(faqList.querySelectorAll('.faq-item'));

    const setItemState = (item, open) => {
      const trigger = item.querySelector('.faq-trigger');
      item.classList.toggle('is-open', open);
      if (trigger) {
        trigger.setAttribute('aria-expanded', String(open));
      }
    };

    items.forEach((item) => {
      const trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const isCurrentlyOpen = item.classList.contains('is-open');

        items.forEach((otherItem) => {
          if (otherItem !== item) {
            setItemState(otherItem, false);
          }
        });

        setItemState(item, !isCurrentlyOpen);
      });
    });
  }
})();
