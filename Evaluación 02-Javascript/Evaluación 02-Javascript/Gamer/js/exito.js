// Página de éxito 

window.addEventListener("DOMContentLoaded", function() {
    const datosAlmacenados = localStorage.getItem("inscripcionGamer");
    const btnCerrar = document.getElementById("btnCerrar");

    if (!datosAlmacenados) {
        const tarjeta = document.querySelector(".card");
        if (tarjeta) {
            tarjeta.innerHTML = "<h1>Sin datos</h1><p>No se encontro la inscripcion. Regresa al inicio para iniciar sesion y completar el formulario.</p><button id=\"btnCerrar\">Volver al inicio</button>";
        }
    }

    const registro = datosAlmacenados ? JSON.parse(datosAlmacenados) : null;

    if (registro) {
        document.getElementById("datoUsuario").textContent = registro.usuario || "Invitado";
        document.getElementById("dato1").textContent = registro.nombre || "Sin datos";
        document.getElementById("dato2").textContent = registro.nickname || "Sin datos";
        document.getElementById("dato3").textContent = registro.edad || "Sin datos";
        document.getElementById("dato4").textContent = registro.juego || "Sin datos";
        document.getElementById("dato5").textContent = registro.region || "Sin datos";
        document.getElementById("dato6").textContent = registro.equipo || "Sin datos";
    }

    const btnCerrarFinal = document.getElementById("btnCerrar");
    if (btnCerrarFinal) {
        btnCerrarFinal.addEventListener("click", function() {
            localStorage.removeItem("usuarioCreado");
            localStorage.removeItem("inscripcionGamer");
            window.location.href = "login.html";
        });
    }
});
