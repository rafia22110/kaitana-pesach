// =============================================
//  KAITANA PESACH 2026 — Interactive JS
//  Escape Room, Leaderboard, Daily Missions
// =============================================

// ---- STATE ----
const state = {
  myPoints: 190,
  riddleIndex: 1,       // 1-4
  riddlesDone: {},      // { r1: true, r2: true, ... }
  timerSecs: 600,       // 10 minutes
  timerInterval: null,
  escapeComplete: false,
};

// ---- THEME TOGGLE ----
(function () {
  const toggle = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;
  let dark = matchMedia('(prefers-color-scheme:dark)').matches;
  root.setAttribute('data-theme', dark ? 'dark' : 'light');
  if (toggle) {
    toggle.innerHTML = dark ? sunIcon() : moonIcon();
    toggle.addEventListener('click', () => {
      dark = !dark;
      root.setAttribute('data-theme', dark ? 'dark' : 'light');
      toggle.setAttribute('aria-label', 'החלף מצב תצוגה');
      toggle.innerHTML = dark ? sunIcon() : moonIcon();
    });
  }
})();

function sunIcon() {
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
}
function moonIcon() {
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
}

// ---- HEADER SCROLL ----
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) header.classList.add('header--scrolled');
  else header.classList.remove('header--scrolled');
}, { passive: true });

// ---- ESCAPE ROOM TIMER ----
function startEscapeTimer() {
  if (state.timerInterval) return;
  state.timerInterval = setInterval(() => {
    state.timerSecs--;
    const m = Math.floor(state.timerSecs / 60).toString().padStart(2, '0');
    const s = (state.timerSecs % 60).toString().padStart(2, '0');
    const el = document.getElementById('escape-timer-val');
    if (el) el.textContent = `${m}:${s}`;
    if (state.timerSecs <= 0) {
      clearInterval(state.timerInterval);
      if (!state.escapeComplete) showToast('⏱️ הזמן נגמר! נסה שוב');
    }
    // Warning colors
    if (el && state.timerSecs < 120) el.style.color = '#ff7070';
    else if (el && state.timerSecs < 300) el.style.color = '#ffb830';
  }, 1000);
}

// Start timer when escape section comes into view
const escapeSection = document.getElementById('escape');
if (escapeSection) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) startEscapeTimer(); });
  }, { threshold: 0.3 });
  obs.observe(escapeSection);
}

// ---- ANSWER CHECKING — מוֹשְׂבַּת: הלוֹגִיקָה עבְרָה לְ-escape-rooms.js ----
// checkAnswer מוגדר באופן מלא בקובץ escape-rooms.js שנטען לפניכן
function getRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }


// ---- ADD POINTS ----
function addPoints(amount) {
  state.myPoints += amount;
  updateMyPoints();
  showToast(`✅ +${amount} נקודות נוספו!`);
}

function updateMyPoints() {
  const el = document.getElementById('my-points');
  if (el) {
    el.textContent = state.myPoints;
    el.animate([{ transform: 'scale(1.4)', color: 'var(--color-gold)' }, { transform: 'scale(1)', color: '' }], { duration: 400, easing: 'ease-out' });
  }
}

// ---- MISSION MODAL — מוּגְדָּר בְּ-v2.js, כָּאן רַק כִּרְאוּ ----
function submitMissionDone() {
  if (typeof closeMission === 'function') closeMission();
  state.myPoints += 40;
  updateMyPoints();
  if (typeof showToast === 'function') showToast('📩 הַמִּשִּׂימָה נִשְׁלְחָה! +40 נְקֻדּוֹת');
}

// ---- OPENACTIVITY PLACEHOLDER ----
function openActivity(type) {
  const messages = {
    egypt: 'שלב מצרים כבר הושלם! הנקודות שלך נשמרו 🏺',
    burning_bush: 'שלב הסנה הבוער כבר הושלם! כל הכבוד 🔥',
    plagues: 'כניסה לשלב עשרת המכות...',
  };
  showToast(messages[type] || 'פותח שלב...');
  if (type === 'plagues') {
    setTimeout(() => {
      document.getElementById('escape').scrollIntoView({ behavior: 'smooth' });
    }, 800);
  }
}

// ---- CHATBOT PLACEHOLDER ----
function openChatbot() {
  showToast('🎭 בוט פרעה יפתח בקרוב — הישאר מעודכן!');
}

// ---- TOAST — הוֹגְדַּר בְּ-v2.js ----
function showToast(msg) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-msg');
  if (!toast || !msgEl) return;
  msgEl.textContent = msg;
  toast.style.display = 'block';
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => { toast.style.display = 'none'; }, 3500);
}

// ---- COUNTER ANIMATION ----
function animateCounter(el, target, duration = 1200) {
  const start = 0;
  const step = (timestamp) => {
    if (!el._startTime) el._startTime = timestamp;
    const progress = Math.min((timestamp - el._startTime) / duration, 1);
    el.textContent = Math.floor(progress * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

// Animate stats on hero load
window.addEventListener('load', () => {
  const statStudents = document.getElementById('stat-students');
  if (statStudents) animateCounter(statStudents, 24, 1000);
});

// ---- SCROLL REVEAL ----
const revealEls = document.querySelectorAll('.journey-step, .daily-card, .tribe-card');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObserver.observe(el);
});
