// Link oficial de pagamento da Hotmart.
const CHECKOUT_URL = 'https://pay.hotmart.com/S109306136D';

// Campanha de lançamento. Confirme o cupom, o valor e a validade na Hotmart.
// expiresAt: informe a data/hora REAL de término em ISO 8601 (com fuso).
// null mantém a oferta ativa até ser desativada manualmente em enabled.
const LAUNCH_CAMPAIGN = Object.freeze({
  enabled: true,
  originalPrice: 24.90,
  discountPercent: 50,
  coupon: 'LANCAMENTO50',
  expiresAt: null,
  modalDelayMs: 5000,
});

document.querySelectorAll('[data-checkout]').forEach(a => { a.href = CHECKOUT_URL; });

function campaignIsActive(campaign, now = Date.now()) {
  if (!campaign.enabled || !campaign.coupon || !Number.isFinite(campaign.originalPrice) ||
      campaign.originalPrice <= 0 || !Number.isFinite(campaign.discountPercent) ||
      campaign.discountPercent <= 0 || campaign.discountPercent > 100) return false;
  if (campaign.expiresAt === null) return true;
  const expiry = Date.parse(campaign.expiresAt);
  return Number.isFinite(expiry) && now < expiry;
}

if (campaignIsActive(LAUNCH_CAMPAIGN)) {
  const formatPrice = n => new Intl.NumberFormat('pt-PT', {
    style: 'currency', currency: 'EUR'
  }).format(n);
  const c = LAUNCH_CAMPAIGN;
  const discounted = Math.round(c.originalPrice * (100 - c.discountPercent)) / 100;
  const setText = (selector, value) => document.querySelectorAll(selector)
    .forEach(el => { el.textContent = value; });

  setText('[data-discount]', c.discountPercent + '%');
  setText('[data-original-price]', formatPrice(c.originalPrice));
  setText('[data-promo-price]', formatPrice(discounted));
  setText('[data-coupon]', c.coupon);
  document.querySelectorAll('[data-campaign]').forEach(el => { el.hidden = false; });
  // Os CTAs iniciais conduzem à oferta, para que o leitor veja o cupom.
  document.querySelectorAll('[data-early-cta]').forEach(a => { a.href = '#comprar'; });

  async function copyCoupon(button) {
    const status = button.closest('.launch-offer, .launch-dialog-body').querySelector('[data-copy-status]');
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(c.coupon);
        copied = true;
      }
    } catch { /* clipboard indisponível: usar seleção alternativa */ }
    if (!copied) {
      const field = document.createElement('textarea');
      field.value = c.coupon;
      field.readOnly = true;
      field.style.cssText = 'position:fixed;left:0;top:0;opacity:0;';
      button.parentElement.append(field);
      field.select();
      try { copied = document.execCommand('copy'); } catch { /* usar cópia manual */ }
      field.remove();
      button.focus();
    }
    status.textContent = copied ? 'Cupom copiado!' : 'Selecione e copie o código manualmente.';
  }
  document.querySelectorAll('[data-copy-coupon]').forEach(button => {
    button.addEventListener('click', () => copyCoupon(button));
  });

  const dialog = document.getElementById('launch-dialog');
  if (dialog && typeof dialog.showModal === 'function') {
    const storageKey = 'btb-launch-seen:' + c.coupon;
    const wasSeen = () => {
      try { return sessionStorage.getItem(storageKey) === '1'; } catch { return false; }
    };
    let previousFocus;
    let seenThisPage = false;
    const show = () => {
      if (seenThisPage || wasSeen() || !campaignIsActive(c) || dialog.open || document.hidden) return;
      previousFocus = document.activeElement;
      dialog.showModal();
      seenThisPage = true;
      try { sessionStorage.setItem(storageKey, '1'); } catch { /* uma vez por página */ }
    };
    dialog.querySelector('[data-close-dialog]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => {
      if (previousFocus && previousFocus !== document.body && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    });
    if (!wasSeen()) window.setTimeout(show, c.modalDelayMs);
  }
  // Retire a oferta da página aberta quando a validade terminar.
  if (c.expiresAt !== null) {
    const untilExpiry = Date.parse(c.expiresAt) - Date.now();
    const hideExpired = () => {
      if (campaignIsActive(c)) return;
      document.querySelectorAll('[data-campaign]').forEach(el => { el.hidden = true; });
      document.querySelectorAll('[data-early-cta]').forEach(a => { a.href = CHECKOUT_URL; });
      if (dialog?.open) dialog.close();
    };
    window.setTimeout(hideExpired, Math.max(0, Math.min(untilExpiry, 2147483647)));
    window.setInterval(hideExpired, 60000);
  }
}
