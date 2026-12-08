// Pega aquí los datos PUBLICABLES de tu proyecto Supabase.
// Nunca coloques la clave service_role en archivos del navegador.

window.SUPABASE_URL = "https://aejixtjbzvxgqlyetimy.supabase.co";

window.SUPABASE_ANON_KEY ="sb_publishable_VY9AGaNtuLh3OJi2L4sQOA_dKRjxrV4";
// ======================================
// CONFIGURACIÓN DE SUPABASE
// ======================================

let supabaseClient = null;

function conectarSupabase() {

    if (supabaseClient) {
        return supabaseClient;
    }

    if (
        !window.SUPABASE_URL ||
        !window.SUPABASE_ANON_KEY ||
        window.SUPABASE_URL.includes("TU-PROYECTO") ||
        window.SUPABASE_ANON_KEY.includes("TU_CLAVE")
    ) {
        throw new Error("Primero configura la URL y la clave pública de Supabase en config.js.");
    }

    supabaseClient = window.supabase.createClient(
        window.SUPABASE_URL,
        window.SUPABASE_ANON_KEY
    );

    return supabaseClient;
}

// ======================================
// ELEMENTOS DEL HTML
// ======================================

const loginForm = document.getElementById("loginForm");
const registroForm = document.getElementById("registroForm");

const btnLogin = document.getElementById("mostrarLogin");
const btnRegistro = document.getElementById("mostrarRegistro");

const mensaje = document.getElementById("mensajeAcceso");

// ======================================
// MOSTRAR MENSAJES
// ======================================

function mostrarMensaje(texto, tipo = "info") {

    mensaje.className = `alert alert-${tipo} mt-3`;

    mensaje.textContent = texto;

}

// ======================================
// CAMBIAR A INICIAR SESIÓN
// ======================================

btnLogin.addEventListener("click", () => {

    loginForm.classList.remove("d-none");

    registroForm.classList.add("d-none");

    btnLogin.classList.add("btn-primary");
    btnLogin.classList.remove("btn-outline-primary");

    btnRegistro.classList.remove("btn-primary");
    btnRegistro.classList.add("btn-outline-primary");

    mensaje.textContent = "";

});

// ======================================
// CAMBIAR A CREAR CUENTA
// ======================================

btnRegistro.addEventListener("click", () => {

    registroForm.classList.remove("d-none");

    loginForm.classList.add("d-none");

    btnRegistro.classList.add("btn-primary");
    btnRegistro.classList.remove("btn-outline-primary");

    btnLogin.classList.remove("btn-primary");
    btnLogin.classList.add("btn-outline-primary");

    mensaje.textContent = "";

});

// ======================================
// INICIAR SESIÓN
// ======================================

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    try {

        const cliente = conectarSupabase();

        const email = document.getElementById("loginEmail").value.trim();

        const password = document.getElementById("loginPassword").value;

        mostrarMensaje("Iniciando sesión...", "info");

        const { error } = await cliente.auth.signInWithPassword({

            email: email,
            password: password

        });

        if (error) {
            throw error;
        }

        mostrarMensaje("Inicio de sesión correcto.", "success");

        window.location.href = "index.html";

    } catch (error) {

        mostrarMensaje(error.message, "danger");

    }

});

// ======================================
// CREAR CUENTA
// ======================================

registroForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    try {

        const cliente = conectarSupabase();

        const nombre = document.getElementById("nombre").value.trim();

        const email = document.getElementById("registroEmail").value.trim();

        const password = document.getElementById("registroPassword").value;

        if (password.length < 8) {

            throw new Error("La contraseña debe tener al menos 8 caracteres.");

        }

        mostrarMensaje("Creando cuenta...", "info");

        const { data, error } = await cliente.auth.signUp({

            email: email,

            password: password,

            options: {

                data: {
                    nombre: nombre
                }

            }

        });

        if (error) {
            throw error;
        }

        if (data.session) {

            mostrarMensaje("Cuenta creada correctamente.", "success");

            window.location.href = "index.html";

        } else {

            mostrarMensaje(
                "Cuenta creada. Revisa tu correo para confirmar el registro y después inicia sesión.",
                "success"
            );

        }

    } catch (error) {

        mostrarMensaje(error.message, "danger");

    }

});