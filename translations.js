const translations = {
  en: {
    'nav-about': 'ABOUT',
    'nav-skills': 'SKILLS',
    'nav-statement': 'STATEMENT',
    'nav-portfolio': 'PORTFOLIO',
    'nav-poem': 'POEM',
    'nav-resume': 'RÉSUMÉ',
    'nav-contact': 'CONTACT',
    'nav-hire': 'HIRE ME',
    'about-story': 'My Story',
    'about-title': 'A Different Brain.<br/>A Distinct Voice.',
    'skills-label': 'Competencies',
    'skills-title': 'Skills & Expertise',
    'portfolio-label': 'Portfolio',
    'portfolio-title': 'Selected Works',
    'contact-label': 'Let\'s Connect',
    'contact-title': 'Get in Touch',
    'footer-credit': '© 2026 Bianca Hilario. All rights reserved.'
  },
  es: {
    'nav-about': 'ACERCA DE',
    'nav-skills': 'HABILIDADES',
    'nav-statement': 'DECLARACIÓN',
    'nav-portfolio': 'PORTAFOLIO',
    'nav-poem': 'POEMA',
    'nav-resume': 'CURRÍCULUM',
    'nav-contact': 'CONTACTO',
    'nav-hire': 'CONTRATARME',
    'about-story': 'Mi Historia',
    'about-title': 'Un Cerebro Diferente.<br/>Una Voz Distinta.',
    'skills-label': 'Competencias',
    'skills-title': 'Habilidades y Experiencia',
    'portfolio-label': 'Portafolio',
    'portfolio-title': 'Trabajos Seleccionados',
    'contact-label': 'Conectemos',
    'contact-title': 'Ponte en Contacto',
    'footer-credit': '© 2026 Bianca Hilario. Todos los derechos reservados.'
  },
  fr: {
    'nav-about': 'À PROPOS',
    'nav-skills': 'COMPÉTENCES',
    'nav-statement': 'DÉCLARATION',
    'nav-portfolio': 'PORTFOLIO',
    'nav-poem': 'POÈME',
    'nav-resume': 'CURRICULUM VITAE',
    'nav-contact': 'CONTACT',
    'nav-hire': 'M\'EMBAUCHER',
    'about-story': 'Mon Histoire',
    'about-title': 'Un Cerveau Différent.<br/>Une Voix Distincte.',
    'skills-label': 'Compétences',
    'skills-title': 'Compétences et Expertise',
    'portfolio-label': 'Portfolio',
    'portfolio-title': 'Travaux Sélectionnés',
    'contact-label': 'Restons en Contact',
    'contact-title': 'Contactez-moi',
    'footer-credit': '© 2026 Bianca Hilario. Tous droits réservés.'
  }
};

function setLanguage(lang) {
  localStorage.setItem('selectedLanguage', lang);
  document.documentElement.lang = lang;
  
  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      if (el.tagName === 'BUTTON' || el.tagName === 'A') {
        el.textContent = translations[lang][key];
      } else {
        el.innerHTML = translations[lang][key];
      }
    }
  });
  
  // Update active lang button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('active');
    }
  });
}

function initLanguage() {
  const savedLang = localStorage.getItem('selectedLanguage') || 'en';
  
  // Add event listeners to language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLanguage(btn.getAttribute('data-lang'));
    });
  });
  
  setLanguage(savedLang);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLanguage);
} else {
  initLanguage();
}
