let questions = JSON.parse(localStorage.getItem("questions")) || []

function startQuiz(){

let quiz = document.getElementById("quiz")

questions.forEach((q,i)=>{

quiz.innerHTML += `
<p>${q.question}</p>

<label><input type="radio" name="q${i}" value="${q.a}">${q.a}</label><br>
<label><input type="radio" name="q${i}" value="${q.b}">${q.b}</label><br>
<label><input type="radio" name="q${i}" value="${q.c}">${q.c}</label><br>
<label><input type="radio" name="q${i}" value="${q.d}">${q.d}</label><br>
`

})

}

function submitQuiz(){

let name = document.getElementById("name").value
let district = document.getElementById("district").value
let whatsapp = document.getElementById("whatsapp").value

let data = {
name:name,
district:district,
whatsapp:whatsapp
}

fetch("GOOGLE_SCRIPT_URL",{
method:"POST",
body:JSON.stringify(data)
})

alert("Submitted")

}