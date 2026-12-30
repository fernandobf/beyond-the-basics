const livros = [
  { titulo: "HTML", resumo: "Estrutura e semântica." },
  { titulo: "HTTP", resumo: "Comunicação entre sistemas." }
];
const modelo = document.querySelector("#cartao");
const catalogo = document.querySelector("#catalogo");
for (const livro of livros) {
  const copia = modelo.content.cloneNode(true);
  copia.querySelector(".titulo").textContent = livro.titulo;
  copia.querySelector(".resumo").textContent = livro.resumo;
  catalogo.append(copia);
}
