const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const root = document.documentElement;

const TA = {
  brandSub: 'விளையாட்டு & நலவாழ்வு 360°',
  n1: 'இயக்கம்',
  n2: 'ஏன் 360°',
  n3: 'முன்பு & பின்பு',
  n4: 'திட்டங்கள்',
  nDemo: 'யோகா டெமோ',
  n5: 'நிறுவனர்',
  nSocial: 'பின்தொடர',
  n6: 'தொடர்பு',
  n7: 'போர்ட்ஃபோலியோ',
  menu: 'பட்டியல்',
  b1e: '360° இயக்கம்',
  b1t: 'உடலைப் பயிற்றுவி. மனதை வெல்.',
  b1p: '30 ஆண்டு SAI பயிற்சி, தினசரி முழுமையான ஆரோக்கியமாக.',
  cue: 'உருட்டிப் பார்க்கவும்',
  b2e: 'ஒழுங்கு & ஓட்டம்',
  b2t: 'கபடி வேகமும் யோகா அமைதியும்.',
  b2p: 'விளையாட்டுத் திறனும் மூச்சுப்பயிற்சி, மனக் கவனமும்.',
  b3e: 'அனைத்து தலைமுறை',
  b3t: 'இளைஞர், வீரர் & 50+ முதியோர்.',
  b3p: 'அன்றாட வாழ்விற்கு ஏற்ற எளிய படிப்படியான பயிற்சி.',
  b4e: 'இன்றே தொடங்கு',
  b4t: 'உங்கள் 360° மாற்றம் இங்கே.',
  b4p: 'தஞ்சாவூரில் Dr. R.A. கிருஷ்ணனுடன் இணையுங்கள்.',
  b4a: 'திட்டங்கள்',
  b4b: 'அழைக்க',
  q1: 'நேரடி அழைப்பு',
  q2: 'வாட்ஸ்அப்',
  q2s: 'உடனடித் தகவல்',
  q3: 'தஞ்சாவூர் மையம்',
  q3s: 'காளிமேடு அஞ்சல், 613002',
  a0: '360° கட்டமைப்பு',
  a1: 'முழு மனித நலவாழ்வு, எளிய முறையில்.',
  a2: 'உண்மையான ஆரோக்கியம் ஒரு பக்கமானதல்ல. உடல் வலிமை, மனத் தெளிவு, சமுதாய இணைப்பு ஆகிய மூன்றையும் ஒருங்கிணைக்கிறது.',
  a3: 'இயங்கும் உடல்',
  a4: 'கபடி பயிற்சி, யோகாசனம் மற்றும் தினசரி இயக்கப் பழக்கங்கள் மூலம் வலிமையும் சுறுசுறுப்பும்.',
  a5: 'உறுதியான மனம்',
  a6: 'விளையாட்டு உளவியல் மற்றும் மூச்சுப்பயிற்சி மூலம் கூர்மையான கவனமும் மன அமைதியும்.',
  a7: 'இணைந்த சமுதாயம்',
  a8: 'குடும்பம், பள்ளி மற்றும் அணிகளுடன் இணைந்து வளரும் ஆரோக்கிய கலாச்சாரம்.',
  in0: 'நோக்கம் & தாக்கம்',
  in1: 'ஏன் 360° தொடங்கினோம் & யார் பயனடைவார்கள்.',
  in2: 'இந்த முயற்சியை ஏன் தொடங்கினோம்',
  in3: 'SAI-இல் 30 ஆண்டுகள் தேசிய சாம்பியன்களை உருவாக்கிய பிறகு, இன்றைய குடும்பங்கள் செல்போன் அடிமைத்தனம், கோபம், கவனச்சிதறல் மற்றும் வாழ்க்கைமுறை நோய்களால் தவிப்பதை Dr. R.A. கிருஷ்ணன் கண்டார். விளையாட்டு ஒழுக்கத்தையும் யோக அமைதியையும் அனைவரிடமும் கொண்டு சேர்க்க 360° உருவானது.',
  in4: '"ஆரோக்கியம் மைதான வீரர்களுக்கு மட்டுமல்ல—ஒவ்வொரு மாணவரும், பெற்றோரும், முதியவரும் அமைதியான மனதையும் வலிமையான உடலையும் பெற வேண்டும்."',
  bf1: 'மாணவர்கள் & இளைஞர்கள்',
  bf2: 'திரை கவனச்சிதறலை வென்று, படிப்பில் கவனத்தையும் தன்னம்பிக்கையையும் வளர்க்க.',
  bf3: 'விளையாட்டு வீரர்கள்',
  bf4: 'கபடி/கோ-கோ வேகம், போட்டி மனநிலை மற்றும் காயமில்லாத உடற்தகுதி பெற.',
  bf5: 'பணியாளர்கள் & குடும்பங்கள்',
  bf6: 'பணி அழுத்தம், முன்கோபம் நீங்கி முதுகு/கழுத்து வலி இயற்கையாகக் குணமாக.',
  bf7: 'முதியோர்கள் (50+)',
  bf8: 'மூட்டு இயக்கம், இரத்த அழுத்த சமநிலை, எளிய சுவாசம் மற்றும் மகிழ்ச்சியான சமூக இணைப்பு.',
  tr0: '2-மாத மாற்றக் கதை',
  tr1: 'கவனச்சிதறலில் இருந்து அமைதியான வலிமைக்கு.',
  trBefore: 'நாள் 01 · முன்பு',
  trAfter: 'நாள் 60 · 2 மாதங்களுக்குப் பின்',
  baNegPill: '360° இல் இணையும் முன்',
  baPosPill: '360° உடன் 2 மாதங்களுக்குப் பின்',
  neg1: 'கவனச்சிதறல் & செல்போன் அடிமைத்தனம்',
  neg1s: 'தொடர் திரைப் பயன்பாடு, தூக்கமின்மை, மனச் சோர்வு.',
  neg2: 'குறைந்த கவனம் & மனக் குழப்பம்',
  neg2s: 'படிப்பு, வேலை அல்லது இலக்குகளில் கவனம் செலுத்த முடியாமை.',
  neg3: 'கோபம் & முன்கோபம்',
  neg3s: 'விரைவான எரிச்சல், உணர்ச்சி வசப்படுதல், உறவுகளில் விரிசல்.',
  neg4: 'மன அழுத்தம் & உடல்நலப் பிரச்சினைகள்',
  neg4s: 'முதுகுவலி, சோர்வான உடல், ஒழுங்கற்ற தூக்கம், குறைந்த எதிர்ப்பு சக்தி.',
  pos1: 'டிஜிட்டல் சமநிலை & விழிப்புணர்வு',
  pos1s: 'சீரான திரைப் பழக்கம், ஆழ்ந்த தூக்கம், தெளிவான மனநிலை.',
  pos2: 'கூர்மையான கவனம் & நினைவாற்றல்',
  pos2s: 'நீடித்த கவனம், தெளிவான சிந்தனை, நம்பிக்கையான செயல்.',
  pos3: 'உள் அமைதி, பொறுமை & சுய கட்டுப்பாடு',
  pos3s: 'நிதானமான எதிர்வினை, அன்பு, இணக்கமான குடும்ப உறவுகள்.',
  pos4: 'இயற்கை ஆற்றல் & முழுமையான ஆரோக்கியம்',
  pos4s: 'வலியில்லா உடல் இயக்கம், சிறந்த சகிப்புத்தன்மை, சமநிலையான நலவாழ்வு.',
  trNote: 'உருட்டிப் பார்க்கவும்: முன்பு → இலவச யோகா டெமோ → பின்பு → 360° இணைப்பு',
  dmTag: 'இலவச அறிமுக வகுப்பு',
  dmTitle: 'முதலில் இலவச நேரடி யோகா வகுப்பை அனுபவியுங்கள்!',
  dmDesc: 'சேர்வதற்கு முன் Dr. R.A. கிருஷ்ணனின் காலை அல்லது மாலை வகுப்பில் மாற்றத்தை உணருங்கள்.',
  dmWa: 'வாட்ஸ்அப்பில் இலவச டெமோ பதிவு செய்',
  joinBig: 'இப்போதே 360° வகுப்பில் இணையுங்கள்',
  watchVid: 'நிகழ்ச்சி வீடியோ பார்க்க ▶',
  ydFull: 'YouTube டெமோ',
  so0: 'தினமும் இணைந்திருங்கள்',
  so1: 'Sports & Wellness 360° ஐ அனைத்து தளங்களிலும் பின்தொடருங்கள்.',
  so2: 'தினசரி யோகா வீடியோக்கள், கபடி பயிற்சிகள், மனக் கவனக் குறிப்புகள் மற்றும் நேரடி அறிவிப்புகளுக்கு இணையுங்கள்.',
  soYt: 'முழு யோகா செயல்முறைகள், கபடி உத்திகள் மற்றும் நிறுவனர் உரைகள்.',
  soIg: 'தினசரி 60-வினாடி பயிற்சி ரீல்கள், உடல் நிலை மற்றும் மாற்றக் கதைகள்.',
  soFb: 'சமூகப் படங்கள், பள்ளிப் பயிலரங்குகள் மற்றும் தஞ்சாவூர் நிகழ்வுகள்.',
  soWa: 'உடனடி வகுப்பு நேரங்கள், இலவச டெமோ அறிவிப்புகள் மற்றும் நேரடித் தொடர்பு.',
  soFollow: 'இப்போது பின்தொடர் →',
  air0: 'பிராணன் · காற்று & அமைதி',
  air1: 'தெளிவை உள்ளிழுங்கள். பதற்றத்தை வெளிவிடுங்கள்.',
  air2: 'ஒவ்வொரு சிறந்த வீரரும் அமைதியான மனமும் ஒரே ஒரு விழிப்புணர்வு சுவாசத்தில் தொடங்குகிறது.',
  airBtn: '4-4-6 மூச்சுப்பயிற்சி செய்',
  fpTag: '1-நிமிட யோகா பயிற்சி',
  fpTitle: 'உடனடிப் புத்துணர்வு பெற்று இலவச யோகா வகுப்பைப் பதிவு செய்யுங்கள்',
  fpBtn: 'இலவச யோகா டெமோ பதிவு செய்',
  yd0: 'நிறுவனரின் நேரடி யோகா',
  yd1: 'Dr. கிருஷ்ணனுடன் யோகா & மூச்சுப்பயிற்சி செய்யுங்கள்.',
  yd2: 'நிறுவனரின் யோகா செயல்முறையைப் பாருங்கள் அல்லது 4-4-6 மூச்சுப்பயிற்சி வழிகாட்டியைப் பயன்படுத்துங்கள்.',
  yd3: 'நிறுவனரின் வழிகாட்டப்பட்ட யோகா',
  yd4: ' · media/founder_yoga_demo.mp4 கோப்பிற்குத் தயார்',
  ydBtn: 'வீடியோ இயக்கு',
  br0: 'நேரடி பயிற்சியாளர்',
  br1: '4-4-6 அமைதி மூச்சுப்பயிற்சி',
  br2: 'உள்ளிழு 4வி · நிறுத்து 4வி · வெளிவிடு 6வி',
  brBtn: 'மூச்சுப்பயிற்சி தொடங்கு',
  w0: 'காலம் கடந்த அடித்தளம்',
  w1: 'மூன்று சிந்தனையாளர்கள். ஒரு வாழ்வியல் முறை.',
  w2: 'பதஞ்சலி முனிவர்',
  w3: 'மனதின் அலைகளை அடக்கி, தெளிவையும் சீரான செயலையும் உருவாக்குங்கள்.',
  w4: 'ஆகஸ்ட் கோம்ட்',
  w5: 'எவரும் தனித்து வளர முடியாது; ஆரோக்கியமான சமுதாயம் அனைவரையும் உயர்த்துகிறது.',
  w6: 'திருவள்ளுவர்',
  w7: 'நல்ல துணைவர்களுடன் தெளிவான நோக்கத்தோடு இணைந்தால் எதுவும் சாத்தியமே.',
  s1: 'அமைதியான மனம்',
  s2: 'தன்னம்பிக்கை',
  s3: 'வெற்றி',
  s4: 'மகிழ்ச்சி',
  p000: 'சிறப்புப் பயிற்சிகள்',
  p0: 'ஆறு முதன்மைத் திட்டங்கள்.',
  p00: 'கபடி களத்தில் இறங்கினாலும் சரி, தினசரி உடல் இயக்கத்தை மீட்டெடுத்தாலும் சரி—படிப்படியான வழிகாட்டுதல்.',
  p1: 'கபடி & கோ-கோ பயிற்சி',
  p2: 'இளம் வீரர்களுக்கான வேகம், உத்தி மற்றும் போட்டித் தகுதிப் பயிற்சி.',
  p3: 'யோகா & ஆரோக்கிய வாழ்வு',
  p4: 'முதுகுவலி, மன அழுத்தம் நீங்க மற்றும் தினசரி ஆற்றலுக்கான மென்மையான யோகா.',
  p5: 'மன & அறிவுப் பயிற்சி',
  p6: 'கவனம், நினைவாற்றல், தேர்வு அமைதி மற்றும் போட்டித் தன்னம்பிக்கைக்கான உளவியல் பயிற்சி.',
  p7: 'சுறுசுறுப்பு முதியோர் (50+)',
  p8: 'மூட்டுகளுக்கு உகந்த எளிய பயிற்சிகள், மூச்சுப்பயிற்சி மற்றும் நடைப்பயிற்சிக் குழு.',
  p9: 'வாழ்க்கைமுறை & பழக்கவழக்கம்',
  p10: 'தூக்கம், உணவு விழிப்புணர்வு மற்றும் சுய ஒழுக்கத்தை வளர்க்கும் தினசரிப் பழக்கங்கள்.',
  p11: 'மதிப்புக் கல்விப் பயிலரங்கு',
  p12: 'பள்ளிகள் மற்றும் நிறுவனங்களுக்கான ஒழுக்கம், குழு ஒற்றுமை மற்றும் நலவாழ்வு உரைகள்.',
  f1: 'நிறுவனரைச் சந்தியுங்கள்',
  f1r: 'ஓய்வு பெற்ற மூத்த கபடி பயிற்சியாளர், SAI · சிறந்த பயிற்சியாளர் விருதாளர்',
  f2: 'இந்திய விளையாட்டு ஆணையத்தில் 30 ஆண்டுகள் தேசிய வீரர்களை உருவாக்கியதோடு, யோகாவில் முனைவர் பட்டமும் பயன்பாட்டு உளவியலில் முதுகலைப் பட்டமும் பெற்ற Dr. கிருஷ்ணன், அனைவருக்கும் நலவாழ்வு கிடைக்க 360° ஐ உருவாக்கினார்.',
  fm1: 'SAI பயிற்சி ஆண்டுகள்',
  fm2: 'கல்வித் தகுதிகள்',
  fm3: 'தேசியக் கருத்தரங்குகள்',
  f3: 'முழு போர்ட்ஃபோலியோ காண',
  c0: 'தொடர்பு கொள்ள',
  c1: 'உரையாடலைத் தொடங்குங்கள்.',
  c1s: 'பயிற்சி நேரங்கள், முதியோர் நலவாழ்வு அல்லது பள்ளிப் பயிலரங்குகள் பற்றி நேரடியாகத் தொடர்பு கொள்ளுங்கள்.',
  c2: 'உங்கள் பெயர் *',
  c2p: 'தொலைபேசி / வாட்ஸ்அப் *',
  c2g: 'வயது / பிரிவு',
  c2pr: 'திட்டம்',
  c2b: 'விருப்ப நேரம்',
  c3: 'உங்கள் இலக்கு அல்லது செய்தி *',
  c4: 'வாட்ஸ்அப்பில் விண்ணப்பத்தை அனுப்பு'
};

