const menuTrigger = document.querySelector('#menu-trigger');
const materiMenu = document.querySelector('#materi-menu');

menuTrigger.addEventListener('click', () => {
  const isExpanded = menuTrigger.getAttribute('aria-expanded') === 'true';
  menuTrigger.setAttribute('aria-expanded', String(!isExpanded));
  materiMenu.hidden = isExpanded;
});

document.querySelectorAll('.materi-option').forEach((option) => {
  option.addEventListener('click', () => {
    const dialog = document.getElementById(option.dataset.dialog);
    if (dialog) dialog.showModal();
  });
});

document.querySelectorAll('.materi-dialog').forEach((dialog) => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const openDialog = document.querySelector('.materi-dialog[open]');
    if (!openDialog) {
      menuTrigger.setAttribute('aria-expanded', 'false');
      materiMenu.hidden = true;
    }
  }
});
