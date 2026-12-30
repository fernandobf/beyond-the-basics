const estado = document.querySelector("#estado");
document.querySelector("#esquema").textContent = location.protocol;
document.querySelector("#consultar").addEventListener("click", async () => {
  estado.textContent = "A consultar…";
  try {
    const resposta = await fetch("./livro.json");
    if (!resposta.ok) {
      estado.textContent = "Resposta HTTP " + resposta.status + ". Verifique o caminho.";
      return;
    }
    const livro = await resposta.json();
    if (typeof livro.titulo !== "string" || typeof livro.disponivel !== "boolean") {
      estado.textContent = "Os dados não correspondem ao formato previsto.";
      return;
    }
    estado.textContent = livro.titulo + (livro.disponivel ? " · Disponível" : " · Indisponível");
  } catch (erro) {
    estado.textContent = location.protocol === "file:"
      ? "A leitura falhou. Compare com HTTP local e consulte a consola para identificar a causa."
      : "Não foi possível ler os dados. Verifique a rede e o conteúdo JSON.";
    console.error(erro);
  }
});
