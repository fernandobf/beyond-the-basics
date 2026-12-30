const campo = document.querySelector("#texto");
const resultado = document.querySelector("#resultado");
document.querySelector("#ver").addEventListener("click", () => {
  resultado.textContent = campo.value;
});
