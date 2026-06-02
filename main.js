const htmlElement = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#primary-menu');
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const projectsContainer = document.querySelector('.projects-container');
const projectDetail = document.querySelector('#project-detail');

const projects = [
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    description:
      'A polished responsive portfolio with theme switching, dynamic project content, and a contact workflow.',
    imageUrl: 'images/project-place.jpg',
    tags: ['HTML', 'CSS', 'JavaScript'],
    timeline: 'Portfolio Website',
    role: 'Front-End Developer',
    overview:
      'A professional personal website designed to introduce skills, show selected work, and make it easy for clients or recruiters to get in touch.',
    highlights: [
      'Responsive layout for mobile, tablet, and desktop',
      'Dark and light theme switcher with saved preference',
      'Project cards rendered from JavaScript data',
    ],
    liveUrl: '#home',
    codeUrl: '#',
  },
  {
    id: 'task-dashboard',
    title: 'Task Dashboard',
    description:
      'A focused productivity interface concept for adding, tracking, and organizing daily tasks in the browser.',
    imageUrl: 'images/project-place.jpg',
    tags: ['UI Design', 'LocalStorage', 'JavaScript'],
    timeline: 'Web App Concept',
    role: 'UI Developer',
    overview:
      'A clean dashboard concept for managing everyday tasks with fast controls, clear task states, and a layout made for repeated use.',
    highlights: [
      'Task cards with priority and completion states',
      'LocalStorage-ready structure for saving user data',
      'Simple interface patterns that can scale into a full app',
    ],
    liveUrl: '#projects',
    codeUrl: '#',
  },
  {
    id: 'business-landing',
    title: 'Business Landing Page',
    description:
      'A clean, mobile-first website layout designed for small businesses that need clear services and contact paths.',
    imageUrl: 'images/project-place.jpg',
    tags: ['Responsive', 'Forms', 'CSS'],
    timeline: 'Small Business Site',
    role: 'Web Designer and Developer',
    overview:
      'A conversion-focused page structure for local businesses, with service sections, proof points, and a clear contact flow.',
    highlights: [
      'Mobile-first page sections for easy scanning',
      'Reusable service cards and call-to-action blocks',
      'Accessible contact form styling and focus states',
    ],
    liveUrl: '#contact',
    codeUrl: '#',
  },
  {
    id: 'restaurant-site',
    title: 'Restaurant Website',
    description:
      'A modern restaurant homepage concept with menu highlights, reservation prompts, and location details.',
    imageUrl: 'images/project-place.jpg',
    tags: ['HTML', 'CSS Grid', 'Responsive'],
    timeline: 'Client Website Concept',
    role: 'Front-End Developer',
    overview:
      'A visually organized restaurant website concept that helps visitors browse featured dishes, check opening details, and start a reservation.',
    highlights: [
      'Menu preview cards with pricing and categories',
      'Strong hero area built around the restaurant offer',
      'Contact and location sections designed for quick decisions',
    ],
    liveUrl: '#projects',
    codeUrl: '#',
  },
  {
    id: 'weather-app',
    title: 'Weather App UI',
    description:
      'A compact weather interface concept for showing current conditions, daily forecast, and city search.',
    imageUrl: 'images/project-place.jpg',
    tags: ['JavaScript', 'API Ready', 'UI'],
    timeline: 'JavaScript App Concept',
    role: 'Interface Developer',
    overview:
      'A weather app interface prepared for API integration, with a simple city search flow and forecast cards that stay readable on small screens.',
    highlights: [
      'Search-first layout for finding city weather',
      'Forecast cards for current and upcoming conditions',
      'Component structure ready for real weather API data',
    ],
    liveUrl: '#projects',
    codeUrl: '#',
  },
  {
    id: 'agency-homepage',
    title: 'Agency Homepage',
    description:
      'A professional agency-style homepage with service cards, portfolio highlights, and a contact CTA.',
    imageUrl: 'images/project-place.jpg',
    tags: ['Landing Page', 'CSS', 'UX'],
    timeline: 'Marketing Website',
    role: 'Front-End Developer',
    overview:
      'A polished agency homepage layout made to present services, build trust, and move visitors toward a project inquiry.',
    highlights: [
      'Clear service positioning and section hierarchy',
      'Portfolio highlight area for recent work',
      'Responsive CTA blocks for lead generation',
    ],
    liveUrl: '#contact',
    codeUrl: '#',
  },
];

