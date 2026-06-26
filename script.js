const translations = {
  zh: {
    brand: "黃詠翰",
    navAbout: "關於",
    navJourney: "旅程",
    navContact: "聯絡",
    heroEyebrow: "TMU Dentistry Freshman / Athlete / Music Listener",
    heroTitle: "黃詠翰",
    heroSubtitle: "今年升上北醫牙醫系，帶著球場節奏、音樂靈感與一點神秘魔法，準備把每一天都練成漂亮的作品。",
    heroCta: "聯絡我",
    heroSecondary: "探索故事",
    toeicLabel: "多益",
    medalLabel: "化奧",
    bronze: "銅獎",
    interest1: "打籃球",
    interest2: "打排球",
    interest3: "聽音樂",
    interest4: "出國旅遊",
    interest5: "牙醫學探索",
    interest6: "魔法式筆記",
    aboutEyebrow: "About Me",
    aboutTitle: "把自律練成光，把好奇心磨成刃。",
    profileTitle: "個人摘要",
    profileText: "黃詠翰是一位剛升上台北醫學大學牙醫系的新鮮人。平常在籃球場與排球場切換節奏，也喜歡在通勤時整理歌單、把旅行觀察寫成短筆記。",
    spellTitle: "今日咒語",
    spellText: "「精準、耐心、亮一點。」",
    statToeic: "TOEIC Score",
    statOlympiad: "Chemistry Olympiad",
    statSchool: "Next Chapter",
    bronzeMedal: "Bronze Medal",
    schoolValue: "北醫牙醫系",
    journeyEyebrow: "Animated Data",
    journeyTitle: "黃詠翰的魔法履歷",
    timelineOneTitle: "化學奧林匹亞銅獎",
    timelineOneText: "用實驗精神訓練邏輯，學會在壓力下穩定拆解問題。",
    timelineTwoTitle: "多益滿分 990",
    timelineTwoText: "把英文當成世界地圖的鑰匙，旅行、閱讀與學習都更自由。",
    timelineThreeTitle: "升上北醫牙醫系",
    timelineThreeText: "準備結合科學、人文與手感，走向專業醫療學習之路。",
    skillsEyebrow: "Highlights",
    skillsTitle: "不只會讀書，也會把生活過得有節奏。",
    skillBasketball: "籃球節奏",
    skillBasketballText: "擅長觀察場上空間，喜歡傳出讓隊友舒服出手的一球。",
    skillVolley: "排球默契",
    skillVolleyText: "享受團隊接發與補位，覺得每一次救球都像小型奇蹟。",
    skillMusic: "音樂收藏",
    skillMusicText: "從獨立樂團到電影配樂都聽，會替不同心情做專屬歌單。",
    skillTravel: "出國旅遊",
    skillTravelText: "喜歡觀察城市街角與博物館，把靈感帶回日常筆記。",
    contactEyebrow: "Contact",
    contactTitle: "想一起討論球賽、音樂或大學生活？",
    contactText: "這是一份使用假資料完成的電子名片範例，可再替換成真實社群連結、作品集或個人照片。",
    phoneLabel: "電話",
    schoolLabel: "學校",
    schoolFull: "台北醫學大學 牙醫系",
    footerText: "© 2026 黃詠翰。此頁為虛擬資料電子名片範例。"
  },
  en: {
    brand: "Yong-Han Huang",
    navAbout: "About",
    navJourney: "Journey",
    navContact: "Contact",
    heroEyebrow: "TMU Dentistry Freshman / Athlete / Music Listener",
    heroTitle: "Yong-Han Huang",
    heroSubtitle: "A new dentistry student at Taipei Medical University, blending court rhythm, music, travel notes, and a little cinematic magic into everyday momentum.",
    heroCta: "Contact Me",
    heroSecondary: "Explore Story",
    toeicLabel: "TOEIC",
    medalLabel: "Chem Olympiad",
    bronze: "Bronze",
    interest1: "Basketball",
    interest2: "Volleyball",
    interest3: "Music",
    interest4: "Travel",
    interest5: "Dental Science",
    interest6: "Spell Notes",
    aboutEyebrow: "About Me",
    aboutTitle: "Turning discipline into light and curiosity into precision.",
    profileTitle: "Profile",
    profileText: "Yong-Han Huang is a fictional freshman entering the School of Dentistry at Taipei Medical University. He switches between basketball and volleyball, curates playlists, and turns travel observations into compact notes.",
    spellTitle: "Today's Spell",
    spellText: "\"Precision, patience, shine brighter.\"",
    statToeic: "TOEIC Score",
    statOlympiad: "Chemistry Olympiad",
    statSchool: "Next Chapter",
    bronzeMedal: "Bronze Medal",
    schoolValue: "TMU Dentistry",
    journeyEyebrow: "Animated Data",
    journeyTitle: "A Magical Profile Timeline",
    timelineOneTitle: "Chemistry Olympiad Bronze",
    timelineOneText: "Built analytical thinking through experiments and learned to stay calm under pressure.",
    timelineTwoTitle: "TOEIC Perfect Score 990",
    timelineTwoText: "Uses English as a key to travel, reading, and a wider learning map.",
    timelineThreeTitle: "Entering TMU Dentistry",
    timelineThreeText: "Ready to combine science, empathy, and steady hands in medical training.",
    skillsEyebrow: "Highlights",
    skillsTitle: "More than study notes: a life with rhythm.",
    skillBasketball: "Basketball Rhythm",
    skillBasketballText: "Reads space on the court and loves making passes that create easy shots.",
    skillVolley: "Volleyball Chemistry",
    skillVolleyText: "Enjoys team coverage, quick reactions, and the small miracle of every save.",
    skillMusic: "Music Library",
    skillMusicText: "Listens from indie bands to film scores and builds playlists for every mood.",
    skillTravel: "Travel Notes",
    skillTravelText: "Finds ideas in city corners and museums, then brings them back into daily notes.",
    contactEyebrow: "Contact",
    contactTitle: "Want to talk sports, music, or university life?",
    contactText: "This is a fictional single-page electronic card. Replace the placeholders with real social links, portfolio items, or portraits later.",
    phoneLabel: "Phone",
    schoolLabel: "School",
    schoolFull: "Taipei Medical University, Dentistry",
    footerText: "© 2026 Yong-Han Huang. Fictional personal card demo."
  }
};

