class BtbNota extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const raiz = this.attachShadow({ mode: "open" });
    const caixa = document.createElement("aside");
    const slot = document.createElement("slot");
    caixa.append(slot);
    raiz.append(caixa);
  }
}
customElements.define("btb-nota", BtbNota);
