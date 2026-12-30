const campo = document.querySelector("#codigo");
campo.addEventListener("input", () => {
  campo.setCustomValidity("");
  if (campo.value && !/^[A-Z]{2}[0-9]{3}$/.test(campo.value)) {
    campo.setCustomValidity("Use duas letras e três algarismos.");
  }
});
