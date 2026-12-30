const form = document.getElementById("inscricao");
const oficina = document.getElementById("oficina");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (oficina.value === "web") {
    oficina.setAttribute("aria-invalid", "true");
    mensagem.textContent = "Sem vagas. Escolha leitura digital.";
    oficina.focus();
    return;
  }
  oficina.removeAttribute("aria-invalid");
  mensagem.textContent = "Inscrição fictícia concluída.";
});
oficina.addEventListener("change", () => {
  oficina.removeAttribute("aria-invalid");
  mensagem.textContent = "";
});
form.hidden = false;
