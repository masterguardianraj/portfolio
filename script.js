const questions = [
    {
        question: "In which year did India gain independence?",
        answer: [
            { text: "1945", correct: false },
            { text: "1967", correct: false },
            { text: "1947", correct: true },
            { text: "1956", correct: false }
        ]
    },
    {
        question: "Who was the founder of the Mughal Empire?",
        answer: [
            { text: "Babur", correct: true },
            { text: "Shersah", correct: false },
            { text: "Chandragupta", correct: false },
            { text: "Ashoka", correct: false }
        ]
    },
    {
        question: "Who wrote the Indian national anthem?",
        answer: [
            { text: "Bankim Chandra", correct: false },
            { text: "Rabindranath Tagore", correct: true },
            { text: "Sarat Chandra", correct: false },
            { text: "Arvind", correct: false }
        ]
    },
    {
        question: "What is the chemical symbol for water?",
        answer: [
            { text: "H₂O₂",correct: false },
            { text: "HO₂", correct: false },
            { text: "HO", correct: false },
            { text: "H₂O", correct: true }
        ]
    },
    {
        question: "Which country is known as the Land of the Rising Sun?",
        answer: [
            { text: "Japan", correct: true },
            { text: "India", correct: false },
            { text: "Russia", correct: false },
            { text: "Finland", correct: false }
        ]
    },
    {
        question: "Which ocean is deepest?",
        answer: [
            { text: "Atlantic", correct: false },
            { text: "Pacific", correct: true },
            { text: "Indian", correct: false },
            { text: "Red Sea", correct: false }
        ]
    },
    {
        question: "Which vitamin is produced when the sKin is exposed to sunlight?",
        answer: [
            { text: "Vitamin C", correct: false },
            { text: "Vitamin D", correct: true },
            { text: "Vitamin E", correct: false },
            { text: "Vitamin A", correct: false }
        ]
    },
    {
        question: "Who is the author of the Harry Potter series?",
        answer: [
            { text: "J. K. Rowling", correct: true },
            { text: "Moby-DiK", correct: false },
            { text: "Jane Austin", correct: false },
            { text: "Shaespeare", correct: false }
        ]
    },
    {
        question: "What is the primary gas found in the earth's atmosphere?",
        answer: [
            { text: "Nitrogen", correct: true },
            { text: "Methane", correct: false},
            { text: "Sulphar", correct: false },
            { text: "Oxygen", correct: false }
        ]
    },
    {
        question: "Who wrote 'Romeo And Juliet ?",
        answer: [
            { text: "William ShaKespeare", correct: true },
            { text: "J. K. Rowling", correct: false },
            { text: "Jane Austin", correct: false },
            { text: "Moby-DiK", correct: false }
        ]
    }

];

const questionElement = document.getElementById('question');
const answerButtons = document.getElementById('answerbuttons');
const nextButton = document.getElementById('next-btn');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerText = 'Next';
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;
    currentQuestion.answer.forEach((ans, idx) => {
        const button = document.createElement('button');
        button.innerText = ans.text;
        button.classList.add('btn');
        if (ans.correct) {
            button.dataset.correct = ans.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = 'none';
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === 'true';
    if (isCorrect) {
        selectedBtn.classList.add('correct');
        score++;
    } else {
        selectedBtn.classList.add('incorrect');
    }
    Array.from(answerButtons.children).forEach(btn => {
        if (btn.dataset.correct === 'true') {
            btn.classList.add('correct');
        }
        btn.disabled = true;
    });
    nextButton.style.display = 'block';
}

function showScore() {
    resetState();
    questionElement.innerText = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerText = 'Restart Quiz';
    nextButton.style.display = 'block';
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener('click', () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();