let examQuestions = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Saturn"],
        answer: "Mars"
    },
    {
        question: "Who wrote 'Hamlet'?",
        options: ["Charles Dickens", "Jane Austen", "William Shakespeare", "Mark Twain"],
        answer: "William Shakespeare"
    }
];
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

let result = getRandomInt(0, examQuestions.length);

document.getElementById("question").innerText = examQuestions[result].question;
let optionsList = document.getElementById("options");
examQuestions[result].options.forEach(option => {
    let li = document.createElement("li");
    li.innerText = option;
    optionsList.appendChild(li);
});

// Answer functionality
document.getElementById("show-answer-btn").addEventListener("click", function() {
    let answerDiv = document.getElementById("answer");
    answerDiv.innerHTML = "<strong>Answer: " + examQuestions[result].answer + "</strong>";
    answerDiv.style.display = "block";
    this.style.display = "none";
});

let description = document.querySelector('.description');

let button = document.getElementById("btn");

button.addEventListener("click", function() {
    button.classList.add('btn-style');
});

// give me array of object about student
let students = [
    {
        id: 1,
        name: "John Doe",
        age: 20,
        major: "Computer Science"
    },
    {
        id: 2,
        name: "Jane Smith",
        age: 22,
        major: "Mathematics"
    },
    {
        id: 3,
        name: "Sam Brown",
        age: 19,
        major: "Physics"
    }
];

let min = 0, max = students.length;
let result2 = Math.floor(Math.random() * (max - min)) + min;
console.log(result2);

let stuInfo =document.getElementById("student-info");
stuInfo.innerHTML = `
    <p><strong>ID:</strong> ${students[result2].id}</p>
    <p><strong>Name:</strong> ${students[result2].name}</p>
    <p><strong>Age:</strong> ${students[result2].age}</p>
    <p><strong>Major:</strong> ${students[result2].major}</p>
`;