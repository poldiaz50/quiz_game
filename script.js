// DOM Elements
const startScreenEl = document.getElementById("start-screen");
const quizScreenEl = document.getElementById("quiz-screen");
const resultScreenEl = document.getElementById("result-screen");
const startButtonEl = document.getElementById("start-btn");
const questionTextEl = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpanEl = document.getElementById("current-question");
const totalQuestionSpanEl = document.getElementById("total-questions");
const scoreSpanEl = document.getElementById("score");
const finalScoreSpanEl = document.getElementById("final-score");
const maxScoreSpanEl = document.getElementById("max-score");
const resultMessageEl = document.getElementById("result-message");
const restartButtonEl = document.getElementById("restart-btn");
const progressBarEl = document.getElementById("progress");

//quiz questions
const quizQuestions = [
  {
    question: "what is the capital of france?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "which planet is know as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Sturn", correct: false },
    ],
  },
  {
    question: "what id the largest ocean in eart?",
    answers: [
      { text: "Atlantin Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Artic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "which of these is not a programing lenguage?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "what is a chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
  {
    question: "Who painted the Mona Lisa?",
    answers: [
      { text: "Pablo Picasso", correct: false },
      { text: "Vincent van Gogh", correct: false },
      { text: "Salvador Dalí", correct: false },
      { text: "Leonardo da Vinci", correct: true },
    ],
  },
  {
    question: "What is the longest river in the world?",
    answers: [
      { text: "Nile", correct: false },
      { text: "Mississippi", correct: false },
      { text: "Yangtze", correct: false },
      { text: "Amazon", correct: true },
    ],
  },
  {
    question: "On which continent is Egypt located?",
    answers: [
      { text: "Asia", correct: false },
      { text: "Europe", correct: false },
      { text: "Oceania", correct: false },
      { text: "Africa", correct: true },
    ],
  },
  {
    question: "Who wrote Don Quixote de la Mancha?",
    answers: [
      { text: "Lope de Vega", correct: false },
      { text: "Garcilaso de la Vega", correct: false },
      { text: "Calderón de la Barca", correct: false },
      { text: "Miguel de Cervantes", correct: true },
    ],
  },
  {
    question: "In what year did Christopher Columbus arrive in America?",
    answers: [
      { text: "1485", correct: false },
      { text: "1500", correct: false },
      { text: "1512", correct: false },
      { text: "1492", correct: true },
    ],
  },
  {
    question: "What is the official language of Brazil?",
    answers: [
      { text: "Spanish", correct: false },
      { text: "Italian", correct: false },
      { text: "French", correct: false },
      { text: "Portuguese", correct: true },
    ],
  },
  {
    question: "Which scientist formulated the theory of relativity?",
    answers: [
      { text: "Isaac Newton", correct: false },
      { text: "Galileo Galilei", correct: false },
      { text: "Nikola Tesla", correct: false },
      { text: "Albert Einstein", correct: true },
    ],
  },
  {
    question: "What is the most populated country in the world?",
    answers: [
      { text: "India", correct: false },
      { text: "United States", correct: false },
      { text: "Russia", correct: false },
      { text: "China", correct: true },
    ],
  },
  {
    question: "What instrument did Mozart play?",
    answers: [
      { text: "Violin", correct: false },
      { text: "Flute", correct: false },
      { text: "Guitar", correct: false },
      { text: "Piano", correct: true },
    ],
  },
  {
    question: "What is the lightest metal?",
    answers: [
      { text: "Gold", correct: false },
      { text: "Silver", correct: false },
      { text: "Aluminum", correct: false },
      { text: "Lithium", correct: true },
    ],
  },
  {
    question: "Which country has the shape of a boot?",
    answers: [
      { text: "Spain", correct: false },
      { text: "Greece", correct: false },
      { text: "France", correct: false },
      { text: "Italy", correct: true },
    ],
  },
  {
    question: "What is the fastest land animal?",
    answers: [
      { text: "Lion", correct: false },
      { text: "Tiger", correct: false },
      { text: "Horse", correct: false },
      { text: "Cheetah", correct: true },
    ],
  },
  {
    question: "Which city is known as the 'Big Apple'?",
    answers: [
      { text: "Los Angeles", correct: false },
      { text: "Chicago", correct: false },
      { text: "Miami", correct: false },
      { text: "New York", correct: true },
    ],
  },
  {
    question: "Who was the first man to walk on the Moon?",
    answers: [
      { text: "Buzz Aldrin", correct: false },
      { text: "Yuri Gagarin", correct: false },
      { text: "Michael Collins", correct: false },
      { text: "Neil Armstrong", correct: true },
    ],
  },
  {
    question: "What is the capital of Japan?",
    answers: [
      { text: "Kyoto", correct: false },
      { text: "Osaka", correct: false },
      { text: "Hiroshima", correct: false },
      { text: "Tokyo", correct: true },
    ],
  },
  {
    question: "What gas do we mainly breathe?",
    answers: [
      { text: "Hydrogen", correct: false },
      { text: "Nitrogen", correct: false },
      { text: "Carbon dioxide", correct: false },
      { text: "Oxygen", correct: true },
    ],
  },
  {
    question: "What is the largest country in the world?",
    answers: [
      { text: "Canada", correct: false },
      { text: "China", correct: false },
      { text: "United States", correct: false },
      { text: "Russia", correct: true },
    ],
  },
  {
    question: "Which writer created Sherlock Holmes?",
    answers: [
      { text: "Agatha Christie", correct: false },
      { text: "J.K. Rowling", correct: false },
      { text: "Charles Dickens", correct: false },
      { text: "Arthur Conan Doyle", correct: true },
    ],
  },
  {
    question: "What is the smallest continent?",
    answers: [
      { text: "Europe", correct: false },
      { text: "Africa", correct: false },
      { text: "America", correct: false },
      { text: "Oceania", correct: true },
    ],
  },
  {
    question: "Which country invented pizza?",
    answers: [
      { text: "France", correct: false },
      { text: "Spain", correct: false },
      { text: "Germany", correct: false },
      { text: "Italy", correct: true },
    ],
  },
  {
    question: "What bird is the symbol of the United States?",
    answers: [
      { text: "Condor", correct: false },
      { text: "Falcon", correct: false },
      { text: "Owl", correct: false },
      { text: "Bald Eagle", correct: true },
    ],
  },
  {
    question: "Which city houses the Colosseum?",
    answers: [
      { text: "Athens", correct: false },
      { text: "Paris", correct: false },
      { text: "London", correct: false },
      { text: "Rome", correct: true },
    ],
  },
  {
    question: "Which scientist discovered penicillin?",
    answers: [
      { text: "Louis Pasteur", correct: false },
      { text: "Marie Curie", correct: false },
      { text: "Robert Koch", correct: false },
      { text: "Alexander Fleming", correct: true },
    ],
  },
  {
    question: "What is the most spoken language in the world?",
    answers: [
      { text: "Spanish", correct: false },
      { text: "Mandarin Chinese", correct: false },
      { text: "Hindi", correct: false },
      { text: "English", correct: true },
    ],
  },
  {
    question: "Which country has Canberra as its capital?",
    answers: [
      { text: "New Zealand", correct: false },
      { text: "South Africa", correct: false },
      { text: "India", correct: false },
      { text: "Australia", correct: true },
    ],
  },
];

// quiz state vars
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionSpanEl.textContent = quizQuestions.length;
maxScoreSpanEl.textContent = quizQuestions.length;

// event listeners
startButtonEl.addEventListener("click", startQuiz);
restartButtonEl.addEventListener("click", restartQuiz);

function startQuiz() {
  //reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpanEl.textContent = 0;

  startScreenEl.classList.remove("active");
  quizScreenEl.classList.add("active");

  showQuestion();
}

function showQuestion() {
  //reset state
  answersDisabled = false;

  const currentQuenstion = quizQuestions[currentQuestionIndex];

  currentQuestionSpanEl.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBarEl.style.width = progressPercent + "%";

  questionTextEl.textContent = currentQuenstion.question;

  //explain this a second
  answersContainer.innerHTML = "";

  currentQuenstion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    //what is dataset? is property of botton alow to store data custon
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  //optimization check
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  //todo:explain this in a second
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpanEl.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    //check if there are more quesntions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 2000);
}

function showResults() {
  quizScreenEl.classList.add("active");
  resultScreenEl.classList.add("active");

  finalScoreSpanEl.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessageEl.textContent = "Perfect! you're a genius!";
  } else if (percentage >= 80) {
    resultMessageEl.textContent = "Great Job! you know your stuff!";
  } else if (percentage >= 60) {
    resultMessageEl.textContent = "Good Efford! keep learning";
  } else if (percentage >= 40) {
    resultMessageEl.textContent = "Not Bad! try egain to improve!";
  } else {
    resultMessageEl.textContent = "Keep studying! you'll get better!";
  }
}

function restartQuiz() {
  resultScreenEl.classList.remove("active");

  startQuiz();
}
