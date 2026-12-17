const chessFacts = [
    "The longest possible chess game can contain 5,949 moves.",
    "The word checkmate comes from the Persian phrase Shah Mat.",
    "The queen is the most powerful piece on the chessboard.",
    "A chessboard contains 64 squares.",
    "Magnus Carlsen became World Champion in 2013.",
    "The knight is the only piece that can jump over other pieces."
];

const questions = [
    { question: "How many squares are there on a chessboard?", answers: ["32", "64", "100", "48"], correct: 1 },
    { question: "Which is the most powerful chess piece?", answers: ["King", "Rook", "Queen", "Knight"], correct: 2 },
    { question: "Which piece moves in an L-shape?", answers: ["Bishop", "Knight", "Pawn", "Queen"], correct: 1 },
    { question: "How many pieces does each player start with?", answers: ["12", "14", "16", "20"], correct: 2 },
    { question: "What is the main goal of chess?", answers: ["Capture every piece", "Checkmate the king", "Reach the center", "Capture the queen"], correct: 1 }
];

let currentQuestion = 0;
let score = 0;
let lastFactIndex = -1;

function showChessFact() {
    const factText = document.getElementById("factText");
    if (!factText) return;

    let randomNumber;
    do {
        randomNumber = Math.floor(Math.random() * chessFacts.length);
    } while (chessFacts.length > 1 && randomNumber === lastFactIndex);

    lastFactIndex = randomNumber;
    factText.textContent = chessFacts[randomNumber];
}

function startQuiz() {
    if (!document.getElementById("quizResult")) return;

    currentQuestion = 0;
    score = 0;
    document.getElementById("quizResult").textContent = "";
    showQuestion();
}

function showQuestion() {
    const questionElement = document.getElementById("question");
    const answersElement = document.getElementById("answers");
    const questionNumberElement = document.getElementById("questionNumber");
    if (!questionElement || !answersElement || !questionNumberElement) return;

    const questionData = questions[currentQuestion];
    questionElement.textContent = questionData.question;
    questionNumberElement.textContent =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

    answersElement.replaceChildren();
    questionData.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer-btn";
        button.textContent = answer;
        button.addEventListener("click", () => checkAnswer(index));
        answersElement.appendChild(button);
    });
}

function checkAnswer(selectedAnswer) {
    if (selectedAnswer === questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        const question = document.getElementById("question");
        const answers = document.getElementById("answers");
        const questionNumber = document.getElementById("questionNumber");
        const result = document.getElementById("quizResult");

        if (question) question.textContent = "Quiz Completed!";
        if (answers) answers.replaceChildren();
        if (questionNumber) questionNumber.textContent = "";
        if (result) result.textContent = "Your score: " + score + " / " + questions.length;
    }
}

function backToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}
