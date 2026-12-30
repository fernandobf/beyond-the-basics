const botao = document.querySelector("#expansor");
const painel = document.querySelector("#resposta");
botao.addEventListener("click", () => {
  const abrir = painel.hidden;
  painel.hidden = !abrir;
  botao.setAttribute("aria-expanded", String(abrir));
});