// Preserve English defaults and support Tamil toggle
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

// Theme Toggle (Dark obsidian default)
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

// 144-Frame Scroll-Scrubbed Canvas Engine
const FRAME_COUNT = 144;
const canvas = $('#frameCanvas');
const ctx = canvas.getContext('2d');
const storySection = $('#scroll-story');
const beats = $$('.story-beat');
const loaderPill = $('#loaderPill');
const loaderText = $('#loaderText');

// Second Scroll-Story: 2-Month Before -> After Transformation
const transformSection = $('#transformation');
const transformCanvas = $('#transformCanvas');
const transformCtx = transformCanvas ? transformCanvas.getContext('2d') : null;
const transformFill = $('#transformFill');
const transformPct = $('#transformPct');
const beforeCard = $('#beforeCard');
const afterCard = $('#afterCard');

const BEFORE_COUNT = 24;
const AFTER_COUNT = 24;
const TRANSFORM_TOTAL = BEFORE_COUNT + AFTER_COUNT;

const frames = new Array(FRAME_COUNT);
const transformFrames = new Array(TRANSFORM_TOTAL);
let hasTransformFrames = false;
let loadedCount = 0;
let currentFrameIdx = 0;
let currentTransformIdx = -1;
let targetProgress = 0;
let smoothProgress = 0;
let targetTransformProgress = 0;
let smoothTransformProgress = 0;

