
/* =========================================
   PIXEL JUNGLE PORTFOLIO
   FINAL INTERACTION AND MOTION SYSTEM
========================================= */

(() => {
  'use strict';

  /* =====================================
     1. MOBILE NAVIGATION
  ====================================== */

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const navLinks = [...document.querySelectorAll('.nav-link')];

  function closeNavigation() {
    if (!menuButton || !nav) return;

    menuButton.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen =
        menuButton.getAttribute('aria-expanded') === 'true';

      menuButton.setAttribute(
        'aria-expanded',
        String(!isOpen)
      );

      nav.classList.toggle('open', !isOpen);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', closeNavigation);
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeNavigation();
      }
    });

    document.addEventListener('click', event => {
      if (
        nav.classList.contains('open') &&
        !nav.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeNavigation();
      }
    });
  }


  /* =====================================
     2. SCROLL REVEAL ANIMATION
  ====================================== */

  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealItems.forEach(item => {
      revealObserver.observe(item);
    });

  } else {
    revealItems.forEach(item => {
      item.classList.add('visible');
    });
  }


  /* =====================================
     3. ACTIVE NAVIGATION
  ====================================== */

  const sections = [
    ...document.querySelectorAll('main section[id]')
  ];

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          navLinks.forEach(link => {
            const isActive =
              link.getAttribute('href') ===
              `#${entry.target.id}`;

            link.classList.toggle('active', isActive);
          });
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px'
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });
  }


  /* =====================================
     4. PROFILE CHEST INTERACTION
  ====================================== */

  const chestArea = document.getElementById(
    'profileChestArea'
  );

  const chestButton = document.getElementById(
    'profileChest'
  );

  const profileContent = document.getElementById(
    'profileContent'
  );

  const closeChestButton = document.getElementById(
    'closeProfileChest'
  );

  let chestTimer = null;
  let chestState = 'closed';

  const CHEST_OPEN_DELAY = 650;
  const CHEST_CLOSE_DELAY = 600;

  if (
    chestArea &&
    chestButton &&
    profileContent &&
    closeChestButton
  ) {

    function openChest() {
      if (
        chestState === 'open' ||
        chestState === 'opening'
      ) {
        return;
      }

      clearTimeout(chestTimer);

      chestState = 'opening';

      // Show profile content before its entrance animation.
      profileContent.hidden = false;

      profileContent.classList.remove('is-closing');
      chestArea.classList.remove('is-closing');

      chestButton.setAttribute(
        'aria-expanded',
        'true'
      );

      // Start chest opening animation.
      chestArea.classList.add('is-open');

      chestTimer = window.setTimeout(() => {
        chestState = 'open';

        profileContent.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest'
        });

      }, CHEST_OPEN_DELAY);
    }


    function closeChest() {
      if (chestState !== 'open') return;

      clearTimeout(chestTimer);

      chestState = 'closing';

      // Start profile closing animation.
      chestArea.classList.add('is-closing');

      chestButton.setAttribute(
        'aria-expanded',
        'false'
      );

      chestTimer = window.setTimeout(() => {

        // Hide profile after the closing animation finishes.
        profileContent.hidden = true;

        profileContent.classList.remove('is-closing');

        // Remove chest states to close the lid.
        chestArea.classList.remove(
          'is-open',
          'is-closing'
        );

        chestState = 'closed';

        // Return focus to the chest button.
        chestButton.focus();

      }, CHEST_CLOSE_DELAY);
    }


    chestButton.addEventListener('click', openChest);

    closeChestButton.addEventListener(
      'click',
      closeChest
    );

  }


  /* =====================================
     5. PROJECT DETAIL DATA
  ====================================== */

  const projectData = {

    theme: {
      number: 'FIELD NOTE / 001',

      title: 'Dark / Light Mode',

      description:
        'A simple web experiment exploring how a website can switch between dark and light appearances. The project focuses on a clear visual change and a straightforward interaction.',

      tech: [
        'HTML',
        'CSS',
        'JAVASCRIPT'
      ]
    },


    clock: {
      number: 'FIELD NOTE / 002',

      title: 'Logic Button',

      description:
        'A small interactive project focused on button controls and changing a visual state. It was built as an exercise in connecting user actions with interface feedback.',

      tech: [
        'HTML',
        'CSS',
        'JAVASCRIPT'
      ]
    },


    serene: {
      number: 'FIELD NOTE / 003',

      title: 'SereneSpace',

      description:
        'A digital mindfulness platform designed to support mental well-being. It brings together guided meditation, daily mood tracking, generative art, relaxing soundscapes, private thought dumping, and a mindfulness timer.',

      tech: [
        'HTML',
        'CSS',
        'JAVASCRIPT'
      ]
    }

  };


  /* =====================================
     6. PROJECT MODAL ELEMENTS
  ====================================== */

  const modal = document.getElementById(
    'project-modal'
  );

  const modalTitle = document.getElementById(
    'modal-title'
  );

  const modalNumber = document.getElementById(
    'modal-number'
  );

  const modalDescription = document.getElementById(
    'modal-description'
  );

  const modalTech = document.getElementById(
    'modal-tech'
  );

  let lastFocusedElement = null;


  /* =====================================
     7. CLOSE PROJECT MODAL
  ====================================== */

  function closeModal() {
    if (!modal) return;

    modal.classList.remove('is-open');

    modal.setAttribute(
      'aria-hidden',
      'true'
    );

    document.body.style.overflow = '';

    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }


  /* =====================================
     8. OPEN PROJECT MODAL
  ====================================== */

  document
    .querySelectorAll('.project-card[data-project]')
    .forEach(card => {

      const trigger = card.querySelector(
        '.project-open'
      );

      if (!trigger || !modal) return;

      trigger.addEventListener('click', () => {

        const data = projectData[
          card.dataset.project
        ];

        if (!data) return;

        lastFocusedElement = trigger;

        // Insert project information.
        modalNumber.textContent = data.number;

        modalTitle.textContent = data.title;

        modalDescription.textContent =
          data.description;

        // Create technology labels.
        modalTech.replaceChildren(
          ...data.tech.map(label => {
            const tag = document.createElement('span');

            tag.textContent = label;

            return tag;
          })
        );

        // Display modal.
        modal.classList.add('is-open');

        modal.setAttribute(
          'aria-hidden',
          'false'
        );

        document.body.style.overflow = 'hidden';

        // Focus close button.
        const closeButton = modal.querySelector(
          '.modal-close'
        );

        if (closeButton) {
          closeButton.focus();
        }

      });

    });


  /* =====================================
     9. CLOSE MODAL WITH BUTTON / BACKDROP
  ====================================== */

  if (modal) {

    modal
      .querySelectorAll('[data-close-modal]')
      .forEach(button => {

        button.addEventListener(
          'click',
          closeModal
        );

      });

    document.addEventListener('keydown', event => {

      if (
        event.key === 'Escape' &&
        modal.classList.contains('is-open')
      ) {
        closeModal();
      }

    });

  }


  /* =====================================
     10. WELCOME MESSAGE
  ====================================== */

  const toast = document.getElementById('toast');

  try {

    const hasWelcomed = sessionStorage.getItem(
      'pixelJungleWelcomed'
    );

    if (toast && !hasWelcomed) {

      window.setTimeout(() => {

        toast.classList.add('show');

        window.setTimeout(() => {
          toast.classList.remove('show');
        }, 2600);

      }, 900);

      sessionStorage.setItem(
        'pixelJungleWelcomed',
        'yes'
      );

    }

  } catch (error) {
    // The portfolio remains functional if sessionStorage is unavailable.
  }


  /* =====================================
     11. PREVENT BROKEN IMAGE DISPLAY
  ====================================== */

  document.querySelectorAll('img').forEach(img => {

    img.addEventListener('error', () => {
      img.classList.add('image-unavailable');
    });

  });


  /* =====================================
     12. INITIALIZATION
  ====================================== */

  document.documentElement.classList.add(
    'js-enabled'
  );

})();

