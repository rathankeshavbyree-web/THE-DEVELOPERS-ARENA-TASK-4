// Grab the main pieces of the page so we can control animation and behavior.
const introScreen = document.getElementById('introScreen');
const pageShell = document.getElementById('pageShell');
const pageLoader = document.getElementById('pageLoader');
const progressBar = document.getElementById('progressBar');
const backToTop = document.getElementById('backToTop');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const projectModal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const revealElements = document.querySelectorAll('.reveal');
const skillCards = document.querySelectorAll('.skills-grid .skill-card');
const projectCards = document.querySelectorAll('.project-card');

// Project cards and modal content are defined here.
// Add a live link in the `live` field if you want it to appear in the details modal.
// A simple data object for the project cards. Each item has a title, description, feature list, and links.
// You can add a live link in the `live` field when the project is deployed.
const projectData = {
  shophub: {
    title: 'ShopHub - E-Commerce Progressive Web App (PWA)',
    description: 'A fully-featured PWA with offline support, push notifications, installable app experience, responsive design, and shopping cart functionality.',
    features: ['Offline support and installable app experience', 'Push notifications and seamless browsing', 'Responsive product grid and checkout flow', 'Modern PWA performance and accessibility'],
    link: 'https://github.com/rathankeshavbyree-web/ELITE-TECH-INTERN-TASK3-PWA-E-COMMERCE.git'
  },
  sreduTech: {
    title: 'SR EDUTECH',
    description: 'An online learning platform designed to provide structured educational content with clean UI and accessibility.',
    features: ['Clean onboarding and accessible content layout', 'Course sections with modern card presentation', 'Responsive learning platform design', 'Focused student experience for easy navigation'],
    link: 'https://github.com/rathankeshavbyree-web/ELITE-TECH-TASK-4-SR-EDUTECH.git'
  },
  netflixClone: {
    title: 'NETFLIX UI CLONE',
    description: 'A premium streaming UI clone with cinematic design, animations, and interactive movie carousels.',
    features: ['Cinematic homepage layout with dark theme styling', 'Interactive movie carousels and hover effects', 'Responsive streaming UI for desktop and mobile', 'Premium visual polish and user-first browsing experience'],
    link: 'https://github.com/rathankeshavbyree-web/ALFIDO-TECH-TASK-4.git',
    live: '' // Add your live project URL here when ready
  }
};

// Hide the intro screen after a timeout or when the user scrolls.
// Then show the main page content smoothly.
function hideIntro() {
  if (introScreen && !introScreen.classList.contains('hidden')) {
    introScreen.classList.add('hidden');
    setTimeout(() => {
      introScreen.style.display = 'none';
      initPage();
    }, 700);
  }
}

// Show the project details modal when a project tile is clicked.
// This inserts the project text and links into the modal body.
function displayModal(id) {
  const project = projectData[id];
  if (!project) return;
  const liveLink = project.live ? `<a class="btn btn-secondary" href="${project.live}" target="_blank" rel="noreferrer">Live Demo</a>` : '';
  modalBody.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <h4>About this project</h4>
    <ul>${project.features.map(item => `<li>${item}</li>`).join('')}</ul>
    <div class="modal-links">
      ${liveLink}
      <a class="btn btn-secondary" href="${project.link}" target="_blank" rel="noreferrer">View GitHub</a>
    </div>
  `;
  projectModal.classList.add('open');
  projectModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
}

function updateProgressBar() {
  const scroll = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const progress = height > 0 ? (scroll / height) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}

function updateActiveLink() {
  const sections = document.querySelectorAll('main section, .page-hero');
  const scrollPos = window.scrollY + 120;
  sections.forEach(section => {
    const id = section.id || section.parentElement.id;
    const navLink = document.querySelector(`.nav-links a[href*="${id}"]`);
    if (!navLink) return;
    if (section.offsetTop <= scrollPos && section.offsetTop + section.offsetHeight > scrollPos) {
      document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
      navLink.classList.add('active');
    }
  });
}

function handleReveal() {
  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
  animateSkillBars();
}

function animateSkillBars() {
  skillCards.forEach(card => {
    const bar = card.querySelector('.skill-bar span');
    const widthValue = bar?.dataset.width;
    if (!bar || !widthValue) return;
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < window.innerHeight - 80) {
      bar.style.width = widthValue;
    }
  });
}

function handleBackToTop() {
  if (!backToTop) return;
  if (window.scrollY > 420) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Handle the contact form submit button.
// We validate the fields, and if they are okay we open the user's email client.
function handleFormSubmit(event) {
  if (!contactForm) return;
  event.preventDefault();
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = 'Please fill in all required fields.';
    formMessage.style.color = '#ff7a7a';
    return;
  }

  if (!validateEmail(email)) {
    formMessage.textContent = 'Please enter a valid email address.';
    formMessage.style.color = '#ff7a7a';
    return;
  }

  const mailto = `mailto:RATHANKESHAVBYREE@GMAIL.COM?subject=${encodeURIComponent(`Message from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
  formMessage.textContent = 'Opening your email client to send the message...';
  formMessage.style.color = '#7dffdd';
  window.location.href = mailto;
  contactForm.reset();
}

function handleNavToggle() {
  if (!navLinks) return;
  navLinks.classList.toggle('open');
}

function initIntro() {
  if (!introScreen) return;
  let introTimeout = setTimeout(hideIntro, 3800);
  window.addEventListener('scroll', () => {
    if (introScreen && !introScreen.classList.contains('hidden')) {
      hideIntro();
      clearTimeout(introTimeout);
    }
  }, { once: true });
}

function initPage() {
  document.body.classList.remove('no-scroll');
  pageShell.classList.add('ready');
  pageLoader.style.display = 'none';
  handleReveal();
  updateProgressBar();
  updateActiveLink();
}

window.addEventListener('load', () => {
  if (pageLoader) {
    pageLoader.style.display = 'none';
  }
  setTimeout(() => {
    if (!introScreen || introScreen.classList.contains('hidden')) {
      initPage();
    } else {
      initIntro();
    }
  }, 500);
});

window.addEventListener('scroll', () => {
  updateProgressBar();
  handleReveal();
  handleBackToTop();
  updateActiveLink();
});

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

if (navToggle) {
  navToggle.addEventListener('click', handleNavToggle);
}

if (projectCards.length) {
  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      displayModal(card.dataset.project);
    });
  });
}

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (projectModal) {
  projectModal.addEventListener('click', event => {
    if (event.target === projectModal) closeModal();
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', handleFormSubmit);
}

const typedText = document.querySelector('.intro-caption');
if (typedText) {
  const words = typedText.textContent.split(' | ');
  typedText.textContent = '';
  let index = 0;
  let char = 0;
  let isDeleting = false;
  const typeSpeed = 70;
  const deleteSpeed = 35;

  function type() {
    const current = words[index];
    if (!isDeleting) {
      typedText.textContent = current.substring(0, char + 1);
      char++;
      if (char === current.length) {
        isDeleting = true;
        setTimeout(type, 1600);
        return;
      }
      setTimeout(type, typeSpeed);
    } else {
      typedText.textContent = current.substring(0, char - 1);
      char--;
      if (char === 0) {
        isDeleting = false;
        index = (index + 1) % words.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, deleteSpeed);
    }
  }
  type();
}

const initialReveal = document.querySelectorAll('.reveal');
if (initialReveal.length) {
  initialReveal.forEach(el => {
    el.style.willChange = 'opacity, transform';
  });
}
