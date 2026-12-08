const supabaseClient = window.supabase.createClient(
  window.SUPABASE_URL,
  window.SUPABASE_ANON_KEY
);

const loginForm = document.getElementById("loginForm");
const registroForm = document.getElementById("registroForm");
const mensaje = document.getElementById("mensajeAcceso");

function mostrarMensaje(texto, tipo = "info") {
  mensaje.className = `alert alert-${tipo} mt-3`;
  mensaje.textContent = texto;
}

// MOSTRAR INICIO DE SESIÓN
document.getElementById("mostrarLogin").addEventListener("click", () => {

  loginForm.classList.remove("d-none");
  registroForm.classList.add("d-none");

  mensaje.textContent = "";

});

// MOSTRAR REGISTRO
document.getElementById("mostrarRegistro").addEventListener("click", () => {

  registroForm.classList.remove("d-none");
  loginForm.classList.add("d-none");

  mensaje.textContent = "";

});

// INICIAR SESIÓN
loginForm.addEventListener("submit", async (e) => {

  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();

  const password = document.getElementById("loginPassword").value;

  const { error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    return mostrarMensaje(error.message, "danger");
  }

  window.location.href = "index.html";

});

// CREAR CUENTA
registroForm.addEventListener("submit", async (e) => {

  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();

  const email = document.getElementById("registroEmail").value.trim();

  const password = document.getElementById("registroPassword").value;

  if (password.length < 8) {

    return mostrarMensaje(
      "La contraseña debe tener al menos 8 caracteres.",
      "warning"
    );

  }

  const { data, error } = await supabaseClient.auth.signUp({

    email,
    password,

    options: {
      data: {
        nombre
      }
    }

  });

  if (error) {

    return mostrarMensaje(error.message, "danger");

  }

  if (data.session) {

    window.location.href = "index.html";

  } else {

    mostrarMensaje(
      "Cuenta creada. Revisa tu correo para confirmar el registro y después inicia sesión.",
      "success"
    );

  }

});