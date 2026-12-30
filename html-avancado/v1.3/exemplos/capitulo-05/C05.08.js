const lista = document.querySelectorAll("li");
const nova = document.createElement("li");
nova.textContent = "História da acessibilidade";
document.querySelector("ul")?.append(nova);
console.log(lista.length);
