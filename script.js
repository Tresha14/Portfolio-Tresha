// ============================================================
// TRESHA BHALAVAT — PORTFOLIO SCRIPTS
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // --- NAV: Scroll shadow ---
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  // --- HAMBURGER MENU ---
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  let menuOpen = false;

  hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    const spans = hamburger.querySelectorAll('span');
    if (menuOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      mobileMenu.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });

  // --- INTERSECTION OBSERVER: Reveal sections ---
  const revealElements = document.querySelectorAll(
    '.section-label, .section-title, .about-text, .about-education, ' +
    '.skill-card, .timeline-item, .project-card, .contact-intro, .contact-card'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));

  // --- ACTIVE NAV LINK on scroll ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.color = 'var(--accent)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(section => sectionObserver.observe(section));

  // --- SMOOTH CURSOR FOLLOWER (desktop only) ---
  if (window.matchMedia('(pointer: fine)').matches) {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
      position: fixed;
      width: 8px; height: 8px;
      background: var(--accent);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transition: transform 0.15s ease, opacity 0.3s ease;
      transform: translate(-50%, -50%);
      opacity: 0;
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      cursor.style.opacity = '1';
    });

    const interactives = document.querySelectorAll('a, button, .skill-card, .project-card, .contact-card');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(3)';
        cursor.style.opacity = '0.4';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.opacity = '1';
      });
    });
  }

  // --- Staggered entrances ---
  document.querySelectorAll('.skill-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
  });
  document.querySelectorAll('.project-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
  });
  document.querySelectorAll('.contact-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
  });

});

// ============================================================
// PDF RESUME GENERATION
// Uses html2pdf.js loaded from CDN
// ============================================================
function generatePDF() {
  const resumeEl = document.getElementById('pdf-resume');
  if (!resumeEl) return;

  // Show loading state on all resume buttons
  const btns = [
    document.getElementById('downloadResumeBtn'),
    document.getElementById('navResumeBtn'),
    document.getElementById('mobileResumeBtn')
  ].filter(Boolean);

  const originalTexts = btns.map(btn => {
    const span = btn.querySelector('span') || btn;
    return span.textContent;
  });

  btns.forEach(btn => {
    btn.classList.add('loading');
    const span = btn.querySelector('#resumeBtnText');
    if (span) span.textContent = 'Generating…';
  });

  // Make element visible for capture
  resumeEl.style.display = 'block';
  resumeEl.style.position = 'absolute';
  resumeEl.style.left = '-9999px';
  resumeEl.style.top = '0';
  resumeEl.style.width = '794px'; // A4 width in px at 96dpi

  const opt = {
    margin:       [12, 14, 12, 14],   // mm: top, right, bottom, left
    filename:     'Tresha_Bhalavat_Resume.pdf',
    image:        { type: 'jpeg', quality: 1.0 },
    html2canvas: {
      scale:          2,              // 2x for crisp high-res output
      useCORS:        true,
      letterRendering: true,
      logging:        false
    },
    jsPDF: {
      unit:        'mm',
      format:      'a4',
      orientation: 'portrait',
      compress:    true
    },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
  };

  html2pdf()
    .set(opt)
    .from(resumeEl)
    .save()
    .then(() => {
      // Restore state
      resumeEl.style.display = 'none';
      resumeEl.style.position = '';
      resumeEl.style.left = '';
      resumeEl.style.top = '';
      resumeEl.style.width = '';

      btns.forEach((btn, i) => {
        btn.classList.remove('loading');
        const span = btn.querySelector('#resumeBtnText');
        if (span) span.textContent = 'Download PDF';
      });
    })
    .catch((err) => {
      console.error('PDF generation failed:', err);
      resumeEl.style.display = 'none';
      btns.forEach(btn => btn.classList.remove('loading'));
    });
}

// Expose to global scope for onclick attributes
window.generatePDF = generatePDF;
