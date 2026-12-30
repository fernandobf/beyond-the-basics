// Link oficial de pagamento da Hotmart.
const CHECKOUT_URL = 'https://pay.hotmart.com/S109306136D';
document.querySelectorAll("[data-checkout]").forEach(a => { a.href = CHECKOUT_URL; });
