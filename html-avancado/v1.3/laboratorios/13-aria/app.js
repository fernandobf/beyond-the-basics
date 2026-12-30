const botao = document.querySelector("#expansor");
const painel = document.querySelector("#resposta");
const estado = document.querySelector("#estado");
botao.hidden = false;
botao.addEventListener("click", () => {
  const abrir = painel.hidden;
  painel.hidden = !abrir;
  botao.setAttribute("aria-expanded", String(abrir));
  estado.textContent = abrir ? "Informação disponível." : "";
});
