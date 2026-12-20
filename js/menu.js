// Сворачиваемое меню: открывается кнопкой, закрывается по Esc, по ссылке и при переходе к широкому экрану.
(function () {
  var root = document.documentElement;
  var button = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  if (!button || !nav) return;

  function setOpen(open) {
    root.classList.toggle('menu-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }

  function isOpen() {
    return button.getAttribute('aria-expanded') === 'true';
  }

  button.addEventListener('click', function () {
    root.classList.add('menu-anim');
    setOpen(!isOpen());
  });

  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });

  window.matchMedia('(min-width: 1101px)').addEventListener('change', function (event) {
    if (event.matches) setOpen(false);
  });
})();
