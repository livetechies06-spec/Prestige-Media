// ═══════════════════════════════════════════════════════════════════
// PRESTIGE MEDIA — JavaScript
// ═══════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar scroll effect ────────────────────────────────────────
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });

  // ── Mobile hamburger menu ───────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav__links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
      hamburger.classList.toggle('active');
    });

    // Close on link click
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
        hamburger.classList.remove('active');
      });
    });
  }

  // ── FAQ accordion ───────────────────────────────────────────────
  const faqButtons = document.querySelectorAll('.faq-item__q');

  faqButtons.forEach(button => {
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      const answer = button.nextElementSibling;

      // Close all other items
      faqButtons.forEach(btn => {
        if (btn !== button) {
          btn.setAttribute('aria-expanded', 'false');
          btn.nextElementSibling.classList.remove('open');
        }
      });

      // Toggle current item
      button.setAttribute('aria-expanded', !expanded);
      answer.classList.toggle('open');
    });
  });

  // ── Scroll reveal animation ─────────────────────────────────────
  const revealElements = document.querySelectorAll(
    '.service-card, .work-card, .review-card, .process__step'
  );

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const revealPoint = 100;

      if (rect.top < windowHeight - revealPoint && rect.bottom > 0) {
        el.classList.add('reveal', 'visible');
      }
    });
  };

  if (revealElements.length > 0) {
    revealElements.forEach(el => el.classList.add('reveal'));
    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll);
  }

  // ── Smooth scroll for anchor links ──────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '') return;

      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // ── Form submission ─────────────────────────────────────────────
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Get form data
      const formData = new FormData(contactForm);
      const data = {};
      formData.forEach((value, key) => {
        data[key] = value;
      });

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      // Show loading state
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.6';

      try {
        // Send via Web3Forms (no backend needed)
        const payload = {
          access_key: '7d8ec604-ffb8-485a-992c-2de829d2f288',
          subject: `New Inquiry from ${data.name} — Prestige Media`,
          from_name: 'Prestige Media Website',
          ...data
        };

        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (result.success) {
          // Success
          submitBtn.textContent = '✓ Message Sent!';
          submitBtn.style.background = '#4CAF50';
          contactForm.reset();

          // Reset after 3 seconds
          setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
            submitBtn.style.opacity = '';
          }, 3000);
        } else {
          throw new Error(result.message || 'Submission failed');
        }

      } catch (error) {
        console.error('Error submitting form:', error);
        submitBtn.textContent = '✗ Failed. Try again.';
        submitBtn.style.background = '#f87171';

        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.style.background = '';
          submitBtn.disabled = false;
          submitBtn.style.opacity = '';
        }, 3000);
      }
    });
  }

  // ── Parallax effect on hero background text ─────────────────────
  const heroBgText = document.querySelector('.hero__bg-text');

  if (heroBgText) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const parallaxSpeed = 0.3;
      heroBgText.style.transform = `translate(-50%, calc(-50% + ${scrolled * parallaxSpeed}px))`;
    });
  }

  // ── Counter animation for stats ─────────────────────────────────
  const stats = document.querySelectorAll('.stats__num');
  let animated = false;

  const animateCounters = () => {
    if (animated) return;

    const statsSection = document.querySelector('.stats');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      animated = true;

      stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        if (isNaN(target)) return;

        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const counter = setInterval(() => {
          current += increment;
          if (current >= target) {
            stat.textContent = target + (stat.querySelector('em') ? '+' : '');
            clearInterval(counter);
          } else {
            stat.textContent = Math.floor(current) + (stat.querySelector('em') ? '+' : '');
          }
        }, 16);
      });
    }
  };

  window.addEventListener('scroll', animateCounters);
  animateCounters(); // Check on load

  // ── Add hover effect to work cards (optional cursor follower) ───
  const workCards = document.querySelectorAll('.work-card');

  workCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transition = 'transform 0.4s cubic-bezier(.4,0,.2,1)';
    });

    card.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      this.style.transform = `translateY(-4px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });

  // ── Loading animation for page ──────────────────────────────────
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.6s ease';
    document.body.style.opacity = '1';
  }, 100);

  // ── Service card stagger animation ──────────────────────────────
  const serviceCards = document.querySelectorAll('.service-card');
  
  const staggerReveal = () => {
    serviceCards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      
      if (rect.top < window.innerHeight - 100) {
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, index * 150);
      }
    });
  };

  if (serviceCards.length > 0) {
    serviceCards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', staggerReveal);
    staggerReveal(); // Check on load
  }

});