const root = document.documentElement;
const body = document.body;
const languageToggle = document.querySelector("#languageToggle");
const themeToggle = document.querySelector("#themeToggle");
let currentLang = "zh";

function animateTextSwap(callback) {
  const targets = document.querySelectorAll("[data-i18n]");
  if (window.gsap) {
    gsap.to(targets, {
      opacity: 0,
      y: -8,
      duration: 0.16,
      stagger: 0.006,
      onComplete: () => {
        callback();
        gsap.to(targets, { opacity: 1, y: 0, duration: 0.28, stagger: 0.006, ease: "power2.out" });
      }
    });
    return;
  }

  callback();
}

function applyLanguage(lang) {
  const dictionary = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  languageToggle.textContent = lang === "zh" ? "EN" : "中";
}

languageToggle.addEventListener("click", () => {
  currentLang = currentLang === "zh" ? "en" : "zh";
  animateTextSwap(() => applyLanguage(currentLang));
  castBurst(window.innerWidth - 80, 82);
});

themeToggle.addEventListener("click", () => {
  const nextTheme = body.dataset.theme === "dark" ? "light" : "dark";
  body.dataset.theme = nextTheme;
  localStorage.setItem("theme", nextTheme);
  castBurst(window.innerWidth - 34, 82);
});

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  body.dataset.theme = savedTheme;
}

applyLanguage(currentLang);

function initGsap() {
  if (!window.gsap) return;

  gsap.from(".site-header", { y: -80, opacity: 0, duration: 0.8, ease: "power3.out" });
  gsap.from(".hero-copy > *", { y: 34, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.2 });
  gsap.from(".hero-visual", { scale: 0.82, rotateY: -14, opacity: 0, duration: 1.1, ease: "expo.out", delay: 0.25 });
  gsap.to(".floating-card", { y: -18, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.25 });

  const revealTargets = document.querySelectorAll(".glass-panel, .stat-card, .timeline-item, .skill-card, .contact-card");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      gsap.fromTo(entry.target, {
        opacity: 0,
        y: 42,
        scale: 0.96
      }, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.75,
        ease: "power2.out"
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18 });

  revealTargets.forEach((target) => {
    target.style.opacity = "0";
    observer.observe(target);
  });
}

window.addEventListener("load", initGsap);

function castBurst(x, y) {
  for (let i = 0; i < 12; i += 1) {
    const burst = document.createElement("span");
    burst.className = "spell-burst";
    burst.style.left = `${x}px`;
    burst.style.top = `${y}px`;
    document.body.appendChild(burst);

    const angle = (Math.PI * 2 * i) / 12;
    const distance = 48 + Math.random() * 46;

    if (window.gsap) {
      gsap.to(burst, {
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        opacity: 0,
        scale: 0,
        duration: 0.75,
        ease: "power2.out",
        onComplete: () => burst.remove()
      });
    } else {
      burst.remove();
    }
  }
}

document.addEventListener("pointerdown", (event) => {
  castBurst(event.clientX, event.clientY);
});

const canvas = document.querySelector("#magicCanvas");
const ctx = canvas.getContext("2d");
let particles = [];
let pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(130, Math.floor((window.innerWidth * window.innerHeight) / 9000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    size: 0.8 + Math.random() * 2.4,
    hue: Math.random() > 0.5 ? 45 : 205,
    alpha: 0.22 + Math.random() * 0.55
  }));
}

function drawMagic() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles.forEach((particle, index) => {
    const dx = pointer.x - particle.x;
    const dy = pointer.y - particle.y;
    const distance = Math.hypot(dx, dy);

    if (distance < 180) {
      particle.x -= dx * 0.0018;
      particle.y -= dy * 0.0018;
    }

    particle.x += particle.vx;
    particle.y += particle.vy;

    if (particle.x < -20) particle.x = window.innerWidth + 20;
    if (particle.x > window.innerWidth + 20) particle.x = -20;
    if (particle.y < -20) particle.y = window.innerHeight + 20;
    if (particle.y > window.innerHeight + 20) particle.y = -20;

    ctx.beginPath();
    ctx.fillStyle = `hsla(${particle.hue}, 100%, 70%, ${particle.alpha})`;
    ctx.shadowColor = `hsla(${particle.hue}, 100%, 70%, 0.9)`;
    ctx.shadowBlur = 18;
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fill();

    for (let j = index + 1; j < particles.length; j += 1) {
      const other = particles[j];
      const lineDistance = Math.hypot(particle.x - other.x, particle.y - other.y);
      if (lineDistance < 92) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(247, 200, 106, ${0.1 * (1 - lineDistance / 92)})`;
        ctx.lineWidth = 1;
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
      }
    }
  });

  ctx.shadowBlur = 0;
  requestAnimationFrame(drawMagic);
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("pointermove", (event) => {
  pointer = { x: event.clientX, y: event.clientY };
});

resizeCanvas();
drawMagic();
