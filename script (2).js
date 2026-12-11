// ===== 1. MOBILE MENU TOGGLE =====
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
});

// Close the mobile menu after the user picks a link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== 2. HIGHLIGHT THE ACTIVE NAV LINK WHILE SCROLLING =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

// ===== 3. FADE-IN ANIMATION WHEN ELEMENTS SCROLL INTO VIEW =====
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // animate only once
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== 4. CONTACT FORM: CHECK THE INPUTS, THEN SEND NORMALLY =====
// The form uses a standard HTTP POST to Google Apps Script. This script only
// checks the inputs in the browser for speed and friendly messages. The server
// checks everything again, because anyone can bypass browser checks.
// No success message is shown here. The server's result page confirms whether
// the message was saved.

const contactForm = document.getElementById('contact-form');
const formNote = document.getElementById('form-note');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const submitButton = document.getElementById('submit-btn');
const SUBMIT_LABEL = 'Send Message';

// Same rules as the server, so the two always agree
const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

let isSubmitting = false;

function showFormMessage(text, isError) {
  formNote.textContent = text;
  formNote.style.color = isError ? '#b91c1c' : ''; // red for errors, theme colour otherwise
}

/** Returns an error message, or an empty string if all inputs are valid. */
function findProblem(name, email, message) {
  if (name.length < 2 || name.length > 100) {
    return 'Please enter a name between 2 and 100 characters.';
  }
  if (!NAME_PATTERN.test(name)) {
    return 'Your name can only contain letters, spaces, apostrophes, full stops and hyphens.';
  }
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return 'Please enter a valid email address, such as you@example.com.';
  }
  if (message.length < 10 || message.length > 2000) {
    return 'Your message must be between 10 and 2000 characters.';
  }
  return '';
}

contactForm.addEventListener('submit', event => {
  // Ignore repeated submissions while one is already on its way
  if (isSubmitting) {
    event.preventDefault();
    return;
  }

  // Tidy the values before checking them
  nameInput.value = nameInput.value.replace(/\s+/g, ' ').trim();
  emailInput.value = emailInput.value.trim();
  messageInput.value = messageInput.value.trim();

  const problem = findProblem(nameInput.value, emailInput.value, messageInput.value);
  if (problem) {
    event.preventDefault(); // stop here and show the problem
    showFormMessage(problem, true);
    return;
  }

  // All checks passed. Let the browser send the form normally.
  isSubmitting = true;
  showFormMessage('Sending your message…', false);

  // Disable the button just after the submission starts, to prevent double sends
  setTimeout(() => {
    submitButton.disabled = true;
    submitButton.textContent = 'Sending…';
  }, 0);
});

// When the visitor returns with the Back button, make the form usable again
window.addEventListener('pageshow', () => {
  isSubmitting = false;
  submitButton.disabled = false;
  submitButton.textContent = SUBMIT_LABEL;
  showFormMessage('', false);
});

// ===== 5. AUTOMATIC COPYRIGHT YEAR =====
document.getElementById('year').textContent = new Date().getFullYear();
