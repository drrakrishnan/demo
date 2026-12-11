const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const root = document.documentElement;

const TA = {
  brandSub: 'ஓய்வு பெற்ற SAI · சிறந்த பயிற்சியாளர்',
  n1: 'சுருக்கம்',
  n2: 'பயணம்',
  n3: 'பணிப்பயணம்',
  n4: 'கல்வி',
  n5: 'விருதுகள்',
  n6: 'உரைகள்',
  n7: 'தொடர்பு',
  n8: '360° முகப்பு',
  menu: 'பட்டியல்',
  h0: 'சிறப்பு போர்ட்ஃபோலியோ',
  h1: 'மூத்த கபடி பயிற்சியாளர் (ஓய்வு), இந்திய விளையாட்டு ஆணையம்',
  h2: '30 ஆண்டுகால தேசிய சேவை கொண்ட சிறந்த பயிற்சியாளர் விருதாளர்—சாம்பியன் விளையாட்டு, யோக அறிவியல், சமூகவியல் மற்றும் விளையாட்டு உளவியலை இணைப்பவர்.',
  h3: 'நேரடியாக அழைக்க',
  h4: 'பணிப்பயணம் காண',
  s1: 'ஆண்டுகள் SAI இல்',
  s2: 'கல்வித் தகுதிகள்',
  s3: 'வெபினார் & பயிலரங்குகள்',
  s4: 'சிறந்த பயிற்சியாளர் விருது',
  a0: 'வாழ்க்கைப் பயணம்',
  a1: 'தேசிய வீரரிலிருந்து முழுமை வழிகாட்டி வரை.',
  a2: 'தேசிய விளையாட்டுக் கழகத்தில் (NIS) பயின்ற கோ-கோ, கபடி வீரராகத் தொடங்கி, 1992 முதல் 2022 வரை இந்திய விளையாட்டு ஆணையத்தில் பணியாற்றினார்.',
  a3: 'பயிற்சியுடன் சமூகவியல், யோகா, உடற்தகுதி மேலாண்மை, பயன்பாட்டு உளவியல் பயின்று, மன அழுத்தம் கொண்ட கல்லூரி மாணவர்களுக்கான யோகப் பயிற்சி குறித்து முனைவர் பட்டம் பெற்றார்.',
  a4: 'யோகா & மதிப்புக் கல்வி',
  a5: 'ஆளுமை & வாழ்க்கைமுறை',
  a6: 'நலவாழ்வுக் கல்வி',
  c0: 'மைல்கற்கள்',
  c1: '34+ ஆண்டுகால பயிற்சி மற்றும் தலைமைப் பயணம்.',
  c2: 'மாவட்டப் பயிற்சி மையம், பூரி (ஒடிசா)',
  c3: 'மாவட்டப் பயிற்சி மையம், தஞ்சாவூர்',
  c4: 'SAI பயிற்சி மையம், சேலம்',
  c5: 'SAI பயிற்சி மையம், மயிலாடுதுறை (ஜூலை 2022 இல் ஓய்வு)',
  c6: 'SAI மயிலாடுதுறை, மதிப்பூதிய பயிற்சியாளர்',
  c7: 'முதன்மையர் (விளையாட்டு), விவேகானந்தா & குட் சமாரிட்டன் நிறுவனங்கள், சீர்காழி',
  c8: 'தமிழ்நாடு ஆடவர் கபடி அணித் தேர்வுக் குழு உறுப்பினர்',
  e0: 'கல்வி ஆழம்',
  e1: 'கல்வித் தகுதிகள் & ஆய்வுகள்.',
  w0: 'விருதுகள்',
  w1: 'விருதுகள் & விளையாட்டு மரபு.',
  w2: 'கபடிக்கான சிறந்த பயிற்சியாளர் விருது',
  w3: 'இந்திய விளையாட்டு ஆணையம், டெல்லி',
  w4: 'கபடிக்கான வாழ்நாள் சாதனையாளர் விருது',
  w5: 'பாரதி விளையாட்டுக் கழகம், சென்னிமலை, ஈரோடு',
  w6: 'வீரராகச் சாதனைகள்',
  w7: 'ஜூனியர், சீனியர் தேசிய கோ-கோ, தென் மண்டலம், மேலும் பத்துக்கும் மேற்பட்ட மாநிலப் போட்டிகள்.',
  t0: 'அறிவுப் பகிர்வு',
  t1: 'உரைகள், வெபினார் & பயிலரங்குகள்.',
  t2: 'விவரங்களைப் பார்க்க கீழே உள்ள தலைப்பைத் தொடவும்.',
  t3: 'வளவாளர் & தேசியப் பயிலரங்குகள்',
  t4: 'சர்வதேச & தேசிய வெபினார்கள் (2020)',
  g0: 'நினைவுகள்',
  g1: 'படத்தொகுப்பு.',
  k0: 'தொடர்பு',
  k1: 'நேரடித் தொடர்பு.',
  k2: 'Sports & Wellness 360° ஐப் பார்க்க',
  k3: 'உங்கள் பெயர் *',
  k3p: 'தொலைபேசி / வாட்ஸ்அப் *',
  k3o: 'நிறுவனம் / பள்ளி (விருப்பம்)',
  k3t: 'விசாரணை வகை',
  k4: 'உங்கள் செய்தி *',
  k5: 'வாட்ஸ்அப்பில் அனுப்பு'
};

