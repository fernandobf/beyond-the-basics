const titulo = document.querySelector("#titulo");
console.log("Script:", titulo.textContent);
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM pronto");
});
window.addEventListener("load", () => {
  console.log("Página carregada");
});
