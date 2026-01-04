/* ============================================
   CYBERPUNK PORTFOLIO - JAVASCRIPT
   Mohamed Redouane | Full-Stack Developer
   ============================================ */

// ============================================
// GLOWING GRID BACKGROUND ANIMATION
// ============================================
function initGlowingGrid() {
  const canvas = document.getElementById('gridCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const gridSize = 60;
  const dots = [];

  // Create intersection dots
  function createDots() {
    dots.length = 0;
    for (let x = 0; x < canvas.width + gridSize; x += gridSize) {
      for (let y = 0; y < canvas.height + gridSize; y += gridSize) {
        dots.push({
          x,
          y,
          opacity: Math.random() * 0.5 + 0.1,
          pulseSpeed: Math.random() * 0.02 + 0.01,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
    }
  }

  createDots();
  window.addEventListener('resize', createDots);

  // Light trails
  const trails = [];

  function createTrail() {
    if (trails.length < 5 && Math.random() < 0.02) {
      const isHorizontal = Math.random() > 0.5;
      trails.push({
        x: isHorizontal ? 0 : Math.floor(Math.random() * (canvas.width / gridSize)) * gridSize,
        y: isHorizontal ? Math.floor(Math.random() * (canvas.height / gridSize)) * gridSize : 0,
        direction: isHorizontal ? 'h' : 'v',
        progress: 0,
        speed: Math.random() * 3 + 2,
      });
    }
  }

  let time = 0;

  function animate() {
    time += 0.016;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(0, 255, 65, 0.08)';
    ctx.lineWidth = 1;

    // Vertical lines
    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }

    // Horizontal lines
    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Draw glowing dots at intersections
    dots.forEach((dot) => {
      const pulse = Math.sin(time * dot.pulseSpeed * 60 + dot.pulseOffset);
      const opacity = dot.opacity + pulse * 0.2;

      const gradient = ctx.createRadialGradient(dot.x, dot.y, 0, dot.x, dot.y, 8);
      gradient.addColorStop(0, `rgba(0, 255, 65, ${opacity})`);
      gradient.addColorStop(0.5, `rgba(0, 255, 65, ${opacity * 0.3})`);
      gradient.addColorStop(1, 'rgba(0, 255, 65, 0)');

      ctx.beginPath();
      ctx.arc(dot.x, dot.y, 8, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Core dot
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 255, 65, ${opacity + 0.3})`;
      ctx.fill();
    });

    // Draw and update light trails
    createTrail();

    for (let i = trails.length - 1; i >= 0; i--) {
      const trail = trails[i];
      const trailLength = 150;

      const gradient = trail.direction === 'h'
        ? ctx.createLinearGradient(trail.x + trail.progress - trailLength, trail.y, trail.x + trail.progress, trail.y)
        : ctx.createLinearGradient(trail.x, trail.y + trail.progress - trailLength, trail.x, trail.y + trail.progress);

      gradient.addColorStop(0, 'rgba(0, 255, 65, 0)');
      gradient.addColorStop(0.8, 'rgba(0, 255, 65, 0.6)');
      gradient.addColorStop(1, 'rgba(0, 255, 65, 1)');

      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.beginPath();

      if (trail.direction === 'h') {
        ctx.moveTo(Math.max(0, trail.x + trail.progress - trailLength), trail.y);
        ctx.lineTo(trail.x + trail.progress, trail.y);
      } else {
        ctx.moveTo(trail.x, Math.max(0, trail.y + trail.progress - trailLength));
        ctx.lineTo(trail.x, trail.y + trail.progress);
      }

      ctx.stroke();

      // Glow at the head
      const headX = trail.direction === 'h' ? trail.x + trail.progress : trail.x;
      const headY = trail.direction === 'v' ? trail.y + trail.progress : trail.y;

      const headGlow = ctx.createRadialGradient(headX, headY, 0, headX, headY, 15);
      headGlow.addColorStop(0, 'rgba(0, 255, 65, 0.8)');
      headGlow.addColorStop(1, 'rgba(0, 255, 65, 0)');

      ctx.beginPath();
      ctx.arc(headX, headY, 15, 0, Math.PI * 2);
      ctx.fillStyle = headGlow;
      ctx.fill();

      trail.progress += trail.speed;

      // Remove trail when it exits screen
      if (
        (trail.direction === 'h' && trail.progress > canvas.width + trailLength) ||
        (trail.direction === 'v' && trail.progress > canvas.height + trailLength)
      ) {
        trails.splice(i, 1);
      }
    }

    // Scan line effect
    const scanY = (time * 50) % (canvas.height + 100) - 50;
    const scanGradient = ctx.createLinearGradient(0, scanY - 50, 0, scanY + 50);
    scanGradient.addColorStop(0, 'rgba(0, 255, 65, 0)');
    scanGradient.addColorStop(0.5, 'rgba(0, 255, 65, 0.03)');
    scanGradient.addColorStop(1, 'rgba(0, 255, 65, 0)');

    ctx.fillStyle = scanGradient;
    ctx.fillRect(0, scanY - 50, canvas.width, 100);

    requestAnimationFrame(animate);
  }

  animate();
}

// ============================================
// TYPING ANIMATION
// ============================================
function initTypingAnimation() {
  const typingElement = document.getElementById('typingText');
  if (!typingElement) return;

  const text = 'Full-Stack Developer';
  let index = 0;

  function type() {
    if (index <= text.length) {
      typingElement.textContent = text.slice(0, index);
      index++;
      setTimeout(type, 100);
    }
  }

  // Start typing after a delay
  setTimeout(type, 1000);
}

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu if open
        mobileMenuBtn.classList.remove('active');
        navLinks.classList.remove('active');
      }
    });
  });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe skill cards and project cards
  document.querySelectorAll('.skill-card, .project-card').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    
    observer.observe(el);
  });

  // Add visible class styles
  const style = document.createElement('style');
  style.textContent = `
    .skill-card.visible, .project-card.visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);
}

// ============================================
// CONTACT FORM
// ============================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message')
    };

    console.log('Form submitted:', data);
    
    // You can add your form submission logic here
    // For now, just show an alert
    alert('Thank you for your message! I will get back to you soon.');
    form.reset();
  });
}

// ============================================
// INITIALIZE
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initGlowingGrid();
  initTypingAnimation();
  initNavigation();
  initScrollAnimations();
  initContactForm();
});
