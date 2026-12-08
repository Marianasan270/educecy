const btnLogin = document.getElementById("btnLogin");
const btnRegistro = document.getElementById("btnRegistro");
const formLogin = document.getElementById("formLogin");
const formRegistro = document.getElementById("formRegistro");

btnLogin.addEventListener("click", () => {
    formLogin.classList.remove("oculto");
    formRegistro.classList.add("oculto");
    btnLogin.classList.add("activo");
    btnRegistro.classList.remove("activo");
});
btnRegistro.addEventListener("click", () => {
    formRegistro.classList.remove("oculto");
    formLogin.classList.add("oculto");
    btnRegistro.classList.add("activo");
    btnLogin.classList.remove("activo");
});