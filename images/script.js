
/* =================================
   1. RANDOM CHESS FACTS
================================= */

const chessFacts = [
    "The longest possible chess game can contain 5,949 moves.",
    "The word Checkmate comes from the Persian phrase Shah Mat.",
    "The Queen is the most powerful piece on the chessboard.",
    "A chessboard contains 64 squares.",
    "Magnus Carlsen became World Champion in 2013.",
    "The knight is the only piece that can jump over other pieces."
];

function showChessFact() {

    let randomNumber = Math.floor(Math.random() * chessFacts.length);

    document.getElementById("factText").innerHTML =
        chessFacts[randomNumber];

}

/* =================================
   2. CHESS QUIZ
================================= */

const questions = [

    {
        question: "How many squares are there on a chessboard?",
        answers: ["32", "64", "100", "48"],
        correct: 1
    },

    {
        question: "Which is the most powerful chess piece?",
        answers: ["King", "Rook", "Queen", "Knight"],
        correct: 2
    },

    {
        question: "Which piece moves in an L-shape?",
        answers: ["Bishop", "Knight", "Pawn", "Queen"],
        correct: 1
    },

    {
        question: "How many pieces does each player start with?",
        answers: ["12", "14", "16", "20"],
        correct: 2
    },

    {
        question: "What is the main goal of chess?",
        answers: ["Capture every piece", "Checkmate the king", "Reach the center", "Capture the queen"],
        correct: 1
    }

];

let currentQuestion = 0;
let score = 0;

function startQuiz() {

    currentQuestion = 0;
    score = 0;

    document.getElementById("quizResult").innerHTML = "";

    showQuestion();

}

function showQuestion() {

    let questionData = questions[currentQuestion];

    document.getElementById("question").innerHTML =
        questionData.question;

    let answersHTML = "";

    for (let i = 0; i < questionData.answers.length; i++) {

        answersHTML +=
            `<button class="answer-btn" onclick="checkAnswer(${i})">
                ${questionData.answers[i]}
            </button>`;

    }

    document.getElementById("answers").innerHTML = answersHTML;

    document.getElementById("questionNumber").innerHTML =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

}

function checkAnswer(selectedAnswer) {

    if (selectedAnswer === questions[currentQuestion].correct) {

        score++;

    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        document.getElementById("question").innerHTML =
            "Quiz Completed!";

        document.getElementById("answers").innerHTML = "";

        document.getElementById("questionNumber").innerHTML = "";

        document.getElementById("quizResult").innerHTML =
            "Your score: " + score + " / " + questions.length;

    }

}

/* =================================
   3. BACK TO TOP
================================= */

function backToTop() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}