const header = document.getElementById('site-header');
const toggle = document.getElementById('nav-toggle');
const nav = document.getElementById('site-nav');

const setStuck = () => {
  header?.classList.toggle('is-stuck', window.scrollY > 8);
};

requestAnimationFrame(setStuck);
window.addEventListener('scroll', setStuck, { passive: true });

const closeNav = () => {
  if (!nav || !toggle) return;
  nav.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = 'Menu';
};

toggle?.addEventListener('click', () => {
  if (!nav || !toggle) return;
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
});

nav?.addEventListener('click', (event) => {
  if ((event.target as HTMLElement).closest('a')) closeNav();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav?.classList.contains('is-open')) {
    closeNav();
    toggle?.focus();
  }
});

const dialog = document.querySelector<HTMLDialogElement>('dialog.lightbox');

if (dialog) {
  const stageImage = dialog.querySelector<HTMLImageElement>('.lightbox__stage img');
  const counter = dialog.querySelector<HTMLElement>('[data-counter]');
  const triggers = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lightbox]'));
  let index = 0;

  const show = (next: number) => {
    if (!stageImage || !triggers.length) return;
    index = (next + triggers.length) % triggers.length;
    const trigger = triggers[index];
    stageImage.src = trigger.dataset.full ?? '';
    stageImage.alt = trigger.dataset.alt ?? '';
    if (counter) counter.textContent = `${index + 1} / ${triggers.length}`;
  };

  triggers.forEach((trigger, i) => {
    trigger.addEventListener('click', () => {
      show(i);
      dialog.showModal();
      dialog.querySelector<HTMLButtonElement>('[data-close]')?.focus();
    });
  });

  dialog.querySelector('[data-prev]')?.addEventListener('click', () => show(index - 1));
  dialog.querySelector('[data-next]')?.addEventListener('click', () => show(index + 1));
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(index - 1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + 1);
    }
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
