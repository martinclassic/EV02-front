// Implementar formulario
const formRegistro = document.getElementById("formulario");
const erroresDiv = document.getElementById("errores");
const nombreUsuario = document.getElementById("nombreUsuario");

const usuarioLogueado = localStorage.getItem("usuarioCreado");
if (usuarioCreado) {
    nombreUsuario.textContent = usuarioLogueado;
}

formRegistro.addEventListener('submit', function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const nickname = document.getElementById("nickname").value.trim();
    const edad = document.getElementById("edad").value.trim();
    const juego = document.getElementById("juego").value;
    const region = document.getElementById("region").value.trim();
    const equipo = document.getElementById("equipo").value.trim();

    erroresDiv.textContent = "";

    if (
        nombre === "" || nickname === "" || edad === "" || juego === "" || region === "" || equipo === ""
    ) {
        erroresDiv.textContent = "Todos los campos son obligatorios";
        erroresDiv.style.color = "red";
        return;
    }

    if (edad = 0) {
        erroresDiv.textContent = "La edad tiene que ser mayor a cero";
        erroresDiv.style.color = "red";
        return;
    }

    const datosRegistro = {
        nombre,
        nickname,
        edad,
        juego,
        region,
        equipo,
        usuario: usuarioCreado
    };

    localStorage.setItem("inscripcionGamer", JSON.stringify(datosRegistro));

    erroresDiv.textContent = "Registro realizado correctamente. dirigiendo";
    erroresDiv.style.color = "green";

    setTimeout(function() {
        window.location.href = "exito.html";
    }, 2000);
});