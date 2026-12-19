// Milestone 4: Three-question quiz.
// The supplied question text, choices, and answer indexes are kept unchanged.
const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

let index = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById('question');
const answersElement = document.getElementById('answers');
const feedbackElement = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const questionCount = document.getElementById('question-count');
const progressFill = document.getElementById('progress-fill');
const progressTrack = document.getElementById('progress-track');
const resultPanel = document.getElementById('result');
const finalScore = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');
const restartButton = document.getElementById('restart');

function render() {
  const current = questions[index];
  answered = false;
  questionElement.textContent = current.text;
  questionCount.textContent = `QUESTION ${index + 1} / ${questions.length}`;
  progressFill.style.width = `${(index / questions.length) * 100}%`;
  progressTrack.setAttribute('aria-valuenow', String(index));
  feedbackElement.textContent = '';
  feedbackElement.className = 'feedback';
  answersElement.replaceChildren();
  nextButton.disabled = true;
  nextButton.textContent = index === questions.length - 1 ? 'See my score →' : 'Next question →';

  current.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-button';

    const letter = document.createElement('span');
    letter.className = 'answer-letter';
    letter.textContent = String.fromCharCode(65 + choiceIndex);

    const label = document.createElement('span');
    label.textContent = choice;

    button.append(letter, label);
    button.addEventListener('click', () => chooseAnswer(choiceIndex));
    answersElement.append(button);
  });
}

function chooseAnswer(choiceIndex) {
  // Guard prevents a second click from counting the same question again.
  if (answered) return;
  answered = true;

  const current = questions[index];
  const isCorrect = choiceIndex === current.answer;
  if (isCorrect) score += 1;

  [...answersElement.querySelectorAll('button')].forEach((button, buttonIndex) => {
    button.disabled = true;
    if (buttonIndex === current.answer) button.classList.add('correct');
    if (buttonIndex === choiceIndex && !isCorrect) button.classList.add('incorrect');
  });

  feedbackElement.textContent = isCorrect
    ? '✓ Correct! Great job.'
    : `✕ Not quite. The correct answer is ${current.choices[current.answer]}.`;
  feedbackElement.classList.add(isCorrect ? 'good' : 'bad');
  nextButton.disabled = false;
}

nextButton.addEventListener('click', () => {
  if (!answered) return;
  if (index < questions.length - 1) {
    index += 1;
    render();
  } else {
    showResult();
  }
});

function showResult() {
  questionElement.parentElement.hidden = true;
  document.querySelector('.question-label').hidden = true;
  answersElement.hidden = true;
  feedbackElement.hidden = true;
  document.querySelector('.quiz-actions').hidden = true;
  progressFill.style.width = '100%';
  progressTrack.setAttribute('aria-valuenow', String(questions.length));
  questionCount.textContent = 'COMPLETED';
  finalScore.textContent = `${score} / ${questions.length}`;
  resultMessage.textContent = score === questions.length
    ? 'Perfect score! You nailed every question.'
    : score >= 2
      ? 'Great work! Keep practising to get a perfect score.'
      : 'Good attempt! Review and try again.';
  resultPanel.hidden = false;
}

function restartQuiz() {
  index = 0;
  score = 0;
  resultPanel.hidden = true;
  questionElement.parentElement.hidden = false;
  document.querySelector('.question-label').hidden = false;
  answersElement.hidden = false;
  feedbackElement.hidden = false;
  document.querySelector('.quiz-actions').hidden = false;
  render();
}

restartButton.addEventListener('click', restartQuiz);
render();
