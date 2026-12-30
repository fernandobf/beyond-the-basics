const form = document.querySelector("#livro");
const lista = document.querySelector("#livros");
const campo = document.querySelector("#titulo");
const estado = document.querySelector("#estado");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const titulo = campo.value.trim();
  if (!titulo) return;
  const item = document.createElement("li");
  item.textContent = titulo;
  lista.append(item);
  estado.textContent = lista.children.length + " livros";
  form.reset();
  campo.focus();
});
