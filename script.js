const menuTrigger = document.querySelector('#menu-trigger');
const materiMenu = document.querySelector('#materi-menu');

menuTrigger.addEventListener('click', () => {
  const isExpanded = menuTrigger.getAttribute('aria-expanded') === 'true';
  menuTrigger.setAttribute('aria-expanded', String(!isExpanded));
  materiMenu.hidden = isExpanded;
});

document.querySelectorAll('.materi-option').forEach((option) => {
  option.addEventListener('click', () => {
    const pages = {
      'pedaran-dialog': 'catetan-pedaran.html',
      'wayang-dialog': 'catetan-wayang.html',
    };
    const destination = pages[option.dataset.dialog];
    if (destination) window.location.href = destination;
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    menuTrigger.setAttribute('aria-expanded', 'false');
    materiMenu.hidden = true;
  }
});
