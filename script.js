// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      // Close mobile menu if open
      closeMobileMenu();
    }
  });
});

// ===== Mobile Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const mobileOverlay = document.getElementById('mobileOverlay');

function closeMobileMenu() {
  hamburger.classList.remove('active');
  navLinks.classList.remove('active');
  mobileOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

function toggleMobileMenu() {
  const isOpen = navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
  mobileOverlay.classList.toggle('active');
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

hamburger.addEventListener('click', toggleMobileMenu);
mobileOverlay.addEventListener('click', closeMobileMenu);

// Close menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMobileMenu();
});

// ===== Header Scroll Effect =====
const header = document.getElementById('header');

function handleHeaderScroll() {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleHeaderScroll, { passive: true });

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

function highlightNavOnScroll() {
  const scrollPos = window.scrollY + 150;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

// ===== Scroll Reveal Animation (Intersection Observer) =====
const fadeElements = document.querySelectorAll('.fade-in');

const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger animation for siblings
      const parent = entry.target.parentElement;
      const siblings = parent.querySelectorAll('.fade-in');
      const siblingIndex = Array.from(siblings).indexOf(entry.target);
      
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, siblingIndex * 100);

      fadeObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

fadeElements.forEach(el => fadeObserver.observe(el));

// ===== Counter Animation =====
const statNumbers = document.querySelectorAll('.stat-number');
let countersStarted = false;

function animateCounters() {
  statNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'));
    const duration = 2000; // ms
    const start = 0;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * eased);
      
      stat.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  });
}

// Trigger counter animation when stats section is visible
const statsSection = document.querySelector('.stats-bar');

if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  statsObserver.observe(statsSection);
}

// ===== Back to Top Button =====
const backToTop = document.getElementById('backToTop');

function handleBackToTopVisibility() {
  if (window.scrollY > 500) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
}

window.addEventListener('scroll', handleBackToTopVisibility, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Form Validation & Submission =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function clearError(input, errorEl) {
  input.classList.remove('error');
  errorEl.textContent = '';
}

function setError(input, errorEl, message) {
  input.classList.add('error');
  errorEl.textContent = message;
}

// Real-time validation on blur
nameInput.addEventListener('blur', () => {
  if (nameInput.value.trim() === '') {
    setError(nameInput, nameError, 'Name is required');
  } else if (nameInput.value.trim().length < 2) {
    setError(nameInput, nameError, 'Name must be at least 2 characters');
  } else {
    clearError(nameInput, nameError);
  }
});

emailInput.addEventListener('blur', () => {
  if (emailInput.value.trim() === '') {
    setError(emailInput, emailError, 'Email is required');
  } else if (!validateEmail(emailInput.value.trim())) {
    setError(emailInput, emailError, 'Enter a valid email address');
  } else {
    clearError(emailInput, emailError);
  }
});

messageInput.addEventListener('blur', () => {
  if (messageInput.value.trim() === '') {
    setError(messageInput, messageError, 'Message is required');
  } else {
    clearError(messageInput, messageError);
  }
});

// Clear error on input
[nameInput, emailInput, messageInput].forEach(input => {
  input.addEventListener('input', () => {
    const errorEl = document.getElementById(input.id + 'Error');
    if (errorEl) clearError(input, errorEl);
  });
});

// Form submission
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let isValid = true;

  // Validate name
  if (nameInput.value.trim() === '') {
    setError(nameInput, nameError, 'Name is required');
    isValid = false;
  } else if (nameInput.value.trim().length < 2) {
    setError(nameInput, nameError, 'Name must be at least 2 characters');
    isValid = false;
  }

  // Validate email
  if (emailInput.value.trim() === '') {
    setError(emailInput, emailError, 'Email is required');
    isValid = false;
  } else if (!validateEmail(emailInput.value.trim())) {
    setError(emailInput, emailError, 'Enter a valid email address');
    isValid = false;
  }

  // Validate message
  if (messageInput.value.trim() === '') {
    setError(messageInput, messageError, 'Message is required');
    isValid = false;
  }

  if (isValid) {
    // Simulate submission
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      formSuccess.classList.add('show');
      contactForm.reset();

      // Hide success message after 5 seconds
      setTimeout(() => {
        formSuccess.classList.remove('show');
      }, 5000);
    }, 1500);
  }
});

// ===== Parallax on Hero Shapes =====
const shapes = document.querySelectorAll('.shape');

window.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;

  shapes.forEach((shape, i) => {
    const speed = (i + 1) * 8;
    shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
  });
}, { passive: true });