const applyTheme = (theme) => {
  htmlElement.setAttribute('data-theme', theme);

  if (themeToggle) {
    themeToggle.checked = theme === 'dark';
  }
};

const renderProjects = () => {
  if (!projectsContainer) return;

  projectsContainer.innerHTML = projects
    .map((project, index) => {
      const isSelected = index === 0;

      return `
        <article class="project-card ${isSelected ? 'is-selected' : ''}" tabindex="0" role="button" aria-pressed="${isSelected}" data-project-id="${project.id}">
          <img src="${project.imageUrl}" alt="Screenshot preview for ${project.title}">
          <div class="project-info">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tags">
              ${project.tags.map((tag) => `<span>${tag}</span>`).join('')}
            </div>
          </div>
          <div class="project-links">
            <a href="${project.liveUrl}">Live Demo</a>
            <a href="${project.codeUrl}" target="_blank" rel="noopener noreferrer">View Code</a>
          </div>
        </article>
      `;
    })
    .join('');

  renderProjectDetail(projects[0]);
};

const renderProjectDetail = (project) => {
  if (!projectDetail || !project) return;

  projectDetail.innerHTML = `
    <div class="project-detail-copy">
      <p class="section-kicker">Project Details</p>
      <h3>${project.title}</h3>
      <p>${project.overview}</p>
      <div class="project-meta">
        <span><strong>Type</strong>${project.timeline}</span>
        <span><strong>Role</strong>${project.role}</span>
      </div>
    </div>
    <div class="project-detail-list">
      <h4>What it includes</h4>
      <ul>
        ${project.highlights.map((highlight) => `<li>${highlight}</li>`).join('')}
      </ul>
    </div>
  `;
};

const selectProject = (projectId) => {
  const selectedProject = projects.find((project) => project.id === projectId);
  renderProjectDetail(selectedProject);

  projectsContainer.querySelectorAll('.project-card').forEach((card) => {
    const isSelected = card.dataset.projectId === projectId;
    card.classList.toggle('is-selected', isSelected);
    card.setAttribute('aria-pressed', String(isSelected));
  });
};

const setupProjectCards = () => {
  if (!projectsContainer) return;

  projectsContainer.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (link) return;

    const card = event.target.closest('.project-card');
    if (!card) return;

    selectProject(card.dataset.projectId);
  });

  projectsContainer.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;

    const card = event.target.closest('.project-card');
    if (!card) return;

    event.preventDefault();
    selectProject(card.dataset.projectId);
  });
};

const showFormStatus = (message, type) => {
  if (!formStatus) return;

  formStatus.textContent = message;
  formStatus.className = type;
};

const setupThemeToggle = () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  applyTheme(savedTheme);

  if (!themeToggle) return;

  themeToggle.addEventListener('change', () => {
    const newTheme = themeToggle.checked ? 'dark' : 'light';
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  });
};

const setupMobileMenu = () => {
  if (!menuToggle || !siteNav) return;

  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
};

const setupContactForm = () => {
  if (!contactForm || !formStatus) return;

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const submitButton = contactForm.querySelector('button[type="submit"]');

    showFormStatus('Sending...', 'info');
    submitButton.disabled = true;

    fetch(contactForm.action, {
      method: 'POST',
      body: formData,
      headers: {
        Accept: 'application/json',
      },
    })
      .then((response) => {
        if (response.ok) {
          showFormStatus('Thank you! Your message has been sent.', 'success');
          contactForm.reset();
          return;
        }

        return response.json().then((data) => {
          if (Object.hasOwn(data, 'errors')) {
            showFormStatus(data.errors.map((error) => error.message).join(', '), 'error');
          } else {
            showFormStatus('Oops! Something went wrong. Please try again later.', 'error');
          }
        });
      })
      .catch(() => {
        showFormStatus(
          'Oops! A network error occurred. Please check your connection and try again.',
          'error'
        );
      })
      .finally(() => {
        submitButton.disabled = false;
      });
  });
};

document.addEventListener('DOMContentLoaded', () => {
  setupThemeToggle();
  setupMobileMenu();
  renderProjects();
  setupProjectCards();
  setupContactForm();
});
