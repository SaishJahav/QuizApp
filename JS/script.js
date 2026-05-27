let currentIndex = 0;

let scorecount = 0;

const option1 = document.getElementById("opt1");

const option2 = document.getElementById("opt2");

const option3 = document.getElementById("opt3");

const option4 = document.getElementById("opt4");

const score = document.getElementById("score");

const next = document.getElementById("next");

const rst = document.getElementById("restart");

const question = [
    {
        question: "What's The Capital Of India",
        options:["Maharastra","Delhi","Banglore","Keralam"],
        answer:"Delhi"

    },

     {
        question: "2 + 2 = ?",
        options:["3","1","5","4"],
        answer:"4"

    },

     {
        question: "What's The Capital Of Maharashtra ?",
        options:["Pune","Baramati","Mumbai","Nashik"],
        answer:"Mumbai"

    }
]

function loadquestion() {
    option1.textContent = question[currentIndex].options[0];
    option2.textContent = question[currentIndex].options[1];
    option3.textContent = question[currentIndex].options[2];
    option4.textContent = question[currentIndex].options[3];

    document.getElementById("question").textContent = question[currentIndex].question
};

loadquestion();

option1.addEventListener("click", function(){
    if(option1.textContent === question[currentIndex].answer){
        scorecount++;
        score.textContent = "Score: " + scorecount;
        option1.style.backgroundColor = "green";
    } else {
        option1.style.backgroundColor = "red";
    }
    option1.disabled = true;
    option2.disabled = true;
    option3.disabled = true;
    option4.disabled = true;
});

option2.addEventListener("click", function(){
    if(option2.textContent === question[currentIndex].answer){
        scorecount++;
        score.textContent = "Score: " + scorecount;
        option2.style.backgroundColor = "green";
    } else {
        option2.style.backgroundColor = "red";
    }
    option1.disabled = true;
    option2.disabled = true;
    option3.disabled = true;
    option4.disabled = true;

});

option3.addEventListener("click", function(){
    if(option3.textContent === question[currentIndex].answer){
        scorecount++;
        score.textContent = "Score: " + scorecount;
        option3.style.backgroundColor = "green";
    } else {
        option3.style.backgroundColor = "red";
    }
    option1.disabled = true;
    option2.disabled = true;
    option3.disabled = true;
    option4.disabled = true;

});

option4.addEventListener("click", function(){
    if(option4.textContent === question[currentIndex].answer){
        scorecount++;
        score.textContent = "Score: " + scorecount;
        option4.style.backgroundColor = "green";
    } else {
        option4.style.backgroundColor = "red";
    }
    option1.disabled = true;
    option2.disabled = true;
    option3.disabled = true;
    option4.disabled = true;

});

next.addEventListener("click", function(){

    currentIndex++;

    option1.disabled = false;
    option2.disabled = false;
    option3.disabled = false;
    option4.disabled = false;
   

    option1.style.backgroundColor="";
    option2.style.backgroundColor="";
    option3.style.backgroundColor="";
    option4.style.backgroundColor="";

    if(currentIndex < question.length){
        loadquestion();
    }
    else{
        alert("Quiz Over ! Your Score Is : " + scorecount + "/" + question.length);
    }

});

rst.addEventListener("click", function(){
    currentIndex = 0;
    scorecount = 0;
    score.textContent ="Score : "+ 0;

    option1.disabled = false;
    option2.disabled = false;
    option3.disabled = false;
    option4.disabled = false;

    option1.style.backgroundColor="";
    option2.style.backgroundColor="";
    option3.style.backgroundColor="";
    option4.style.backgroundColor="";

    loadquestion();

});