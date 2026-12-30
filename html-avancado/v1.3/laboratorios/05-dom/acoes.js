const botao = document.getElementById("adicionar");
const entrada = document.getElementById("novo");
const lista = document.getElementById("lista");
const aviso = document.getElementById("aviso");

botao.addEventListener("click", () => {
  const titulo = entrada.value.trim();
  if (!titulo) {
    aviso.textContent = "Introduza um título.";
    entrada.focus();
    return;
  }
  const item = document.createElement("li");
  item.textContent = titulo;
  lista.append(item);
  aviso.textContent = "Título adicionado.";
  entrada.value = "";
  entrada.focus();
});
