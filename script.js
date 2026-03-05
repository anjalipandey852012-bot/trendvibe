/* ============================================
   TREND VIBE - JavaScript
   Animations, Interactivity & Dynamic Effects
   ============================================ */

// ============================================
// 1. PRELOADER
// ============================================
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  // Slight delay for smoother feel
  setTimeout(() => {
    preloader.classList.add('hidden');
  }, 2000);
});

// ============================================
// 2. PARTICLE BACKGROUND ANIMATION
// ============================================
const particleCanvas = document.getElementById('particles-canvas');
const ctx = particleCanvas.getContext('2d');
let particles = [];
let mouseX = 0;
let mouseY = 0;

// Resize canvas to fill window
function resizeCanvas() {
  particleCanvas.width = window.innerWidth;
  particleCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Track mouse position for interactive particles
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// Particle class
class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * particleCanvas.width;
    this.y = Math.random() * particleCanvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.opacity = Math.random() * 0.5 + 0.1;
    // Random color from our palette
    const colors = ['255, 23, 68', '57, 255, 20', '0, 229, 255', '192, 192, 192'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Mouse interaction - subtle attraction
    const dx = mouseX - this.x;
    const dy = mouseY - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 150) {
      this.x += dx * 0.002;
      this.y += dy * 0.002;
      this.opacity = Math.min(this.opacity + 0.02, 0.8);
    } else {
      this.opacity = Math.max(this.opacity - 0.005, 0.1);
    }

    // Wrap around edges
    if (this.x < 0) this.x = particleCanvas.width;
    if (this.x > particleCanvas.width) this.x = 0;
    if (this.y < 0) this.y = particleCanvas.height;
    if (this.y > particleCanvas.height) this.y = 0;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
    ctx.fill();
  }
}

// Create particles
function initParticles() {
  particles = [];
  const count = Math.min(80, Math.floor((particleCanvas.width * particleCanvas.height) / 15000));
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}
initParticles();
window.addEventListener('resize', initParticles);

// Draw connections between nearby particles
function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 120) {
        const opacity = (1 - dist / 120) * 0.15;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(255, 23, 68, ${opacity})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

// Animation loop for particles
function animateParticles() {
  ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();


// ============================================
// 3. NAVBAR - Scroll Effect & Active Link
// ============================================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

// Navbar background on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Update active nav link based on scroll position
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 200;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});


// ============================================
// 4. MOBILE MENU TOGGLE
// ============================================
const navHamburger = document.getElementById('navHamburger');
const navLinksContainer = document.getElementById('navLinks');

navHamburger.addEventListener('click', () => {
  navHamburger.classList.toggle('active');
  navLinksContainer.classList.toggle('open');
});

// Close mobile menu when a link is clicked
navLinksContainer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navHamburger.classList.remove('active');
    navLinksContainer.classList.remove('open');
  });
});


// ============================================
// 5. SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      const offsetTop = targetEl.offsetTop - 80; // Account for navbar height
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});


// ============================================
// 6. SCROLL-TRIGGERED REVEAL ANIMATIONS
// ============================================
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      // Once revealed, no need to observe anymore
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => {
  revealObserver.observe(el);
});


// ============================================
// 7. FEATURED PRODUCTS IMAGE SLIDER
// ============================================
const sliderTrack = document.getElementById('sliderTrack');
const sliderPrev = document.getElementById('sliderPrev');
const sliderNext = document.getElementById('sliderNext');
const sliderDots = document.querySelectorAll('.slider-dot');
let currentSlide = 0;
const totalSlides = document.querySelectorAll('.slider-slide').length;
let autoSlideInterval;

function updateSlider() {
  // Move slider track
  sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

  // Update dots
  sliderDots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentSlide);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateSlider();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateSlider();
}

// Button event listeners
sliderNext.addEventListener('click', () => {
  nextSlide();
  resetAutoSlide();
});

sliderPrev.addEventListener('click', () => {
  prevSlide();
  resetAutoSlide();
});