const pad3 = (n) => String(n).padStart(3, '0');

function drawCover(context, targetCanvas, img) {
  if (!context || !img || !img.complete || !img.naturalWidth) return;
  const cw = targetCanvas.width;
  const ch = targetCanvas.height;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const scale = Math.max(cw / iw, ch / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (cw - dw) * 0.5;
  const dy = (ch - dh) * 0.5;
  context.clearRect(0, 0, cw, ch);
  context.drawImage(img, dx, dy, dw, dh);
}

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.floor(window.innerWidth * dpr);
  const h = Math.floor(window.innerHeight * dpr);
  canvas.width = w;
  canvas.height = h;
  drawCover(ctx, canvas, frames[currentFrameIdx]);

  if (transformCanvas) {
    transformCanvas.width = w;
    transformCanvas.height = h;
    if (hasTransformFrames && currentTransformIdx >= 0) {
      drawCover(transformCtx, transformCanvas, transformFrames[currentTransformIdx]);
    }
  }
}

function preloadFrames() {
  for (let i = 0; i < FRAME_COUNT; i++) {
    const img = new Image();
    img.src = `media/video_frames/frame_${pad3(i + 1)}.png`;
    img.onload = () => {
      loadedCount++;
      const pct = Math.round((loadedCount / FRAME_COUNT) * 100);
      loaderText.textContent = `Loading motion frames ${pct}%`;
      if (i === 0) drawCover(ctx, canvas, img);
      if (loadedCount >= FRAME_COUNT) {
        loaderPill.classList.add('is-done');
      }
    };
    img.onerror = () => {
      loadedCount++;
      if (loadedCount >= FRAME_COUNT) {
        loaderPill.classList.add('is-done');
      }
    };
    frames[i] = img;
  }

  // Load media/before/ (24 frames) + media/after/ (24 frames)
  if (!transformCanvas) return;
  const probe = new Image();
  probe.src = 'media/before/frame_001.png';
  probe.onload = () => {
    hasTransformFrames = true;
    transformCanvas.classList.add('has-frames');
    transformFrames[0] = probe;
    drawCover(transformCtx, transformCanvas, probe);

    for (let i = 1; i < BEFORE_COUNT; i++) {
      const bImg = new Image();
      bImg.src = `media/before/frame_${pad3(i + 1)}.png`;
      transformFrames[i] = bImg;
    }
    for (let j = 0; j < AFTER_COUNT; j++) {
      const aImg = new Image();
      aImg.src = `media/after/frame_${pad3(j + 1)}.png`;
      transformFrames[BEFORE_COUNT + j] = aImg;
    }
  };
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
preloadFrames();

// Synchronized Scroll Timeline Loop (Frames + Beats + Before/After + HUD + Marquee + Parallax)
const marqueeTrack = $('#marqueeTrack');
const parallaxEls = $$('.parallax-el');
const progressBar = $('#scrollProgress');
const backTopBtn = $('#backTop');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function updateScrollTimeline() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const globalPct = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
  progressBar.style.width = `${globalPct}%`;
  backTopBtn.classList.toggle('is-visible', scrollTop > 520);

  const rect = storySection.getBoundingClientRect();
  const totalRunway = storySection.offsetHeight - window.innerHeight;
  targetProgress = totalRunway > 0 ? Math.min(1, Math.max(0, -rect.top / totalRunway)) : 0;

  if (transformSection) {
    const tRect = transformSection.getBoundingClientRect();
    const tRunway = Math.max(1, transformSection.offsetHeight - window.innerHeight);
    targetTransformProgress = Math.min(1, Math.max(0, -tRect.top / tRunway));
  }
}

