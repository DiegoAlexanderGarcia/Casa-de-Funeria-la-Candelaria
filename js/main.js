/* ======================================================
    FUNERARIA LA CANDELARIA - JS PRINCIPAL
    Funciones:
    ✔ Menú hamburguesa
    ✔ Animaciones al hacer scroll
    ✔ Envío real de formulario con EmailJS
====================================================== */

// ================= MENÚ RESPONSIVE =================
const toggleBtn = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

toggleBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// ================= ANIMACIONES AL HACER SCROLL =================
const secciones = document.querySelectorAll(".section");

const mostrarSeccion = () => {
    const trigger = window.innerHeight * 0.85;

    secciones.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < trigger) {
            sec.classList.add("visible");
        }
    });
};

window.addEventListener("scroll", mostrarSeccion);
window.addEventListener("load", mostrarSeccion);

// ================= CONFIGURAR EMAILJS =================
// 👉 CREA CUENTA GRATIS EN https://www.emailjs.com/
// Reemplaza estos valores con los que te dé la plataforma

(function () {
    emailjs.init("TU_PUBLIC_KEY"); // ← pega aquí tu Public Key
})();

// ================= VALIDACIÓN + ENVÍO =================
document.getElementById("formContacto").addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (nombre.length < 3) {
        alert("El nombre debe tener al menos 3 caracteres");
        return;
    }

    if (!email.includes("@")) {
        alert("Correo electrónico no válido");
        return;
    }

    if (mensaje.length < 5) {
        alert("El mensaje es demasiado corto");
        return;
    }

    // Enviar correo usando EmailJS
    emailjs.send("TU_SERVICE_ID", "TU_TEMPLATE_ID", {
        from_name: nombre,
        from_email: email,
        message: mensaje
    })
        .then(() => {
            alert("Mensaje enviado correctamente. Te contactaremos pronto.");
            document.getElementById("formContacto").reset();
        })
        .catch(() => {
            alert("Hubo un error al enviar el mensaje. Intenta nuevamente.");
        });
});
