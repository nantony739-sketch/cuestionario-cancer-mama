const preguntas = [
  {
    texto: "¿Qué estructuras de la mama transportan la leche hacia el pezón?",
    opciones: [
      "Lobulillos",
      "Conductos galactóforos",
      "Ganglios axilares",
      "Tejido conectivo"
    ],
    correcta: 1,
    explicacion: "Los conductos galactóforos transportan la leche hacia el pezón. Los lobulillos son las glándulas que la producen."
  },
  {
    texto: "¿Cuál de estos es un factor de riesgo del cáncer de mama?",
    opciones: [
      "Vivir en ciudad",
      "Dormir pocas horas",
      "Genética BRCA",
      "Tener ojos claros"
    ],
    correcta: 2,
    explicacion: "Los factores de riesgo mencionados son: edad mayor a 50 años, genética BRCA y obesidad."
  },
  {
    texto: "¿Cuál es un factor protector frente al cáncer de mama?",
    opciones: [
      "Obesidad",
      "Edad mayor a 50 años",
      "Genética BRCA",
      "Lactancia materna"
    ],
    correcta: 3,
    explicacion: "Los factores protectores son la lactancia materna, el ejercicio y la dieta sana."
  },
  {
    texto: "¿Qué cambio en la piel es un signo de alarma?",
    opciones: [
      "Piel de naranja o hundimientos",
      "Pecas nuevas",
      "Resequedad leve",
      "Vello más grueso"
    ],
    correcta: 0,
    explicacion: "La piel de naranja o los hundimientos son signos de alarma, junto con el nódulo duro, la asimetría o retracción del pezón y la secreción sanguinolenta."
  },
  {
    texto: "¿Cómo se llama el carcinoma que está localizado dentro del conducto o del lobulillo?",
    opciones: [
      "Carcinoma infiltrante",
      "Carcinoma in situ",
      "Carcinoma metastásico",
      "Carcinoma triple negativo"
    ],
    correcta: 1,
    explicacion: "El carcinoma in situ está localizado dentro del conducto o del lobulillo y no invade el tejido de alrededor."
  },
  {
    texto: "¿Qué tipo de carcinoma invade el tejido mamario circundante?",
    opciones: [
      "Carcinoma in situ",
      "Carcinoma hormonal",
      "Carcinoma infiltrante",
      "Carcinoma quístico"
    ],
    correcta: 2,
    explicacion: "El carcinoma infiltrante invade el tejido mamario que lo rodea."
  },
  {
    texto: "¿Cuál de estos es un subtipo molecular del cáncer de mama?",
    opciones: [
      "Doble neutro",
      "Cuádruple positivo",
      "Mixto benigno",
      "Triple negativo"
    ],
    correcta: 3,
    explicacion: "Los subtipos moleculares son: Luminal, HER2 positivo y Triple Negativo."
  },
  {
    texto: "¿Qué caracteriza al estadio III en la clasificación TNM?",
    opciones: [
      "Ganglios axilares afectados",
      "Tumor local temprano",
      "Metástasis a distancia",
      "Cáncer no invasivo"
    ],
    correcta: 0,
    explicacion: "En el estadio III hay ganglios axilares afectados. El estadio 0 es no invasivo, los I-II son tumor local temprano y el IV es metástasis a distancia."
  },
  {
    texto: "¿Qué estudio confirma el diagnóstico de cáncer de mama?",
    opciones: [
      "Mamografía digital",
      "Ecografía mamaria",
      "Biopsia confirmatoria",
      "Resonancia magnética"
    ],
    correcta: 2,
    explicacion: "La biopsia es el estudio confirmatorio. La mamografía, la ecografía y la resonancia ayudan a detectar y evaluar."
  },
  {
    texto: "¿Desde qué edad se recomienda la mamografía anual?",
    opciones: [
      "30 años",
      "40 años",
      "50 años",
      "60 años"
    ],
    correcta: 1,
    explicacion: "La presentación recomienda la mamografía anual desde los 40 años."
  },
  {
    texto: "¿Cuántos minutos de ejercicio semanal se recomiendan para prevenir?",
    opciones: [
      "60 minutos",
      "100 minutos",
      "150 minutos",
      "300 minutos"
    ],
    correcta: 2,
    explicacion: "Se recomiendan 150 minutos de ejercicio a la semana, junto con alimentación balanceada y evitar tabaco y alcohol."
  },
  {
    texto: "¿Cuál de estos tratamientos actúa de forma localizada?",
    opciones: [
      "Quimioterapia",
      "Hormonoterapia",
      "Inmunoterapia",
      "Radioterapia"
    ],
    correcta: 3,
    explicacion: "La radioterapia es localizada. La quimioterapia es sistémica, es decir, actúa en todo el cuerpo."
  },
  {
    texto: "¿Cuál de estas complicaciones afecta específicamente al brazo del lado tratado?",
    opciones: [
      "Alopecia",
      "Radiodermitis",
      "Linfedema",
      "Náuseas"
    ],
    correcta: 2,
    explicacion: "El linfedema aparece en el brazo afectado, y por eso se previene en el posoperatorio."
  },
  {
    texto: "¿Qué porcentaje de los casos de cáncer de mama ocurre en hombres?",
    opciones: [
      "Menos del 1%",
      "10%",
      "25%",
      "50%"
    ],
    correcta: 0,
    explicacion: "Menos del 1% de los casos ocurre en varones. Los signos clave son un bulto indoloro retroareolar y la retracción del pezón."
  },
  {
    texto: "¿Qué porcentaje de los casos ocurre sin antecedentes familiares?",
    opciones: [
      "20%",
      "50%",
      "65%",
      "80%"
    ],
    correcta: 3,
    explicacion: "El 80% ocurre sin antecedentes familiares, así que cualquier persona debe hacerse sus revisiones. Además, los golpes o desodorantes no lo provocan."
  }
];

