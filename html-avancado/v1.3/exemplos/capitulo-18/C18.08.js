const modelo = document.getElementById("cartao");
const cartao = modelo.content.cloneNode(true);
cartao.querySelector("h2").textContent = "História da Web";
cartao.querySelector("p").textContent = "Disponível para consulta.";
document.getElementById("catalogo").append(cartao);
