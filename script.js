// Obtenemos los elementos del DOM (HTML)
const emailInput = document.getElementById('emailInput');
const generateBtn = document.getElementById('generateBtn');
const resultMessage = document.getElementById('resultMessage');

const CORREO_AUTORIZADO = "ing.manuelhdzrubio@gmail.com";

function crearTokenFalso() {
    return Math.random().toString(36).substr(2, 8) + Math.random().toString(36).substr(2, 8);
}

// Evento que se dispara al hacer clic en el botón
generateBtn.addEventListener('click', function() {
    const correoIngresado = emailInput.value.trim();

    // Limpiamos mensajes anteriores
    resultMessage.textContent = "";
    resultMessage.className = "result"; 

    // Validamos si el campo está vacío
    if (correoIngresado === "") {
        resultMessage.textContent = "Por favor, ingresa un correo electrónico.";
        resultMessage.classList.add("error");
        return;
    }

    // Comparamos el correo ingresado con el autorizado
    if (correoIngresado === CORREO_AUTORIZADO) {
        const nuevoToken = crearTokenFalso();
        resultMessage.textContent = "¡Éxito! Tu token es: " + nuevoToken;
        resultMessage.classList.add("success");
    } else {
        resultMessage.textContent = "Error: Correo no autorizado. Intenta con el correo correcto.";
        resultMessage.classList.add("error");
    }
});