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
const stepLabel = document.querySelector('#step-label');
const progress = document.querySelector('.quiz-progress');
const progressFill = document.querySelector('#progress-fill');
const previousQuestion = document.querySelector('#previous-question');
const nextQuestion = document.querySelector('#next-question');
const quizControls = document.querySelector('#quiz-controls');
const finderTop = document.querySelector('.finder-top');

const questionnaire = [
  {
    question: 'Which childhood memory would you most like to revisit?',
    options: [
      'Running through a garden on a warm summer afternoon.',
      'Spending Christmas or another special celebration with family.',
      'Visiting the seaside during the summer holidays.',
      'Being at home, surrounded by familiar people and comforting routines.',
      'Exploring somewhere new for the first time.',
      'Playing outside after the rain, surrounded by nature.'
    ]
  },
  {
    question: 'Which moment in your life has made you feel most loved?',
    options: [
      'Falling in love or experiencing a special romantic moment.',
      'A meaningful moment with family.',
      'A friendship that made you feel understood and accepted.',
      'Receiving an unexpected act of kindness.',
      'Holding or meeting someone particularly special for the first time.',
      'A moment when you finally felt at home or that you belonged.'
    ]
  },
  {
    question: 'Which achievement or milestone brings you the greatest sense of pride?',
    options: [
      'Graduating or achieving an important academic goal.',
      'Securing a dream job or reaching a career milestone.',
      'Travelling somewhere you had always dreamed of visiting.',
      'Overcoming a difficult period in your life.',
      'Achieving something independently for the first time.',
      'Reaching a personal goal that required dedication and perseverance.'
    ]
  },
  {
    question: 'If you could return to one particular place, where would it be?',
    options: [
      'Your childhood home.',
      'A beach or coastal destination.',
      'A garden, forest or countryside setting.',
      'A city where you experienced an unforgettable period of your life.',
      'A place associated with someone you love.',
      'Somewhere you visited on a particularly memorable holiday.'
    ]
  },
  {
    question: 'What feeling would you most like your personalised fragrance to bring back?',
    options: [
      'Comfort — feeling safe, familiar and at home.',
      'Happiness — reliving carefree and joyful moments.',
      'Love — feeling connected to someone special.',
      'Confidence — remembering how far you have come.',
      'Nostalgia — revisiting a meaningful chapter of your life.',
      'Freedom — remembering adventure, independence and new beginnings.'
    ]
  }
];

let questionIndex = 0;
const answers = Array(questionnaire.length).fill(null);

function renderQuestion() {
  const current = questionnaire[questionIndex];
  question.textContent = current.question;
  stepLabel.textContent = `QUESTION ${questionIndex + 1} OF ${questionnaire.length}`;
  progress.setAttribute('aria-valuenow', String(questionIndex + 1));
  progressFill.style.width = `${((questionIndex + 1) / questionnaire.length) * 100}%`;
  previousQuestion.disabled = questionIndex === 0;
  nextQuestion.disabled = answers[questionIndex] === null;
  nextQuestion.innerHTML = questionIndex === questionnaire.length - 1
    ? 'Finish <span>↗</span>'
    : 'Continue <span>↗</span>';
  choices.replaceChildren();

  current.options.forEach((answer, answerIndex) => {
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'quiz-option';
    option.dataset.answer = String(answerIndex);
    option.setAttribute('aria-pressed', String(answers[questionIndex] === answerIndex));
    if (answers[questionIndex] === answerIndex) option.classList.add('selected');
    const letter = document.createElement('span');
    letter.className = 'answer-letter';
    letter.setAttribute('aria-hidden', 'true');
    letter.textContent = `${String.fromCharCode(65 + answerIndex)}.`;
    const text = document.createElement('span');
    text.className = 'answer-text';
    text.textContent = answer;
    option.append(letter, text);
    choices.append(option);
  });
}

choices.addEventListener('click', (event) => {
  const option = event.target.closest('button[data-answer]');
  if (!option) return;
  answers[questionIndex] = Number(option.dataset.answer);
  renderQuestion();
});

previousQuestion.addEventListener('click', () => {
  if (questionIndex === 0) return;
  questionIndex -= 1;
  renderQuestion();
});

nextQuestion.addEventListener('click', () => {
  if (answers[questionIndex] === null) return;
  if (questionIndex < questionnaire.length - 1) {
    questionIndex += 1;
    renderQuestion();
    return;
  }
  question.hidden = true;
  choices.hidden = true;
  quizControls.hidden = true;
  progress.hidden = true;
  finderTop.hidden = true;
  result.textContent = 'See Appendix C.';
  result.hidden = false;
});

renderQuestion();

const newsletterForm = document.querySelector('.newsletter-form');
newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.querySelector('#email');
  document.querySelector('.form-message').textContent = `You’re on the list. Keep an eye on ${email.value}.`;
  newsletterForm.reset();
});
