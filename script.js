const menuButton = document.getElementById('menu-button');
const navLinks = document.querySelector('.nav-links');

function toggleMenu() {
  navLinks.classList.toggle('open');
  const isExpanded = navLinks.classList.contains('open');
  menuButton.setAttribute('aria-expanded', String(isExpanded));
  menuButton.textContent = isExpanded ? '✕' : '☰'; 
}

if (menuButton) {
  menuButton.addEventListener('click', toggleMenu);
}

navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) toggleMenu();
  });
});

const contactForm = document.getElementById('contact-form-id');
const messageDiv = document.getElementById('form-message');

function showError(id, message) {
  const el = document.getElementById(id);
  if (el) el.textContent = message;
}

function clearErrors() {
  ['name-error', 'email-error', 'message-error'].forEach(id => showError(id, ''));
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (contactForm && messageDiv) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    const nameValue = document.getElementById('name').value.trim();
    const emailValue = document.getElementById('email').value.trim();
    const messageValue = document.getElementById('message').value.trim();

    let valid = true;

    if (!nameValue) { showError('name-error', 'Please enter your name.'); valid = false; }
    if (!emailValue) { showError('email-error', 'Please enter your email.'); valid = false; }
    else if (!validEmail(emailValue)) { showError('email-error', 'Please enter a valid email.'); valid = false; }

    if (!messageValue) { showError('message-error', 'Please add a short message.'); valid = false; }

    if (!valid) {
      messageDiv.textContent = 'Please fix the highlighted fields.';
      messageDiv.style.color = 'var(--error, #ef4444)';
      return;
    }

    messageDiv.textContent = 'Thank you for your message! I will be in touch shortly.';
    messageDiv.style.color = 'var(--success, #22c55e)';
    contactForm.reset();
  });
}

const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();