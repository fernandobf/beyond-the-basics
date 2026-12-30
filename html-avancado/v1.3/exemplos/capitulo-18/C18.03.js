const modelo = document.querySelector("#cartao");
const copia = modelo.content.cloneNode(true);
copia.querySelector(".titulo").textContent = "HTML";
copia.querySelector(".resumo").textContent = "Semântica e prática.";
document.querySelector("#catalogo").append(copia);