function renderLoop() {
  const ease = reducedMotion ? 1 : 0.14;
  smoothProgress += (targetProgress - smoothProgress) * ease;
  smoothTransformProgress += (targetTransformProgress - smoothTransformProgress) * ease;

  const frameIdx = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(smoothProgress * (FRAME_COUNT - 1))));
  if (frameIdx !== currentFrameIdx) {
    currentFrameIdx = frameIdx;
    drawCover(ctx, canvas, frames[currentFrameIdx]);
  }

  beats.forEach((beat) => {
    const start = parseFloat(beat.dataset.start);
    const end = parseFloat(beat.dataset.end);
    const isActive = smoothProgress >= start && smoothProgress < end;
    beat.classList.toggle('is-active', isActive);
  });

  // Update 4-Stage Transformation Timeline:
  // 0.00 - 0.36: Before (scrubs media/before/ 0..23)
  // 0.36 - 0.56: Free Demo Yoga Interstitial
  // 0.56 - 1.00: After (scrubs media/after/ 0..23) + Big Join Button (0.82 - 1.00)
  if (transformSection) {
    const p = smoothTransformProgress;
    const pct = Math.round(p * 100);
    transformFill.style.width = `${pct}%`;
    transformPct.textContent = `${pct}%`;

    const baPanel = $('#baPanel');
    const demoPanel = $('#demoInterstitial');
    const joinFinale = $('#joinFinaleWrap');
    const phaseTag = $('#phaseTag');

    const isDemoStage = p >= 0.36 && p < 0.56;
    const isAfterStage = p >= 0.56;
    const isJoinStage = p >= 0.82;

    if (baPanel && demoPanel) {
      baPanel.classList.toggle('is-shown', !isDemoStage);
      demoPanel.classList.toggle('is-shown', isDemoStage);
    }
    if (joinFinale) {
      joinFinale.classList.toggle('is-shown', isJoinStage);
    }
    if (phaseTag) {
      phaseTag.textContent = isDemoStage
        ? 'Stage 2 · Free Demo Yoga'
        : isAfterStage
          ? 'Stage 3 · After 2 Months'
          : 'Stage 1 · Before';
    }

    beforeCard.classList.toggle('is-shown', !isAfterStage && !isDemoStage);
    afterCard.classList.toggle('is-shown', isAfterStage);

    if (hasTransformFrames) {
      let tIdx = 0;
      if (p < 0.36) {
        tIdx = Math.round((p / 0.36) * (BEFORE_COUNT - 1));
      } else if (p < 0.56) {
        tIdx = BEFORE_COUNT - 1;
      } else {
        const afterLocal = Math.min(1, (p - 0.56) / 0.30);
        tIdx = BEFORE_COUNT + Math.round(afterLocal * (AFTER_COUNT - 1));
      }
      tIdx = Math.min(TRANSFORM_TOTAL - 1, Math.max(0, tIdx));
      if (tIdx !== currentTransformIdx) {
        currentTransformIdx = tIdx;
        drawCover(transformCtx, transformCanvas, transformFrames[currentTransformIdx]);
      }
    }
  }

  // Scroll-linked marquee & parallax
  if (!reducedMotion) {
    const sy = window.scrollY;
    if (marqueeTrack) {
      const shift = (sy * 0.18) % (marqueeTrack.scrollWidth / 2 || 600);
      marqueeTrack.style.transform = `translate3d(-${shift}px, 0, 0)`;
    }
    parallaxEls.forEach((el) => {
      const speed = parseFloat(el.dataset.speed) || 0;
      const r = el.getBoundingClientRect();
      const offset = (r.top - window.innerHeight * 0.5) * speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
  }

  requestAnimationFrame(renderLoop);
}

window.addEventListener('scroll', updateScrollTimeline, { passive: true });
updateScrollTimeline();
requestAnimationFrame(renderLoop);

// Staggered Scroll Reveals
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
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

// Live Founder Yoga Demo Controls
const yogaVideo = $('#founderYogaVideo');
const demoPlayBtn = $('#demoPlayBtn');
const videoHint = $('#videoHint');

if (yogaVideo && demoPlayBtn) {
  yogaVideo.addEventListener('error', () => {
    if (videoHint) videoHint.textContent = ' · Add media/founder_yoga_demo.mp4 to activate video';
  }, true);

  demoPlayBtn.addEventListener('click', () => {
    if (yogaVideo.paused) {
      yogaVideo.play().catch(() => {});
      demoPlayBtn.textContent = root.lang === 'ta' ? 'நிறுத்து' : 'Pause Demo';
    } else {
      yogaVideo.pause();
      demoPlayBtn.textContent = root.lang === 'ta' ? 'வீடியோ இயக்கு' : 'Play Demo';
    }
  });
}

// 4-4-6 Interactive Guided Breathing Coach
const breathCircle = $('#breathCircle');
const breathPhase = $('#breathPhase');
const breathMeta = $('#breathMeta');
const breathToggle = $('#breathToggle');
let breathTimer = null;
let breathRunning = false;

function runBreathCycle() {
  if (!breathRunning) return;
  const steps = [
    { label: 'Inhale', cls: 'is-inhale', sec: 4 },
    { label: 'Hold', cls: 'is-hold', sec: 4 },
    { label: 'Exhale', cls: 'is-exhale', sec: 6 }
  ];
  let idx = 0;
  let rem = steps[0].sec;

  const tick = () => {
    if (!breathRunning) return;
    const step = steps[idx];
    breathCircle.className = `breath-circle ${step.cls}`;
    breathPhase.textContent = `${step.label} · ${rem}s`;
    rem--;
    if (rem < 0) {
      idx = (idx + 1) % steps.length;
      rem = steps[idx].sec;
    }
  };
  tick();
  breathTimer = setInterval(tick, 1000);
}

if (breathToggle) {
  breathToggle.addEventListener('click', () => {
    breathRunning = !breathRunning;
    if (breathRunning) {
      breathToggle.textContent = root.lang === 'ta' ? 'நிறுத்து' : 'Stop Breathing';
      breathMeta.textContent = 'Follow the expanding ring calmly';
      runBreathCycle();
    } else {
      clearInterval(breathTimer);
      breathCircle.className = 'breath-circle';
      breathPhase.textContent = 'Ready';
      breathMeta.textContent = root.lang === 'ta' ? TA.br2 : 'Inhale 4s · Hold 4s · Exhale 6s';
      breathToggle.textContent = root.lang === 'ta' ? TA.brBtn : 'Start Guided Breath';
    }
  });
}

// Structured WhatsApp Form Submission
$('#waForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = $('#userName').value.trim();
  const phone = $('#userPhone').value.trim();
  const group = $('#userGroup').value;
  const program = $('#userProgram').value;
  const batch = $('#userBatch').value;
  const msg = $('#userMsg').value.trim();
  const statusEl = $('#formStatus');

  if (!name || !phone || !msg) {
    statusEl.textContent = 'Please fill in your name, phone, and message.';
    return;
  }

  const formatted = [
    '*Sports & Wellness 360° — New Inquiry*',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Category: ${group}`,
    `Program: ${program}`,
    `Preferred Batch: ${batch}`,
    `Goals/Message: ${msg}`
  ].join('\n');

  statusEl.textContent = 'Opening WhatsApp with your structured inquiry...';
  window.open(`https://wa.me/919443077722?text=${encodeURIComponent(formatted)}`, '_blank', 'noopener');
});

// Ambient Air / Prana Flow Canvas Animation Before Footer
const airCanvas = $('#airCanvas');
if (airCanvas && !reducedMotion) {
  const airCtx = airCanvas.getContext('2d');
  const particles = Array.from({ length: 28 }, (_, i) => ({
    x: (i / 28) * 1.1,
    y: Math.random(),
    r: 1.5 + Math.random() * 2.5,
    speed: 0.0005 + Math.random() * 0.0008,
    drift: Math.random() * Math.PI * 2
  }));

  function resizeAir() {
    airCanvas.width = airCanvas.offsetWidth;
    airCanvas.height = airCanvas.offsetHeight;
  }
  window.addEventListener('resize', resizeAir);
  resizeAir();

  let airTime = 0;
  function drawAir() {
    const w = airCanvas.width;
    const h = airCanvas.height;
    airCtx.clearRect(0, 0, w, h);
    airTime += 0.015;

    // Flowing luminous prana/air ribbons
    for (let wave = 0; wave < 3; wave++) {
      airCtx.beginPath();
      const baseY = h * (0.35 + wave * 0.16);
      for (let x = 0; x <= w; x += 18) {
        const y = baseY + Math.sin(x * 0.005 + airTime + wave * 1.4) * (24 + wave * 8);
        if (x === 0) airCtx.moveTo(x, y);
        else airCtx.lineTo(x, y);
      }
      airCtx.strokeStyle = wave === 1 ? 'rgba(200, 255, 0, 0.14)' : 'rgba(0, 229, 163, 0.16)';
      airCtx.lineWidth = 2;
      airCtx.stroke();
    }

    // Gentle rising breath particles
    particles.forEach((pt) => {
      pt.y -= pt.speed;
      pt.drift += 0.02;
      if (pt.y < -0.05) pt.y = 1.05;
      const px = (pt.x * w + Math.sin(pt.drift) * 22) % w;
      const py = pt.y * h;
      airCtx.beginPath();
      airCtx.arc(px, py, pt.r, 0, Math.PI * 2);
      airCtx.fillStyle = 'rgba(0, 229, 163, 0.32)';
      airCtx.fill();
    });

    requestAnimationFrame(drawAir);
  }
  requestAnimationFrame(drawAir);
}

// Footer Interactive 1-Minute Yoga Pose Activity
const posePills = $$('#posePills .pose-pill');
const poseTip = $('#poseTip');
if (posePills.length && poseTip) {
  posePills.forEach((btn) => {
    btn.addEventListener('click', () => {
      posePills.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      poseTip.textContent = btn.dataset.tip || '';
    });
  });
}