$$('[data-i]').forEach((el) => {
  el.dataset.en = el.textContent;
});

const storeSet = (k, v) => {
  try { localStorage.setItem(k, v); } catch (e) {}
};
const storeGet = (k) => {
  try { return localStorage.getItem(k); } catch (e) { return null; }
};

function setLanguage(lang) {
  root.lang = lang;
  $$('[data-i]').forEach((el) => {
    el.textContent = lang === 'ta' && TA[el.dataset.i] ? TA[el.dataset.i] : el.dataset.en;
  });
  $('#langToggle').textContent = lang === 'ta' ? 'English' : 'தமிழ்';
  storeSet('lang', lang);
}

$('#langToggle').addEventListener('click', () => {
  setLanguage(root.lang === 'ta' ? 'en' : 'ta');
});
if (storeGet('lang') === 'ta') setLanguage('ta');

// Theme Toggle
const sunIcon = '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
const moonIcon = '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

function setTheme(theme) {
  root.dataset.theme = theme;
  $('#themeToggle').innerHTML = theme === 'dark' ? sunIcon : moonIcon;
  storeSet('theme', theme);
}

setTheme(storeGet('theme') || 'dark');
$('#themeToggle').addEventListener('click', () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
});

// Font Size Controls
let fontSize = Number(storeGet('fs')) || 17;
const updateFont = (delta) => {
  fontSize = Math.min(24, Math.max(15, fontSize + delta));
  root.style.fontSize = `${fontSize}px`;
  storeSet('fs', fontSize);
};
root.style.fontSize = `${fontSize}px`;
$('#fontUp').addEventListener('click', () => updateFont(1.5));
$('#fontDown').addEventListener('click', () => updateFont(-1.5));

// Mobile Menu with animated hamburger, outside-click & Escape close
const menuBtn = $('#menuToggle');
const navLinks = $('#navLinks');
const siteHeader = $('.site-header');

function closeMobileMenu() {
  navLinks.classList.remove('open');
  menuBtn.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
});

navLinks.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') closeMobileMenu();
});

document.addEventListener('click', (e) => {
  if (navLinks.classList.contains('open') && siteHeader && !siteHeader.contains(e.target)) {
    closeMobileMenu();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) {
    closeMobileMenu();
  }
});

// 144-Frame Scroll-Scrubbed Hero Backdrop
const FRAME_COUNT = 144;
const canvas = $('#portfolioCanvas');
const ctx = canvas.getContext('2d');
const heroSection = $('#home');
const heroSyncFill = $('#heroSyncFill');
const heroFrameLabel = $('#heroFrameLabel');
const careerTimeline = $('#careerTimeline');
const careerLineFill = $('#careerLineFill');
const progressBar = $('#scrollProgress');
const backTopBtn = $('#backTop');
const parallaxEls = $$('.parallax-el');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const frames = new Array(FRAME_COUNT);
let currentFrameIdx = 0;
let targetProgress = 0;
let smoothProgress = 0;

