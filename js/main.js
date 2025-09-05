// Mobile drawer toggle
const hamburger = document.querySelector('.hamburger');
const drawer = document.getElementById('mobile-drawer');
if (hamburger && drawer) {
  hamburger.addEventListener('click', () => {
    const willOpen = !drawer.classList.contains('open');
    drawer.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(willOpen));
    drawer.setAttribute('aria-hidden', String(!willOpen));
  });
}

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => io.observe(el));
}

// Contact form validation (basic)
const form = document.getElementById('contact-form');
if (form) {
  const nameInput = form.querySelector('#name');
  const phoneInput = form.querySelector('#phone');
  const result = form.querySelector('.form-result');

  function setError(input, msg) {
    const err = input.parentElement.querySelector('.error');
    err.textContent = msg || '';
  }

  function validate() {
    let ok = true;
    if (!nameInput.value.trim()) {
      setError(nameInput, '请填写姓名');
      ok = false;
    } else setError(nameInput, '');

    const phone = phoneInput.value.trim();
    if (!/^\d{6,15}$/.test(phone)) {
      setError(phoneInput, '请填写正确的手机号');
      ok = false;
    } else setError(phoneInput, '');
    return ok;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    result.textContent = '';
    if (!validate()) return;
    // 模拟提交
    result.textContent = '提交成功，我们将尽快联系您。';
    form.reset();
  });
}

// Simple carousel
const carousel = document.querySelector('.carousel');
if (carousel) {
  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(track.children);
  const btnPrev = carousel.querySelector('.carousel-prev');
  const btnNext = carousel.querySelector('.carousel-next');
  const dots = carousel.querySelector('.carousel-dots');
  let index = 0;
  let timer = null;

  function update() {
    const offset = -index * 100;
    track.style.transform = `translateX(${offset}%)`;
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    if (dots) {
      dots.querySelectorAll('button').forEach((d, i) => d.classList.toggle('active', i === index));
    }
  }

  function go(step) {
    index = (index + step + slides.length) % slides.length;
    update();
  }

  // build dots
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `第 ${i + 1} 张`);
    b.addEventListener('click', () => { index = i; update(); });
    dots.appendChild(b);
  });
  update();

  btnPrev.addEventListener('click', () => go(-1));
  btnNext.addEventListener('click', () => go(1));

  const autoplay = carousel.getAttribute('data-autoplay') === 'true';
  const interval = Number(carousel.getAttribute('data-interval') || 5000);

  function start() {
    if (!autoplay) return;
    stop();
    timer = setInterval(() => go(1), interval);
  }
  function stop() { if (timer) clearInterval(timer); }

  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', start);
  start();
}

// Load news preview on index
async function loadNewsPreview() {
  const grid = document.getElementById('news-grid');
  if (!grid) return;
  try {
    const res = await fetch('data/news.json');
    const all = await res.json();
    const items = all.slice(0, 3);
    grid.innerHTML = items.map(n => `
      <article class="news-card reveal">
        <a class="news-cover" href="news-detail.html?id=${n.id}"><img src="${n.cover}" alt="${n.title}" /></a>
        <div class="news-body">
          <a class="news-title" href="news-detail.html?id=${n.id}">${n.title}</a>
          <p class="news-meta">${n.date} · ${n.category}</p>
          <p class="news-desc">${n.desc}</p>
        </div>
      </article>
    `).join('');
  } catch (e) {
    console.error('加载新闻失败', e);
  }
}
loadNewsPreview();


