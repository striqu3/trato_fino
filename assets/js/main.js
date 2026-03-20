// ===================================
// Trato Fino Pet - JavaScript Principal
// ===================================

// Header scroll effect
const header = document.getElementById('header');
if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// Menu Mobile
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileMenuBtn.setAttribute('aria-expanded', navMenu.classList.contains('active'));
  });
}

// Fechar menu ao clicar em um link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Smooth scroll para seções
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    const headerHeight = header ? header.offsetHeight : 0;
    const top = element.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

// Adicionar listeners aos botões de navegação com data-scroll
document.querySelectorAll('[data-scroll]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const sectionId = btn.getAttribute('data-scroll');
    scrollToSection(sectionId);
  });
});

// Animação de fade-in ao scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Aplicar observador aos elementos com classe 'fade-in'
document.querySelectorAll('.fade-in').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Abrir links externos em nova aba com segurança
document.querySelectorAll('a[target="_blank"]').forEach(link => {
  link.setAttribute('rel', 'noopener noreferrer');
});

// Analytics básico (opcional - requer Google Analytics)
function trackEvent(eventName, eventData = {}) {
  if (window.gtag) {
    gtag('event', eventName, eventData);
  }
}

// Rastrear cliques em botões CTA
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-instagram').forEach(btn => {
  btn.addEventListener('click', () => {
    const btnText = btn.textContent.trim();
    trackEvent('button_click', {
      button_name: btnText
    });
  });
});

// Rastrear cliques em links de redes sociais
document.querySelectorAll('.social-link-icon, .whatsapp-float, .instagram-float').forEach(link => {
  link.addEventListener('click', () => {
    const href = link.getAttribute('href') || '';
    const platform = href.includes('whatsapp') ? 'whatsapp' : href.includes('instagram') ? 'instagram' : 'social';
    trackEvent('social_click', {
      social_platform: platform
    });
  });
});

// ===== Lightbox =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

document.querySelectorAll('.gallery-item[data-img]').forEach(item => {
  item.addEventListener('click', () => {
    const src = item.getAttribute('data-img');
    const caption = item.getAttribute('data-caption') || '';
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.classList.remove('active');
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// Log de carregamento da página
console.log('Trato Fino Pet - Site carregado com sucesso');
console.log('Versão: 1.0');
