// تبديل الوضع الليلي
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? 'Light Mode' : 'Dark Mode';
});

// تبديل اللغة
const langToggle = document.getElementById('lang-toggle');
langToggle.addEventListener('click', () => {
  const currentLang = langToggle.textContent;
  if (currentLang === 'العربية') {
    setLanguage('ar');
    langToggle.textContent = 'English';
  } else {
    setLanguage('en');
    langToggle.textContent = 'العربية';
  }
});

function setLanguage(lang) {
  const translations = {
    en: {
      home: "Home",
      portfolio: "Portfolio",
      contact: "Contact",
      welcome: "Welcome to ELYOVII - Graphic Designer",
      portfolioSection: "My Work",
      contactSection: "Get in Touch",
      name: "Your Name",
      email: "Your Email",
      message: "Your Message",
      send: "Send Message"
    },
    ar: {
      home: "الرئيسية",
      portfolio: "الأعمال",
      contact: "اتصل بي",
      welcome: "مرحبًا بك في ELYOVII - مصمم جرافيك",
      portfolioSection: "أعمالي",
      contactSection: "تواصل معي",
      name: "اسمك",
      email: "بريدك الإلكتروني",
      message: "رسالتك",
      send: "إرسال"
    }
  };

  const t = translations[lang];

  document.querySelector('nav ul li:nth-child(1) a').textContent = t.home;
  document.querySelector('nav ul li:nth-child(2) a').textContent = t.portfolio;
  document.querySelector('nav ul li:nth-child(3) a').textContent = t.contact;
  document.getElementById('home-title').textContent = t.welcome;
  document.getElementById('portfolio-title').textContent = t.portfolioSection;
  document.getElementById('contact-title').textContent = t.contactSection;
  document.getElementById('name').placeholder = t.name;
  document.getElementById('email').placeholder = t.email;
  document.getElementById('message').placeholder = t.message;
  document.getElementById('send-button').textContent = t.send;
}

// زر العودة لأعلى الصفحة
const toTopBtn = document.getElementById('to-top');
window.onscroll = function () {
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    toTopBtn.style.display = "block";
  } else {
    toTopBtn.style.display = "none";
  }
};

toTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});