import './style.css';
import Lenis from 'lenis';

// 1. Mobile Navigation Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileDropdown = document.getElementById('mobile-dropdown');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');
const menuIconPath = document.getElementById('menu-icon-path');

function toggleMobileMenu() {
  if (mobileDropdown) {
    const isExpanded = !mobileDropdown.classList.contains('hidden');
    
    if (isExpanded) {
      // Close Menu
      mobileDropdown.classList.add('hidden');
      if (menuIconPath) {
        // Hamburger icon
        menuIconPath.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
      }
    } else {
      // Open Menu
      mobileDropdown.classList.remove('hidden');
      if (menuIconPath) {
        // 'X' icon
        menuIconPath.setAttribute('d', 'M6 18L18 6M6 6l12 12');
      }
    }
  }
}

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

// Close mobile dropdown when a link is clicked
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (mobileDropdown && !mobileDropdown.classList.contains('hidden')) {
      toggleMobileMenu();
    }
  });
});

// 1.1 Header Scroll Behavior (targeting the floating nav-capsule)
const navCapsule = document.getElementById('nav-capsule');

function handleHeaderScroll() {
  if (navCapsule) {
    if (window.scrollY > 10) {
      // Scrolled state: white background, shadow, compact padding, border
      navCapsule.classList.remove('bg-transparent', 'border-transparent', 'shadow-none', 'py-3');
      navCapsule.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-md', 'border-purple-500/5', 'py-2');
    } else {
      // Top state: transparent, no shadow, taller padding, no border
      navCapsule.classList.add('bg-transparent', 'border-transparent', 'shadow-none', 'py-3');
      navCapsule.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-md', 'border-purple-500/5', 'py-2');
    }
  }
}

window.addEventListener('scroll', handleHeaderScroll);
handleHeaderScroll(); // Run initially

// 1.2 Lenis Smooth Scroll Initialization
const lenis = new Lenis({
  autoRaf: true,
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth exponential easing
});

// Anchor link smooth scroll integration with offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      lenis.scrollTo(targetEl, {
        offset: -100, // offset for the floating header
      });
    }
  });
});



// 3. Contact Form Submission Mock
const contactForm = document.getElementById('contact-form');
const contactEmail = document.getElementById('contact-email');
const formFeedback = document.getElementById('form-feedback');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate successful request
    if (formFeedback) {
      formFeedback.classList.remove('hidden');
      
      // Reset form fields
      contactForm.reset();
      
      // Hide feedback message after 5 seconds
      setTimeout(() => {
        formFeedback.classList.add('hidden');
      }, 5000);
    }
  });
}

// 4. Numbers Growth Animation (Stats Section)
const statsSection = document.getElementById('stats-section');
const statNumbers = document.querySelectorAll('.stat-number');

if (statsSection && statNumbers.length > 0) {
  const observerOptions = {
    root: null,
    threshold: 0.1, // Trigger when 10% of the section is visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateNumbers();
        observer.unobserve(entry.target); // Run only once
      }
    });
  }, observerOptions);

  observer.observe(statsSection);
}

function animateNumbers() {
  statNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'), 10);
    const duration = 2000; // 2 seconds
    const startTime = performance.now();

    function updateNumber(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out easeOutQuad: progress * (2 - progress)
      const easeProgress = progress * (2 - progress);
      const currentValue = Math.floor(easeProgress * target);
      
      stat.textContent = currentValue;

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      } else {
        stat.textContent = target; // Ensure it ends exactly on target
      }
    }

    requestAnimationFrame(updateNumber);
  });
}

// 5. FAQ Accordion Toggle
const faqToggles = document.querySelectorAll('.faq-toggle');

faqToggles.forEach(toggle => {
  toggle.addEventListener('click', () => {
    const content = toggle.nextElementSibling;
    const icon = toggle.querySelector('svg');
    
    if (!content) return;
    
    // Toggle active state
    const isOpen = !content.classList.contains('max-h-0');
    
    // Close all other FAQs first for clean accordion behavior
    document.querySelectorAll('.faq-content').forEach(el => {
      if (el !== content) {
        el.style.maxHeight = null;
        el.classList.add('max-h-0');
      }
    });
    document.querySelectorAll('.faq-toggle svg').forEach(el => {
      if (el !== icon) {
        el.classList.remove('rotate-180');
      }
    });
    
    if (!isOpen) {
      content.classList.remove('max-h-0');
      content.style.maxHeight = content.scrollHeight + 'px';
      if (icon) icon.classList.add('rotate-180');
    } else {
      content.style.maxHeight = null;
      content.classList.add('max-h-0');
      if (icon) icon.classList.remove('rotate-180');
    }
  });
});

// 6. Metodologia Carousel Scroll Indicators (Mobile)
const metodoCarousel = document.getElementById('metodo-carousel');
const metodoDots = document.querySelectorAll('.metodo-dot');

if (metodoCarousel && metodoDots.length > 0) {
  metodoCarousel.addEventListener('scroll', () => {
    const scrollLeft = metodoCarousel.scrollLeft;
    const firstCard = metodoCarousel.firstElementChild;
    if (!firstCard) return;
    const cardWidth = firstCard.offsetWidth;
    const gap = 16; // gap-4 matches 16px
    // Calculate active slide index based on step size
    const activeIndex = Math.round(scrollLeft / (cardWidth + gap));
    
    metodoDots.forEach((dot, index) => {
      if (index === activeIndex) {
        dot.classList.remove('bg-purple-200');
        dot.classList.add('bg-brand-purple');
      } else {
        dot.classList.remove('bg-brand-purple');
        dot.classList.add('bg-purple-200');
      }
    });
  });
}



