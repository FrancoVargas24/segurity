let todasLasPreguntas = [];
const numeroGrupo1 = document.getElementById("grupoSelect");

fetch('./preguntas.json')
  .then(response => response.json())
  .then(preguntas => {
    todasLasPreguntas = preguntas;

    numeroGrupo1.addEventListener("change", (e) => {
      mostrarSegunSeleccion(e.target.value);
    });
  })
  .catch(error => console.error('Error al cargar el JSON:', error));


function mostrarSegunSeleccion(valor) {
  if (valor === "0") {
    alert("Seleccioná un tema válido.");
  } else if (todasLasPreguntas[`tema${valor}`]) {
    mostrarPreguntasLista(todasLasPreguntas[`tema${valor}`]);
  } else {
    alert("Tema no encontrado.");
  }
}


function obtenerPreguntasAleatorias(preguntas, cantidad) {
  const preguntasCopia = [...preguntas];
  const seleccionadas = [];

  while (seleccionadas.length < cantidad && preguntasCopia.length > 0) {
    const indiceAleatorio = Math.floor(Math.random() * preguntasCopia.length);
    seleccionadas.push(preguntasCopia[indiceAleatorio]);
    preguntasCopia.splice(indiceAleatorio, 1);
  }

  return seleccionadas;
}


function crearOpcionDiv(opcion, j, i, correcta) {
  const wrapper = document.createElement("div");
  wrapper.classList.add("form-check", "opcion-btn");
  wrapper.style.cursor = "pointer";
  wrapper.style.borderRadius = "8px";
  wrapper.style.padding = "10px 14px";
  wrapper.style.marginTop = "8px";
  wrapper.style.border = "1px solid #5e5b5b";
  wrapper.style.transition = "background 0.15s";

  wrapper.innerHTML = `
    <input class="form-check-input" type="radio" name="pregunta${i}" id="p${i}o${j}" value="${j}" style="pointer-events:none;">
    <label class="form-check-label" for="p${i}o${j}" style="cursor:pointer; width:100%;">${opcion}</label>
  `;

  wrapper.addEventListener("mouseenter", () => {
    if (!wrapper.closest(".pregunta-bloque").dataset.respondida) {
      wrapper.style.background = "rgba(255,255,255,0.07)";
    }
  });
  wrapper.addEventListener("mouseleave", () => {
    if (!wrapper.closest(".pregunta-bloque").dataset.respondida) {
      wrapper.style.background = "";
    }
  });

  wrapper.addEventListener("click", () => {
    const preguntaDiv = wrapper.closest(".pregunta-bloque");
    if (preguntaDiv.dataset.respondida) return;

    preguntaDiv.dataset.respondida = "true";

    const radio = wrapper.querySelector("input[type=radio]");
    radio.checked = true;

    const todasOpciones = preguntaDiv.querySelectorAll(".opcion-btn");

    if (j === correcta) {
      wrapper.style.background = "rgba(75, 250, 75, 0.18)";
      wrapper.style.border = "1px solid rgb(75, 250, 75)";
      wrapper.querySelector("label").classList.add("correct");
      mostrarFeedback(preguntaDiv, true);
    } else {
      wrapper.style.background = "rgba(255, 60, 60, 0.18)";
      wrapper.style.border = "1px solid red";
      wrapper.querySelector("label").classList.add("incorrect");

      const correctaDiv = todasOpciones[correcta];
      correctaDiv.style.background = "rgba(75, 250, 75, 0.18)";
      correctaDiv.style.border = "1px solid rgb(75, 250, 75)";
      correctaDiv.querySelector("label").classList.add("correct");

      mostrarFeedback(preguntaDiv, false);
    }

    todasOpciones.forEach(op => {
      op.dataset.respondida = "true";
      op.style.cursor = "default";
    });
  });

  return wrapper;
}


function mostrarFeedback(preguntaDiv, esCorrecta) {
  const feedbackAnterior = preguntaDiv.querySelector(".feedback-inline");
  if (feedbackAnterior) feedbackAnterior.remove();

  const feedback = document.createElement("div");
  feedback.classList.add("feedback-inline", "mt-3", "p-2");
  feedback.style.borderRadius = "6px";
  feedback.style.fontWeight = "bold";
  feedback.style.textAlign = "center";

  if (esCorrecta) {
    feedback.style.background = "rgba(75, 250, 75, 0.15)";
    feedback.style.color = "rgb(75, 250, 75)";
    feedback.style.border = "1px solid rgb(75, 250, 75)";
    feedback.textContent = "✅ ¡Correcto!";
  } else {
    feedback.style.background = "rgba(255, 60, 60, 0.15)";
    feedback.style.color = "#ff6b6b";
    feedback.style.border = "1px solid #ff6b6b";
    feedback.textContent = "❌ Incorrecto";
  }

  preguntaDiv.appendChild(feedback);
}


function mostrarPreguntasLista(preguntas) {
  const form = document.getElementById("quizForm");
  const result = document.getElementById("result");
  const questionsDiv = document.getElementById("questions");
  questionsDiv.innerHTML = '';
  result.innerHTML = '';

  const btnEnviar = document.querySelector("button[type=submit]");
  if (btnEnviar) btnEnviar.style.display = "none";

  preguntas.forEach((pregunta, i) => {
    const div = document.createElement("div");
    div.classList.add("mb-4", "p-3", "fondo", "shadow-sm", "pregunta-bloque");

    div.innerHTML = `<strong>${pregunta.texto}</strong><br>
    <img src="../images/${pregunta.multiple}/image${pregunta.id}.png" class="img-fluid rounded d-block mx-auto" alt="Imagen de la pregunta ${i}">
    `;

    pregunta.opciones.forEach((opcion, j) => {
      const opcionDiv = crearOpcionDiv(opcion, j, i, pregunta.correcta);
      div.appendChild(opcionDiv);
    });

    questionsDiv.appendChild(div);
  });

  form.onsubmit = function (e) {
    e.preventDefault();
  };
}