// ----- Estado -----
let indiceActual = 0;
let puntos = 0;
let respondida = false;

// ----- Elementos -----
const fondoEl = document.getElementById("fondo");
const bienvenidaEl = document.getElementById("bienvenida");
const quizEl = document.getElementById("quiz");
const resultadoEl = document.getElementById("resultado");
const btnInicio = document.getElementById("btn-inicio");
const comenzarBtn = document.getElementById("comenzar");
const progresoEl = document.getElementById("progreso");
const barraEl = document.getElementById("barra-llena");
const preguntaEl = document.getElementById("pregunta");
const opcionesEl = document.getElementById("opciones");
const explicacionEl = document.getElementById("explicacion");
const siguienteBtn = document.getElementById("siguiente");
const puntajeEl = document.getElementById("puntaje");
const mensajeEl = document.getElementById("mensaje");
const reiniciarBtn = document.getElementById("reiniciar");

// ----- Fondo animado con elementos flotantes -----
function crearFondo() {
  const simbolos = ["🎀", "💗", "🌸", "✨", "💖"];
  for (let i = 0; i < 18; i++) {
    const b = document.createElement("span");
    b.className = "burbuja";
    b.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
    b.style.left = Math.random() * 100 + "%";
    b.style.fontSize = 18 + Math.random() * 30 + "px";
    b.style.animationDuration = 8 + Math.random() * 10 + "s";
    b.style.animationDelay = Math.random() * 10 + "s";
    fondoEl.appendChild(b);
  }
}

// ----- Cambiar de pantalla -----
function mostrarPantalla(pantalla) {
  [bienvenidaEl, quizEl, resultadoEl].forEach((p) => p.classList.add("oculto"));
  pantalla.classList.remove("oculto");

  // Reinicia la animación de entrada
  pantalla.style.animation = "none";
  void pantalla.offsetWidth;
  pantalla.style.animation = "";

  // El botón flotante solo aparece fuera de la bienvenida
  btnInicio.classList.toggle("oculto", pantalla === bienvenidaEl);
}

// ----- Mostrar pregunta -----
function mostrarPregunta() {
  const actual = preguntas[indiceActual];
  respondida = false;

  progresoEl.textContent = `Pregunta ${indiceActual + 1} de ${preguntas.length}`;
  barraEl.style.width = `${(indiceActual / preguntas.length) * 100}%`;
  preguntaEl.textContent = actual.texto;

  // Reinicia la animación del título de la pregunta
  preguntaEl.style.animation = "none";
  void preguntaEl.offsetWidth;
  preguntaEl.style.animation = "";

  opcionesEl.innerHTML = "";
  explicacionEl.classList.add("oculto");
  siguienteBtn.textContent =
    indiceActual === preguntas.length - 1 ? "Ver resultado 🎀" : "Siguiente ➜";

  actual.opciones.forEach((texto, i) => {
    const boton = document.createElement("button");
    boton.textContent = texto;
    boton.classList.add("opcion");
    boton.style.animationDelay = `${i * 0.1}s`; // aparecen una por una
    boton.addEventListener("click", () => elegirOpcion(i));
    opcionesEl.appendChild(boton);
  });
}

// ----- Elegir opción -----
function elegirOpcion(elegida) {
  if (respondida) return;
  respondida = true;

  const actual = preguntas[indiceActual];
  const botones = document.querySelectorAll(".opcion");

  botones.forEach((b) => (b.disabled = true));
  botones[actual.correcta].classList.add("correcta");

  if (elegida === actual.correcta) {
    puntos++;
  } else {
    botones[elegida].classList.add("incorrecta");
  }

  barraEl.style.width = `${((indiceActual + 1) / preguntas.length) * 100}%`;
  explicacionEl.textContent = actual.explicacion;
  explicacionEl.classList.remove("oculto");
}

// ----- Resultado final -----
function mostrarResultado() {
  mostrarPantalla(resultadoEl);
  puntajeEl.textContent = `${puntos} / ${preguntas.length}`;

  const porcentaje = puntos / preguntas.length;
  if (porcentaje >= 0.9) {
    mensajeEl.textContent = "¡Excelente! Conoces muy bien el cáncer de mama.";
  } else if (porcentaje >= 0.6) {
    mensajeEl.textContent = "¡Muy bien! Repasa los puntos que fallaste.";
  } else {
    mensajeEl.textContent = "Sigue aprendiendo: la información puede salvar vidas.";
  }
}

// ----- Empezar o reiniciar -----
function empezarQuiz() {
  indiceActual = 0;
  puntos = 0;
  mostrarPantalla(quizEl);
  mostrarPregunta();
}

// ----- Botones -----
comenzarBtn.addEventListener("click", empezarQuiz);
reiniciarBtn.addEventListener("click", empezarQuiz);

btnInicio.addEventListener("click", () => mostrarPantalla(bienvenidaEl));

siguienteBtn.addEventListener("click", () => {
  if (!respondida) {
    alert("Elige una opción primero");
    return;
  }
  if (indiceActual < preguntas.length - 1) {
    indiceActual++;
    mostrarPregunta();
  } else {
    mostrarResultado();
  }
});

// ----- Iniciar -----
crearFondo();
