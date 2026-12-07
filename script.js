// 섹션 페이드인
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.1 });
sections.forEach(sec => observer.observe(sec));

// 개발 경로(/dev 또는 /개발)로 지정한 경우
const path = decodeURIComponent(window.location.pathname);
if (path.endsWith('/dev') || path.endsWith('/개발')) {
  const devSection = document.getElementById('develop');
  devSection?.scrollIntoView();
}

// 라이트/다크 모드 초기 적용
const themeToggle = document.getElementById('themeToggle');
const hour = new Date().getHours();
const isNight = hour >= 18 || hour < 6;
document.body.classList.add(isNight ? 'dark' : 'light');
themeToggle.textContent = '◐';

// 테마 토글
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  document.body.classList.toggle('light');
});

// 진행도 바
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = (scrollTop / scrollHeight) * 100;
  document.getElementById('progressBar').style.width = progress + '%';
});

// 네비게이션 투명도 조절
const nav = document.querySelector('nav');
const aboutSection = document.getElementById('about');
function updateNavOpacity() {
  if (!nav || !aboutSection) return;
  const aboutBottom = aboutSection.offsetTop + aboutSection.offsetHeight;
  if (window.scrollY > aboutBottom) {
    nav.classList.add('dimmed');
  } else {
    nav.classList.remove('dimmed');
  }
}
window.addEventListener('scroll', updateNavOpacity);
window.addEventListener('load', updateNavOpacity);

// 검색 기능 (검색창이 있는 경우에만)
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      const keyword = this.value.toLowerCase();
      const allText = document.querySelectorAll('body *:not(script):not(style):not(input):not(nav):not(.progress-bar)');
      for (const el of allText) {
        if (el.textContent.toLowerCase().includes(keyword) && keyword.length > 0) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          break;
        }
      }
    }
  });
}

// 기획 페이지 넘기기
const book = document.getElementById('book');
const pages = book ? book.querySelectorAll('.page') : [];
let pageIndex = 0;
if (book && pages.length) {
  const show = (idx, dir) => {
    const current = pages[pageIndex];
    const nextIdx = (idx + pages.length) % pages.length;
    const next = pages[nextIdx];
    current.classList.remove('active');
    current.classList.add(dir === 'next' ? 'flip-next-out' : 'flip-prev-out');
    next.classList.add('active', dir === 'next' ? 'flip-next-in' : 'flip-prev-in');
    setTimeout(() => {
      current.classList.remove('flip-next-out', 'flip-prev-out');
      next.classList.remove('flip-next-in', 'flip-prev-in');
    }, 600);
    pageIndex = nextIdx;
  };

  book.addEventListener('click', e => {
    const rect = book.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width / 2) {
      show(pageIndex - 1, 'prev');
    } else {
      show(pageIndex + 1, 'next');
    }
  });
}
