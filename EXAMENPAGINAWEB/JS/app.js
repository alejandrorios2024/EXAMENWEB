document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("userForm");
    const mensaje = document.getElementById("mensaje");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const nombre = document.getElementById("userName").value.trim();
        const edad = document.getElementById("userAge").value.trim();
        const email = document.getElementById("userEmail").value.trim();
        const pais = document.getElementById("userPais").value.trim();

        if (!nombre || !edad || !email || !pais) {
            mensaje.textContent = "Por favor completa todos los campos.";
            mensaje.style.color = "red";
            return;
        }

        localStorage.setItem("nombreUsuario", nombre);

        mensaje.textContent = `¡Gracias por registrarte, ${nombre}!`;
        mensaje.style.color = "#92042f";

    });
});
