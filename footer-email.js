const menu = document.querySelector('.email-menu');
const copy = menu.querySelector('button');
const address = menu.querySelector('a').textContent;

if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address);
      copy.textContent = 'Copied!';
    } catch {
      copy.textContent = 'Select the address to copy';
    }
  });
}
menu.addEventListener('toggle', () => { copy.textContent = 'Copy email address'; });
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
