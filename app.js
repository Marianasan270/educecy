const db = window.supabase.createClient(
  window.SUPABASE_URL,
  window.SUPABASE_ANON_KEY
);

const mitos = [

  [
    "El embarazo puede ocurrir desde la primera relación sexual.",
    true,
    "Realidad: sí puede existir posibilidad de embarazo cuando hay exposición a espermatozoides."
  ],

  [
    "El consentimiento puede retirarse.",
    true,
    "Realidad: cualquier persona puede cambiar de opinión en cualquier momento."
  ],

  [
    "Todos los métodos anticonceptivos protegen contra ITS.",
    false,
    "Mito: el condón ayuda a reducir el riesgo de muchas ITS; otros métodos anticonceptivos no ofrecen esa protección."
  ],

  [
    "La presión de pareja es una forma válida de obtener consentimiento.",
    false,
    "Mito: el consentimiento debe ser libre, sin presión, amenazas ni manipulación."
  ]

];

const preguntas = [

  {
    q: "¿Qué significa consentimiento?",
    a: [
      "Una decisión libre e informada",
      "No decir nada",
      "Aceptar por presión"
    ],
    correcta: 0,
    explica: "El consentimiento debe ser libre, claro y puede retirarse."
  },

  {
    q: "¿Qué método ayuda a reducir el riesgo de muchas ITS?",
    a: [
      "Pastillas",
      "Condón",
      "Implante"
    ],
    correcta: 1,
    explica: "El condón ayuda a reducir el riesgo de muchas ITS y también puede prevenir embarazos si se usa correctamente."
  },

  {
    q: "¿Dónde conviene resolver dudas médicas personales?",
    a: [
      "En rumores de redes",
      "Con personal de salud",
      "En una encuesta anónima"
    ],
    correcta: 1,
    explica: "El personal de salud puede orientar según las necesidades individuales."
  },

  {
    q: "¿Qué hacer si alguien te presiona?",
    a: [
      "Aceptar por obligación",
      "Buscar apoyo de confianza",
      "Guardar silencio siempre"
    ],
    correcta: 1,
    explica: "Tus límites deben respetarse. Busca apoyo de una persona adulta de confianza o profesional."
  }

];

// CAMBIAR MÓDULOS
function mostrarModulo(id) {

  document.querySelectorAll(".module").forEach(x => {

    x.classList.toggle("d-none", x.id !== id);

  });

  document.querySelectorAll("#menuModulos .nav-link").forEach(x => {

    x.classList.toggle("active", x.dataset.target === id);

  });

}

// EVENTOS DEL MENÚ
document.getElementById("menuModulos").addEventListener("click", e => {

  const btn = e.target.closest("[data-target]");

  if (btn) {
    mostrarModulo(btn.dataset.target);
  }

});

// COMPROBAR SESIÓN
async function iniciar() {

  const {
    data: { session }
  } = await db.auth.getSession();

  if (!session) return;

  document.getElementById("contenidoProtegido")
    .classList.remove("d-none");

  document.getElementById("avisoAcceso")
    .classList.add("d-none");

  document.getElementById("estadoSesion").textContent =
    session.user.email;

  document.getElementById("accesoBtn")
    .classList.add("d-none");

  document.getElementById("salirBtn")
    .classList.remove("d-none");

  const {
    data: perfil,
    error
  } = await db
    .from("perfiles")
    .select("rol")
    .eq("id", session.user.id)
    .single();

  if (!error && perfil?.rol === "admin") {

    document.getElementById("adminMenu")
      .classList.remove("d-none");

  }

}

// CERRAR SESIÓN
document.getElementById("salirBtn").addEventListener("click", async () => {

  await db.auth.signOut();

  window.location.href = "index.html";

});

// MOSTRAR MITOS Y REALIDADES
const listaMitos = document.getElementById("listaMitos");

mitos.forEach(([texto, real, explicacion]) => {

  const col = document.createElement("div");

  col.className = "col-md-6";

  const card = document.createElement("article");

  card.className = "card p-3 h-100";

  const h = document.createElement("h3");

  h.className = "h5";

  h.textContent = texto;

  const b = document.createElement("button");

  b.className = "btn btn-outline-primary align-self-start";

  b.textContent = "Ver respuesta";

  const p = document.createElement("p");

  p.className = "mt-3 mb-0 d-none";

  p.textContent = `${real ? "REALIDAD" : "MITO"}: ${explicacion}`;

  b.addEventListener("click", () => {

    p.classList.toggle("d-none");

  });

  card.append(h, b, p);

  col.append(card);

  listaMitos.append(col);

});

// GENERAR PREGUNTAS
const preguntasQuiz = document.getElementById("preguntasQuiz");

preguntas.forEach((item, i) => {

  const field = document.createElement("fieldset");

  field.className = "card p-3 mb-3";

  const legend = document.createElement("legend");

  legend.className = "h5";

  legend.textContent = `${i + 1}. ${item.q}`;

  field.append(legend);

  item.a.forEach((op, j) => {

    const label = document.createElement("label");

    label.className = "form-check d-block";

    const input = document.createElement("input");

    input.type = "radio";

    input.name = `q${i}`;

    input.value = j;

    input.className = "form-check-input";

    input.required = true;

    const span = document.createElement("span");

    span.className = "form-check-label ms-2";

    span.textContent = op;

    label.append(input, span);

    field.append(label);

  });

  preguntasQuiz.append(field);

});

// CALIFICAR EVALUACIÓN
document.getElementById("quizForm").addEventListener("submit", e => {

  e.preventDefault();

  let score = 0;

  preguntas.forEach((item, i) => {

    const selected = document.querySelector(
      `input[name="q${i}"]:checked`
    );

    if (Number(selected.value) === item.correcta) {

      score++;

    }

  });

  const porcentaje = Math.round(
    score / preguntas.length * 100
  );

  const resultado = document.getElementById("resultadoQuiz");

  resultado.replaceChildren();

  const titulo = document.createElement("h3");

  titulo.textContent =
    `Resultado: ${score} de ${preguntas.length} (${porcentaje}%)`;

  const detalle = document.createElement("p");

  detalle.textContent =
    porcentaje >= 75
      ? "¡Buen trabajo! Sigue aprendiendo."
      : "Repasa los módulos y vuelve a intentarlo.";

  resultado.append(titulo, detalle);

  preguntas.forEach((item, i) => {

    const p = document.createElement("p");

    p.textContent = `${i + 1}. ${item.explica}`;

    resultado.append(p);

  });

});

// RESPUESTAS DE ORIENTACIÓN
const respuestas = {

  consentimiento:
    "El consentimiento es una decisión libre, clara e informada. Puede retirarse en cualquier momento. El silencio o la presión no significan consentimiento.",

  metodos:
    "Existen métodos de barrera, hormonales y de larga duración. La elección depende de cada persona; un profesional de salud puede explicar opciones y uso correcto. El condón ayuda a reducir el riesgo de muchas ITS.",

  ayuda:
    "Puedes solicitar orientación en un centro de salud o servicio para adolescentes. Confirma horarios y servicios directamente con la institución.",

  presion:
    "No tienes que hacer algo que no quieras. Tus límites deben respetarse. Si te sientes en riesgo, busca apoyo de una persona adulta de confianza o de personal especializado."

};

// MOSTRAR RESPUESTAS
document.getElementById("temasChat").addEventListener("click", e => {

  const btn = e.target.closest("[data-answer]");

  if (btn) {

    document.getElementById("respuestaChat").textContent =
      respuestas[btn.dataset.answer];

  }

});

// EJECUTAR
iniciar();