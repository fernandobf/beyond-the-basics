const modal = document.querySelector("#modal");
const link = document.querySelector("#mais");
if (typeof modal.showModal === "function") {
  link.addEventListener("click", (evento) => {
    // Deixar alternativas do link (Ctrl/clique, etc.) disponíveis.
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey ||
        evento.altKey || evento.button !== 0) return;
    evento.preventDefault();
    modal.showModal();
  });
  modal.addEventListener("close", () => link.focus());
}
