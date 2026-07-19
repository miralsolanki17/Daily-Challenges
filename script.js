const questions = [
{
question:"What is HTML?",
option:["Hyper Text Markup Language","High Text Markup Language","Hyper Tool Markup Language","None"],
answer:0
},
{
question:"What is CSS?",
option:["Creative Style Sheets","Cascading Style Sheets","Computer Style Sheets","Color Style Sheets"],
answer:1
},
{
question:"What is JavaScript?",
option:["Programming Language","Database","Operating System","Browser"],
answer:0
},
{
question:"Which tag creates a hyperlink?",
option:["<p>","<img>","<a>","<h1>"],
answer:2
},
{
question:"Which company developed JavaScript?",
option:["Google","Microsoft","Netscape","Apple"],
answer:2
},
{
question:"Which symbol is used for comments in JavaScript?",
option:["//","<!-- -->","**","##"],
answer:0
},
{
question:"Which method displays output in console?",
option:["print()","console.log()","write()","show()"],
answer:1
},
{
question:"Which keyword declares a constant?",
option:["let","var","const","static"],
answer:2
},
{
question:"Which operator checks both value and type?",
option:["=","==","===","!="],
answer:2
},
{
question:"Which function is used to display a popup?",
option:["popup()","alert()","display()","show()"],
answer:1
}
];

// Variables
let currentQuestion = 0;
let score = 0;
let attempted = 0;

const boxes = document.querySelectorAll(".box");

const home = document.querySelector("#home");
const quiz = document.querySelector("#quiz");
const result = document.querySelector("#result");

// Buttons
const start = document.querySelector("#start");
const next = document.querySelector("#next");
const skip = document.querySelector("#skip");
const again = document.querySelector("#again");

// Question Elements
const quNo = document.querySelector("#Qu-no");
const qu = document.querySelector("#qu");

const op1 = document.querySelector("#lb-1");
const op2 = document.querySelector("#lb-2");
const op3 = document.querySelector("#lb-3");
const op4 = document.querySelector("#lb-4");

// Radio Buttons
const options = document.querySelectorAll('input[name="option"]');

// Result Elements
const mark = document.querySelector("#mark");
const pr = document.querySelector("#pr");

// Load Question
function loadQuestion() {

    // Remove previous selection
    options.forEach(function(option){
        option.checked = false;
    });

    const current = questions[currentQuestion];

    quNo.innerText = (currentQuestion + 1) + ". Question";
    qu.innerText = current.question;

    op1.innerText = current.option[0];
    op2.innerText = current.option[1];
    op3.innerText = current.option[2];
    op4.innerText = current.option[3];
}

// Start Quiz
start.addEventListener("click", function () {
    home.style.display = "none";
    quiz.style.display = "grid";

    loadQuestion();
});

next.addEventListener("click", function () {

    let selected = false;

    for (let i = 0; i < options.length; i++) {

        if (options[i].checked) {

            selected = true;
            attempted++;

            // Green for answered
            boxes[currentQuestion].style.backgroundColor = "green";
            boxes[currentQuestion].style.color = "white";

            if (i === questions[currentQuestion].answer) {
                score++;
            }

            break;
        }
    }

    if (!selected) {
        alert("Please select an option or click Skip.");
        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        loadQuestion();

    } else {

        showResult();

    }

});

skip.addEventListener("click", function () {

    
    boxes[currentQuestion].style.backgroundColor = "orange";
    boxes[currentQuestion].style.color = "white";

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        loadQuestion();

    } else {

        showResult();

    }

});

function showResult() {

    quiz.style.display = "none";
    result.style.display = "block";

    let skipped = questions.length - attempted;

    mark.innerText = score + "/" + questions.length;

    let percentage = attempted === 0 ? 0 : (score / attempted) * 100;

    pr.innerText = "Percentage : " + percentage.toFixed(2) + "%";

    document.querySelector("#attempted").innerText = attempted;
    document.querySelector("#skipped").innerText = skipped;

}
again.addEventListener("click", function () {

    currentQuestion = 0;
    score = 0;
    attempted = 0;

    boxes.forEach(function (box) {

        box.style.backgroundColor = "#ffffff";
        box.style.color = "black";

    });

    result.style.display = "none";
    home.style.display = "block";

});