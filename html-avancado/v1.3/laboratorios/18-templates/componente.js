class EstadoLivro extends HTMLElement {
  constructor() {
    super();
    const raiz = this.attachShadow({ mode: "open" });
    const caixa = document.createElement("p");
    const slot = document.createElement("slot");
    caixa.append(slot);
    raiz.append(caixa);
  }
}
customElements.define("estado-livro", EstadoLivro);
