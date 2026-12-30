const form = document.getElementById("pesquisa");
const saida = document.getElementById("saida");
form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const dados = new FormData(form, evento.submitter);
  const linhas = [...dados.entries()].map(
    ([chave, valor]) => chave + ": " + valor
  );
  saida.textContent = linhas.join("\n");
});
