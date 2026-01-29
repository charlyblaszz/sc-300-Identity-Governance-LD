let currentIndex = 0;
let score = 0;

fetch("questions.json")
  .then(res => res.json())
  .then(data => {
    window.questions = data.questions || [data];
    loadQuestion();
  });

function loadQuestion() {
  const q = window.questions[currentIndex];

  document.getElementById("questionCounter").textContent =
    `Pregunta ${currentIndex + 1} de ${window.questions.length}`;

  document.getElementById("questionTitle").textContent = q.title;
  document.getElementById("questionText").innerHTML = q.text.replace(/\n/g, "<br>");

  // ===== IMAGEN =====
  const img = document.getElementById("questionImage");
  if (q.image) {
    img.src = q.image;
    img.style.display = "block";
  } else {
    img.style.display = "none";
  }

  // ===== RESOURCES (TABLA FLEXIBLE) =====
  const resTable = document.getElementById("resourcesTable");
  resTable.innerHTML = "";

  if (q.resources && q.resources.length > 0) {

    // Detectar si hay columna description
    const hasDescription = q.resources.some(r => r.description);

    if (hasDescription) {
      resTable.innerHTML = "<tr><th>Nombre</th><th>Tipo</th><th>Descripción</th></tr>";

      q.resources.forEach(r => {
        resTable.innerHTML += `
          <tr>
            <td>${r.name}</td>
            <td>${r.type}</td>
            <td>${r.description || ""}</td>
          </tr>
        `;
      });

    } else {
      resTable.innerHTML = "<tr><th>Nombre</th><th>Tipo</th></tr>";

      q.resources.forEach(r => {
        resTable.innerHTML += `
          <tr>
            <td>${r.name}</td>
            <td>${r.type}</td>
          </tr>
        `;
      });
    }
  }

  // ===== ANSWERS =====
  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.answers.forEach((a, idx) => {
    answersDiv.innerHTML += `
      <p><strong>${a.resource}</strong></p>
      <select id="answer-${idx}">
        ${a.options.map(o => `<option value="${o}">${o}</option>`).join("")}
      </select>
    `;
  });

  document.getElementById("explanation").style.display = "none";
}

document.getElementById("answerBtn").onclick = () => {
  const q = window.questions[currentIndex];
  let isCorrect = true;

  q.answers.forEach((a, idx) => {
    const selected = document.getElementById(`answer-${idx}`).value;
    if (selected !== a.correct) isCorrect = false;
  });

  if (isCorrect) score++;

  const exp = document.getElementById("explanation");
  exp.innerHTML = q.explanation;
  exp.style.display = "block";

  alert(isCorrect ? "✅ Correcto" : "❌ Incorrecto");
};

document.getElementById("nextBtn").onclick = () => {
  currentIndex++;

  if (currentIndex < window.questions.length) {
    loadQuestion();
  } else {
    showFinalScore();
  }
};

function showFinalScore() {
  const total = window.questions.length;
  const percent = Math.round((score / total) * 100);

  document.querySelector(".card").innerHTML = `
    <h2>Examen finalizado</h2>
    <p>Respuestas correctas: <strong>${score}</strong> de <strong>${total}</strong></p>
    <p>Puntaje: <strong>${percent}%</strong></p>
    <button onclick="location.reload()">Reiniciar</button>
  `;
}
