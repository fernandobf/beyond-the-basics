const form = document.querySelector("#pedido");
const resultado = document.querySelector("#resultado");
form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  resultado.textContent = "Simulação concluída. Nenhum dado foi enviado.";
});
form.hidden = false;
