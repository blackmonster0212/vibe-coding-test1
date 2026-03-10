/* =========================================
   포트폴리오 스크립트
   ========================================= */

'use strict';

// ── 1. 헤더 스크롤 효과 ──────────────────────
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  handleScrollTop();
});

// ── 2. 모바일 네비게이션 토글 ──────────────────
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  navToggle.classList.toggle('active');
  navToggle.setAttribute('aria-label',
    navMenu.classList.contains('open') ? '메뉴 닫기' : '메뉴 열기'
  );
});

// 메뉴 링크 클릭 시 닫기
navMenu.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
  });
});

// ── 3. 활성 네비게이션 링크 (스크롤 위치 기반) ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

const observerOptions = {
  root: null,
  rootMargin: '-40% 0px -55% 0px',
  threshold: 0,
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

// ── 4. 스크롤 진입 애니메이션 ─────────────────
const animateElements = document.querySelectorAll(
  '.service-card, .services__about, .about__image-wrap, .about__content'
);

const animObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = parseInt(el.getAttribute('data-delay') || 0);

      setTimeout(() => {
        el.classList.add('visible');
      }, delay);

      animObserver.unobserve(el);
    }
  });
}, { threshold: 0.15 });

animateElements.forEach(el => animObserver.observe(el));

// ── 5. 숫자 카운터 애니메이션 ─────────────────
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

const statsSection = document.querySelector('.stats');

const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !statsAnimated) {
    statsAnimated = true;
    statNumbers.forEach(animateCounter);
    statsObserver.disconnect();
  }
}, { threshold: 0.4 });

if (statsSection) statsObserver.observe(statsSection);

// ── 6. 포트폴리오 필터 ───────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    workCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInCard 0.4s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// 카드 페이드인 애니메이션 (CSS 키프레임 삽입)
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes fadeInCard {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(styleSheet);

// ── 7. 연락처 폼 처리 ────────────────────────
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = contactForm.querySelector('#name').value.trim();
  const email = contactForm.querySelector('#email').value.trim();
  const message = contactForm.querySelector('#message').value.trim();

  if (!name || !email || !message) {
    shakeForm();
    return;
  }

  if (!isValidEmail(email)) {
    const emailInput = contactForm.querySelector('#email');
    emailInput.style.borderColor = '#ef4444';
    emailInput.focus();
    setTimeout(() => emailInput.style.borderColor = '', 2000);
    return;
  }

  // 전송 시뮬레이션
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.textContent = '전송 중...';
  submitBtn.disabled = true;

  setTimeout(() => {
    contactForm.reset();
    submitBtn.textContent = '메시지 보내기';
    submitBtn.disabled = false;
    formSuccess.classList.add('show');
    setTimeout(() => formSuccess.classList.remove('show'), 4000);
  }, 1200);
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeForm() {
  contactForm.style.animation = 'shake 0.4s ease';
  setTimeout(() => { contactForm.style.animation = ''; }, 400);
}

const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%       { transform: translateX(-8px); }
    40%       { transform: translateX(8px); }
    60%       { transform: translateX(-5px); }
    80%       { transform: translateX(5px); }
  }
`;
document.head.appendChild(shakeStyle);

// ── 8. 스크롤 탑 버튼 ────────────────────────
const scrollTopBtn = document.getElementById('scrollTop');

function handleScrollTop() {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
}

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── 9. 히어로 도트 슬라이더 ──────────────────
const dots = document.querySelectorAll('.dot');
let currentDot = 0;

function rotateDots() {
  dots.forEach(d => d.classList.remove('dot--active'));
  currentDot = (currentDot + 1) % dots.length;
  dots[currentDot].classList.add('dot--active');
}

setInterval(rotateDots, 3000);

// ── 10. 폼 인풋 레이블 애니메이션 ─────────────
document.querySelectorAll('.form-input, .form-textarea').forEach(input => {
  input.addEventListener('input', () => {
    if (input.style.borderColor === 'rgb(239, 68, 68)') {
      input.style.borderColor = '';
    }
  });
});

// ── 11. 초기 실행 ────────────────────────────
// 페이지 로드 시 현재 스크롤 위치 반영
handleScrollTop();
if (window.scrollY > 40) header.classList.add('scrolled');