// Dot navigation
sliderDots.forEach(dot => {
  dot.addEventListener('click', () => {
    currentSlide = parseInt(dot.dataset.slide);
    updateSlider();
    resetAutoSlide();
  });
});

// Auto-slide every 5 seconds
function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 5000);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

startAutoSlide();

// Touch/Swipe support for slider
let touchStartX = 0;
let touchEndX = 0;

const sliderEl = document.getElementById('featuredSlider');

sliderEl.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

sliderEl.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const swipeThreshold = 50;
  const diff = touchStartX - touchEndX;
  if (diff > swipeThreshold) {
    nextSlide();
    resetAutoSlide();
  } else if (diff < -swipeThreshold) {
    prevSlide();
    resetAutoSlide();
  }
}


// ============================================
// 8. BUTTON RIPPLE EFFECT
// ============================================
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    // Remove existing ripples
    const existingRipple = this.querySelector('.ripple');
    if (existingRipple) existingRipple.remove();

    // Create new ripple
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');

    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

    this.appendChild(ripple);

    // Clean up after animation
    setTimeout(() => ripple.remove(), 600);
  });
});


// ============================================
// 9. ADD TO CART FUNCTIONALITY
// ============================================
let cartItemCount = 0;
const cartCountEl = document.getElementById('cartCount');
const cartNotification = document.getElementById('cartNotification');
let notificationTimeout;

document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    e.preventDefault();

    const productName = this.dataset.product;

    // Increment cart
    cartItemCount++;
    cartCountEl.textContent = cartItemCount;
    cartCountEl.classList.add('show');

    // Animate the button
    this.classList.add('add-to-cart-anim');
    setTimeout(() => this.classList.remove('add-to-cart-anim'), 500);

    // Show notification
    const notificationText = cartNotification.querySelector('.notification-text h4');
    notificationText.textContent = `${productName} Added!`;
    cartNotification.classList.add('show');

    // Hide notification after delay
    clearTimeout(notificationTimeout);
    notificationTimeout = setTimeout(() => {
      cartNotification.classList.remove('show');
    }, 3000);

    // Animate cart icon
    const navCartIcon = document.getElementById('navCart');
    navCartIcon.style.transform = 'scale(1.3)';
    setTimeout(() => {
      navCartIcon.style.transform = 'scale(1)';
    }, 300);
  });
});


// ============================================
// 10. NEWSLETTER FORM HANDLING
// ============================================
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    const email = emailInput.value;

    // Simple feedback
    emailInput.value = '';
    emailInput.placeholder = '✅ Subscribed! Welcome to the Vibe.';
    emailInput.style.borderColor = '#39ff14';

    setTimeout(() => {
      emailInput.placeholder = 'Enter your email...';
      emailInput.style.borderColor = '';
    }, 3000);
  });
}

// Footer newsletter
const footerNewsletterForm = document.getElementById('footerNewsletterForm');
if (footerNewsletterForm) {
  footerNewsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = footerNewsletterForm.querySelector('input');
    input.value = '';
    input.placeholder = '✅ Subscribed!';
    setTimeout(() => {
      input.placeholder = 'Your email...';
    }, 3000);
  });
}


// ============================================
// 11. CONTACT FORM HANDLING
// ============================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Show success notification
    const notification = document.getElementById('cartNotification');
    const notifTitle = notification.querySelector('.notification-text h4');
    const notifText = notification.querySelector('.notification-text p');

    notifTitle.textContent = 'Message Sent!';
    notifText.textContent = 'We\'ll get back to you soon.';
    notification.classList.add('show');

    setTimeout(() => {
      notification.classList.remove('show');
      // Reset notification text
      notifTitle.textContent = 'Added to Cart!';
      notifText.textContent = 'Your item has been added successfully.';
    }, 3000);

    // Clear form
    contactForm.reset();
  });
}


