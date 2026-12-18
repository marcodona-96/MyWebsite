const translations = {
  it: {
    skip: 'Vai al contenuto',
    tagline: 'Engineer • Musician • Problem solver',
    openMenu: 'Apri menu',
    'nav.home': 'Home',
    'nav.about': 'Chi sono',
    'nav.projects': 'Progetti',
    'nav.contact': 'Contatti',
    languageLabel: 'Lingua',
    'hero.greeting': 'Ciao — io sono',
    'hero.description': 'Ingegnere quando serve, appassionato di tecnologia e musica quando posso.',
    'hero.button': 'Vedi i progetti',
    'hero.imageAlt': 'Foto di Marco',
    'about.title': 'Chi sono',
    'about.paragraph1': "Sono nato il 14 agosto 1996 in provincia di Venezia, pesavo 2,45 kg e sembravo un cinesino (a volte mi viene il dubbio di essere stato adottato). Appassionato di tecnologia sin da bambino, passavo i pomeriggi a sfogliare l'enciclopedia dei nonni e disegnare motori (per il resto ero un bambino normale, giuro).",
    'about.paragraph2': "Seguendo l'innata indole nerd, ho frequentato l'istituto tecnico industriale Francesco Severi (Padova) con indirizzo Automazione. Lì ho scoperto l'affascinante mondo dei controlli automatici e ho scoperto che studiare può anche non essere una tortura (grazie prof. Pollero). In quegli anni (tra un flash di ROM del cellulare e l'altro) ho iniziato a dilettarmi con la produzione di musica elettronica, hobby che mi accompagna ancora adesso. Terminate le superiori ho deciso di proseguire gli studi presso l'Università degli Studi di Padova, iniziando con Ingegneria dell'Informazione per poi specializzarmi in Ingegneria dell'Automazione.",
    'about.paragraph3': 'Dopo la laurea (2023) ho iniziato subito a lavorare in Leonardo come Software Engineer Consultant. In quell’esperienza ho imparato le basi della programmazione in C/C++, del design di interfacce utente con Qt e dello sviluppo in ambiente Linux. Tuttavia, ho capito presto che la programmazione pura non era la mia strada, e ho quindi deciso di tornare alla mia amata teoria del controllo in Whirlpool (ora Beko Europe), dove ricopro il ruolo di R&D Electrical Engineer con specializzazione in controlli automatici.',
    'skills.control': 'Controlli automatici',
    'skills.machineLearning': 'Apprendimento automatico',
    'skills.acoustics': 'Acustica e audio',
    'projects.title': 'Progetti',
    'project.music.alt': 'Logo M.K.D. Music',
    'project.music.description': 'Un progetto musicale con un amico: la colonna sonora perfetta per visitare il mio sito :)',
    'project.music.link': 'Ascolta su Spotify',
    'project.bookshelf.alt': 'Logo MyBookshelf',
    'project.bookshelf.description': 'Un progetto per organizzare e tenere traccia della propria libreria personale.',
    'project.bookshelf.link': 'Vedi il repository su GitHub',
    'contact.title': 'Contatti',
    'contact.name': 'Nome',
    'contact.email': 'Email',
    'contact.message': 'Messaggio',
    'contact.submit': 'Invia',
    footer: 'Realizzato con ♥',
    'page.description': 'Il portfolio personale di Marco Donà: ingegneria, musica e progetti.',
    'status.sending': 'Invio in corso...',
    'status.success': 'Grazie! Messaggio inviato.',
    'status.error': 'Non è stato possibile inviare il messaggio. Riprova o scrivi a donamarco15@gmail.com.',
    'status.timeout': 'Il servizio non ha risposto in tempo: non è possibile confermare l’invio. Controlla prima di riprovare o scrivi a donamarco15@gmail.com.',
  },
  en: {
    skip: 'Skip to content',
    tagline: 'Engineer • Musician • Problem solver',
    openMenu: 'Open menu',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    languageLabel: 'Language',
    'hero.greeting': "Hi — I'm",
    'hero.description': 'An engineer by trade, passionate about technology and music whenever I can be.',
    'hero.button': 'See my projects',
    'hero.imageAlt': 'Photo of Marco',
    'about.title': 'About me',
    'about.paragraph1': 'I was born on August 14, 1996, near Venice. I weighed 2.45 kg and apparently looked a little Chinese (sometimes I wonder if I was adopted). A technology enthusiast from an early age, I spent my afternoons browsing my grandparents’ encyclopedias and drawing engines (otherwise I was a perfectly normal kid, I swear).',
    'about.paragraph2': 'Following my natural nerdy inclinations, I attended Francesco Severi Technical Institute in Padua, specializing in Automation. There I discovered the fascinating world of control systems, and learned that studying does not always have to be torture (thanks, Professor Pollero). During those years, between flashing my phone’s ROM, I started experimenting with electronic music production—a hobby I still enjoy today. After high school, I continued my studies at the University of Padua, first studying Information Engineering and then specializing in Automation Engineering.',
    'about.paragraph3': 'After graduating in 2023, I started working at Leonardo as a Software Engineer Consultant. There I learned the basics of C/C++ programming, user interface design with Qt, and Linux development. I soon realized, however, that pure software development was not for me, so I returned to my beloved control theory at Whirlpool (now Beko Europe), where I work as an R&D Electrical Engineer specializing in automatic control systems.',
    'skills.control': 'Control systems',
    'skills.machineLearning': 'Machine learning',
    'skills.acoustics': 'Acoustics & sound',
    'projects.title': 'Projects',
    'project.music.alt': 'M.K.D. Music logo',
    'project.music.description': 'A music project with a friend—the perfect soundtrack while browsing my website :)',
    'project.music.link': 'Listen on Spotify',
    'project.bookshelf.alt': 'MyBookshelf logo',
    'project.bookshelf.description': 'A project to organize and keep track of your personal bookshelf.',
    'project.bookshelf.link': 'View the GitHub repository',
    'contact.title': 'Contact',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.submit': 'Send message',
    footer: 'Built with ♥',
    'page.description': 'Marco Donà’s personal portfolio: engineering, music, and projects.',
    'status.sending': 'Sending...',
    'status.success': 'Thank you! Your message has been sent.',
    'status.error': 'Your message could not be sent. Please try again or email donamarco15@gmail.com.',
    'status.timeout': 'The service did not respond in time, so delivery could not be confirmed. Check before retrying or email donamarco15@gmail.com.',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  const languageSelect = document.getElementById('language-select');
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const submitButton = form.querySelector('button[type="submit"]');
  let statusKey = '';

  const setStatus = (key) => {
    statusKey = key;
    status.textContent = translations[languageSelect.value][key] || '';
  };

  const setLanguage = (language) => {
    const dictionary = translations[language];
    document.documentElement.lang = language;

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const translation = dictionary[element.dataset.i18n];
      if (translation) element.textContent = translation;
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
      const translation = dictionary[element.dataset.i18nAlt];
      if (translation) element.alt = translation;
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
      const translation = dictionary[element.dataset.i18nAriaLabel];
      if (translation) element.setAttribute('aria-label', translation);
    });

    document.getElementById('page-description').content = dictionary['page.description'];
    if (statusKey) setStatus(statusKey);
  };

  languageSelect.addEventListener('change', () => setLanguage(languageSelect.value));

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setStatus('status.sending');
    submitButton.disabled = true;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());
      payload._subject = 'New message from Marco Donà’s portfolio';
      payload._url = window.location.origin + window.location.pathname;

      const response = await fetch('https://formsubmit.co/ajax/donamarco15@gmail.com', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const result = await response.json();
      if (!response.ok || (result.success !== 'true' && result.success !== true)) {
        throw new Error(result.message || 'Message submission failed');
      }

      form.reset();
      setStatus('status.success');
    } catch (error) {
      console.error('Contact form submission failed:', error);
      setStatus(controller.signal.aborted ? 'status.timeout' : 'status.error');
    } finally {
      clearTimeout(timeout);
      submitButton.disabled = false;
    }
  });
});
