// Запоминает, где курсор вошёл в кнопку и где вышел: из этой точки расходится и в неё же уходит заливка.
(function () {
  function place(event) {
    var box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--x', event.clientX - box.left + 'px');
    event.currentTarget.style.setProperty('--y', event.clientY - box.top + 'px');
  }

  document.querySelectorAll('.btn').forEach(function (button) {
    button.addEventListener('pointerenter', place);
    button.addEventListener('pointerleave', place);
  });
})();