// ============================================
// 12. TILT EFFECT ON PRODUCT CARDS (Desktop)
// ============================================
if (window.innerWidth > 768) {
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}


// ============================================
// 13. COUNTER ANIMATION FOR STATS
// ============================================
function animateCounter(element, target, suffix = '') {
  const duration = 2000;
  const start = 0;
  const startTime = performance.now();

  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease-out cubic
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (target - start) * easeOut);

    element.textContent = current.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }

  requestAnimationFrame(updateCounter);
}

// Observe hero stats for counter animation
const heroStats = document.querySelectorAll('.hero-stat .stat-number');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const text = el.textContent.trim();

      if (text.includes('K+')) {
        animateCounter(el, 50, 'K+');
      } else if (text.includes('+')) {
        animateCounter(el, 200, '+');
      } else if (text.includes('.')) {
        // For decimal numbers like 4.9
        const target = parseFloat(text);
        const duration = 2000;
        const startTime = performance.now();

        function updateDecimal(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeOut = 1 - Math.pow(1 - progress, 3);
          const current = (target * easeOut).toFixed(1);
          el.textContent = current;
          if (progress < 1) requestAnimationFrame(updateDecimal);
        }
        requestAnimationFrame(updateDecimal);
      }

      statsObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

heroStats.forEach(stat => statsObserver.observe(stat));


// ============================================
// 14. PARALLAX SCROLL EFFECT ON HERO
// ============================================
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  const heroImage = document.querySelector('.hero-image');

  if (scrolled < window.innerHeight) {
    if (heroContent) {
      heroContent.style.transform = `translateY(${scrolled * 0.15}px)`;
      heroContent.style.opacity = 1 - scrolled / (window.innerHeight * 0.8);
    }
    if (heroImage) {
      heroImage.style.transform = `translateY(${scrolled * 0.08}px)`;
    }
  }
});


// ============================================
// 15. KEYBOARD ACCESSIBILITY
// ============================================
// Allow slider navigation with arrow keys when focused
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    prevSlide();
    resetAutoSlide();
  } else if (e.key === 'ArrowRight') {
    nextSlide();
    resetAutoSlide();
  }
});


// ============================================
// 16. PAGE VISIBILITY - Pause animations when tab hidden
// ============================================
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearInterval(autoSlideInterval);
  } else {
    startAutoSlide();
  }
});


// ============================================
// 17. CURSOR GLOW EFFECT (Desktop only)
// ============================================
if (window.innerWidth > 768) {
  const cursorGlow = document.createElement('div');
  cursorGlow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 23, 68, 0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 1;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
  `;
  document.body.appendChild(cursorGlow);

  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });
}


// ============================================
// 18. LOADING SEQUENCE ORCHESTRATION
// ============================================
// Coordinate the loading sequence on page load
document.addEventListener('DOMContentLoaded', () => {
  // Ensure all images are loading
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    // Add error handling for images
    img.addEventListener('error', function() {
      // Apply a dark gradient placeholder if image fails to load
      this.style.background = 'linear-gradient(135deg, #1e1e1e 0%, #2a2a2a 50%, #1e1e1e 100%)';
      this.style.minHeight = '300px';
      this.alt = this.alt || 'Image';
    });
  });

  // Stagger nav link animations
  const navLinkEls = document.querySelectorAll('.nav-links a');
  navLinkEls.forEach((link, i) => {
    link.style.opacity = '0';
    link.style.transform = 'translateY(-10px)';
    setTimeout(() => {
      link.style.transition = 'all 0.4s ease';
      link.style.opacity = '1';
      link.style.transform = 'translateY(0)';
    }, 2200 + (i * 100));
  });
});


console.log('%c🔥 TREND VIBE %c— Own The Street', 
  'color: #ff1744; font-size: 24px; font-weight: bold; font-family: "Bebas Neue", sans-serif; letter-spacing: 3px;', 
  'color: #c0c0c0; font-size: 14px; font-family: "Inter", sans-serif;'
);
