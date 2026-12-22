const toggle = document.querySelector('.toggle');
const menu = document.querySelector('#menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
const form = document.querySelector('#quote');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const body = [...new FormData(form)].map(([name,value]) => name + ': ' + (value.trim() || 'Not specified')).join('\r\n\r\n');
  const fallback = document.querySelector('#fallback');
  fallback.hidden = false;
  fallback.querySelector('textarea').value = body;
  location.href = form.action + '?subject=Fulfillment%20quote%20request&body=' + encodeURIComponent(body);
});
