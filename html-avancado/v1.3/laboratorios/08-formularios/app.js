const form = document.querySelector("#inscricao");
const estado = document.querySelector("#estado");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const dados = new FormData(form);
  estado.textContent = "Simulação válida; turno: " +
    (dados.get("turno") === "m" ? "manhã" : "tarde") + ".";
});
