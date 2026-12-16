const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuToggle.querySelector('i').textContent = isOpen ? '×' : '＋';
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  menuToggle.querySelector('i').textContent = '＋';
}));

const choices = document.querySelector('#choices');
const question = document.querySelector('#question');
const result = document.querySelector('#result');
const resetFinder = document.querySelector('#reset-finder');
const stepLabel = document.querySelector('#step-label');

choices.addEventListener('click', (event) => {
  const choice = event.target.closest('button[data-family]');
  if (!choice) return;
  const family = choice.dataset.family;
  choices.hidden = true;
  question.textContent = 'A lovely place to begin.';
  stepLabel.textContent = 'YOUR FIRST NOTE';
  result.replaceChildren();
  const intro = document.createElement('span');
  intro.textContent = 'Your mood is drawn to';
  const name = document.createElement('strong');
  name.textContent = family;
  const detail = document.createElement('small');
  detail.textContent = 'Explore this family in the NeuScents fragrance library.';
  result.append(intro, name, detail);
  result.hidden = false;
  resetFinder.hidden = false;
});

resetFinder.addEventListener('click', () => {
  choices.hidden = false;
  result.hidden = true;
  resetFinder.hidden = true;
  question.textContent = 'What would you like your fragrance to feel like?';
  stepLabel.textContent = 'ONE QUESTION';
});

const newsletterForm = document.querySelector('.newsletter-form');
newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.querySelector('#email');
  document.querySelector('.form-message').textContent = `You’re on the list. Keep an eye on ${email.value}.`;
  newsletterForm.reset();
});
