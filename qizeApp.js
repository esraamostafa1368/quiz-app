const questions = [
    {
        question: "Which is larger animal in the world?",
        answer: [
            {text:"Shark", correct: false},
            {text:"Blue whale", correct: true},
            {text:"Elephant", correct: false},
            {text:"Giraffe", correct: false}
        ]
    },
    {
        question: "Which is the smallest country in the world?",
        answer: [
            {text:"Vatican City", correct: true},
            {text:"Monaco", correct: false},
            {text:"Nauru", correct: false},
            {text:"Tuvalu", correct: false}
        ]
    },
    {
        question: "Which is the largest desert in the world?",
        answer: [
            {text:"Sahara Desert", correct: false},
            {text:"Gobi Desert", correct: false},
            {text:"Kalahari Desert", correct: false},
            {text:"Antarctic Desert", correct: true}
        ]
    },
    {
        question: "which is the largest ocean in the world?",
        answer: [
            {text:"Atlantic Ocean", correct: false},
            {text:"Indian Ocean", correct: false},
            {text:"Arctic Ocean", correct: false},
            {text:"Pacific Ocean", correct: true}
        ]
    },
    {
        question: "Which is the smallest continent in the world?",
        answer: [
            {text:"Asia", correct: false},
            {text:"Africa", correct: false},
            {text:"Australia", correct: true},
            {text:"Europe", correct: false}
        ]
    }
]
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;
    
    currentQuestion.answer.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button)

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}
function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }   
        button.disabled = true;
    });
    nextButton.style.display = "block";
}
function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handelNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}
nextButton.addEventListener("click", () => {
    if(currentQuestionIndex < questions.length){
        handelNextButton();
    }else{
        startQuiz();
    }
});
startQuiz();
    