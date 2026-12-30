const menu = document.querySelector('#menu');
const toggle = document.querySelector('#toggle');
function showMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('visible', open);
}
toggle.addEventListener('click', () => showMenu(!menu.classList.contains('visible')));
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) showMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('visible')) {
    showMenu(false);
    toggle.focus();
  }
});
const dialog = document.querySelector('#filme');
const video = dialog.querySelector('video');
if (dialog.showModal) {
  document.querySelector('#play').addEventListener('click', e => {
    e.preventDefault();
    dialog.showModal();
    video.play().catch(() => { /* Controlos nativos disponíveis. */ });
  });
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => video.pause());
}
document.documentElement.classList.add('js');

const form = document.querySelector('#pedido');
const fields = form.querySelector('fieldset');
const statusBox = document.querySelector('#aviso');
const endpoint = (window.EBOOK_ENDPOINT || '').trim();
const demo = window.PREVIA_LOCAL === true;
const ready = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint);
fields.disabled = !(demo || ready);
if (demo) statusBox.textContent = 'Demonstração local. Use dados fictícios. Nada será guardado ou enviado.';
else if (!ready) statusBox.textContent = 'O formulário ainda não está ativo. Pode pedir o livro por email ao autor.';
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (fields.disabled || !(ready || demo)) return;
  const data = new URLSearchParams(new FormData(form));
  data.set('versao','FW-1');
  const name = data.get('nome').trim();
  if (!/^[\p{L}][\p{L}\p{M} ’'\-]{0,59}$/u.test(name) || !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(data.get('email'))) {
    statusBox.textContent = 'Confirme o nome e indique um endereço de email válido.';
    return;
  }
  fields.disabled = true;
  statusBox.textContent = 'A processar o pedido…';
  const control = new AbortController();
  const timer = setTimeout(() => control.abort(), 30000);
  try {
    let result = {ok:true, mail:'demo'};
    if (!demo) {
      const response = await fetch(endpoint, {method:'POST', body:data, credentials:'omit', referrerPolicy:'no-referrer',signal:control.signal});
      if (!response.ok) throw new Error();
      result = await response.json();
    }
    if (result.ok !== true) {
      statusBox.textContent = result.code === 'invalid' ? 'Verifique o nome, o email e a confirmação de leitura.' : 'Não foi possível registar o pedido. Tente mais tarde ou contacte o autor.';
      return;
    }
    const success = document.querySelector('#obrigado');
    let note = demo ? 'Simulação concluída. Estes downloads são reais. Nenhum dado foi enviado.' :
      result.mail === 'sent' ? 'Enviámos os links para o seu email. Se necessário, consulte a pasta de spam.' :
      result.mail === 'recent' ? 'Já existe um pedido recente. Pode descarregar o livro abaixo.' :
      'O pedido ficou registado, mas o envio do email não foi confirmado. Descarregue o livro abaixo.';
    if (!demo && data.has('marketing') && result.mail === 'sent') note += ' Para confirmar as novidades, responda SIM ao email.';
    document.querySelector('#envio').textContent = note;
    statusBox.textContent = '';
    form.reset();
    form.hidden = true;
    success.hidden = false;
    success.querySelector('h3').focus();
  } catch {
    statusBox.textContent = 'Não conseguimos confirmar o pedido. Verifique a caixa de email antes de tentar novamente ou contacte o autor.';
  } finally {
    clearTimeout(timer);
    fields.disabled = false;
  }
});
