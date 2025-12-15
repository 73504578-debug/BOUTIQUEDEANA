const enviarBtn = document.getElementById("enviar-btn");
const estado = document.getElementById("estado-envio");

enviarBtn.addEventListener("click", () => {
  // Reiniciar mensaje
  estado.textContent = "";

  // Mostrar nuevo mensaje
  estado.textContent = "📩 Mensaje enviado correctamente. Nos pondremos en contacto contigo en breve.";
  estado.style.color = "green";

  // Limpiar formulario
  const campos = document.querySelectorAll(".contact-form input, .contact-form textarea");
  campos.forEach(campo => campo.value = "");

  // Ocultar mensaje luego de 4 segundos
  setTimeout(() => {
    estado.textContent = "";
  }, 4000);
});