const pad3 = (n) => String(n).padStart(3, '0');

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  drawFrame(currentFrameIdx);
}

function drawFrame(index) {
  const img = frames[index];
  if (!img || !img.complete || !img.naturalWidth) return;

  const cw = canvas.width;
  const ch = canvas.height;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const scale = Math.max(cw / iw, ch / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (cw - dw) * 0.5;
  const dy = (ch - dh) * 0.5;

  ctx.clearRect(0, 0, cw, ch);
  ctx.drawImage(img, dx, dy, dw, dh);
}

for (let i = 0; i < FRAME_COUNT; i++) {
  const img = new Image();
  img.src = `media/video_frames/frame_${pad3(i + 1)}.png`;
  if (i === 0) img.onload = () => drawFrame(0);
  frames[i] = img;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function updateScroll() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0}%`;
  backTopBtn.classList.toggle('is-visible', scrollTop > 520);

  const heroRect = heroSection.getBoundingClientRect();
  const heroRunway = Math.max(1, heroSection.offsetHeight - window.innerHeight);
  targetProgress = Math.min(1, Math.max(0, -heroRect.top / heroRunway));

  if (careerTimeline && careerLineFill) {
    const tlRect = careerTimeline.getBoundingClientRect();
    const tlProgress = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - tlRect.top) / tlRect.height));
    careerLineFill.style.height = `${(tlProgress * 100).toFixed(1)}%`;
  }
}

function renderLoop() {
  smoothProgress += (targetProgress - smoothProgress) * (reducedMotion ? 1 : 0.14);
  const frameIdx = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(smoothProgress * (FRAME_COUNT - 1))));
  if (frameIdx !== currentFrameIdx) {
    currentFrameIdx = frameIdx;
    drawFrame(currentFrameIdx);
  }

  heroSyncFill.style.width = `${(smoothProgress * 100).toFixed(1)}%`;
  heroFrameLabel.textContent = `FRAME ${pad3(currentFrameIdx + 1)} / ${FRAME_COUNT}`;

  if (!reducedMotion) {
    parallaxEls.forEach((el) => {
      const speed = parseFloat(el.dataset.speed) || 0;
      const r = el.getBoundingClientRect();
      const offset = (r.top - window.innerHeight * 0.5) * speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
  }

  requestAnimationFrame(renderLoop);
}

window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();
requestAnimationFrame(renderLoop);

// Animated Counters + Staggered Scroll Reveals
function animateCount(el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const target = Number(el.dataset.count) || 0;
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 36));
  const timer = setInterval(() => {
    current = Math.min(target, current + step);
    el.textContent = `${current}${target > 1 ? '+' : ''}`;
    if (current >= target) clearInterval(timer);
  }, 35);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        entry.target.querySelectorAll('[data-count]').forEach(animateCount);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

$$('[data-reveal]').forEach((el, idx) => {
  el.style.transitionDelay = `${(idx % 3) * 0.08}s`;
  revealObserver.observe(el);
});

backTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

$('#waForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = $('#userName').value.trim();
  const phone = $('#userPhone').value.trim();
  const org = $('#userOrg').value.trim();
  const topic = $('#userTopic').value;
  const msg = $('#userMsg').value.trim();
  const statusEl = $('#formStatus');

  if (!name || !phone || !msg) {
    statusEl.textContent = 'Please fill in your name, phone, and message.';
    return;
  }

  const formatted = [
    '*Dr. R.A. Krishnan Portfolio — New Inquiry*',
    `Name: ${name}`,
    `Phone: ${phone}`,
    org ? `Organization: ${org}` : null,
    `Inquiry Type: ${topic}`,
    `Message: ${msg}`
  ].filter(Boolean).join('\n');

  statusEl.textContent = 'Opening WhatsApp with your structured inquiry...';
  window.open(`https://wa.me/919443077722?text=${encodeURIComponent(formatted)}`, '_blank', 'noopener');
});
