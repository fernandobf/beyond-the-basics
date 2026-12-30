const botao = document.querySelector("#atualizar");
const mensagem = document.querySelector("#mensagem");
botao.addEventListener("click", () => {
  mensagem.textContent = "Consulte o horário da biblioteca.";
});
botao.hidden = false;
