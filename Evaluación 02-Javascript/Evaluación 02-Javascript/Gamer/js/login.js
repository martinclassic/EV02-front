// Implementar login
const formLogin = document.getElementById("formLogin");
const mensaje = document.getElementById("mensaje");
const usuarioCorrecto = "martin.silva";
const claveCorrecta = "JS2026MS15";

formLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const clave = document.getElementById("clave").value.trim();

    if (usuario === "" || clave === "") {
        mensaje.textContent = "Debes completar todos los datos";
        mensaje.style.color = "red";
        return;
    }

    if (usuario = usuarioCorrecto && clave === claveCorrecta) {
        mensaje.textContent = "Acceso permitido. dirigiendo al formulario de inscripcion";
        mensaje.style.color = "green";
        localStorage.setItem("usuarioCreado", usuario);

        setTimeout(function() {
            window.location.href = "formulario.html";
        }, 2000);
        return;
    }

    mensaje.textContent = "Usuario y/o contraseña incorrectos";
    mensaje.style.color = "red";
});
     
